"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function SectionGradientBridge() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "end 0.2"],
  });

  const shimmer = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 1, 0.5]);
  const drift = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  return (
    <div
      ref={ref}
      className="relative z-[15] min-h-[6.5rem] w-full overflow-hidden md:min-h-[8rem]"
      aria-hidden
    >
      <motion.div style={{ opacity: shimmer }} className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ x: drift }}
          className="absolute left-1/2 top-1/2 h-[140%] w-[160%] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-gradient-to-r from-sky-200/45 via-emerald-200/50 to-cyan-200/45 blur-3xl"
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-sky-50/55 to-emerald-50/70" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_95%_100%_at_50%_40%,rgba(167,243,208,0.28),transparent_62%)]" />
      <motion.div
        style={{ opacity: shimmer }}
        className="pointer-events-none absolute inset-x-[15%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-teal-400/35 to-transparent"
      />
    </div>
  );
}
