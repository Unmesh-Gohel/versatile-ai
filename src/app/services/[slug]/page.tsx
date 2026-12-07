import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTA from "@/components/sections/CTA";
import { SERVICES, OFFERS } from "@/content/services";
import { SERVICE_DETAILS, getServiceDetail } from "@/content/serviceDetails";
import { getPost } from "@/content/posts";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, ldJson, serviceSchema } from "@/lib/schema";
import { formatUsd } from "@/lib/utils";

export function generateStaticParams() {
  return SERVICE_DETAILS.map((d) => ({ slug: d.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = getServiceDetail(slug);
  if (!d) return {};
  return pageMeta({ title: d.seoTitle, description: d.metaDescription, path: `/services/${d.id}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getServiceDetail(slug);
  const s = SERVICES.find((x) => x.id === slug);
  if (!d || !s) notFound();

  const offer = OFFERS.find((o) => o.id === d.tier)!;
  const posts = d.relatedPosts.map(getPost).filter((p) => p !== undefined);
  const others = SERVICES.filter((x) => x.id !== s.id);

  return (
    <div className="pt-24">
      {serviceSchema(s.name, d).map((g, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={ldJson(g)} />
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(faqSchema(d.faqs))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.name, path: `/services/${s.id}` },
          ]),
        )}
      />

      <PageHero className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"><ArrowLeft className="h-4 w-4" /> All services</Link>
          <div className="mt-6"><span className="rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary-light">{s.name}</span></div>
          <h1 className="mt-5 text-3xl sm:text-5xl font-bold tracking-tight leading-tight">{s.headline}</h1>
          <p className="mt-5 text-lg text-muted-light">{s.pain}</p>
        </div>
      </PageHero>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-16 prose-va">
        {/* Answer block: the question and a short, quotable answer, first thing on the page. */}
        <section className="rounded-2xl border border-primary/30 bg-primary/5 p-6" aria-labelledby="answer">
          <h2 id="answer" className="!mt-0">{d.question}</h2>
          <p className="!text-lg !text-foreground !mb-0">{d.answer}</p>
        </section>

        <h2>Who it is for</h2>
        <ul className="my-5 space-y-2">
          {d.whoFor.map((x) => (
            <li key={x} className="flex gap-3 text-muted-light text-[1.05rem]"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" />{x}</li>
          ))}
        </ul>

        <h2>How {d.term} works</h2>
        <ol className="my-6 space-y-3">
          {d.steps.map((x, i) => (
            <li key={x} className="flex gap-4 rounded-xl border border-border bg-surface/60 p-4 text-[1.05rem] text-muted-light">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/15 text-sm font-bold text-primary-light">{i + 1}</span>
              <span className="pt-0.5">{x}</span>
            </li>
          ))}
        </ol>

        <h2>What it connects to</h2>
        <ul className="my-4 flex flex-wrap gap-2">
          {d.connects.map((c) => (
            <li key={c} className="rounded-full border border-border bg-surface/60 px-3 py-1 text-sm text-muted-light">{c}</li>
          ))}
        </ul>
        <p>Everything runs in your own accounts, so you own it.</p>

        {d.stats && d.stats.length > 0 && (
          <>
            <h2>Why it matters</h2>
            <ul className="my-5 space-y-3">
              {d.stats.map((st) => (
                <li key={st.text} className="text-muted-light text-[1.05rem]">
                  {st.text}{" "}
                  <a href={st.url} target="_blank" rel="noopener noreferrer" className="text-sm text-muted underline hover:text-foreground">Source: {st.source}</a>
                </li>
              ))}
            </ul>
          </>
        )}

        <h2>How much does {d.term} cost?</h2>
        <p>
          Usually from <strong>{formatUsd(offer.price)}</strong>, fixed price. {d.scopeNote} You get the exact price and the payback math after a free 30 minute audit, before any work starts.
        </p>
        <div className="my-6 grid gap-3 sm:grid-cols-3">
          {OFFERS.map((o) => (
            <div key={o.id} className={`rounded-xl border p-4 ${o.id === d.tier ? "border-primary bg-primary/5" : "border-border bg-surface/60"}`}>
              <div className="text-sm font-semibold text-foreground">{o.name}</div>
              <div className="mt-1 text-xl font-bold text-foreground whitespace-nowrap">from {formatUsd(o.price)}</div>
              <div className="mt-1 text-sm text-muted">{o.tagline}</div>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted"><strong className="text-foreground">Example math:</strong> {d.math} Your numbers will differ. We work them out with you on the audit.</p>

        <h2>Questions people ask</h2>
        <div className="mt-4 space-y-5">
          {d.faqs.map((f) => (
            <div key={f.q}>
              <h3 className="text-lg font-semibold text-foreground">{f.q}</h3>
              <p className="!mt-2">{f.a}</p>
              {f.link && <Link href={f.link.href} className="text-sm font-semibold text-primary hover:underline">{f.link.label}</Link>}
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-accent/10 p-6 flex flex-col sm:flex-row gap-5 sm:items-center">
          <div className="flex-1">
            <div className="font-bold text-lg text-foreground">Want this built for your business?</div>
            <div className="text-muted text-sm mt-1">Book a free 30 minute audit. You get a straight answer on whether it is worth automating, and a fixed price if it is.</div>
          </div>
          <Link href={`/contact?service=${s.id}`} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white">Book a free audit <ArrowRight className="h-4 w-4" /></Link>
        </div>

        {posts.length > 0 && (
          <>
            <h2>Read more</h2>
            <ul className="my-4 space-y-2">
              {posts.map((p) => (
                <li key={p.slug}><Link href={`/blog/${p.slug}`} className="font-semibold text-primary hover:underline">{p.title}</Link></li>
              ))}
            </ul>
          </>
        )}
        <p className="mt-6 text-sm text-muted">
          Other services: {others.map((o, i) => (
            <span key={o.id}>{i > 0 && ", "}<Link href={`/services/${o.id}`} className="hover:text-foreground underline-offset-2 hover:underline">{o.name}</Link></span>
          ))}.
        </p>
      </article>

      <CTA />
    </div>
  );
}
