"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Zap } from "lucide-react";
import Button from "@/components/ui/Button";

/** Things the "robot workforce" did, shown as a live feed. Illustrative, not client data. */
const FEED = [
  { t: "Lead replied to in 0:29", d: "Website form · kitchen remodel" },
  { t: "After hours call booked", d: "Sun 7:42 PM · Tue 8:30 AM slot" },
  { t: "Change order flagged", d: "Job 14 · owner moved a wall" },
  { t: "Weekly status sent", d: "3 projects · 1 red, 1 yellow" },
  { t: "Refund email escalated", d: "info@ · Teams alert to owner" },
  { t: "LinkedIn post drafted", d: "From Monday's 20 min recording" },
  { t: "12th follow up sent", d: "Stopped 2 others that replied" },
  { t: "Contract renewal caught", d: "Cancel window closes in 9 days" },
];

function LiveFeed() {
  const reduce = useReducedMotion();
  const [start, setStart] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setStart((s) => (s + 1) % FEED.length), 2200);
    return () => clearInterval(id);
  }, [reduce]);
  const items = [0, 1, 2, 3].map((i) => FEED[(start + i) % FEED.length]);

  return (
    <div className="relative rounded-2xl border border-border-light/60 bg-surface/70 backdrop-blur p-4 sm:p-5 shadow-2xl shadow-primary/10">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          Your robot workforce, right now
        </div>
        <span className="text-[11px] text-muted font-mono">no coffee breaks</span>
      </div>
      <ul className="space-y-2.5 min-h-[17rem]">
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((it) => (
            <motion.li
              key={it.t}
              layout
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.4 }}
              className="flex items-start gap-3 rounded-xl border border-border bg-background/60 px-3 py-2.5"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-medium text-foreground">{it.t}</div>
                <div className="text-xs text-muted truncate">{it.d}</div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {[
          ["24/7", "on shift"],
          ["< 1 min", "reply time"],
          ["$0.02", "per task*"],
        ].map(([v, l]) => (
          <div key={l} className="rounded-lg bg-background/60 border border-border py-2">
            <div className="text-base font-bold">{v}</div>
            <div className="text-[11px] text-muted">{l}</div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[10px] text-muted">Example feed. *Typical AI cost per task in our builds, e.g. about 2 cents per field log.</p>
    </div>
  );
}

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 hero-bg-base" aria-hidden />
      <div className="absolute inset-0 hero-bg-mesh" aria-hidden />
      <div className="absolute inset-0 hero-grid" aria-hidden />
      <div className="absolute inset-0 hero-noise" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" aria-hidden />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20 lg:pt-40 lg:pb-28 grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-sm font-medium">
              <Zap className="h-4 w-4" />
              For $100K to $10M businesses that are growing faster than their team
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
          >
            Stop hiring people to do <span className="gradient-text">robot work.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 text-lg sm:text-xl text-muted-light max-w-xl leading-relaxed"
          >
            Your team is losing 5+ hours a week to copy, paste, chase and remind. We find that work and build AI systems that do it for pennies. You keep the people for the work only people can do.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 space-y-2 text-sm sm:text-base text-muted-light"
          >
            {["Fixed price. You know the cost before we start.", "Built by the founder. No junior hand offs.", "Paid back in weeks, not years. We show the math first."].map((t) => (
              <li key={t} className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" />{t}</li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-9 flex flex-col sm:flex-row gap-3"
          >
            <Button href="/contact?offer=audit" size="lg">
              Get my free automation audit
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#leak-calculator" variant="secondary" size="lg">
              See what it costs you
            </Button>
          </motion.div>
          <p className="mt-3 text-sm text-muted">30 minutes. We find your biggest leak. You keep the plan either way.</p>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <LiveFeed />
        </motion.div>
      </div>
    </section>
  );
}
