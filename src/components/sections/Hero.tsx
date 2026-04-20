"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 hero-bg-base" aria-hidden />
      <div className="absolute inset-0 hero-bg-mesh" aria-hidden />
      <div className="absolute inset-0 hero-grid" aria-hidden />
      <div className="absolute inset-0 hero-noise" aria-hidden />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[28rem] h-[28rem] rounded-full bg-primary/10 blur-3xl animate-float" />
        <div
          className="absolute bottom-[18%] right-[12%] w-[22rem] h-[22rem] rounded-full bg-accent/10 blur-3xl"
          style={{ animationDelay: "2s", animation: "float 8s ease-in-out infinite" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,52rem)] h-[min(90vw,52rem)] rounded-full bg-secondary/5 blur-[100px]" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" aria-hidden />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-center">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
            <Sparkles className="h-4 w-4" />
            Intelligent Automation for Modern Business
          </div>
        </motion.div>

        <motion.h1
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]"
        >
          Automate the Repetitive.{" "}
          <span className="gradient-text">Amplify the Human.</span>
          <br />
          Grow Without Adding Headcount.
        </motion.h1>

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 text-base sm:text-lg text-muted max-w-3xl mx-auto leading-relaxed space-y-5 text-left sm:text-center"
        >
          <p>
            At Versatile AI, we help small and medium businesses implement practical
            artificial intelligence solutions that save time, reduce operational drag,
            and create room for real growth. We specialize in workflow automation,
            AI-assisted lead generation, and intelligent onboarding systems — built
            specifically for teams that want enterprise-level efficiency without the
            enterprise-level overhead.
          </p>
          <p>
            Our approach is simple: every engagement is handled with founder-level
            attention, precise execution, and a genuine commitment to outcomes that
            move the needle for your business. We do not believe in bloated retainers,
            junior hand-offs, or solutions built for someone else&apos;s problem. Every
            system we design is built around your workflow, your team, and your growth
            targets.
          </p>
          <p>
            We keep our client roster intentionally focused — so that every business
            we work with gets the depth of attention their investment deserves. If you
            are ready to explore what AI can do for your operations, let&apos;s start
            with a no-pressure discovery call.
          </p>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button href="/contact" size="lg">
            Book a Free Discovery Call
            <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>

        <motion.p
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-5 text-sm text-muted"
        >
          Free consultation. No credit card required.
        </motion.p>

      </div>
    </section>
  );
}
