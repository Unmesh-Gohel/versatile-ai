"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CTA from "@/components/sections/CTA";
import PageHero from "@/components/ui/PageHero";
import { BLOG_POSTS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { pageHeroTransition, scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

export default function BlogContent() {
  return (
    <div className="pt-24">
      <PageHero>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={pageHeroTransition}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 mb-4">
              Blog
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Insights & <span className="gradient-text">Resources</span>
            </h1>
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
              Stay ahead of the curve with insights on AI automation, business intelligence, and the future of work.
            </p>
        </motion.div>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="Latest Posts" title="From Our Blog" />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post, i) => (
              <motion.article key={post.slug} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={scrollViewport} transition={{ ...scrollTransition, delay: i * 0.1, ease: scrollEase }} className="group flex flex-col rounded-2xl border border-border bg-surface/60 overflow-hidden card-hover">
                <div className="h-48 bg-gradient-to-br from-primary/20 via-surface-light to-accent/20 flex items-center justify-center">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-sm text-muted leading-relaxed flex-1">{post.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-4 text-xs text-muted">
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(post.date)}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{post.readTime}</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-muted text-sm">More articles coming soon. Stay tuned!</p>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
