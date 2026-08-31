// Verifies a submitted project (a GitHub repo link) actually demonstrates
// the skills/topic it's meant to. Fetches real repo metadata + README from
// the GitHub API, then asks Gemini to judge it against the assigned project.
//
// Fails CLOSED: if the link can't be reached, isn't a real public repo, or
// the AI can't be reached, this returns { valid: false, ... } rather than
// silently approving — progress should only move on a real, checked project.

const GEMINI_URL = (model) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

function parseGithubRepo(url) {
  try {
    const u = new URL(String(url).trim());
    if (!u.hostname.replace(/^www\./, "").toLowerCase().includes("github.com")) {
      return null;
    }
    const parts = u.pathname.split("/").filter(Boolean);
    if (parts.length < 2) return null;
    return { owner: parts[0], repo: parts[1].replace(/\.git$/, "") };
  } catch {
    return null;
  }
}

async function fetchRepoContext({ owner, repo }) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "ai-learning-hub",
  };

  const repoRes = await fetch(`https://api.github.com/repos/${owner}/${repo}`, { headers });

  if (!repoRes.ok) {
    if (repoRes.status === 404) {
      throw new Error(
        "That GitHub repository couldn't be found. Make sure it's public and the link is correct."
      );
    }
    throw new Error("Couldn't reach GitHub to check that link. Please try again in a moment.");
  }

  const repoData = await repoRes.json();

  let readme = "";
  try {
    const readmeRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/readme`, {
      headers,
    });
    if (readmeRes.ok) {
      const readmeData = await readmeRes.json();
      readme = Buffer.from(readmeData.content || "", "base64")
        .toString("utf-8")
        .slice(0, 4000);
    }
  } catch {
    // README is optional — proceed without it.
  }

  return {
    name: repoData.full_name,
    description: repoData.description || "",
    language: repoData.language || "",
    topics: repoData.topics || [],
    isFork: Boolean(repoData.fork),
    pushedAt: repoData.pushed_at,
    size: repoData.size || 0,
    readme,
  };
}

async function askGemini({ repoContext, projectContext }) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      "AI verification isn't configured on the server. Set GEMINI_API_KEY in Backend/.env."
    );
  }

  const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";

  const prompt = `You are a strict but fair reviewer for a learning platform. A student submitted
a GitHub repository as proof they completed a specific learning project. Judge ONLY
from the metadata below — decide if this looks like a genuine, substantive project
that actually matches what was assigned (not an empty repo, a template left untouched,
or something unrelated).

ASSIGNED PROJECT
Title: ${projectContext.title || "(not given)"}
Description: ${projectContext.description || "(not given)"}
Expected skills/tech: ${(projectContext.skills || []).join(", ") || "(not given)"}

SUBMITTED REPO
Name: ${repoContext.name}
Description: ${repoContext.description || "(none)"}
Primary language: ${repoContext.language || "(unknown)"}
Topics: ${repoContext.topics.join(", ") || "(none)"}
Repo size (KB): ${repoContext.size}
Is a fork: ${repoContext.isFork}
Last pushed: ${repoContext.pushedAt}
README (truncated):
"""
${repoContext.readme || "(no README found)"}
"""

Reply with ONLY a JSON object, no markdown fences, in exactly this shape:
{"valid": true or false, "score": 0-100, "reason": "one or two sentences, speaking directly to the student"}`;

  const response = await fetch(`${GEMINI_URL(model)}?key=${process.env.GEMINI_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { maxOutputTokens: 300, temperature: 0.2 },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    console.error("Gemini verify error:", response.status, errText);
    throw new Error("AI verification service error. Please try again in a moment.");
  }

  const data = await response.json();
  const text =
    data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim() || "";

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("AI verification returned an unexpected response. Please try again.");
  }

  let parsed;
  try {
    parsed = JSON.parse(jsonMatch[0]);
  } catch {
    throw new Error("AI verification returned an unexpected response. Please try again.");
  }

  return {
    valid: Boolean(parsed.valid),
    score: typeof parsed.score === "number" ? Math.max(0, Math.min(100, parsed.score)) : 0,
    reason: parsed.reason || "",
  };
}

// projectContext: { title, description, skills: string[] }
export async function verifyProject({ repoUrl, projectContext = {} }) {
  const parsed = parseGithubRepo(repoUrl || "");
  if (!parsed) {
    return {
      valid: false,
      score: 0,
      reason:
        "Please paste a valid public GitHub repository link (e.g. https://github.com/you/project).",
    };
  }

  const repoContext = await fetchRepoContext(parsed);

  if (repoContext.isFork) {
    return {
      valid: false,
      score: 0,
      reason:
        "This looks like a forked repo rather than your own work. Submit a repository with your own project in it.",
    };
  }

  if (repoContext.size < 5) {
    return {
      valid: false,
      score: 0,
      reason: "This repository looks empty or nearly empty. Push your actual project code first.",
    };
  }

  return askGemini({ repoContext, projectContext });
}

export default verifyProject;
