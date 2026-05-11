"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const students = [
  {
    name: "Priya Sharma",
    role: "Community lead",
    contribution: "Chapter rituals & onboarding",
    description:
      "Designed peer-led onboarding so new members feel held — not herded — through their first month.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=85",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    name: "Arjun Patel",
    role: "Facilitator",
    contribution: "Dialogue arcs",
    description:
      "Architected dialogue arcs that turn tense topics into brave, curious conversations.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=85",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    name: "Ananya Reddy",
    role: "Impact designer",
    contribution: "Brand & belonging",
    description:
      "Crafted visual language that says ‘you belong here’ before anyone reads a word.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=85",
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    name: "Karan Singh",
    role: "Chapter builder",
    contribution: "Grassroots pilots",
    description:
      "Shipped neighborhood pilots that linked schools, cafes, and mentors into one narrative.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=85",
    gradient: "from-purple-500 to-pink-600",
  },
  {
    name: "Ishita Gupta",
    role: "Story curator",
    contribution: "Contributor spotlights",
    description:
      "Elevated quiet contributors through cinematic spotlights — recognition without vanity metrics.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900&q=85",
    gradient: "from-pink-500 to-rose-600",
  },
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 56 : -56,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir < 0 ? 56 : -56,
    opacity: 0,
  }),
};

export function StudentSpotlight() {
  const [[page, dir], setPage] = useState([0, 0]);
  const total = students.length;

  const paginate = useCallback((newDir: number) => {
    setPage(([p]) => {
      const next = (p + newDir + total) % total;
      return [next, newDir];
    });
  }, [total]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => paginate(1), 7200);
    return () => window.clearInterval(id);
  }, [paginate]);

  const active = students[page];

  return (
    <section id="voices" className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#bfdbfe]/90 via-[#e0f2fe] to-[#ccfbf1]/75 py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-35" />
      <div className="pointer-events-none absolute left-1/4 top-16 h-72 w-72 rounded-full bg-sky-300/30 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1100px] px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.35em] text-sky-700">
            Voices of the movement
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-5 text-[clamp(2rem,5vw,3.25rem)] font-extrabold text-slate-900">
            Humans behind{" "}
            <span className="bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
              the momentum
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 md:text-xl">
            Facilitators, builders, and storytellers — each carrying a piece of the pulse forward.
          </p>
        </motion.div>

        <div className="relative mt-16 overflow-hidden rounded-[2rem] border border-white/50 bg-white/45 shadow-[0_40px_120px_rgba(14,165,233,0.12)] backdrop-blur-2xl md:mt-20">
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-[4/5] min-h-[320px] md:aspect-auto md:min-h-[440px]">
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.div
                  key={active.name}
                  custom={dir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.image}
                    alt={active.name}
                    fill
                    sizes="(max-width:768px) 100vw, 50vw"
                    className="object-cover"
                    priority={page === 0}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-tr ${active.gradient} mix-blend-soft-light opacity-35`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col justify-center p-10 md:p-14 lg:p-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}
                >
                  <span
                    className={`inline-flex rounded-full bg-gradient-to-r px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white ${active.gradient}`}
                  >
                    {active.role}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] mt-6 text-3xl font-bold text-slate-900 md:text-4xl">
                    {active.name}
                  </h3>
                  <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
                    {active.contribution}
                  </p>
                  <p className="mt-6 text-lg leading-relaxed text-slate-600">{active.description}</p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => paginate(-1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-sky-200/80 bg-white/70 text-slate-800 shadow-sm backdrop-blur-md transition hover:border-teal-400/60 hover:bg-white"
                  aria-label="Previous spotlight"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => paginate(1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-sky-200/80 bg-white/70 text-slate-800 shadow-sm backdrop-blur-md transition hover:border-teal-400/60 hover:bg-white"
                  aria-label="Next spotlight"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <div className="ml-2 flex gap-2">
                  {students.map((s, i) => (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => setPage([i, i > page ? 1 : -1])}
                      className={`h-2 rounded-full transition-all ${i === page ? "w-8 bg-sky-600" : "w-2 bg-slate-300"}`}
                      aria-label={`Go to spotlight ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
