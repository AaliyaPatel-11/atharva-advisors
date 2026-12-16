"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";

const knowledgeCategories = [
  { label: "All Insights", href: "/knowledge-centre" },
  { label: "Direct Tax", href: "/knowledge-centre?category=Direct+tax" },
  { label: "Indirect Tax", href: "/knowledge-centre?category=Indirect+tax" },
  {
    label: "Customs and International Trade",
    href: "/knowledge-centre?category=Customs+and+International+Trade",
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "knowledge" | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(4,24,90,0.08)] border-b border-[#B3B5B4]/30"
          : "bg-white border-b border-[#F3F5F4]"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        {/* Brand Lockup */}
        <Link href="/" className="flex items-center group" aria-label="Atharva Advisors Home">
          <img
            src="/images/logo-main.png"
            alt="Atharva Advisors Private Limited"
            className="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#04185A]">
          <Link
            href="/"
            className="relative py-2 transition-colors hover:text-[#0098BB] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#0098BB] after:transition-all hover:after:w-full"
          >
            Home
          </Link>

          <Link
            href="/#about"
            className="relative py-2 transition-colors hover:text-[#0098BB] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#0098BB] after:transition-all hover:after:w-full"
          >
            About Us
          </Link>

          {/* Services Dropdown (renamed from Expertise) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("services")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "services" ? null : "services")}
              className="flex items-center gap-1.5 py-2 transition-colors hover:text-[#0098BB]"
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  openMenu === "services" ? "rotate-180 text-[#0098BB]" : ""
                }`}
              />
            </button>

            {openMenu === "services" && (
              <div className="absolute left-0 top-full w-80 pt-2">
                <div className="rounded-xl border border-[#B3B5B4]/30 bg-white p-2 shadow-2xl">
                  <Link
                    href="/#services"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0098BB] hover:bg-[#F3F5F4]"
                  >
                    <span>All Advisory Services</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <div className="my-1 border-t border-[#F3F5F4]" />
                  {servicesData.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#F3F5F4]"
                    >
                      <div className="font-semibold text-[#04185A]">{svc.shortTitle}</div>
                      <div className="mt-0.5 line-clamp-1 text-xs text-[#04185A]/65">
                        {svc.highlights[0]}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Knowledge Centre Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("knowledge")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "knowledge" ? null : "knowledge")}
              className="flex items-center gap-1.5 py-2 transition-colors hover:text-[#0098BB]"
            >
              <span>Knowledge Centre</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  openMenu === "knowledge" ? "rotate-180 text-[#0098BB]" : ""
                }`}
              />
            </button>

            {openMenu === "knowledge" && (
              <div className="absolute left-0 top-full w-80 pt-2">
                <div className="rounded-xl border border-[#B3B5B4]/30 bg-white p-2 shadow-2xl">
                  {knowledgeCategories.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm text-[#04185A] transition-colors hover:bg-[#F3F5F4] hover:text-[#0098BB]"
                    >
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#contact"
            className="relative py-2 transition-colors hover:text-[#0098BB] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#0098BB] after:transition-all hover:after:w-full"
          >
            Contact Us
          </Link>

          <Link
            href="/careers"
            className="relative py-2 transition-colors hover:text-[#0098BB] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#0098BB] after:transition-all hover:after:w-full"
          >
            Careers
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#04185A] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#0098BB] hover:shadow-lg"
          >
            <span>Let&apos;s Converse</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden rounded-lg p-2 text-[#04185A] hover:bg-[#F3F5F4]"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#F3F5F4] bg-white px-4 py-5 shadow-xl">
          <div className="space-y-4 text-sm font-medium text-[#04185A]">
            <Link href="/" onClick={() => setMobileOpen(false)} className="block py-1">
              Home
            </Link>
            <Link href="/#about" onClick={() => setMobileOpen(false)} className="block py-1">
              About Us
            </Link>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#0098BB] mb-1.5">
                Services
              </div>
              <div className="space-y-2 pl-3 border-l-2 border-[#0098BB]/40">
                {servicesData.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1"
                  >
                    {svc.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#0098BB] mb-1.5">
                Knowledge Centre
              </div>
              <div className="space-y-2 pl-3 border-l-2 border-[#006AA2]/30">
                {knowledgeCategories.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="block py-1"
            >
              Contact Us
            </Link>
            <Link
              href="/careers"
              onClick={() => setMobileOpen(false)}
              className="block py-1"
            >
              Careers
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#04185A] px-5 py-3 text-sm font-semibold text-white"
            >
              Let&apos;s Converse
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
