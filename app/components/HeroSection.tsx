"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

function phash(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.45], [1, 0.92]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const blobTopY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const blobRightY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const blobBottomY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden"
    >
      {/* Deep atmosphere */}
      <div className="absolute inset-0 bg-[#060a12]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#060a12] to-[#060a12]" />
      <div className="absolute inset-0 bg-noise opacity-80 pointer-events-none" />

      {/* Blobs */}
      <motion.div
        style={{ y: blobTopY }}
        className="absolute -top-32 -left-24 h-[min(90vw,560px)] w-[min(90vw,560px)] rounded-full bg-teal-500/15 blur-[120px]"
      />
      <motion.div
        style={{ y: blobRightY }}
        className="absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full bg-cyan-500/12 blur-[100px]"
      />
      <motion.div
        className="absolute bottom-0 left-1/4 h-[400px] w-[70%] rounded-full bg-emerald-600/10 blur-[130px]"
        style={{ y: blobBottomY }}
      />

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(48)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-cyan-400/30"
            style={{
              width: 1 + phash(i, 5) * 2,
              height: 1 + phash(i, 5) * 2,
              left: `${phash(i, 1) * 100}%`,
              top: `${phash(i, 2) * 100}%`,
            }}
            animate={{
              y: [0, -(40 + phash(i, 6) * 60), 0],
              opacity: [0.2, 0.85, 0.2],
            }}
            transition={{
              duration: 4 + phash(i, 3) * 5,
              repeat: Infinity,
              delay: phash(i, 4) * 4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Grid depth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(94,234,212,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(94,234,212,0.4) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      <motion.div
        style={{ opacity, scale, y: yContent }}
        className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col px-6 pt-28 pb-20 md:px-12 lg:px-16"
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.35em] text-teal-400/90 md:text-sm"
        >
          Swayam Initiative · Youth movement
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-[family-name:var(--font-display)] mt-8 max-w-5xl text-[clamp(3rem,12vw,8rem)] font-extrabold leading-[0.92] tracking-tight text-white"
        >
          <span className="block text-glow-cyan">Build.</span>
          <span className="block bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
            Grow.
          </span>
          <span className="block text-white/95">Lead.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-10 max-w-xl text-lg font-medium leading-relaxed text-slate-400 md:text-xl"
        >
          Awareness creates change. Start your journey with a community that turns intention into impact.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.38 }}
          className="mt-12 flex flex-wrap items-center gap-5"
        >
          <motion.a
            href="#pillars"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-10 py-5 text-base font-semibold text-[#060a12]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400" />
            <span className="absolute inset-0 bg-gradient-to-r from-white/25 to-transparent opacity-0 transition group-hover:opacity-100" />
            <span className="relative">Start your journey</span>
            <ArrowUpRight className="relative h-5 w-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span className="absolute inset-0 rounded-full shadow-[0_0_60px_rgba(34,211,238,0.45)] blur-xl opacity-70" />
          </motion.a>

          <motion.a
            href="#impact"
            whileHover={{ scale: 1.02 }}
            className="rounded-full border border-teal-500/30 bg-white/5 px-8 py-4 text-sm font-semibold text-teal-200/90 backdrop-blur-sm transition hover:border-cyan-400/40 hover:bg-white/10"
          >
            See the numbers
          </motion.a>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-20 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-slate-500"
        >
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block h-10 w-px bg-gradient-to-b from-cyan-500/80 to-transparent"
          />
          Scroll to explore
        </motion.div>
      </motion.div>

      {/* Bottom blend into next section */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#060a12] to-transparent z-[6]" />
    </section>
  );
}
