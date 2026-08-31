import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useLearningStats } from "../../hooks/useLearningStats";
import AIOrb from "../common/AIOrb";
import MagneticButton from "../common/MagneticButton";

const Hero = () => {
  const { requireAuth, isLoggedIn } = useAuth();
  const { overallProgress, courses, loaded } = useLearningStats();

  // Real top 3 courses by progress (for logged-in users with actual activity)
  const topCourses = isLoggedIn
    ? [...courses].sort((a, b) => b.progress - a.progress).slice(0, 3)
    : [];

  const hasRealActivity = isLoggedIn && topCourses.some((c) => c.progress > 0);

  const handleRoadmapClick = (e) => {
    e.preventDefault();
    if (!requireAuth()) return;
    document.getElementById("goal")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFeaturesClick = (e) => {
    e.preventDefault();
    if (!requireAuth()) return;
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl" />
      <div className="absolute top-40 -right-24 w-96 h-96  rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28 -mt-1">
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          <div>
            <span className="eyebrow-badge">
              <span>✦</span> AI-powered • Personalized • Project-based
            </span>

            <h1 className="mt-7 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] mb-5">
              Your AI-powered path from ambition to{" "}
              <span className="gradient-text-animated">mastery</span>
            </h1>

            <p className="mt-3 max-w-xl text-lg text-gray-400 leading-8">
              Discover what to learn, understand your skill gaps, get a personalized roadmap, and receive career guidance—all based on your goals and progress.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <MagneticButton
                as="a"
                href="#goal"
                onClick={handleRoadmapClick}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-blue-500 text-white rounded-xl font-semibold transition shadow-lg shadow-brand-blue/20"
              >
                Build My Roadmap →
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#features"
                onClick={handleFeaturesClick}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-white/5 border border-white/10 text-white rounded-xl font-semibold transition backdrop-blur-md hover:bg-white/10"
              >
                Explore AI Learning Hub
              </MagneticButton>
            </div>

            <div className="mt-8 flex items-center gap-3 text-sm text-gray-400">
              <span className="flex -space-x-2">
                <span className="w-8 h-8 rounded-full bg-blue-400/30 border-2 avatar-ring flex items-center justify-center text-xs text-white">A</span>
                <span className="w-8 h-8 rounded-full bg-purple-400/30 border-2 avatar-ring flex items-center justify-center text-xs text-white">B</span>
                <span className="w-8 h-8 rounded-full bg-green-400/30 border-2 avatar-ring flex items-center justify-center text-xs text-white">C</span>
              </span>
              <span>Built for personalized learning and career growth</span>
            </div>
          </div>

          <div className="relative">
            {/* Floating AI orb — signature visual, sits above the dashboard preview */}
            <div className="absolute -top-16 right-2 sm:right-8 z-20 hidden sm:block float-badge">
              <AIOrb size="md" />
            </div>

            {isLoggedIn && hasRealActivity && (
              <div className="glass-card absolute -top-6 -left-4 lg:-left-10 z-10 p-4 w-52">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center text-green-400">✓</div>
                  <div>
                    <p className="text-xs text-gray-400">Your Progress</p>
                    <p className="font-bold text-white">{overallProgress}% overall</p>
                  </div>
                </div>
              </div>
            )}

            <div className="glass-card relative p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">
                    {isLoggedIn ? "Your Learning" : "Sample Preview"}
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-white">
                    {isLoggedIn ? "Your Career Dashboard" : "AI Career Dashboard"}
                  </h2>
                </div>
                <div className="w-11 h-11 bg-brand-blue/20 rounded-xl flex items-center justify-center text-xl">🤖</div>
              </div>

              {!isLoggedIn && (
                <p className="mt-3 text-xs text-gray-500 italic">
                  This is an example of what your dashboard will look like once you sign up and start learning.
                </p>
              )}

              <div className="mt-7 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-400">Overall Progress</p>
                    <p className="text-2xl font-bold text-white mt-1">
                      {isLoggedIn ? `${overallProgress}%` : "68%"}
                    </p>
                  </div>
                  <div className="w-16 h-16 rounded-full border-8 border-brand-blue/20 border-t-brand-blue flex items-center justify-center">
                    <span className="text-xs font-bold text-brand-blue">
                      {isLoggedIn ? `${overallProgress}%` : "68%"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-white">
                    {isLoggedIn ? "Your Courses" : "Skill Development"}
                  </h3>
                  <span className="text-xs text-brand-blue font-medium">View all</span>
                </div>

                {isLoggedIn && !hasRealActivity && loaded && (
                  <p className="text-sm text-gray-500">
                    You haven't started any courses yet — head to the Learning Hub to begin!
                  </p>
                )}

                {isLoggedIn && hasRealActivity && (
                  <>
                    {topCourses.map((course, i) => {
                      const colors = ["bg-brand-blue", "bg-purple-500", "bg-green-500"];
                      return (
                        <div className="mb-4" key={course.id}>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-400">{course.title}</span>
                            <span className="font-semibold text-white">{course.progress}%</span>
                          </div>
                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${colors[i % colors.length]} rounded-full`}
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}

                {!isLoggedIn && (
                  <>
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">JavaScript</span>
                        <span className="font-semibold text-white">82%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-[82%] bg-brand-blue rounded-full" />
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">React</span>
                        <span className="font-semibold text-white">67%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-[67%] bg-purple-500 rounded-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Node.js</span>
                        <span className="font-semibold text-white">54%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-[54%] bg-green-500 rounded-full" />
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="mt-6 p-4 bg-brand-blue/10 border border-brand-blue/20 rounded-2xl">
                <div className="flex gap-3">
                  <div className="w-9 h-9 bg-brand-blue rounded-lg flex items-center justify-center text-white">✦</div>
                  <div>
                    <p className="text-sm font-semibold text-blue-500">AI Recommendation</p>
                    <p className="mt-1 text-sm text-blue-500 leading-5">
                      {isLoggedIn
                        ? hasRealActivity
                          ? "Keep going — head to Learning to continue your courses."
                          : "Start a course or tell our assistant your goal to get a personalized roadmap."
                        : "Sign up to get recommendations based on your own goals and progress."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
