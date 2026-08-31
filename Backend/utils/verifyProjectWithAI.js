const GEMINI_URL = (model) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

// Sends repo metadata + the target project description to Gemini and asks
// for an honest verification verdict. Returns { verified, score, feedback }.
export async function verifyProjectWithAI({
  targetTitle,
  targetDescription,
  repoInfo,
  studentDescription,
}) {
  if (!process.env.GEMINI_API_KEY) {
    const err = new Error(
      "AI verification is not configured on the server. Set GEMINI_API_KEY in Backend/.env."
    );
    err.status = 500;
    throw err;
  }

  const prompt = `You are reviewing a student's submitted GitHub project for a learning platform. Be honest and reasonably strict — this feedback is used to unlock the next stage of their learning path, so a low-effort or unrelated submission must not pass.

Target project: "${targetTitle}"
Target project description: ${targetDescription}

Student's own description of what they built: ${studentDescription || "(none provided)"}

Repository info:
Name: ${repoInfo.name}
Description: ${repoInfo.description || "(none)"}
Primary language: ${repoInfo.language || "(unknown)"}
Topics: ${(repoInfo.topics || []).join(", ") || "(none)"}
Is a fork with no README of its own: ${repoInfo.isFork ? "yes" : "no"}
README (may be truncated):
${repoInfo.readme || "(no README found)"}

Judge whether this repository is a genuine, reasonably complete attempt at the target project. An empty or near-empty repo, an unmodified fork, or a repo unrelated to the target should NOT be verified.

Respond with ONLY valid JSON, no markdown formatting, no code fences, in exactly this shape:
{"verified": true or false, "score": integer from 0 to 100, "feedback": "2-3 sentences of specific, constructive feedback"}`;

  const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";

  const response = await fetch(
    `${GEMINI_URL(model)}?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 400 },
      }),
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    console.error("Gemini verification error:", response.status, errText);
    const err = new Error("AI verification service error. Please try again.");
    err.status = 502;
    throw err;
  }

  const data = await response.json();
  const text = (
    data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("") || ""
  ).trim();

  const cleaned = text.replace(/```json|```/g, "").trim();

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const err = new Error("Couldn't parse the AI's verification response. Please try again.");
    err.status = 502;
    throw err;
  }

  return {
    verified: Boolean(parsed.verified),
    score: Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0))),
    feedback: String(parsed.feedback || "").trim(),
  };
}
