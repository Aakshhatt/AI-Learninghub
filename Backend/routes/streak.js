import express from "express";
import { updateUser } from "../models/User.js";
import protect from "../middleware/auth.js";

const router = express.Router();

router.use(protect);

const todayStr = () => new Date().toISOString().slice(0, 10); // YYYY-MM-DD

const daysBetween = (a, b) => {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((new Date(b) - new Date(a)) / msPerDay);
};

// ===============================
// @route   POST /api/streak/ping
// @desc    Call once per app load. Increments the streak if the user was
//          also active yesterday, resets it if they missed a day, and
//          leaves it unchanged if they've already been counted today.
// ===============================
router.post("/ping", async (req, res, next) => {
  try {
    const today = todayStr();
    const { streakDays = 0, lastActiveDate } = req.user;

    let nextStreak = streakDays;

    if (lastActiveDate === today) {
      // Already counted today — no change.
      nextStreak = streakDays || 1;
    } else if (lastActiveDate && daysBetween(lastActiveDate, today) === 1) {
      // Active yesterday, active today — streak continues.
      nextStreak = streakDays + 1;
    } else {
      // First time ever, or missed a day — streak restarts.
      nextStreak = 1;
    }

    const user = await updateUser(req.user.id, {
      streakDays: nextStreak,
      lastActiveDate: today,
    });

    res.json({ streakDays: user.streakDays });
  } catch (error) {
    next(error);
  }
});

export default router;
