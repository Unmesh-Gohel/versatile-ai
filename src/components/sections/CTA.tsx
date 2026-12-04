"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Button from "@/components/ui/Button";
import { LinkedInIcon } from "@/components/ui/icons";
import { FOUNDER, SITE_CONFIG } from "@/lib/constants";
import { scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

/** Closing section: free audit offer + who you will work with. */
export default function CTA() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={scrollViewport}
          transition={{ ...scrollTransition, duration: 0.65, ease: scrollEase }}
          className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-surface to-accent/10 p-8 sm:p-12 md:p-16 glow"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_50%)]" />
          <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
            <div className="min-w-0">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Find your biggest <span className="gradient-text">time leak.</span>
              </h2>
              <p className="mt-4 text-lg text-muted-light max-w-xl">
                Book a free 30 minute audit. You leave with a plan, whether you hire us or not.
              </p>
              <ul className="mt-6 space-y-2 text-muted-light">
                {["Your top 3 time sucks, ranked", "What they cost you each week", "How to fix them with tools you already pay for"].map((t) => (
                  <li key={t} className="flex gap-2"><Check className="h-5 w-5 text-emerald-500 shrink-0" />{t}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button href="/contact?offer=audit" size="lg">
                  Book my free audit
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/contact" variant="secondary" size="lg">
                  Contact us for pricing
                </Button>
              </div>
            </div>
            <div className="min-w-0 w-full max-w-sm mx-auto rounded-2xl border border-border bg-background/70 p-6 text-center">
              <Image src={FOUNDER.imageSrc} alt={FOUNDER.imageAlt} width={256} height={384} sizes="160px" className="mx-auto h-60 w-40 rounded-2xl object-cover object-top border border-border" />
              <div className="mt-4 font-bold text-lg">{FOUNDER.name} - Founder</div>
              <p className="mt-1 text-sm text-muted break-words">You talk to the person who builds it. No hand offs.</p>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#0a66c2] hover:bg-[#004182] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <LinkedInIcon className="h-4 w-4" /> Follow on LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
