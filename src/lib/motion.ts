/** Shared Framer Motion presets for scroll-driven section animations */
export const scrollViewport = {
  once: true,
  margin: "-80px 0px",
} as const;

export const scrollEase = [0.22, 1, 0.36, 1] as const;

export const scrollTransition = {
  duration: 0.55,
  ease: scrollEase,
} as const;

/** Initial load animation for page hero titles (inner pages) */
export const pageHeroTransition = {
  duration: 0.65,
  ease: scrollEase,
} as const;
