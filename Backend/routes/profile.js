import express from "express";
import { updateUser, toPublicUser } from "../models/User.js";
import protect from "../middleware/auth.js";

const router = express.Router();

// All profile routes require a logged-in user
router.use(protect);

// ===============================
// @route   GET /api/profile
// @desc    Get the current user's full profile
// ===============================
router.get("/", async (req, res) => {
  res.json({ profile: toPublicUser(req.user) });
});

// ===============================
// @route   PUT /api/profile
// @desc    Update the current user's profile
//          (accepts any subset of the profile fields; mirrors
//          the shape produced by createDefaultFormData() on the frontend)
// ===============================
router.put("/", async (req, res, next) => {
  try {
    const allowedFields = [
      "name",
      "phone",
      "location",
      "bio",
      "avatar",
      "education",
      "career",
      "interests",
      "skills",
      "experience",
      "projects",
      "learningPreferences",
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const user = await updateUser(req.user.id, updates);

    res.json({ message: "Profile updated.", profile: toPublicUser(user) });
  } catch (error) {
    next(error);
  }
});

export default router;
