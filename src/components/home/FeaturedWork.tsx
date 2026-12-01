import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Mockup from "@/components/mockups/Mockup";
import { PROJECTS } from "@/content/projects";
import { sortedPosts, readTime } from "@/content/posts";
import { formatDate } from "@/lib/utils";

const FEATURED = ["construction-field-reports", "pm-status-engine", "inbox-triage"];

export function FeaturedWork() {
  const items = FEATURED.map((s) => PROJECTS.find((p) => p.slug === s)!).filter(Boolean);
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading align="left" badge="Recent builds" title="Systems, not slide decks" description="Real builds with the cost math. Savings marked (est.) are estimates from each build's own numbers, not client results." />
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-primary-light font-semibold hover:text-primary-hover shrink-0">
            See all {PROJECTS.length} builds <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {items.map((p) => (
            <Link key={p.slug} href={`/portfolio#${p.slug}`} className="group flex min-w-0 flex-col rounded-3xl border border-border bg-surface/60 p-5 card-hover">
              <div className="pointer-events-none select-none min-w-0">
                <Mockup kind={p.mockup} />
              </div>
              <div className="mt-5 text-xs font-semibold uppercase tracking-wider text-primary-light">{p.industry}</div>
              <h3 className="mt-1 text-xl font-bold group-hover:text-primary-light transition-colors">{p.title}</h3>
              <p className="mt-2 text-sm text-muted flex-1">{p.oneLiner}</p>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4">
                {p.numbers.map((n) => (
                  <div key={n.label}>
                    <div className="text-sm font-bold">{n.value}</div>
                    <div className="text-[11px] text-muted leading-tight">{n.label}</div>
                  </div>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LatestPosts() {
  const posts = sortedPosts().slice(0, 3);
  return (
    <section className="py-24 lg:py-32 bg-surface/30 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading align="left" badge="From the blog" title="How the builds actually work" />
          <Link href="/blog" className="inline-flex items-center gap-2 text-primary-light font-semibold hover:text-primary-hover shrink-0">
            Read all posts <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group rounded-3xl border border-border bg-background/60 p-6 card-hover flex flex-col">
              <span className="self-start rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary-light">{p.category}</span>
              <h3 className="mt-4 text-lg font-bold leading-snug group-hover:text-primary-light transition-colors">{p.title}</h3>
              <p className="mt-2 text-sm text-muted flex-1">{p.excerpt}</p>
              <div className="mt-5 flex items-center gap-3 text-xs text-muted">
                <Calendar className="h-3.5 w-3.5" /> {formatDate(p.date)} · {readTime(p)}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
