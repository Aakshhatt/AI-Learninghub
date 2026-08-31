import express from "express";
import { updateUser } from "../models/User.js";
import protect from "../middleware/auth.js";
import trackStepCounts from "../data/trackStepCounts.js";
import verifyProject from "../utils/verifyProject.js";

const router = express.Router();

router.use(protect);

// ===============================
// @route   GET /api/roadmap
// @desc    Get the current user's roadmap track + progress
// ===============================
router.get("/", async (req, res) => {
  res.json({
    roadmapTrackId: req.user.roadmapTrackId,
    // The full AI-generated track (label + steps + projects), when the user
    // picked one of the 3 AI-suggested roadmaps. The frontend renders this
    // directly instead of looking the track up in a fixed list.
    customTrack: req.user.customRoadmapTrack || null,
    unlockedStepIndex: req.user.unlockedStepIndex || 0,
    completedProjects: req.user.completedProjects || [],
  });
});

// ===============================
// @route   POST /api/roadmap/select-track
// @desc    Choose (or switch) one of the fixed legacy career tracks.
//          Kept only so any account that picked a track before the AI
//          roadmap wizard shipped keeps working. Resets progress.
// ===============================
router.post("/select-track", async (req, res, next) => {
  try {
    const { trackId } = req.body;

    if (!trackId || !trackStepCounts[trackId]) {
      return res.status(400).json({ message: "Invalid track." });
    }

    const user = await updateUser(req.user.id, {
      roadmapTrackId: trackId,
      customRoadmapTrack: null,
      unlockedStepIndex: 0,
      completedProjects: [],
    });

    res.json({
      roadmapTrackId: user.roadmapTrackId,
      unlockedStepIndex: user.unlockedStepIndex,
      completedProjects: user.completedProjects,
    });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   POST /api/roadmap/select-ai-track
// @desc    Choose one of the 3 AI-suggested roadmap options (see
//          POST /api/ai/roadmap/suggest-tracks). The full track object the
//          user picked — label, steps, projects, all of it — is stored on
//          their account and becomes their entire roadmap. Resets progress.
// ===============================
router.post("/select-ai-track", async (req, res, next) => {
  try {
    const { track } = req.body;

    if (
      !track ||
      typeof track !== "object" ||
      !track.label ||
      !Array.isArray(track.steps) ||
      track.steps.length === 0 ||
      !track.steps.every((s) => s && s.title && s.project && s.project.title)
    ) {
      return res.status(400).json({ message: "Invalid roadmap track." });
    }

    const user = await updateUser(req.user.id, {
      roadmapTrackId: track.id || `ai-${Date.now()}`,
      customRoadmapTrack: track,
      unlockedStepIndex: 0,
      completedProjects: [],
    });

    res.json({
      roadmapTrackId: user.roadmapTrackId,
      customTrack: user.customRoadmapTrack,
      unlockedStepIndex: user.unlockedStepIndex,
      completedProjects: user.completedProjects,
    });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   POST /api/roadmap/complete-step
// @desc    Mark the CURRENT unlocked step's project as complete (with proof,
//          e.g. a GitHub link), and unlock the next step. Steps must be
//          completed in order — you can't skip ahead.
// ===============================
router.post("/complete-step", async (req, res, next) => {
  try {
    const { stepIndex, proofLink, projectTitle, projectDescription, skills } = req.body;
    const trackId = req.user.roadmapTrackId;
    const customTrack = req.user.customRoadmapTrack;

    // Total steps comes from the user's own AI-generated track when they
    // have one, otherwise falls back to the fixed legacy tracks.
    const totalSteps = customTrack?.steps?.length || trackStepCounts[trackId];

    if (!trackId || !totalSteps) {
      return res.status(400).json({ message: "Select a career track first." });
    }

    const currentIndex = req.user.unlockedStepIndex || 0;

    if (typeof stepIndex !== "number" || stepIndex !== currentIndex) {
      return res.status(400).json({
        message: "You can only complete your current unlocked step, in order.",
      });
    }

    if (!proofLink || !proofLink.trim()) {
      return res.status(400).json({
        message: "Please provide a link to your project (e.g. GitHub repo) as proof.",
      });
    }

    if (currentIndex >= totalSteps) {
      return res.status(400).json({ message: "You've already completed this track." });
    }

    // A proof link alone used to be enough to advance — now an AI reviewer
    // actually fetches the repo and checks it against the assigned project
    // before anything is marked complete.
    let verdict;
    try {
      verdict = await verifyProject({
        repoUrl: proofLink,
        projectContext: {
          title: projectTitle || "",
          description: projectDescription || "",
          skills: Array.isArray(skills) ? skills : [],
        },
      });
    } catch (verifyError) {
      return res.status(422).json({
        message:
          verifyError.message || "Couldn't verify that project link. Please check it and try again.",
      });
    }

    if (!verdict.valid) {
      return res.status(422).json({
        message:
          verdict.reason || "This project doesn't look like a match yet — keep working on it and resubmit.",
        aiVerdict: verdict,
      });
    }

    const completedProjects = [
      ...(req.user.completedProjects || []),
      {
        stepIndex: currentIndex,
        proofLink: proofLink.trim(),
        completedAt: new Date().toISOString(),
        aiScore: verdict.score,
        aiReason: verdict.reason,
      },
    ];

    const nextIndex = Math.min(currentIndex + 1, totalSteps);

    const user = await updateUser(req.user.id, {
      unlockedStepIndex: nextIndex,
      completedProjects,
    });

    res.json({
      message:
        nextIndex >= totalSteps
          ? `🎉 AI verified your project (${verdict.score}/100) — track complete!`
          : `✅ AI verified your project (${verdict.score}/100) — next step unlocked!`,
      unlockedStepIndex: user.unlockedStepIndex,
      completedProjects: user.completedProjects,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
