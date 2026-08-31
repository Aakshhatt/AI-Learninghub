import React from "react";

function TopicCard({
  title,
  description,
  duration,
  level = "Beginner",
  completed = false,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900">

      <div className="flex items-start justify-between gap-4">

        <div>
          <h3 className="font-semibold">
            {title}
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>

        <span className="text-xl">
          {completed ? "✅" : "○"}
        </span>

      </div>

      <div className="mt-4 flex items-center justify-between">

        <div className="flex gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>⏱ {duration}</span>
          <span>•</span>
          <span>{level}</span>
        </div>

        <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400">
          {completed ? "Review" : "Start →"}
        </button>

      </div>

    </div>
  );
}

export default TopicCard;