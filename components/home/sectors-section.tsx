"use client";

import Link from "next/link";
import { Building2, Landmark, Shield, Sparkles } from "lucide-react";
import { Reveal, RevealGridItem, ScrollSection } from "@/components/motion/reveal";
import { PAGE, duration } from "@/lib/motion";

const items = [
  {
    title: "Government",
    text: "Communications, digital credibility, and delivery discipline for public programmes.",
    icon: Landmark,
  },
  {
    title: "State-owned enterprises",
    text: "Large stakeholder surfaces, compliance expectations, and multi-year accountability.",
    icon: Building2,
  },
  {
    title: "Corporates",
    text: "Brand, demand, and technology initiatives that must connect to business outcomes.",
    icon: Sparkles,
  },
  {
    title: "Development & NGOs",
    text: "Impact narratives, activation, and reporting that stands up to partners and funders.",
    icon: Shield,
  },
];

export function SectorsSection() {
  return (
    <ScrollSection className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-20">
      <Reveal {...PAGE.revealIntro}>
        <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">Solutions by sector</h2>
        <p className="mt-3 max-w-2xl text-[var(--color-muted)]">
          The same integrated model—tailored to procurement realities, governance rhythms, and stakeholder complexity.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {items.map((c, i) => {
          const Icon = c.icon;
          return (
            <RevealGridItem
              key={c.title}
              index={i}
              whileHover={{ y: -3, transition: { duration: duration.micro } }}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/80 p-6 ring-1 ring-white/[0.04]"
            >
              <Icon className="h-6 w-6 text-[var(--color-accent)]" aria-hidden />
              <div className="mt-4 text-xl font-semibold tracking-tight text-[var(--color-foreground)]">{c.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{c.text}</p>
            </RevealGridItem>
          );
        })}
      </div>

      <Reveal className="mt-8" delay={PAGE.delay.sm} {...PAGE.revealAside}>
        <Link href="/solutions" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
          Read more about solutions
        </Link>
      </Reveal>
    </ScrollSection>
  );
}
