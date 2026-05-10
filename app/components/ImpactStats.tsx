"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 2400, suffix: "+", label: "Students reached", short: "Reach" },
  { value: 120, suffix: "+", label: "Sessions & circles", short: "Sessions" },
  { value: 18, suffix: "", label: "Partner chapters", short: "Chapters" },
  { value: 48, suffix: "+", label: "Grassroots projects", short: "Projects" },
];

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    const dur = 2200;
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
    <span ref={ref} className="tabular-nums tracking-tighter">
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

export function ImpactStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const floatA = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const floatB = useTransform(scrollYProgress, [0, 1], [-40, 80]);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="relative z-[9] -mt-16 scroll-mt-24 overflow-hidden py-24 md:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#050810] via-[#060a14] to-[#050810]" />
      <motion.div
        style={{ y: floatA }}
        className="pointer-events-none absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-teal-500/12 blur-[120px]"
      />
      <motion.div
        style={{ y: floatB }}
        className="pointer-events-none absolute -right-24 bottom-32 h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[110px]"
      />
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-50" />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400/70">
              Proof in motion
            </p>
            <h2 className="font-[family-name:var(--font-display)] mt-4 max-w-xl text-4xl font-extrabold leading-none text-white md:text-6xl">
              Numbers that{" "}
              <span className="bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">
                hit different.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-500">
            Replace with your verified metrics — the animation and drama stay.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl ring-1 ring-teal-500/15 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              className="glass-dark group relative border border-white/5 bg-[#070d18]/80 p-10 md:p-12"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-teal-500/70">
                {s.short}
              </p>
              <p className="font-[family-name:var(--font-display)] mt-6 text-6xl font-extrabold leading-none text-white md:text-7xl lg:text-8xl">
                <span className="bg-gradient-to-br from-white via-cyan-100 to-teal-300 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(34,211,238,0.25)]">
                  <CountUp end={s.value} suffix={s.suffix} />
                </span>
              </p>
              <p className="mt-6 text-sm font-medium text-slate-400">{s.label}</p>
              <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#04060c] to-transparent" />
    </section>
  );
}
