"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/ui/PageHero";
import { SITE_CONFIG } from "@/lib/constants";
import { pageHeroTransition, scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

const effectiveDate = "December 4, 2026";

const sections = [
  {
    id: "summary",
    title: "1. The Short Version",
    content: [
      {
        text: "We collect only what we need to reply to you and do our work. We never sell your information. We never share your phone number or text message consent with anyone for their marketing. You can ask us to delete your information at any time.",
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "2. What We Collect",
    content: [
      {
        subtitle: "What you give us",
        text: "When you fill out a form on our site (like the contact form or the \"Build this for me\" form after a demo), we collect your name, your email, and your answers. If you give us your phone number or company name in a form, email or call, we collect that too.",
      },
      {
        subtitle: "Chat bot conversations",
        text: "If you use the chat bot on our site, we receive what you type so the bot can answer. The chat bot is run by an AI service. We do not ask for or need personal details in the chat.",
      },
      {
        subtitle: "Demos",
        text: "Our demos are previews. What you type into a demo is used to show you a sample result on the page. A demo does not send emails, texts or calls. Nothing from a demo reaches us unless you choose to send the \"Build this for me\" form.",
      },
      {
        subtitle: "Basic site data",
        text: "Like most websites, our hosting provider records basic technical data such as your IP address, browser type and the pages you visit. We use this to keep the site working and secure.",
      },
    ],
  },
  {
    id: "how-we-use",
    title: "3. How We Use It",
    content: [
      {
        text: "To reply to you and book calls. To send you the information you asked for, like your free audit. To follow up about a project you asked us about. To keep our site and services working and safe. To meet legal requirements.",
      },
      {
        text: "We do not use your information to train AI models.",
      },
    ],
  },
  {
    id: "crm",
    title: "4. Where Your Information Is Stored",
    content: [
      {
        text: "When you send a form, your details go into our customer system, GoHighLevel (also called HighLevel or LeadConnector). That is where we keep track of who we are talking to and send our replies from. GoHighLevel only uses this information to provide its service to us.",
      },
    ],
  },
  {
    id: "sms",
    title: "5. Text Messages (SMS)",
    content: [
      {
        text: "If you give us your phone number and agree to get texts from us, we may text you about your request, your appointment or your project. Message frequency varies. Message and data rates may apply.",
      },
      {
        text: "Reply STOP to any message to stop getting texts. Reply HELP for help, or email us.",
      },
      {
        text: "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging opt-in data and consent will not be shared with any third parties. This is true even where other parts of this policy talk about sharing.",
      },
    ],
  },
  {
    id: "how-we-share",
    title: "6. Who We Share It With",
    content: [
      {
        text: "We never sell your information. We only share it with the service providers we need to run our business, and only so they can do that job for us:",
      },
      {
        text: "GoHighLevel, our customer system and email tool.\nOur website host.\nThe AI service that runs our chat bot.\nEmail and calendar tools we use to reply and book calls.",
      },
      {
        text: "We may also share information if the law requires it, or if we sell or merge the business. Phone numbers and text message consent are never shared for anyone's marketing (see section 5).",
      },
    ],
  },
  {
    id: "data-retention",
    title: "7. How Long We Keep It",
    content: [
      {
        text: "We keep your information for as long as we are talking or working together, and for a reasonable time after that for our records. Ask us to delete it and we will, unless the law says we must keep it.",
      },
    ],
  },
  {
    id: "your-rights",
    title: "8. Your Choices",
    content: [
      {
        text: "You can ask us to show you, fix or delete the information we have about you. You can stop our emails by using the unsubscribe link in any email. You can stop our texts by replying STOP.",
      },
      {
        text: `To make a request, email ${SITE_CONFIG.email}. We will answer within 30 days.`,
      },
    ],
  },
  {
    id: "data-security",
    title: "9. Keeping It Safe",
    content: [
      {
        text: "We use trusted tools with secure connections and limit who can see your information. No system is perfect, so we cannot promise 100% security, but we work to protect your data.",
      },
    ],
  },
  {
    id: "childrens-privacy",
    title: "10. Children",
    content: [
      {
        text: "Our site and services are for businesses. We do not knowingly collect information from anyone under 18.",
      },
    ],
  },
  {
    id: "changes",
    title: "11. Changes to This Policy",
    content: [
      {
        text: "If we change this policy, we will post the new version here and update the date at the top.",
      },
    ],
  },
  {
    id: "contact",
    title: "12. Contact Us",
    content: [
      {
        text: "Questions about this policy or your information? Reach us here:",
      },
      {
        text: `Versatile AI\nWoodbridge, NJ\nEmail: ${SITE_CONFIG.email}\nPhone: ${SITE_CONFIG.phone}`,
      },
    ],
  },
];

export default function PrivacyContent() {
  return (
    <div className="pt-24">
      <PageHero>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={pageHeroTransition}
        >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 mb-4">
              Legal
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Privacy <span className="gradient-text">Policy</span>
            </h1>
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
              Plain English. What we collect, why, and how to get it deleted.
            </p>
            <p className="mt-3 text-sm text-muted">
              Effective Date: {effectiveDate}
            </p>
        </motion.div>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.nav
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={scrollViewport}
            transition={{ ...scrollTransition, ease: scrollEase }}
            className="mb-16 rounded-2xl border border-border bg-surface/60 p-6"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-light mb-4">
              Table of Contents
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-sm text-muted hover:text-primary transition-colors"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </motion.nav>

          <div className="space-y-16">
            {sections.map((section, i) => (
              <motion.div
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={scrollViewport}
                transition={{ ...scrollTransition, delay: i * 0.03, ease: scrollEase }}
                className="scroll-mt-32"
              >
                <h2 className="text-2xl font-bold mb-6">{section.title}</h2>
                <div className="space-y-4">
                  {section.content.map((block, j) => (
                    <div key={j}>
                      {"subtitle" in block && block.subtitle ? (
                        <h3 className="text-lg font-semibold text-muted-light mb-2">
                          {block.subtitle}
                        </h3>
                      ) : null}
                      <p className="text-muted leading-relaxed whitespace-pre-line">
                        {block.text}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
