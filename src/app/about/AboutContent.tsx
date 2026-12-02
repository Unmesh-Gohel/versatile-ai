"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import CTA from "@/components/sections/CTA";
import PageHero from "@/components/ui/PageHero";
import { FOUNDER } from "@/lib/constants";
import { pageHeroTransition, scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

export default function AboutContent() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <div className="pt-24">
      <PageHero>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={pageHeroTransition}
        >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 mb-4">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15]">
              AI Built for Businesses{" "}
              <span className="gradient-text">Like Yours</span>
            </h1>
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
              And built to save real hours, not to impress.
            </p>
        </motion.div>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={scrollViewport}
            transition={{ ...scrollTransition, ease: scrollEase }}
            className="space-y-6 text-muted leading-relaxed text-base sm:text-lg"
          >
            <p>
              Most AI solutions are designed for enterprises with large IT teams
              and unlimited budgets. We built Versatile AI for everyone else —
              the growing small and mid-sized businesses that need real
              efficiency gains without the enterprise price tag or the
              months-long rollout.
            </p>
            <p>
              We work closely with business owners to understand your operations,
              identify where time and money are being lost, and deploy
              AI-powered workflows that eliminate those bottlenecks fast. From
              automating repetitive back-office tasks to building intelligent
              customer-facing processes, we implement solutions that work in the
              real world — not just in a demo.
            </p>
            <p className="text-muted-light font-medium">
              No massive budget required. No overpromised timelines. Just
              practical AI that gives your team hours back every week and puts
              measurable savings on your bottom line.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-surface/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={scrollViewport}
            transition={{ ...scrollTransition, ease: scrollEase }}
            className="rounded-2xl border border-border bg-surface/60 p-8 sm:p-10"
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-8 sm:gap-10">
              <div className="shrink-0 flex justify-center sm:justify-start">
                {!photoFailed ? (
                  <div className="relative h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-2xl border border-border bg-background shadow-lg ring-1 ring-white/5">
                    <Image
                      src={FOUNDER.imageSrc}
                      alt={FOUNDER.imageAlt}
                      fill
                      sizes="(max-width: 640px) 176px, 208px"
                      className="object-cover object-top"
                      priority
                      onError={() => setPhotoFailed(true)}
                    />
                  </div>
                ) : (
                  <div className="flex h-44 w-44 sm:h-52 sm:w-52 shrink-0 items-center justify-center rounded-2xl border border-border bg-primary/10">
                    <User className="h-20 w-20 text-primary/80 sm:h-24 sm:w-24" strokeWidth={1.25} aria-hidden />
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-6 text-center sm:text-left">
                  <h2 className="text-xl font-bold">{FOUNDER.name}</h2>
                  <p className="text-sm text-muted mt-1">{FOUNDER.role}</p>
                </div>

                <div className="space-y-5 text-muted leading-relaxed">
                  <p>
                    I&apos;ve spent my career as a network engineer — solving
                    complex infrastructure problems, connecting systems, and making
                    sure everything runs reliably behind the scenes. Along the way,
                    I kept seeing the same thing: small business owners buried in
                    manual, repetitive work that was eating their time and holding
                    back their growth.
                  </p>
                  <p>
                    That&apos;s what led me to Versatile AI. I realized the same
                    problem-solving mindset that keeps networks running smoothly
                    applies directly to business processes — and that today&apos;s AI
                    tools make it possible to automate those processes in ways that
                    weren&apos;t realistic even a few years ago.
                  </p>
                  <p>
                    I started this agency because I genuinely care about helping
                    small and medium-sized businesses compete on a level playing
                    field. You shouldn&apos;t need a Fortune 500 budget to run an
                    efficient operation. My goal is to understand your business like
                    you do — and then build the AI systems that give you your time
                    back.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
