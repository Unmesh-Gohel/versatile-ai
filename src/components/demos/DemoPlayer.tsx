"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Play, RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export type Tone = "blue" | "green" | "amber" | "red" | "violet" | "slate";
export type Step = { t: string; title: string; detail?: ReactNode; tone?: Tone };
export type Field = {
  key: string;
  label: string;
  type: "text" | "textarea" | "select";
  options?: string[];
  placeholder?: string;
};
export type Values = Record<string, string>;
export type DemoDef = {
  id: string;
  title: string;
  /** What it runs on in real life, e.g. "n8n + Claude + Gmail" */
  stack: string;
  /** One line: what you do in the demo. */
  intro: string;
  fields: Field[];
  presets: { label: string; values: Values }[];
  run: (v: Values) => { steps: Step[]; result: ReactNode };
};

export const toneClass: Record<Tone, string> = {
  blue: "bg-primary/10 text-primary-light",
  green: "bg-emerald-500/15 text-emerald-700",
  amber: "bg-amber-500/20 text-amber-800",
  red: "bg-rose-500/15 text-rose-700",
  violet: "bg-accent/15 text-violet-700",
  slate: "bg-slate-500/15 text-slate-600",
};

export function Pill({ tone = "blue", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold", toneClass[tone])}>{children}</span>;
}

const STEP_MS = 850;

export default function DemoPlayer({ demo, compact = false }: { demo: DemoDef; compact?: boolean }) {
  const reduce = useReducedMotion();
  const [values, setValues] = useState<Values>(demo.presets[0]?.values ?? {});
  const [script, setScript] = useState<ReturnType<DemoDef["run"]> | null>(null);
  const [shown, setShown] = useState(0);
  const logRef = useRef<HTMLDivElement>(null);

  // Reset when the demo changes
  const [prevId, setPrevId] = useState(demo.id);
  if (prevId !== demo.id) {
    setPrevId(demo.id);
    setValues(demo.presets[0]?.values ?? {});
    setScript(null);
    setShown(0);
  }

  const running = !!script && shown < script.steps.length;
  const done = !!script && shown >= script.steps.length;

  useEffect(() => {
    if (!script || shown >= script.steps.length) return;
    const id = setTimeout(() => setShown((s) => s + 1), reduce ? 0 : STEP_MS);
    return () => clearTimeout(id);
  }, [script, shown, reduce]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [shown, done, reduce]);

  const start = () => {
    setScript(demo.run(values));
    setShown(0);
  };
  const reset = () => {
    setScript(null);
    setShown(0);
  };

  const steps = useMemo(() => script?.steps.slice(0, shown) ?? [], [script, shown]);

  return (
    <div className={cn("grid gap-5 min-w-0 [&>*]:min-w-0", !compact && "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]")}>
      {/* Inputs */}
      <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
        <p className="text-sm text-muted-light">{demo.intro}</p>
        {demo.presets.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {demo.presets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setValues(p.values);
                  reset();
                }}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  JSON.stringify(values) === JSON.stringify(p.values) ? "border-primary bg-primary/10 text-primary-light" : "border-border text-muted hover:text-foreground"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}
        <div className="mt-4 space-y-3">
          {demo.fields.map((f) => (
            <label key={f.key} className="block">
              <span className="text-xs font-semibold text-muted-light">{f.label}</span>
              {f.type === "select" ? (
                <select
                  value={values[f.key] ?? ""}
                  onChange={(e) => {
                    setValues({ ...values, [f.key]: e.target.value });
                    reset();
                  }}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:border-primary/50"
                >
                  {f.options!.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : f.type === "textarea" ? (
                <textarea
                  rows={4}
                  value={values[f.key] ?? ""}
                  placeholder={f.placeholder}
                  onChange={(e) => {
                    setValues({ ...values, [f.key]: e.target.value });
                    reset();
                  }}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm leading-relaxed focus:outline-none focus:border-primary/50"
                />
              ) : (
                <input
                  value={values[f.key] ?? ""}
                  placeholder={f.placeholder}
                  onChange={(e) => {
                    setValues({ ...values, [f.key]: e.target.value });
                    reset();
                  }}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:border-primary/50"
                />
              )}
            </label>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={start}
            disabled={running}
            className="inline-flex shrink-0 whitespace-nowrap items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-60"
          >
            {done ? <RotateCcw className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "Running..." : done ? "Run it again" : "Run the demo"}
          </button>
          <span className="text-[11px] text-muted">Runs on: {demo.stack}</span>
        </div>
      </div>

      {/* Live log */}
      <div className="flex min-h-[22rem] flex-col rounded-2xl border border-border bg-surface overflow-hidden">
        <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className="ml-1 truncate font-mono text-[11px] text-muted">{demo.id} / live run</span>
          {running && (
            <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> running
            </span>
          )}
        </div>
        <div ref={logRef} data-lenis-prevent className="flex-1 max-h-[30rem] overflow-y-auto p-4 space-y-2.5">
          {!script && (
            <div className="grid h-full min-h-[16rem] place-items-center text-center">
              <div>
                <Sparkles className="mx-auto h-6 w-6 text-primary" />
                <p className="mt-2 text-sm font-semibold">Change the inputs, then press Run.</p>
                <p className="mt-1 text-xs text-muted">Watch each step the system takes, in order.</p>
              </div>
            </div>
          )}
          <AnimatePresence initial={false}>
            {steps.map((s, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex gap-3"
              >
                <span className="w-12 shrink-0 pt-0.5 text-right font-mono text-[11px] text-muted">{s.t}</span>
                <div className="min-w-0 flex-1 rounded-xl border border-border bg-background/60 px-3 py-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Pill tone={s.tone}>{s.title}</Pill>
                  </div>
                  {s.detail && <div className="mt-1.5 text-sm text-muted-light break-words">{s.detail}</div>}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {running && (
            <div className="flex gap-3">
              <span className="w-12" />
              <span className="inline-flex gap-1 rounded-full bg-surface-light px-3 py-2">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </span>
            </div>
          )}
          {done && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-primary/30 bg-primary/5 p-4">
              {script!.result}
            </motion.div>
          )}
        </div>
        <div className="border-t border-border px-4 py-2 text-[10px] text-muted">Simulated run with sample data. The real system runs the same steps on your tools.</div>
      </div>
    </div>
  );
}
