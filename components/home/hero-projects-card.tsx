"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { easeOut, duration } from "@/lib/motion";

/** Dummy current programmes — replace with CMS / API later */
const PROJECTS = [
  {
    title: "Maluti TVET College — digital platform alignment",
    meta: "Web delivery · Phase 1 · 60-day window",
    stat: "Active",
  },
  {
    title: "PURCO ICT — member onboarding & credibility",
    meta: "65 members · identity, security, documentation",
    stat: "In progress",
  },
  {
    title: "Sandton HQ — brand & stakeholder touchpoints",
    meta: "CI rollout · events · digital surfaces",
    stat: "Planning",
  },
  {
    title: "Public-sector stakeholder portal",
    meta: "Procurement UX · governance · audit trail",
    stat: "Discovery",
  },
] as const;

/** Brand lime / olive (matches site tokens) */
const ACCENT = "147, 180, 58";

export function HeroProjectsCard() {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduce) return;
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      setTilt({ x: py * -5.5, y: px * 5.5 });
    },
    [reduce],
  );

  const onLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <div
      className="w-full max-w-lg [perspective:1200px] will-change-transform lg:max-w-none lg:justify-self-end"
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <motion.div
        className="relative mx-auto w-full max-w-2xl sm:max-w-3xl"
        animate={reduce ? undefined : { x: [-7, 7, -7] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: reduce ? undefined : "transform" }}
      >
        <motion.div
          className="relative w-full"
          style={{ transformStyle: "preserve-3d" }}
          animate={{ rotateX: reduce ? 0 : tilt.x, rotateY: reduce ? 0 : tilt.y }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
        >
        <div
          className="hero-prompt-card relative mx-auto w-full min-h-[min(400px,70vh)] rounded-2xl border px-6 py-8 text-left sm:min-h-[440px] sm:py-10"
          style={{
            borderColor: `rgba(${ACCENT}, 0.22)`,
            background: "linear-gradient(160deg, rgba(22, 28, 22, 0.96) 0%, rgba(8, 10, 8, 0.94) 100%)",
            boxShadow: `rgba(${ACCENT}, 0.12) 0 0 0 1px, rgba(0, 0, 0, 0.55) 0 20px 48px -20px`,
          }}
          aria-label="Current projects preview"
          role="region"
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-40"
            style={{
              background: "linear-gradient(120deg, transparent 40%, rgba(147, 180, 58, 0.06) 50%, transparent 60%)",
            }}
            aria-hidden
          />

          <div className="relative mb-4 flex items-center gap-2 text-sm text-gray-500">
            <span>Programmes</span>
            <span style={{ color: `rgb(${ACCENT})` }} aria-hidden>
              •
            </span>
            <span>Current</span>
          </div>

          <ul
            className="relative list-none space-y-3.5 p-0 text-sm sm:text-base"
            style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
          >
            {PROJECTS.map((p, i) => (
              <motion.li
                key={p.title}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : 0.35 + i * 0.07, duration: duration.base, ease: easeOut }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="font-bold"
                    style={{
                      color: `rgb(${ACCENT})`,
                      textShadow: `rgba(${ACCENT}, 0.5) 0 0 12px`,
                    }}
                  >
                    &gt;_
                  </span>
                  <span className="text-gray-300">{p.title}</span>
                </div>
                <div className="ml-4 mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:text-sm">
                  <span>{p.meta}</span>
                  <span aria-hidden>·</span>
                  <span
                    className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 tabular-nums transition-transform duration-200 hover:scale-105"
                    style={{
                      color: `rgb(${ACCENT})`,
                      borderColor: `rgba(${ACCENT}, 0.5)`,
                      background: "transparent",
                    }}
                  >
                    {p.stat}
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>

          <div className="mt-3 flex items-center gap-1" aria-hidden>
            <motion.span
              className="inline-block h-5 w-1.5 flex-shrink-0 rounded-full"
              style={{
                backgroundColor: "rgb(45, 212, 191)",
                boxShadow: "rgba(45, 212, 191, 0.8) 0 0 10px",
              }}
              animate={reduce ? undefined : { opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
