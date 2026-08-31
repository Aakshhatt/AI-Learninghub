import request from "./api";

// history: array of { text, isUser } messages (same shape AIChat.jsx already keeps in state)
export const sendChatMessage = async (message, history = []) => {
  const data = await request("/ai/chat", {
    method: "POST",
    body: { message, history },
  });
  return data.reply;
};

// Returns an array of AI-generated course recommendations personalized to
// the logged-in user's profile (career goal, skills, interests) — see
// Backend/routes/ai.js recommend-courses.
export const getAIRecommendedCourses = async () => {
  const data = await request("/ai/recommend-courses", { method: "POST" });
  return data.courses || [];
};

// answers: { goal, experience, timeCommitment, interests } — from the
// roadmap wizard (see components/roadmap/RoadmapWizard.jsx). Returns exactly
// 3 AI-generated track options, each with its own full step/project list.
// The user picks one, then roadmapService.selectAITrack persists it.
export const suggestAIRoadmapTracks = async (answers) => {
  const data = await request("/ai/roadmap/suggest-tracks", {
    method: "POST",
    body: { answers },
  });
  return data.tracks || [];
};

// query: free-text search from the Learning Hub search box. Returns AI-picked
// resources (YouTube, GitHub, LeetCode, docs, courses, articles), each with a
// real, always-valid link — see Backend/routes/ai.js search-resources.
export const searchLearningResources = async (query) => {
  const data = await request("/ai/search-resources", {
    method: "POST",
    body: { query },
  });
  return data.resources || [];
};

// Generates (or re-fetches a cached) specific project brief the AI will use
// to check the learner's submission for this course — shown to the learner
// BEFORE they submit, so they know exactly what's being tested.
// Pass regenerate: true for a fresh one instead of the cached brief.
export const getProblemStatement = async ({ courseId, title, description, tags, regenerate }) => {
  const data = await request("/ai/problem-statement", {
    method: "POST",
    body: { courseId, title, description, tags, regenerate },
  });
  return data.problemStatement;
};
