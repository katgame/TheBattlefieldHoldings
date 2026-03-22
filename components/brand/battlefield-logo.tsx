import type { SVGProps } from "react";

const ring = "var(--color-brand-ring, #415A42)";
const lime = "var(--color-brand-lime, #93B43A)";

/** Circular B mark — matches full-colour Battlefield lockup proportions */
export function BattlefieldLogoMark({
  className,
  "aria-hidden": ariaHidden = true,
  ...props
}: SVGProps<SVGSVGElement> & { "aria-hidden"?: boolean }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={ariaHidden}
      {...props}
    >
      <circle cx="24" cy="24" r="20" stroke={ring} strokeWidth="4" />
      <text
        x="24"
        y="31"
        textAnchor="middle"
        fill={lime}
        style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif", fontSize: "26px", fontWeight: 800 }}
      >
        B
      </text>
    </svg>
  );
}

/** Compact header lockup: mark + wordmark lines */
export function BattlefieldLogoHeader({ className = "" }: { className?: string }) {
  return (
    <span className={`flex min-w-0 items-center gap-2.5 sm:gap-3 ${className}`}>
      <BattlefieldLogoMark className="h-8 w-8 shrink-0 sm:h-10 sm:w-10" aria-hidden />
      <span className="min-w-0 flex-1 leading-tight">
        <span className="hidden flex-col sm:flex">
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)]">
            Reclaim your position
          </span>
          <span className="mt-0.5 text-sm font-bold tracking-[0.14em] text-[var(--color-foreground)]">
            THE BATTLEFIELD
          </span>
          <span className="mt-0.5 text-[10px] font-medium text-[var(--color-muted)]">
            A division of The Battlefield Holdings
          </span>
        </span>
        <span className="block sm:hidden">
          <span className="text-[13px] font-bold tracking-[0.12em] text-[var(--color-foreground)]">THE BATTLEFIELD</span>
        </span>
      </span>
    </span>
  );
}
