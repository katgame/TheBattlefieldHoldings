"use client";

import { useMemo } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

function HeroSpotlightLayer({ x, y }: { x: MotionValue<number>; y: MotionValue<number> }) {
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${x}% ${y}%, rgba(147,180,58,0.14), rgba(65,90,66,0.08) 38%, transparent 58%)`;
  return <motion.div className="absolute inset-0 mix-blend-screen" style={{ background: spotlight }} />;
}

type Props = {
  spotlightX?: MotionValue<number>;
  spotlightY?: MotionValue<number>;
};

/** Seeded layout so SSR/hydration match */
const PARTICLE_SEED = [
  [12, 8, 2.4, 0],
  [88, 14, 3.1, 0.4],
  [34, 72, 2.8, 0.2],
  [67, 38, 3.6, 0.6],
  [22, 45, 2.1, 0.1],
  [76, 62, 3.3, 0.8],
  [45, 18, 2.6, 0.3],
  [91, 84, 2.9, 0.5],
  [8, 68, 3.4, 0.7],
  [55, 91, 2.2, 0.15],
  [63, 22, 3.8, 0.55],
  [29, 56, 2.5, 0.25],
  [94, 48, 3.2, 0.65],
  [17, 32, 2.7, 0.35],
  [71, 11, 3.5, 0.45],
  [38, 79, 2.3, 0.75],
  [82, 29, 3.7, 0.05],
  [5, 52, 2.0, 0.95],
  [48, 6, 3.0, 0.12],
  [59, 95, 2.8, 0.88],
  [14, 88, 3.1, 0.22],
  [96, 71, 2.4, 0.42],
  [41, 41, 3.6, 0.62],
  [73, 54, 2.6, 0.32],
] as const;

/**
 * Grid + optional pointer spotlight + floating dots — no static blurred blobs.
 */
export function HeroBackdrop({ spotlightX, spotlightY }: Props) {
  const reduce = useReducedMotion();

  const particles = useMemo(
    () =>
      PARTICLE_SEED.map(([lx, ty, dur, phase], i) => ({
        id: i,
        left: `${lx}%`,
        top: `${ty}%`,
        duration: dur,
        delay: phase * dur,
      })),
    [],
  );

  if (reduce) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="hero-perspective-grid absolute inset-0" />

      {spotlightX && spotlightY ? <HeroSpotlightLayer x={spotlightX} y={spotlightY} /> : null}

      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute h-[3px] w-[3px] rounded-full bg-[#c5d9a0]/90 [box-shadow:0_0_8px_rgba(147,180,58,0.45)]"
          style={{ left: p.left, top: p.top }}
          animate={{
            opacity: [0.2, 0.95, 0.2],
            y: [0, -12, 0],
            scale: [0.85, 1.1, 0.85],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
