import type { ProgressUpdate, Ticket } from "./types";

/** Backfill fields for tickets saved before contractor / progress updates existed. */
export function normalizeTicket(raw: Partial<Ticket> & Pick<Ticket, "id">): Ticket {
  const comments = Array.isArray(raw.comments) ? raw.comments : [];
  const progressUpdates = Array.isArray(raw.progressUpdates)
    ? (raw.progressUpdates as ProgressUpdate[])
    : [];
  const responseHours =
    typeof raw.sla?.responseHours === "number" && raw.sla.responseHours > 0 ? raw.sla.responseHours : 8;
  const resolveHours =
    typeof raw.sla?.resolveHours === "number" && raw.sla.resolveHours > 0 ? raw.sla.resolveHours : 48;

  return {
    id: raw.id,
    title: raw.title ?? "",
    description: raw.description ?? "",
    priority: raw.priority ?? "Low",
    status: raw.status ?? "Open",
    createdAt: raw.createdAt ?? new Date().toISOString(),
    userId: raw.userId ?? "",
    username: raw.username ?? "",
    comments,
    clientName: (raw.clientName && String(raw.clientName).trim()) || "Client",
    sla: { responseHours, resolveHours },
    contractorId: raw.contractorId ? String(raw.contractorId) : undefined,
    pickedUpAt: raw.pickedUpAt ? String(raw.pickedUpAt) : undefined,
    progressUpdates,
  };
}

export function normalizeTickets(list: unknown[]): Ticket[] {
  if (!Array.isArray(list)) return [];
  return list
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const raw = item as Record<string, unknown>;
      const id = raw.id != null ? String(raw.id) : "";
      if (!id) return null;
      return normalizeTicket({ ...raw, id } as Partial<Ticket> & Pick<Ticket, "id">);
    })
    .filter((t): t is Ticket => t !== null);
}
