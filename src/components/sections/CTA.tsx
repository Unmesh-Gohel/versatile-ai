"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

export default function CTA() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={scrollViewport}
          transition={{ ...scrollTransition, duration: 0.65, ease: scrollEase }}
          className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-surface to-accent/10 p-12 md:p-16 text-center glow"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_50%)]" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Find your biggest{" "}
              <span className="gradient-text">time leak.</span>
            </h2>
            <p className="mt-4 text-lg text-muted max-w-xl mx-auto">
              If a task eats 5+ hours of your team&apos;s week, a machine can
              probably do most of it. Let&apos;s find it and price the fix.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="/contact?offer=audit" size="lg">
                Book my free audit
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/portfolio" variant="secondary" size="lg">
                See what we&apos;ve built
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted">
              No commitment. No credit card. Just a conversation.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
