import React, { useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";

// ===============================
// LIVE NETWORK BACKGROUND
// ===============================
// The ambient "living AI universe" behind the entire app. Three depth
// layers on one canvas, back to front:
//   1. Starfield  — tiny, near-static dots, barely drifts. Sets depth.
//   2. Network    — the original drifting particle/line constellation,
//                    now with a very gentle global rotation tied to scroll
//                    position so the whole field feels like it's turning
//                    through space as you move down the page.
//   3. Orbs       — a handful of large, soft glowing blobs that slowly
//                    drift and occasionally pulse like distant energy.
// Still a single canvas, still mix-blend-mode: screen (adds light, never
// dims content), still disabled in light mode and reduced to one static
// frame under prefers-reduced-motion. Particle/orb counts scale down on
// small viewports to keep this cheap on mobile.
// ===============================

const LiveNetworkBackground = () => {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    if (!isDark) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const LINK_DIST = 140;
    const MOUSE_DIST = 190;

    let width = 0;
    let height = 0;
    let isMobile = false;
    let particles = [];
    let stars = [];
    let orbs = [];
    let rafId = null;
    let rotation = 0; // subtle field-wide rotation, driven by scroll
    let scrollY = window.scrollY || 0;
    let maxScroll = 1;

    const mouse = { x: -9999, y: -9999 };

    const buildField = () => {
      isMobile = width < 640;

      const particleCount = Math.min(
        isMobile ? 55 : 120,
        Math.max(isMobile ? 22 : 36, Math.floor((width * height) / (isMobile ? 22000 : 15000)))
      );
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.3 + 0.6,
      }));

      const starCount = isMobile ? 40 : 90;
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1 + 0.3,
        twinkle: Math.random() * Math.PI * 2,
        speed: 0.15 + Math.random() * 0.2,
      }));

      const orbCount = isMobile ? 2 : 4;
      const orbPalette = [
        "91,141,239", // blue
        "168,85,247", // violet
        "125,211,252", // cyan
        "139,92,246", // indigo
      ];
      orbs = Array.from({ length: orbCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        baseR: Math.min(width, height) * (0.18 + Math.random() * 0.12),
        vx: (Math.random() - 0.5) * 0.06,
        vy: (Math.random() - 0.5) * 0.06,
        color: orbPalette[i % orbPalette.length],
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.4 + Math.random() * 0.3,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * DPR;
      canvas.height = height * DPR;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
      buildField();
    };

    const handleMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const drawStars = (t) => {
      for (const s of stars) {
        const flicker = 0.5 + 0.5 * Math.sin(t * 0.001 * s.speed + s.twinkle);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(210,220,255,${0.25 + 0.35 * flicker})`;
        ctx.fill();
      }
    };

    const drawOrbs = (t) => {
      for (const o of orbs) {
        const pulse = 0.85 + 0.15 * Math.sin(t * 0.0005 * o.pulseSpeed + o.pulsePhase);
        const r = o.baseR * pulse;
        const gradient = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, r);
        gradient.addColorStop(0, `rgba(${o.color},0.10)`);
        gradient.addColorStop(0.5, `rgba(${o.color},0.05)`);
        gradient.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(o.x, o.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawNetwork = () => {
      const cx = width / 2;
      const cy = height / 2;
      const cosR = Math.cos(rotation);
      const sinR = Math.sin(rotation);

      // Rotate each particle's rendered position a hair around the
      // viewport center — the underlying vx/vy drift stays untouched so
      // this never fights with the simulation, it's purely a render-time
      // twist that reads as the whole field slowly turning.
      const rotated = particles.map((p) => {
        const dx = p.x - cx;
        const dy = p.y - cy;
        return {
          rx: cx + dx * cosR - dy * sinR,
          ry: cy + dx * sinR + dy * cosR,
          r: p.r,
        };
      });

      for (let i = 0; i < rotated.length; i++) {
        const a = rotated[i];

        for (let j = i + 1; j < rotated.length; j++) {
          const b = rotated[j];
          const dx = a.rx - b.rx;
          const dy = a.ry - b.ry;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            ctx.strokeStyle = `rgba(125,165,255,${0.14 * (1 - dist / LINK_DIST)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.rx, a.ry);
            ctx.lineTo(b.rx, b.ry);
            ctx.stroke();
          }
        }

        const mdx = a.rx - mouse.x;
        const mdy = a.ry - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < MOUSE_DIST) {
          ctx.strokeStyle = `rgba(168,120,255,${0.3 * (1 - mdist / MOUSE_DIST)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.rx, a.ry);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(a.rx, a.ry, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(140,175,255,0.55)";
        ctx.fill();
      }
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, width, height);
      drawStars(t);
      drawOrbs(t);
      drawNetwork();
    };

    const step = (t) => {
      // Scroll-driven parallax: orbs and stars drift opposite the scroll
      // direction at different rates for depth; the network field rotates
      // a fraction of a degree across the whole page's scroll range.
      const scrollProgress = scrollY / maxScroll;
      rotation = scrollProgress * 0.35; // ~20 degrees max, whole page

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      }

      for (const s of stars) {
        s.y += s.speed * 0.05;
        if (s.y > height) s.y = 0;
      }

      for (const o of orbs) {
        o.x += o.vx + (scrollProgress - 0.5) * 0.04;
        o.y += o.vy;
        if (o.x < -o.baseR) o.x = width + o.baseR;
        if (o.x > width + o.baseR) o.x = -o.baseR;
        if (o.y < -o.baseR) o.y = height + o.baseR;
        if (o.y > height + o.baseR) o.y = -o.baseR;
      }

      draw(t);
      rafId = requestAnimationFrame(step);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    if (prefersReducedMotion) {
      draw(0);
    } else {
      rafId = requestAnimationFrame(step);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-30 transition-opacity duration-700 ${
        isDark ? "opacity-100 mix-blend-screen" : "opacity-0"
      }`}
    />
  );
};

export default LiveNetworkBackground;
