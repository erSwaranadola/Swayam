"use client";

import {
  Eye,
  Leaf,
  Rocket,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const cards = [
  {
    icon: Leaf,
    title: "Growth",
    tag: "Level up",
    description: "Skills and mindset that compound — workshops, mentorship, real momentum.",
    accent: "from-teal-400/40 to-cyan-500/10",
    glow: "shadow-[0_0_80px_rgba(45,212,191,0.15)]",
    span: "md:col-span-5 md:mt-0 md:-ml-4",
  },
  {
    icon: Shield,
    title: "Leadership",
    tag: "Step forward",
    description: "Youth-led projects and facilitation — ownership beats applause.",
    accent: "from-cyan-400/35 to-blue-900/20",
    glow: "shadow-[0_0_90px_rgba(34,211,238,0.12)]",
    span: "md:col-span-7 md:mt-16 md:z-10",
  },
  {
    icon: Users,
    title: "Community",
    tag: "Belong",
    description: "Circles that feel safe, loud, and alive — peers who push you kindly.",
    accent: "from-emerald-400/30 to-teal-900/15",
    glow: "shadow-[0_0_70px_rgba(52,211,153,0.14)]",
    span: "md:col-span-6 md:-mt-8",
  },
  {
    icon: Rocket,
    title: "Opportunities",
    tag: "Open doors",
    description: "Projects, partners, and pathways — built for curious doers.",
    accent: "from-sky-400/25 to-cyan-900/15",
    glow: "shadow-[0_0_85px_rgba(56,189,248,0.12)]",
    span: "md:col-span-6 md:mt-10 md:ml-8",
  },
  {
    icon: Eye,
    title: "Awareness",
    tag: "See clearly",
    description: "Sensitization that sticks — dialogue, empathy, and civic clarity.",
    accent: "from-teal-500/25 to-emerald-900/20",
    glow: "shadow-[0_0_75px_rgba(20,184,166,0.18)]",
    span: "md:col-span-7 md:-mt-6",
  },
  {
    icon: Sparkles,
    title: "Impact",
    tag: "Ripple out",
    description: "Neighborhoods touched, habits shifted — proof you were here.",
    accent: "from-cyan-400/35 to-green-900/15",
    glow: "shadow-[0_0_95px_rgba(34,211,238,0.18)]",
    span: "md:col-span-5 md:mt-4 md:-mr-6 md:z-10",
  },
];

function TiltCard({
  card,
  index,
}: {
  card: (typeof cards)[0];
  index: number;
}) {
  const [rx, setRx] = useState(0);
  const [ry, setRy] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const Icon = card.icon;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setRy(px * 14);
    setRx(-py * 14);
  };

  const onLeave = () => {
    setRx(0);
    setRy(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.65, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${card.span}`}
      style={{ perspective: 1200 }}
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        whileHover={{ scale: 1.02 }}
        style={{
          transform: `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`,
          transformStyle: "preserve-3d",
        }}
        className={`glass-dark relative overflow-hidden rounded-3xl p-8 md:p-10 ${card.glow} transition-shadow duration-300 hover:shadow-[0_0_100px_rgba(34,211,238,0.2)]`}
      >
        <div
          className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br ${card.accent} blur-3xl`}
        />
        <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-teal-400/20" />

        <div className="relative flex items-start justify-between gap-4">
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${card.accent} ring-1 ring-white/10`}
          >
            <Icon className="h-7 w-7 text-cyan-200" strokeWidth={1.5} />
          </div>
          <span className="rounded-full bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-teal-300/90 ring-1 ring-teal-500/20">
            {card.tag}
          </span>
        </div>

        <h3 className="font-[family-name:var(--font-display)] relative mt-8 text-3xl font-bold tracking-tight text-white md:text-4xl">
          {card.title}
        </h3>
        <p className="relative mt-4 max-w-md text-sm leading-relaxed text-slate-400 md:text-base">
          {card.description}
        </p>

        <div className="pointer-events-none absolute bottom-4 right-4 h-24 w-24 rounded-full bg-cyan-400/10 blur-2xl" />
      </motion.div>
    </motion.div>
  );
}

export function InteractiveCards() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const meshY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      id="pillars"
      ref={sectionRef}
      className="relative z-[8] -mt-24 scroll-mt-24 pb-8 pt-12 md:-mt-32"
    >
      {/* Seamless blend from hero */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#060a12] via-[#070d18] to-[#050810]" />
      <motion.div
        style={{ y: meshY }}
        className="pointer-events-none absolute left-1/4 top-1/3 h-[500px] w-[80%] rounded-full bg-gradient-to-r from-teal-600/10 via-cyan-500/5 to-emerald-600/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-400/80">
            The movement
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-4 text-4xl font-extrabold leading-[1.05] text-white md:text-6xl lg:text-7xl">
            Not a brochure.
            <br />
            <span className="bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">
              A living stack of purpose.
            </span>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8 md:gap-y-10">
          {cards.map((card, i) => (
            <TiltCard key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050810] to-transparent" />
    </section>
  );
}
