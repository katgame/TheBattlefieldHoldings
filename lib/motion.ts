/** Motion tokens — ui-ux-pro-max: 150–400ms, ease-out enter, transform/opacity only */
export const easeOut = [0.22, 1, 0.36, 1] as const;
export const easeIn = [0.4, 0, 1, 1] as const;

export const duration = {
  micro: 0.2,
  base: 0.35,
  section: 0.45,
} as const;

export const stagger = {
  fast: 0.04,
  grid: 0.06,
} as const;

/**
 * Shared page animation presets — use with `<ScrollSection {...PAGE.scroll}>` and `<Reveal {...PAGE.reveal} />`
 * so every route feels consistent.
 */
export const PAGE = {
  scroll: { direction: "fade" as const, distance: 32 },
  reveal: { direction: "up" as const, distance: 28 },
  /** Primary column / heading row (slide from left) */
  revealIntro: { direction: "left" as const, distance: 28 },
  /** Secondary column (slide from right) */
  revealAside: { direction: "right" as const, distance: 28 },
  delay: { sm: 0.06, md: 0.08, lg: 0.1 },
} as const;
