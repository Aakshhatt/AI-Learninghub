import React from "react";
import { useNavigate } from "react-router-dom";

const LearningHub = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: "My Profile",
      description: "Manage your goals, preferences and learning information.",
      icon: "👤",
      route: "/profile",
      badge: "PROFILE",
      iconStyle:
        "from-blue-500/20 to-cyan-500/20 border-blue-400/20",
    },
    {
      title: "My Skills",
      description: "Add your skills, define your level and identify skill gaps.",
      icon: "🧠",
      route: "/skills",
      badge: "SKILLS",
      iconStyle:
        "from-purple-500/20 to-pink-500/20 border-purple-400/20",
    },
    {
      title: "My Roadmap",
      description: "Follow your personalized learning journey step by step.",
      icon: "🗺️",
      route: "/roadmap",
      badge: "ROADMAP",
      iconStyle:
        "from-emerald-500/20 to-teal-500/20 border-emerald-400/20",
    },
    {
      title: "Recommendations",
      description: "Discover courses, projects and resources based on your goals.",
      icon: "✨",
      route: "/learning",
      badge: "AI POWERED",
      iconStyle:
        "from-yellow-500/20 to-orange-500/20 border-yellow-400/20",
    },
    {
      title: "Learning Progress",
      description: "Track your skills, roadmap progress, study time and streak.",
      icon: "📊",
      route: "/skills",
      badge: "TRACKING",
      iconStyle:
        "from-indigo-500/20 to-blue-500/20 border-indigo-400/20",
    },
    {
      title: "Learning History",
      description: "Review your completed lessons, projects and previous activity.",
      icon: "🕘",
      route: "/history",
      badge: "HISTORY",
      iconStyle:
        "from-slate-500/20 to-gray-500/20 border-slate-400/20",
    },
  ];

  return (
    <section className="w-full">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-brand-blue">
            Your Learning Hub
          </p>

          <h2 className="mt-2 text-2xl md:text-3xl font-bold text-white">
            Everything you need to learn smarter
          </h2>

          <p className="mt-2 text-sm text-gray-400 max-w-2xl leading-6">
            Manage your profile, skills, roadmap, recommendations and learning
            progress from one place.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-sm font-semibold text-gray-200 hover:bg-white/10 hover:border-brand-blue/40 hover:text-white transition"
        >
          Manage Profile →
        </button>
      </div>

      {/* Feature Grid */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {features.map((feature) => (
          <button
            key={feature.route}
            type="button"
            onClick={() => navigate(feature.route)}
            className="group text-left w-full glass-card p-6 hover:-translate-y-1 hover:border-brand-blue/30 transition-all duration-300"
          >
            {/* Top Row */}
            <div className="flex items-start justify-between gap-4">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-gradient-to-br border ${feature.iconStyle} group-hover:scale-105 transition-transform duration-300`}
              >
                {feature.icon}
              </div>

              <span className="text-[10px] font-bold tracking-widest text-gray-500 group-hover:text-brand-blue transition">
                {feature.badge}
              </span>
            </div>

            {/* Content */}
            <div className="mt-5">
              <h3 className="text-lg font-bold text-white group-hover:text-brand-blue transition">
                {feature.title}
              </h3>

              <p className="mt-2 text-sm text-gray-400 leading-6">
                {feature.description}
              </p>
            </div>

            {/* Bottom */}
            <div className="mt-5 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition">
                Open feature
              </span>

              <span className="text-brand-blue text-lg group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* AI Assistant Banner */}
      <div className="mt-5 relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-transparent p-6">
        <div className="absolute -right-16 -top-20 w-52 h-52 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/10 text-2xl">
              🤖
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-lg font-bold text-white">
                  AI Learning Assistant
                </h3>

                <span className="px-2 py-1 rounded-md text-[10px] font-bold tracking-wider text-brand-blue bg-brand-blue/10 border border-brand-blue/20">
                  AI
                </span>
              </div>

              <p className="mt-1 text-sm text-gray-400 leading-6 max-w-2xl">
                Ask questions, understand difficult concepts and get guidance
                based on your learning journey.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              navigate("/");
              // The AI Assistant lives in a block on the landing page
              // (id="ai-chat") — give the route change a tick to render
              // before scrolling to it, same pattern used on logout.
              setTimeout(() => {
                document.getElementById("ai-chat")?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="shrink-0 px-5 py-2.5 rounded-xl bg-blue-500 text-white text-sm font-semibold hover:brightness-110 active:scale-[0.98] transition"
          >
            Ask AI →
          </button>
        </div>
      </div>
    </section>
  );
};

export default LearningHub;
