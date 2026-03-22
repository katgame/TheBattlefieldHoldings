"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { easeOut, duration, stagger } from "@/lib/motion";

export type PageHeroProps = {
  eyebrow?: string;
  /** `accent` = sky highlight (default inner pages); `muted` = neutral label */
  eyebrowTone?: "accent" | "muted";
  title: string;
  description?: ReactNode;
  /** Breadcrumb or nav row above the title */
  breadcrumb?: ReactNode;
  /** `band` = PromptsVerse-style soft gradient strip behind the title block */
  variant?: "default" | "band";
};

export function PageHero({
  eyebrow,
  eyebrowTone = "accent",
  title,
  description,
  breadcrumb,
  variant = "band",
}: PageHeroProps) {
  const reduce = useReducedMotion();

  const container = {
    hidden: { opacity: reduce ? 1 : 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: reduce ? 0 : stagger.grid,
        delayChildren: reduce ? 0 : 0.06,
      },
    },
  };

  const item = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : duration.section, ease: easeOut },
    },
  };

  const eyebrowClass =
    eyebrowTone === "accent"
      ? "text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)]"
      : "text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-muted)]";

  return (
    <section className={variant === "band" ? "relative mb-14 border-b border-[var(--color-border)] pb-12" : "mb-12"}>
      {variant === "band" ? (
        <motion.div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-hero opacity-[0.42]"
          aria-hidden
          animate={reduce ? undefined : { opacity: [0.36, 0.48, 0.36] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}

      <div className="relative">
        {breadcrumb ? (
          <motion.div
            className="mb-6 text-sm text-[var(--color-muted)]"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : duration.base, ease: easeOut }}
          >
            {breadcrumb}
          </motion.div>
        ) : null}

        <motion.div initial="hidden" animate="show" variants={container}>
          {eyebrow ? (
            <motion.p variants={item} className={eyebrowClass}>
              {eyebrow}
            </motion.p>
          ) : null}
          <motion.h1
            variants={item}
            className={`text-4xl font-bold tracking-tight text-[var(--color-foreground)] ${eyebrow ? "mt-4" : ""} lg:text-5xl`}
          >
            {title}
          </motion.h1>
          {description ? (
            <motion.div variants={item} className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--color-muted)]">
              {description}
            </motion.div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
