import type { Ticket } from "./types";
import { formatTicketDate } from "./format";

export type SlaResolveHealth = "met" | "on_track" | "due_soon" | "overdue";

/** When the ticket should be resolved by (created + resolve SLA). */
export function getResolveDueMs(createdAtIso: string, resolveHours: number): number {
  return new Date(createdAtIso).getTime() + resolveHours * 60 * 60 * 1000;
}

export function formatSlaSummary(sla: { responseHours: number; resolveHours: number }): string {
  const r = sla.responseHours;
  const v = sla.resolveHours;
  const rf = r >= 24 ? `${r / 24}d` : `${r}h`;
  const vf = v >= 24 ? `${v / 24}d` : `${v}h`;
  return `Response ${rf} · Resolve ${vf}`;
}

export function formatResolveDueLabel(createdAtIso: string, resolveHours: number): string {
  return formatTicketDate(new Date(getResolveDueMs(createdAtIso, resolveHours)).toISOString());
}

/** Resolved tickets are "met". Open tickets past due are overdue; within 15% of window left = due soon. */
export function getSlaResolveHealth(ticket: Ticket): SlaResolveHealth {
  if (ticket.status === "Resolved") return "met";
  const due = getResolveDueMs(ticket.createdAt, ticket.sla.resolveHours);
  const now = Date.now();
  if (now > due) return "overdue";
  const windowMs = ticket.sla.resolveHours * 60 * 60 * 1000;
  const remaining = due - now;
  if (remaining < Math.max(windowMs * 0.15, 2 * 60 * 60 * 1000)) return "due_soon";
  return "on_track";
}

export function slaHealthBadgeClass(health: SlaResolveHealth): string {
  switch (health) {
    case "met":
      return "border border-emerald-500/35 bg-emerald-500/12 text-emerald-100";
    case "on_track":
      return "border border-lime-500/35 bg-lime-500/12 text-lime-100";
    case "due_soon":
      return "border border-amber-500/40 bg-amber-500/12 text-amber-100";
    case "overdue":
      return "border border-red-500/40 bg-red-500/12 text-red-200";
    default:
      return "border border-[var(--color-border)] bg-[var(--color-muted-bg)] text-[var(--color-muted)]";
  }
}

export function slaHealthLabel(health: SlaResolveHealth): string {
  switch (health) {
    case "met":
      return "SLA met";
    case "on_track":
      return "On track";
    case "due_soon":
      return "Due soon";
    case "overdue":
      return "Overdue";
    default:
      return "";
  }
}
