"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  { label: "Students joined the movement", value: 12840, suffix: "+" },
  { label: "Countries with active chapters", value: 24, suffix: "" },
  { label: "Workshops & learning circles", value: 310, suffix: "+" },
  { label: "Community projects delivered", value: 186, suffix: "+" },
  { label: "Neighborhoods & schools engaged", value: 92, suffix: "" },
];

export function ImpactCounters() {
  return (
    <section id="impact" className="relative scroll-mt-28 py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50/50 via-white to-slate-50/60" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Proof in motion</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Trust built through real participation.
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Numbers are proxies for lives touched—each figure represents workshops hosted, chapters launched, and
              young people who chose to show up.
            </p>
          </div>
          <p className="max-w-sm text-sm text-slate-500">
            Inspired by global youth networks; replace with your verified figures when ready.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl glass-panel p-6"
            >
              <p className="font-display text-4xl font-extrabold text-gradient-brand sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-sm font-medium leading-snug text-slate-600">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
