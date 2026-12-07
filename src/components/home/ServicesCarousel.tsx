"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Link from "next/link";
import Mockup from "@/components/mockups/Mockup";
import SectionHeading from "@/components/ui/SectionHeading";
import DemoButton from "@/components/demos/DemoButton";
import { SERVICE_DEMO } from "@/components/demos/demos";
import { SERVICES } from "@/content/services";
import { cn } from "@/lib/utils";

const INTERVAL = 6000;

export default function ServicesCarousel() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const touchX = useRef<number | null>(null);
  const n = SERVICES.length;

  const go = useCallback(
    (next: number, d?: number) => {
      setDir(d ?? (next > i ? 1 : -1));
      setI(((next % n) + n) % n);
    },
    [i, n]
  );

  useEffect(() => {
    if (paused || hovered || reduce || demoOpen) return;
    const id = setTimeout(() => go(i + 1, 1), INTERVAL);
    return () => clearTimeout(id);
  }, [i, paused, hovered, reduce, demoOpen, go]);

  const s = SERVICES[i];

  return (
    <section id="services" className="py-24 lg:py-32 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="What we build"
          title="Pick the bottleneck. We kill it."
          description="Seven systems we build again and again."
        />

        {/* Tabs */}
        <div className="mt-12 flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center" role="tablist" aria-label="Services">
          {SERVICES.map((x, idx) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={idx === i}
              onClick={() => go(idx)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium border transition-colors",
                idx === i ? "bg-primary text-white border-primary" : "border-border text-muted hover:text-foreground hover:border-border-light"
              )}
            >
              {x.name}
            </button>
          ))}
        </div>

        <div
          className="relative mt-8 rounded-3xl border border-border bg-surface/50 p-5 sm:p-8 lg:p-10 overflow-hidden"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onTouchStart={(e) => (touchX.current = demoOpen ? null : e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
          onKeyDown={(e) => {
            if (demoOpen) return;
            if (e.key === "ArrowRight") go(i + 1, 1);
            if (e.key === "ArrowLeft") go(i - 1, -1);
          }}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label={`${s.name}, slide ${i + 1} of ${n}`}
        >
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={s.id}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.35 }}
              className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary-light">
                  {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {s.name}
                </span>
                <h3 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">{s.headline}</h3>
                <p className="mt-4 text-muted leading-relaxed"><b className="text-muted-light">The problem:</b> {s.pain}</p>
                <ul className="mt-6 space-y-3">
                  {s.does.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-primary/15"><Check className="h-3.5 w-3.5 text-primary-light" /></span>
                      <span className="text-foreground/90">{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/contact?service=${s.id}`} className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover px-5 py-2.5 text-sm font-semibold text-white transition-colors">
                    I want this <ArrowRight className="h-4 w-4" />
                  </Link>
                  <DemoButton demoId={SERVICE_DEMO[s.id]} onOpenChange={setDemoOpen} />
                  <Link href={`/services/${s.id}`} className="inline-flex items-center gap-1 px-2 py-2.5 text-sm font-semibold text-primary hover:underline">
                    How it works and cost
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 -z-10 translate-x-3 translate-y-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 blur-xl" />
                <Mockup kind={s.mockup} label={false} />
                <p className="mt-2 text-[11px] text-muted text-right">Example screen</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="relative mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              {SERVICES.map((x, idx) => (
                <button
                  key={x.id}
                  onClick={() => go(idx)}
                  aria-label={`Go to ${x.name}`}
                  className="group relative h-1.5 rounded-full bg-border-light overflow-hidden transition-all"
                  style={{ width: idx === i ? 40 : 12 }}
                >
                  {idx === i && !paused && !hovered && !reduce && (
                    <motion.span
                      key={`p-${i}`}
                      className="absolute inset-y-0 left-0 bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: INTERVAL / 1000, ease: "linear" }}
                    />
                  )}
                  {idx === i && (paused || hovered || reduce) && <span className="absolute inset-0 bg-primary" />}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play" : "Pause"} className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-border-light text-muted hover:text-foreground">
                {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
              <button onClick={() => go(i - 1, -1)} aria-label="Previous" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-border-light text-muted hover:text-foreground">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={() => go(i + 1, 1)} aria-label="Next" className="grid h-10 w-10 place-items-center rounded-full bg-primary hover:bg-primary-hover text-white">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
