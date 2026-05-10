"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { title: "Seeds planted", period: "2019–2021", copy: "First student circles convened; inclusion frameworks co-written with mentors." },
  { title: "Chapters ignite", period: "2022", copy: "Cross-city workshops scale; facilitator guild formalizes shared standards." },
  { title: "Global bridges", period: "2023", copy: "Partner schools and NGOs connect across continents; mentorship mesh goes live." },
  { title: "Movement momentum", period: "2024–2025", copy: "Project incubation fund launches; youth-led audits reshape program design." },
  { title: "Next horizon", period: "2026+", copy: "Open curriculum commons, collaborator studio, and new regional hubs—co-created with you." },
];

export function JourneyTimeline() {
  const rootRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const path = pathRef.current;
    const root = rootRef.current;
    if (!path || !root) return;

    const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduce) {
      gsap.set(path, { strokeDashoffset: 0 });
      return;
    }

    const length = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: root,
        start: "top 70%",
        end: "bottom 40%",
        scrub: 1,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section ref={rootRef} id="journey" className="relative scroll-mt-28 py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-slate-50 to-white" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Timeline & milestones</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            A movement in motion—with room for your chapter.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Scroll connects the dots: our past is proof, our future is co-authored by the young people stepping in today.
          </p>
        </motion.div>

        <div className="relative mt-16 grid gap-10 lg:grid-cols-[1fr_auto_1fr]">
          <div className="pointer-events-none absolute top-10 bottom-16 left-4 right-4 hidden lg:block">
            <svg className="h-full w-full" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden>
              <path
                ref={pathRef}
                d="M40 560 C240 560 220 440 460 460 S780 540 910 460 S880 340 740 340 S620 460 740 620"
                fill="none"
                stroke="url(#swayamLine)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="swayamLine" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgb(37 99 235)" />
                  <stop offset="100%" stopColor="rgb(34 197 94)" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="relative flex flex-col gap-10 lg:col-span-3 lg:gap-14">
            {milestones.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className={`relative flex flex-col gap-3 rounded-2xl glass-panel p-6 sm:p-7 lg:max-w-md ${
                  i % 2 === 0 ? "lg:mr-auto" : "lg:ml-auto"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 text-sm font-bold text-white shadow-lg shadow-blue-500/25">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-slate-900">{m.title}</p>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{m.period}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{m.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
