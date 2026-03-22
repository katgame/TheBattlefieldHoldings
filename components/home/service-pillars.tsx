"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceNav } from "@/lib/navigation";
import { Reveal, RevealGridItem, ScrollSection } from "@/components/motion/reveal";
import { PAGE, duration, easeOut } from "@/lib/motion";

export function ServicePillars({ services }: { services: ServiceNav[] }) {
  return (
    <ScrollSection className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-20">
      <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between" {...PAGE.revealIntro}>
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">Service pillars</h2>
          <p className="mt-3 text-[var(--color-muted)]">
            Six integrated lanes—designed to work together or stand alone, depending on what the programme demands.
          </p>
        </div>
        <Link href="/services" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
          View the full services model
        </Link>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map((s, i) => (
          <RevealGridItem
            key={s.slug}
            index={i}
            whileHover={{ y: -5, transition: { duration: duration.micro, ease: easeOut } }}
            whileTap={{ scale: 0.99 }}
          >
            <Link
              href={`/services/${s.slug}`}
              className="group block h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 p-6 ring-1 ring-white/[0.04] transition-colors hover:border-[var(--color-accent)]/35 hover:ring-[var(--color-accent)]/20"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold tracking-tight text-[var(--color-foreground)]">{s.title}</h3>
                <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[var(--color-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--color-accent)]" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{s.short}</p>
            </Link>
          </RevealGridItem>
        ))}
      </div>
    </ScrollSection>
  );
}
