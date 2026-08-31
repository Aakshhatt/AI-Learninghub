import React, { useState } from "react";

const COLOR_PALETTE = [
  "#5b8def", "#a855f7", "#22c55e", "#f59e0b",
  "#ec4899", "#38bdf8", "#f43f5e", "#84cc16",
];

const EMOJI_OPTIONS = ["🧠", "💻", "🎨", "📊", "🔧", "🚀", "📱", "🌐", "🔒", "☁️"];

const AddSkillForm = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [currentLevel, setCurrentLevel] = useState(50);
  const [targetLevel, setTargetLevel] = useState(80);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter a skill name.");
      return;
    }

    if (Number(currentLevel) > Number(targetLevel)) {
      alert("Target level should be higher than current level.");
      return;
    }

    const newSkill = {
      id: `${name.trim().toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
      name: name.trim(),
      category: "Custom",
      icon: EMOJI_OPTIONS[Math.floor(Math.random() * EMOJI_OPTIONS.length)],
      color: COLOR_PALETTE[Math.floor(Math.random() * COLOR_PALETTE.length)],
      currentLevel: Number(currentLevel),
      targetLevel: Number(targetLevel),
    };

    onAdd(newSkill);

    setName("");
    setCurrentLevel(50);
    setTargetLevel(80);
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-6 mb-8">
      <h3 className="text-lg font-bold text-white mb-1">Add a Skill</h3>
      <p className="text-sm text-gray-400 mb-5">
        Track any skill you want — it'll show up in your radar and gap analysis instantly.
      </p>

      <div className="grid sm:grid-cols-[1fr,auto] gap-4 items-end">

        <div>
          <label className="text-xs font-medium text-gray-400 block mb-2">Skill name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. TypeScript, Figma, AWS"
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition"
          />
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-blue to-purple-500 hover:brightness-110 transition shadow-lg shadow-purple-500/20 whitespace-nowrap"
        >
          + Add Skill
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mt-5">
        <div>
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <span>Current level</span>
            <span className="font-semibold text-white">{currentLevel}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={currentLevel}
            onChange={(e) => setCurrentLevel(e.target.value)}
            className="w-full accent-brand-blue"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <span>Target level</span>
            <span className="font-semibold text-white">{targetLevel}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={targetLevel}
            onChange={(e) => setTargetLevel(e.target.value)}
            className="w-full accent-purple-500"
          />
        </div>
      </div>
    </form>
  );
};

export default AddSkillForm;