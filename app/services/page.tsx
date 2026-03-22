import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { PageShell } from "@/components/layout/page-shell";
import { Reveal, ScrollSection } from "@/components/motion/reveal";
import { ServicesLinkGrid } from "@/components/services/services-link-grid";
import { services } from "@/lib/navigation";
import { PAGE } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Integrated marketing, digital, ICT, events, advisory, and trade support—delivered as one accountable model.",
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        eyebrowTone="muted"
        title="Integrated delivery lanes"
        description="Each service area has its own depth—while staying connected to the same delivery standards, governance posture, and programme discipline."
      />

      <ScrollSection>
        <ServicesLinkGrid services={services} />
      </ScrollSection>

      <ScrollSection className="mt-14">
        <Reveal {...PAGE.reveal} delay={PAGE.delay.sm}>
          <p className="text-sm text-[var(--color-muted)]">
            Need a cross-cutting programme?{" "}
            <Link className="font-semibold text-[var(--color-accent)] hover:underline" href="/contact">
              Start a conversation
            </Link>
          </p>
        </Reveal>
      </ScrollSection>
    </PageShell>
  );
}
