"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[4] hidden mix-blend-screen lg:block [@media(prefers-reduced-motion:reduce)]:hidden"
      animate={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(34, 211, 238, 0.09), transparent 55%)`,
      }}
      transition={{ type: "tween", ease: "linear", duration: 0 }}
    />
  );
}
