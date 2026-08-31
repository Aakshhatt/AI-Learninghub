import React, { useMemo } from "react";

const SkillInsight = ({ skills }) => {
  const insight = useMemo(() => {
    if (!skills || skills.length === 0) return null;

    const priority = [...skills].sort(
      (a, b) => (b.targetLevel - b.currentLevel) - (a.targetLevel - a.currentLevel)
    )[0];

    const gap = priority.targetLevel - priority.currentLevel;

    return {
      skillName: priority.name,
      gap,
      message:
        gap > 25
          ? `${priority.name} has the biggest gap to close (${gap}%). Prioritize this before moving to advanced topics.`
          : gap > 10
          ? `You're making solid progress on ${priority.name}. A bit more focused practice will close the remaining ${gap}% gap.`
          : `${priority.name} is nearly at target level. You're in great shape here — keep it up.`,
    };
  }, [skills]);

  if (!insight) return null;

  return (
    <div className="mt-6 p-4 bg-brand-blue/10 border border-brand-blue/20 rounded-2xl">
      <div className="flex gap-3">
        <div className="w-9 h-9 shrink-0 bg-brand-blue rounded-lg flex items-center justify-center text-white">
          ✦
        </div>
        <div>
          <p className="text-sm font-semibold text-blue-200">AI Recommendation</p>
          <p className="mt-1 text-sm text-blue-300 leading-5">{insight.message}</p>
        </div>
      </div>
    </div>
  );
};

export default SkillInsight;