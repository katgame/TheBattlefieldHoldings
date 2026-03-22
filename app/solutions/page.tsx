import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { PageShell } from "@/components/layout/page-shell";
import { ScrollSection } from "@/components/motion/reveal";
import { SolutionsSectorGrid } from "@/components/solutions/solutions-sector-grid";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Sector-specific solutions for government, SOEs, corporates, and development organisations.",
};

export default function SolutionsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Solutions"
        eyebrowTone="muted"
        title="Built for how decisions are actually made"
        description="The same integrated model—applied with sector-specific language, procurement awareness, and stakeholder realism."
      />

      <ScrollSection>
        <SolutionsSectorGrid />
      </ScrollSection>
    </PageShell>
  );
}
