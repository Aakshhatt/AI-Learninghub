import React from "react";
import PrerequisiteBadge from "./PrerequisiteBadge";

const MilestoneDetails = ({
  milestone,
  isOpen,
  onToggle,
}) => {
  if (!milestone) return null;

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={onToggle}
        className="text-sm font-medium text-blue-400 hover:text-blue-300 transition"
      >
        {isOpen ? "Hide Details ↑" : "View Details ↓"}
      </button>

      {isOpen && (
        <div className="mt-4 p-5 rounded-2xl bg-black/20 border border-white/10 space-y-5">

          {/* Description */}
          {milestone.description && (
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">
                Description
              </p>

              <p className="text-sm leading-6 text-gray-300">
                {milestone.description}
              </p>
            </div>
          )}

          {/* Prerequisite */}
          {milestone.prerequisite && (
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">
                Prerequisite
              </p>

              <PrerequisiteBadge
                prerequisite={milestone.prerequisite}
              />
            </div>
          )}

          {/* Topics */}
          {Array.isArray(milestone.topics) &&
            milestone.topics.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">
                  Topics
                </p>

                <div className="flex flex-wrap gap-2">
                  {milestone.topics.map((topic, index) => (
                    <span
                      key={`${topic}-${index}`}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}

          {/* Resources */}
          {Array.isArray(milestone.resources) &&
            milestone.resources.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">
                  Resources
                </p>

                <div className="space-y-2">
                  {milestone.resources.map((resource, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10"
                    >
                      <span>📚</span>

                      <span className="text-sm text-gray-300">
                        {resource}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Projects */}
          {Array.isArray(milestone.projects) &&
            milestone.projects.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">
                  Projects
                </p>

                <div className="space-y-2">
                  {milestone.projects.map((project, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-xl bg-purple-500/5 border border-purple-500/10"
                    >
                      <p className="text-sm text-purple-300">
                        🚀 {project}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

        </div>
      )}
    </div>
  );
};

export default MilestoneDetails;