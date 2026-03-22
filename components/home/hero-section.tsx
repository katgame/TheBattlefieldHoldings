"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HeroBackdrop } from "@/components/home/hero-backdrop";
import { HeroProjectsCard } from "@/components/home/hero-projects-card";
import { easeOut, duration, stagger } from "@/lib/motion";

export function HeroSection() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const spotlightX = useSpring(mx, { stiffness: 64, damping: 24, mass: 0.4 });
  const spotlightY = useSpring(my, { stiffness: 64, damping: 24, mass: 0.4 });

  const onHeroPointer = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce) return;
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  };

  const onHeroPointerLeave = () => {
    mx.set(50);
    my.set(50);
  };

  const container = {
    hidden: { opacity: reduce ? 1 : 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: reduce ? 0 : stagger.grid,
        delayChildren: reduce ? 0 : 0.08,
      },
    },
  };

  const item = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : duration.section, ease: easeOut },
    },
  };

  return (
    <section
      ref={heroRef}
      className="hero-veil relative min-h-[min(88vh,920px)] overflow-hidden border-b border-[var(--color-border)] bg-gradient-hero"
      onPointerMove={onHeroPointer}
      onPointerLeave={onHeroPointerLeave}
    >
      <HeroBackdrop spotlightX={reduce ? undefined : spotlightX} spotlightY={reduce ? undefined : spotlightY} />
      <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
        {/* Mobile: eyebrow → h1 → projects card → body → CTAs. Desktop: text col1, card col2 row-span */}
        <motion.div
          className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-6 lg:items-start"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.p
            variants={item}
            className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)] lg:col-start-1 lg:row-start-1"
          >
            The Battlefield Holdings · Operating company
          </motion.p>

          <motion.h1
            variants={item}
            className="hero-title-shimmer text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:col-start-1 lg:row-start-2 lg:max-w-xl lg:text-6xl"
          >
            Reclaim your position.
          </motion.h1>

          <motion.div variants={item} className="lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:self-start">
            <HeroProjectsCard />
          </motion.div>

          <motion.p
            variants={item}
            className="max-w-3xl text-lg leading-relaxed text-[var(--color-muted)] lg:col-start-1 lg:row-start-3"
          >
            Integrated marketing and ICT—built for credibility, delivery, and public-sector readiness. Strategy through
            execution, with one accountable partner.
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-start-1 lg:row-start-4"
          >
            <Link href="/contact" className="btn-primary">
              Get a quote
            </Link>
            <Link href="/services" className="btn-ghost inline-flex w-fit">
              Explore services <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </motion.div>
        </motion.div>

        <motion.dl
          className="mt-16 grid gap-6 border-t border-[var(--color-border)] pt-10 sm:grid-cols-3"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={reduce ? { opacity: 1, y: 0 } : undefined}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ delay: reduce ? 0 : 0.2, duration: reduce ? 0 : duration.base, ease: easeOut }}
        >
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">Model</dt>
            <dd className="mt-2 text-sm text-[var(--color-foreground)]">Single point of accountability</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">Focus</dt>
            <dd className="mt-2 text-sm text-[var(--color-foreground)]">Enterprise &amp; public sector</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">Future</dt>
            <dd className="mt-2 text-sm text-[var(--color-foreground)]">Group-ready architecture</dd>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}
