import React from "react";

function VideoCard({
  title,
  duration,
  instructor = "AI Learning Hub",
  completed = false,
}) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">

      <div className="relative flex h-40 items-center justify-center bg-slate-900">

        <button className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl shadow-lg transition group-hover:scale-110">
          ▶
        </button>

        <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-1 text-xs text-white">
          {duration}
        </span>

      </div>

      <div className="p-5">

        <div className="flex items-start justify-between gap-3">

          <h3 className="font-bold">
            {title}
          </h3>

          {completed && (
            <span>
              ✅
            </span>
          )}

        </div>

        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {instructor}
        </p>

        <button className="mt-4 text-sm font-semibold text-blue-600 dark:text-blue-400">
          Watch Video →
        </button>

      </div>

    </div>
  );
}

export default VideoCard;