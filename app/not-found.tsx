import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { PageShell } from "@/components/layout/page-shell";
import { Reveal, ScrollSection } from "@/components/motion/reveal";

export default function NotFound() {
  return (
    <PageShell className="py-24">
      <PageHero
        eyebrow="404"
        eyebrowTone="muted"
        variant="default"
        title="Page not found"
        description="The page you are looking for does not exist or has moved."
      />

      <ScrollSection className="mt-12">
        <Reveal>
          <Link href="/" className="btn-primary px-5 py-2.5">
            Back to home
          </Link>
        </Reveal>
      </ScrollSection>
    </PageShell>
  );
}
