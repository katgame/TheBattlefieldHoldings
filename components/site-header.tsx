"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AuthNav } from "@/components/auth/auth-nav";
import { BattlefieldLogoHeader } from "@/components/brand/battlefield-logo";
import { primaryNav, services } from "@/lib/navigation";

function NavLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <Link
      href={href}
      className={`text-sm font-medium transition-colors hover:text-[var(--color-accent)] ${active ? "text-[var(--color-accent)]" : "text-[var(--color-muted)]"} ${className}`}
    >
      {children}
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 lg:px-8">
        <Link
          href="/"
          className="group min-w-0 max-w-[min(100%,20rem)] sm:max-w-none"
          aria-label="The Battlefield — home"
        >
          <BattlefieldLogoHeader />
        </Link>

        <nav className="ml-auto hidden items-center gap-8 lg:flex" aria-label="Primary">
          {primaryNav.map((item) =>
            "mega" in item && item.mega ? (
              <div key={item.href} className="group relative">
                <NavLink href={item.href}>{item.label}</NavLink>
                <div
                  className="invisible absolute left-1/2 top-full z-50 w-[min(100vw-2rem,42rem)] -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100"
                  role="navigation"
                  aria-label="Services"
                >
                  <div className="rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)]/95 p-4 shadow-2xl shadow-black/40 ring-1 ring-white/5 backdrop-blur-md">
                    <div className="grid gap-2 sm:grid-cols-2">
                      {services.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/services/${s.slug}`}
                          className="rounded-lg px-3 py-2 transition hover:bg-[var(--color-muted-bg)]"
                        >
                          <div className="font-medium text-[var(--color-foreground)]">{s.title}</div>
                          <div className="text-xs text-[var(--color-muted)]">{s.short}</div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3 border-t border-[var(--color-border)] pt-3 text-right">
                      <Link
                        href="/services"
                        className="text-sm font-medium text-[var(--color-accent)] hover:underline"
                      >
                        View all services
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={item.href} href={item.href}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="ml-4 hidden items-center lg:flex">
          <AuthNav />
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-muted-bg)] text-[var(--color-foreground)] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-[var(--color-border)] bg-[var(--color-background)] px-4 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            {primaryNav.map((item) =>
              "mega" in item && item.mega ? (
                <div key={item.href} className="flex flex-col gap-2">
                  <Link
                    href={item.href}
                    className="text-base font-semibold text-[var(--color-foreground)]"
                    onClick={() => setOpen(false)}
                  >
                    Services
                  </Link>
                  <div className="flex flex-col gap-1 border-l-2 border-[var(--color-accent)]/40 pl-3">
                    {services.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="text-sm text-[var(--color-muted)]"
                        onClick={() => setOpen(false)}
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-base font-semibold text-[var(--color-foreground)]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ),
            )}
            <div className="mt-2 border-t border-[var(--color-border)] pt-4">
              <AuthNav className="w-full [&_a]:w-full" />
            </div>
            <Link href="/contact" className="btn-primary mt-2 justify-center py-3" onClick={() => setOpen(false)}>
              Get a quote
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
