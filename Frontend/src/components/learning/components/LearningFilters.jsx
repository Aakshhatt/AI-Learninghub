import React from "react";

const defaultCategories = [
  "All",
  "Web Development",
  "Backend",
  "AI & ML",
  "DSA",
  "Database",
];

const levels = [
  "All",
  "Beginner",
  "Intermediate",
  "Advanced",
];

const types = [
  "All",
  "Course",
  "Video",
  "Practice",
  "Project",
];

function LearningFilters({
  search,
  setSearch,
  category,
  setCategory,
  level,
  setLevel,
  type,
  setType,
  clearFilters,
  categories = defaultCategories,
  showType = true,
  onSearch,
  searching = false,
}) {
  return (
    <div className="glass-card p-4 shadow-sm">

      {/* ================= SEARCH ================= */}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">

          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (onSearch && e.key === "Enter") {
                e.preventDefault();
                onSearch();
              }
            }}
            placeholder="Search courses, topics, skills..."
            className="
              w-full
              rounded-xl
              border border-white/10
              bg-white/5
              py-3
              pl-11
              pr-4
              text-sm
              text-white
              outline-none
              transition
              placeholder:text-gray-500
              focus:border-brand-blue
              focus:ring-2
              focus:ring-brand-blue/20
            "
          />

        </div>

        {/* Explicit search button — fetches real resources (YouTube, GitHub,
            LeetCode, docs, and more) for whatever's typed above, instead of
            only filtering the AI-recommended course list as-you-type. */}
        {onSearch && (
          <button
            type="button"
            onClick={onSearch}
            disabled={searching || !search.trim()}
            className="shrink-0 rounded-xl bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {searching ? "Searching..." : "Search"}
          </button>
        )}
      </div>

      {/* ================= FILTERS ================= */}

      <div className={`mt-4 grid gap-3 ${showType ? "md:grid-cols-3" : "md:grid-cols-2"}`}>

        {/* CATEGORY */}

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="
            rounded-xl
            border border-white/10
            bg-white/5
            px-4
            py-3
            text-sm
            text-white
            outline-none
            transition
            focus:border-brand-blue
            focus:ring-2
            focus:ring-brand-blue/20
          "
        >
          {categories.map((item) => (
            <option
              key={item}
              value={item}
              className="bg-brand-navy text-white"
            >
              {item}
            </option>
          ))}
        </select>

        {/* LEVEL */}

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="
            rounded-xl
            border border-white/10
            bg-white/5
            px-4
            py-3
            text-sm
            text-white
            outline-none
            transition
            focus:border-brand-blue
            focus:ring-2
            focus:ring-brand-blue/20
          "
        >
          {levels.map((item) => (
            <option
              key={item}
              value={item}
              className="bg-brand-navy text-white"
            >
              {item}
            </option>
          ))}
        </select>

        {/* TYPE */}

        {showType && (
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="
              rounded-xl
              border border-white/10
              bg-white/5
              px-4
              py-3
              text-sm
              text-white
              outline-none
              transition
              focus:border-brand-blue
              focus:ring-2
              focus:ring-brand-blue/20
            "
          >
            {types.map((item) => (
              <option
                key={item}
                value={item}
                className="bg-brand-navy text-white"
              >
                {item}
              </option>
            ))}
          </select>
        )}

      </div>

      {/* ================= CLEAR FILTERS ================= */}

      {(search ||
        category !== "All" ||
        level !== "All" ||
        (showType && type !== "All")) && (
        <button
          type="button"
          onClick={clearFilters}
          className="
            mt-4
            text-sm
            font-medium
            text-brand-blue
            transition
            hover:text-blue-300
          "
        >
          Clear all filters
        </button>
      )}

    </div>
  );
}

export default LearningFilters;