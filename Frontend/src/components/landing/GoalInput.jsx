import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { matchTrackToGoal } from "../../data/careerTracks";
import { selectTrack } from "../../services/roadmapService";

const GoalInput = () => {
  const [goal, setGoal] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { requireAuth } = useAuth();
  const navigate = useNavigate();

  const suggestions = [
    "I want to become a Full Stack Developer",
    "I want to learn AI and Machine Learning",
    "I want to become a Data Scientist",
    "I want to improve my programming skills",
  ];

  const handleSuggestion = (suggestion) => {
    setGoal(suggestion);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!requireAuth()) return;

    if (!goal.trim()) {
      setError("Please tell us about your learning goal.");
      return;
    }

    setIsLoading(true);

    try {
      // Match the goal text to one of our real career tracks and start
      // the user on it, then take them to the actual roadmap.
      const matchedTrack = matchTrackToGoal(goal);
      await selectTrack(matchedTrack.id);
      navigate("/roadmap");
    } catch (err) {
      setError(err.message || "Failed to generate your roadmap. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <section id="goal" className="py-24">
      <div className="max-w-5xl mx-auto px-6 -mt-20">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="eyebrow-badge">
            <span>✦</span> Start With Your Goal
          </span>

          <h2 className="section-heading mt-5">
            Tell AI Where You Want to Go
          </h2>

          <p className="section-subtext mt-4">
            Describe your career goal, learning goal, or anything you want to
            achieve. You don't need to choose from a fixed list.
          </p>
        </div>

        {/* Goal Card */}
        <div className="mt-12 glass-card p-1">
          <div className="rounded-[18px] p-6 md:p-9">

            <form onSubmit={handleSubmit}>

              {/* Goal Label */}
              <div className="flex items-center justify-between mb-3">
                <label
                  htmlFor="learning-goal"
                  className="text-sm font-semibold text-gray-200"
                >
                  Your Goal
                </label>

                <span className="text-xs text-gray-500">
                  {goal.length}/500
                </span>
              </div>

              {/* Textarea */}
              <textarea
                id="learning-goal"
                value={goal}
                onChange={(e) => {
                  if (e.target.value.length <= 500) {
                    setGoal(e.target.value);
                  }
                }}
                placeholder="Example: I want to become an AI Engineer and I already know Python. I can study around 2 hours every day..."
                rows={6}
                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 outline-none resize-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition"
              />

              {/* Suggestions */}
              <div className="mt-5">
                <p className="text-sm font-medium text-gray-400 mb-3">
                  Need inspiration?
                </p>

                <div className="flex flex-wrap gap-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => handleSuggestion(suggestion)}
                      className="suggestion-chip px-3 py-2 rounded-lg text-xs sm:text-sm"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Roadmap Button */}
              {error && (
                <p className="mt-4 text-sm text-red-400">{error}</p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="mt-8 w-full py-4 bg-blue-500 text-white rounded-xl font-semibold hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed transition shadow-lg shadow-purple-500/20"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Understanding Your Goal...
                  </span>
                ) : (
                  "Generate My Learning Roadmap →"
                )}
              </button>
            </form>

            {/* AI Information */}
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
              <div className="w-9 h-9 shrink-0 rounded-lg flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/10">
                🤖
              </div>

              <p className="text-sm text-gray-400 leading-5">
                Our AI will use your goal to understand your learning needs and
                eventually recommend skills, courses, projects, and a
                personalized roadmap.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default GoalInput;