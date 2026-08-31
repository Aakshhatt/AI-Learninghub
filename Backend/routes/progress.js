import express from "express";
import { updateUser } from "../models/User.js";
import protect from "../middleware/auth.js";
import coursesCatalog from "../data/coursesCatalog.js";
import verifyProject from "../utils/verifyProject.js";

const router = express.Router();

router.use(protect);

// ===============================
// @route   GET /api/progress
// @desc    Get the current user's learning progress
// ===============================
router.get("/", async (req, res) => {
  res.json({ progress: req.user.progress });
});

// ===============================
// @route   PUT /api/progress
// @desc    Upsert SELF-REPORTED progress for a course, e.g. checking off
//          which free resources you've gone through.
//          Body: { courseId, title, percent, resourcesCompleted, tags }
//          courseId can be a catalog id OR an AI-recommended course's slug.
//          Self-reported progress is capped below 100% — a course can only
//          be marked fully complete via POST /api/progress/verify, where an
//          AI reviewer checks a real submitted project against the course.
// ===============================
router.put("/", async (req, res, next) => {
  try {
    const { courseId, title, percent, resourcesCompleted, tags } = req.body;

    if (!courseId) {
      return res.status(400).json({ message: "courseId is required." });
    }

    const cappedPercent =
      typeof percent === "number" ? Math.max(0, Math.min(50, percent)) : undefined;

    const existing = req.user.progress.find((p) => p.courseId === courseId);
    const now = new Date().toISOString();

    let progress;
    if (existing) {
      progress = req.user.progress.map((p) =>
        p.courseId === courseId
          ? {
              ...p,
              title: title ?? p.title,
              tags: Array.isArray(tags) ? tags : p.tags,
              // Never let a self-report overwrite a real AI-verified completion.
              percent: existing.verified ? p.percent : cappedPercent ?? p.percent,
              resourcesCompleted: resourcesCompleted ?? p.resourcesCompleted ?? [],
              lastAccessed: now,
            }
          : p
      );
    } else {
      progress = [
        ...req.user.progress,
        {
          courseId,
          title,
          tags: Array.isArray(tags) ? tags : [],
          percent: cappedPercent || 0,
          resourcesCompleted: resourcesCompleted || [],
          verified: false,
          lastAccessed: now,
        },
      ];
    }

    const user = await updateUser(req.user.id, { progress });

    res.json({ message: "Progress saved.", progress: user.progress });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   POST /api/progress/verify
// @desc    Submit a project (e.g. a GitHub repo) for a course. An AI
//          reviewer fetches the repo and checks it genuinely matches the
//          course before marking it 100% complete.
//          Body: { courseId, githubUrl, title?, description?, tags? }
//          courseId is looked up in the static catalog first; if it isn't
//          found there (e.g. an AI-recommended course, which uses a
//          generated slug instead of a catalog id), the title/description/
//          tags supplied in the body are used instead.
// ===============================
router.post("/verify", async (req, res, next) => {
  try {
    const { courseId, githubUrl, title, description, tags } = req.body;

    if (!courseId) {
      return res.status(400).json({ message: "courseId is required." });
    }

    if (!githubUrl || !githubUrl.trim()) {
      return res.status(400).json({
        message: "Paste a link to your finished project (e.g. a GitHub repo) first.",
      });
    }

    const catalogCourse = coursesCatalog.find((c) => String(c.id) === String(courseId));
    const existingEntry = req.user.progress.find((p) => p.courseId === String(courseId));
    const problemStatement = existingEntry?.problemStatement;

    // If the learner has an AI-generated problem statement for this course,
    // that specific brief (not the generic course blurb) is what their
    // submission gets judged against — see POST /api/ai/problem-statement.
    const projectContext = {
      title: problemStatement?.title || catalogCourse?.title || title || "",
      description: problemStatement
        ? `${problemStatement.description}\n\nRequirements:\n${(problemStatement.requirements || [])
            .map((r) => `- ${r}`)
            .join("\n")}`
        : catalogCourse?.description || description || "",
      skills: catalogCourse?.tags || (Array.isArray(tags) ? tags : []),
    };
    const savedTags = catalogCourse?.tags || (Array.isArray(tags) ? tags : []);

    let verdict;
    try {
      verdict = await verifyProject({ repoUrl: githubUrl, projectContext });
    } catch (verifyError) {
      return res.status(422).json({
        message:
          verifyError.message || "Couldn't verify that project link. Please check it and try again.",
      });
    }

    if (!verdict.valid) {
      return res.status(422).json({
        message: verdict.reason || "This project doesn't look like a strong enough match yet.",
        aiVerdict: verdict,
      });
    }

    const now = new Date().toISOString();
    const existing = req.user.progress.find((p) => p.courseId === courseId);

    let progress;
    if (existing) {
      progress = req.user.progress.map((p) =>
        p.courseId === courseId
          ? {
              ...p,
              title: projectContext.title || p.title,
              tags: savedTags.length ? savedTags : p.tags,
              percent: 100,
              verified: true,
              proofLink: githubUrl.trim(),
              aiScore: verdict.score,
              lastAccessed: now,
            }
          : p
      );
    } else {
      progress = [
        ...req.user.progress,
        {
          courseId,
          title: projectContext.title,
          tags: savedTags,
          percent: 100,
          verified: true,
          proofLink: githubUrl.trim(),
          aiScore: verdict.score,
          lastAccessed: now,
        },
      ];
    }

    const user = await updateUser(req.user.id, { progress });

    res.json({
      message: `🎉 AI verified your project (${verdict.score}/100) — course marked complete!`,
      progress: user.progress,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
