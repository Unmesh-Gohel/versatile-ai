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
 * Same layered atmosphere as the home hero (mesh, grid, noise, orbs), sized for inner-page headers.
 */
export default function PageHero({
  children,
  align = "center",
  className,
  innerClassName,
}: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden py-20 lg:py-28", className)}>
      <div className="absolute inset-0 hero-bg-base" aria-hidden />
      <div className="absolute inset-0 hero-bg-mesh" aria-hidden />
      <div className="absolute inset-0 hero-grid" aria-hidden />
      <div className="absolute inset-0 hero-noise" aria-hidden />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div
          className="absolute bottom-[10%] right-[15%] h-64 w-64 rounded-full bg-accent/10 blur-3xl"
          style={{
            animationDelay: "2s",
            animation: "float 8s ease-in-out infinite",
          }}
        />
        <div className="absolute top-1/2 left-1/2 h-[min(85vw,40rem)] w-[min(85vw,40rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/5 blur-[90px]" />
      </div>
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
