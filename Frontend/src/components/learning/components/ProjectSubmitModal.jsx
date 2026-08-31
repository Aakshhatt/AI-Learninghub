import React, { useState } from "react";
import { submitProject } from "../../../services/projectService";

function ProjectSubmitModal({ target, onClose, onVerified }) {
  const [githubUrl, setGithubUrl] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  if (!target) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!githubUrl.trim()) {
      setError("Paste a link to your GitHub repository.");
      return;
    }

    setSubmitting(true);
    setResult(null);

    try {
      const data = await submitProject({
        githubUrl: githubUrl.trim(),
        description,
        targetTitle: target.title,
        targetDescription: target.description,
        courseId: target.courseId,
        courseTitle: target.courseTitle,
        skillName: target.skillName,
        trackStepIndex: target.trackStepIndex,
      });

      setResult(data);
      if (data.verdict?.verified && onVerified) {
        onVerified(data);
      }
    } catch (err) {
      setError(err.message || "Failed to submit for review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-brand-navy p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-white">Submit for AI Review</h3>
            <p className="mt-1 text-xs text-gray-400">{target.title}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-lg leading-none"
          >
            ✕
          </button>
        </div>

        <p className="mt-3 text-xs text-gray-500">
          Paste your GitHub repo link below. Our AI will check the repo against
          this project's requirements and only mark it complete if it's a
          genuine, working attempt — no manual "mark as done".
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <input
            type="url"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="https://github.com/yourname/project"
            disabled={submitting}
            className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-blue"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Briefly describe what you built (optional, helps the AI)"
            disabled={submitting}
            rows={2}
            className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-blue resize-none"
          />

          {error && <p className="text-xs text-red-400">{error}</p>}

          {result && (
            <div
              className={`rounded-lg p-3 text-xs ${
                result.verdict?.verified
                  ? "bg-green-500/10 text-green-400 border border-green-500/30"
                  : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/30"
              }`}
            >
              {result.message}
            </div>
          )}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {submitting ? "AI is reviewing..." : "Submit for Review"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/15 px-4 py-2 text-sm text-white hover:bg-white/10"
            >
              {result?.verdict?.verified ? "Done" : "Cancel"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProjectSubmitModal;
