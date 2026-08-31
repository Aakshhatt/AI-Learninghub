import crypto from "crypto";
import bcrypt from "bcryptjs";
import db from "../config/db.js";

const DEFAULTS = {
  phone: "",
  location: "",
  bio: "",
  avatar: "",
  education: {},
  career: {},
  interests: [],
  skills: [],
  experience: {},
  projects: [],
  learningPreferences: {},
  progress: [],
  streakDays: 0,
  lastActiveDate: null,
  roadmapTrackId: null,
  // Full AI-generated track object (label, steps, projects, etc.) when the
  // user picked one of the 3 AI-suggested roadmaps instead of a fixed one.
  // See routes/roadmap.js (select-ai-track) and routes/ai.js (suggest-tracks).
  customRoadmapTrack: null,
  unlockedStepIndex: 0,
  completedProjects: [],
  projectSubmissions: [],
  resetPasswordTokenHash: null,
  resetPasswordExpires: null,
};

// Strip password for anything sent to the client
export const toPublicUser = (user) => {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
};

// ===============================
// QUERIES
// ===============================

export const findUserByEmail = (email) => {
  return (
    db.data.users.find((u) => u.email === email.toLowerCase()) || null
  );
};

export const findUserById = (id) => {
  return db.data.users.find((u) => u.id === id) || null;
};

// Finds a user by a raw (unhashed) password-reset token, honoring expiry.
// The raw token is only ever held by the client — we store its hash.
export const findUserByResetToken = (rawToken) => {
  if (!rawToken) return null;
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  return (
    db.data.users.find(
      (u) =>
        u.resetPasswordTokenHash === tokenHash &&
        u.resetPasswordExpires &&
        u.resetPasswordExpires > Date.now()
    ) || null
  );
};

export const createUser = async ({ name, email, password }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const now = new Date().toISOString();

  const user = {
    id: crypto.randomUUID(),
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
    ...DEFAULTS,
    joinedAt: now,
    createdAt: now,
    updatedAt: now,
  };

  db.data.users.push(user);
  await db.write();

  return user;
};

export const comparePassword = async (plainPassword, hashedPassword) => {
  return bcrypt.compare(plainPassword, hashedPassword);
};

// updates: any subset of the allowed profile fields
export const updateUser = async (id, updates) => {
  const index = db.data.users.findIndex((u) => u.id === id);
  if (index === -1) return null;

  db.data.users[index] = {
    ...db.data.users[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  await db.write();

  return db.data.users[index];
};

export const deleteUser = async (id) => {
  const index = db.data.users.findIndex((u) => u.id === id);
  if (index === -1) return false;

  db.data.users.splice(index, 1);
  await db.write();

  return true;
};
