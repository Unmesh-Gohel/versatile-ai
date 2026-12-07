/**
 * schema.org structured data (JSON-LD). Helps Google and AI search tools understand
 * who we are, what we do and who wrote what. Only facts that are on the site go here.
 */
import { FOUNDER, SITE_CONFIG } from "@/lib/constants";
import { OFFERS, SERVICES } from "@/content/services";
import type { ServiceDetail } from "@/content/serviceDetails";
import type { Faq } from "@/content/faq";
import type { Post } from "@/content/posts";

const URL = SITE_CONFIG.url;
export const ORG_ID = `${URL}/#organization`;
export const PERSON_ID = `${URL}/#founder`;
export const WEBSITE_ID = `${URL}/#website`;

const address = {
  "@type": "PostalAddress",
  addressLocality: SITE_CONFIG.address.locality,
  addressRegion: SITE_CONFIG.address.region,
  addressCountry: SITE_CONFIG.address.country,
};

/** Site wide graph: the business, the founder and the website. Rendered once in the root layout. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        name: SITE_CONFIG.name,
        alternateName: "Versatile AI Solutions",
        url: URL,
        logo: `${URL}/logo.png`,
        image: `${URL}/opengraph-image`,
        description: SITE_CONFIG.description,
        slogan: SITE_CONFIG.tagline,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phone,
        address,
        areaServed: { "@type": "Country", name: "United States" },
        founder: { "@id": PERSON_ID },
        sameAs: [SITE_CONFIG.linkedin],
        knowsAbout: [
          "AI automation",
          "Workflow automation",
          "AI agents",
          "AI voice agents",
          "Speed to lead",
          "CRM automation",
          "GoHighLevel",
          "Lead generation automation",
          "Document AI",
          "Content automation",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AI automation services",
          itemListElement: SERVICES.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.name,
              url: `${URL}/services/${s.id}`,
              description: `${s.headline} ${s.does.join(". ")}.`,
              provider: { "@id": ORG_ID },
              areaServed: { "@type": "Country", name: "United States" },
            },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: FOUNDER.name,
        jobTitle: "Founder",
        worksFor: { "@id": ORG_ID },
        image: `${URL}${FOUNDER.imageSrc}`,
        url: `${URL}/about`,
        sameAs: [FOUNDER.linkedin],
        knowsAbout: ["AI automation", "Network engineering", "Workflow automation"],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: URL,
        name: SITE_CONFIG.name,
        inLanguage: "en-US",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${URL}${it.path}`,
    })),
  };
}

export function articleSchema(post: Post) {
  const url = `${URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "en-US",
    articleSection: post.category,
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    author: { "@id": PERSON_ID, "@type": "Person", name: FOUNDER.name, url: `${URL}/about` },
    publisher: { "@id": ORG_ID },
    ...(post.sources?.length
      ? { citation: post.sources.filter((s) => s.url).map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.url })) }
      : {}),
  };
}

/** One service page: the Service itself with its starting price, plus how it works as HowTo. */
export function serviceSchema(name: string, d: ServiceDetail) {
  const url = `${URL}/services/${d.id}`;
  const offer = OFFERS.find((o) => o.id === d.tier);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      serviceType: name,
      description: d.answer,
      url,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "United States" },
      ...(offer
        ? {
            offers: {
              "@type": "Offer",
              name: offer.name,
              priceCurrency: "USD",
              price: offer.price,
              priceSpecification: { "@type": "PriceSpecification", minPrice: offer.price, priceCurrency: "USD" },
              url: `${URL}/contact?service=${d.id}`,
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: `How ${name} works`,
      step: d.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, name: `Step ${i + 1}`, text })),
    },
  ];
}

/** Safe JSON for a <script type="application/ld+json"> tag (per the Next.js JSON-LD guide). */
export function ldJson(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
