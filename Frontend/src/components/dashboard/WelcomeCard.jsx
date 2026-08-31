import React from "react";

const WelcomeCard = ({ name = "Learner" }) => {
  return (
    <div className="bg-brand-gradient border border-white/10 rounded-2xl p-6">
      <p className="text-brand-blue text-sm font-semibold">WELCOME BACK</p>
      <h2 className="mt-1 text-2xl font-bold text-white">Hi, {name} 👋</h2>
      <p className="mt-2 text-gray-400">Let's continue building your future today.</p>
    </div>
  );
};

export default WelcomeCard;