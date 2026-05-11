"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { useMemo, useRef } from "react";
import { MagneticButton } from "./MagneticButton";

function phash(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function px(n: number) {
  return `${Number(n.toFixed(4))}px`;
}

function pct(n: number) {
  return `${Number((n * 100).toFixed(4))}%`;
}

function sec(n: number) {
  return `${Number(n.toFixed(2))}s`;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay: 0.08 * i,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.45], [1, 0.92]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const orb1Y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [0, -120]);

  const particles = useMemo(
    () =>
      [...Array(22)].map((_, i) => ({
        i,
        left: pct(phash(i, 1)),
        top: pct(phash(i, 2)),
        size: px(1 + phash(i, 5) * 2.5),
        dur: sec(5 + phash(i, 3) * 6),
        delay: sec(phash(i, 4) * 4),
        drift: px(18 + phash(i, 6) * 40),
      })),
    [],
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-45" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {particles.map((p) => (
          <motion.span
            key={p.i}
            className="absolute rounded-full bg-sky-400/35"
            style={
              {
                width: p.size,
                height: p.size,
                left: p.left,
                top: p.top,
                ["--drift" as string]: p.drift,
              } as CSSProperties
            }
            animate={{
              y: [0, -32, 0],
              opacity: [0.15, 0.55, 0.15],
            }}
            transition={{
              duration: parseFloat(p.dur) || 8,
              repeat: Infinity,
              delay: parseFloat(p.delay) || 0,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ y: orb1Y }}
        className="pointer-events-none absolute -left-32 top-1/4 h-[min(100vw,520px)] w-[min(100vw,520px)] rounded-full bg-sky-300/35 blur-[120px]"
      />
      <motion.div
        style={{ y: orb2Y }}
        className="pointer-events-none absolute -right-24 bottom-1/4 h-[min(90vw,480px)] w-[min(90vw,480px)] rounded-full bg-emerald-300/35 blur-[110px]"
      />

      <motion.div
        style={{ opacity, scale, y: yContent }}
        className="relative z-10 mx-auto max-w-5xl px-6 text-center"
      >
        <motion.p
          custom={0}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.35em] text-sky-700 md:text-sm"
        >
          A global youth movement
        </motion.p>

        <motion.h1
          custom={1}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="font-[family-name:var(--font-display)] mt-8 text-[clamp(2.6rem,9vw,5.5rem)] font-extrabold leading-[1.02] tracking-tight text-slate-900"
        >
          <span className="block">Young people building</span>
          <span className="block bg-gradient-to-r from-sky-600 via-cyan-600 to-emerald-600 bg-clip-text text-transparent">
            meaningful change
          </span>
          <span className="block text-slate-800">together.</span>
        </motion.h1>

        <motion.p
          custom={2}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="mx-auto mt-10 max-w-2xl text-lg font-medium leading-relaxed text-slate-600 md:text-xl"
        >
          Immerse yourself in a living community — curious, connected, and turning hope into action across cities and
          campuses.
        </motion.p>

        <motion.div
          custom={3}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap sm:gap-5"
        >
          <MagneticButton
            href="#join"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/60 bg-white/20 px-10 py-4.5 text-base font-semibold text-white shadow-[0_12px_40px_rgba(14,165,233,0.18),inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-xl transition hover:border-white/75 hover:shadow-[0_16px_48px_rgba(45,212,191,0.22)] md:px-11 md:py-5"
          >
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-sky-500/75 via-teal-500/65 to-emerald-500/75" />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/25 to-transparent opacity-80" />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition group-hover:opacity-100" />
            <span className="relative z-[1]">Partner with us</span>
            <ArrowRight className="relative z-[1] h-5 w-5 transition group-hover:translate-x-1" strokeWidth={2.25} />
          </MagneticButton>

          <MagneticButton
            href="mailto:hello@swayam.example?subject=Support%20Swayam"
            className="relative inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-10 py-4.5 text-sm font-semibold text-sky-950 shadow-[0_10px_36px_rgba(14,165,233,0.08),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl transition hover:border-white/55 hover:bg-white/18"
          >
            Support us
          </MagneticButton>

          <MagneticButton
            href="#movement"
            className="relative inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-10 py-4.5 text-sm font-semibold text-sky-950 shadow-[0_10px_36px_rgba(14,165,233,0.08),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl transition hover:border-white/55 hover:bg-white/18"
          >
            About us
          </MagneticButton>
        </motion.div>

        <motion.div
          custom={4}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="mx-auto mt-20 grid max-w-lg grid-cols-3 gap-8 border-t border-sky-200/60 pt-10 text-left sm:text-center"
        >
          {[
            ["Connected", "Peer-led circles"],
            ["Immersive", "Cinematic journeys"],
            ["Global", "Youth-led chapters"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="font-[family-name:var(--font-display)] text-sm font-bold text-slate-900">{k}</p>
              <p className="mt-1 text-xs leading-snug text-slate-600">{v}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
