import React from "react";
import MilestoneCard from "./MilestoneCard";

const RoadmapNode = ({
  milestone,
  index,
  isLast,
  completed,
  onToggleComplete,
}) => {
  return (
    <div className="relative flex gap-4">

      {/* Timeline */}

      <div className="relative flex flex-col items-center">

        {/* Node */}

        <div
          className={`
            relative
            z-10
            w-4 h-4
            rounded-full
            border-4
            border-brand-dark

            ${
              completed
                ? "bg-green-400"
                : "bg-blue-400"
            }
          `}
        />

        {/* Line */}

        {!isLast && (
          <div
            className={`
              absolute
              top-4
              w-px
              h-full
              ${
                completed
                  ? "bg-green-500/40"
                  : "bg-white/10"
              }
            `}
          />
        )}

      </div>

      {/* Card */}

      <div className="flex-1 pb-8">
        <MilestoneCard
          milestone={milestone}
          index={index}
          completed={completed}
          onToggleComplete={onToggleComplete}
        />
      </div>

    </div>
  );
};

export default RoadmapNode;