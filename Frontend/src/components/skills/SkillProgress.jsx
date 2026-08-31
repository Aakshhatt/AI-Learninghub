import React from "react";

const SkillProgress = ({ label, percent, color = "#5b8def", showValue = true }) => {
  const safePercent = Math.min(100, Math.max(0, percent));

  return (
    <div>
      {label && (
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-400">{label}</span>
          {showValue && <span className="font-semibold text-white">{safePercent}%</span>}
        </div>
      )}
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${safePercent}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
};

export default SkillProgress;