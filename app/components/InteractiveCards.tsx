"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Compass,
  Globe,
  GraduationCap,
  Heart,
  Presentation,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { useRef, useState } from "react";

const pillars = [
  {
    key: "inclusion",
    title: "Inclusion",
    tagline: "Belonging first",
    blurb: "Spaces designed so every young voice feels seen — not surveyed.",
    detail:
      "Programs and facilitation norms that prioritize accessibility, psychological safety, and peer respect — so momentum doesn’t come at anyone’s expense.",
    gradient: "from-sky-500 to-cyan-600",
    icon: Heart,
  },
  {
    key: "community",
    title: "Community",
    tagline: "Momentum together",
    blurb: "Circles that feel alive — mentors as peers, peers as leaders.",
    detail:
      "Chapter rituals, shared storytelling, and cohort journeys that turn strangers into collaborators you’d trust with real ideas.",
    gradient: "from-cyan-500 to-teal-600",
    icon: Users,
  },
  {
    key: "education",
    title: "Education",
    tagline: "Learning that lands",
    blurb: "Sensitization that converts into habits — not handouts.",
    detail:
      "Workshops, labs, and reflective prompts that bridge insight → behavior across classrooms and neighborhoods.",
    gradient: "from-teal-500 to-emerald-600",
    icon: GraduationCap,
  },
  {
    key: "leadership",
    title: "Leadership",
    tagline: "Ownership beats applause",
    blurb: "Youth-led facilitation with guardrails, not gatekeepers.",
    detail:
      "Project pods, chapter councils, and facilitation coaching — proof that responsibility grows capability.",
    gradient: "from-emerald-500 to-green-600",
    icon: Sparkles,
  },
  {
    key: "workshops",
    title: "Workshops",
    tagline: "Hands-on ignition",
    blurb: "Interactive sessions that leave participants energized, not exhausted.",
    detail:
      "Design sprints, dialogue arcs, and breakout rhythms tuned for attention spans — cinematic pacing, zero fluff.",
    gradient: "from-sky-600 to-blue-700",
    icon: Presentation,
  },
  {
    key: "youth-action",
    title: "Youth Action",
    tagline: "Move now",
    blurb: "Grassroots experiments that ship — posters, pilots, and neighborhood ripples.",
    detail:
      "Micro-grants, accountability buddies, and spotlight showcases so initiative compounds instead of fading.",
    gradient: "from-blue-600 to-indigo-600",
    icon: Zap,
  },
  {
    key: "opportunities",
    title: "Opportunities",
    tagline: "Doors open wider",
    blurb: "Partners, peers, and pathways that reward curiosity.",
    detail:
      "Cross-city swaps, mentor office hours, and project runway — curated introductions instead of cold portals.",
    gradient: "from-indigo-500 to-violet-600",
    icon: Compass,
  },
  {
    key: "global-reach",
    title: "Global Reach",
    tagline: "Same pulse, many cities",
    blurb: "Chapters learning from each other in real time.",
    detail:
      "Shared playbooks, async rituals, and seasonal gatherings — the movement feels borderless even when you’re local.",
    gradient: "from-violet-500 to-fuchsia-600",
    icon: Globe,
  },
];

function PillarCard({
  pillar,
  index,
  open,
  onToggle,
}: {
  pillar: (typeof pillars)[0];
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rx, setRx] = useState(0);
  const [ry, setRy] = useState(0);
  const Icon = pillar.icon;

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setRy(px * 11);
    setRx(-py * 11);
  };

  return (
    <motion.article
      layout
      ref={cardRef}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.65, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${open ? "md:col-span-2 lg:col-span-2" : ""}`}
      style={{ perspective: 1400 }}
    >
      <motion.button
        type="button"
        layout
        aria-expanded={open}
        onClick={onToggle}
        onMouseMove={onMove}
        onMouseLeave={() => {
          setRx(0);
          setRy(0);
        }}
        whileHover={{ scale: 1.01 }}
        className="group relative w-full cursor-pointer overflow-hidden rounded-[1.75rem] border border-white/50 bg-white/55 p-8 text-left shadow-[0_24px_80px_rgba(14,165,233,0.08)] backdrop-blur-xl transition-shadow hover:shadow-[0_28px_90px_rgba(45,212,191,0.12)] md:p-9"
      >
        <motion.div
          style={{
            rotateX: rx,
            rotateY: ry,
            transformStyle: "preserve-3d",
          }}
          transition={{ type: "spring", stiffness: 260, damping: 32 }}
          className="relative"
        >
          <div
            className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${pillar.gradient} opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-45`}
          />

          <div className="flex items-start justify-between gap-4">
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${pillar.gradient} shadow-lg ring-1 ring-white/60`}
            >
              <Icon className="h-7 w-7 text-white" strokeWidth={1.6} />
            </div>
            <span className="rounded-full bg-sky-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-800 ring-1 ring-sky-400/25">
              {pillar.tagline}
            </span>
          </div>

          <h3 className="font-[family-name:var(--font-display)] relative mt-7 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            {pillar.title}
          </h3>
          <p className="relative mt-3 text-sm leading-relaxed text-slate-600 md:text-base">{pillar.blurb}</p>

          <AnimatePresence initial={false}>
            {open ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="mt-5 border-t border-sky-200/40 pt-5 text-sm leading-relaxed text-slate-600 md:text-[0.95rem]">
                  {pillar.detail}
                </p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-emerald-700">
                  Tap again to collapse
                </p>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-sky-200/50" />
          <div
            className={`pointer-events-none absolute -bottom-10 left-6 right-6 h-24 rounded-full bg-gradient-to-br ${pillar.gradient} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25`}
          />
        </motion.div>
      </motion.button>
    </motion.article>
  );
}

export function InteractiveCards() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openKey, setOpenKey] = useState<string | null>(null);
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
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.35em] text-sky-700">
            Explore the movement
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-5 text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-slate-900">
            Eight threads.{" "}
            <span className="bg-gradient-to-r from-sky-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
              One living story.
            </span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600 md:text-xl">
            Tap a pillar — unfold how we build belonging, education, and courage without flattening it into a brochure.
          </p>
        </motion.div>

        <LayoutGroup>
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {pillars.map((pillar, index) => (
              <PillarCard
                key={pillar.key}
                pillar={pillar}
                index={index}
                open={openKey === pillar.key}
                onToggle={() => setOpenKey((k) => (k === pillar.key ? null : pillar.key))}
              />
            ))}
          </div>
        </LayoutGroup>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#cffafe]/40 to-transparent" />
    </section>
  );
}
