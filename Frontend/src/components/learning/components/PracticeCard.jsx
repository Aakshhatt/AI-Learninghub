import React from "react";

function PracticeCard({
  title,
  questions = 10,
  difficulty = "Medium",
  completed = 0,
}) {
  const progress = Math.min((completed / questions) * 100, 100);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

      <div className="flex items-start justify-between">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-xl dark:bg-orange-500/10">
          💻
        </div>

        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
          {difficulty}
        </span>

      </div>

      <h3 className="mt-4 font-bold">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        {questions} practice questions
      </p>

      <div className="mt-4">

        <div className="mb-2 flex justify-between text-xs">
          <span>
            Progress
          </span>

          <span>
            {completed}/{questions}
          </span>
        </div>

        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-orange-500"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

      </div>

      <button className="mt-5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
        Start Practice →
      </button>

    </div>
  );
}

export default PracticeCard;