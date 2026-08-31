import React from "react";

const RecentAchievements = ({ count = 9, newThisMonth = 3 }) => {
  return (
    <div className="bg-brand-navy border border-white/10 rounded-2xl p-6">
      <p className="text-sm text-gray-400">Achievements</p>
      <p className="text-3xl font-bold text-white mt-1">{count} 🏆</p>
      <p className="mt-2 text-xs text-gray-500">{newThisMonth} earned this month</p>
    </div>
  );
};

export default RecentAchievements;