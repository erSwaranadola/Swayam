"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useId, useLayoutEffect, useState } from "react";

type BlobSpec = {
  size: number;
  stiffness: number;
  damping: number;
  mass: number;
  gradient: string;
};

const BLOBS: BlobSpec[] = [
  {
    size: 400,
    stiffness: 220,
    damping: 28,
    mass: 0.28,
    gradient:
      "radial-gradient(circle at 38% 38%, rgba(56,189,248,0.78), rgba(34,211,238,0.38) 42%, rgba(14,165,233,0.12) 58%, transparent 72%)",
  },
  {
    size: 340,
    stiffness: 82,
    damping: 20,
    mass: 0.62,
    gradient:
      "radial-gradient(circle at 55% 42%, rgba(167,243,208,0.82), rgba(52,211,153,0.36) 48%, transparent 70%)",
  },
  {
    size: 460,
    stiffness: 38,
    damping: 14,
    mass: 1.05,
    gradient:
      "radial-gradient(circle at 48% 52%, rgba(207,250,254,0.65), rgba(103,232,249,0.28) 52%, transparent 74%)",
  },
  {
    size: 280,
    stiffness: 118,
    damping: 24,
    mass: 0.48,
    gradient:
      "radial-gradient(circle at 45% 45%, rgba(110,231,183,0.72), rgba(16,185,129,0.32) 46%, transparent 68%)",
  },
];

function FluidBlob({
  targetX,
  targetY,
  spec,
}: {
  targetX: MotionValue<number>;
  targetY: MotionValue<number>;
  spec: BlobSpec;
}) {
  const cx = useSpring(targetX, {
    stiffness: spec.stiffness,
    damping: spec.damping,
    mass: spec.mass,
  });
  const cy = useSpring(targetY, {
    stiffness: spec.stiffness,
    damping: spec.damping,
    mass: spec.mass,
  });

  const half = spec.size / 2;
  const x = useTransform(cx, (v) => v - half);
  const y = useTransform(cy, (v) => v - half);

  return (
    <motion.div
      className="absolute left-0 top-0 rounded-full will-change-transform"
      style={{
        width: spec.size,
        height: spec.size,
        x,
        y,
        background: spec.gradient,
      }}
    />
  );
}

function FluidGlow({
  tx,
  ty,
}: {
  tx: MotionValue<number>;
  ty: MotionValue<number>;
}) {
  const size = 448;
  const half = size / 2;
  const gx = useSpring(tx, { stiffness: 90, damping: 28, mass: 0.55 });
  const gy = useSpring(ty, { stiffness: 90, damping: 28, mass: 0.55 });
  const x = useTransform(gx, (v) => v - half);
  const y = useTransform(gy, (v) => v - half);

  return (
    <motion.div
      className="absolute left-0 top-0 max-w-[45vw] rounded-full bg-cyan-200/45 blur-[100px]"
      style={{ width: size, height: size, x, y }}
    />
  );
}

/**
 * Cursor-chased fluid merge — SVG goo + staggered springs (premium portfolio style).
 * Client-only activation after mount + pointer so SSR stays clean.
 */
export function FluidCursor() {
  const uid = useId().replace(/:/g, "");
  const filterId = `fluid-cursor-goo-${uid}`;

  const [show, setShow] = useState(false);

  const tx = useMotionValue(0);
  const ty = useMotionValue(0);

  useLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return undefined;

    tx.set(window.innerWidth / 2);
    ty.set(window.innerHeight / 2);
    queueMicrotask(() => setShow(true));

    const sync = (e: PointerEvent) => {
      tx.set(e.clientX);
      ty.set(e.clientY);
    };

    window.addEventListener("pointermove", sync, { passive: true });
    return () => window.removeEventListener("pointermove", sync);
  }, [tx, ty]);

  if (!show) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[30] overflow-hidden [@media(prefers-reduced-motion:reduce)]:hidden"
    >
      <svg className="absolute h-0 w-0" aria-hidden>
        <defs>
          <filter id={filterId} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="38" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -12"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <div
        className="absolute inset-0 opacity-[0.95] mix-blend-soft-light"
        style={{ filter: `url(#${filterId})` }}
      >
        {BLOBS.map((spec, i) => (
          <FluidBlob key={i} targetX={tx} targetY={ty} spec={spec} />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 mix-blend-plus-lighter opacity-30">
        <FluidGlow tx={tx} ty={ty} />
      </div>
    </div>
  );
}
