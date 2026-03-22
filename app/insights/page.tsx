import type { Metadata } from "next";
import { ContentCard } from "@/components/content/content-card";
import { PageHero } from "@/components/layout/page-hero";
import { PageShell } from "@/components/layout/page-shell";
import { Reveal, ScrollSection } from "@/components/motion/reveal";
import { PAGE } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Insights",
  description: "Articles, briefings, and frameworks from The Battlefield.",
};

export default function InsightsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Insights"
        eyebrowTone="muted"
        title="Thought leadership"
        description="This section is ready for CMS-driven publishing—categories, authors, and long-form content will plug in cleanly when you’re ready."
      />

      <ScrollSection>
        <Reveal {...PAGE.reveal} delay={PAGE.delay.sm}>
          <ContentCard className="p-10">
            <p className="text-sm text-[var(--color-muted)]">No articles published yet.</p>
          </ContentCard>
        </Reveal>
      </ScrollSection>
    </PageShell>
  );
}
