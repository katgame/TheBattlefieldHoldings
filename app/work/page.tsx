import type { Metadata } from "next";
import Link from "next/link";
import { ContentCard } from "@/components/content/content-card";
import { PageHero } from "@/components/layout/page-hero";
import { PageShell } from "@/components/layout/page-shell";
import { Reveal, ScrollSection } from "@/components/motion/reveal";
import { WorkCaseGrid } from "@/components/work/work-case-grid";
import { PAGE } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected case studies and programme highlights from The Battlefield.",
};

export default function WorkPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Work"
        eyebrowTone="muted"
        title="Case studies"
        description="This section is intentionally a placeholder until client-approved case studies, metrics, and visuals are available."
      />

      <ScrollSection>
        <WorkCaseGrid />
      </ScrollSection>

      <ScrollSection className="mt-12">
        <Reveal {...PAGE.revealIntro} delay={PAGE.delay.sm}>
          <ContentCard>
            <p className="text-sm font-semibold text-[var(--color-foreground)]">Want to validate fit with your mandate?</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              We can walk through relevant experience references in a confidential briefing—especially for public-sector and
              regulated environments.
            </p>
            <div className="mt-6">
              <Link href="/contact" className="btn-primary inline-flex px-6 py-3">
                Request a briefing
              </Link>
            </div>
          </ContentCard>
        </Reveal>
      </ScrollSection>
    </PageShell>
  );
}
