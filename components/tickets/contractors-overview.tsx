"use client";

import Link from "next/link";
import { ArrowUpRight, Building2, Clock, ListChecks, UserCircle2 } from "lucide-react";
import { useTicketsMock } from "@/components/tickets/tickets-provider";
import { buildContractorOverview, unassignedTickets } from "@/lib/tickets/contractor-stats";
import { formatMs } from "@/lib/tickets/format-duration";
import { priorityBadgeClass, statusBadgeClass } from "@/lib/tickets/badge-styles";
import { formatTicketDate } from "@/lib/tickets/format";

export function ContractorsOverview() {
  const { tickets, ready } = useTicketsMock();
  const rows = buildContractorOverview(tickets);
  const pool = unassignedTickets(tickets);

  if (!ready) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-accent)] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <p className="text-sm text-[var(--color-muted)]">
        Partner workload, average time-to-pick-up after ticket creation, and progress-update volume — demo data in this browser only.
      </p>

      {pool.length > 0 ? (
        <section className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-6">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold text-[var(--color-foreground)]">
            <ListChecks className="h-5 w-5 text-amber-400" aria-hidden />
            Unassigned queue
          </h2>
          <p className="mb-4 text-sm text-[var(--color-muted)]">
            {pool.length} ticket{pool.length === 1 ? "" : "s"} waiting for a contractor — any partner can claim them from the ticket detail view.
          </p>
          <ul className="divide-y divide-[var(--color-border)]/80 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/80">
            {pool.map((t) => (
              <li key={t.id}>
                <Link
                  href={`/tickets/${t.id}`}
                  className="flex flex-wrap items-center justify-between gap-3 p-4 transition hover:bg-[var(--color-muted-bg)]/60"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-[var(--color-foreground)]">{t.title}</p>
                    <p className="mt-0.5 text-xs text-[var(--color-muted)]">{t.clientName}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${priorityBadgeClass(t.priority)}`}>
                      {t.priority}
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusBadgeClass(t.status)}`}>
                      {t.status}
                    </span>
                    <span className="font-mono text-xs text-[var(--color-muted)]">{formatTicketDate(t.createdAt)}</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--color-accent)]" aria-hidden />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        {rows.map((row) => (
          <section
            key={row.contractor.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 shadow-lg shadow-black/20"
          >
            <div className="border-b border-[var(--color-border)] bg-[var(--color-background)]/40 p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-muted)] text-[var(--color-accent)]">
                  <UserCircle2 className="h-6 w-6" aria-hidden />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[var(--color-foreground)]">{row.contractor.name}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm text-[var(--color-muted)]">
                    <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    {row.contractor.company}
                  </p>
                </div>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)]/50 px-3 py-2">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">Tickets</dt>
                  <dd className="font-mono text-lg font-semibold text-[var(--color-foreground)]">{row.total}</dd>
                </div>
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)]/50 px-3 py-2">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">Active</dt>
                  <dd className="font-mono text-lg font-semibold text-[var(--color-accent)]">{row.active}</dd>
                </div>
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)]/50 px-3 py-2">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">Resolved</dt>
                  <dd className="font-mono text-lg font-semibold text-emerald-200/90">{row.resolved}</dd>
                </div>
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)]/50 px-3 py-2">
                  <dt className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                    <Clock className="h-3 w-3" aria-hidden />
                    Avg. response
                  </dt>
                  <dd className="font-mono text-lg font-semibold text-[var(--color-foreground)]">
                    {row.avgResponseMs != null ? formatMs(row.avgResponseMs) : "—"}
                  </dd>
                </div>
              </dl>
              <p className="mt-3 text-xs text-[var(--color-muted)]">
                <span className="font-medium text-[var(--color-foreground)]">{row.progressUpdatesTotal}</span> progress update
                {row.progressUpdatesTotal === 1 ? "" : "s"} logged across assigned tickets.
              </p>
            </div>
            <div className="flex-1 p-4">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">Tickets</h3>
              <ul className="space-y-2">
                {row.tickets.map((t) => (
                  <li key={t.id}>
                    <Link
                      href={`/tickets/${t.id}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--color-border)]/80 bg-[var(--color-background)]/40 px-3 py-2.5 text-sm transition hover:border-[var(--color-accent)]/40 hover:bg-[var(--color-muted-bg)]/40"
                    >
                      <span className="min-w-0 truncate font-medium text-[var(--color-foreground)]">{t.title}</span>
                      <span className="flex shrink-0 items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${statusBadgeClass(t.status)}`}>
                          {t.status}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      {rows.length === 0 && pool.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[var(--color-border)] p-8 text-center text-sm text-[var(--color-muted)]">
          No contractor assignments yet. Open the queue and pick up a ticket as a partner.
        </p>
      ) : null}
    </div>
  );
}
