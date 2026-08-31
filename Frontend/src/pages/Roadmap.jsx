import React, { useEffect, useMemo, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getTrackById } from "../data/careerTracks";
import RoadmapWizard from "../components/roadmap/RoadmapWizard";
import RoadmapPortalIntro from "../components/common/RoadmapPortalIntro";
import {
  getRoadmapProgress,
  completeStep,
} from "../services/roadmapService";

const DIFFICULTY_COLORS = {
  Easy: "bg-green-500/15 text-green-400 border-green-500/30",
  Medium: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  Hard: "bg-orange-500/15 text-orange-400 border-orange-500/30",
  Expert: "bg-red-500/15 text-red-400 border-red-500/30",
};

const Roadmap = ({ user, onLogout }) => {
  const [loading, setLoading] = useState(true);
  const [trackId, setTrackId] = useState(null);
  const [customTrack, setCustomTrack] = useState(null);
  const [unlockedStepIndex, setUnlockedStepIndex] = useState(0);
  const [completedProjects, setCompletedProjects] = useState([]);

  const [proofLink, setProofLink] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // AI-generated tracks carry their full step/project data with them
  // (customTrack). Any account that picked one of the old fixed tracks
  // before the AI roadmap wizard shipped still resolves by id, so nobody's
  // existing progress breaks.
  const track = customTrack || (trackId ? getTrackById(trackId) : null);

  // ===============================
  // LOAD ROADMAP STATE
  // ===============================

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        const roadmap = await getRoadmapProgress();
        if (!isMounted) return;

        setTrackId(roadmap.roadmapTrackId);
        setCustomTrack(roadmap.customTrack || null);
        setUnlockedStepIndex(roadmap.unlockedStepIndex || 0);
        setCompletedProjects(roadmap.completedProjects || []);
      } catch (err) {
        console.error("Failed to load roadmap:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  const proofByStepIndex = useMemo(() => {
    const map = {};
    completedProjects.forEach((p) => {
      map[p.stepIndex] = p;
    });
    return map;
  }, [completedProjects]);

  // ===============================
  // TRACK SELECTION (via the AI roadmap wizard)
  // ===============================

  const handleTrackChosen = (chosenTrack) => {
    setError("");
    setMessage("");
    setTrackId(chosenTrack.id);
    setCustomTrack(chosenTrack);
    setUnlockedStepIndex(0);
    setCompletedProjects([]);
  };

  const handleSwitchTrack = () => {
    setTrackId(null);
    setCustomTrack(null);
    setUnlockedStepIndex(0);
    setCompletedProjects([]);
    setMessage("");
    setError("");
  };

  // ===============================
  // COMPLETE CURRENT STEP'S PROJECT
  // ===============================

  const handleCompleteStep = async (stepIndex) => {
    if (!proofLink.trim()) {
      setError("Paste a link to your finished project (e.g. a GitHub repo) first.");
      return;
    }

    const step = track?.steps?.[stepIndex];

    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      const data = await completeStep({
        stepIndex,
        proofLink: proofLink.trim(),
        projectTitle: step?.project?.title,
        projectDescription: step?.project?.description,
        skills: step?.skills,
      });
      setUnlockedStepIndex(data.unlockedStepIndex);
      setCompletedProjects(data.completedProjects);
      setMessage(data.message);
      setProofLink("");
    } catch (err) {
      // The backend's AI reviewer sends back why a project didn't pass —
      // show that directly so it's clear this isn't a random rejection.
      setError(err.message || "Failed to submit project.");
    } finally {
      setSubmitting(false);
    }
  };

  // ===============================
  // RENDER
  // ===============================

  return (
    <DashboardLayout user={user} onLogout={onLogout} title="Roadmap">
      <RoadmapPortalIntro />
      <div className="max-w-4xl mx-auto">

        {loading ? (
          <div className="text-center text-gray-400 py-20">Loading your roadmap...</div>
        ) : !track ? (
          // =========== AI ROADMAP WIZARD ===========
          <RoadmapWizard onTrackChosen={handleTrackChosen} />
        ) : (
          // =========== ROADMAP TIMELINE ===========
          <div>
            <div className="mb-8 flex items-center justify-between flex-wrap gap-3">
              <div>
                <h2 className="text-2xl font-bold text-white">{track.label}</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Step {Math.min(unlockedStepIndex + 1, track.steps.length)} of {track.steps.length}
                </p>
              </div>
              <button
                onClick={handleSwitchTrack}
                className="text-sm text-gray-400 hover:text-white underline"
              >
                Switch track
              </button>
            </div>

            {message && (
              <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">
                {message}
              </div>
            )}

            <div className="space-y-4">
              {track.steps.map((step, index) => {
                const isCompleted = index < unlockedStepIndex;
                const isCurrent = index === unlockedStepIndex;
                const isLocked = index > unlockedStepIndex;
                const proof = proofByStepIndex[index];

                return (
                  <div
                    key={step.id}
                    className={`rounded-2xl border p-5 ${
                      isCurrent
                        ? "border-brand-blue bg-brand-blue/5"
                        : isCompleted
                        ? "border-green-500/30 bg-green-500/5"
                        : "border-white/10 bg-brand-navy opacity-60"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          isCompleted
                            ? "bg-green-500 text-white"
                            : isCurrent
                            ? "bg-brand-blue text-white"
                            : "bg-white/10 text-gray-500"
                        }`}
                      >
                        {isCompleted ? "✓" : isLocked ? "🔒" : index + 1}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold text-white">{step.title}</h3>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full border ${DIFFICULTY_COLORS[step.project.difficulty]}`}
                          >
                            {step.project.difficulty}
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-gray-500">
                          Skills: {step.skills.join(", ")}
                        </p>

                        <div className="mt-3 rounded-xl bg-white/5 p-4">
                          <p className="text-sm font-medium text-white">
                            Project: {step.project.title}
                          </p>
                          <p className="mt-1 text-sm text-gray-400">
                            {step.project.description}
                          </p>
                          <a
                            href={step.project.githubTopicUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-block text-xs text-brand-blue hover:underline"
                          >
                            Browse example projects on GitHub ↗
                          </a>
                        </div>

                        {isCompleted && proof && (
                          <div className="mt-3 text-xs text-green-400">
                            <p>
                              ✓ AI-verified{typeof proof.aiScore === "number" ? ` (${proof.aiScore}/100)` : ""}:{" "}
                              <a
                                href={proof.proofLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline"
                              >
                                {proof.proofLink}
                              </a>
                            </p>
                            {proof.aiReason && (
                              <p className="mt-1 text-gray-400">“{proof.aiReason}”</p>
                            )}
                          </div>
                        )}

                        {isCurrent && (
                          <div className="mt-4">
                            <label className="block text-xs text-gray-400 mb-1">
                              Paste a link to your finished project (public GitHub repo). Our
                              AI will fetch it and check it actually matches this project
                              before unlocking the next step.
                            </label>
                            <div className="flex flex-col sm:flex-row gap-2">
                              <input
                                type="url"
                                value={proofLink}
                                onChange={(e) => setProofLink(e.target.value)}
                                placeholder="https://github.com/yourname/project"
                                className="flex-1 rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-blue"
                              />
                              <button
                                onClick={() => handleCompleteStep(index)}
                                disabled={submitting}
                                className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                              >
                                {submitting ? "AI reviewing..." : "Submit for AI review"}
                              </button>
                            </div>
                            {error && (
                              <p className="mt-2 text-xs text-red-400">{error}</p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {unlockedStepIndex >= track.steps.length && (
              <div className="mt-6 rounded-2xl border border-green-500/30 bg-green-500/10 p-6 text-center">
                <p className="text-lg font-semibold text-white">
                  🎉 You've completed the {track.label} track!
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  You built {track.steps.length} real projects, from {track.steps[0].project.difficulty} to {track.steps[track.steps.length - 1].project.difficulty}.
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </DashboardLayout>
  );
};

export default Roadmap;
