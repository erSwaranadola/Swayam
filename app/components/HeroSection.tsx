"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: 0.06 * i,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-45" />

      <div className="pointer-events-none absolute -left-32 top-1/4 h-[min(100vw,520px)] w-[min(100vw,520px)] rounded-full bg-sky-300/32 blur-[48px]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-[min(90vw,480px)] w-[min(90vw,480px)] rounded-full bg-emerald-300/30 blur-[44px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center">
        <motion.p
          custom={0}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.35em] text-sky-700 md:text-sm"
        >
          YOUTH LED LGBT+ INCLUSION
        </motion.p>

        <motion.h1
          custom={1}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="font-[family-name:var(--font-display)] mt-8 flex w-full justify-center text-[clamp(3.75rem,17vw,10rem)] font-extrabold leading-[0.95]"
        >
          <span className="inline-block bg-gradient-to-br from-sky-500 via-teal-500 to-emerald-600 bg-clip-text px-[0.035em] text-transparent tracking-[0.06em] sm:tracking-[0.1em] sm:px-[0.05em] md:tracking-[0.13em] md:px-[0.065em]">
            SWAYAM
          </span>
        </motion.h1>

        <motion.p
          custom={2}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="mx-auto mt-10 max-w-2xl text-lg font-medium leading-relaxed text-slate-600 md:text-xl"
        >
          A youth-led initiative working across countries to foster dignity, understanding, and inclusion through
          education and dialogue.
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
      </div>
    </section>
  );
}
