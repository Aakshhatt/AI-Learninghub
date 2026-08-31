import React, { useRef } from "react";

// ===============================
// MAGNETIC BUTTON
// ===============================
// A thin wrapper that adds a subtle "magnetic" pull toward the cursor on
// hover. Renders as `as` (default "a") and passes every other prop straight
// through untouched, so it's a drop-in replacement for an existing <a> or
// <button> — no href/onClick/className contract changes required.
// Disabled automatically for prefers-reduced-motion and on touch devices
// (no mousemove there anyway).
// ===============================

const MagneticButton = ({ as = "a", className = "", children, strength = 18, ...props }) => {
  const ref = useRef(null);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${(x / rect.width) * strength}px, ${(y / rect.height) * strength}px)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0, 0)";
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`magnetic-btn ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export default MagneticButton;
