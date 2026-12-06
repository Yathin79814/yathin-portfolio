"use client";

import { useEffect, useRef } from "react";

// Soft orange glow that trails the mouse. Moved with a transform on one rAF loop
// (no React state per mousemove, no blur filter), and skipped on touch screens
// and for reduced-motion users.
export const CursorGlow = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = -1000;
    let targetY = -1000;
    let x = targetX;
    let y = targetY;
    let frame = 0;

    const tick = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      el.style.transform = `translate3d(${x - 160}px, ${y - 160}px, 0)`;
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      el.style.opacity = "1";
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 w-80 h-80 rounded-full z-50 opacity-0 transition-opacity duration-500 will-change-transform"
      style={{ background: "radial-gradient(circle, rgba(235,94,40,0.12) 0%, rgba(235,94,40,0.05) 35%, rgba(0,0,0,0) 70%)" }}
    />
  );
};
