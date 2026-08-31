import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import featuresData from "../data/featuresData";

const FeatureDetail = () => {
  const { slug } = useParams();
  const feature = featuresData.find((f) => f.slug === slug);

  if (!feature) {
    return <Navigate to="/#features" replace />;
  }

  const otherFeatures = featuresData.filter((f) => f.slug !== slug).slice(0, 3);

  return (
    <div className="min-h-screen">

      {/* Simple top bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <Link
          to="/#features"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-brand-blue transition"
        >
          ← Back to Features
        </Link>
      </div>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-10 pb-16 text-center">
        <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center text-3xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/10">
          {feature.icon}
        </div>

        <span className="eyebrow-badge mt-6">
          <span>✦</span> {feature.tag}
        </span>

        <h1 className="section-heading mt-5">
          {feature.title}
        </h1>

        <p className="section-subtext mt-5 max-w-2xl mx-auto text-lg">
          {feature.heroText}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/#goal"
            className="inline-flex items-center justify-center px-7 py-3.5 bg-brand-blue text-white rounded-xl font-semibold hover:brightness-110 transition shadow-lg shadow-brand-blue/20"
          >
            Get Started →
          </Link>
          <Link
            to="/#features"
            className="inline-flex items-center justify-center px-7 py-3.5 bg-white/5 border border-white/10 text-gray-200 rounded-xl font-semibold hover:border-brand-blue hover:text-brand-blue transition"
          >
            View All Features
          </Link>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
          Why it matters
        </h2>

        <div className="grid sm:grid-cols-2 gap-5">
          {feature.benefits.map((benefit, i) => (
            <div key={i} className="glass-card p-5 flex items-start gap-4">
              <div className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center bg-brand-blue/15 text-brand-blue font-bold text-sm">
                ✓
              </div>
              <p className="text-gray-300 leading-relaxed">{benefit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
          How it works
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {feature.steps.map((step, i) => (
            <div key={i} className="glass-card p-6">
              <span className="text-sm font-bold text-brand-blue">STEP {i + 1}</span>
              <h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-gray-400 text-sm leading-6">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="premium-card relative overflow-hidden rounded-3xl px-7 py-10 md:px-12 md:py-12 text-center">
          <div className="absolute -top-1/3 right-[-8%] w-[380px] h-[380px] bg-brand-blue/15 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-1/3 left-[-5%] w-[280px] h-[280px] bg-purple-600/15 rounded-full blur-[90px] pointer-events-none" />

          <div className="relative">
            <h3 className="text-2xl md:text-3xl font-bold text-white">Ready to try {feature.title}?</h3>
            <p className="mt-3 text-gray-400 max-w-xl mx-auto">
              Tell us your goal and start building your personalized learning journey today.
            </p>
            <Link
              to="/#goal"
              className="mt-7 inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-blue to-purple-500 hover:brightness-110 transition shadow-lg shadow-purple-500/20"
            >
              Create My Roadmap →
            </Link>
          </div>
        </div>
      </section>

      {/* Other features */}
      <section className="max-w-6xl mx-auto px-6 py-16 pb-24">
        <h2 className="text-xl font-bold text-white mb-8">Explore other features</h2>

        <div className="grid sm:grid-cols-3 gap-6">
          {otherFeatures.map((f) => (
            <Link
              key={f.slug}
              to={`/features/${f.slug}`}
              className="glass-card group p-6 block"
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/10">
                {f.icon}
              </div>
              <h3 className="mt-4 font-bold text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-400 leading-6">{f.shortDescription}</p>
              <div className="mt-4 text-brand-blue text-sm font-semibold">
                Learn more
                <span className="ml-2 group-hover:ml-3 transition-all">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
};

export default FeatureDetail;


