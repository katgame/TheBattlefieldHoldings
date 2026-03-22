"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { PAGE } from "@/lib/motion";

type Props = {
  problems: string[];
  scope: string[];
  methodology: string[];
  engagement: string[];
};

function BulletList({ items }: { items: string[] }) {
  return (
    <StaggerList as="ul" className="mt-4 list-none space-y-3 p-0">
      {items.map((p) => (
        <StaggerItem key={p}>
          <div className="flex gap-3 text-sm leading-relaxed text-[var(--color-foreground)]">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" aria-hidden />
            <span>{p}</span>
          </div>
        </StaggerItem>
      ))}
    </StaggerList>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <StaggerList as="ol" className="mt-4 list-none space-y-3 p-0">
      {items.map((p, idx) => (
        <StaggerItem key={p}>
          <div className="flex gap-3 text-sm leading-relaxed text-[var(--color-foreground)]">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-xs font-semibold">
              {idx + 1}
            </span>
            <span>{p}</span>
          </div>
        </StaggerItem>
      ))}
    </StaggerList>
  );
}

export function ServiceDetailBody({ problems, scope, methodology, engagement }: Props) {
  const reduce = useReducedMotion();

  return (
    <>
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-6" {...PAGE.revealIntro}>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">Problems solved</h2>
          <BulletList items={problems} />
        </Reveal>

        <Reveal className="lg:col-span-6" {...PAGE.revealAside} delay={PAGE.delay.sm}>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">Scope</h2>
          <BulletList items={scope} />
        </Reveal>

        <Reveal className="lg:col-span-6" {...PAGE.revealIntro} delay={PAGE.delay.md}>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">Methodology</h2>
          <NumberedList items={methodology} />
        </Reveal>

        <Reveal className="lg:col-span-6" {...PAGE.revealAside} delay={PAGE.delay.lg}>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">Engagement models</h2>
          <BulletList items={engagement} />
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <motion.div
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-8 ring-1 ring-white/[0.04]"
          whileHover={reduce ? undefined : { y: -2 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-2xl font-semibold text-[var(--color-foreground)]">Next step</div>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Share your objectives and constraints—we’ll propose a delivery shape that fits procurement and governance.
              </p>
            </div>
            <Link href="/contact" className="btn-primary inline-flex justify-center px-6 py-3">
              Get a quote
            </Link>
          </div>
        </motion.div>
      </Reveal>
    </>
  );
}
