"use client";

import { cn } from "@/lib/utils";

type PageHeroProps = {
  children: React.ReactNode;
  align?: "center" | "left";
  /** Extra classes on the outer `<section>` (e.g. padding overrides) */
  className?: string;
  /** Extra classes on the inner content wrapper */
  innerClassName?: string;
};

/**
 * Same soft background as the home hero, sized for inner-page headers.
 */
export default function PageHero({
  children,
  align = "center",
  className,
  innerClassName,
}: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden py-16 lg:py-24", className)}>
      <div className="absolute inset-0 hero-bg-base" aria-hidden />
      <div className="absolute inset-0 hero-bg-mesh" aria-hidden />
      <div className="absolute inset-0 hero-grid" aria-hidden />
      <div className="absolute inset-0 hero-noise" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent"
        aria-hidden
      />
      <div
        className={cn(
          "relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          align === "center" ? "text-center" : "text-left",
          innerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}
