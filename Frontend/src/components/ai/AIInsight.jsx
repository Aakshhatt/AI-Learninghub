import React from "react";

const AIInsight = () => {
  return (
    <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20">
      <div className="flex items-start gap-3">

        <div className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center bg-purple-500/10 border border-purple-500/20">
          ✨
        </div>

        <div>
          <p className="text-sm font-semibold text-white">
            AI Insight
          </p>

          <p className="mt-1 text-xs leading-5 text-gray-400">
            Start with your goal and I'll help you identify the right skills,
            learning path, projects, and career direction.
          </p>
        </div>

      </div>
    </div>
  );
};

export default AIInsight;