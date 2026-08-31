import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getProfile } from "../../services/profileService";
import { getProgress } from "../../services/progressService";
import { getRoadmapProgress } from "../../services/roadmapService";
import computeSkillProgress from "../../utils/computeSkillProgress";

const COLOR_CLASSES = [
  "bg-brand-blue",
  "bg-purple-500",
  "bg-green-500",
  "bg-amber-500",
  "bg-pink-500",
];

const ContinueLearning = () => {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const loadSkills = async () => {
      try {
        const [profile, courseProgress, roadmap] = await Promise.all([
          getProfile(),
          getProgress(),
          getRoadmapProgress(),
        ]);
        if (!isMounted) return;
        const mapped = computeSkillProgress({
          profileSkills: profile.skills || [],
          courseProgress,
          roadmap,
        });
        setSkills(mapped.slice(0, 3));
      } catch (error) {
        console.error("Failed to load skills:", error);
      }
    };

    if (isLoggedIn) loadSkills();
    else setSkills([]);

    return () => {
      isMounted = false;
    };
  }, [isLoggedIn]);

  return (
    <div className="bg-brand-navy border border-white/10 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-white">Continue Learning</h3>
        <button
          type="button"
          onClick={() => navigate("/skills")}
          className="text-xs text-brand-blue hover:underline"
        >
          View all
        </button>
      </div>

      {skills.length === 0 ? (
        <p className="text-sm text-gray-400">
          Add skills on your Profile page to track them here.
        </p>
      ) : (
        skills.map((skill, index) => (
          <div key={skill.id} className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">{skill.name}</span>
              <span className="font-semibold text-white">
                {skill.currentLevel}%
              </span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full ${COLOR_CLASSES[index % COLOR_CLASSES.length]} rounded-full`}
                style={{ width: `${skill.currentLevel}%` }}
              />
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ContinueLearning;
