"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTA from "@/components/sections/CTA";
import DemoPlayer from "@/components/demos/DemoPlayer";
import { DEMOS } from "@/components/demos/demos";
import { PROJECTS } from "@/content/projects";
import { pageHeroTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function DemosContent() {
  const [id, setId] = useState(DEMOS[0].id);
  const demo = DEMOS.find((d) => d.id === id) ?? DEMOS[0];
  const project = PROJECTS.find((p) => p.slug === demo.id);

  // Deep link: /demos#inbox-triage
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      if (DEMOS.some((d) => d.id === h)) setId(h);
    };
    const t = setTimeout(fromHash, 0);
    window.addEventListener("hashchange", fromHash);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  const pick = (next: string) => {
    setId(next);
    history.replaceState(null, "", `#${next}`);
  };

  return (
    <div className="pt-24">
      <PageHero>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={pageHeroTransition}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 mb-4">
            Live demos
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Don&apos;t take our word for it. <span className="gradient-text">Press run.</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            {DEMOS.length} systems you can try right here. Change the inputs, press run, and watch every step the system takes. Same steps as the real build, with sample data.
          </p>
        </motion.div>
      </PageHero>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] [&>*]:min-w-0">
            <nav aria-label="Pick a demo" className="lg:sticky lg:top-28 self-start">
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 lg:mx-0 lg:px-0 lg:flex-col lg:overflow-visible">
                {DEMOS.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => pick(d.id)}
                    aria-current={d.id === id}
                    className={cn(
                      "shrink-0 rounded-xl border px-3.5 py-2 text-left text-sm font-medium transition-colors",
                      d.id === id ? "border-primary bg-primary text-white" : "border-border bg-surface text-muted-light hover:text-foreground hover:border-border-light"
                    )}
                  >
                    {d.title}
                  </button>
                ))}
              </div>
            </nav>

            <div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary-light">{project?.industry ?? "All industries"}</div>
                  <h2 className="mt-1 text-2xl sm:text-3xl font-bold">{demo.title}</h2>
                  {project && <p className="mt-2 text-muted max-w-2xl">{project.oneLiner}</p>}
                </div>
                <div className="flex flex-wrap gap-3">
                  {project && (
                    <Link href={`/portfolio#${project.slug}`} className="text-sm font-semibold text-primary-light hover:text-primary-hover">
                      How it&apos;s built
                    </Link>
                  )}
                  <Link
                    href={project ? `/contact?project=${project.slug}` : `/contact?service=${demo.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover px-4 py-2 text-sm font-semibold text-white"
                  >
                    Build this for me <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="mt-6">
                <DemoPlayer demo={demo} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
