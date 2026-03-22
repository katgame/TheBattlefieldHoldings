"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  ChevronDown,
  ChevronRight,
  Clock,
  MessageSquare,
  Plus,
  Search,
  Ticket as TicketIcon,
  Timer,
  User,
  UserCheck,
} from "lucide-react";
import { useTicketsMock } from "@/components/tickets/tickets-provider";
import { CreateTicketModal } from "@/components/tickets/create-ticket-modal";
import { formatTicketDate } from "@/lib/tickets/format";
import { priorityBadgeClass, statusBadgeClass } from "@/lib/tickets/badge-styles";
import {
  formatSlaSummary,
  formatResolveDueLabel,
  getSlaResolveHealth,
  slaHealthBadgeClass,
  slaHealthLabel,
} from "@/lib/tickets/sla";
import { CURRENT_USER_ID } from "@/lib/tickets/constants";
import { ticketContractorLabel } from "@/lib/tickets/contractor-stats";
import type { Ticket } from "@/lib/tickets/types";

type Filters = {
  status: string;
  priority: string;
  search: string;
  viewType: "all" | "my-tickets" | "unassigned";
};

function ToggleButton({
  active,
  onClick,
  icon: Icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? "border-[var(--color-accent)]/50 bg-[var(--color-accent-muted)] text-[var(--color-accent)]"
          : "border-transparent text-[var(--color-muted)] hover:border-[var(--color-border)] hover:bg-[var(--color-muted-bg)] hover:text-[var(--color-foreground)]"
      }`}
    >
      <Icon className="h-4 w-4 shrink-0" />
      {children}
    </button>
  );
}

const selectClass =
  "w-full cursor-pointer appearance-none rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] py-2.5 pl-4 pr-10 text-sm text-[var(--color-foreground)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/25";

export function TicketsListView() {
  const { tickets, ready, addTicket } = useTicketsMock();
  const [filters, setFilters] = useState<Filters>({
    status: "all",
    priority: "all",
    search: "",
    viewType: "all",
  });
  const [createOpen, setCreateOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = tickets;

    if (filters.viewType === "my-tickets") {
      list = list.filter((t) => t.userId === CURRENT_USER_ID);
    } else if (filters.viewType === "unassigned") {
      list = list.filter((t) => !t.contractorId);
    }

    if (filters.status !== "all") {
      list = list.filter((t) => t.status === filters.status);
    }
    if (filters.priority !== "all") {
      list = list.filter((t) => t.priority === filters.priority);
    }

    const q = filters.search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.clientName.toLowerCase().includes(q),
      );
    }

    return list;
  }, [tickets, filters]);

  const handleFilter = (key: keyof Filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[var(--color-muted)]">Filter, search, and open tickets — demo data stays in this browser.</p>
        <button type="button" onClick={() => setCreateOpen(true)} className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm">
          <Plus className="h-4 w-4" />
          New ticket
        </button>
      </div>

      <div className="mb-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
          <ToggleButton
            active={filters.viewType === "all"}
            onClick={() => setFilters((f) => ({ ...f, viewType: "all" }))}
            icon={TicketIcon}
          >
            All tickets
          </ToggleButton>
          <ToggleButton
            active={filters.viewType === "my-tickets"}
            onClick={() => setFilters((f) => ({ ...f, viewType: "my-tickets" }))}
            icon={User}
          >
            My tickets
          </ToggleButton>
          <ToggleButton
            active={filters.viewType === "unassigned"}
            onClick={() => setFilters((f) => ({ ...f, viewType: "unassigned" }))}
            icon={UserCheck}
          >
            Unassigned
          </ToggleButton>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
            <input
              type="search"
              placeholder="Search tickets…"
              value={filters.search}
              onChange={(e) => handleFilter("search", e.target.value)}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/25"
            />
          </div>
          <div className="relative">
            <select
              className={selectClass}
              value={filters.status}
              onChange={(e) => handleFilter("status", e.target.value)}
            >
              <option value="all">All status</option>
              <option value="Open">Open</option>
              <option value="In-Progress">In progress</option>
              <option value="Resolved">Resolved</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
          </div>
          <div className="relative">
            <select
              className={selectClass}
              value={filters.priority}
              onChange={(e) => handleFilter("priority", e.target.value)}
            >
              <option value="all">All priority</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        {!ready ? (
          <div className="flex items-center justify-center p-12">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-accent)] border-t-transparent" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-[var(--color-foreground)]">No tickets match your filters.</p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">Try adjusting search or create a new ticket.</p>
          </div>
        ) : (
          <ul className="divide-y divide-[var(--color-border)]">
            {filtered.map((ticket: Ticket) => {
              const slaHealth = getSlaResolveHealth(ticket);
              return (
              <li key={ticket.id}>
                <Link
                  href={`/tickets/${ticket.id}`}
                  className="block p-4 transition hover:bg-[var(--color-muted-bg)]/80"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <h2 className="truncate text-base font-semibold text-[var(--color-foreground)] lg:text-lg">
                          {ticket.title}
                        </h2>
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityBadgeClass(ticket.priority)}`}
                        >
                          {ticket.priority}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusBadgeClass(ticket.status)}`}
                        >
                          {ticket.status}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${slaHealthBadgeClass(slaHealth)}`}
                        >
                          {slaHealthLabel(slaHealth)}
                        </span>
                      </div>
                      <p className="mb-2 line-clamp-2 text-sm text-[var(--color-muted)]">{ticket.description}</p>
                      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--color-muted)]">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-foreground)]">
                          <Building2 className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" aria-hidden />
                          {ticket.clientName}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Timer className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden />
                          {formatSlaSummary(ticket.sla)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[var(--color-muted)]">
                          Resolve by{" "}
                          <span className="text-[var(--color-foreground)]">
                            {formatResolveDueLabel(ticket.createdAt, ticket.sla.resolveHours)}
                          </span>
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--color-muted)]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {formatTicketDate(ticket.createdAt)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MessageSquare className="h-3.5 w-3.5" />
                          {ticket.comments.length} comments
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          {ticket.username}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <UserCheck className="h-3.5 w-3.5" />
                          {ticketContractorLabel(ticket)}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-[var(--color-muted)]" aria-hidden />
                  </div>
                </Link>
              </li>
            );
            })}
          </ul>
        )}
      </div>

      {createOpen ? (
        <CreateTicketModal
          onClose={() => setCreateOpen(false)}
          onSubmit={(data) => {
            addTicket(data);
          }}
        />
      ) : null}
    </div>
  );
}
