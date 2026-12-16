"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Mockup from "@/components/mockups/Mockup";
import CTA from "@/components/sections/CTA";
import DemoButton from "@/components/demos/DemoButton";
import { GitHubIcon } from "@/components/ui/icons";
import { INDUSTRIES, PROJECTS, type Industry, type Project } from "@/content/projects";
import { pageHeroTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Filter = "All" | Industry;

const FILTERS: Filter[] = ["All", ...INDUSTRIES];

/**
 * Industry filter tabs.
 * Tablet and desktop: the tabs wrap onto rows, so every tab is visible and nothing scrolls.
 * Phones: one swipeable row with snap points, edge fades and arrow buttons. Picking a tab
 * slides it into view.
 */
function IndustryTabs({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });

  const updateEdges = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ left: el.scrollLeft > 4, right: max > 4 && el.scrollLeft < max - 4 });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  // Keep the selected tab in view on phones
  useEffect(() => {
    const el = rowRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const tab = el.querySelector<HTMLButtonElement>(`[data-filter="${CSS.escape(value)}"]`);
    if (!tab) return;
    // Line the tab up just past the left arrow, the same spot the swipe snaps to
    el.scrollTo({ left: Math.max(0, tab.offsetLeft - 48), behavior: "smooth" });
  }, [value]);

  const nudge = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  return (
    <div className="relative min-w-0 lg:flex-1">
      <div
        ref={rowRef}
        onScroll={updateEdges}
        role="tablist"
        aria-label="Filter by industry"
        className="flex gap-2 overflow-x-auto scroll-smooth snap-x snap-mandatory scroll-px-12 overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-1 py-1 sm:flex-wrap sm:overflow-visible sm:snap-none sm:px-0"
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            data-filter={f}
            aria-selected={value === f}
            onClick={() => onChange(f)}
            className={cn(
              "shrink-0 snap-start min-h-10 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
              value === f ? "bg-primary border-primary text-white" : "border-border bg-surface text-muted hover:text-foreground hover:border-primary/40"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Phone only: fades and arrows show there is more to swipe */}
      {edges.left && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent sm:hidden" />
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Show earlier industries"
            className="absolute left-0 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface shadow-sm text-foreground sm:hidden"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </>
      )}
      {edges.right && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent sm:hidden" />
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Show more industries"
            className="absolute right-0 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface shadow-sm text-foreground sm:hidden"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      )}
    </div>
  );
}

function ProjectCard({ p, open, onToggle }: { p: Project; open: boolean; onToggle: () => void }) {
  return (
    <motion.article
      layout
      id={p.slug}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "min-w-0 scroll-mt-28 rounded-2xl border bg-surface p-5 sm:p-6 flex flex-col transition-colors",
        open ? "border-primary/50 md:col-span-2" : "border-border hover:border-border-light"
      )}
    >
      <div className={cn("grid gap-6 min-w-0 [&>*]:min-w-0", open && "lg:grid-cols-2")}>
        <div className="pointer-events-none select-none">
          <Mockup kind={p.mockup} />
        </div>
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-primary/10 border border-primary/20 px-2.5 py-1 font-semibold text-primary-light">{p.industry}</span>
            <span className="rounded-full border border-border px-2.5 py-1 text-muted">{p.status}</span>
          </div>
          <h3 className="mt-3 text-xl sm:text-2xl font-semibold">{p.title}</h3>
          <p className="mt-2 text-muted-light">{p.oneLiner}</p>

          <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-border bg-subtle p-3">
            {p.numbers.map((n) => (
              <div key={n.label}>
                <div className="text-sm font-bold">{n.value}</div>
                <div className="text-[11px] text-muted leading-tight">{n.label}</div>
              </div>
            ))}
          </div>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="pt-5 space-y-5 text-sm">
                  <div>
                    <div className="font-semibold text-foreground mb-1">The problem</div>
                    <p className="text-muted leading-relaxed">{p.problem}</p>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground mb-2">What we built</div>
                    <ol className="space-y-1.5">
                      {p.build.map((b, i) => (
                        <li key={b} className="flex gap-3 text-muted-light">
                          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-[11px] font-bold text-primary-light">{i + 1}</span>
                          {b}
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <span key={t} className="rounded-md bg-surface-light px-2 py-1 text-xs text-muted-light">{t}</span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link href={`/contact?project=${p.slug}`} className="inline-flex items-center gap-2 rounded-lg bg-primary hover:bg-primary-hover px-5 py-2.5 text-sm font-semibold text-white">
                      Build this for me <ArrowRight className="h-4 w-4" />
                    </Link>
                    {p.link && (
                      <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-5 py-2.5 text-sm font-semibold text-primary-light hover:bg-primary/10">
                        <GitHubIcon className="h-4 w-4" /> {p.link.label}
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <DemoButton demoId={p.slug} label="Try the demo" className="px-4 py-2" />
          <button onClick={onToggle} aria-expanded={open} className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary-light hover:text-primary-hover">
            {open ? "Show less" : "How it works"}
            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
          </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function PortfolioContent() {
  const [filter, setFilter] = useState<Filter>("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  // Deep link: /portfolio#slug opens that project
  useEffect(() => {
    const openFromHash = () => {
      const slug = window.location.hash.slice(1);
      if (slug && PROJECTS.some((p) => p.slug === slug)) {
        setFilter("All");
        setOpen(slug);
        setTimeout(() => document.getElementById(slug)?.scrollIntoView({ behavior: "smooth" }), 150);
      }
    };
    const t = setTimeout(openFromHash, 0);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, []);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return PROJECTS.filter((p) => (filter === "All" || p.industry === filter) && (!term || [p.title, p.oneLiner, p.industry, ...p.stack].join(" ").toLowerCase().includes(term)));
  }, [filter, q]);

  const grouped = useMemo(() => {
    if (filter !== "All" || q) return null;
    return INDUSTRIES.map((ind) => ({ ind, items: list.filter((p) => p.industry === ind) })).filter((g) => g.items.length);
  }, [filter, q, list]);

  const renderGrid = (items: Project[]) => (
    <motion.div layout className="grid md:grid-cols-2 gap-6">
      <AnimatePresence mode="popLayout">
        {items.map((p) => (
          <ProjectCard key={p.slug} p={p} open={open === p.slug} onToggle={() => setOpen(open === p.slug ? null : p.slug)} />
        ))}
      </AnimatePresence>
    </motion.div>
  );

  return (
    <div className="pt-16 lg:pt-[6.5rem]">
      <PageHero>
        <motion.div initial={{ opacity: 1, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={pageHeroTransition}>
          <span className="eyebrow mb-4">
            Portfolio
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.025em] text-balance">
            {PROJECTS.length} systems built. <span className="gradient-text">Pick your industry.</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            Every AI automation build here is real, tested and documented with its cost math. No made up case studies. Press &ldquo;Try the demo&rdquo; on any build to run it with sample data.
          </p>
          <div className="mt-6 flex justify-center">
            <DemoButton demoId="speed-to-lead" label="Try the Speed to Lead demo" />
          </div>
        </motion.div>
      </PageHero>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="sticky top-16 lg:top-[6.5rem] z-30 -mx-4 px-4 sm:mx-0 sm:px-0 py-3 bg-background/85 backdrop-blur-xl border-b border-border">
            <div className="flex flex-col lg:flex-row gap-3 lg:items-center">
              <IndustryTabs value={filter} onChange={setFilter} />
              <div className="relative lg:ml-auto lg:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search tools or tasks"
                  aria-label="Search projects"
                  className="w-full rounded-full border border-border bg-surface pl-9 pr-8 py-2 text-sm placeholder:text-muted focus:outline-none focus:border-primary/50"
                />
                {q && (
                  <button onClick={() => setQ("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"><X className="h-4 w-4" /></button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-10 space-y-16">
            {grouped
              ? grouped.map((g) => (
                  <div key={g.ind}>
                    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h2 className="text-2xl sm:text-3xl font-bold">{g.ind}</h2>
                      <button onClick={() => setFilter(g.ind)} className="text-sm text-primary-light hover:text-primary-hover shrink-0">Only show {g.ind}</button>
                    </div>
                    {renderGrid(g.items)}
                  </div>
                ))
              : list.length
              ? renderGrid(list)
              : (
                <div className="rounded-2xl border border-dashed border-border p-12 text-center">
                  <p className="text-lg font-semibold">Nothing here yet.</p>
                  <p className="mt-2 text-muted">That just means nobody asked. Tell us what eats your week and we will scope it.</p>
                  <Link href="/contact" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white">Tell us about it <ArrowRight className="h-4 w-4" /></Link>
                </div>
              )}
          </div>

          <div className="mt-16 rounded-2xl border border-border bg-surface p-8 text-center">
            <p className="text-lg font-semibold">Don&apos;t see your industry?</p>
            <p className="mt-2 text-muted max-w-2xl mx-auto">
              The same 4 problems show up everywhere: slow lead replies, a buried inbox, reports nobody has time for, and content that never ships. If your work is repetitive and eats 5+ hours a week, we can build it.
            </p>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
