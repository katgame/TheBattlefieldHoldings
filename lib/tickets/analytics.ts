import type { Ticket } from "./types";
import { getSlaResolveHealth } from "./sla";

export type VolumeDay = {
  key: string;
  label: string;
  count: number;
};

export type Insight = {
  id: string;
  tone: "critical" | "warning" | "positive" | "neutral";
  title: string;
  detail: string;
};

export type TicketAnalytics = {
  total: number;
  byStatus: Record<"Open" | "In-Progress" | "Resolved", number>;
  byPriority: Record<"Low" | "Medium" | "High", number>;
  slaHealth: { met: number; on_track: number; due_soon: number; overdue: number };
  volume14d: VolumeDay[];
  topClients: { name: string; count: number }[];
  avgComments: number;
  overdueCount: number;
  openHigh: number;
  resolutionPct: number;
  insights: Insight[];
};

function dayKeyLocal(iso: string): string {
  const d = new Date(iso);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function computeTicketAnalytics(tickets: Ticket[], nowMs = Date.now()): TicketAnalytics {
  const byStatus = { Open: 0, "In-Progress": 0, Resolved: 0 };
  const byPriority = { Low: 0, Medium: 0, High: 0 };
  const slaHealth = { met: 0, on_track: 0, due_soon: 0, overdue: 0 };
  const clientMap = new Map<string, number>();

  for (const t of tickets) {
    byStatus[t.status]++;
    byPriority[t.priority]++;
    clientMap.set(t.clientName, (clientMap.get(t.clientName) ?? 0) + 1);
    slaHealth[getSlaResolveHealth(t)]++;
  }

  const topClients = [...clientMap.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const totalComments = tickets.reduce((s, t) => s + t.comments.length, 0);
  const avgComments = tickets.length ? totalComments / tickets.length : 0;

  const overdueCount = slaHealth.overdue;
  const openHigh = tickets.filter((t) => t.status !== "Resolved" && t.priority === "High").length;
  const resolutionPct = tickets.length ? Math.round((byStatus.Resolved / tickets.length) * 100) : 0;

  const volume14d: VolumeDay[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(nowMs);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const count = tickets.filter((t) => dayKeyLocal(t.createdAt) === key).length;
    volume14d.push({
      key,
      label: d.toLocaleDateString(undefined, { weekday: "short", day: "numeric" }),
      count,
    });
  }

  const insights: Insight[] = [];
  if (overdueCount > 0) {
    insights.push({
      id: "sla",
      tone: "critical",
      title: `${overdueCount} ticket${overdueCount === 1 ? "" : "s"} past resolve SLA`,
      detail: "Prioritise acknowledgement or renegotiate timelines with affected clients.",
    });
  }
  if (openHigh > 0) {
    insights.push({
      id: "high",
      tone: "warning",
      title: `${openHigh} open high-priority ticket${openHigh === 1 ? "" : "s"}`,
      detail: "Review ownership and next actions before end of business day.",
    });
  }
  if (slaHealth.due_soon > 0 && overdueCount === 0) {
    insights.push({
      id: "soon",
      tone: "warning",
      title: `${slaHealth.due_soon} ticket${slaHealth.due_soon === 1 ? "" : "s"} in SLA warning window`,
      detail: "Within 15% of the resolve window or under four hours remaining.",
    });
  }
  if (resolutionPct >= 60 && overdueCount === 0) {
    insights.push({
      id: "flow",
      tone: "positive",
      title: `${resolutionPct}% of tickets resolved`,
      detail: "Healthy closure rate across the current portfolio snapshot.",
    });
  }
  if (topClients[0] && tickets.length >= 3) {
    insights.push({
      id: "client",
      tone: "neutral",
      title: `Busiest account: ${topClients[0].name}`,
      detail: `${topClients[0].count} ticket${topClients[0].count === 1 ? "" : "s"} — consider a dedicated cadence or account owner.`,
    });
  }
  if (avgComments >= 2 && insights.length < 5) {
    insights.push({
      id: "collab",
      tone: "neutral",
      title: "Strong collaboration signal",
      detail: `Average ${avgComments.toFixed(1)} comments per ticket — threads are active.`,
    });
  }

  return {
    total: tickets.length,
    byStatus,
    byPriority,
    slaHealth,
    volume14d,
    topClients,
    avgComments,
    overdueCount,
    openHigh,
    resolutionPct,
    insights: insights.slice(0, 5),
  };
}
