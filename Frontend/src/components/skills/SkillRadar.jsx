import React from "react";

const SkillRadar = ({ skills }) => {
  const size = 280;
  const center = size / 2;
  const maxRadius = center - 40;
  const levels = 4;

  const angleStep = (2 * Math.PI) / skills.length;

  const getPoint = (percent, index) => {
    const angle = index * angleStep - Math.PI / 2;
    const r = (percent / 100) * maxRadius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const currentPoints = skills.map((s, i) => getPoint(s.currentLevel, i));
  const targetPoints = skills.map((s, i) => getPoint(s.targetLevel, i));

  const toPath = (points) => points.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold text-white mb-1">Skill Radar</h3>
      <p className="text-sm text-gray-400 mb-6">
        A full view of where you stand across every tracked skill.
      </p>

      <div className="flex justify-center">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {Array.from({ length: levels }).map((_, i) => {
            const r = ((i + 1) / levels) * maxRadius;
            return (
              <circle
                key={i}
                cx={center}
                cy={center}
                r={r}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
            );
          })}

          {skills.map((s, i) => {
            const p = getPoint(100, i);
            return (
              <line
                key={s.id}
                x1={center}
                y1={center}
                x2={p.x}
                y2={p.y}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
            );
          })}

          <polygon
            points={toPath(targetPoints)}
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          <polygon
            points={toPath(currentPoints)}
            fill="rgba(91, 141, 239, 0.25)"
            stroke="#5b8def"
            strokeWidth="2"
          />

          {currentPoints.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.5" fill={skills[i].color} />
          ))}

          {skills.map((s, i) => {
            const labelPoint = getPoint(118, i);
            return (
              <text
                key={s.id}
                x={labelPoint.x}
                y={labelPoint.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="11"
                fill="#9ca3af"
              >
                {s.name}
              </text>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-center gap-6 mt-2 text-xs text-gray-400">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-brand-blue inline-block" />
          Current
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-0.5 bg-white/50 inline-block" />
          Target
        </span>
      </div>
    </div>
  );
};

export default SkillRadar;