import React from "react";
import CourseCard from "./CourseCard";

function CourseList({ courses = [], onToggleResource, onVerify }) {
  if (courses.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">

        <div className="text-4xl">
          🔎
        </div>

        <h3 className="mt-4 text-lg font-bold">
          No learning content found
        </h3>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Try changing your search or filters.
        </p>

      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          onToggleResource={onToggleResource}
          onVerify={onVerify}
        />
      ))}
    </div>
  );
}

export default CourseList;