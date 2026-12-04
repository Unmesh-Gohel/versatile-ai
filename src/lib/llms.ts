/**
 * Plain text summaries of the site for AI assistants (the llms.txt convention, https://llmstxt.org).
 * Built from the same content files as the pages, so it never drifts from the site.
 */
import { FOUNDER, SITE_CONFIG } from "@/lib/constants";
import { SERVICES } from "@/content/services";
import { PROJECTS } from "@/content/projects";
import { sortedPosts, type Block } from "@/content/posts";
import { FAQS } from "@/content/faq";

const U = SITE_CONFIG.url;
const { locality, region } = SITE_CONFIG.address;

function header() {
  return [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${SITE_CONFIG.name} is an AI automation agency based in ${locality}, ${region} that works with growing businesses across the United States, usually 5 to 50 people. We find the repeat work that eats 5+ hours a week and build AI systems that do it, on the tools the business already uses. Founder built by ${FOUNDER.name}.`,
    "",
    "Key facts:",
    `- Website: ${U}`,
    `- Founder: ${FOUNDER.name} (${U}/about), ${FOUNDER.linkedin}`,
    `- Location: ${locality}, ${region}, USA. Serves clients across the US, remotely.`,
    `- Contact: ${SITE_CONFIG.email}, ${SITE_CONFIG.phone}, ${U}/contact`,
    "- Pricing: fixed price per build, quoted after a free 30 minute audit. No public price list.",
    "- Builds on: CRMs (incl. GoHighLevel), Google Workspace, Microsoft 365, phone systems, Claude, ChatGPT and Copilot.",
    "",
  ];
}

function services() {
  return ["## Services", "", ...SERVICES.map((s) => `- ${s.name}: ${s.headline} ${s.does.join(". ")}.`), ""];
}

function pages() {
  return [
    "## Main pages",
    "",
    `- [Home](${U}/): What we automate and a free audit offer`,
    `- [Portfolio](${U}/portfolio): AI automation systems we have built and tested, by industry`,
    `- [Blog](${U}/blog): How AI automation systems work, with the cost math`,
    `- [About](${U}/about): About founder ${FOUNDER.name}`,
    `- [Contact](${U}/contact): Book a free 30 minute automation audit`,
    "",
  ];
}

function blogIndex() {
  return ["## Blog posts", "", ...sortedPosts().map((p) => `- [${p.title}](${U}/blog/${p.slug}): ${p.excerpt}`), ""];
}

function portfolio() {
  return [
    "## Portfolio (built and tested systems, not client case studies)",
    "",
    ...PROJECTS.map((p) => `- ${p.title} (${p.industry}, ${p.status}): ${p.oneLiner}`),
    "",
  ];
}

function faq() {
  return ["## FAQ", "", ...FAQS.flatMap((f) => [`### ${f.q}`, "", f.a, ""])];
}

export function llmsTxt() {
  return [
    ...header(),
    ...services(),
    ...pages(),
    ...portfolio(),
    ...blogIndex(),
    ...faq(),
    "## Optional",
    "",
    `- [Full text of every blog post](${U}/llms-full.txt)`,
    `- [Privacy Policy](${U}/privacy)`,
    `- [Terms](${U}/terms)`,
    "",
  ].join("\n");
}

function blockText(b: Block) {
  switch (b.type) {
    case "h2":
      return `### ${b.text}`;
    case "p":
      return b.text;
    case "quote":
      return `> ${b.text}`;
    case "list":
      return b.items.map((x) => `- ${x}`).join("\n");
    case "steps":
      return b.items.map((x, i) => `${i + 1}. ${x}`).join("\n");
  }
}

export function llmsFullTxt() {
  const posts = sortedPosts().flatMap((p) => [
    `## ${p.title}`,
    "",
    `URL: ${U}/blog/${p.slug}`,
    `Author: ${FOUNDER.name} · Published: ${p.date} · Topic: ${p.category}`,
    "",
    p.excerpt,
    "",
    ...p.body.map(blockText).flatMap((t) => [t, ""]),
    ...(p.sources?.length ? ["Sources:", ...p.sources.map((s) => `- ${s.label}${s.url ? ` (${s.url})` : ""}`), ""] : []),
  ]);
  return [...header(), ...services(), ...faq(), "# Blog posts (full text)", "", ...posts].join("\n");
}
