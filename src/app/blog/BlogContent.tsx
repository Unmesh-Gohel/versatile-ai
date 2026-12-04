"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import CTA from "@/components/sections/CTA";
import PageHero from "@/components/ui/PageHero";
import { LinkedInIcon } from "@/components/ui/icons";
import { CATEGORIES, readTime, sortedPosts, type Category } from "@/content/posts";
import { SITE_CONFIG } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { pageHeroTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

const GRADIENTS: Record<Category, string> = {
  Sales: "from-primary/40 to-secondary/20",
  "Voice Agents": "from-rose-500/30 to-accent/20",
  Content: "from-accent/40 to-primary/20",
  Operations: "from-emerald-500/30 to-secondary/20",
  "Lead Gen": "from-amber-500/30 to-primary/20",
};

export default function BlogContent() {
  const all = sortedPosts();
  const [cat, setCat] = useState<"All" | Category>("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return all.filter((p) => (cat === "All" || p.category === cat) && (!t || (p.title + " " + p.excerpt).toLowerCase().includes(t)));
  }, [all, cat, q]);

  const [featured, ...rest] = list;

  return (
    <div className="pt-24">
      <PageHero>
        <motion.div initial={{ opacity: 1, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={pageHeroTransition}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 mb-4">
            Blog
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            The builds, <span className="gradient-text">step by step.</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            How each AI automation system works, what it costs to run, and where most people get it wrong. Written for owners, not engineers.
          </p>
        </motion.div>
      </PageHero>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-3 md:items-center">
            <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter by topic">
              {(["All", ...CATEGORIES] as const).map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={cat === c}
                  onClick={() => setCat(c)}
                  className={cn("shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors", cat === c ? "bg-primary border-primary text-white" : "border-border text-muted hover:text-foreground")}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative md:ml-auto md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search posts" aria-label="Search posts" className="w-full rounded-full border border-border bg-surface pl-9 pr-4 py-2 text-sm placeholder:text-muted focus:outline-none focus:border-primary/50" />
            </div>
          </div>

          {featured ? (
            <>
              <Link href={`/blog/${featured.slug}`} className="group mt-10 grid md:grid-cols-2 gap-0 overflow-hidden rounded-3xl border border-border bg-surface/60 card-hover">
                <div className={cn("relative min-h-56 bg-gradient-to-br p-8 flex items-end", GRADIENTS[featured.category])}>
                  <div className="absolute inset-0 hero-grid opacity-60" />
                  <p className="relative text-2xl sm:text-3xl font-bold leading-tight">&ldquo;{featured.excerpt.split(".")[0]}.&rdquo;</p>
                </div>
                <div className="p-8 flex flex-col">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary-light">Latest · {featured.category}</span>
                  <h2 className="mt-3 text-2xl sm:text-3xl font-bold group-hover:text-primary-light transition-colors">{featured.title}</h2>
                  <p className="mt-3 text-muted flex-1">{featured.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between text-sm text-muted">
                    <span className="flex items-center gap-3"><Calendar className="h-4 w-4" />{formatDate(featured.date)} <Clock className="h-4 w-4" />{readTime(featured)}</span>
                    <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              <motion.div layout className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {rest.map((post) => (
                    <motion.div key={post.slug} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col rounded-3xl border border-border bg-surface/60 overflow-hidden card-hover">
                        <div className={cn("h-2 bg-gradient-to-r", GRADIENTS[post.category])} />
                        <div className="flex flex-col flex-1 p-6">
                          <span className="self-start rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary-light">{post.category}</span>
                          <h3 className="mt-4 text-lg font-bold leading-snug group-hover:text-primary-light transition-colors">{post.title}</h3>
                          <p className="mt-2 text-sm text-muted leading-relaxed flex-1">{post.excerpt}</p>
                          <div className="mt-5 pt-4 border-t border-border flex items-center gap-4 text-xs text-muted">
                            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(post.date)}</span>
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{readTime(post)}</span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          ) : (
            <p className="mt-16 text-center text-muted">No posts match that. Try another topic.</p>
          )}

          <div className="mt-16 rounded-3xl border border-border bg-surface/50 p-8 flex flex-col md:flex-row items-center gap-6 justify-between">
            <div>
              <p className="text-lg font-semibold">New builds go up on LinkedIn first</p>
              <p className="text-muted">See how each system works, what it costs to run, and where it breaks.</p>
            </div>
            <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#0a66c2] hover:bg-[#004182] px-6 py-3 text-sm font-semibold text-white">
              <LinkedInIcon className="h-4 w-4" /> Follow Unmesh
            </a>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
