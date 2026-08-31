import React from "react";
import SkillProgress from "./SkillProgress";

const SkillCard = ({ skill, onDelete }) => {
  const { name, category, icon, color, currentLevel, verifiedCount, targetLevel } = skill;

  return (
    <div className="glass-card p-5 relative group">
      {onDelete && (
        <button
          type="button"
          onClick={() => onDelete(skill.id)}
          className="absolute top-3 right-3 w-7 h-7 rounded-lg flex items-center justify-center text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition opacity-0 group-hover:opacity-100"
          aria-label={`Remove ${name}`}
          title="Remove skill"
        >
          ✕
        </button>
      )}

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
            style={{ backgroundColor: `${color}22`, border: `1px solid ${color}40` }}
          >
            {icon}
          </div>
          <div>
            <p className="font-semibold text-white text-sm">{name}</p>
            <p className="text-xs text-gray-500">{category}</p>
          </div>
        </div>
        <span className="text-lg font-bold text-white">{currentLevel}%</span>
      </div>

      <SkillProgress percent={currentLevel} color={color} showValue={false} />

      <div className="mt-2 flex items-center justify-between text-[11px] text-gray-500">
        <span>
          {typeof verifiedCount === "number"
            ? verifiedCount === 0
              ? "Not practiced yet"
              : `${verifiedCount} verified project${verifiedCount === 1 ? "" : "s"}`
            : null}
        </span>
        {typeof targetLevel === "number" && <span>Target: {targetLevel}%</span>}
      </div>
    </div>
  );
};

export default SkillCard;