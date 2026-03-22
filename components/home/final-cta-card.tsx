"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";

export function FinalCtaCard() {
  const reduce = useReducedMotion();

  return (
    <Reveal>
      <motion.div
        className="rounded-3xl border border-[var(--color-border-strong)] bg-[var(--color-surface)]/90 p-8 ring-1 ring-white/10 backdrop-blur-md transition-shadow duration-300 hover:shadow-[0_24px_80px_-32px_rgba(147,180,58,0.2)] sm:p-10 lg:p-12"
        whileHover={reduce ? undefined : { y: -3 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">Ready to talk?</h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
              Tell us what you’re trying to achieve—campaign, platform, programme, or procurement—and we’ll respond with a
              clear next step.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <motion.div whileHover={reduce ? undefined : { scale: 1.03 }} whileTap={reduce ? undefined : { scale: 0.98 }}>
              <Link href="/contact" className="btn-primary w-full justify-center sm:w-auto">
                Contact / Get a quote
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}
