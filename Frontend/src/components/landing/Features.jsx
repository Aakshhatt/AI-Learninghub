import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import featuresData from "../../data/featuresData";

const Features = () => {
  const navigate = useNavigate();
  const { requireAuth } = useAuth();

  const handleFeatureClick = (e, slug) => {
    e.preventDefault();
    if (!requireAuth()) return;
    navigate(`/features/${slug}`);
  };

  const handleRoadmapClick = (e) => {
    e.preventDefault();
    if (!requireAuth()) return;
    document.getElementById("goal")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-6 -mt-24">

        <div className="max-w-3xl mx-auto text-center">
          <span className="eyebrow-badge"><span>✦</span> Everything In One Platform</span>
          <h2 className="section-heading mt-5">Learn With Intelligence,<span className="text-blue-500"> Not Guesswork.</span></h2>
          <p className="section-subtext mt-4">AI Learning Hub brings learning, skill analysis, career planning, and personalized recommendations together in one place.</p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresData.map((feature) => (
            <a key={feature.slug} href={`/features/${feature.slug}`} onClick={(e) => handleFeatureClick(e, feature.slug)} className="glass-card group p-7 block">
              <div className="flex items-center justify-between">
                <div className="feature-icon-box w-14 h-14 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-105 transition">{feature.icon}</div>
                <span className="text-xs font-bold tracking-wider text-gray-500">{feature.tag}</span>
              </div>
              <h3 className="mt-7 text-xl font-bold text-white">{feature.title}</h3>
              <p className="mt-3 text-gray-400 leading-7 text-sm">{feature.shortDescription}</p>
              <div className="mt-6 text-brand-blue text-sm font-semibold">
                Explore feature
                <span className="ml-2 group-hover:ml-3 transition-all">→</span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16">
          <div className="premium-card relative overflow-hidden rounded-3xl px-7 py-10 md:px-12 md:py-12">
            <div className="decor-glow absolute -top-1/3 right-[-8%] w-[380px] h-[380px] bg-brand-blue/15 rounded-full blur-[100px] pointer-events-none" />
            <div className="decor-glow absolute -bottom-1/3 left-[-5%] w-[280px] h-[280px] bg-purple-600/15 rounded-full blur-[90px] pointer-events-none" />

            <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-brand-blue text-sm font-bold tracking-widest uppercase">READY TO START?</p>
                <h3 className="mt-2 text-2xl md:text-3xl font-bold text-white">Turn your goal into a clear learning journey.</h3>
                <p className="mt-3 text-gray-400">Tell us where you want to go and start building your personalized learning path.</p>
              </div>

              <a href="#goal" onClick={handleRoadmapClick} className="shrink-0 inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r bg-blue-500 hover:brightness-110 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-purple-500/20 cursor-pointer">
                Create My Roadmap →
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;