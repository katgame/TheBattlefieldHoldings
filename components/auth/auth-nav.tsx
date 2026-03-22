"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function AuthNav({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const [auth, setAuth] = useState<boolean | null>(null);

  const refresh = useCallback(() => {
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((d: { authenticated?: boolean }) => setAuth(Boolean(d.authenticated)))
      .catch(() => setAuth(false));
  }, []);

  useEffect(() => {
    refresh();
  }, [pathname, refresh]);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuth(false);
    window.location.href = "/";
  };

  if (auth === null) {
    return (
      <span
        className={`inline-block h-9 w-[5.5rem] rounded-full bg-[var(--color-muted-bg)] ${className}`.trim()}
        aria-hidden
      />
    );
  }

  if (auth) {
    return (
      <div className={`flex flex-wrap items-center justify-end gap-2 ${className}`.trim()}>
        <Link
          href="/tickets"
          className={`text-sm font-medium transition-colors hover:text-[var(--color-accent)] ${
            pathname.startsWith("/tickets") ? "text-[var(--color-accent)]" : "text-[var(--color-muted)]"
          }`}
        >
          Tickets
        </Link>
        <button type="button" onClick={logout} className="btn-ghost px-3 py-1.5 text-xs">
          Sign out
        </button>
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className={`btn-primary inline-flex justify-center px-4 py-2 text-sm ${className}`.trim()}
    >
      Sign in
    </Link>
  );
}
