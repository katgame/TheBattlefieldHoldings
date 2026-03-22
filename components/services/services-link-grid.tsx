"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceNav } from "@/lib/navigation";
import { RevealGridItem } from "@/components/motion/reveal";
import { duration, easeOut } from "@/lib/motion";

export function ServicesLinkGrid({ services }: { services: ServiceNav[] }) {
  return (
    <div className="mt-12 grid gap-4 md:grid-cols-2">
      {services.map((s, i) => (
        <RevealGridItem
          key={s.slug}
          index={i}
          whileHover={{ y: -4, transition: { duration: duration.micro, ease: easeOut } }}
          whileTap={{ scale: 0.995 }}
        >
          <Link
            href={`/services/${s.slug}`}
            className="group block h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-7 ring-1 ring-white/[0.04] transition-colors hover:border-[var(--color-accent)]/40"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-2xl font-semibold text-[var(--color-foreground)]">{s.title}</h2>
              <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-[var(--color-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--color-accent)]" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">{s.short}</p>
            <p className="mt-6 text-sm font-semibold text-[var(--color-accent)] group-hover:underline">Read more</p>
          </Link>
        </RevealGridItem>
      ))}
    </div>
  );
}
