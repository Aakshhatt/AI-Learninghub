import React from "react";

const AIRecommendation = ({ message = "Focus next on React state management and API integration." }) => {
  return (
    <div className="bg-brand-blue/10 border border-brand-blue/20 rounded-2xl p-5 flex gap-3">
      <div className="w-9 h-9 bg-brand-blue rounded-lg flex items-center justify-center text-white shrink-0">✦</div>
      <div>
        <p className="text-sm font-semibold text-blue-200">AI Recommendation</p>
        <p className="mt-1 text-sm text-blue-300">{message}</p>
      </div>
    </div>
  );
};

export default AIRecommendation;