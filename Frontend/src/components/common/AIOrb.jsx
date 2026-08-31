import React from "react";

// ===============================
// AI ORB
// ===============================
// A small reusable "living intelligence" visual — a glowing layered core
// with a soft ring and orbiting highlight. Pure CSS/SVG, no canvas, so it's
// cheap enough to drop in anywhere (hero, AI chat header, empty states).
// Respects prefers-reduced-motion via the .ai-orb-float / .ai-orb-core-pulse
// utility classes defined in index.css (animation: none under reduced
// motion), so this component needs no extra logic of its own.
// ===============================

const SIZE_MAP = {
  sm: 56,
  md: 96,
  lg: 160,
};

const AIOrb = ({ size = "md", className = "" }) => {
  const px = typeof size === "number" ? size : SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <div
      aria-hidden="true"
      className={`relative shrink-0 ai-orb-float ${className}`}
      style={{ width: px, height: px }}
    >
      {/* Outer soft glow */}
      <div
        className="absolute inset-0 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.55) 0%, rgba(91,141,239,0.35) 45%, transparent 75%)",
        }}
      />

      {/* Ring */}
      <div
        className="absolute inset-[8%] rounded-full"
        style={{
          border: "1px solid rgba(196, 181, 253, 0.35)",
          boxShadow: "inset 0 0 20px rgba(139,92,246,0.25)",
        }}
      />

      {/* Core */}
      <div
        className="absolute inset-[26%] rounded-full ai-orb-core-pulse"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, #dbeafe 0%, #93c5fd 25%, #7c3aed 60%, #4c1d95 100%)",
          boxShadow: "0 0 30px rgba(139,92,246,0.65), 0 0 60px rgba(91,141,239,0.35)",
        }}
      />

      {/* Orbiting highlight */}
      <div className="absolute inset-0 ai-orb-spin">
        <span
          className="absolute rounded-full bg-cyan-200"
          style={{
            width: Math.max(3, px * 0.05),
            height: Math.max(3, px * 0.05),
            top: "6%",
            left: "50%",
            boxShadow: "0 0 8px 2px rgba(165,243,252,0.8)",
          }}
        />
      </div>
    </div>
  );
};

export default AIOrb;
