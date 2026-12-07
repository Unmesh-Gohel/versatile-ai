import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTA from "@/components/sections/CTA";
import { OFFERS, SERVICES } from "@/content/services";
import { SERVICE_DETAILS } from "@/content/serviceDetails";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, ldJson } from "@/lib/schema";
import { formatUsd } from "@/lib/utils";
import type { Faq } from "@/content/faq";

export const metadata: Metadata = pageMeta({
  title: "AI Automation Services and Pricing for Small Businesses",
  description:
    "AI automation services for growing US businesses: speed to lead, AI voice agents, prospecting, inbox triage, ops reporting, field ops and content. Fixed prices from $1,000.",
  path: "/services",
});

const HUB_FAQS: Faq[] = [
  {
    q: "How much does AI automation cost for a small business?",
    a: `Versatile AI builds are fixed price. A Quick Win starts at ${formatUsd(OFFERS[0].price)}, a Business Workflow at ${formatUsd(OFFERS[1].price)}, and a Complete System at ${formatUsd(OFFERS[2].price)}. You get the exact price and the payback math after a free 30 minute audit, before any work starts.`,
  },
  {
    q: "Which AI automation should I start with?",
    a: "Start with the job that repeats, eats 5 or more hours a week, breaks when people get busy, and grows as you grow. For most businesses that is lead follow up or missed calls.",
    link: { href: "/blog/automate-before-you-hire", label: "Read: the 4 Pillars Test" },
  },
  {
    q: "Are there monthly fees?",
    a: "The build is a one time fixed price. The tools and AI it runs on are billed to your own accounts, usually a few dollars to a few hundred dollars a month depending on volume.",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(faqSchema(HUB_FAQS))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]))}
      />
      <PageHero className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">AI automation services, fixed prices</h1>
          <p className="mt-5 text-lg text-muted-light">
            We find the work that eats 5+ hours a week and build a system that does it, on the tools you already use. Pick the bottleneck. We kill it.
          </p>
        </div>
      </PageHero>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid gap-4 sm:grid-cols-2">
          {SERVICES.map((s) => {
            const d = SERVICE_DETAILS.find((x) => x.id === s.id);
            return (
              <Link key={s.id} href={`/services/${s.id}`} className="group rounded-2xl border border-border bg-surface/60 p-6 card-hover">
                <div className="text-sm font-semibold text-primary-light">{s.name}</div>
                <h2 className="mt-2 text-xl font-bold text-foreground group-hover:text-primary-light">{s.headline}</h2>
                {d && <p className="mt-2 text-sm text-muted-light">{d.answer.split(". ")[0]}.</p>}
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">How it works and what it costs <ArrowRight className="h-4 w-4" /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-12" aria-labelledby="pricing">
        <h2 id="pricing" className="text-2xl sm:text-3xl font-bold tracking-tight">How much does AI automation cost?</h2>
        <p className="mt-3 max-w-3xl text-muted-light">{HUB_FAQS[0].a}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {OFFERS.map((o) => (
            <div key={o.id} className={`rounded-2xl border p-6 ${"featured" in o && o.featured ? "border-primary bg-primary/5" : "border-border bg-surface/60"}`}>
              <div className="font-semibold text-foreground">{o.name}</div>
              <div className="mt-1 text-3xl font-bold text-foreground whitespace-nowrap">from {formatUsd(o.price)}</div>
              <div className="mt-1 text-sm text-muted">{o.tagline}</div>
              <p className="mt-3 text-sm text-muted-light">{o.for}</p>
              <ul className="mt-4 space-y-2">
                {o.includes.map((x) => (
                  <li key={x} className="flex gap-2 text-sm text-muted-light"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-8">
        <h2 className="text-2xl font-bold tracking-tight">Questions people ask</h2>
        <div className="mt-6 space-y-6">
          {HUB_FAQS.map((f) => (
            <div key={f.q}>
              <h3 className="text-lg font-semibold text-foreground">{f.q}</h3>
              <p className="mt-2 text-muted-light">{f.a}</p>
              {f.link && <Link href={f.link.href} className="text-sm font-semibold text-primary hover:underline">{f.link.label}</Link>}
            </div>
          ))}
        </div>
      </section>

      <CTA />
    </div>
  );
}
