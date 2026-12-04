"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { SITE_CONFIG } from "@/lib/constants";
import { pageHeroTransition, scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

const effectiveDate = "December 4, 2026";

const sections = [
  {
    id: "acceptance",
    title: "1. Agreeing to These Terms",
    content: [
      {
        text: `These terms cover your use of the ${SITE_CONFIG.name} website and services. By using the site, sending a form or working with us, you agree to them. If you do not agree, please do not use the site.`,
      },
    ],
  },
  {
    id: "services",
    title: "2. What We Do",
    content: [
      {
        text: "We build AI automation systems for businesses. The exact work, price and timing for any project are set in a separate written proposal or agreement. If that agreement says something different from these terms, the agreement wins.",
      },
    ],
  },
  {
    id: "demos-chat",
    title: "3. Demos, Chat Bot and Free Audit",
    content: [
      {
        subtitle: "Demos",
        text: "The demos on our site use sample data. They show what a system could do. They do not send real emails, texts or calls, and results on the page are examples, not promises.",
      },
      {
        subtitle: "Chat bot",
        text: "Our chat bot is AI. It can be wrong. It cannot give prices, make promises or sign you up for anything. For anything important, talk to us directly.",
      },
      {
        subtitle: "Free audit",
        text: "The free automation audit is a no-cost call to look at your work and see if automation fits. There is no obligation to buy anything.",
      },
    ],
  },
  {
    id: "sms",
    title: "4. Text Message (SMS) Terms",
    content: [
      {
        text: `If you give us your phone number and agree to get texts, ${SITE_CONFIG.name} may send you text messages about your request, appointments and projects. Agreeing to texts is never required to buy from us.`,
      },
      {
        text: "Message frequency varies. Message and data rates may apply. Reply STOP to stop getting texts at any time. Reply HELP for help, or email us. Carriers are not liable for delayed or undelivered messages.",
      },
      {
        text: "We do not share your phone number or text opt-in with anyone for their marketing. See our Privacy Policy for details.",
      },
    ],
  },
  {
    id: "use-of-site",
    title: "5. Using Our Site",
    content: [
      {
        text: "Please do not misuse the site. That means no spam through our forms, no trying to break in or overload the site, and no copying our content to pass off as your own.",
      },
    ],
  },
  {
    id: "ownership",
    title: "6. Who Owns What",
    content: [
      {
        subtitle: "Our site",
        text: "The text, design, demos and code on this site belong to Versatile AI.",
      },
      {
        subtitle: "Your project",
        text: "What you own in a project we build for you is set in your project agreement. You always keep ownership of your own business data.",
      },
    ],
  },
  {
    id: "ai",
    title: "7. About AI",
    content: [
      {
        text: "The systems we build use AI services from other companies. AI can make mistakes, so important outputs should be checked by a person. We are not responsible for changes to outside AI services, their prices or their uptime.",
      },
    ],
  },
  {
    id: "payment",
    title: "8. Payment",
    content: [
      {
        text: "Prices and payment terms are set in your proposal or agreement. All prices are in US dollars. We may pause work on accounts that are past due.",
      },
    ],
  },
  {
    id: "no-guarantees",
    title: "9. No Guarantees",
    content: [
      {
        text: "We work hard to get you results, but we cannot promise specific numbers like saved hours, revenue or leads. Estimates on our site, like the leak calculator, are rough guides. The site is provided \"as is\".",
      },
    ],
  },
  {
    id: "liability",
    title: "10. Limits on Liability",
    content: [
      {
        text: "To the extent the law allows, Versatile AI is not liable for indirect or lost-profit damages. Our total liability for any claim is limited to what you paid us for the work the claim is about.",
      },
    ],
  },
  {
    id: "governing-law",
    title: "11. Governing Law",
    content: [
      {
        text: "These terms follow the laws of New Jersey, USA. If we ever disagree, we will first try to sort it out in good faith for 30 days. If that does not work, any case will be handled in the courts of Middlesex County, New Jersey.",
      },
    ],
  },
  {
    id: "changes",
    title: "12. Changes to These Terms",
    content: [
      {
        text: "If we change these terms, we will post the new version here and update the date at the top.",
      },
    ],
  },
  {
    id: "contact",
    title: "13. Contact Us",
    content: [
      {
        text: "Questions about these terms? Reach us here:",
      },
      {
        text: `Versatile AI\nWoodbridge, NJ\nEmail: ${SITE_CONFIG.email}\nPhone: ${SITE_CONFIG.phone}`,
      },
    ],
  },
];

export default function TermsContent() {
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
              Terms and <span className="gradient-text">Conditions</span>
            </h1>
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
              The rules for using our site and working with us, in plain English.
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

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={scrollViewport}
            transition={{ ...scrollTransition, ease: scrollEase }}
            className="mt-16 pt-12 border-t border-border text-center"
          >
            <p className="text-sm text-muted">
              See also our{" "}
              <Link
                href="/privacy"
                className="text-primary hover:text-primary-hover transition-colors underline underline-offset-4"
              >
                Privacy Policy
              </Link>{" "}
              for information on how we handle your data.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
