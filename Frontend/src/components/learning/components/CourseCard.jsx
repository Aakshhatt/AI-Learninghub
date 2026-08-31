import React, { useState } from "react";
import CourseProgressPanel from "./CourseProgressPanel";

function CourseCard({ course, recommended = false, onToggleResource, onVerify }) {
  const [showResources, setShowResources] = useState(false);
  return (
    <article className="glass-card group flex h-full flex-col overflow-hidden">

      {/* ================= TOP ================= */}

      <div className="
        relative
        flex
        h-32
        items-center
        justify-center
        bg-gradient-to-br
        from-blue-600/10
        via-purple-600/10
        to-cyan-500/10
      ">

        {/* COURSE ICON */}

        <div className="
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          bg-white/10
          text-xl
          font-bold
          text-white
          shadow-lg
          backdrop-blur-sm
        ">
          {course.icon}
        </div>

        {/* AI PICK */}

        {(recommended || course.aiRecommended) && (
          <span className="
            absolute
            right-3
            top-3
            rounded-full
            bg-purple-500/15
            px-3
            py-1
            text-xs
            font-semibold
            text-purple-400
          ">
            AI Pick
          </span>
        )}

      </div>

      {/* ================= CONTENT ================= */}

      <div className="flex flex-1 flex-col p-5">

        {/* CATEGORY + LEVEL */}

        <div className="flex items-center justify-between gap-3">

          <span className="text-xs font-semibold text-brand-blue">
            {course.category}
          </span>

          <span className="text-xs text-gray-400">
            {course.level}
          </span>

        </div>

        {/* TITLE */}

        <h3 className="
          mt-2
          text-lg
          font-bold
          text-white
          transition-colors
          duration-300
          group-hover:text-brand-blue
        ">
          {course.title}
        </h3>

        {/* DESCRIPTION */}

        <p className="
          mt-2
          line-clamp-2
          text-sm
          leading-6
          text-gray-400
        ">
          {course.description}
        </p>

        {/* ================= META ================= */}

        <div className="
          mt-4
          flex
          flex-wrap
          gap-3
          text-xs
          text-gray-400
        ">

          <span>
            ⏱ {course.duration}
          </span>

          <span>
            📖 {course.lessons} lessons
          </span>

          {course.rating && (
            <span>
              ⭐ {course.rating}
            </span>
          )}

        </div>

        {/* ================= WHY AI RECOMMENDED THIS ================= */}

        {course.whyRecommended && (
          <p className="mt-3 rounded-lg bg-purple-500/10 px-3 py-2 text-xs text-purple-300">
            🤖 {course.whyRecommended}
          </p>
        )}

        {/* ================= PROGRESS ================= */}

        {course.progress > 0 && (
          <div className="mt-5">

            <div className="mb-2 flex justify-between text-xs">

              <span className="text-gray-400">
                {course.verified ? "Progress" : "Progress (self-reported)"}
              </span>

              <span className="font-semibold text-white">
                {course.verified ? "✓ " : ""}{course.progress}%
              </span>

            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">

              <div
                className="
                  h-full
                  rounded-full
                  bg-brand-blue
                  transition-all
                  duration-500
                "
                style={{
                  width: `${course.progress}%`,
                }}
              />

            </div>

          </div>
        )}

        {/* ================= TAGS ================= */}

        <div className="mt-4 flex flex-wrap gap-2">

          {course.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="
                rounded-md
                border
                border-white/10
                bg-white/5
                px-2
                py-1
                text-[11px]
                text-gray-400
                transition-colors
                duration-200
                hover:border-brand-blue/40
                hover:text-brand-blue
              "
            >
              {tag}
            </span>
          ))}

        </div>

        {/* ================= STUDY & SUBMIT PROJECT ================= */}

        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowResources((v) => !v)}
            className="text-xs font-semibold text-brand-blue hover:underline"
          >
            {showResources
              ? "Hide details ▲"
              : course.verified
              ? "View verified project ▲"
              : "Study & submit project ▼"}
          </button>

          {showResources && (
            <CourseProgressPanel
              course={course}
              onToggleResource={onToggleResource}
              onVerify={onVerify}
            />
          )}
        </div>

        {/* ================= STATUS ================= */}

        <div className="mt-auto pt-5">

          <button
            type="button"
            onClick={() => setShowResources(true)}
            className="
              w-full
              rounded-xl
              bg-brand-blue
              px-4
              py-3
              text-sm
              font-semibold
              text-white
              shadow-lg
              shadow-blue-500/20
              transition-all
              duration-300
              hover:brightness-110
              hover:-translate-y-0.5
              active:scale-95
            "
          >
            {course.verified
              ? "Completed ✓ — View project"
              : course.progress > 0
              ? "Continue →"
              : "Start Learning →"}
          </button>

        </div>

      </div>

    </article>
  );
}

export default CourseCard;