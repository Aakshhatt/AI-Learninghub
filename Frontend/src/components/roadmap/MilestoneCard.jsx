import React, { useState } from "react";
import MilestoneDetails from "./MilestoneDetails";

const MilestoneCard = ({
  milestone,
  index,
  completed,
  onToggleComplete,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`
        rounded-2xl
        border
        p-5
        transition-all
        duration-300

        ${
          completed
            ? "bg-green-500/5 border-green-500/20"
            : "bg-white/[0.03] border-white/10 hover:border-blue-500/30"
        }
      `}
    >
      {/* Header */}

      <div className="flex items-start justify-between gap-4">

        <div className="flex items-start gap-4">

          {/* Number */}

          <div
            className={`
              w-10 h-10
              shrink-0
              rounded-xl
              flex items-center justify-center
              font-bold
              ${
                completed
                  ? "bg-green-500/20 text-green-400"
                  : "bg-blue-500/10 text-blue-400"
              }
            `}
          >
            {completed ? "✓" : index + 1}
          </div>

          {/* Title */}

          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider">
              {milestone.type || "Milestone"}
            </p>

            <h3 className="mt-1 text-lg font-bold text-white">
              {milestone.title || "Untitled Milestone"}
            </h3>
          </div>

        </div>

        {/* Complete Button */}

        <button
          type="button"
          onClick={onToggleComplete}
          className={`
            px-3 py-2
            rounded-lg
            text-xs
            font-semibold
            transition

            ${
              completed
                ? "bg-green-500/10 text-green-400"
                : "bg-white/5 text-gray-400 hover:bg-blue-500/10 hover:text-blue-400"
            }
          `}
        >
          {completed ? "Completed" : "Mark Complete"}
        </button>

      </div>

      {/* Meta */}

      <div className="flex flex-wrap gap-3 mt-4">

        {milestone.duration && (
          <span className="px-3 py-1.5 rounded-lg bg-white/5 text-xs text-gray-400">
            ⏱ {milestone.duration}
          </span>
        )}

        {milestone.difficulty && (
          <span className="px-3 py-1.5 rounded-lg bg-white/5 text-xs text-gray-400">
            📊 {milestone.difficulty}
          </span>
        )}

        {milestone.status && (
          <span className="px-3 py-1.5 rounded-lg bg-white/5 text-xs text-gray-400">
            ● {milestone.status}
          </span>
        )}

      </div>

      {/* Details */}

      <MilestoneDetails
        milestone={milestone}
        isOpen={isOpen}
        onToggle={() => setIsOpen((prev) => !prev)}
      />

    </div>
  );
};

export default MilestoneCard;