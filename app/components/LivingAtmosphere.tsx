"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect } from "react";

function Orb({
  sx,
  sy,
  fx,
  fy,
  className,
}: {
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  fx: number;
  fy: number;
  className: string;
}) {
  const x = useTransform(sx, (v) => v * fx * 48);
  const y = useTransform(sy, (v) => v * fy * 40);
  return (
    <motion.div
      className={`pointer-events-none absolute rounded-full blur-[100px] will-change-transform ${className}`}
      style={{ x, y }}
    />
  );
}

export function LivingAtmosphere() {
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      nx.set((e.clientX / w - 0.5) * 2);
      ny.set((e.clientY / h - 0.5) * 2);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [nx, ny]);

  const spring = { stiffness: 28, damping: 32, mass: 0.85 };
  const sx = useSpring(nx, spring);
  const sy = useSpring(ny, spring);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden [@media(prefers-reduced-motion:reduce)]:opacity-80"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#e0f2fe] via-[#dbeafe] to-[#d1fae5]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(125,211,252,0.45),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_80%_100%,rgba(167,243,208,0.35),transparent_50%)]" />

      <Orb sx={sx} sy={sy} fx={1.1} fy={0.9} className="-left-[20%] top-[10%] h-[min(90vw,520px)] w-[min(90vw,520px)] bg-sky-300/50" />
      <Orb sx={sx} sy={sy} fx={-0.9} fy={1} className="right-[-15%] top-[35%] h-[min(85vw,480px)] w-[min(85vw,480px)] bg-cyan-200/45" />
      <Orb sx={sx} sy={sy} fx={0.6} fy={-1.2} className="bottom-[-10%] left-[15%] h-[min(95vw,560px)] w-[min(95vw,560px)] bg-emerald-300/45" />
      <Orb sx={sx} sy={sy} fx={-1} fy={-0.7} className="bottom-[20%] right-[10%] h-[400px] w-[400px] bg-teal-300/35" />

      <motion.div
        className="absolute inset-0 opacity-[0.35]"
        animate={{ opacity: [0.28, 0.42, 0.28] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(56,189,248,0.12), transparent 70%)",
        }}
      />

      <div className="absolute inset-0 bg-noise opacity-[0.55]" />
      <div
        className="swayam-flow-lines absolute inset-0 opacity-[0.07]"
        aria-hidden
      />
    </div>
  );
}
