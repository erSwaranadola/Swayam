/**
 * Fully static layered background — avoids pointer springs, RAF, and blurred compositing churn.
 */

export function LivingAtmosphere() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden [@media(prefers-reduced-motion:reduce)]:opacity-80"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#e0f2fe] via-[#dbeafe] to-[#d1fae5]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(125,211,252,0.45),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_80%_100%,rgba(167,243,208,0.35),transparent_50%)]" />

      <div className="pointer-events-none absolute -left-[20%] top-[10%] h-[min(90vw,520px)] w-[min(90vw,520px)] rounded-full bg-sky-300/48 blur-[48px]" />
      <div className="pointer-events-none absolute right-[-15%] top-[35%] h-[min(85vw,480px)] w-[min(85vw,480px)] rounded-full bg-cyan-200/42 blur-[44px]" />
      <div className="pointer-events-none absolute bottom-[-8%] left-[12%] h-[min(90vw,520px)] w-[min(90vw,520px)] rounded-full bg-emerald-300/42 blur-[48px]" />

      <div
        className="absolute inset-0 opacity-[0.32]"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(56,189,248,0.12), transparent 70%)",
        }}
      />

      <div className="absolute inset-0 bg-noise opacity-[0.5]" />
      <div className="swayam-flow-lines absolute inset-0 opacity-[0.062]" aria-hidden />
    </div>
  );
}
