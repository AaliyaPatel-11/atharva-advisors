"use client";

import Link from "next/link";
import { Linkedin, Instagram, Mail, Phone, MapPin, Cookie } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";

export function Footer() {
  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent("open-cookie-settings"));
  };

  return (
    <footer className="relative bg-[#162134] text-white overflow-hidden">
      {/* Subtle Deep Purple ambient gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -right-36 h-96 w-96 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, #342F59 0%, transparent 70%)" }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="rounded-lg bg-white/95 p-1.5 shadow-sm">
                <img
                  src="/images/logo-mark.png"
                  alt="Atharva Advisors Monogram"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <img
                src="/images/logo-name-light.png"
                alt="Atharva Advisors"
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-sm font-semibold tracking-wide text-[#B99665]">
              {siteConfig.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#B3B5B4] max-w-sm">
              {siteConfig.description}
            </p>

            {/* Social Links (LinkedIn & Instagram placeholder URLs ready to swap) */}
            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-3">
                Connect With Us
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn (Update URL in src/config/site.ts)"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all hover:border-[#B99665] hover:bg-[#B99665] hover:-translate-y-0.5"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram (Update URL in src/config/site.ts)"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all hover:border-[#B99665] hover:bg-[#B99665] hover:-translate-y-0.5"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#B99665]">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B3B5B4]">
              {servicesData.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {svc.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#about" className="transition-colors hover:text-white">
                  About Atharva Advisors
                </Link>
              </li>
            </ul>
          </div>

          {/* Knowledge Centre Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#B99665]">
              Knowledge Centre
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B3B5B4]">
              <li>
                <Link
                  href="/knowledge-centre?category=Direct+tax"
                  className="transition-colors hover:text-white"
                >
                  Direct Tax
                </Link>
              </li>
              <li>
                <Link
                  href="/knowledge-centre?category=Indirect+tax"
                  className="transition-colors hover:text-white"
                >
                  Indirect Tax
                </Link>
              </li>
              <li>
                <Link
                  href="/knowledge-centre?category=Customs+and+International+Trade+Advisory"
                  className="transition-colors hover:text-white"
                >
                  Customs & Trade
                </Link>
              </li>
            </ul>
          </div>

          {/* Dummy Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#B99665]">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#B3B5B4]">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#B99665] mt-0.5 shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#B99665] mt-0.5 shrink-0" />
                <div>
                  <div>{siteConfig.contact.phone}</div>
                  <div className="text-xs text-white/50">{siteConfig.contact.secondaryPhone}</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#B99665] mt-0.5 shrink-0" />
                <span className="text-xs leading-relaxed">
                  {siteConfig.contact.offices[0].address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Cookie Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B3B5B4]">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <button
              type="button"
              onClick={openCookieSettings}
              className="inline-flex items-center gap-1.5 text-[#B99665] hover:text-white transition-colors"
            >
              <Cookie className="h-3.5 w-3.5" />
              <span>Manage Cookie Preferences</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
