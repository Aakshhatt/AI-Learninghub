import React from "react";

const ProgressCard = ({ percent = 68 }) => {
  return (
    <div className="bg-brand-navy border border-white/10 rounded-2xl p-6">
      <p className="text-sm text-gray-400">Overall Progress</p>
      <p className="text-3xl font-bold text-white mt-1">{percent}%</p>
      <div className="mt-4 h-2 bg-white/10 rounded-full overflow-hidden">
        <div className="h-full bg-brand-blue rounded-full" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

export default ProgressCard;