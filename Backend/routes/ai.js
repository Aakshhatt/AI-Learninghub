import express from "express";
import protect from "../middleware/auth.js";
import { updateUser } from "../models/User.js";

const router = express.Router();

const GEMINI_URL = (model) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

const SYSTEM_PROMPT = `You are the AI Learning Assistant for "AI Learning Hub", a platform that
helps people plan personalized learning roadmaps for tech careers (web dev, AI/ML,
data science, cloud, etc).

When a user tells you what they want to learn:
- Ask about their current skill level and available time if they haven't said,
  UNLESS they've already given enough detail to proceed.
- Otherwise, give a concise, encouraging, step-by-step learning path
  (skills to learn in order, and a couple of project ideas).
- Keep responses focused and under ~150 words unless the user asks for more detail.
- Use a friendly, motivating tone.`;

// ===============================
// @route   POST /api/ai/chat
// @desc    Send a message to the AI learning assistant and get a reply.
//          Body: { message: string, history?: [{role:'user'|'assistant', text:string}] }
// ===============================
router.post("/chat", protect, async (req, res, next) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: "message is required." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message:
          "AI is not configured on the server. Set GEMINI_API_KEY in Backend/.env.",
      });
    }

    // Map the frontend's { text, isUser } shape (see AIChat.jsx) into
    // Gemini's { role: 'user'|'model', parts: [{text}] } message format.
    const priorMessages = history.map((m) => ({
      role: m.isUser || m.role === "user" ? "user" : "model",
      parts: [{ text: m.text || m.content || "" }],
    }));

    const contents = [
      ...priorMessages,
      { role: "user", parts: [{ text: message }] },
    ];

    const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";

    const response = await fetch(
      `${GEMINI_URL(model)}?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          generationConfig: { maxOutputTokens: 512 },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini API error:", response.status, errText);
      return res
        .status(502)
        .json({ message: "AI service error. Please try again." });
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim();

    res.json({ reply: reply || "Sorry, I couldn't generate a response." });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   POST /api/ai/recommend-courses
// @desc    AI generates a personalized set of learning topics/"courses" for
//          the logged-in user based on their profile (career goal, skills,
//          interests) — replaces a fixed, one-size-fits-all catalog.
// ===============================
router.post("/recommend-courses", protect, async (req, res, next) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message:
          "AI is not configured on the server. Set GEMINI_API_KEY in Backend/.env.",
      });
    }

    const profile = req.user;
    const skillNames = (profile.skills || []).map((s) => `${s.name} (${s.level})`).join(", ");
    const interests = (profile.interests || []).join(", ");

    const prompt = `You are recommending learning topics for a student on "AI Learning Hub".

STUDENT PROFILE
Career goal: ${profile.career?.targetRole || "(not set)"}
Target industry: ${profile.career?.targetIndustry || "(not set)"}
Experience level: ${profile.experience?.level || "(not set)"}
Current skills: ${skillNames || "(none listed)"}
Interests: ${interests || "(none listed)"}

Based on this, recommend exactly 6 learning topics/courses that would genuinely help this
specific student move toward their goal — prioritize gaps between their current skills and
their career goal, not generic beginner content they may already know.

Reply with ONLY a JSON array, no markdown fences, no commentary, in exactly this shape:
[
  {
    "id": "kebab-case-slug",
    "title": "Course title",
    "description": "1-2 sentence description",
    "category": "Frontend | Backend | AI/ML | Data | DevOps | Mobile | Other",
    "level": "Beginner | Intermediate | Advanced",
    "tags": ["tag1", "tag2", "tag3"],
    "whyRecommended": "1 sentence, speaking directly to the student, about why this fits them",
    "resourceSearchQueries": ["a free-resource search query", "another one"]
  }
]`;

    const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";

    const response = await fetch(`${GEMINI_URL(model)}?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 1200, temperature: 0.6 },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini recommend-courses error:", response.status, errText);
      return res.status(502).json({ message: "AI service error. Please try again." });
    }

    const data = await response.json();
    const text =
      data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim() || "";

    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      return res.status(502).json({
        message: "AI returned an unexpected response. Please try again.",
      });
    }

    let courses;
    try {
      courses = JSON.parse(jsonMatch[0]);
    } catch {
      return res.status(502).json({
        message: "AI returned an unexpected response. Please try again.",
      });
    }

    // Basic shape validation — drop anything malformed rather than fail outright.
    courses = (Array.isArray(courses) ? courses : [])
      .filter((c) => c && c.title)
      .map((c, i) => ({
        id: c.id || `ai-${Date.now()}-${i}`,
        title: c.title,
        description: c.description || "",
        category: c.category || "General",
        level: c.level || "Beginner",
        tags: Array.isArray(c.tags) ? c.tags : [],
        whyRecommended: c.whyRecommended || "",
        resourceSearchQueries: Array.isArray(c.resourceSearchQueries)
          ? c.resourceSearchQueries
          : [],
      }));

    res.json({ courses });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   POST /api/ai/roadmap/suggest-tracks
// @desc    Ask the AI to propose exactly 3 personalized career roadmap
//          options based on a short Q&A (goal, experience, time, interests),
//          each with its own full step-by-step project sequence. The user
//          then picks one via POST /api/roadmap/select-ai-track, and that
//          picked track becomes their entire roadmap — nothing else is
//          hardcoded.
//          Body: { answers: { goal, experience, timeCommitment, interests } }
// ===============================
router.post("/roadmap/suggest-tracks", protect, async (req, res, next) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message:
          "AI is not configured on the server. Set GEMINI_API_KEY in Backend/.env.",
      });
    }

    const answers = req.body?.answers || {};
    const goal = (answers.goal || "").toString().trim();
    const experience = (answers.experience || "").toString().trim();
    const timeCommitment = (answers.timeCommitment || "").toString().trim();
    const interests = (answers.interests || "").toString().trim();

    if (!goal) {
      return res.status(400).json({ message: "answers.goal is required." });
    }

    const prompt = `You are a career-roadmap designer for "AI Learning Hub", a platform where
users work through a track of real, hands-on coding projects — one project per step,
easiest first, unlocked in order only after the previous project is finished. There is
NO fixed list of tracks anymore: every user gets a track designed for them from this Q&A.

STUDENT ANSWERS
What they want to learn / become: ${goal}
Current experience level: ${experience || "(not specified)"}
Time they can commit per week: ${timeCommitment || "(not specified)"}
Interests / extra context: ${interests || "(none given)"}

Propose exactly 5 distinct career track OPTIONS this student could choose between,
covering different realistic domains/specializations related to what they said (for
example, if they said "I want to work with AI", the 5 options might span ML modeling,
AI product engineering, data engineering, computer vision, and NLP — genuinely different
domains, not 5 near-identical tracks). Each option must include its own complete,
ordered project roadmap of 5 to 6 steps, difficulty strictly increasing from Easy to
Expert, tailored to the student's stated experience level (skip basics they'd already
know; go deeper if advanced).

Reply with ONLY a JSON array, no markdown fences, no commentary, in exactly this shape:
[
  {
    "id": "kebab-case-slug",
    "label": "Short track name",
    "summary": "1-2 sentences pitching this specific path",
    "matchReason": "1 sentence, speaking directly to the student, on why this fits their answers",
    "steps": [
      {
        "id": "kebab-slug-1",
        "title": "Step title",
        "skills": ["Skill 1", "Skill 2"],
        "project": {
          "title": "Project title",
          "difficulty": "Easy | Medium | Hard | Expert",
          "description": "1-2 sentence description of what to build",
          "githubTopicUrl": "https://github.com/topics/some-relevant-topic"
        }
      }
    ]
  }
]`;

    const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";

    const response = await fetch(`${GEMINI_URL(model)}?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 6000, temperature: 0.7 },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini suggest-tracks error:", response.status, errText);
      return res.status(502).json({ message: "AI service error. Please try again." });
    }

    const data = await response.json();
    const text =
      data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim() || "";

    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      return res.status(502).json({
        message: "AI returned an unexpected response. Please try again.",
      });
    }

    let rawTracks;
    try {
      rawTracks = JSON.parse(jsonMatch[0]);
    } catch {
      return res.status(502).json({
        message: "AI returned an unexpected response. Please try again.",
      });
    }

    // Sanitize shape rather than trust the model blindly — drop malformed
    // tracks/steps, keep everything else usable.
    const DIFFICULTIES = new Set(["Easy", "Medium", "Hard", "Expert"]);
    const tracks = (Array.isArray(rawTracks) ? rawTracks : [])
      .filter((t) => t && t.label && Array.isArray(t.steps) && t.steps.length > 0)
      .map((t, i) => ({
        id: t.id || `ai-track-${Date.now()}-${i}`,
        label: t.label,
        summary: t.summary || "",
        matchReason: t.matchReason || "",
        steps: t.steps
          .filter((s) => s && s.title && s.project && s.project.title)
          .map((s, j) => ({
            id: s.id || `ai-step-${Date.now()}-${i}-${j}`,
            title: s.title,
            skills: Array.isArray(s.skills) ? s.skills : [],
            project: {
              title: s.project.title,
              difficulty: DIFFICULTIES.has(s.project.difficulty)
                ? s.project.difficulty
                : "Medium",
              description: s.project.description || "",
              githubTopicUrl: s.project.githubTopicUrl || "https://github.com/topics/coding-project",
            },
          })),
      }))
      .filter((t) => t.steps.length > 0)
      .slice(0, 5);

    if (tracks.length === 0) {
      return res.status(502).json({
        message: "AI couldn't generate roadmap options from those answers. Please try again.",
      });
    }

    res.json({ tracks });
  } catch (error) {
    next(error);
  }
});

// ===============================
// Builds a REAL, always-valid link for a resource suggestion by pointing
// straight at that platform's own search — instead of trusting the AI to
// invent an exact URL (which it can hallucinate/404). The AI only picks the
// platform + the search terms; the link itself is constructed here.
// ===============================
const RESOURCE_LINK_BUILDERS = {
  YouTube: (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`,
  GitHub: (q) => `https://github.com/search?q=${encodeURIComponent(q)}&type=repositories`,
  LeetCode: (q) => `https://leetcode.com/problemset/?search=${encodeURIComponent(q)}`,
  Documentation: (q) => `https://www.google.com/search?q=${encodeURIComponent(`${q} official documentation`)}`,
  FreeCodeCamp: (q) => `https://www.freecodecamp.org/news/search/?query=${encodeURIComponent(q)}`,
  Course: (q) => `https://www.google.com/search?q=${encodeURIComponent(`${q} free course`)}`,
  Article: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`,
};

const RESOURCE_TYPE_ICONS = {
  YouTube: "📺",
  GitHub: "💻",
  LeetCode: "🧩",
  Documentation: "📘",
  FreeCodeCamp: "🔥",
  Course: "🎓",
  Article: "📄",
};

// ===============================
// @route   POST /api/ai/search-resources
// @desc    Learning Hub's search box — user types a topic and clicks Search.
//          The AI picks a spread of concrete resources (YouTube, GitHub,
//          LeetCode, docs, courses, articles) and the server turns each into
//          a real clickable link on that platform's own search, so nothing
//          the AI proposes can 404.
//          Body: { query: string }
// ===============================
router.post("/search-resources", protect, async (req, res, next) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message:
          "AI is not configured on the server. Set GEMINI_API_KEY in Backend/.env.",
      });
    }

    const query = (req.body?.query || "").toString().trim();
    if (!query) {
      return res.status(400).json({ message: "query is required." });
    }

    const platformList = Object.keys(RESOURCE_LINK_BUILDERS).join(", ");

    const prompt = `A learner on "AI Learning Hub" searched for: "${query}"

Suggest 8 specific, well-known learning resources that would genuinely help them learn
this topic, spread across different platforms — mix in real YouTube channels/creators,
GitHub repos or curated lists, LeetCode/practice problems (only if the topic is a coding/
DSA/algorithm topic), official documentation, and free courses or articles. Don't invent
one exact URL — instead give a precise search phrase that would surface that resource on
its platform.

Reply with ONLY a JSON array, no markdown fences, no commentary, in exactly this shape:
[
  {
    "title": "Short resource name, e.g. 'freeCodeCamp: React Course'",
    "type": "one of: ${platformList}",
    "searchQuery": "precise search phrase to find this on that platform",
    "description": "1 short sentence on what this resource covers"
  }
]`;

    const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";

    const response = await fetch(`${GEMINI_URL(model)}?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 1500, temperature: 0.5 },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini search-resources error:", response.status, errText);
      return res.status(502).json({ message: "AI service error. Please try again." });
    }

    const data = await response.json();
    const text =
      data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim() || "";

    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      return res.status(502).json({
        message: "AI returned an unexpected response. Please try again.",
      });
    }

    let rawResources;
    try {
      rawResources = JSON.parse(jsonMatch[0]);
    } catch {
      return res.status(502).json({
        message: "AI returned an unexpected response. Please try again.",
      });
    }

    const resources = (Array.isArray(rawResources) ? rawResources : [])
      .filter((r) => r && r.title && r.searchQuery)
      .map((r, i) => {
        const type = RESOURCE_LINK_BUILDERS[r.type] ? r.type : "Article";
        return {
          id: `res-${Date.now()}-${i}`,
          title: r.title,
          type,
          icon: RESOURCE_TYPE_ICONS[type],
          description: r.description || "",
          url: RESOURCE_LINK_BUILDERS[type](r.searchQuery),
        };
      });

    if (resources.length === 0) {
      return res.status(502).json({
        message: "AI couldn't find resources for that search. Try rephrasing it.",
      });
    }

    res.json({ resources });
  } catch (error) {
    next(error);
  }
});

// ===============================
// @route   POST /api/ai/problem-statement
// @desc    Generates a specific, concrete project brief to test whether the
//          learner genuinely knows a course/skill — this is what gets shown
//          to them before they submit a project, AND it's what their
//          submission is checked against (see POST /api/progress/verify),
//          instead of just the course's generic marketing description.
//          Cached per course so it doesn't regenerate on every page visit;
//          pass { regenerate: true } to force a fresh one.
//          Body: { courseId, title, description, tags, regenerate? }
// ===============================
router.post("/problem-statement", protect, async (req, res, next) => {
  try {
    const { courseId, title, description, tags = [], regenerate } = req.body;

    if (!courseId || !title) {
      return res.status(400).json({ message: "courseId and title are required." });
    }

    const existing = req.user.progress.find((p) => p.courseId === String(courseId));

    // Reuse a cached brief for a course that isn't verified yet, unless the
    // learner explicitly asked for a new one.
    if (existing?.problemStatement && !regenerate) {
      return res.json({ problemStatement: existing.problemStatement });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message: "AI is not configured on the server. Set GEMINI_API_KEY in Backend/.env.",
      });
    }

    const prompt = `A student is about to prove they've genuinely learned "${title}"
(skills involved: ${(Array.isArray(tags) ? tags : []).join(", ") || "(not specified)"}).
Course context: ${description || "(no further description given)"}

Write ONE specific, concrete, hands-on project brief that would genuinely test whether
someone has learned this skill — not a vague restatement of the course title. It should be
buildable in a reasonable amount of time and clearly checkable by looking at the finished
code.

Reply with ONLY raw JSON, no markdown fences, in exactly this shape:
{
  "title": "short, specific project name",
  "description": "2-4 sentences describing exactly what to build and why it proves the skill",
  "requirements": ["specific, checkable requirement 1", "requirement 2", "requirement 3", "requirement 4"]
}`;

    const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";

    const response = await fetch(`${GEMINI_URL(model)}?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 500, temperature: 0.5 },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini problem-statement error:", response.status, errText);
      return res.status(502).json({ message: "AI service error. Please try again." });
    }

    const data = await response.json();
    const text =
      data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim() || "";

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(502).json({ message: "AI returned an unexpected response. Please try again." });
    }

    let parsed;
    try {
      parsed = JSON.parse(jsonMatch[0]);
    } catch {
      return res.status(502).json({ message: "AI returned an unexpected response. Please try again." });
    }

    if (!parsed.title || !parsed.description) {
      return res.status(502).json({ message: "AI returned an incomplete problem statement. Please try again." });
    }

    const problemStatement = {
      title: parsed.title,
      description: parsed.description,
      requirements: Array.isArray(parsed.requirements) ? parsed.requirements.slice(0, 6) : [],
      generatedAt: new Date().toISOString(),
    };

    // Persist to (or create) the progress entry for this course so:
    //  1) it survives a page refresh, and
    //  2) POST /api/progress/verify can check the submission against
    //     exactly this brief instead of the generic course description.
    const now = new Date().toISOString();
    let progress;
    if (existing) {
      progress = req.user.progress.map((p) =>
        p.courseId === String(courseId) ? { ...p, problemStatement, lastAccessed: now } : p
      );
    } else {
      progress = [
        ...req.user.progress,
        {
          courseId: String(courseId),
          title,
          tags: Array.isArray(tags) ? tags : [],
          percent: 0,
          verified: false,
          resourcesCompleted: [],
          problemStatement,
          lastAccessed: now,
        },
      ];
    }

    await updateUser(req.user.id, { progress });

    res.json({ problemStatement });
  } catch (error) {
    next(error);
  }
});

export default router;

