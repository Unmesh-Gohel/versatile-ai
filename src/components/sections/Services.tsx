"use client";

import { motion } from "framer-motion";
import { Target, Mail, PenTool, Mic, Bot, Workflow, Plug, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/constants";
import { scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Target, Mail, PenTool, Mic, Bot, Workflow, Plug, Sparkles,
};

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="What We Do"
          title="AI-Powered Services"
          description="From custom AI agents to full workflow automation, we build intelligent systems that work for you around the clock."
        />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Bot;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 1, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={scrollViewport}
                transition={{
                  ...scrollTransition,
                  delay: i * 0.07,
                  ease: scrollEase,
                }}
                className="group relative rounded-2xl border border-border bg-surface/60 p-7 card-hover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 mb-5 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
