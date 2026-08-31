import express from "express";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import {
  findUserByEmail,
  findUserByResetToken,
  createUser,
  comparePassword,
  updateUser,
  deleteUser,
  toPublicUser,
} from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import protect from "../middleware/auth.js";

const router = express.Router();

// ===============================
// @route   POST /api/auth/register
// @desc    Create a new account
// ===============================
router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields." });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters." });
    }

    const existingUser = findUserByEmail(email);

    if (existingUser) {
      return res
        .status(409)
        .json({ message: "Account already exists. Please login." });
    }

    const user = await createUser({ name, email, password });

    res.status(201).json({
      message: "Account created successfully.",
      user: toPublicUser(user),
      token: generateToken(user.id),
    });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   POST /api/auth/login
// @desc    Login and receive a JWT
// ===============================
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please enter email and password." });
    }

    const user = findUserByEmail(email);

    if (!user) {
      return res
        .status(404)
        .json({ message: "Account not found. Please register first." });
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    res.json({
      message: "Login successful.",
      user: toPublicUser(user),
      token: generateToken(user.id),
    });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   GET /api/auth/me
// @desc    Get the currently logged-in user
// ===============================
router.get("/me", protect, async (req, res) => {
  res.json({ user: toPublicUser(req.user) });
});

// ===============================
// @route   POST /api/auth/forgot-password
// @desc    Start a password reset. Generates a short-lived token.
//          NOTE: no email service is configured in this project yet, so the
//          reset link is returned directly in the response instead of being
//          emailed. Wire up a real mail provider (e.g. nodemailer) and send
//          `resetLink` there instead of returning it, when one is available.
// ===============================
router.post("/forgot-password", async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email || !email.trim()) {
      return res.status(400).json({ message: "Please enter your email." });
    }

    const user = findUserByEmail(email);

    // Respond the same way whether or not the account exists, so this
    // endpoint can't be used to check which emails are registered.
    const genericMessage =
      "If an account exists for that email, a password reset link has been created.";

    if (!user) {
      return res.json({ message: genericMessage });
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    const expires = Date.now() + 15 * 60 * 1000; // 15 minutes

    await updateUser(user.id, {
      resetPasswordTokenHash: tokenHash,
      resetPasswordExpires: expires,
    });

    const frontendUrl = process.env.CLIENT_URL || "http://localhost:5173";
    const resetLink = `${frontendUrl}/reset-password?token=${rawToken}`;

    res.json({
      message: genericMessage,
      devNote: "No email service is configured yet — here is the reset link directly:",
      resetLink,
    });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   POST /api/auth/reset-password
// @desc    Complete a password reset using the token from forgot-password.
// ===============================
router.post("/reset-password", async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({ message: "Missing reset token or new password." });
    }

    if (newPassword.length < 6) {
      return res
        .status(400)
        .json({ message: "New password must be at least 6 characters." });
    }

    const user = findUserByResetToken(token);

    if (!user) {
      return res.status(400).json({
        message: "This reset link is invalid or has expired. Please request a new one.",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await updateUser(user.id, {
      password: hashedPassword,
      resetPasswordTokenHash: null,
      resetPasswordExpires: null,
    });

    res.json({ message: "Password updated. You can now log in with your new password." });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   PUT /api/auth/password
// @desc    Change the logged-in user's password
// ===============================
router.put("/password", protect, async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res
        .status(400)
        .json({ message: "Please provide your current and new password." });
    }

    if (newPassword.length < 6) {
      return res
        .status(400)
        .json({ message: "New password must be at least 6 characters." });
    }

    const isMatch = await comparePassword(currentPassword, req.user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Current password is incorrect." });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await updateUser(req.user.id, { password: hashedPassword });

    res.json({ message: "Password updated successfully." });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   DELETE /api/auth/account
// @desc    Permanently delete the logged-in user's account
// ===============================
router.delete("/account", protect, async (req, res, next) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res
        .status(400)
        .json({ message: "Please confirm your password to delete your account." });
    }

    const isMatch = await comparePassword(password, req.user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect password." });
    }

    await deleteUser(req.user.id);

    res.json({ message: "Account deleted." });
  } catch (error) {
    next(error);
  }
});

export default router;
