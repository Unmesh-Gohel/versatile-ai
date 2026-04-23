"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Database, FileSpreadsheet, UserCheck } from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";
import PageHero from "@/components/ui/PageHero";
import { SITE_CONFIG } from "@/lib/constants";
import { pageHeroTransition, scrollEase, scrollTransition, scrollViewport } from "@/lib/motion";

const contactInfo = [
  { icon: Mail, label: "Email", value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
  {
    icon: Phone,
    label: "Phone",
    value: SITE_CONFIG.phone,
    href: `tel:+${SITE_CONFIG.phone.replace(/\D/g, "")}`,
  },
  { icon: MapPin, label: "Location", value: "Woodbridge, NJ" },
  { icon: Clock, label: "Response Time", value: "Within 24–48 hours" },
];

export default function ContactContent() {
  return (
    <div className="pt-24">
      <PageHero>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={pageHeroTransition}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 mb-4">
              Contact Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Let&apos;s Build Something <span className="gradient-text">Amazing</span>
            </h1>
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto leading-relaxed">
              Ready to automate your business? Book a free consultation and let&apos;s explore how AI can work for you.
            </p>
        </motion.div>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={scrollViewport} transition={{ ...scrollTransition, ease: scrollEase }} className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
              <p className="text-muted leading-relaxed mb-8">
                Have a project in mind or just want to learn more? Fill out the form and we&apos;ll get back to you within 24–48 hours.
              </p>
              <div className="space-y-5">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wide">{item.label}</p>
                      {"href" in item && item.href ? (
                        <a href={item.href} className="text-sm font-medium hover:text-primary transition-colors">{item.value}</a>
                      ) : (
                        <p className="text-sm font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-xl border border-border bg-background/40 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted mb-3">
                  Where your inquiry goes
                </p>
                <ul className="space-y-3 text-sm text-muted leading-relaxed">
                  <li className="flex gap-3">
                    <Database className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden />
                    <span>
                      Submissions are stored in our secure database (Supabase) so nothing is lost and we can follow up reliably.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <FileSpreadsheet className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden />
                    <span>
                      Leads can be synced to an internal Google Sheet as well for scheduling and reporting alongside the database.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <UserCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden />
                    <span>
                      Your details are forwarded to our CRM (GoHighLevel) as a new contact so we can follow up promptly.
                    </span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={scrollViewport} transition={{ ...scrollTransition, ease: scrollEase }} className="lg:col-span-3 rounded-2xl border border-border bg-surface/60 p-8">
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
