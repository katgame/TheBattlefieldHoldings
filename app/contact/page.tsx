import type { Metadata } from "next";
import { ContentCard } from "@/components/content/content-card";
import { PageHero } from "@/components/layout/page-hero";
import { PageShell } from "@/components/layout/page-shell";
import { Reveal, ScrollSection } from "@/components/motion/reveal";
import { PAGE } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact The Battlefield (Pty) Ltd—Sandton, Gauteng, South Africa.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Get a quote"
        description="Forms will connect to your CRM / .NET API later. For now, use email or WhatsApp—details below are from the company briefing materials."
      />

      <ScrollSection className="mt-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" {...PAGE.revealIntro}>
            <ContentCard>
              <h2 className="text-2xl font-semibold text-[var(--color-foreground)]">Send a message</h2>
              <form className="mt-6 space-y-4" action="#" method="post">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="text-[var(--color-muted)]">Full name</span>
                    <input
                      className="mt-2 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-muted-bg)] px-3 py-2 text-sm text-[var(--color-foreground)] outline-none ring-1 ring-white/[0.03] placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)] focus:ring-[var(--color-accent)]/25"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="text-[var(--color-muted)]">Work email</span>
                    <input
                      className="mt-2 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-muted-bg)] px-3 py-2 text-sm text-[var(--color-foreground)] outline-none ring-1 ring-white/[0.03] placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)] focus:ring-[var(--color-accent)]/25"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@organisation.gov.za"
                    />
                  </label>
                </div>

                <label className="block text-sm">
                  <span className="text-[var(--color-muted)]">Organisation</span>
                  <input
                    className="mt-2 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-muted-bg)] px-3 py-2 text-sm text-[var(--color-foreground)] outline-none ring-1 ring-white/[0.03] placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)] focus:ring-[var(--color-accent)]/25"
                    name="organisation"
                    autoComplete="organization"
                    placeholder="Department / company / entity"
                  />
                </label>

                <label className="block text-sm">
                  <span className="text-[var(--color-muted)]">What do you need?</span>
                  <textarea
                    className="mt-2 min-h-[140px] w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-muted-bg)] px-3 py-2 text-sm text-[var(--color-foreground)] outline-none ring-1 ring-white/[0.03] placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)] focus:ring-[var(--color-accent)]/25"
                    name="message"
                    placeholder="Briefly describe objectives, timelines, and constraints."
                  />
                </label>

                <button
                  type="button"
                  className="btn-primary cursor-not-allowed opacity-50"
                  disabled
                  title="Wire-up pending: connect to .NET API / CRM"
                >
                  Submit (coming soon)
                </button>
                <p className="text-xs text-[var(--color-muted)]">
                  Submission is disabled until the API endpoint is configured.
                </p>
              </form>
            </ContentCard>
          </Reveal>

          <aside className="lg:col-span-5">
            <Reveal {...PAGE.revealAside} delay={PAGE.delay.sm}>
              <ContentCard>
                <h2 className="text-2xl font-semibold text-[var(--color-foreground)]">Details</h2>
                <dl className="mt-6 space-y-4 text-sm">
                  <div>
                    <dt className="text-[var(--color-muted)]">Head office</dt>
                    <dd className="mt-1 text-[var(--color-foreground)]">
                      Nelson Mandela Square, 2nd Floor, West Towers
                      <br />
                      Corner Maude and 5th Street, Sandton, 2196
                      <br />
                      Gauteng, South Africa
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-muted)]">Phone</dt>
                    <dd className="mt-1">
                      <a
                        className="font-medium text-[var(--color-foreground)] hover:text-[var(--color-accent)]"
                        href="tel:+27101416191"
                      >
                        +27 101416191
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-muted)]">Email</dt>
                    <dd className="mt-1">
                      <a
                        className="font-medium text-[var(--color-foreground)] hover:text-[var(--color-accent)]"
                        href="mailto:admin@thebattlefieldholdings.com"
                      >
                        admin@thebattlefieldholdings.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </ContentCard>
            </Reveal>

            <Reveal className="mt-6" {...PAGE.revealAside} delay={PAGE.delay.lg}>
              <ContentCard dashed id="book">
                <h2 className="text-xl font-semibold text-[var(--color-foreground)]">Book a call</h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  Calendar integration (for example Calendly or Microsoft Bookings) will be embedded here once the booking
                  link is finalised.
                </p>
                <a
                  className="mt-5 inline-flex text-sm font-semibold text-[var(--color-accent)] hover:underline"
                  href="mailto:admin@thebattlefieldholdings.com?subject=Schedule%20a%20call"
                >
                  Email to schedule
                </a>
              </ContentCard>
            </Reveal>
          </aside>
        </div>
      </ScrollSection>
    </PageShell>
  );
}
