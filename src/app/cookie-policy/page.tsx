"use client";

import Link from "next/link";
import { ArrowLeft, Cookie, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function CookiePolicyPage() {
  const openCookiePreferences = () => {
    window.dispatchEvent(new CustomEvent("open-cookie-settings"));
  };

  return (
    <div className="bg-white">
      <section className="bg-[#04185A] py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0098BB] hover:text-white mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>
          <div className="flex items-center gap-3">
            <Cookie className="h-7 w-7 text-[#0098BB]" />
            <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold">
              Cookie Policy
            </h1>
          </div>
          <p className="mt-3 text-sm text-[#B3B5B4]">
            Effective Date: December 2026 • {siteConfig.name}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 space-y-10 text-[#04185A]">
        <div className="rounded-2xl border border-[#0098BB]/40 bg-[#F3F5F4] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-[#04185A]">
              Manage Your Consent At Any Time
            </h2>
            <p className="mt-1 text-sm text-[#04185A]/75">
              Update or withdraw your optional cookie preferences with one click.
            </p>
          </div>
          <button
            type="button"
            onClick={openCookiePreferences}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#04185A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0098BB]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Open Cookie Preferences</span>
          </button>
        </div>

        <div className="space-y-4">
          <h2 className="font-serif-display text-2xl font-semibold text-[#04185A]">
            1. What Are Cookies?
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#04185A]/80">
            Cookies and similar browser storage technologies are small text files stored on your
            device when you visit a website. They help the site operate reliably, preserve your
            security and consent preferences, and provide aggregated insights into how visitors
            engage with our publications and advisory pages.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="font-serif-display text-2xl font-semibold text-[#04185A]">
            2. Categories of Cookies We Use
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[#B3B5B4]/40 bg-[#F3F5F4]/60 p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#04185A]">
                <ShieldCheck className="h-4 w-4 text-[#0098BB]" />
                <span>Strictly Necessary</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#04185A]/75">
                Essential for core navigation, session integrity, storing your cookie consent choice,
                and authenticating Knowledge Centre administrators. These cannot be disabled.
              </p>
            </div>

            <div className="rounded-2xl border border-[#B3B5B4]/40 bg-[#F3F5F4]/60 p-5">
              <div className="text-sm font-bold text-[#04185A]">Analytics Cookies</div>
              <p className="mt-2 text-xs leading-relaxed text-[#04185A]/75">
                Optional cookies that help us measure aggregate traffic across Direct Tax,
                Indirect Tax, and Customs publications so we can improve technical relevance.
              </p>
            </div>

            <div className="rounded-2xl border border-[#B3B5B4]/40 bg-[#F3F5F4]/60 p-5">
              <div className="text-sm font-bold text-[#04185A]">Functional Cookies</div>
              <p className="mt-2 text-xs leading-relaxed text-[#04185A]/75">
                Optional cookies that remember your UI preferences, such as selected Knowledge
                Centre category filters, for a smoother browsing experience.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-serif-display text-2xl font-semibold text-[#04185A]">
            3. Browser Controls & Contact
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#04185A]/80">
            In addition to our preference banner, most web browsers allow you to inspect, block,
            or delete cookies via browser settings. Disabling strictly necessary storage may affect
            certain site features. For any privacy or cookie questions, contact us at{" "}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-semibold text-[#0098BB] underline underline-offset-4"
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
