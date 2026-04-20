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
              Ready to Automate Your{" "}
              <span className="gradient-text">Business?</span>
            </h2>
            <p className="mt-4 text-lg text-muted max-w-xl mx-auto">
              Book a free strategy call and discover how AI can save you time,
              reduce costs, and accelerate growth.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="/contact" size="lg">
                Book Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                View Our Services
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
