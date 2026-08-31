import React, { useEffect, useState } from "react";
import { getRoadmapProgress } from "../../services/roadmapService";
import { getTrackById } from "../../data/careerTracks";
import { useAuth } from "../../context/AuthContext";

const UpcomingMilestones = () => {
  const { isLoggedIn } = useAuth();
  const [nextStep, setNextStep] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        const roadmap = await getRoadmapProgress();
        if (!isMounted) return;

        // AI-picked tracks carry their own full step data (customTrack) —
        // only fall back to the fixed legacy list for pre-AI-wizard accounts.
        const track =
          roadmap.customTrack ||
          (roadmap.roadmapTrackId ? getTrackById(roadmap.roadmapTrackId) : null);
        const step = track?.steps?.[roadmap.unlockedStepIndex];
        setNextStep(step || null);
      } catch (error) {
        console.error("Failed to load roadmap for milestones:", error);
      } finally {
        if (isMounted) setLoaded(true);
      }
    };

    if (isLoggedIn) load();
    else setLoaded(true);

    return () => {
      isMounted = false;
    };
  }, [isLoggedIn]);

  return (
    <div className="bg-brand-navy border border-white/10 rounded-2xl p-6">
      <h3 className="font-semibold text-white mb-4">Upcoming Milestones</h3>

      {!loaded ? (
        <p className="text-sm text-gray-500">Loading...</p>
      ) : nextStep ? (
        <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl">
          <span className="text-2xl">🚀</span>
          <div>
            <p className="text-white font-medium">Project: {nextStep.project.title}</p>
            <p className="text-xs text-gray-500">
              Difficulty: {nextStep.project.difficulty}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl">
          <span className="text-2xl">🗺️</span>
          <div>
            <p className="text-white font-medium">No active roadmap yet</p>
            <p className="text-xs text-gray-500">
              Visit the Roadmap page to choose a career track.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpcomingMilestones;
