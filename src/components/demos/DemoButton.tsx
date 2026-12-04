"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowRight, MonitorPlay, X } from "lucide-react";
import DemoPlayer from "./DemoPlayer";
import { getDemo } from "./demos";
import { cn } from "@/lib/utils";

/** Button that opens a system's interactive demo in a modal. */
export default function DemoButton({
  demoId,
  label = "Try the demo",
  className,
  onOpenChange,
}: {
  demoId: string;
  label?: string;
  className?: string;
  onOpenChange?: (open: boolean) => void;
}) {
  const demo = getDemo(demoId);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  const set = (v: boolean) => {
    setOpen(v);
    onOpenChange?.(v);
  };

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && set(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, lenis]);

  if (!demo) return null;

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          set(true);
        }}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary-light hover:bg-primary/15 transition-colors",
          className
        )}
      >
        <MonitorPlay className="h-4 w-4" /> {label}
      </button>
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-sm sm:p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => set(false)}
                data-lenis-prevent
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${demo.title} demo`}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 30, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-border bg-background p-4 sm:p-7 shadow-2xl"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary-light">Demo with sample data</span>
                      <h2 className="mt-1 text-xl sm:text-2xl font-bold">{demo.title}</h2>
                    </div>
                    <button onClick={() => set(false)} aria-label="Close demo" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border text-muted hover:text-foreground">
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-5">
                    <DemoPlayer demo={demo} />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <p className="text-sm text-muted">Want this running on your own tools?</p>
                    <Link href={demo.id === "speed-to-lead" ? "/contact?service=speed-to-lead" : `/contact?project=${demo.id}`} onClick={() => set(false)} className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover px-5 py-2.5 text-sm font-semibold text-white">
                      Build this for me <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
