"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Target, Mail, PenTool, Mic, Bot, Workflow, Plug, Sparkles, ArrowRight, CheckCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import CTA from "@/components/sections/CTA";
import { SERVICES } from "@/lib/constants";
import { pageHeroTransition, scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Target, Mail, PenTool, Mic, Bot, Workflow, Plug, Sparkles,
};

const processSteps = [
  { step: "01", title: "Free audit call", description: "30 minutes. You tell us what eats your week. We find the task that costs you the most." },
  { step: "02", title: "Plan and price", description: "We map how the system will work with your tools. You get a clear quote and the payback math." },
  { step: "03", title: "Build and test", description: "The founder builds it and tests it on your real data. You see progress as it comes together." },
  { step: "04", title: "Launch and tune", description: "It goes live in your accounts. We watch the first weeks closely and fix what needs fixing." },
];

export default function ServicesContent() {
  return (
    <div className="pt-24">
      <PageHero>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={pageHeroTransition}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 mb-4">
              Services
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              What we can <span className="gradient-text">build for you</span>
            </h1>
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
              Pick the job that eats the most hours. We build a system that does it for you.
            </p>
        </motion.div>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service, i) => {
              const Icon = iconMap[service.icon] ?? Bot;
              return (
                <motion.div key={service.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={scrollViewport} transition={{ ...scrollTransition, delay: i * 0.08, ease: scrollEase }} className="group rounded-2xl border border-border bg-surface/60 p-8 card-hover">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 mb-5 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted leading-relaxed mb-4">{service.description}</p>
                  <Link href="/contact?offer=audit" className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:gap-2 transition-all">
                    Ask about this <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-surface/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="The process" title="How it works" description="Four steps from idea to a working system." />
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <motion.div key={step.step} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={scrollViewport} transition={{ ...scrollTransition, delay: i * 0.1, ease: scrollEase }} className="relative rounded-2xl border border-border bg-surface/60 p-6">
                <span className="text-4xl font-bold text-primary/20">{step.step}</span>
                <h3 className="text-lg font-semibold mt-2 mb-2">{step.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading badge="What you get" title="Every build comes with" />
          <div className="mt-12 max-w-2xl mx-auto">
            {[
              "A plan built around your tools",
              "The full build, tested on your data",
              "Hooked into your CRM, email and calendar",
              "Docs and a training session for your team",
              "Support after launch",
              "You own it: runs in your accounts, with the docs and prompts",
            ].map((item, i) => (
              <motion.div key={item} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={scrollViewport} transition={{ ...scrollTransition, duration: 0.35, delay: i * 0.05, ease: scrollEase }} className="flex items-start gap-3 py-3 border-b border-border last:border-0">
                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-muted-light">{item}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/contact" size="lg">
              Get a custom quote <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
