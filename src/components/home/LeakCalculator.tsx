"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, ListChecks } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Slider({
  label,
  value,
  set,
  min,
  max,
  step = 1,
  suffix,
}: {
  label: string;
  value: number;
  set: (n: number) => void;
  min: number;
  max: number;
  step?: number;
  suffix: string;
}) {
  const id = label.replace(/\s+/g, "-").toLowerCase();
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <label htmlFor={id} className="text-muted-light">{label}</label>
        <span className="font-semibold tabular-nums">{value.toLocaleString()} {suffix}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
        className="w-full accent-[var(--color-primary)] h-2 cursor-pointer"
      />
    </div>
  );
}

const PILLARS = [
  { k: "Repetitive", q: "Is it the same steps every time?" },
  { k: "Time suck", q: "Does it eat 5+ hours a week?" },
  { k: "Error prone", q: "Does it break when people get busy?" },
  { k: "Scalable ROI", q: "Would fixing it grow revenue or cut cost as you grow?" },
];

export default function LeakCalculator() {
  const [people, setPeople] = useState(4);
  const [hours, setHours] = useState(6);
  const [rate, setRate] = useState(45);
  const [checks, setChecks] = useState([true, true, false, false]);

  const { weekly, yearly, payback } = useMemo(() => {
    const saved = people * hours * 0.75; // assume the build removes ~75% of the manual time
    const weekly = saved * rate;
    return { weekly, yearly: weekly * 52, payback: weekly > 0 ? 5000 / weekly : Infinity };
  }, [people, hours, rate]);

  const score = checks.filter(Boolean).length;
  const verdict =
    score === 4
      ? { t: "Automate it first.", d: "It passes all 4 pillars. This is a $5K workflow that should pay back fast.", c: "text-emerald-800 border-emerald-500/30 bg-emerald-500/10" }
      : score === 3
      ? { t: "Close. Worth a look.", d: "Three out of four. A $1K quick win or a tighter scope usually fixes it.", c: "text-amber-800 border-amber-500/30 bg-amber-500/10" }
      : { t: "Keep a human on it.", d: "Not enough pain to automate yet. Fix the process first, then revisit.", c: "text-muted-light border-border bg-surface/80" };

  return (
    <section id="leak-calculator" className="py-24 lg:py-32 scroll-mt-24 bg-surface/30 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Free tools"
          title="How much is robot work costing you?"
          description="Move the sliders. This is the same math we run on every discovery call."
        />

        <div className="mt-14 grid lg:grid-cols-5 gap-6">
          {/* Calculator */}
          <div className="lg:col-span-3 rounded-3xl border border-border bg-background/70 p-6 sm:p-8">
            <div className="flex items-center gap-2 font-semibold"><Calculator className="h-5 w-5 text-primary" /> Leak calculator</div>
            <div className="mt-6 space-y-6">
              <Slider label="People doing the manual work" value={people} set={setPeople} min={1} max={30} suffix="people" />
              <Slider label="Hours each loses per week" value={hours} set={setHours} min={1} max={20} suffix="hrs" />
              <Slider label="Loaded cost per hour" value={rate} set={setRate} min={20} max={150} step={5} suffix="$/hr" />
            </div>
            <div className="mt-8 grid sm:grid-cols-3 gap-3">
              <div className="rounded-2xl border border-border bg-surface/80 p-4">
                <div className="text-xs text-muted">You could save per week</div>
                <div className="mt-1 text-2xl font-bold tabular-nums">{fmt(weekly)}</div>
              </div>
              <div className="rounded-2xl border border-primary/40 bg-primary/10 p-4">
                <div className="text-xs text-primary-light">Per year</div>
                <motion.div key={Math.round(yearly)} initial={{ scale: 0.95, opacity: 0.6 }} animate={{ scale: 1, opacity: 1 }} className="mt-1 text-2xl font-bold tabular-nums gradient-text">
                  {fmt(yearly)}
                </motion.div>
              </div>
              <div className="rounded-2xl border border-border bg-surface/80 p-4">
                <div className="text-xs text-muted">A $5K build pays back in</div>
                <div className="mt-1 text-2xl font-bold tabular-nums">{payback < 100 ? `${payback.toFixed(1)} wks` : "—"}</div>
              </div>
            </div>
            <p className="mt-4 text-xs text-muted">Assumes the system removes about 75% of the manual time. Your real number comes from your real workflow.</p>
          </div>

          {/* 4 Pillars */}
          <div className="lg:col-span-2 rounded-3xl border border-border bg-background/70 p-6 sm:p-8 flex flex-col">
            <div className="flex items-center gap-2 font-semibold"><ListChecks className="h-5 w-5 text-primary" /> The 4 Pillars Test</div>
            <p className="mt-2 text-sm text-muted">Think of one task. Tap every one that is true.</p>
            <div className="mt-5 space-y-2.5">
              {PILLARS.map((p, idx) => (
                <button
                  key={p.k}
                  onClick={() => setChecks((c) => c.map((v, j) => (j === idx ? !v : v)))}
                  aria-pressed={checks[idx]}
                  className={cn(
                    "w-full text-left rounded-xl border px-4 py-3 transition-colors",
                    checks[idx] ? "border-primary bg-primary/10" : "border-border hover:border-border-light"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm">{p.k}</span>
                    <span className={cn("h-5 w-5 rounded-md border grid place-items-center text-xs", checks[idx] ? "bg-primary border-primary text-white" : "border-border-light")}>{checks[idx] ? "✓" : ""}</span>
                  </div>
                  <div className="text-xs text-muted mt-0.5">{p.q}</div>
                </button>
              ))}
            </div>
            <div className={cn("mt-5 rounded-xl border p-4", verdict.c)}>
              <div className="font-bold">{score}/4 · {verdict.t}</div>
              <div className="text-sm mt-1 opacity-90">{verdict.d}</div>
            </div>
            <Link
              href={`/contact?offer=audit&pillars=${score}&yearly=${Math.round(yearly)}`}
              className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-light hover:text-primary-hover"
            >
              Send me my numbers and book the audit <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
