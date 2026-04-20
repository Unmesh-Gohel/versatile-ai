"use client";

import { useReducedMotion } from "framer-motion";
import { Lenis as ReactLenis } from "lenis/react";

type SmoothScrollProps = {
  children: React.ReactNode;
};

/**
 * Root Lenis instance for momentum-style smooth scrolling.
 * Respects prefers-reduced-motion (native scroll only).
 */
export default function SmoothScroll({ children }: SmoothScrollProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        smoothWheel: true,
        syncTouch: true,
        touchMultiplier: 1.15,
      }}
    >
      {children}
    </ReactLenis>
  );
}
