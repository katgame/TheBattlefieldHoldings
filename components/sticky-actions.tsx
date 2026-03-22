"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Mail, MessageCircle } from "lucide-react";

const actions = [
  {
    label: "WhatsApp",
    href: "https://wa.me/27814394565",
    icon: MessageCircle,
    external: true,
  },
  {
    label: "Book a call",
    href: "/contact#book",
    icon: Calendar,
    external: false,
  },
  {
    label: "Email",
    href: "mailto:admin@thebattlefieldholdings.com",
    icon: Mail,
    external: true,
  },
] as const;

export function StickyActions() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-40 flex flex-col gap-2"
      role="navigation"
      aria-label="Quick actions"
      initial={reduce ? false : { opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {actions.map((a) => {
        const Icon = a.icon;
        return (
          <motion.a
            key={a.label}
            href={a.href}
            {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            title={a.label}
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/90 text-[var(--color-foreground)] shadow-xl shadow-black/30 ring-1 ring-white/5 backdrop-blur-md transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            whileHover={reduce ? undefined : { scale: 1.08 }}
            whileTap={reduce ? undefined : { scale: 0.95 }}
          >
            <Icon className="h-5 w-5" aria-hidden />
            <span className="sr-only">{a.label}</span>
          </motion.a>
        );
      })}
    </motion.div>
  );
}
