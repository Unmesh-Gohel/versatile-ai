/**
 * Answer-style FAQ. Shown on the home page, marked up as FAQPage schema, and listed in /llms.txt.
 * Each answer opens with a one or two sentence direct answer, so search engines and AI tools
 * can quote it as is.
 *
 * Rules: plain words, no em-dashes, no prices, no timelines, no client claims.
 */

export type Faq = {
  q: string;
  a: string;
  /** Optional link to read more on the site. */
  link?: { href: string; label: string };
};

export const FAQS: Faq[] = [
  {
    q: "What does an AI automation agency do?",
    a: "An AI automation agency finds the repeat work your team does by hand and builds systems that do it for them. That means things like replying to new leads, answering the phone after hours, sorting a shared inbox, writing status reports and drafting content. Versatile AI builds these systems on the tools you already use and hands them over in your own accounts.",
    link: { href: "/portfolio", label: "See systems we have built" },
  },
  {
    q: "Who is Versatile AI for?",
    a: "We work with growing US businesses, usually 5 to 50 people, where the owner or a few key people are stuck doing the same manual work every week. We build for professional services firms, B2B services, real estate, construction and trades, education, content and media, financial services and ecommerce businesses.",
  },
  {
    q: "Which tasks should a small business automate first?",
    a: "Start with work that passes four tests: it repeats, it takes 5 or more hours a week, it is easy to get wrong, and it grows as you grow. Lead follow up, missed calls, inbox triage, status reports and content repurposing usually pass all four. We check this on a free 30 minute audit.",
    link: { href: "/blog/automate-before-you-hire", label: "Read: automate before you hire" },
  },
  {
    q: "How much does AI automation cost?",
    a: "Every build gets a fixed price after a free audit. You see the cost and the payback math before we start, and if a task is not worth automating we will tell you. Contact us for pricing on your project.",
    link: { href: "/contact?offer=audit", label: "Book a free audit" },
  },
  {
    q: "What is the difference between an automation and an AI agent?",
    a: "An automation follows fixed steps, like copying a form into your CRM. An AI agent can read, decide and write, like scoring a lead, summarizing an email or drafting a reply. Most good systems mix both: AI handles the messy part and fixed rules handle the rest, with a human approving anything important.",
  },
  {
    q: "Do I need to buy new software?",
    a: "Usually not. We build on the tools you already pay for, such as your CRM, Google Workspace, Microsoft 365, GoHighLevel, your phone system and AI tools like Claude or ChatGPT. Everything lives in your own accounts, so you own it.",
  },
  {
    q: "Do you train my team to use AI?",
    a: "Yes. Every Quick Win includes a hands on AI training for your team, recorded so new hires can watch it later. We teach on the tools you already use, like Claude, ChatGPT or Copilot, using your real work as the examples.",
  },
  {
    q: "What happens after the build is live?",
    a: "You can roll any build into a monthly care plan. We watch it, fix what breaks, make small changes as your business changes and check in with you each month. If you would rather run it yourself, you own everything and we hand it over.",
  },
  {
    q: "Will the AI send emails or texts without my OK?",
    a: "Only if you want it to. You decide what goes out on its own and what waits for a human. Many of our builds draft the reply or the post and a person hits send.",
  },
  {
    q: "Can an AI answer my business phone?",
    a: "Yes. An AI voice agent can pick up when you can't, ask your qualifying questions, book the call on your calendar and log a summary in your CRM. It is a good fit for businesses that miss calls after hours or while on a job.",
    link: { href: "/blog/after-hours-phone-agent", label: "Read: the after hours phone agent" },
  },
  {
    q: "Do you work with businesses outside New Jersey?",
    a: "Yes. Versatile AI is based in Woodbridge, New Jersey and works with businesses across the United States. Audits, builds and support all happen remotely.",
  },
  {
    q: "Who builds the systems?",
    a: "Unmesh Gohel, the founder, builds every system himself. He spent his career as a network engineer connecting systems and keeping them running. You talk to the person who builds your system, with no hand offs.",
    link: { href: "/about", label: "About Unmesh" },
  },
];
