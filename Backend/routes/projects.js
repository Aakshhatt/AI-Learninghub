import express from "express";
import crypto from "crypto";
import protect from "../middleware/auth.js";
import { updateUser } from "../models/User.js";
import { fetchRepoInfo, RepoFetchError } from "../utils/fetchRepoInfo.js";
import { verifyProjectWithAI } from "../utils/verifyProjectWithAI.js";
import trackStepCounts from "../data/trackStepCounts.js";

const router = express.Router();
router.use(protect);

// ===============================
// @route   POST /api/projects/submit
// @desc    Submit a GitHub project for AI review. This is the ONLY way
//          course progress, roadmap steps, or skill verification advance —
//          there is no manual "mark as done" anywhere else.
//
//          Body:
//          - githubUrl (required)
//          - description (optional, student's own summary)
//          - targetTitle, targetDescription (what we're checking it against)
//          - courseId, courseTitle (optional — updates course progress)
//          - skillName (optional — verifies a specific skill)
//          - trackStepIndex (optional — advances the roadmap if verified)
// ===============================
router.post("/submit", async (req, res, next) => {
  try {
    const {
      githubUrl,
      description,
      targetTitle,
      targetDescription,
      courseId,
      courseTitle,
      skillName,
      trackStepIndex,
    } = req.body;

    if (!githubUrl || !githubUrl.trim()) {
      return res
        .status(400)
        .json({ message: "Please provide a link to your GitHub repository." });
    }

    // ---- Step 1: fetch real repo metadata from GitHub ----
    let repoInfo;
    try {
      repoInfo = await fetchRepoInfo(githubUrl.trim());
    } catch (err) {
      if (err instanceof RepoFetchError) {
        return res.status(400).json({ message: err.message, reason: err.reason });
      }
      throw err;
    }

    // ---- Step 2: ask the AI to honestly verify it against the target ----
    const verdict = await verifyProjectWithAI({
      targetTitle: targetTitle || courseTitle || "Project",
      targetDescription: targetDescription || "",
      repoInfo,
      studentDescription: description,
    });

    // ---- Step 3: record the submission ----
    const submission = {
      id: crypto.randomUUID(),
      githubUrl: githubUrl.trim(),
      description: description || "",
      courseId: courseId ? String(courseId) : null,
      courseTitle: courseTitle || null,
      skillName: skillName || null,
      trackStepIndex: typeof trackStepIndex === "number" ? trackStepIndex : null,
      repoName: repoInfo.name,
      verified: verdict.verified,
      score: verdict.score,
      feedback: verdict.feedback,
      submittedAt: new Date().toISOString(),
    };

    const projectSubmissions = [...(req.user.projectSubmissions || []), submission];
    const updates = { projectSubmissions };

    // ---- Step 4: only a VERIFIED submission moves any real progress ----

    if (courseId && verdict.verified) {
      const current = (req.user.progress || []).find(
        (p) => p.courseId === String(courseId)
      );
      const newPercent = Math.max(current?.percent || 0, verdict.score);

      updates.progress = current
        ? (req.user.progress || []).map((p) =>
            p.courseId === String(courseId)
              ? {
                  ...p,
                  percent: newPercent,
                  title: courseTitle || p.title,
                  lastAccessed: new Date().toISOString(),
                }
              : p
          )
        : [
            ...(req.user.progress || []),
            {
              courseId: String(courseId),
              title: courseTitle,
              percent: newPercent,
              lastAccessed: new Date().toISOString(),
            },
          ];
    }

    if (
      typeof trackStepIndex === "number" &&
      req.user.roadmapTrackId &&
      verdict.verified
    ) {
      const currentIndex = req.user.unlockedStepIndex || 0;
      const totalSteps = trackStepCounts[req.user.roadmapTrackId] || 0;

      if (trackStepIndex === currentIndex) {
        updates.completedProjects = [
          ...(req.user.completedProjects || []),
          {
            stepIndex: currentIndex,
            proofLink: githubUrl.trim(),
            completedAt: new Date().toISOString(),
            aiScore: verdict.score,
            aiFeedback: verdict.feedback,
          },
        ];
        updates.unlockedStepIndex = Math.min(currentIndex + 1, totalSteps);
      }
    }

    const user = await updateUser(req.user.id, updates);

    res.json({
      message: verdict.verified
        ? `✅ Verified (${verdict.score}/100). ${verdict.feedback}`
        : `⚠️ Not verified yet (${verdict.score}/100). ${verdict.feedback}`,
      verdict,
      progress: user.progress,
      unlockedStepIndex: user.unlockedStepIndex,
      completedProjects: user.completedProjects,
      projectSubmissions: user.projectSubmissions,
    });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   GET /api/projects
// @desc    List the current user's project submission history
// ===============================
router.get("/", async (req, res) => {
  res.json({ submissions: req.user.projectSubmissions || [] });
});

export default router;
