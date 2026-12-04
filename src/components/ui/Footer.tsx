import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";
import { SERVICES } from "@/content/services";
import { LinkedInIcon } from "@/components/ui/icons";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <Image
                src="/brand/logo-horizontal.svg"
                alt={SITE_CONFIG.name}
                width={161}
                height={32}
                className="h-8 w-auto"
                unoptimized
              />
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-light mb-4">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-light mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="text-sm text-muted hover:text-primary transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-light mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-primary">{SITE_CONFIG.email.split("@")[0]}@<wbr />{SITE_CONFIG.email.split("@")[1]}</a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted">
                <Phone className="h-4 w-4 text-primary" />
                <a href={`tel:+${SITE_CONFIG.phone.replace(/\D/g, "")}`} className="hover:text-primary">{SITE_CONFIG.phone}</a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted">
                <MapPin className="h-4 w-4 text-primary" />
                Woodbridge, NJ · Serving the US
              </li>
              <li>
                <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors">
                  <LinkedInIcon className="h-4 w-4 text-primary" />
                  Follow on LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex gap-6 sm:mr-20">
            <Link href="/#faq" className="text-xs text-muted hover:text-primary transition-colors">
              FAQ
            </Link>
            <Link href="/privacy" className="text-xs text-muted hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-muted hover:text-primary transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
