"use client";

import Link from "next/link";
import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Flame,
  MessageSquare,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useTicketsMock } from "@/components/tickets/tickets-provider";
import { computeTicketAnalytics, type Insight, type VolumeDay } from "@/lib/tickets/analytics";
import { priorityBadgeClass, statusBadgeClass } from "@/lib/tickets/badge-styles";
import { formatTicketDate } from "@/lib/tickets/format";
import { getSlaResolveHealth, slaHealthBadgeClass, slaHealthLabel } from "@/lib/tickets/sla";
import type { Ticket } from "@/lib/tickets/types";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

function VolumeTrend({ data }: { data: VolumeDay[] }) {
  const w = 640;
  const h = 160;
  const padX = 24;
  const padY = 20;
  const max = Math.max(1, ...data.map((d) => d.count));
  const innerW = w - padX * 2;
  const innerH = h - padY * 2;
  const step = data.length > 1 ? innerW / (data.length - 1) : 0;

  const pts = data.map((d, i) => {
    const x = padX + i * step;
    const y = padY + innerH - (d.count / max) * innerH;
    return { x, y, ...d };
  });

  const lineD = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const areaD =
    pts.length > 0
      ? `M ${pts[0]!.x} ${h - padY} L ${pts.map((p) => `${p.x} ${p.y}`).join(" L ")} L ${pts[pts.length - 1]!.x} ${h - padY} Z`
      : "";

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${w} ${h}`} className="h-44 w-full overflow-visible" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="volFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(147, 180, 58)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="rgb(147, 180, 58)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="volLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgb(101, 130, 70)" />
            <stop offset="100%" stopColor="rgb(147, 180, 58)" />
          </linearGradient>
        </defs>
        <path d={areaD} fill="url(#volFill)" />
        <polyline
          fill="none"
          stroke="url(#volLine)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={lineD}
        />
        {pts.map((p, i) => (
          <circle key={p.key} cx={p.x} cy={p.y} r="3.5" fill="rgb(8, 10, 8)" stroke="rgb(147, 180, 58)" strokeWidth="2" />
        ))}
      </svg>
      <div className="mt-2 flex justify-between text-[10px] font-mono uppercase tracking-wider text-[var(--color-muted)]">
        <span>{data[0]?.label ?? ""}</span>
        <span>14-day intake</span>
        <span>{data[data.length - 1]?.label ?? ""}</span>
      </div>
    </div>
  );
}

function StatusBars({
  byStatus,
}: {
  byStatus: { Open: number; "In-Progress": number; Resolved: number };
}) {
  const entries: [string, number][] = [
    ["Open", byStatus.Open],
    ["In-Progress", byStatus["In-Progress"]],
    ["Resolved", byStatus.Resolved],
  ];
  const max = Math.max(1, ...entries.map(([, n]) => n));
  return (
    <div className="space-y-3">
      {entries.map(([label, n]) => (
        <div key={label}>
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-[var(--color-muted)]">{label}</span>
            <span className="font-mono text-[var(--color-foreground)]">{n}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[var(--color-muted-bg)]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-lime-600/85 to-[#93b43a]/90"
              initial={{ width: 0 }}
              animate={{ width: `${(n / max) * 100}%` }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function PriorityHeat({
  byPriority,
}: {
  byPriority: { Low: number; Medium: number; High: number };
}) {
  const rows = [
    { k: "High" as const, n: byPriority.High, color: "from-red-500/70 to-orange-500/60" },
    { k: "Medium" as const, n: byPriority.Medium, color: "from-amber-400/70 to-yellow-500/50" },
    { k: "Low" as const, n: byPriority.Low, color: "from-emerald-500/60 to-teal-500/50" },
  ];
  const max = Math.max(1, ...rows.map((r) => r.n));
  const barMaxPx = 112;
  return (
    <div className="flex h-40 items-end gap-3">
      {rows.map((r) => {
        const hPx = Math.max(8, Math.round((r.n / max) * barMaxPx));
        return (
          <div key={r.k} className="flex flex-1 flex-col items-center gap-2">
            <motion.div
              className={`w-full max-w-[4rem] rounded-t-lg bg-gradient-to-t ${r.color}`}
              initial={{ height: 8 }}
              animate={{ height: hPx }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted)]">{r.k}</span>
            <span className="font-mono text-sm font-semibold text-[var(--color-foreground)]">{r.n}</span>
          </div>
        );
      })}
    </div>
  );
}

function insightToneClass(tone: Insight["tone"]): string {
  switch (tone) {
    case "critical":
      return "border-red-500/35 bg-red-500/5";
    case "warning":
      return "border-amber-500/35 bg-amber-500/5";
    case "positive":
      return "border-emerald-500/35 bg-emerald-500/5";
    default:
      return "border-[var(--color-border)] bg-[var(--color-surface)]/60";
  }
}

export function TicketsDashboard() {
  const { tickets, ready } = useTicketsMock();
  const a = useMemo(() => computeTicketAnalytics(tickets), [tickets]);

  const recent = useMemo(() => [...tickets].sort((x, y) => new Date(y.createdAt).getTime() - new Date(x.createdAt).getTime()).slice(0, 5), [tickets]);

  if (!ready) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[var(--color-accent)] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <div className="space-y-8">
        {/* KPI strip */}
        <motion.div variants={container} initial="hidden" animate="show" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            icon={Activity}
            label="Active pipeline"
            value={a.byStatus.Open + a.byStatus["In-Progress"]}
            sub="Open + in progress"
            accent="shadow-[0_0_40px_-12px_rgba(147,180,58,0.4)]"
          />
          <KpiCard
            icon={CheckCircle2}
            label="Resolved rate"
            value={`${a.resolutionPct}%`}
            sub="Of all tickets"
            accent="shadow-[0_0_40px_-12px_rgba(52,211,153,0.35)]"
          />
          <KpiCard
            icon={AlertTriangle}
            label="SLA overdue"
            value={a.overdueCount}
            sub="Past resolve window"
            accent={
              a.overdueCount > 0
                ? "shadow-[0_0_40px_-12px_rgba(248,113,113,0.45)]"
                : "shadow-[0_0_40px_-12px_rgba(147,180,58,0.15)]"
            }
          />
          <KpiCard
            icon={MessageSquare}
            label="Avg. comments"
            value={a.avgComments.toFixed(1)}
            sub="Collaboration depth"
            accent="shadow-[0_0_40px_-12px_rgba(167,139,250,0.35)]"
          />
        </motion.div>

        {/* Bento */}
        <div className="grid gap-6 lg:grid-cols-12">
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 p-6 shadow-xl shadow-black/30 lg:col-span-8"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#93b43a]/10 blur-3xl" />
            <div className="relative mb-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-semibold text-[var(--color-foreground)]">
                  <TrendingUp className="h-5 w-5 text-[var(--color-accent)]" aria-hidden />
                  Intake velocity
                </h2>
                <p className="mt-1 text-sm text-[var(--color-muted)]">Tickets created per day — last 14 days</p>
              </div>
              <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-background)]/80 px-3 py-1 font-mono text-xs text-[var(--color-accent)]">
                Σ {a.total} tickets
              </span>
            </div>
            <VolumeTrend data={a.volume14d} />
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 p-6 shadow-xl shadow-black/25 lg:col-span-4"
          >
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[var(--color-foreground)]">
              <Target className="h-5 w-5 text-[var(--color-accent)]" aria-hidden />
              Status mix
            </h2>
            <StatusBars byStatus={a.byStatus} />
            <div className="mt-6 border-t border-[var(--color-border)] pt-6">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">Priority load</h3>
              <PriorityHeat byPriority={a.byPriority} />
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="rounded-2xl border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-surface)] to-[var(--color-background)] p-6 lg:col-span-5"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[var(--color-foreground)]">
                <Sparkles className="h-5 w-5 text-violet-300" aria-hidden />
                Signals
              </h2>
              <Zap className="h-4 w-4 text-amber-400/80" aria-hidden />
            </div>
            <ul className="space-y-3">
              {a.insights.length === 0 ? (
                <li className="rounded-xl border border-dashed border-[var(--color-border)] p-4 text-sm text-[var(--color-muted)]">
                  No critical signals — add more tickets to populate insights.
                </li>
              ) : (
                a.insights.map((ins) => (
                  <li
                    key={ins.id}
                    className={`rounded-xl border p-4 ${insightToneClass(ins.tone)}`}
                  >
                    <p className="font-semibold text-[var(--color-foreground)]">{ins.title}</p>
                    <p className="mt-1 text-sm text-[var(--color-muted)]">{ins.detail}</p>
                  </li>
                ))
              )}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 p-6 lg:col-span-4"
          >
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[var(--color-foreground)]">
              <Building2 className="h-5 w-5 text-[var(--color-accent)]" aria-hidden />
              Top clients
            </h2>
            <ol className="space-y-3">
              {a.topClients.length === 0 ? (
                <li className="text-sm text-[var(--color-muted)]">No clients yet.</li>
              ) : (
                a.topClients.map((c, i) => (
                  <li
                    key={c.name}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)]/50 px-3 py-2"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-accent-muted)] font-mono text-xs font-bold text-[var(--color-accent)]">
                        {i + 1}
                      </span>
                      <span className="truncate font-medium text-[var(--color-foreground)]">{c.name}</span>
                    </span>
                    <span className="font-mono text-sm text-[var(--color-muted)]">{c.count}</span>
                  </li>
                ))
              )}
            </ol>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-6 lg:col-span-3"
          >
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[var(--color-foreground)]">
              <Timer className="h-5 w-5 text-[var(--color-accent)]" aria-hidden />
              SLA posture
            </h2>
            <div className="space-y-3 font-mono text-sm">
              <SlaRow label="Met (resolved)" value={a.slaHealth.met} />
              <SlaRow label="On track" value={a.slaHealth.on_track} />
              <SlaRow label="Due soon" value={a.slaHealth.due_soon} tone="warning" />
              <SlaRow label="Overdue" value={a.slaHealth.overdue} tone="critical" />
            </div>
          </motion.section>

          {/* Recent */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 p-0 lg:col-span-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] px-6 py-4">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[var(--color-foreground)]">
                <Flame className="h-5 w-5 text-orange-400" aria-hidden />
                Latest activity
              </h2>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/tickets/contractors"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-muted)] transition hover:text-[var(--color-accent)]"
                >
                  Contractors
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/tickets/queue"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-accent)] hover:underline"
                >
                  Open full queue
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <ul className="divide-y divide-[var(--color-border)]">
              {recent.map((t: Ticket) => {
                const health = getSlaResolveHealth(t);
                return (
                  <li key={t.id}>
                    <Link
                      href={`/tickets/${t.id}`}
                      className="flex flex-col gap-3 p-4 transition hover:bg-[var(--color-muted-bg)]/50 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-[var(--color-foreground)]">{t.title}</p>
                        <p className="mt-0.5 truncate text-xs text-[var(--color-muted)]">{t.clientName}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${priorityBadgeClass(t.priority)}`}>
                          {t.priority}
                        </span>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusBadgeClass(t.status)}`}>
                          {t.status}
                        </span>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${slaHealthBadgeClass(health)}`}>
                          {slaHealthLabel(health)}
                        </span>
                        <span className="font-mono text-xs text-[var(--color-muted)]">{formatTicketDate(t.createdAt)}</span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
  sub: string;
  accent: string;
}) {
  return (
    <motion.div
      variants={item}
      className={`relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-5 ${accent}`}
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#93b43a]/12 blur-2xl" />
      <Icon className="h-5 w-5 text-[var(--color-accent)]" aria-hidden />
      <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">{label}</p>
      <p className="mt-1 font-mono text-3xl font-bold tracking-tight text-[var(--color-foreground)]">{value}</p>
      <p className="mt-2 text-xs text-[var(--color-muted)]">{sub}</p>
    </motion.div>
  );
}

function SlaRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone?: "warning" | "critical";
}) {
  const color =
    tone === "critical" ? "text-red-300" : tone === "warning" ? "text-amber-200" : "text-[var(--color-foreground)]";
  return (
    <div className="flex items-center justify-between border-b border-[var(--color-border)]/60 pb-2 last:border-0 last:pb-0">
      <span className="text-[var(--color-muted)]">{label}</span>
      <span className={color}>{value}</span>
    </div>
  );
}
