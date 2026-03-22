import type { TicketPriority, TicketStatus } from "./types";

export function priorityBadgeClass(p: TicketPriority) {
  switch (p) {
    case "High":
      return "border border-red-500/35 bg-red-500/15 text-red-200";
    case "Medium":
      return "border border-amber-500/30 bg-amber-500/12 text-amber-100";
    case "Low":
      return "border border-emerald-500/30 bg-emerald-500/12 text-emerald-100";
    default:
      return "border border-[var(--color-border)] bg-[var(--color-muted-bg)] text-[var(--color-muted)]";
  }
}

export function statusBadgeClass(s: TicketStatus) {
  switch (s) {
    case "Open":
      return "border border-lime-500/35 bg-lime-500/12 text-lime-100";
    case "In-Progress":
      return "border border-violet-500/35 bg-violet-500/12 text-violet-100";
    case "Resolved":
      return "border border-emerald-500/35 bg-emerald-500/12 text-emerald-100";
    default:
      return "border border-[var(--color-border)] bg-[var(--color-muted-bg)] text-[var(--color-muted)]";
  }
}
