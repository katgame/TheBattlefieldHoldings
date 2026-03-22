"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { PAGE, duration, easeOut, stagger } from "@/lib/motion";

export type RevealDirection = "up" | "down" | "left" | "right" | "fade";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** @deprecated use `direction` + `distance` */
  y?: number;
  /** Slide distance in px — transform/opacity only */
  distance?: number;
  /** Entrance from this direction when scrolled into view */
  direction?: RevealDirection;
};

function buildRevealInitial(
  direction: RevealDirection,
  distance: number,
  legacyY: number | undefined,
): { opacity: number; x?: number; y?: number } {
  if (legacyY !== undefined) {
    return { opacity: 0, y: legacyY };
  }
  switch (direction) {
    case "fade":
      return { opacity: 0 };
    case "up":
      return { opacity: 0, y: distance };
    case "down":
      return { opacity: 0, y: -distance };
    case "left":
      return { opacity: 0, x: -distance };
    case "right":
      return { opacity: 0, x: distance };
    default:
      return { opacity: 0, y: distance };
  }
}

type ScrollSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Section entrance direction when scrolled into view */
  direction?: RevealDirection;
  distance?: number;
};

/** Whole `<section>` fades and slides in on scroll — use for major page bands */
export function ScrollSection({
  children,
  className,
  id,
  direction = "up",
  distance = 32,
}: ScrollSectionProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <section className={className} id={id}>
        {children}
      </section>
    );
  }

  const initial = buildRevealInitial(direction, distance, undefined);

  return (
    <motion.section
      id={id}
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -14% 0px" }}
      transition={{ duration: duration.section, ease: easeOut }}
    >
      {children}
    </motion.section>
  );
}

/** Scroll-triggered fade + slide — opacity/transform only (Vercel rendering perf). */
export function Reveal({
  children,
  className,
  delay = 0,
  y,
  distance = PAGE.reveal.distance,
  direction = PAGE.reveal.direction,
}: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  const initial = buildRevealInitial(direction, distance, y);
  const animate = { opacity: 1, x: 0, y: 0 };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
      transition={{ duration: duration.section, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  /** Use `ul` / `ol` for semantic lists; `div` for generic stagger groups. */
  as?: "ol" | "ul" | "div";
};

export function StaggerList({ children, className, staggerDelay = 0.06, as = "ol" }: StaggerProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    const Tag = as === "div" ? "div" : as;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = as === "ul" ? motion.ul : as === "div" ? motion.div : motion.ol;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: staggerDelay, delayChildren: 0.05 },
        },
      }}
    >
      {children}
    </MotionTag>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: "li" | "div";
};

export function StaggerItem({ children, className, as = "li" }: StaggerItemProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    const Tag = as === "div" ? "div" : "li";
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = as === "div" ? motion.div : motion.li;

  return (
    <MotionTag
      className={className}
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: { opacity: 1, y: 0, transition: { duration: duration.base, ease: easeOut } },
      }}
    >
      {children}
    </MotionTag>
  );
}

type RevealGridItemProps = {
  children: ReactNode;
  className?: string;
  index?: number;
  whileHover?: Parameters<typeof motion.div>[0]["whileHover"];
  whileTap?: Parameters<typeof motion.div>[0]["whileTap"];
};

/** Card / tile in a grid — same scroll-in + stagger as other pages */
export function RevealGridItem({ children, className, index = 0, whileHover, whileTap }: RevealGridItemProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay: index * stagger.grid, duration: duration.base, ease: easeOut }}
      whileHover={whileHover}
      whileTap={whileTap}
    >
      {children}
    </motion.div>
  );
}
