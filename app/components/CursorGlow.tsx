"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CursorGlow() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 320, damping: 48, mass: 0.35 });
  const sy = useSpring(my, { stiffness: 320, damping: 48, mass: 0.35 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };

    mx.set(window.innerWidth / 2);
    my.set(window.innerHeight / 2);

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  const background = useMotionTemplate`radial-gradient(420px circle at ${sx}px ${sy}px, rgba(56,189,248,0.09), transparent 48%)`;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[12] mix-blend-soft-light [@media(prefers-reduced-motion:reduce)]:hidden"
      style={{ background }}
    />
  );
}
