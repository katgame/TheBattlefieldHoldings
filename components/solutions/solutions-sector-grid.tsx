"use client";

import Link from "next/link";
import { Building2, Landmark, Shield, Sparkles } from "lucide-react";
import { Reveal, RevealGridItem } from "@/components/motion/reveal";
import { duration } from "@/lib/motion";

const blocks = [
  {
    title: "Government",
    text: "Communications, digital credibility, stakeholder management, and programme delivery that respects public accountability.",
    icon: Landmark,
  },
  {
    title: "State-owned enterprises",
    text: "Large, complex stakeholder environments—where brand, technology, and governance must move together.",
    icon: Building2,
  },
  {
    title: "Corporates",
    text: "Marketing and ICT initiatives tied to measurable outcomes: revenue, risk reduction, and operational reliability.",
    icon: Sparkles,
  },
  {
    title: "Development & NGOs",
    text: "Impact narratives, activations, and reporting that satisfies boards, partners, and funders.",
    icon: Shield,
  },
];

export function SolutionsSectorGrid() {
  return (
    <>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {blocks.map((b, i) => {
          const Icon = b.icon;
          return (
            <RevealGridItem
              key={b.title}
              index={i}
              whileHover={{ y: -4, transition: { duration: duration.micro } }}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-7 ring-1 ring-white/[0.04]"
            >
              <Icon className="h-7 w-7 text-[var(--color-accent)]" aria-hidden />
              <h2 className="mt-5 text-2xl font-semibold text-[var(--color-foreground)]">{b.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{b.text}</p>
            </RevealGridItem>
          );
        })}
      </div>

      <Reveal className="mt-12">
        <div className="rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)]/80 p-8 ring-1 ring-white/[0.04]">
          <p className="text-sm font-semibold text-[var(--color-foreground)]">Deep-dive pages coming</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
            As programmes mature, we’ll add sector playbooks, representative case studies, and downloadable briefs—fed by CMS
            when content is ready.
          </p>
          <div className="mt-6">
            <Link href="/contact" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
              Talk to us about your sector context
            </Link>
          </div>
        </div>
      </Reveal>
    </>
  );
}
