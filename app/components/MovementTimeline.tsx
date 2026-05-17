"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

const milestones = [
  { date: "26 January", title: "Mumbai Pride Parade" },
  { date: "26 February", title: "Lucknow Pride Parade" },
  { date: "28 February", title: "Cape Town Pride Parade" },
  { date: "1 March", title: "Jaipur Gulabi Pride" },
];

export function MovementTimeline() {
  const pathRef = useRef<SVGPathElement>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const path = pathRef.current;
    const section = sectionRef.current;
    if (!path || !section) return;

    let cancelled = false;
    let killTrigger: (() => void) | undefined;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        end: "bottom 35%",
        scrub: 0.25,
        onUpdate: (self) => {
          path.style.strokeDashoffset = `${length * (1 - self.progress)}`;
        },
      });
      ScrollTrigger.refresh();
      killTrigger = () => trigger.kill();
    })();

    return () => {
      cancelled = true;
      killTrigger?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#dbeafe]/85 via-[#f0f9ff] to-[#ccfbf1]/70 py-28 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-25" />

      <div className="relative z-10 mx-auto max-w-[900px] px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.35em] text-sky-700">
            Up next
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-5 text-[clamp(2rem,5vw,3rem)] font-extrabold text-slate-900">
            What We&apos;re Building{" "}
            <span className="bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
              Next
            </span>
          </h2>
        </motion.div>

        <div className="relative mt-20 pl-2 md:pl-4">
          <svg
            className="absolute left-[12px] top-0 h-full w-8 overflow-visible md:left-4"
            viewBox="0 0 20 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              ref={pathRef}
              d="M 10 0 L 10 100"
              fill="none"
              stroke="url(#tline)"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <defs>
              <linearGradient id="tline" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgb(14,165,233)" stopOpacity="0.2" />
                <stop offset="50%" stopColor="rgb(16,185,129)" stopOpacity="0.9" />
                <stop offset="100%" stopColor="rgb(14,165,233)" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>

          <ol className="space-y-14">
            {milestones.map((m, i) => (
              <motion.li
                key={`${m.date}-${m.title}`}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="relative pl-12 md:pl-16"
              >
                <span className="absolute left-0 top-1 flex h-7 w-7 -translate-x-[2px] items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 text-[10px] font-bold text-white shadow-lg ring-4 ring-white/80 md:-translate-x-0">
                  {i + 1}
                </span>
                <p className="font-[family-name:var(--font-display)] text-sm font-bold text-sky-700">{m.date}</p>
                <h3 className="font-[family-name:var(--font-display)] mt-1 text-2xl font-bold text-slate-900">
                  {m.title}
                </h3>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
