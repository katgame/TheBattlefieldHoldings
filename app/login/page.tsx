import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <div className="border-b border-[var(--color-border)] bg-[var(--color-background)]">
      <PageShell className="py-16 lg:py-24">
        <Suspense fallback={<div className="mx-auto h-64 max-w-md animate-pulse rounded-xl bg-[var(--color-surface)]" />}>
          <LoginForm />
        </Suspense>
      </PageShell>
    </div>
  );
}
