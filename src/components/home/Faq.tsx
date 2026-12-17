import Link from "next/link";
import { ChevronDown } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { FAQS } from "@/content/faq";
import { faqSchema, ldJson } from "@/lib/schema";

/**
 * Answer-first FAQ. Plain <details> so it works with no JavaScript, and every answer is in the
 * HTML for search engines and AI tools. The same content is marked up as FAQPage schema.
 */
export default function Faq() {
  return (
    <section id="faq" className="py-20 lg:py-28 scroll-mt-24 lg:scroll-mt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(faqSchema(FAQS))} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="FAQ"
          title="AI automation questions, straight answers"
          description="What owners ask us before they book an audit."
        />
        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-border bg-surface px-5 py-4 open:bg-surface"
              {...(i === 0 ? { open: true } : {})}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                <h3 className="text-base sm:text-lg">{f.q}</h3>
                <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="mt-3 text-muted-light leading-relaxed">{f.a}</p>
              {f.link && (
                <Link href={f.link.href} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                  {f.link.label}
                </Link>
              )}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
