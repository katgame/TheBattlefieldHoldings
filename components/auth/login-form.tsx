"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { BattlefieldLogoMark } from "@/components/brand/battlefield-logo";

const inputClass =
  "w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/25";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from");
  const safeFrom = from && from.startsWith("/") ? from : "/tickets";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password.trim()) {
      setError("Enter email and password to continue (demo — any values work).");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", { method: "POST" });
      if (!res.ok) throw new Error("Login failed");
      router.push(safeFrom);
      router.refresh();
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-8 text-center">
        <div className="mb-6 flex justify-center">
          <BattlefieldLogoMark className="h-16 w-16" aria-hidden />
        </div>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)]">
          Reclaim your position
        </p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-[var(--color-foreground)]">Sign in</h1>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Access the support ticketing workspace (demo authentication — connects to this site only).
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-xl shadow-black/20 ring-1 ring-white/5"
      >
        {error ? (
          <p className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p>
        ) : null}

        <div className="space-y-4">
          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-[var(--color-foreground)]">
              Email
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-[var(--color-foreground)]">
              Password
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
              placeholder="••••••••"
            />
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary mt-6 w-full justify-center py-3 text-sm disabled:opacity-50">
          {loading ? "Signing in…" : "Sign in"}
        </button>

        <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
          <Link href="/" className="font-medium text-[var(--color-accent)] hover:underline">
            Back to site
          </Link>
        </p>
      </form>
    </div>
  );
}
