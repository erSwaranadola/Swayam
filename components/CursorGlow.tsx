"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CursorGlow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 24, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 120, damping: 24, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5] hidden mix-blend-multiply lg:block [@media(prefers-reduced-motion:reduce)]:hidden"
    >
      <motion.div
        style={{ position: "absolute", left: sx, top: sy }}
        className="pointer-events-none"
      >
        <div className="-translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgb(147_197_253/0.28)_0%,transparent_62%)] blur-3xl will-change-transform" />
      </motion.div>
    </div>
  );
}
