"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/icons";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      {/* Utility bar: location and direct contact, desktop only */}
      <div className="hidden lg:block border-b border-border bg-subtle">
        <div className="mx-auto max-w-7xl px-8 h-9 flex items-center justify-between text-[13px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {SITE_CONFIG.address.locality}, {SITE_CONFIG.address.region}. Serving the US
          </span>
          <div className="flex items-center gap-6">
            <a href={`tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
              <Phone className="h-3.5 w-3.5" />
              {SITE_CONFIG.phone}
            </a>
            <a href={`mailto:${SITE_CONFIG.email}`} className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
              <Mail className="h-3.5 w-3.5" />
              {SITE_CONFIG.email}
            </a>
            <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-foreground transition-colors">
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 lg:h-[4.25rem] items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/brand/logo-horizontal.svg"
              alt={SITE_CONFIG.name}
              width={201}
              height={40}
              className="h-8 w-auto sm:h-9"
              priority
              unoptimized
            />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-[15px] font-medium transition-colors after:absolute after:left-4 after:right-4 after:-bottom-[1px] after:h-0.5 after:rounded-full after:transition-colors",
                  (link.href === "/" ? pathname === "/" : pathname.startsWith(link.href))
                    ? "text-foreground after:bg-primary"
                    : "text-muted hover:text-foreground after:bg-transparent"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact?offer=audit"
              className="ml-4 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-[15px] font-semibold shadow-sm shadow-primary/30 transition-colors"
            >
              Free Audit
            </Link>
          </div>

          <button
            className="lg:hidden p-2 rounded-lg hover:bg-surface-light transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                    (link.href === "/" ? pathname === "/" : pathname.startsWith(link.href))
                      ? "text-primary bg-primary/10"
                      : "text-muted hover:text-foreground hover:bg-surface-light"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact?offer=audit"
                onClick={() => setMobileOpen(false)}
                className="block mt-3 px-4 py-3 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold text-center transition-colors"
              >
                Free Audit
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
