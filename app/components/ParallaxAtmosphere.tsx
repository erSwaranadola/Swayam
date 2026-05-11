"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect } from "react";

/** Visible but still refined — premium portfolios use ~40–70px equivalent drift */
const RANGE = { x: 56, y: 44 };

function phash(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** Stable style strings — identical on server & client (avoids hydration mismatch). */
function px(n: number) {
  return `${Number(n.toFixed(4))}px`;
}

function pct(n: number) {
  return `${Number((n * 100).toFixed(4))}%`;
}

function sec(n: number) {
  return `${Number(n.toFixed(2))}s`;
}

type LayerProps = {
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  factorX: number;
  factorY: number;
  className?: string;
  children: React.ReactNode;
};

function ParallaxLayer({ sx, sy, factorX, factorY, className, children }: LayerProps) {
  const x = useTransform(sx, (v) => v * factorX * RANGE.x);
  const y = useTransform(sy, (v) => v * factorY * RANGE.y);

  return (
    <motion.div className={`will-change-transform ${className ?? ""}`} style={{ x, y }}>
      {children}
    </motion.div>
  );
}

export function ParallaxAtmosphere() {
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return undefined;

    const onMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      nx.set((e.clientX / w - 0.5) * 2);
      ny.set((e.clientY / h - 0.5) * 2);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [nx, ny]);

  /** Responsive but smooth — movement reads clearly without feeling twitchy */
  const springOpts = { stiffness: 72, damping: 34, mass: 0.52 };
  const sx = useSpring(nx, springOpts);
  const sy = useSpring(ny, springOpts);

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden [@media(prefers-reduced-motion:reduce)]:block"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-emerald-50 to-cyan-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_110%_75%_at_30%_18%,rgba(186,230,253,0.55),transparent_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_72%_78%,rgba(167,243,208,0.45),transparent_52%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-emerald-50/35" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden [@media(prefers-reduced-motion:reduce)]:hidden"
      >
        <ParallaxLayer sx={sx} sy={sy} factorX={0.22} factorY={0.18} className="absolute inset-[-12%]">
          <div className="h-full w-full bg-gradient-to-br from-sky-100 via-emerald-50/95 to-cyan-50" />
        </ParallaxLayer>

        <ParallaxLayer sx={sx} sy={sy} factorX={0.14} factorY={0.12} className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_130%_90%_at_50%_-10%,rgba(186,230,253,0.5),transparent_52%)]" />
        </ParallaxLayer>

        <ParallaxLayer sx={sx} sy={sy} factorX={0.52} factorY={0.42} className="absolute -left-[14%] top-[6%] h-[min(58vw,30rem)] w-[min(58vw,30rem)]">
          <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(125,211,252,0.62),rgba(56,189,248,0.2)_55%,transparent_72%)] blur-[88px]" />
        </ParallaxLayer>

        <ParallaxLayer sx={sx} sy={sy} factorX={-0.38} factorY={0.46} className="absolute -right-[10%] top-[12%] h-[min(48vw,26rem)] w-[min(48vw,26rem)]">
          <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_55%_45%,rgba(167,243,208,0.68),rgba(52,211,153,0.22)_52%,transparent_70%)] blur-[82px]" />
        </ParallaxLayer>

        <ParallaxLayer sx={sx} sy={sy} factorX={0.28} factorY={-0.34} className="absolute bottom-[4%] left-[16%] h-[min(62vw,34rem)] w-[min(62vw,34rem)]">
          <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_48%_52%,rgba(207,250,254,0.58),rgba(103,232,249,0.16)_58%,transparent_76%)] blur-[96px]" />
        </ParallaxLayer>

        <ParallaxLayer sx={sx} sy={sy} factorX={-0.46} factorY={-0.3} className="absolute bottom-[16%] right-[10%] h-[min(42vw,22rem)] w-[min(42vw,22rem)]">
          <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_50%_55%,rgba(110,231,183,0.52),rgba(16,185,129,0.18)_48%,transparent_72%)] blur-[72px]" />
        </ParallaxLayer>

        <ParallaxLayer sx={sx} sy={sy} factorX={0.26} factorY={0.22} className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(118deg,transparent_0%,rgba(255,255,255,0.55)_42%,transparent_88%)] opacity-[0.38]" />
        </ParallaxLayer>

        <ParallaxLayer sx={sx} sy={sy} factorX={0.55} factorY={0.48} className="absolute inset-0">
          <div className="absolute inset-0">
            {[...Array(48)].map((_, i) => (
              <span
                key={i}
                className="atmosphere-particle absolute rounded-full bg-sky-500/30"
                style={{
                  width: px(1 + phash(i, 3) * 2.5),
                  height: px(1 + phash(i, 3) * 2.5),
                  left: pct(phash(i, 1)),
                  top: pct(phash(i, 2)),
                  animationDuration: sec(5 + phash(i, 4) * 4),
                  animationDelay: sec(phash(i, 5) * 3),
                }}
              />
            ))}
          </div>
        </ParallaxLayer>

        {/* Light atmospheric veil — lower opacity so parallax reads */}
        <ParallaxLayer sx={sx} sy={sy} factorX={0.16} factorY={0.14} className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(240,253,250,0.42)_100%)]" />
        </ParallaxLayer>

        <ParallaxLayer sx={sx} sy={sy} factorX={0.18} factorY={0.15} className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-white/28 via-transparent to-emerald-50/35" />
        </ParallaxLayer>
      </div>
    </>
  );
}
