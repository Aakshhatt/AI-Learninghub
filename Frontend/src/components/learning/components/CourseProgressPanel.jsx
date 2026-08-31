import React, { useEffect, useState } from "react";
import { getProblemStatement } from "../../../services/aiService";

// Replaces the old "click to gain 5% progress" button. Progress here only
// moves for two real reasons: you check off a free resource you actually
// opened (capped at 50%, self-reported and clearly labeled as such), or you
// submit a project link that an AI reviewer fetches from GitHub and checks
// against this course before marking it complete.
function CourseProgressPanel({ course, onToggleResource, onVerify }) {
  const [githubUrl, setGithubUrl] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [result, setResult] = useState(null); // { ok, message }

  // The specific, AI-generated challenge this course's submission will be
  // checked against — shown BEFORE the learner submits, not a surprise.
  const [problemStatement, setProblemStatement] = useState(course.problemStatement || null);
  const [loadingBrief, setLoadingBrief] = useState(false);
  const [briefError, setBriefError] = useState("");

  const resources = course.freeResources || [];
  const completedSet = new Set(course.resourcesCompleted || []);

  const fetchBrief = async (regenerate = false) => {
    setLoadingBrief(true);
    setBriefError("");
    try {
      const brief = await getProblemStatement({
        courseId: course.id,
        title: course.title,
        description: course.description,
        tags: course.tags,
        regenerate,
      });
      setProblemStatement(brief);
    } catch (err) {
      setBriefError(err.message || "Couldn't generate a challenge right now.");
    } finally {
      setLoadingBrief(false);
    }
  };

  // Auto-generate the challenge the first time this panel opens for a
  // not-yet-verified course, so it's never optional/skippable.
  useEffect(() => {
    if (!course.verified && !problemStatement) {
      fetchBrief(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id]);

  const handleToggle = (title) => {
    const next = new Set(completedSet);
    if (next.has(title)) next.delete(title);
    else next.add(title);
    onToggleResource(course.id, Array.from(next));
  };

  const handleSubmit = async () => {
    if (!githubUrl.trim()) {
      setResult({ ok: false, message: "Paste a link to your project first." });
      return;
    }
    setVerifying(true);
    setResult(null);
    try {
      const res = await onVerify(course.id, githubUrl.trim());
      setResult({ ok: true, message: res.message });
      setGithubUrl("");
    } catch (err) {
      // The backend's AI reviewer sends back why it didn't pass — surface
      // that directly instead of a generic error.
      setResult({ ok: false, message: err.message || "Verification failed. Please try again." });
    } finally {
      setVerifying(false);
    }
  };

  if (course.verified) {
    return (
      <div className="mt-4 rounded-xl bg-green-500/10 border border-green-500/20 p-4">
        <p className="text-sm font-semibold text-green-400">
          ✓ AI-verified project on file — course complete.
        </p>
        {course.proofLink && (
          <a
            href={course.proofLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block text-xs text-green-300 underline"
          >
            View submitted project ↗
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-4 rounded-xl bg-white/5 p-4">

      {/* ============ AI-GENERATED PROBLEM STATEMENT ============ */}
      <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-purple-300">
            🎯 Your Challenge (checked by AI on submission)
          </p>
          <button
            type="button"
            onClick={() => fetchBrief(true)}
            disabled={loadingBrief}
            className="text-[11px] text-gray-400 hover:text-purple-300 disabled:opacity-50"
          >
            {loadingBrief ? "Generating…" : "🔄 New challenge"}
          </button>
        </div>

        {loadingBrief && !problemStatement && (
          <p className="mt-2 text-xs text-gray-400">Generating a project brief for this skill…</p>
        )}

        {briefError && (
          <p className="mt-2 text-xs text-red-400">{briefError}</p>
        )}

        {problemStatement && (
          <div className="mt-2">
            <p className="text-sm font-semibold text-white">{problemStatement.title}</p>
            <p className="mt-1 text-xs leading-5 text-gray-300">{problemStatement.description}</p>
            {problemStatement.requirements?.length > 0 && (
              <ul className="mt-2 space-y-1">
                {problemStatement.requirements.map((r, i) => (
                  <li key={i} className="text-xs text-gray-400">
                    ☐ {r}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {resources.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-semibold text-gray-300">
            Free resources — check off what you've actually gone through:
          </p>
          <div className="space-y-1.5">
            {resources.map((r) => (
              <label
                key={r.url}
                className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={completedSet.has(r.title)}
                  onChange={() => handleToggle(r.title)}
                  className="accent-brand-blue"
                />
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-blue hover:underline"
                >
                  📘 {r.title}
                </a>
              </label>
            ))}
          </div>
        </div>
      )}

      {course.githubTopicUrl && (
        <a
          href={course.githubTopicUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-xs text-gray-300 hover:text-brand-blue"
        >
          🔗 Browse example projects on GitHub
        </a>
      )}

      <div>
        <p className="mb-1.5 text-xs font-semibold text-gray-300">
          Built the challenge above? Submit it — the AI checks your repo against it
          and marks this complete only if it's a real match:
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="url"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="https://github.com/you/project"
            className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white placeholder-gray-500 focus:border-brand-blue focus:outline-none"
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={verifying}
            className="whitespace-nowrap rounded-lg bg-brand-blue px-4 py-2 text-xs font-semibold text-white disabled:opacity-60"
          >
            {verifying ? "AI reviewing..." : "Submit for AI review"}
          </button>
        </div>
        {result && (
          <p className={`mt-2 text-xs ${result.ok ? "text-green-400" : "text-red-400"}`}>
            {result.message}
          </p>
        )}
      </div>
    </div>
  );
}

export default CourseProgressPanel;
