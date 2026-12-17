import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTA from "@/components/sections/CTA";
import { LinkedInIcon } from "@/components/ui/icons";
import { POSTS, getPost, readTime, sortedPosts, type Block } from "@/content/posts";
import { SITE_CONFIG } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, faqSchema, ldJson } from "@/lib/schema";
import { SERVICE_DETAILS } from "@/content/serviceDetails";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMeta({
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
  });
}

function Render({ b }: { b: Block }) {
  switch (b.type) {
    case "h2":
      return <h2>{b.text}</h2>;
    case "p":
      return <p>{b.text}</p>;
    case "quote":
      return (
        <blockquote className="my-8 rounded-2xl border-l-4 border-primary bg-primary/5 px-6 py-5 text-xl font-semibold leading-snug text-foreground">
          {b.text}
        </blockquote>
      );
    case "list":
      return (
        <ul className="my-5 space-y-2">
          {b.items.map((x) => (
            <li key={x} className="flex gap-3 text-muted-light text-[1.05rem]"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{x}</li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="my-6 space-y-3">
          {b.items.map((x, i) => (
            <li key={x} className="flex gap-4 rounded-xl border border-border bg-surface p-4 text-[1.05rem] text-muted-light">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/15 text-sm font-bold text-primary-light">{i + 1}</span>
              <span className="pt-0.5">{x}</span>
            </li>
          ))}
        </ol>
      );
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const all = sortedPosts();
  const idx = all.findIndex((p) => p.slug === slug);
  const next = all[(idx + 1) % all.length];
  const service = SERVICE_DETAILS.find((d) => d.relatedPosts[0] === post.slug) ?? SERVICE_DETAILS.find((d) => d.relatedPosts.includes(post.slug));
  const related = all.filter((p) => p.category === post.category && p.slug !== slug).slice(0, 2);

  return (
    <div className="pt-16 lg:pt-[6.5rem]">
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(articleSchema(post))} />
      {post.faqs && post.faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(faqSchema(post.faqs))} />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        )}
      />
      <PageHero className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"><ArrowLeft className="h-4 w-4" /> All posts</Link>
          <div className="mt-6"><span className="rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary-light">{post.category}</span></div>
          <h1 className="mt-5 text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-tight text-balance">{post.title}</h1>
          <div className="mt-5 flex items-center justify-center gap-4 text-sm text-muted">
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /><time dateTime={post.date}>{formatDate(post.date)}</time></span>
            {post.updated && post.updated !== post.date && (
              <span>Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></span>
            )}
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{readTime(post)}</span>
            <span>by <Link href="/about" rel="author" className="underline-offset-2 hover:underline hover:text-foreground">Unmesh Gohel</Link></span>
          </div>
        </div>
      </PageHero>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-16 prose-va">
        {post.question && post.answer ? (
          <section className="rounded-2xl border border-primary/30 bg-primary/5 p-6 mb-8" aria-labelledby="short-answer">
            <div className="text-xs font-semibold text-primary-light">Short answer</div>
            <h2 id="short-answer" className="!mt-1 !text-xl">{post.question}</h2>
            <p className="!text-lg !text-foreground !mb-0">{post.answer}</p>
          </section>
        ) : (
          <p className="!text-xl !text-foreground font-medium">{post.excerpt}</p>
        )}
        {post.body.map((b, i) => (
          <Render key={i} b={b} />
        ))}

        {post.faqs && post.faqs.length > 0 && (
          <>
            <h2>Questions people ask</h2>
            <div className="mt-4 space-y-5">
              {post.faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-lg font-semibold text-foreground">{f.q}</h3>
                  <p className="!mt-2">{f.a}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {service && (
          <p className="mt-8 text-muted">
            Want this built? See how{" "}
            <Link href={`/services/${service.id}`} className="font-semibold text-primary hover:underline">{service.term}</Link>{" "}
            works.
          </p>
        )}

        {post.keyword && (
          <div className="mt-12 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-accent/10 p-6 flex flex-col sm:flex-row gap-5 sm:items-center">
            <div className="flex-1">
              <div className="font-bold text-lg text-foreground">Want this built for your business?</div>
              <div className="text-muted text-sm mt-1">Book a free 30 minute audit and we will show you how it would work with your tools. Or follow along on LinkedIn for more builds.</div>
            </div>
            <div className="flex gap-2 shrink-0">
              <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#0a66c2] px-4 py-2.5 text-sm font-semibold text-white"><LinkedInIcon className="h-4 w-4" /> LinkedIn</a>
              <Link href={`/contact?post=${post.slug}`} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white">Book a call</Link>
            </div>
          </div>
        )}

        {post.sources && post.sources.length > 0 && (
          <div className="mt-10 border-t border-border pt-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">Sources</div>
            <ul className="space-y-1 text-sm text-muted">
              {post.sources.map((s) => (
                <li key={s.label}>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">{s.label}</a> : s.label}</li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-10 text-sm text-muted">
          Want to see how this works in a real build?{" "}
          <Link href="/portfolio" className="font-semibold text-primary hover:underline">See AI automation examples by industry</Link>{" "}
          or read the <Link href="/#faq" className="font-semibold text-primary hover:underline">AI automation FAQ</Link>.
        </p>
      </article>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid sm:grid-cols-2 gap-4">
          {(related.length ? related : [next]).map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group rounded-2xl border border-border bg-surface p-5 card-hover">
              <div className="text-xs text-muted">{related.length ? "Related" : "Next post"} · {p.category}</div>
              <div className="mt-1 font-semibold group-hover:text-primary-light">{p.title}</div>
              <ArrowRight className="mt-3 h-4 w-4 text-primary" />
            </Link>
          ))}
        </div>
      </section>

      <CTA />
    </div>
  );
}
