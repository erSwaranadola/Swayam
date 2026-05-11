"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Calendar } from "lucide-react";
import { useRef } from "react";

const accents = [
  { glow: "bg-sky-400/45", ring: "border-sky-200/90", icon: "text-sky-600" },
  { glow: "bg-emerald-400/45", ring: "border-emerald-200/90", icon: "text-emerald-600" },
  { glow: "bg-teal-400/45", ring: "border-teal-200/90", icon: "text-teal-600" },
  { glow: "bg-cyan-400/40", ring: "border-cyan-200/90", icon: "text-cyan-600" },
  { glow: "bg-amber-400/40", ring: "border-amber-200/90", icon: "text-amber-600" },
  { glow: "bg-orange-400/40", ring: "border-orange-200/90", icon: "text-orange-600" },
  { glow: "bg-indigo-400/40", ring: "border-indigo-200/90", icon: "text-indigo-600" },
  { glow: "bg-violet-400/40", ring: "border-violet-200/90", icon: "text-violet-600" },
];

const groundWork = [
  {
    key: "kanpur-pride",
    date: "Nov 15–16",
    title: "Kanpur Pride Walk",
  },
  {
    key: "ibb-dec",
    date: "Dec 16–18",
    title: "Gender sensitization sessions at Impact Beyond Borders Foundation",
  },
  {
    key: "unstoppable",
    date: "Dec 19",
    title: "Gender sensitization session at Unstoppable 20 Foundation",
  },
  {
    key: "samarpan",
    date: "Dec 26",
    title: "Gender sensitization session at the Samarpan Sansthan",
  },
  {
    key: "human-life",
    date: "Dec 27",
    title: "Gender sensitization session at the Human Life Foundation",
  },
  {
    key: "naya-sawera",
    date: "Dec 30",
    title: "Gender sensitization session at the Naya Sawera NGO",
  },
  {
    key: "manav-seva",
    date: "Jan 4",
    title: "Gender sensitization session at the Manav Seva Trust, Rajasthan",
  },
  {
    key: "share-smile",
    date: "Jan 9",
    title: "Gender sensitization session at the Share A Smile Foundation",
  },
];

function EventRow({
  item,
  accent,
  index,
}: {
  item: (typeof groundWork)[0];
  accent: (typeof accents)[0];
  index: number;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="group/card relative flex items-start gap-4 overflow-hidden rounded-2xl border border-white/55 bg-white/50 py-4 pl-4 pr-4 shadow-[0_10px_42px_rgba(15,23,42,0.07),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-2xl transition-[border-color,background-color] duration-300 will-change-transform hover:border-sky-400/55 hover:bg-white/65 md:items-center md:gap-5 md:rounded-[1.35rem] md:py-5 md:pl-5 md:pr-6"
        whileHover={{
          y: -12,
          scale: 1.022,
          boxShadow:
            "0 32px 85px rgba(14, 165, 233, 0.22), 0 14px 44px rgba(45, 212, 191, 0.14), inset 0 1px 0 rgba(255,255,255,0.82)",
          transition: { type: "spring", stiffness: 440, damping: 23, mass: 0.55 },
        }}
      >
        <div className="relative shrink-0 transition-transform duration-300 group-hover/card:scale-[1.07]">
          <div
            className={`pointer-events-none absolute left-1/2 top-1/2 h-[4.5rem] w-[4.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-2xl transition-opacity duration-300 group-hover/card:opacity-100 ${accent.glow}`}
          />
          <div
            className={`relative flex h-[52px] w-[52px] items-center justify-center rounded-full border bg-white/65 shadow-sm backdrop-blur-sm md:h-14 md:w-14 ${accent.ring}`}
          >
            <Calendar className={`h-[22px] w-[22px] md:h-6 md:w-6 ${accent.icon}`} strokeWidth={1.65} />
          </div>
        </div>

        <div className="min-w-0 flex-1 py-0.5 pr-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 md:text-xs">
            {item.date}
          </p>
          <p className="font-[family-name:var(--font-display)] mt-1 text-[1.05rem] font-bold leading-snug text-slate-900 md:text-lg">
            {item.title}
          </p>
        </div>
      </motion.div>
    </motion.li>
  );
}

export function InteractiveCards() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const bgY2 = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section
      id="movement"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#dbeafe]/90 via-[#e0f2fe] to-[#ccfbf1]/85 py-28 md:py-36"
    >
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute left-[12%] top-24 h-[420px] w-[420px] rounded-full bg-sky-300/25 blur-[120px]"
      />
      <motion.div
        style={{ y: bgY2 }}
        className="pointer-events-none absolute bottom-32 right-[8%] h-[380px] w-[380px] rounded-full bg-emerald-300/25 blur-[110px]"
      />

      <div className="pointer-events-none absolute inset-0 bg-noise opacity-35" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-slate-900">
            Our work on ground
          </h2>
        </motion.div>

        <div className="mx-auto mt-14 max-w-xl md:mt-16 md:max-w-2xl">
          <ul className="flex flex-col gap-3 md:gap-4">
            {groundWork.map((item, index) => (
              <EventRow
                key={item.key}
                item={item}
                accent={accents[index % accents.length]!}
                index={index}
              />
            ))}
          </ul>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#cffafe]/40 to-transparent" />
    </section>
  );
}
