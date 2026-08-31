import React from "react";

function ProjectCard({
  title,
  description,
  technologies = [],
  difficulty = "Intermediate",
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">

      <div className="flex items-center justify-between">

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl dark:bg-blue-500/10">
          🚀
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
          {difficulty}
        </span>

      </div>

      <h3 className="mt-5 text-lg font-bold">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
        {description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">

        {technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-md bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800"
          >
            {technology}
          </span>
        ))}

      </div>

      <button className="mt-6 w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
        Start Project →
      </button>

    </div>
  );
}

export default ProjectCard;