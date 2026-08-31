import React, { useState, useEffect } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import SkillCard from "../components/skills/SkillCard";
import SkillGap from "../components/skills/SkillGap";
import SkillRadar from "../components/skills/SkillRadar";
import SkillInsight from "../components/skills/SkillInsight";
import computeSkillProgress from "../utils/computeSkillProgress";
import ProfileGate from "../components/common/ProfileGate";
import { Link } from "react-router-dom";
import { getProfile } from "../services/profileService";
import { getProgress } from "../services/progressService";
import { getRoadmapProgress } from "../services/roadmapService";

const Skills = ({ user, onLogout }) => {
  const [skills, setSkills] = useState([]);

  const loadSkillsFromProfile = async () => {
    try {
      const [profile, courseProgress, roadmap] = await Promise.all([
        getProfile(),
        getProgress(),
        getRoadmapProgress(),
      ]);
      const mapped = computeSkillProgress({
        profileSkills: profile.skills || [],
        courseProgress,
        roadmap,
      });
      setSkills(mapped);
    } catch (error) {
      console.error("Failed to load skills from profile:", error);
      setSkills([]);
    }
  };

  useEffect(() => {
    if (user) loadSkillsFromProfile();
  }, [user]);

  return (
    <div className="min-h-screen flex bg-brand-dark">

      <aside className="hidden lg:block w-64 shrink-0">
        <Sidebar onLogout={onLogout} />
      </aside>

      <div className="flex-1 min-w-0">
        <Topbar user={user} />

        <main className="p-6 lg:p-8">

          <ProfileGate feature="Skills">

          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-white">Skills</h1>
              <p className="text-gray-400 text-sm mt-1">
                Skills you added in your profile — % only moves once you complete
                an AI-verified project on the Learning Hub or Roadmap.
              </p>
            </div>

            <button
              type="button"
              onClick={loadSkillsFromProfile}
              className="text-xs text-gray-500 hover:text-gray-300 transition"
            >
              ↻ Refresh
            </button>
          </div>

          {skills.length === 0 ? (
            <div className="glass-card p-10 text-center">
              <p className="text-gray-400 mb-4">
                No skills found. Add skills from your Profile page first — they'll show up here automatically.
              </p>
              <Link
                to="/profile"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-blue to-purple-500 hover:brightness-110 transition"
              >
                Go to Profile →
              </Link>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
                {skills.map((skill) => (
                  <SkillCard key={skill.id} skill={skill} />
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <SkillRadar skills={skills} />

                <div>
                  <SkillGap skills={skills} />
                  <SkillInsight skills={skills} />
                </div>
              </div>
            </>
          )}

          </ProfileGate>

        </main>
      </div>

    </div>
  );
};

export default Skills;