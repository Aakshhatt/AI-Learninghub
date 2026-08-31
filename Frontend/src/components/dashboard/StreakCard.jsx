import React from "react";

const StreakCard = ({ days = 12 }) => {
  return (
    <div className="bg-brand-navy border border-white/10 rounded-2xl p-6">
      <p className="text-sm text-gray-400">Current Streak</p>
      <p className="text-3xl font-bold text-white mt-1">{days} days 🔥</p>
      <p className="mt-2 text-xs text-gray-500">Keep it going!</p>
    </div>
  );
};

export default StreakCard;