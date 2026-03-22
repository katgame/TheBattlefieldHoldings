/** Human-readable duration between two ISO timestamps (e.g. response time). */
export function formatResponseDuration(createdAtIso: string, pickedUpAtIso: string | undefined): string {
  if (!pickedUpAtIso) return "—";
  const ms = new Date(pickedUpAtIso).getTime() - new Date(createdAtIso).getTime();
  if (ms < 0) return "—";
  return formatMs(ms);
}

export function formatMs(ms: number): string {
  const m = Math.floor(ms / 60000);
  const h = Math.floor(m / 60);
  const d = Math.floor(h / 24);
  if (d > 0) return `${d}d ${h % 24}h`;
  if (h > 0) return `${h}h ${m % 60}m`;
  if (m > 0) return `${m}m`;
  const s = Math.floor(ms / 1000);
  return s < 1 ? "<1m" : `${s}s`;
}
