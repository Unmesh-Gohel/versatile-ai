"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check, Gift, Sparkles, Timer } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/icons";
import SectionHeading from "@/components/ui/SectionHeading";
import { OFFERS } from "@/content/services";
import { FOUNDER, SITE_CONFIG } from "@/lib/constants";
import { scrollViewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Thin promo bar under the hero. Rotates through offers. */
export function PromoTicker() {
  const items = [
    "Free 30 minute automation audit",
    "One clear quote before any work starts",
    "Founder built, no junior hand offs",
    "Works with GoHighLevel, HubSpot, Google and Microsoft 365",
    "Claude, OpenAI and Copilot, picked for the job",
    "Nothing sends without a human OK unless you want it to",
  ];
  const row = [...items, ...items];
  return (
    <div className="relative border-y border-border bg-surface overflow-hidden" aria-label="Highlights">
      <div className="flex w-max gap-10 py-3 animate-marquee motion-reduce:animate-none">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-2 text-sm text-muted-light whitespace-nowrap">
            <Sparkles className="h-4 w-4 text-primary" /> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Big "ad" card for the free audit. */
export function AuditAd() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={scrollViewport}
          className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/20 via-surface to-accent/20 p-8 sm:p-12 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center"
        >
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 text-amber-800 border border-amber-400/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              <Gift className="h-3.5 w-3.5" /> Free, no strings
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">Get a free automation audit.</h2>
            <p className="mt-3 text-lg text-muted-light max-w-xl">
              30 minutes on a call. We map your lead flow and ops, find the one leak costing you the most, and show you the payback math. You keep the plan whether you hire us or not.
            </p>
            <ul className="mt-5 grid sm:grid-cols-2 gap-2 text-sm text-muted-light">
              {["Your top 3 time sucks, ranked", "Hours and dollars lost each week", "Which tools you already pay for can fix it", "A clear quote if you want one"].map((t) => (
                <li key={t} className="flex gap-2"><Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-2xl border border-border bg-surface p-6 text-center">
            <Timer className="h-8 w-8 text-primary mx-auto" />
            <div className="mt-3 text-4xl font-bold">$0</div>
            <div className="mt-1 text-sm text-muted">30 minutes. No pitch deck. No pressure.</div>
            <Link href="/contact?offer=audit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary hover:bg-primary-hover px-6 py-3.5 font-semibold text-white transition-colors">
              Claim my audit <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/** Three build sizes. Pricing is quoted per project. */
export function Offers() {
  return (
    <section id="pricing" className="py-20 lg:py-28 scroll-mt-24 lg:scroll-mt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Ways to work together"
          title="Three ways to buy back your time"
          description="Every business is different, so every quote is too. Tell us what eats your week and we will send you a price and the payback math before you commit."
        />
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {OFFERS.map((o) => {
            const featured = "featured" in o && o.featured;
            return (
              <div
                key={o.id}
                className={cn(
                  "relative flex flex-col rounded-2xl border p-7 card-hover",
                  featured ? "border-primary bg-gradient-to-b from-primary/15 to-surface/60 shadow-xl shadow-primary/10" : "border-border bg-surface"
                )}
              >
                {featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">Recommended</span>
                )}
                <div className="text-sm font-semibold text-primary-light">{o.name}</div>
                <div className="mt-2 text-2xl font-bold">Contact us for pricing</div>
                <div className="mt-2 font-medium">{o.tagline}</div>
                <p className="mt-3 text-sm text-muted"><b className="text-muted-light">Best if:</b> {o.for}</p>
                <ul className="mt-6 space-y-3 text-sm flex-1">
                  {o.includes.map((x) => (
                    <li key={x} className="flex gap-2"><Check className="h-4 w-4 text-primary-light mt-0.5 shrink-0" />{x}</li>
                  ))}
                </ul>
                <Link
                  href={`/contact?plan=${o.id}`}
                  className={cn(
                    "mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors",
                    featured ? "bg-primary hover:bg-primary-hover text-white" : "border border-border-light hover:bg-surface-light"
                  )}
                >
                  {o.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-center text-sm text-muted">Not sure which one? Take the free audit. We will tell you, even if the answer is &ldquo;don&apos;t automate this yet.&rdquo;</p>
      </div>
    </section>
  );
}

/** Founder + LinkedIn follow ad. */
export function FounderAd() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-10 grid md:grid-cols-[auto_1fr_auto] gap-6 sm:gap-8 items-center">
          <Image src={FOUNDER.imageSrc} alt={FOUNDER.imageAlt} width={112} height={112} className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl object-cover border border-border" />
          <div>
            <div className="text-sm text-primary-light font-semibold">You work with the person who builds it</div>
            <h3 className="mt-1 text-2xl font-semibold">{FOUNDER.name} - Founder</h3>
            <p className="mt-2 text-muted max-w-2xl">
              Unmesh posts the systems we build on LinkedIn. The prompts, the n8n flows, the cost math. No fluff.
            </p>
          </div>
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0a66c2] hover:bg-[#004182] px-6 py-3 text-sm font-semibold text-white transition-colors"
          >
            <LinkedInIcon className="h-4 w-4" /> Follow on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
