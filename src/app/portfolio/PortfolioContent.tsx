"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Target,
  Mail,
  PenTool,
  Mic,
  Bot,
  Workflow,
  Plug,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import CTA from "@/components/sections/CTA";
import { pageHeroTransition, scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

const solutions = [
  {
    icon: Target,
    title: "Lead Generation & Qualification",
    tagline: "Capture, score, and route leads — automatically, around the clock.",
    description:
      "We build AI-powered systems that capture inbound leads from your website, ads, or landing pages — then instantly qualify them using intelligent conversation. Hot prospects get routed to your sales team in real time, while nurture sequences keep warm leads engaged until they're ready to buy.",
    capabilities: [
      "AI chat and form-based lead capture",
      "Automated lead scoring and qualification",
      "Instant routing to sales via CRM or notifications",
      "Follow-up sequences for leads not yet ready to close",
    ],
    tools: ["GoHighLevel", "HubSpot", "Zapier", "OpenAI"],
  },
  {
    icon: Mail,
    title: "Email Automation",
    tagline: "Personalized outreach at scale — without sounding like a robot.",
    description:
      "We design intelligent email sequences that adapt messaging based on recipient behavior, engagement signals, and timing. Whether it's cold outreach, onboarding drips, or re-engagement campaigns, your emails land at the right time with the right message.",
    capabilities: [
      "Behavior-triggered email sequences",
      "AI-generated personalized copy",
      "Optimized send-time scheduling",
      "Performance tracking and A/B testing workflows",
    ],
    tools: ["GoHighLevel", "Mailgun", "OpenAI", "Zapier"],
  },
  {
    icon: PenTool,
    title: "Content Generation",
    tagline: "On-brand content produced in a fraction of the time.",
    description:
      "We build content pipelines that use AI to draft blog posts, social media updates, ad copy, email newsletters, and more — all aligned to your brand voice and content strategy. Human review stays in the loop, but the heavy lifting is automated.",
    capabilities: [
      "AI-assisted blog and article drafting",
      "Social media content calendars",
      "Ad copy generation and variation testing",
      "Brand voice training and style consistency",
    ],
    tools: ["OpenAI", "Anthropic", "Notion", "Buffer"],
  },
  {
    icon: Mic,
    title: "Voice Agents",
    tagline: "AI that handles calls so your team doesn't have to.",
    description:
      "We develop conversational voice agents that can answer inbound calls, handle frequently asked questions, qualify callers, and book appointments — all with a natural-sounding voice, available 24/7. Ideal for businesses that lose leads to missed calls or after-hours inquiries.",
    capabilities: [
      "Inbound call handling and FAQ responses",
      "Appointment booking via voice conversation",
      "Lead qualification during phone interactions",
      "Call summaries and CRM logging",
    ],
    tools: ["Vapi", "Twilio", "GoHighLevel", "OpenAI"],
  },
  {
    icon: Bot,
    title: "AI Personal Agents",
    tagline: "A tireless digital assistant tailored to how you work.",
    description:
      "We create custom AI assistants that manage your schedule, draft communications, research topics, and handle routine administrative tasks. Think of it as an executive assistant that never sleeps — built around your specific tools and preferences.",
    capabilities: [
      "Calendar and scheduling management",
      "Email drafting and prioritization",
      "Research and information gathering",
      "Task tracking and daily briefings",
    ],
    tools: ["OpenAI", "Google Workspace", "Slack", "Notion"],
  },
  {
    icon: Workflow,
    title: "Workflow & Process Automation",
    tagline: "Connect your tools into one seamless, intelligent system.",
    description:
      "We map out your existing business processes — client onboarding, invoicing, reporting, data entry — and rebuild them as automated workflows. Your CRM, email, calendar, project management, and accounting tools work together without manual intervention.",
    capabilities: [
      "End-to-end process mapping and automation",
      "Multi-tool integration and data syncing",
      "Automated onboarding and offboarding flows",
      "Reporting dashboards with AI-generated insights",
    ],
    tools: ["GoHighLevel", "Zapier", "Make", "Google Sheets"],
  },
  {
    icon: Plug,
    title: "Custom AI Integration",
    tagline: "AI capabilities embedded directly into your existing tech stack.",
    description:
      "Already have systems you rely on? We integrate AI capabilities directly into your current platforms — adding intelligence to your CRM, internal tools, databases, and customer-facing applications without replacing what already works.",
    capabilities: [
      "AI layer added to existing CRM and ERP systems",
      "Custom API integrations with AI models",
      "Internal tool enhancement with natural language interfaces",
      "Data pipeline automation and enrichment",
    ],
    tools: ["OpenAI", "Anthropic", "REST APIs", "Webhooks"],
  },
];

export default function PortfolioContent() {
  return (
    <div className="pt-24">
      <PageHero>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={pageHeroTransition}
        >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 mb-4">
              What We Build
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Solutions That{" "}
              <span className="gradient-text">Work in the Real World</span>
            </h1>
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
              We don&apos;t sell generic software. Every solution is custom-built
              around your tools, your workflow, and the outcomes that matter to
              your business.
            </p>
        </motion.div>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Solutions"
            title="What We Can Build for You"
            description="Each solution is tailored to your business. Here's a look at the types of systems we design, build, and support."
          />
          <div className="mt-16 space-y-8">
            {solutions.map((solution, i) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={scrollViewport}
                transition={{ ...scrollTransition, delay: i * 0.05, ease: scrollEase }}
                className="rounded-2xl border border-border bg-surface/60 p-8 md:p-10 card-hover"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                        <solution.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold">{solution.title}</h3>
                    </div>
                    <p className="text-sm text-primary font-medium mb-4 ml-15">
                      {solution.tagline}
                    </p>
                    <p className="text-muted leading-relaxed">
                      {solution.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {solution.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1 rounded-full text-xs font-medium text-muted-light bg-surface-light/80 border border-border"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:w-80 shrink-0 rounded-xl bg-surface-light/60 border border-border p-6">
                    <p className="text-xs text-muted uppercase tracking-wide font-semibold mb-3">
                      What You Get
                    </p>
                    <ul className="space-y-2.5">
                      {solution.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-light">
                            {cap}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={scrollViewport}
            transition={{ ...scrollTransition, ease: scrollEase }}
            className="mt-16 text-center"
          >
            <p className="text-muted mb-6">
              Have something else in mind? We build custom AI solutions for
              unique business challenges too.
            </p>
            <Button href="/contact" size="lg">
              Book a Free Discovery Call
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
