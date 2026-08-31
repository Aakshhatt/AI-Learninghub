import React from "react";

const SkillGap = ({ skills }) => {
  const sorted = [...skills].sort(
    (a, b) => (b.targetLevel - b.currentLevel) - (a.targetLevel - a.currentLevel)
  );

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold text-white mb-1">Skill Gap Analysis</h3>
      <p className="text-sm text-gray-400 mb-6">
        Current level vs. what your target roadmap requires.
      </p>

      <div className="space-y-5">
        {sorted.map((skill) => {
          const gap = skill.targetLevel - skill.currentLevel;

          return (
            <div key={skill.id}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span>{skill.icon}</span>
                  <span className="text-sm font-medium text-white">{skill.name}</span>
                </div>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    gap > 25
                      ? "bg-red-500/15 text-red-400"
                      : gap > 10
                      ? "bg-yellow-500/15 text-yellow-400"
                      : "bg-green-500/15 text-green-400"
                  }`}
                >
                  {gap}% gap
                </span>
              </div>

              <div className="relative h-2.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-full rounded-full transition-all duration-700"
                  style={{ width: `${skill.currentLevel}%`, backgroundColor: skill.color }}
                />
                <div
                  className="absolute top-0 h-full w-0.5 bg-white/70"
                  style={{ left: `${skill.targetLevel}%` }}
                  title={`Target: ${skill.targetLevel}%`}
                />
              </div>

              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Current: {skill.currentLevel}%</span>
                <span>Target: {skill.targetLevel}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillGap;