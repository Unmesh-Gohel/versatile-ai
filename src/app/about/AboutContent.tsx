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
          initial={{ opacity: 1, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={pageHeroTransition}
        >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 mb-4">
              About
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15]">
              Built for owners who are{" "}
              <span className="gradient-text">out of hours</span>
            </h1>
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
              One person builds your system. The same person picks up when you call.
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
              Big companies have IT teams to set up AI. Most small businesses
              don&apos;t. So the owner and a few key people end up doing the same
              copy and paste work every week. That&apos;s who we build for.
            </p>
            <p>
              First we look at how work moves through your business. Where do leads
              wait? Where do people retype the same thing? Where do things get
              dropped when it gets busy? Then we build a system for the worst spot,
              test it on your real data, and hand it over in your own accounts.
            </p>
            <p className="text-muted-light font-medium">
              Fixed price. You see the cost and the payback math before we start.
              If it&apos;s not worth automating, we&apos;ll tell you.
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
                  <div className="relative h-60 w-40 sm:h-72 sm:w-48 overflow-hidden rounded-2xl border border-border bg-background shadow-lg ring-1 ring-white/5">
                    <Image
                      src={FOUNDER.imageSrc}
                      alt={FOUNDER.imageAlt}
                      fill
                      sizes="(max-width: 640px) 160px, 192px"
                      className="object-cover object-top"
                      priority
                      onError={() => setPhotoFailed(true)}
                    />
                  </div>
                ) : (
                  <div className="flex h-60 w-40 sm:h-72 sm:w-48 shrink-0 items-center justify-center rounded-2xl border border-border bg-primary/10">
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
                    I&apos;ve spent my career as a network engineer. My job was to
                    connect systems and keep them running. Along the way I kept
                    seeing the same thing: small business owners stuck doing the
                    same manual work every week, with no time left to grow.
                  </p>
                  <p>
                    Running a business is a lot like running a network. Work comes
                    in, gets passed along, and breaks where nobody is watching.
                    Today&apos;s AI tools can take over a lot of that work. A few
                    years ago that wasn&apos;t cheap enough for a small business.
                    Now it is.
                  </p>
                  <p>
                    So I started Versatile AI. You shouldn&apos;t need a big
                    company budget to stop doing robot work. I learn how your
                    business runs, then I build the system that gives you your
                    time back.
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
