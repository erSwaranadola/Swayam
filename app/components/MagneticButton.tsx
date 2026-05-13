"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  href?: string;
};

export function MagneticButton({
  children,
  className,
  strength = 0.26,
  href,
}: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();
  const [coarsePointer, setCoarsePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const set = () => setCoarsePointer(mq.matches || window.matchMedia("(hover: none)").matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const plain = prefersReduced === true || coarsePointer;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  /** Softer springs = less frame churn on mousemove */
  const springOpts = { stiffness: 280, damping: 32, mass: 0.45 };
  const springX = useSpring(x, springOpts);
  const springY = useSpring(y, springOpts);

  const move = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || plain) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };

  const leave = () => {
    x.set(0);
    y.set(0);
  };

  const style = plain ? undefined : { x: springX, y: springY };

  if (href) {
    if (plain) {
      return (
        <a ref={ref as React.RefObject<HTMLAnchorElement>} href={href} className={className}>
          {children}
        </a>
      );
    }
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        style={style}
        onMouseMove={move}
        onMouseLeave={leave}
        className={className}
      >
        {children}
      </motion.a>
    );
  }

  if (plain) {
    return (
      <button ref={ref as React.RefObject<HTMLButtonElement>} type="button" className={className}>
        {children}
      </button>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      style={style}
      onMouseMove={move}
      onMouseLeave={leave}
      className={className}
    >
      {children}
    </motion.button>
  );
}
