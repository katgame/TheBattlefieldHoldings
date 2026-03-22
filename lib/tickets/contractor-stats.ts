import type { Contractor } from "./contractors";
import { CONTRACTORS, getContractor } from "./contractors";
import type { Ticket } from "./types";

export type ContractorOverviewRow = {
  contractor: Contractor;
  total: number;
  active: number;
  resolved: number;
  avgResponseMs: number | null;
  progressUpdatesTotal: number;
  tickets: Ticket[];
};

function avg(nums: number[]): number | null {
  if (!nums.length) return null;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

export function buildContractorOverview(tickets: Ticket[]): ContractorOverviewRow[] {
  return CONTRACTORS.map((contractor) => {
    const list = tickets.filter((t) => t.contractorId === contractor.id);
    const active = list.filter((t) => t.status === "Open" || t.status === "In-Progress").length;
    const resolved = list.filter((t) => t.status === "Resolved").length;
    const responseSpans = list
      .filter((t) => t.pickedUpAt)
      .map((t) => new Date(t.pickedUpAt!).getTime() - new Date(t.createdAt).getTime())
      .filter((ms) => ms >= 0);
    const avgResponseMs = avg(responseSpans);
    const progressUpdatesTotal = list.reduce((s, t) => s + t.progressUpdates.length, 0);

    return {
      contractor,
      total: list.length,
      active,
      resolved,
      avgResponseMs,
      progressUpdatesTotal,
      tickets: list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    };
  })
    .filter((row) => row.total > 0)
    .sort((a, b) => b.active - a.active || b.total - a.total);
}

/** Tickets with a contractor but useful for “unassigned” pool */
export function unassignedTickets(tickets: Ticket[]): Ticket[] {
  return tickets.filter((t) => !t.contractorId);
}

export function ticketContractorLabel(ticket: Ticket): string {
  const c = getContractor(ticket.contractorId);
  if (!c) return "Unassigned";
  return `${c.name} (${c.company})`;
}
