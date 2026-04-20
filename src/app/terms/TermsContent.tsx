"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { SITE_CONFIG } from "@/lib/constants";
import { pageHeroTransition, scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

const effectiveDate = "April 10, 2026";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: [
      {
        text: `By accessing or using the ${SITE_CONFIG.name} website (${SITE_CONFIG.url}) and any services provided by ${SITE_CONFIG.name} ("Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not access or use our website or Services. These Terms apply to all visitors, users, clients, and others who access or use our Services.`,
      },
    ],
  },
  {
    id: "services-description",
    title: "2. Description of Services",
    content: [
      {
        text: `${SITE_CONFIG.name} provides AI-powered automation solutions, including but not limited to: custom AI agent development, workflow and process automation, lead generation and qualification systems, email automation, content generation, voice agents, AI personal assistants, and custom AI integrations. The specific scope, deliverables, and terms of each engagement are defined in individual service agreements or statements of work between ${SITE_CONFIG.name} and the client.`,
      },
    ],
  },
  {
    id: "user-obligations",
    title: "3. User Obligations",
    content: [
      {
        text: "When using our website and Services, you agree to:",
      },
      {
        text: "Provide accurate and complete information when submitting inquiries or entering into service agreements. Use our Services only for lawful purposes and in compliance with all applicable laws and regulations. Not attempt to gain unauthorized access to our systems, networks, or data. Not use our Services to develop competing AI or automation products without our prior written consent. Not misrepresent your identity or affiliation when communicating with us. Not interfere with or disrupt the integrity or performance of our website or Services.",
      },
    ],
  },
  {
    id: "intellectual-property",
    title: "4. Intellectual Property",
    content: [
      {
        subtitle: "Our Property",
        text: `All content on the ${SITE_CONFIG.name} website — including text, graphics, logos, icons, images, software, and the underlying code — is the property of ${SITE_CONFIG.name} or its licensors and is protected by intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content on our site without our prior written permission.`,
      },
      {
        subtitle: "Client Deliverables",
        text: "Unless otherwise specified in a separate service agreement, upon full payment, clients receive a license to use the custom solutions, automations, and AI systems we build for them. The specific intellectual property terms — including ownership, licensing scope, and usage rights — are defined in individual client agreements.",
      },
      {
        subtitle: "Feedback",
        text: `Any feedback, suggestions, or ideas you provide regarding our Services may be used by ${SITE_CONFIG.name} without any obligation to you. By submitting feedback, you grant us a non-exclusive, royalty-free, perpetual, and irrevocable license to use, modify, and incorporate such feedback into our Services.`,
      },
    ],
  },
  {
    id: "ai-specific-terms",
    title: "5. AI-Specific Terms",
    content: [
      {
        subtitle: "AI-Generated Output",
        text: "Our Services may involve AI-generated content, responses, or decisions. While we strive for accuracy and quality, AI outputs may occasionally contain errors or inaccuracies. You acknowledge that AI-generated outputs should be reviewed by qualified humans before being used in critical business decisions, legal matters, or any context where errors could cause harm.",
      },
      {
        subtitle: "Third-Party AI Providers",
        text: "Our solutions may utilize third-party AI models and services (such as OpenAI, Anthropic, and others). Your use of our Services is also subject to the terms and acceptable use policies of these third-party providers. We are not responsible for changes in third-party AI provider terms, pricing, or availability.",
      },
      {
        subtitle: "Data Usage in AI Systems",
        text: `Any data you provide for use in AI systems we build will be handled in accordance with our Privacy Policy. We do not use client data to train AI models for other clients without explicit consent. You retain ownership of your business data at all times.`,
      },
    ],
  },
  {
    id: "payment",
    title: "6. Payment Terms",
    content: [
      {
        text: "Payment terms for our Services are defined in individual service agreements or proposals. Unless otherwise agreed in writing: all fees are quoted in US dollars, invoices are due upon receipt or as specified in your agreement, and late payments may incur interest at the rate of 1.5% per month or the maximum rate permitted by law, whichever is lower. We reserve the right to suspend Services for overdue accounts.",
      },
    ],
  },
  {
    id: "confidentiality",
    title: "7. Confidentiality",
    content: [
      {
        text: `Both parties agree to maintain the confidentiality of any proprietary or sensitive information exchanged during the course of our engagement. This includes, but is not limited to, business strategies, technical specifications, client data, and system architectures. Confidentiality obligations survive the termination of any service agreement for a period of two (2) years.`,
      },
    ],
  },
  {
    id: "warranties-disclaimers",
    title: "8. Warranties and Disclaimers",
    content: [
      {
        text: `Our website and Services are provided on an "as is" and "as available" basis. To the fullest extent permitted by law, ${SITE_CONFIG.name} disclaims all warranties, express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement.`,
      },
      {
        text: `We do not warrant that: our website or Services will be uninterrupted, error-free, or completely secure; the results obtained from using our Services will be accurate or reliable; or any defects in our Services will be corrected within a specific timeframe. While we use commercially reasonable efforts to deliver high-quality solutions, the nature of AI technology means that outputs and performance may vary.`,
      },
    ],
  },
  {
    id: "limitation-of-liability",
    title: "9. Limitation of Liability",
    content: [
      {
        text: `To the maximum extent permitted by applicable law, ${SITE_CONFIG.name}, its officers, directors, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, business opportunities, or goodwill, arising out of or in connection with your use of our website or Services.`,
      },
      {
        text: `Our total aggregate liability for any claims arising from or related to these Terms or our Services shall not exceed the total amount paid by you to ${SITE_CONFIG.name} during the twelve (12) months preceding the claim.`,
      },
    ],
  },
  {
    id: "indemnification",
    title: "10. Indemnification",
    content: [
      {
        text: `You agree to indemnify, defend, and hold harmless ${SITE_CONFIG.name} and its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses — including reasonable attorney's fees — arising out of or in any way connected with your use of our Services, your violation of these Terms, or your violation of any rights of a third party.`,
      },
    ],
  },
  {
    id: "termination",
    title: "11. Termination",
    content: [
      {
        text: `We may terminate or suspend your access to our website or Services immediately, without prior notice, for any reason, including if you breach these Terms. Upon termination, your right to use our Services will cease immediately. Provisions of these Terms that by their nature should survive termination shall survive, including intellectual property rights, disclaimers, indemnification, and limitations of liability.`,
      },
      {
        text: "Termination of specific service engagements is governed by the terms of individual client agreements.",
      },
    ],
  },
  {
    id: "governing-law",
    title: "12. Governing Law and Disputes",
    content: [
      {
        text: "These Terms are governed by and construed in accordance with the laws of the State of New Jersey, United States, without regard to its conflict of law provisions. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the state and federal courts located in Middlesex County, New Jersey.",
      },
      {
        text: "Before initiating any formal legal proceedings, both parties agree to attempt to resolve disputes through good-faith negotiation for a period of at least thirty (30) days.",
      },
    ],
  },
  {
    id: "changes",
    title: "13. Changes to These Terms",
    content: [
      {
        text: `We reserve the right to modify these Terms at any time. Changes will be effective upon posting to this page with an updated effective date. Your continued use of our website or Services after any modifications constitutes your acceptance of the revised Terms. We encourage you to review these Terms periodically.`,
      },
    ],
  },
  {
    id: "miscellaneous",
    title: "14. Miscellaneous",
    content: [
      {
        text: "If any provision of these Terms is held to be invalid or unenforceable, the remaining provisions shall continue in full force and effect. Our failure to enforce any right or provision of these Terms shall not be considered a waiver of that right or provision. These Terms, together with any applicable service agreements, constitute the entire agreement between you and Versatile AI regarding the use of our Services.",
      },
    ],
  },
  {
    id: "contact",
    title: "15. Contact Us",
    content: [
      {
        text: "If you have any questions about these Terms of Service, please contact us at:",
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
              Terms of <span className="gradient-text">Service</span>
            </h1>
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
              Please review the following terms and conditions that govern your
              use of {SITE_CONFIG.name} services and website.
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
