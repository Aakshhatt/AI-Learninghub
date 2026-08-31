import React from "react";
import CourseCard from "./CourseCard";

function RecommendedCourses({ courses = [], onSubmitProject }) {
  return (
    <div>

      {/* ================= HEADER ================= */}

      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">

        <div>

          <div className="flex items-center gap-2">

            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
              AI
            </span>

            <h2 className="text-xl font-bold text-white">
              Recommended For You
            </h2>

          </div>

          <p className="mt-1 text-sm text-gray-400">
            Personalized recommendations based on your goals and skills.
          </p>

        </div>

        {/* ================= AI BADGE ================= */}

        <span className="
          w-fit
          rounded-full
          bg-purple-500/10
          px-3
          py-1
          text-xs
          font-semibold
          text-purple-400
        ">
          AI Powered
        </span>

      </div>

      {/* ================= RECOMMENDED COURSES ================= */}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            recommended
            onSubmitProject={onSubmitProject}
          />
        ))}

      </div>

    </div>
  );
}

export default RecommendedCourses;