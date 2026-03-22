import type { ReactNode } from "react";

const base =
  "rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 ring-1 ring-white/[0.04]";

/** Shared surface card — one elevation system site-wide. */
export function ContentCard({
  children,
  className = "",
  dashed = false,
  id,
}: {
  children: ReactNode;
  className?: string;
  dashed?: boolean;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`${base} p-8 ${dashed ? "border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)]/80" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
