import React, { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { getProfile } from "../../../services/profileService";
import { getProgress } from "../../../services/progressService";
import { getRoadmapProgress } from "../../../services/roadmapService";
import computeSkillProgress from "../../../utils/computeSkillProgress";

function LearningProgress({ courses = [] }) {
  const { isLoggedIn } = useAuth();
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
        setSkills(
          computeSkillProgress({
            profileSkills: profile.skills || [],
            courseProgress,
            roadmap,
          })
        );
      } catch (error) {
        console.error("Failed to load skills for progress view:", error);
      }
    };

    if (isLoggedIn) loadSkills();
    else setSkills([]);

    return () => {
      isMounted = false;
    };
  }, [isLoggedIn]);

  // ===============================
  // DERIVE REAL STATS FROM ACTUAL COURSE PROGRESS
  // ===============================

  const started = courses.filter((c) => c.progress > 0);
  const completed = courses.filter((c) => c.progress >= 100);

  const overallProgress =
    started.length > 0
      ? Math.round(
          started.reduce((sum, c) => sum + c.progress, 0) / started.length
        )
      : 0;

  const learningHours = courses.reduce((sum, c) => {
    const hours = c.durationHours || 0;
    return sum + (hours * c.progress) / 100;
  }, 0);

  const stats = [
    {
      label: "Overall Progress",
      value: `${overallProgress}%`,
      icon: "📈",
    },
    {
      label: "Courses Started",
      value: String(started.length),
      icon: "📚",
    },
    {
      label: "Completed",
      value: String(completed.length),
      icon: "✅",
    },
    {
      label: "Learning Hours",
      value: `${Math.round(learningHours)}h`,
      icon: "⏱️",
    },
  ];

  return (
    <div>

      {/* ================= SECTION HEADER ================= */}

      <div className="mb-5">
        <h2 className="text-xl font-bold text-white">
          Your Learning Progress
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Track your learning journey and stay consistent.
        </p>
      </div>

      {/* ================= STATS ================= */}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {stats.map((stat) => (
          <div
            key={stat.label}
            className="glass-card p-5"
          >
            <div className="flex items-center justify-between">

              <span className="text-xl">
                {stat.icon}
              </span>

              <span className="text-2xl font-bold text-white">
                {stat.value}
              </span>

            </div>

            <p className="mt-3 text-sm text-gray-400">
              {stat.label}
            </p>
          </div>
        ))}

      </div>

      {/* ================= SKILL PROGRESS (from your Profile) ================= */}

      <div className="glass-card mt-5 p-6">

        <h3 className="font-semibold text-white">
          Skill Progress
        </h3>
        <p className="mt-1 text-xs text-gray-500">
          Moves only when you complete an AI-verified project.
        </p>

        {skills.length === 0 ? (
          <p className="mt-4 text-sm text-gray-400">
            Add skills on your Profile page to see them tracked here.
          </p>
        ) : (
          <div className="mt-5 space-y-5">

            {skills.map((skill) => (
              <div key={skill.id}>

                <div className="mb-2 flex justify-between text-sm">

                  <span className="text-white">
                    {skill.name}
                  </span>

                  <span className="font-medium text-gray-400">
                    {skill.currentLevel}%
                  </span>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/10">

                  <div
                    className="h-full rounded-full bg-brand-blue transition-all duration-500"
                    style={{
                      width: `${skill.currentLevel}%`,
                    }}
                  />

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default LearningProgress;
