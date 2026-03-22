import Link from "next/link";
import { BattlefieldLogoMark } from "@/components/brand/battlefield-logo";
import { services } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-start gap-3">
              <BattlefieldLogoMark className="h-12 w-12 shrink-0" aria-hidden />
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)]">
                  Reclaim your position
                </p>
                <p className="mt-1 text-lg font-bold tracking-[0.12em] text-[var(--color-foreground)]">THE BATTLEFIELD</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-muted)]">
              Integrated marketing and ICT for enterprise and public-sector environments. One accountable partner from
              strategy through execution.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">Explore</div>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link className="text-[var(--color-foreground)] hover:text-[var(--color-accent)]" href="/solutions">
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link className="text-[var(--color-foreground)] hover:text-[var(--color-accent)]" href="/work">
                    Work
                  </Link>
                </li>
                <li>
                  <Link className="text-[var(--color-foreground)] hover:text-[var(--color-accent)]" href="/insights">
                    Insights
                  </Link>
                </li>
                <li>
                  <Link className="text-[var(--color-foreground)] hover:text-[var(--color-accent)]" href="/contact">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">Services</div>
              <ul className="mt-3 space-y-2 text-sm">
                {services.slice(0, 5).map((s) => (
                  <li key={s.slug}>
                    <Link
                      className="text-[var(--color-foreground)] hover:text-[var(--color-accent)]"
                      href={`/services/${s.slug}`}
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link className="font-medium text-[var(--color-accent)] hover:underline" href="/services">
                    All services
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--color-border)] pt-8 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} The Battlefield (Pty) Ltd. All rights reserved.</p>
          <p>
            Sandton, Gauteng, South Africa ·{" "}
            <Link className="underline hover:text-[var(--color-accent)]" href="/contact">
              Contact
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
