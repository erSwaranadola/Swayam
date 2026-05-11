"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 2400, suffix: "+", label: "Young people reached", short: "Reach" },
  { value: 18, suffix: "", label: "Countries & regions", short: "World" },
  { value: 120, suffix: "+", label: "Workshops delivered", short: "Sessions" },
  { value: 48, suffix: "+", label: "Grassroots initiatives", short: "Projects" },
  { value: 36, suffix: "+", label: "Communities empowered", short: "Local" },
];

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    const dur = 2400;
    const tick = (t: number) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - (1 - p) ** 4;
      setN(Math.floor(eased * end));
      if (p < 1) requestAnimationFrame(tick);
    };
    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [inView, end]);

  return (
    <span ref={ref} className="tabular-nums tracking-tight">
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

export function ImpactStats() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yA = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const yB = useTransform(scrollYProgress, [0, 1], [-90, 90]);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#ecfeff] via-[#e0f2fe] to-[#d1fae5] py-28 md:py-36"
    >
      <motion.div
        style={{ y: yA }}
        className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-sky-300/35 blur-[140px]"
      />
      <motion.div
        style={{ y: yB }}
        className="pointer-events-none absolute -right-32 bottom-16 h-[480px] w-[480px] rounded-full bg-emerald-300/35 blur-[130px]"
      />
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-40" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.35em] text-sky-700">
            Proof in motion
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-5 text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.08] text-slate-900">
            Impact that{" "}
            <span className="bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
              builds trust.
            </span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600 md:text-xl">
            Replace figures with your verified numbers anytime — the rhythm stays cinematic.
          </p>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 56 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="stat-pulse-ring pointer-events-none absolute inset-0 rounded-[1.75rem] bg-gradient-to-br from-sky-400/25 to-emerald-400/15 opacity-40 blur-xl transition-opacity duration-500 group-hover:opacity-70" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/55 bg-white/60 p-8 shadow-[0_20px_70px_rgba(14,165,233,0.08)] backdrop-blur-xl md:p-9">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/45 to-transparent" />
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-emerald-700">{s.short}</p>
                <p className="font-[family-name:var(--font-display)] mt-5 text-4xl font-extrabold leading-none text-slate-900 md:text-5xl">
                  <span className="bg-gradient-to-br from-slate-900 via-sky-700 to-emerald-600 bg-clip-text text-transparent">
                    <CountUp end={s.value} suffix={s.suffix} />
                  </span>
                </p>
                <p className="mt-5 text-sm font-medium leading-snug text-slate-600">{s.label}</p>
                <div className="pointer-events-none absolute -bottom-12 left-1/2 h-24 w-[85%] -translate-x-1/2 rounded-full bg-gradient-to-br from-sky-400/30 to-emerald-400/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
