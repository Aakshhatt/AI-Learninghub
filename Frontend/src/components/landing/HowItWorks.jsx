import React from "react";

const HowItWorks = () => {
  const steps = [
    { number: "01", icon: "🎯", title: "Set Your Goal", description: "Tell us what you want to learn or which career you want to pursue. You can describe your goal in your own words." },
    { number: "02", icon: "🤖", title: "AI Analyzes Your Profile", description: "Our AI analyzes your goals, current skills, interests, and learning preferences to understand what you need." },
    { number: "03", icon: "🧠", title: "Get Your Personalized Plan", description: "Receive a personalized roadmap with recommended skills, courses, projects, and learning priorities." },
    { number: "04", icon: "🚀", title: "Learn & Grow", description: "Track your progress, identify skill gaps, get career guidance, and continuously improve your learning plan." },
  ];

  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-3xl mx-auto mb-16 -mt-25">
          <span className="eyebrow-badge">
            <span>✦</span> How It Works
          </span>

          <h2 className="section-heading mt-5">
            Your Personalized Learning Journey
          </h2>

          <p className="section-subtext mt-4">
            AI Learning Hub understands your goals and helps you move from where you are today to where you want to be.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div key={step.number} className="glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-bold tracking-wide text-brand-blue">STEP {step.number}</span>
                <div className="feature-icon-box w-12 h-12 rounded-xl flex items-center justify-center text-2xl">
                  {step.icon}
                </div>
              </div>

              <h3 className="text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 text-gray-400 text-sm leading-6">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="text-gray-400">
            Your journey is not fixed.
            <span className="font-semibold text-brand-blue">{" "}AI continuously adapts your learning experience.</span>
          </p>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;