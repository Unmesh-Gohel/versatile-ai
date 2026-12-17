"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Zap } from "lucide-react";
import Button from "@/components/ui/Button";

/** Example of the tasks a "robot workforce" handles. Illustrative only, not live or client data. */
const FEED = [
  { t: "Lead replied to in 0:29", d: "Website form · kitchen remodel" },
  { t: "After hours call booked", d: "Sun 7:42 PM · Tue 8:30 AM slot" },
  { t: "Change order flagged", d: "Job 14 · owner moved a wall" },
  { t: "Weekly status sent", d: "3 projects · 1 red, 1 yellow" },
  { t: "Refund email escalated", d: "info@ · Teams alert to owner" },
  { t: "LinkedIn post drafted", d: "From Monday's 20 min recording" },
  { t: "5th follow up sent", d: "Stopped 2 others that replied" },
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
    <div className="relative rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_48px_-20px_rgba(15,23,42,0.18)]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          What a robot workforce handles
        </div>
        <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-800">Example</span>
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
              className="flex items-start gap-3 rounded-xl border border-border bg-subtle px-3 py-2.5"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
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
          ["24/7", "can run"],
          ["< 1 min", "reply target"],
          ["~2¢", "AI cost per log*"],
        ].map(([v, l]) => (
          <div key={l} className="rounded-lg bg-subtle border border-border py-2">
            <div className="text-base font-bold">{v}</div>
            <div className="text-[11px] text-muted">{l}</div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[10px] text-muted">Example tasks, not live data. *AI cost per daily log in our construction field report build.</p>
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

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-44 lg:pb-20 grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border-light text-muted-light text-sm font-medium shadow-sm">
              <Zap className="h-4 w-4 text-primary" />
              For $100K to $10M businesses that are growing faster than their team
            </span>
          </motion.div>

          {/* Plain h1 and p (no fade in) so the main text paints right away. Better LCP. */}
          <h1
            className="mt-6 text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.03em] leading-[1.04] text-balance"
          >
            Stop hiring people to do <span className="gradient-text">robot work.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-muted-light max-w-xl leading-relaxed">
            We&apos;re an AI automation agency for growing US businesses. We find the busywork eating 5+ hours of your team&apos;s week. Then we build AI systems that do it for you.
          </p>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 space-y-2 text-sm sm:text-base text-muted-light"
          >
            {["Built by the founder. No hand offs.", "You see the payback math before you pay."].map((t) => (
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
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <LiveFeed />
        </motion.div>
      </div>
    </section>
  );
}
