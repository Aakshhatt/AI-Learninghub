import React from "react";
import CourseProgressPanel from "./CourseProgressPanel";

function ContinueLearning({ course, onToggleResource, onVerify }) {
  // Nothing started yet
  if (!course) {
    return (
      <div className="glass-card overflow-hidden">
        <div className="p-6 text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue mx-auto">
            ▶
          </span>
          <h2 className="mt-3 text-xl font-bold text-white">
            No course in progress yet
          </h2>
          <p className="mt-1 text-sm text-gray-400">
            Check off a free resource or submit a project below and your progress will show up here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden">

      <div className="p-6">

        {/* ================= HEADER ================= */}

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <div className="flex items-center gap-2">

              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                ▶
              </span>

              <h2 className="text-xl font-bold text-white">
                Continue Learning
              </h2>

            </div>

            <p className="mt-1 text-sm text-gray-400">
              Pick up exactly where you left off.
            </p>

          </div>

          {/* PROGRESS BADGE */}

          <span className="w-fit rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-brand-blue">
            {course.verified ? "✓ " : ""}{course.progress}% Complete
          </span>

        </div>

        {/* ================= COURSE CONTENT ================= */}

        <div>

          {/* COURSE TITLE */}

          <p className="text-sm font-medium text-brand-blue">
            {course.title}
          </p>

          {/* CATEGORY */}

          <h3 className="mt-1 text-2xl font-bold text-white">
            {course.category}
          </h3>

          {/* META */}

          <p className="mt-2 text-sm text-gray-400">
            {course.lessons} lessons · {course.duration}
          </p>

          {/* ================= PROGRESS ================= */}

          <div className="mt-5">

            <div className="mb-2 flex justify-between text-xs">

              <span className="text-gray-400">
                {course.verified ? "Course Progress" : "Course Progress (self-reported)"}
              </span>

              <span className="font-semibold text-white">
                {course.progress}%
              </span>

            </div>

            <div className="h-2 overflow-hidden rounded-full bg-white/10">

              <div
                className="h-full rounded-full bg-brand-blue transition-all duration-500"
                style={{
                  width: `${course.progress}%`,
                }}
              />

            </div>

          </div>

          {/* ================= STUDY & SUBMIT PROJECT ================= */}

          <CourseProgressPanel
            course={course}
            onToggleResource={onToggleResource}
            onVerify={onVerify}
          />

        </div>

      </div>

    </div>
  );
}

export default ContinueLearning;
