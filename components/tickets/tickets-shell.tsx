"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Gauge, List, Users } from "lucide-react";
import { motion } from "framer-motion";

export function TicketsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isQueue = pathname === "/tickets/queue";
  const isContractors = pathname === "/tickets/contractors";
  const isHub = pathname === "/tickets" || isQueue || isContractors;
  const isDetail = pathname.startsWith("/tickets/") && !isQueue && !isContractors;

  return (
    <div className="relative min-h-[min(100vh,1200px)] overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-background)]">
      {/* Ambient layers — command-center depth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `
            linear-gradient(105deg, transparent 0%, rgba(147, 180, 58, 0.05) 40%, transparent 55%),
            radial-gradient(ellipse 80% 50% at 100% -10%, rgba(65, 90, 66, 0.2), transparent 50%),
            radial-gradient(ellipse 60% 40% at 0% 100%, rgba(147, 180, 58, 0.06), transparent 45%)
          `,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `linear-gradient(rgba(147, 180, 58, 0.22) 1px, transparent 1px),
            linear-gradient(90deg, rgba(147, 180, 58, 0.22) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 85%)",
        }}
        aria-hidden
      />

      <div className="relative z-10">
        {isDetail ? (
          <div className="border-b border-[var(--color-border)] bg-[var(--color-surface)]/40 backdrop-blur-sm">
            <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 lg:px-8">
              <Link
                href="/tickets"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-muted)] transition hover:text-[var(--color-accent)]"
              >
                <ArrowLeft className="h-4 w-4" />
                Command center
              </Link>
              <span className="text-[var(--color-border)]">/</span>
              <Link href="/tickets/queue" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)]">
                Queue
              </Link>
              <span className="text-[var(--color-border)]">/</span>
              <Link
                href="/tickets/contractors"
                className="text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)]"
              >
                Contractors
              </Link>
            </div>
          </div>
        ) : (
          <div className="border-b border-[var(--color-border)] bg-[var(--color-surface)]/30 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-4 pt-8 lg:px-8 lg:pt-10">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
              >
                <div>
                  <p className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.35em] text-[var(--color-accent)]">
                    The Battlefield · Support hub
                  </p>
                  <h1 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)] lg:text-4xl">
                    {isQueue ? "Ticket queue" : isContractors ? "Contractors" : "Command center"}
                  </h1>
                  <p className="mt-2 max-w-xl text-sm text-[var(--color-muted)]">
                    {isContractors
                      ? "Partner roster, ticket ownership, response times, and field updates — demo data in this browser only."
                      : "Live portfolio snapshot, SLA signals, and throughput — demo data in this browser only."}
                  </p>
                </div>
                <nav className="flex flex-wrap gap-2" aria-label="Support hub sections">
                  <TabLink href="/tickets" active={pathname === "/tickets"} icon={Gauge}>
                    Overview
                  </TabLink>
                  <TabLink href="/tickets/queue" active={isQueue} icon={List}>
                    Queue
                  </TabLink>
                  <TabLink href="/tickets/contractors" active={isContractors} icon={Users}>
                    Contractors
                  </TabLink>
                </nav>
              </motion.div>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-[var(--color-accent)]/40 to-transparent" />
            </div>
          </div>
        )}

        <div className={isHub ? "pb-16 pt-6 lg:pb-20 lg:pt-8" : ""}>{children}</div>
      </div>
    </div>
  );
}

function TabLink({
  href,
  active,
  icon: Icon,
  children,
}: {
  href: string;
  active: boolean;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
        active
          ? "border-[var(--color-accent)]/60 bg-[var(--color-accent-muted)] text-[var(--color-accent)] shadow-[0_0_24px_-8px_rgba(147,180,58,0.45)]"
          : "border-[var(--color-border)] bg-[var(--color-background)]/50 text-[var(--color-muted)] hover:border-[var(--color-accent)]/35 hover:text-[var(--color-foreground)]"
      }`}
    >
      <Icon className="h-4 w-4 opacity-90" aria-hidden />
      {children}
    </Link>
  );
}
