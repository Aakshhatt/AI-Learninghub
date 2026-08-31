import React, { useEffect, useRef, useState } from "react";

// ===============================
// ROADMAP PORTAL INTRO
// ===============================
// The signature motion moment for the whole app: the first time someone
// opens the Roadmap in a session, they travel through a short cinematic
// portal sequence before the roadmap itself appears. Five phases, ~2s
// total, all driven off one canvas + one requestAnimationFrame loop:
//
//   1. Calm       — near-black frame, a single glowing point at center.
//   2. Formation  — the point blooms into rings, drifting particles and
//                    thin neural connector lines.
//   3. Portal     — a large luminous ring system forms, particles begin
//                    orbiting it, energy glow builds.
//   4. Transition — everything accelerates outward/through, as if the
//                    camera is passing through the portal.
//   5. Reveal     — a last soft flash, "Your journey begins.", then the
//                    whole overlay fades and the roadmap underneath (which
//                    has been mounted and rendering the whole time — this
//                    is an overlay, not a loading gate) is revealed.
//
// Plays once per session (sessionStorage), skipped entirely for
// prefers-reduced-motion, and never blocks the page underneath from
// rendering.
// ===============================

const SESSION_KEY = "aiLearningHub:roadmapPortalSeen";

const PHASE_DURATIONS = {
  calm: 300,
  formation: 500,
  portal: 550,
  transition: 450,
  reveal: 300,
};

const PHASE_ORDER = ["calm", "formation", "portal", "transition", "reveal"];
const PHASE_START = PHASE_ORDER.reduce((acc, key, i) => {
  const prevKey = PHASE_ORDER[i - 1];
  acc[key] = prevKey ? acc[prevKey] + PHASE_DURATIONS[prevKey] : 0;
  return acc;
}, {});
const TOTAL_DURATION = PHASE_ORDER.reduce((sum, key) => sum + PHASE_DURATIONS[key], 0);

const PHASE_TEXT = {
  calm: "Preparing your journey...",
  formation: "Preparing your journey...",
  portal: "Opening the portal...",
  transition: "",
  reveal: "Your journey begins.",
};

const getPhase = (elapsed) => {
  for (let i = PHASE_ORDER.length - 1; i >= 0; i--) {
    const key = PHASE_ORDER[i];
    if (elapsed >= PHASE_START[key]) {
      const localT = Math.min(1, (elapsed - PHASE_START[key]) / PHASE_DURATIONS[key]);
      return { key, localT };
    }
  }
  return { key: "calm", localT: 0 };
};

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInCubic = (t) => t * t * t;

const RoadmapPortalIntro = () => {
  const canvasRef = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !window.sessionStorage.getItem(SESSION_KEY);
  });
  const [fadingOut, setFadingOut] = useState(false);
  const [label, setLabel] = useState(PHASE_TEXT.calm);

  useEffect(() => {
    if (!visible) return undefined;
    window.sessionStorage.setItem(SESSION_KEY, "1");

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width * DPR;
    canvas.height = height * DPR;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    const cx = width / 2;
    const cy = height / 2;
    const maxDim = Math.max(width, height);

    // Orbiting/streaking particles used from "formation" onward.
    const COUNT = 100;
    const particles = Array.from({ length: COUNT }, () => ({
      angle: Math.random() * Math.PI * 2,
      orbitRadius: 40 + Math.random() * 70,
      speed: 0.6 + Math.random() * 1.6,
      streakSpeed: 1.1 + Math.random() * 2.4,
      dist: 0,
      trail: [],
    }));

    let start = null;
    let rafId = null;
    let lastPhaseKey = "calm";

    const drawCalm = (localT) => {
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60);
      glow.addColorStop(0, `rgba(180,200,255,${0.5 + 0.3 * Math.sin(localT * Math.PI)})`);
      glow.addColorStop(1, "rgba(10,14,26,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      ctx.beginPath();
      ctx.arc(cx, cy, 3 + localT * 2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(220,225,255,0.95)";
      ctx.fill();
    };

    const drawFormation = (localT) => {
      const eased = easeOutCubic(localT);

      // Expanding rings
      for (let ring = 0; ring < 3; ring++) {
        const ringT = Math.max(0, Math.min(1, eased * 1.4 - ring * 0.2));
        const radius = ringT * (100 + ring * 40);
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(150,180,255,${0.35 * (1 - ringT) + 0.05})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Particles begin drifting outward into orbit
      particles.forEach((p) => {
        const dist = eased * p.orbitRadius;
        const angle = p.angle + eased * p.speed;
        const x = cx + Math.cos(angle) * dist;
        const y = cy + Math.sin(angle) * dist;

        ctx.beginPath();
        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,210,255,${0.5 + 0.4 * eased})`;
        ctx.fill();

        // thin neural connector back toward center
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = `rgba(150,140,255,${0.08 * eased})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      });

      const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 90);
      coreGlow.addColorStop(0, `rgba(160,190,255,${0.4 + 0.2 * eased})`);
      coreGlow.addColorStop(1, "rgba(10,14,26,0)");
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);
    };

    const drawPortal = (localT) => {
      const eased = easeOutCubic(localT);
      const portalRadius = 90 + eased * maxDim * 0.28;

      // Multi-ring portal
      for (let ring = 0; ring < 4; ring++) {
        const r = portalRadius - ring * 14;
        if (r <= 0) continue;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${ring % 2 === 0 ? "150,180,255" : "190,140,255"},${0.28 - ring * 0.045})`;
        ctx.lineWidth = 2 - ring * 0.3;
        ctx.stroke();
      }

      // Deep radial glow, more saturated than earlier phases
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, portalRadius * 1.4);
      gradient.addColorStop(0, `rgba(130,170,255,${0.35 + 0.15 * eased})`);
      gradient.addColorStop(0.6, `rgba(150,110,255,${0.22 + 0.1 * eased})`);
      gradient.addColorStop(1, "rgba(10,14,26,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Particles now orbit the portal ring itself
      particles.forEach((p) => {
        const angle = p.angle + (PHASE_START.portal / 260) * p.speed + eased * p.speed * 2.2;
        const dist = portalRadius * (0.85 + 0.15 * Math.sin(angle * 2));
        const x = cx + Math.cos(angle) * dist;
        const y = cy + Math.sin(angle) * dist;

        ctx.beginPath();
        ctx.arc(x, y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(210,220,255,0.85)";
        ctx.fill();
      });
    };

    const drawTransition = (localT) => {
      const eased = easeInCubic(localT);

      // Portal expands beyond the viewport — camera "through" feel
      const portalRadius = (90 + maxDim * 0.28) + eased * maxDim * 1.6;
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(portalRadius, 1));
      gradient.addColorStop(0, `rgba(220,230,255,${0.5 * (1 - eased * 0.4)})`);
      gradient.addColorStop(0.5, `rgba(150,120,255,${0.3 * (1 - eased)})`);
      gradient.addColorStop(1, "rgba(10,14,26,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Particles accelerate outward into streaks toward the edges
      particles.forEach((p) => {
        p.dist += p.streakSpeed * (1 + eased * 4);
        const x = cx + Math.cos(p.angle) * (60 + p.dist);
        const y = cy + Math.sin(p.angle) * (60 + p.dist);

        p.trail.push({ x, y });
        if (p.trail.length > 7) p.trail.shift();

        ctx.beginPath();
        p.trail.forEach((pt, i) => {
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = `rgba(160,190,255,${0.55 * (1 - eased)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x, y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220,225,255,${0.85 * (1 - eased * 0.6)})`;
        ctx.fill();
      });
    };

    const drawReveal = (localT) => {
      // Soft final flash that fades away, letting the roadmap show through
      const fade = 1 - easeOutCubic(localT);
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxDim * 0.9);
      gradient.addColorStop(0, `rgba(190,205,255,${0.25 * fade})`);
      gradient.addColorStop(1, "rgba(10,14,26,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    };

    const frame = (ts) => {
      if (!start) start = ts;
      const elapsed = ts - start;

      ctx.clearRect(0, 0, width, height);

      const { key, localT } = getPhase(elapsed);
      if (key !== lastPhaseKey) {
        lastPhaseKey = key;
        setLabel(PHASE_TEXT[key]);
      }

      switch (key) {
        case "calm":
          drawCalm(localT);
          break;
        case "formation":
          drawFormation(localT);
          break;
        case "portal":
          drawPortal(localT);
          break;
        case "transition":
          drawTransition(localT);
          break;
        case "reveal":
        default:
          drawReveal(localT);
          break;
      }

      if (elapsed < TOTAL_DURATION) {
        rafId = requestAnimationFrame(frame);
      } else {
        setFadingOut(true);
        window.setTimeout(() => setVisible(false), 420);
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[70] flex items-center justify-center bg-brand-dark pointer-events-none transition-opacity duration-500 ${
        fadingOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
      <p
        className={`relative text-sm font-medium tracking-wide text-blue-200/80 transition-opacity duration-300 ${
          fadingOut || !label ? "opacity-0" : "opacity-100"
        }`}
      >
        {label}
      </p>
    </div>
  );
};

export default RoadmapPortalIntro;
