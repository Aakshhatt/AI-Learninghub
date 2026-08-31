import React from "react";

function ResourceCard({
  title,
  type = "Article",
  duration = "10 min",
  description,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">

      <div className="flex items-center justify-between">

        <span className="text-2xl">
          📄
        </span>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium dark:bg-slate-800">
          {type}
        </span>

      </div>

      <h3 className="mt-4 font-bold">
        {title}
      </h3>

      {description && (
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {description}
        </p>
      )}

      <div className="mt-4 flex items-center justify-between">

        <span className="text-xs text-slate-500">
          ⏱ {duration}
        </span>

        <button className="text-sm font-semibold text-blue-600 dark:text-blue-400">
          Open →
        </button>

      </div>

    </div>
  );
}

export default ResourceCard;