"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/ui/PageHero";
import { SITE_CONFIG } from "@/lib/constants";
import { pageHeroTransition, scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

const effectiveDate = "April 10, 2026";

const sections = [
  {
    id: "information-we-collect",
    title: "1. Information We Collect",
    content: [
      {
        subtitle: "Information You Provide",
        text: "When you contact us, request a consultation, or use our services, we may collect your name, email address, phone number, company name, job title, and any other information you voluntarily provide through our contact forms, chat widget, or direct communications.",
      },
      {
        subtitle: "Information Collected Automatically",
        text: "When you visit our website, we automatically collect certain technical information including your IP address, browser type and version, operating system, referring URLs, pages viewed, time spent on pages, and other standard web analytics data.",
      },
      {
        subtitle: "Information from AI Interactions",
        text: "If you interact with our AI chat assistant or voice agents, we may collect the content of those conversations to improve our services, provide support, and fulfill your requests. Conversations may be logged and reviewed for quality assurance purposes.",
      },
      {
        subtitle: "Cookies and Tracking Technologies",
        text: "We use cookies, web beacons, and similar technologies to enhance your browsing experience, analyze website traffic, and understand how visitors interact with our site. You can control cookie preferences through your browser settings.",
      },
    ],
  },
  {
    id: "how-we-use",
    title: "2. How We Use Your Information",
    content: [
      {
        text: "We use the information we collect for the following purposes:",
      },
      {
        text: "To provide, maintain, and improve our AI automation services and solutions. To respond to your inquiries, process service requests, and communicate with you about your projects. To send relevant updates about our services, including technical notices, security alerts, and support messages. To analyze website usage and improve the performance, functionality, and user experience of our site. To develop and train our AI models and automation systems to better serve our clients. To comply with legal obligations and enforce our terms of service. To detect, prevent, and address technical issues, fraud, or security concerns.",
      },
    ],
  },
  {
    id: "how-we-share",
    title: "3. How We Share Your Information",
    content: [
      {
        text: "We do not sell your personal information to third parties. We may share your information in the following limited circumstances:",
      },
      {
        subtitle: "Service Providers",
        text: "We work with trusted third-party service providers who assist us in operating our website, conducting our business, and delivering services to you. These may include hosting providers, analytics services, CRM platforms (such as GoHighLevel), email service providers, and AI model providers (such as OpenAI and Anthropic). These providers are contractually obligated to protect your data and may only use it to perform services on our behalf.",
      },
      {
        subtitle: "Legal Requirements",
        text: "We may disclose your information if required to do so by law, regulation, legal process, or governmental request, or when we believe disclosure is necessary to protect our rights, your safety, or the safety of others.",
      },
      {
        subtitle: "Business Transfers",
        text: "In the event of a merger, acquisition, or sale of all or a portion of our assets, your personal information may be transferred as part of that transaction. We will notify you of any such change in ownership or control of your personal information.",
      },
    ],
  },
  {
    id: "data-security",
    title: "4. Data Security",
    content: [
      {
        text: "We implement industry-standard security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption of data in transit and at rest, secure server infrastructure, access controls, and regular security assessments. However, no method of transmission over the internet or method of electronic storage is 100% secure, and we cannot guarantee absolute security.",
      },
    ],
  },
  {
    id: "data-retention",
    title: "5. Data Retention",
    content: [
      {
        text: "We retain your personal information only for as long as necessary to fulfill the purposes described in this policy, comply with our legal obligations, resolve disputes, and enforce our agreements. When personal information is no longer needed, we securely delete or anonymize it. Client project data is retained for the duration of our service relationship and for a reasonable period thereafter, unless you request earlier deletion.",
      },
    ],
  },
  {
    id: "your-rights",
    title: "6. Your Rights and Choices",
    content: [
      {
        text: "Depending on your location, you may have certain rights regarding your personal information, including:",
      },
      {
        text: "The right to access the personal information we hold about you. The right to request correction of inaccurate or incomplete data. The right to request deletion of your personal information. The right to opt out of marketing communications at any time. The right to restrict or object to certain processing of your data. The right to data portability where technically feasible.",
      },
      {
        text: `To exercise any of these rights, please contact us at ${SITE_CONFIG.email}. We will respond to your request within 30 days.`,
      },
    ],
  },
  {
    id: "third-party-links",
    title: "7. Third-Party Links and Services",
    content: [
      {
        text: "Our website may contain links to third-party websites or services that are not operated by us. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services. We encourage you to review the privacy policies of every site you visit.",
      },
    ],
  },
  {
    id: "childrens-privacy",
    title: "8. Children's Privacy",
    content: [
      {
        text: "Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us and we will take steps to delete such information.",
      },
    ],
  },
  {
    id: "changes",
    title: "9. Changes to This Policy",
    content: [
      {
        text: "We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will post the updated policy on this page and update the \"Effective Date\" at the top. We encourage you to review this policy periodically. Your continued use of our website or services after any changes constitutes your acceptance of the updated policy.",
      },
    ],
  },
  {
    id: "contact",
    title: "10. Contact Us",
    content: [
      {
        text: `If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:`,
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
              Your privacy matters to us. This policy explains how{" "}
              {SITE_CONFIG.name} collects, uses, and protects your information.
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
