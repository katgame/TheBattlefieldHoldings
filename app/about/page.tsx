import type { Metadata } from "next";
import Link from "next/link";
import { AboutPillars } from "@/components/about/about-pillars";
import { ContentCard } from "@/components/content/content-card";
import { PageHero } from "@/components/layout/page-hero";
import { PageShell } from "@/components/layout/page-shell";
import { Reveal, ScrollSection } from "@/components/motion/reveal";
import { PAGE } from "@/lib/motion";

export const metadata: Metadata = {
  title: "About",
  description:
    "The Battlefield (Pty) Ltd—an integrated marketing and ICT company, and a division of The Battlefield Holdings.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        eyebrowTone="muted"
        title="One operating company. A group-ready future."
        description={
          <>
            <strong className="font-semibold text-[var(--color-foreground)]">The Battlefield Holdings</strong> is the parent
            company. <strong className="font-semibold text-[var(--color-foreground)]">The Battlefield (Pty) Ltd</strong> is
            the operating company delivering integrated services today—structured so the ecosystem can evolve into dedicated
            subsidiaries when the time is right.
          </>
        }
      />

      <ScrollSection>
        <AboutPillars />
      </ScrollSection>

      <ScrollSection className="mt-14">
        <Reveal {...PAGE.reveal} delay={PAGE.delay.sm}>
          <ContentCard>
            <h2 className="text-2xl font-semibold text-[var(--color-foreground)]">Leadership</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              Leadership bios and photography will be added when CI and approved profiles are available. For now, this
              section is reserved for structured content.
            </p>
          </ContentCard>
        </Reveal>
      </ScrollSection>

      <ScrollSection className="mt-10">
        <Reveal {...PAGE.revealIntro} delay={PAGE.delay.md}>
          <Link href="/contact" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
            Contact the team
          </Link>
        </Reveal>
      </ScrollSection>
    </PageShell>
  );
}
