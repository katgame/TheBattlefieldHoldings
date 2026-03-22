import type { ReactNode } from "react";

/** Consistent max-width + horizontal padding for all inner pages (ui-ux-pro-max: container rhythm). */
export function PageShell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 py-14 lg:px-8 lg:py-20 ${className}`.trim()}>{children}</div>;
}
