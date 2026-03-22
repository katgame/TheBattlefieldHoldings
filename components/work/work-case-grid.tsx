"use client";

import { RevealGridItem } from "@/components/motion/reveal";
import { duration } from "@/lib/motion";

const titles = ["Programme A", "Programme B", "Programme C"];

export function WorkCaseGrid() {
  return (
    <div className="mt-12 grid gap-4 lg:grid-cols-3">
      {titles.map((title, i) => (
        <RevealGridItem
          key={title}
          index={i}
          whileHover={{ y: -3, transition: { duration: duration.micro } }}
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-7 ring-1 ring-white/[0.04]"
        >
          <div className="aspect-[16/10] rounded-xl bg-[var(--color-muted-bg)] ring-1 ring-white/[0.06]" aria-hidden />
          <div className="mt-5 text-xl font-semibold text-[var(--color-foreground)]">{title}</div>
          <p className="mt-2 text-sm text-[var(--color-muted)]">Summary, outcomes, and delivery notes will appear here.</p>
          <button
            type="button"
            className="mt-6 cursor-not-allowed text-sm font-semibold text-[var(--color-muted)]"
            disabled
            aria-disabled
          >
            Coming soon
          </button>
        </RevealGridItem>
      ))}
    </div>
  );
}
