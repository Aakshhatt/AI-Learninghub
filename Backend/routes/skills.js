import express from "express";
import { updateUser } from "../models/User.js";
import protect from "../middleware/auth.js";

const router = express.Router();

router.use(protect);

// ===============================
// @route   GET /api/skills
// @desc    List the current user's skills
// ===============================
router.get("/", async (req, res) => {
  res.json({ skills: req.user.skills });
});

// ===============================
// @route   POST /api/skills
// @desc    Add a skill { name, level }
// ===============================
router.post("/", async (req, res, next) => {
  try {
    const { name, level } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Skill name is required." });
    }

    const exists = req.user.skills.some(
      (s) => s.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      return res.status(409).json({ message: "Skill already added." });
    }

    const skills = [...req.user.skills, { name, level: level || "Beginner" }];
    const user = await updateUser(req.user.id, { skills });

    res.status(201).json({ message: "Skill added.", skills: user.skills });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   PUT /api/skills/:name
// @desc    Update a skill's level
// ===============================
router.put("/:name", async (req, res, next) => {
  try {
    const { level } = req.body;

    const skillExists = req.user.skills.some(
      (s) => s.name.toLowerCase() === req.params.name.toLowerCase()
    );

    if (!skillExists) {
      return res.status(404).json({ message: "Skill not found." });
    }

    const skills = req.user.skills.map((s) =>
      s.name.toLowerCase() === req.params.name.toLowerCase()
        ? { ...s, level: level || s.level }
        : s
    );

    const user = await updateUser(req.user.id, { skills });

    res.json({ message: "Skill updated.", skills: user.skills });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   DELETE /api/skills/:name
// @desc    Remove a skill
// ===============================
router.delete("/:name", async (req, res, next) => {
  try {
    const skills = req.user.skills.filter(
      (s) => s.name.toLowerCase() !== req.params.name.toLowerCase()
    );

    const user = await updateUser(req.user.id, { skills });

    res.json({ message: "Skill removed.", skills: user.skills });
  } catch (error) {
    next(error);
  }
});

export default router;
