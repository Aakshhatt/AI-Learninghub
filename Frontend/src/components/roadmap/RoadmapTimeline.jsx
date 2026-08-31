import React, { useEffect, useMemo, useState } from "react";
import RoadmapNode from "./RoadmapNode";

const RoadmapTimeline = ({
  roadmap = [],
  title = "Your Learning Roadmap",
  description = "A personalized path based on your goals, skills and learning preferences.",
}) => {

  const [completedSteps, setCompletedSteps] = useState({});

  /*
  ----------------------------------------------------
  LOAD COMPLETED STEPS
  ----------------------------------------------------
  */

  useEffect(() => {
    try {
      const saved = localStorage.getItem(
        "aiLearningRoadmapProgress"
      );

      if (saved) {
        setCompletedSteps(JSON.parse(saved));
      }
    } catch (error) {
      console.error(
        "Failed to load roadmap progress:",
        error
      );
    }
  }, []);

  /*
  ----------------------------------------------------
  SAVE PROGRESS
  ----------------------------------------------------
  */

  useEffect(() => {
    localStorage.setItem(
      "aiLearningRoadmapProgress",
      JSON.stringify(completedSteps)
    );
  }, [completedSteps]);

  /*
  ----------------------------------------------------
  TOGGLE COMPLETE
  ----------------------------------------------------
  */

  const toggleComplete = (id) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  /*
  ----------------------------------------------------
  NORMALIZE DATA
  ----------------------------------------------------
  
  User / AI kisi bhi format me data bheje,
  hum usko safe format me convert karenge.
  */

  const normalizedRoadmap = useMemo(() => {

    if (!Array.isArray(roadmap)) {
      return [];
    }

    return roadmap.map((item, index) => ({
      id:
        item.id ||
        item._id ||
        `milestone-${index}`,

      title:
        item.title ||
        item.name ||
        item.skill ||
        `Learning Step ${index + 1}`,

      description:
        item.description ||
        item.summary ||
        "",

      type:
        item.type ||
        item.category ||
        "Learning",

      duration:
        item.duration ||
        item.time ||
        "",

      difficulty:
        item.difficulty ||
        "",

      prerequisite:
        item.prerequisite ||
        item.prerequisites ||
        "",

      status:
        item.status ||
        "Not Started",

      topics:
        Array.isArray(item.topics)
          ? item.topics
          : item.topics
          ? [item.topics]
          : [],

      resources:
        Array.isArray(item.resources)
          ? item.resources
          : item.resources
          ? [item.resources]
          : [],

      projects:
        Array.isArray(item.projects)
          ? item.projects
          : item.projects
          ? [item.projects]
          : [],
    }));

  }, [roadmap]);

  /*
  ----------------------------------------------------
  PROGRESS
  ----------------------------------------------------
  */

  const completedCount = normalizedRoadmap.filter(
    (item) => completedSteps[item.id]
  ).length;

  const progress =
    normalizedRoadmap.length > 0
      ? Math.round(
          (completedCount /
            normalizedRoadmap.length) *
            100
        )
      : 0;

  /*
  ----------------------------------------------------
  EMPTY STATE
  ----------------------------------------------------
  */

  if (normalizedRoadmap.length === 0) {
    return (
      <section className="bg-brand-navy border border-white/10 rounded-2xl p-8">

        <div className="text-center py-12">

          <div className="text-5xl mb-4">
            🧭
          </div>

          <h2 className="text-xl font-bold text-white">
            No Roadmap Yet
          </h2>

          <p className="text-gray-500 mt-2">
            Generate a roadmap based on your goal,
            skills and interests.
          </p>

        </div>

      </section>
    );
  }

  /*
  ----------------------------------------------------
  UI
  ----------------------------------------------------
  */

  return (
    <section className="bg-brand-navy border border-white/10 rounded-2xl p-5 sm:p-8">

      {/* Header */}

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">

        <div>

          <p className="text-xs uppercase tracking-[0.2em] text-blue-400">
            AI Learning Path
          </p>

          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
            {title}
          </h2>

          <p className="mt-2 text-sm text-gray-500 max-w-2xl">
            {description}
          </p>

        </div>

        {/* Progress */}

        <div className="min-w-[220px]">

          <div className="flex justify-between mb-2">

            <span className="text-xs text-gray-500">
              Overall Progress
            </span>

            <span className="text-sm font-bold text-blue-400">
              {progress}%
            </span>

          </div>

          <div className="h-2 rounded-full bg-white/5 overflow-hidden">

            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

          <p className="text-xs text-gray-600 mt-2">
            {completedCount} of{" "}
            {normalizedRoadmap.length} completed
          </p>

        </div>

      </div>

      {/* Timeline */}

      <div className="mt-10">

        {normalizedRoadmap.map(
          (milestone, index) => (

            <RoadmapNode
              key={milestone.id}
              milestone={milestone}
              index={index}
              isLast={
                index ===
                normalizedRoadmap.length - 1
              }
              completed={
                Boolean(
                  completedSteps[
                    milestone.id
                  ]
                )
              }
              onToggleComplete={() =>
                toggleComplete(
                  milestone.id
                )
              }
            />

          )
        )}

      </div>

    </section>
  );
};

export default RoadmapTimeline;