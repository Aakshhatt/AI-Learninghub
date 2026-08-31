import React from "react";

// Renders results from aiService.searchLearningResources — each resource
// already has a real, always-valid link (built server-side from the
// platform's own search) plus an icon for its type.
const ResourceSearchResults = ({ query, loading, error, resources }) => {
  if (!loading && !error && resources.length === 0) return null;

  return (
    <div className="mt-6">
      <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
        <h3 className="text-lg font-bold text-white">
          🔎 Resources for "{query}"
        </h3>
        {!loading && resources.length > 0 && (
          <span className="text-xs text-gray-500">
            {resources.length} resources found
          </span>
        )}
      </div>

      {loading && (
        <div className="glass-card p-8 text-center text-sm text-gray-400">
          Searching YouTube, GitHub, LeetCode, docs and more...
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {!loading && !error && resources.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand-blue/30"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-2xl">{resource.icon}</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-gray-300">
                  {resource.type}
                </span>
              </div>

              <h4 className="mt-4 font-bold text-white">{resource.title}</h4>

              {resource.description && (
                <p className="mt-2 text-sm text-gray-400">{resource.description}</p>
              )}

              <span className="mt-4 text-sm font-semibold text-brand-blue">
                Open ↗
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResourceSearchResults;
