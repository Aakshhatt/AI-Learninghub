import React, { useState } from "react";
import Button from "../common/Button";
import Loader from "../common/Loader";
import { suggestAIRoadmapTracks } from "../../services/aiService";
import { selectAITrack } from "../../services/roadmapService";

// Fixed, cheap-to-answer questions. The free-text "goal" answer is what
// really drives the AI, the rest just adds context so it can tailor
// difficulty/pacing instead of guessing.
const EXPERIENCE_OPTIONS = [
  "Complete beginner",
  "Some self-taught experience",
  "Intermediate (built a few projects)",
  "Advanced / already working in tech",
];

const TIME_OPTIONS = ["< 5 hrs/week", "5-10 hrs/week", "10-20 hrs/week", "20+ hrs/week"];

const DIFFICULTY_COLORS = {
  Easy: "bg-green-500/15 text-green-400 border-green-500/30",
  Medium: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  Hard: "bg-orange-500/15 text-orange-400 border-orange-500/30",
  Expert: "bg-red-500/15 text-red-400 border-red-500/30",
};

const Chip = ({ selected, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`rounded-full border px-4 py-2 text-sm transition ${
      selected
        ? "border-brand-blue bg-brand-blue/15 text-white"
        : "border-white/10 bg-white/5 text-gray-300 hover:border-white/30"
    }`}
  >
    {children}
  </button>
);

const RoadmapWizard = ({ onTrackChosen }) => {
  // step: "questions" -> "loading" -> "options" -> "saving"
  const [step, setStep] = useState("questions");
  const [goal, setGoal] = useState("");
  const [experience, setExperience] = useState(EXPERIENCE_OPTIONS[0]);
  const [timeCommitment, setTimeCommitment] = useState(TIME_OPTIONS[1]);
  const [interests, setInterests] = useState("");
  const [tracks, setTracks] = useState([]);
  const [error, setError] = useState("");
  const [choosingId, setChoosingId] = useState(null);

  const handleGetSuggestions = async () => {
    if (!goal.trim()) {
      setError("Tell the AI what you want to learn or become first.");
      return;
    }
    setError("");
    setStep("loading");
    try {
      const suggested = await suggestAIRoadmapTracks({
        goal: goal.trim(),
        experience,
        timeCommitment,
        interests: interests.trim(),
      });
      if (!suggested.length) {
        throw new Error("The AI didn't return any roadmap options. Please try again.");
      }
      setTracks(suggested);
      setStep("options");
    } catch (err) {
      setError(err.message || "Failed to generate roadmap options.");
      setStep("questions");
    }
  };

  const handleChooseTrack = async (track) => {
    setError("");
    setChoosingId(track.id);
    try {
      const data = await selectAITrack(track);
      onTrackChosen(data.customTrack || track);
    } catch (err) {
      setError(err.message || "Failed to save your roadmap.");
      setChoosingId(null);
    }
  };

  // =========== STEP: QUESTIONS ===========
  if (step === "questions" || step === "loading") {
    return (
      <div>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white">Let AI build your roadmap</h2>
          <p className="mt-2 text-gray-400">
            Tell the AI what you want to learn or become and it will design 5
            personalized career roadmaps — spanning different domains — for you to
            choose from. Every step and project after that comes from the one you pick.
          </p>
        </div>

        <div className="space-y-6 rounded-2xl border border-white/10 bg-brand-navy p-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              What do you want to learn or become?
            </label>
            <textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleGetSuggestions();
                }
              }}
              placeholder="e.g. I want to build AI-powered apps, or I want to become a full stack web developer..."
              rows={3}
              disabled={step === "loading"}
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/10 disabled:opacity-50"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Current experience level
            </label>
            <div className="flex flex-wrap gap-2">
              {EXPERIENCE_OPTIONS.map((opt) => (
                <Chip key={opt} selected={experience === opt} onClick={() => setExperience(opt)}>
                  {opt}
                </Chip>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Time you can commit
            </label>
            <div className="flex flex-wrap gap-2">
              {TIME_OPTIONS.map((opt) => (
                <Chip
                  key={opt}
                  selected={timeCommitment === opt}
                  onClick={() => setTimeCommitment(opt)}
                >
                  {opt}
                </Chip>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Anything else? (optional)
            </label>
            <input
              type="text"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              placeholder="e.g. I enjoy design, I'm strong at math, I prefer visual projects..."
              disabled={step === "loading"}
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/10 disabled:opacity-50"
            />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <Button
            variant="accent"
            onClick={handleGetSuggestions}
            disabled={step === "loading"}
            className="w-full sm:w-auto"
          >
            {step === "loading" ? (
              <span className="flex items-center gap-2">
                <Loader size="sm" /> AI is designing your options...
              </span>
            ) : (
              "Get my 5 roadmap options"
            )}
          </Button>
          <p className="text-xs text-gray-500">
            Tip: press Enter in the goal box to submit.
          </p>
        </div>
      </div>
    );
  }

  // =========== STEP: OPTIONS ===========
  return (
    <div>
      <div className="mb-6 flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold text-white">Choose your roadmap</h2>
          <p className="mt-2 text-gray-400">
            Based on your answers, the AI designed these {tracks.length} paths, each
            with its own full project roadmap. Pick one to make it yours.
          </p>
        </div>
        <button
          onClick={() => setStep("questions")}
          className="text-sm text-gray-400 hover:text-white underline"
        >
          ← Edit answers
        </button>
      </div>

      {error && <p className="mb-4 text-sm text-red-400">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tracks.map((track) => (
          <div
            key={track.id}
            className="flex flex-col rounded-2xl border border-white/10 bg-brand-navy p-5"
          >
            <h3 className="font-semibold text-white">{track.label}</h3>
            {track.summary && <p className="mt-2 text-sm text-gray-400">{track.summary}</p>}
            {track.matchReason && (
              <p className="mt-2 text-xs text-brand-blue">{track.matchReason}</p>
            )}

            <p className="mt-3 text-xs text-gray-500">
              {track.steps.length} steps ·{" "}
              <span
                className={`inline-block rounded-full border px-2 py-0.5 ${
                  DIFFICULTY_COLORS[track.steps[0]?.project?.difficulty] || ""
                }`}
              >
                {track.steps[0]?.project?.difficulty}
              </span>{" "}
              →{" "}
              <span
                className={`inline-block rounded-full border px-2 py-0.5 ${
                  DIFFICULTY_COLORS[track.steps[track.steps.length - 1]?.project?.difficulty] || ""
                }`}
              >
                {track.steps[track.steps.length - 1]?.project?.difficulty}
              </span>
            </p>

            {/* Full roadmap for this option — every step, not a preview */}
            <ol className="mt-3 flex-1 space-y-2 max-h-72 overflow-y-auto pr-1 text-xs text-gray-400">
              {track.steps.map((s, i) => (
                <li key={s.id} className="rounded-lg bg-white/5 p-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-gray-200">
                      {i + 1}. {s.title}
                    </span>
                    <span
                      className={`shrink-0 rounded-full border px-1.5 py-0.5 text-[10px] ${
                        DIFFICULTY_COLORS[s.project.difficulty] || ""
                      }`}
                    >
                      {s.project.difficulty}
                    </span>
                  </div>
                  <p className="mt-1 text-gray-500">Project: {s.project.title}</p>
                </li>
              ))}
            </ol>

            <Button
              variant="accent"
              onClick={() => handleChooseTrack(track)}
              disabled={choosingId !== null}
              className="mt-4 w-full"
            >
              {choosingId === track.id ? "Saving..." : "Choose this path"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoadmapWizard;
