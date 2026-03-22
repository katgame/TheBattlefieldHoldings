"use client";

import { RevealGridItem } from "@/components/motion/reveal";
import { duration } from "@/lib/motion";

const pillars = [
  {
    title: "Business philosophy",
    text: "Accountability beats spectacle. We optimise for execution, governance, and measurable outcomes—not vanity metrics.",
  },
  {
    title: "Industries served",
    text: "Government departments, SOEs, corporates, and development-focused organisations—especially where procurement and compliance matter.",
  },
  {
    title: "Governance",
    text: "We position delivery to align with public-sector expectations: controls, documentation, and stakeholder visibility.",
  },
];

export function AboutPillars() {
  return (
    <div className="mt-12 grid gap-4 lg:grid-cols-3">
      {pillars.map((c, i) => (
        <RevealGridItem
          key={c.title}
          index={i}
          whileHover={{ y: -3, transition: { duration: duration.micro } }}
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-7 ring-1 ring-white/[0.04]"
        >
          <h2 className="text-xl font-semibold text-[var(--color-foreground)]">{c.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{c.text}</p>
        </RevealGridItem>
      ))}
    </div>
  );
}
