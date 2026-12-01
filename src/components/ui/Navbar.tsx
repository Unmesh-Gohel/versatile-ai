"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/logo.png"
              alt={`${SITE_CONFIG.name} logo`}
              width={48}
              height={48}
              className="h-11 w-11 object-contain"
              priority
            />
            <span className="text-2xl font-bold tracking-tight text-foreground">
              {SITE_CONFIG.name}
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-5 py-2.5 rounded-lg text-base font-medium transition-colors",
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
              className="ml-3 px-6 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-base font-semibold transition-colors"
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
                className="block mt-3 px-4 py-3 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold text-center transition-colors"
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
