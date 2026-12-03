"use client";

import { Suspense, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";
import PageHero from "@/components/ui/PageHero";
import { LinkedInIcon } from "@/components/ui/icons";
import { SITE_CONFIG } from "@/lib/constants";
import { pageHeroTransition, scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

const contactInfo = [
  { icon: Mail, label: "Email", value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
  { icon: Phone, label: "Phone", value: SITE_CONFIG.phone, href: `tel:+${SITE_CONFIG.phone.replace(/\D/g, "")}` },
  { icon: MapPin, label: "Based in", value: "Woodbridge, NJ. Working with US teams remotely." },
  { icon: Clock, label: "Reply time", value: "Within 1 business day" },
];

const NEXT = [
  { t: "You fill this out", d: "30 seconds. Your name, your email, and three quick taps on what is eating your week." },
  { t: "We prep before the call", d: "We look at your site and tools so the call isn't wasted on basics." },
  { t: "30 minute audit call", d: "We find the leak, do the hours math, and show you how we'd fix it." },
  { t: "Your quote", d: "If it's worth building, you get a scope and a price. If not, we say so." },
];

const FAQ = [
  { q: "Do I need to switch tools?", a: "No. We build on what you already pay for: GoHighLevel, HubSpot, Google Workspace, Microsoft 365, Slack and more. New tools only when they clearly save money." },
  { q: "Which AI do you use?", a: "The right one for the job. Claude, OpenAI, Microsoft Copilot and open source models. If your team already pays for one, we start there." },
  { q: "What if the AI makes a mistake?", a: "Every build has guardrails. Code checks the AI's output, nothing important sends without a human OK unless you want it to, and if the AI is down the work still gets logged." },
  { q: "How long does a build take?", a: "It depends on the job. You get a clear plan for your build on the audit call, before you pay anything." },
  { q: "Who owns it when it's done?", a: "You do. It runs in your accounts, and you get the docs, prompts and logins." },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-2">
      {FAQ.map((f, i) => (
        <div key={f.q} className="rounded-xl border border-border bg-surface/50">
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium">
            {f.q}
            <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted transition-transform", open === i && "rotate-180")} />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <p className="px-5 pb-4 text-sm text-muted leading-relaxed">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function ContactContent() {
  return (
    <div className="pt-24">
      <PageHero className="py-16 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={pageHeroTransition}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 mb-4">
            Contact
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Tell us what eats <span className="gradient-text">your week.</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            Takes 30 seconds. You get a free 30 minute audit and a straight answer on whether automation is worth it for you.
          </p>
        </motion.div>
      </PageHero>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <motion.div
              initial={{ opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={scrollViewport}
              transition={{ ...scrollTransition, ease: scrollEase }}
              className="lg:col-span-3 rounded-3xl border border-border bg-surface/60 p-6 sm:p-8 order-1"
            >
              <Suspense fallback={<div className="h-96" />}>
                <ContactForm />
              </Suspense>
            </motion.div>

            <div className="lg:col-span-2 space-y-8 order-2">
              <div>
                <h2 className="text-xl font-bold mb-5">What happens next</h2>
                <ol className="space-y-4">
                  {NEXT.map((n, i) => (
                    <li key={n.t} className="flex gap-4">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/15 text-sm font-bold text-primary-light">{i + 1}</span>
                      <div>
                        <div className="font-semibold">{n.t}</div>
                        <div className="text-sm text-muted">{n.d}</div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-border bg-surface/50 p-5 space-y-4">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <item.icon className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs text-muted uppercase tracking-wide">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-sm font-medium hover:text-primary transition-colors break-all">{item.value}</a>
                      ) : (
                        <p className="text-sm font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
                <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm font-medium hover:text-primary">
                  <LinkedInIcon className="h-5 w-5 text-primary" /> Message Unmesh on LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="mt-20 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">Questions people ask first</h2>
            <Faq />
          </div>
        </div>
      </section>
    </div>
  );
}
