import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/navigation";
import { HeroSection } from "@/components/home/hero-section";
import { ServicePillars } from "@/components/home/service-pillars";
import { DeliverSection } from "@/components/home/deliver-section";
import { SectorsSection } from "@/components/home/sectors-section";
import { Reveal, ScrollSection } from "@/components/motion/reveal";
import { FinalCtaCard } from "@/components/home/final-cta-card";
import { PAGE } from "@/lib/motion";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <ServicePillars services={services} />
      <DeliverSection />
      <SectorsSection />

      <ScrollSection className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/40">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-7" {...PAGE.revealIntro}>
              <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">Featured work</h2>
              <p className="mt-4 text-[var(--color-muted)]">
                Case studies will be published here as they are approved for public release. For now, this section is a
                structured placeholder—ready for CMS content later.
              </p>
              <div className="mt-8">
                <Link href="/work" className="btn-ghost inline-flex">
                  View work <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-5" {...PAGE.revealAside} delay={PAGE.delay.sm}>
              <div className="rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-background)]/80 p-8 ring-1 ring-white/[0.04]">
                <p className="text-sm font-semibold text-[var(--color-foreground)]">Work in progress</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  We’ll replace this block with case studies, metrics, and client stories once assets and approvals are
                  available.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </ScrollSection>

      <ScrollSection className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-20">
        <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between" {...PAGE.revealIntro}>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">Insights</h2>
            <p className="mt-3 text-[var(--color-muted)]">
              Thought leadership will live here—briefings, frameworks, and practical notes for leaders and practitioners.
            </p>
          </div>
          <Link href="/insights" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
            Go to insights
          </Link>
        </Reveal>

        <Reveal className="mt-10" {...PAGE.revealAside} delay={PAGE.delay.sm}>
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 p-8 ring-1 ring-white/[0.04]">
            <p className="text-sm text-[var(--color-muted)]">No articles published yet.</p>
          </div>
        </Reveal>
      </ScrollSection>

      <ScrollSection className="relative overflow-hidden border-t border-[var(--color-border)]">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--color-accent-muted)]/30 to-transparent"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-20">
          <FinalCtaCard />
        </div>
      </ScrollSection>
    </div>
  );
}
