"use client";

import { motion } from "framer-motion";
import { UserCheck, Wrench, Blocks, Headset, Brain, DollarSign } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

const features = [
  {
    icon: UserCheck,
    title: "Founder-Led, Every Project",
    description:
      "No junior hand-offs. You work directly with the person who architects, builds, and supports your system — from first call to final delivery.",
  },
  {
    icon: Wrench,
    title: "Built Around Your Workflow",
    description:
      "We don't sell off-the-shelf templates. Every automation is designed from scratch around your specific tools, processes, and growth targets.",
  },
  {
    icon: Brain,
    title: "Cutting-Edge AI, Practical Results",
    description:
      "We work with the latest models from OpenAI, Anthropic, and open-source — choosing the right technology for your problem, not the trendiest.",
  },
  {
    icon: Blocks,
    title: "Seamless Integration",
    description:
      "Your CRM, email, calendar, and internal tools — connected into one intelligent system. We build on platforms you already use, like GoHighLevel, HubSpot, and Zapier.",
  },
  {
    icon: Headset,
    title: "Ongoing Support & Iteration",
    description:
      "AI systems improve over time. We don't build and disappear — we monitor performance, refine prompts, and evolve your automations as your business grows.",
  },
  {
    icon: DollarSign,
    title: "Transparent, Outcome-Based Pricing",
    description:
      "No bloated retainers or surprise invoices. You get a clear scope, fixed pricing, and deliverables tied to real business outcomes — before any work begins.",
  },
];

export default function Features() {
  return (
    <section className="py-24 lg:py-32 bg-surface/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Choose Us"
          title="What Makes Versatile AI Different"
          description="We're a focused, founder-led agency that treats your business like our own. Here's what you can expect when you work with us."
        />
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={scrollViewport}
              transition={{
                ...scrollTransition,
                delay: i * 0.09,
                ease: scrollEase,
              }}
              className="flex gap-5 p-6 rounded-2xl border border-border bg-surface/40 card-hover"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">{feature.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
