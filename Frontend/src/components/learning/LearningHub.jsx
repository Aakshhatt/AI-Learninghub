import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import LearningFilters from "./components/LearningFilters";
import ContinueLearning from "./components/ContinueLearning";
import LearningProgress from "./components/LearningProgress";
import CourseList from "./components/CourseList";
import ResourceSearchResults from "./components/ResourceSearchResults";
import { useAuth } from "../../context/AuthContext";
import { getProgress, saveProgress, verifyCourseProject } from "../../services/progressService";
import { getRoadmapProgress } from "../../services/roadmapService";
import { getAIRecommendedCourses, searchLearningResources } from "../../services/aiService";
import { getTrackById } from "../../data/careerTracks";
import mapAICourseToCardShape from "../../utils/mapAICourseToCardShape";


function LearningHub() {
  const { isLoggedIn } = useAuth();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");

  // progressMap: { [courseId]: { percent, verified, proofLink, resourcesCompleted, lastAccessed } }
  const [progressMap, setProgressMap] = useState({});
  const [progressLoaded, setProgressLoaded] = useState(false);

  // AI-recommended courses — the only source of "options to enroll" here,
  // personalized from the user's profile instead of a fixed static list.
  const [aiCourses, setAiCourses] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  // Real resource search — triggered by the Search button in the search
  // bar. Returns AI-picked YouTube videos, GitHub repos, LeetCode problems,
  // docs and more, each with a real clickable link.
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [searchedQuery, setSearchedQuery] = useState("");

  // The user's actual selected career track (set on the Roadmap page) —
  // this is the real "goal", instead of a hardcoded label. AI-picked tracks
  // carry their own full step data (customTrack) and won't be found in the
  // fixed legacy list, so that's checked first.
  const [goalTrackId, setGoalTrackId] = useState(null);
  const [goalCustomTrack, setGoalCustomTrack] = useState(null);

  // ===============================
  // LOAD REAL PROGRESS FROM THE BACKEND
  // ===============================

  useEffect(() => {
    let isMounted = true;

    const loadProgress = async () => {
      try {
        const progress = await getProgress();
        if (!isMounted) return;

        const map = {};
        progress.forEach((p) => {
          map[p.courseId] = {
            percent: p.percent,
            verified: p.verified || false,
            proofLink: p.proofLink || null,
            resourcesCompleted: p.resourcesCompleted || [],
            problemStatement: p.problemStatement || null,
            lastAccessed: p.lastAccessed,
          };
        });
        setProgressMap(map);
      } catch (error) {
        console.error("Failed to load progress:", error);
      } finally {
        if (isMounted) setProgressLoaded(true);
      }
    };

    if (isLoggedIn) {
      loadProgress();
    } else {
      setProgressMap({});
      setProgressLoaded(true);
    }

    return () => {
      isMounted = false;
    };
  }, [isLoggedIn]);

  // ===============================
  // LOAD THE USER'S REAL GOAL (selected career track from the Roadmap page)
  // ===============================

  useEffect(() => {
    let isMounted = true;

    if (!isLoggedIn) {
      setGoalTrackId(null);
      setGoalCustomTrack(null);
      return undefined;
    }

    getRoadmapProgress()
      .then((data) => {
        if (!isMounted) return;
        setGoalTrackId(data.roadmapTrackId || null);
        setGoalCustomTrack(data.customTrack || null);
      })
      .catch((error) => console.error("Failed to load roadmap track:", error));

    return () => {
      isMounted = false;
    };
  }, [isLoggedIn]);

  const goalTrack = goalCustomTrack || (goalTrackId ? getTrackById(goalTrackId) : null);

  // ===============================
  // AI-RECOMMENDED COURSES — the ONLY source of enrollment options.
  // Generated from the user's own profile (goal, skills, interests)
  // instead of a fixed, one-size-fits-all catalog.
  // ===============================

  const loadAICourses = async () => {
    setAiLoading(true);
    setAiError("");
    try {
      const recommended = await getAIRecommendedCourses();
      setAiCourses(recommended.map(mapAICourseToCardShape));
    } catch (error) {
      setAiError(error.message || "Couldn't get AI recommendations right now.");
    } finally {
      setAiLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      loadAICourses();
    } else {
      setAiCourses([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn]);

  // ===============================
  // SEARCH BUTTON — fetches real resources (YouTube, GitHub, LeetCode,
  // docs, courses, articles) for whatever's in the search box, instead of
  // only filtering the AI-recommended course list client-side.
  // ===============================

  const handleSearchResources = async () => {
    if (!search.trim()) return;
    setSearchLoading(true);
    setSearchError("");
    setSearchedQuery(search.trim());
    try {
      const results = await searchLearningResources(search.trim());
      setSearchResults(results);
    } catch (error) {
      setSearchError(error.message || "Couldn't search for resources right now.");
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  // Merge real progress into the AI-recommended courses
  const courses = useMemo(() => {
    return aiCourses.map((course) => ({
      ...course,
      progress: progressMap[String(course.id)]?.percent || 0,
      verified: progressMap[String(course.id)]?.verified || false,
      proofLink: progressMap[String(course.id)]?.proofLink || null,
      resourcesCompleted: progressMap[String(course.id)]?.resourcesCompleted || [],
      problemStatement: progressMap[String(course.id)]?.problemStatement || null,
      lastAccessed: progressMap[String(course.id)]?.lastAccessed || null,
    }));
  }, [aiCourses, progressMap]);

  // ===============================
  // RESOURCE CHECKLIST (self-reported, capped at 50% by the backend) —
  // replaces the old "click to gain 5% progress" behavior.
  // ===============================

  const handleToggleResource = async (courseId, resourcesCompleted) => {
    const course = aiCourses.find((c) => String(c.id) === String(courseId));
    if (!course) return;

    const totalResources = course.freeResources?.length || 1;
    const percent =
      resourcesCompleted.length === 0
        ? 0
        : Math.max(5, Math.round((resourcesCompleted.length / totalResources) * 50));

    // Optimistic UI update — never downgrade an already-verified course.
    setProgressMap((prev) => {
      const existing = prev[String(courseId)];
      return {
        ...prev,
        [String(courseId)]: {
          ...existing,
          percent: existing?.verified ? existing.percent : percent,
          resourcesCompleted,
          lastAccessed: new Date().toISOString(),
        },
      };
    });

    try {
      await saveProgress({
        courseId: String(courseId),
        title: course.title,
        percent,
        resourcesCompleted,
        tags: course.tags,
      });
    } catch (error) {
      console.error("Failed to save progress:", error);
    }
  };

  // ===============================
  // SUBMIT A REAL PROJECT — an AI reviewer checks it against the course
  // before it's marked complete. Throws on failure so the panel can show
  // the AI's reason.
  // ===============================

  const handleVerifyProject = async (courseId, githubUrl) => {
    const course = aiCourses.find((c) => String(c.id) === String(courseId));

    const result = await verifyCourseProject({
      courseId: String(courseId),
      githubUrl,
      title: course?.title,
      description: course?.description,
      tags: course?.tags,
    });

    setProgressMap((prev) => ({
      ...prev,
      [String(courseId)]: {
        ...prev[String(courseId)],
        percent: 100,
        verified: true,
        proofLink: githubUrl,
        lastAccessed: new Date().toISOString(),
      },
    }));

    return result;
  };

  const categoryOptions = useMemo(() => {
    const unique = Array.from(new Set(courses.map((c) => c.category).filter(Boolean)));
    return ["All", ...unique];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.description.toLowerCase().includes(search.toLowerCase()) ||
        course.tags.some((tag) =>
          tag.toLowerCase().includes(search.toLowerCase())
        );

      const matchesCategory =
        category === "All" || course.category === category;

      const matchesLevel =
        level === "All" || course.level === level;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [courses, search, category, level]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setLevel("All");
    setSearchResults([]);
    setSearchedQuery("");
    setSearchError("");
  };

  // Most recently touched in-progress course (or the first course, if nothing started yet)
  const continueCourse = useMemo(() => {
    const started = courses.filter((c) => c.progress > 0 && c.progress < 100);
    if (started.length === 0) return null;

    return started.sort((a, b) => {
      const aTime = a.lastAccessed ? new Date(a.lastAccessed).getTime() : 0;
      const bTime = b.lastAccessed ? new Date(b.lastAccessed).getTime() : 0;
      return bTime - aTime;
    })[0];
  }, [courses]);

  return (
    <div className="min-h-screen bg-brand-dark text-white transition-colors duration-300">

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}

        <div className="mb-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

            <div>
              <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                Your Learning Space
              </p>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Learning Hub
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-400 sm:text-base">
                Continue your learning journey, explore new courses,
                practice your skills and build real-world projects.
              </p>
            </div>

            {/* ================= CURRENT GOAL ================= */}

            <div className="glass-card px-5 py-4 shadow-sm">

              <p className="text-xs text-gray-400">
                Current Goal
              </p>

              <p className="mt-1 font-semibold">
                {goalTrack ? goalTrack.label : "No goal set yet"}
              </p>

              <Link
                to="/roadmap"
                className="mt-2 inline-block text-xs text-brand-blue hover:underline"
              >
                {goalTrack ? "Change goal →" : "Set your goal →"}
              </Link>

            </div>

          </div>
        </div>

        {/* ================= FILTERS ================= */}

        <LearningFilters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          level={level}
          setLevel={setLevel}
          clearFilters={clearFilters}
          categories={categoryOptions}
          showType={false}
          onSearch={handleSearchResources}
          searching={searchLoading}
        />

        {/* ================= SEARCH RESULTS (real resource links) ================= */}

        <ResourceSearchResults
          query={searchedQuery}
          loading={searchLoading}
          error={searchError}
          resources={searchResults}
        />

        {/* ================= CONTINUE LEARNING ================= */}

        <section className="mt-8">
          <ContinueLearning
            course={continueCourse}
            onToggleResource={handleToggleResource}
            onVerify={handleVerifyProject}
          />
        </section>

        {/* ================= PROGRESS ================= */}

        <section className="mt-8">
          <LearningProgress courses={courses} />
        </section>

        {/* ================= AI-RECOMMENDED COURSES ================= */}

        <section className="mt-10">

          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">

            <div>

              <h2 className="text-xl font-bold">
                🤖 AI-Recommended For You
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                {aiLoading
                  ? "Generating personalized recommendations..."
                  : `${filteredCourses.length} options, picked from your profile — not a fixed list.`}
              </p>

            </div>

            <button
              type="button"
              onClick={loadAICourses}
              disabled={aiLoading}
              className="rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-gray-300 transition hover:border-brand-blue/40 hover:text-white disabled:opacity-50"
            >
              {aiLoading ? "Thinking..." : "🔄 Regenerate with AI"}
            </button>

          </div>

          {aiError && (
            <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
              {aiError}
            </div>
          )}

          {!aiLoading && !aiError && aiCourses.length === 0 ? (
            <div className="glass-card p-10 text-center">
              <p className="text-gray-400 mb-4">
                No recommendations yet — fill out more of your profile (career goal and
                skills help most) and regenerate.
              </p>
              <Link
                to="/profile"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-blue to-purple-500 hover:brightness-110 transition"
              >
                Go to Profile →
              </Link>
            </div>
          ) : (
            <CourseList
              courses={filteredCourses}
              onToggleResource={handleToggleResource}
              onVerify={handleVerifyProject}
            />
          )}

        </section>

      </div>
    </div>
  );
}

export default LearningHub;