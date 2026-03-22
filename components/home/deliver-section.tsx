"use client";

import { Reveal, ScrollSection, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { PAGE } from "@/lib/motion";

const steps = [
  {
    title: "Align",
    text: "Objectives, constraints, stakeholders, and success measures—made explicit up front.",
  },
  {
    title: "Design",
    text: "Solution architecture: creative, technical, and operational—integrated into one plan.",
  },
  {
    title: "Execute",
    text: "Delivery with controls, reporting, and issue management suited to enterprise environments.",
  },
  {
    title: "Prove",
    text: "Evidence, optimisation, and handover—so value persists after launch.",
  },
];

export function DeliverSection() {
  return (
    <ScrollSection className="border-y border-[var(--color-border)] bg-[var(--color-surface)]/60">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5" {...PAGE.revealIntro}>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">How we deliver</h2>
            <p className="mt-4 text-[var(--color-muted)]">
              A disciplined operating rhythm—so engagements stay governable, measurable, and ready for scrutiny.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7" {...PAGE.revealAside}>
            <StaggerList as="ol" className="list-none space-y-5 p-0">
              {steps.map((step, idx) => (
                <StaggerItem key={step.title}>
                  <div className="flex gap-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-muted-bg)] text-xs font-semibold text-[var(--color-accent)]">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--color-foreground)]">{step.title}</div>
                      <div className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">{step.text}</div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerList>
          </Reveal>
        </div>
      </div>
    </ScrollSection>
  );
}
