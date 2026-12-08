"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Globe2,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { ServiceAccordion } from "@/components/ServiceAccordion";
import { ScrollReveal, SplitTextReveal } from "@/components/MotionReveal";

const HERO_PILLARS = [
  {
    key: "transactions",
    label: "Transactions",
    title: "Deal & Capital Architecture",
    desc: "Structuring mergers, acquisitions, investments, and group reorganisations with tax certainty from day one.",
    metric: "M&A & Structuring",
  },
  {
    key: "tax",
    label: "Taxation",
    title: "Direct, GST & Trade Precision",
    desc: "Coordinated advisory across corporate tax, GST supply chains, and customs duty optimisation.",
    metric: "3 Core Tax Practices",
  },
  {
    key: "regulatory",
    label: "Regulatory",
    title: "Defensible Governance",
    desc: "Positions engineered to withstand departmental scrutiny, FEMA frameworks, and appellate review.",
    metric: "Audit-Ready Positions",
  },
];

const CORE_VALUES = [
  {
    title: "Clarity in Complexity",
    icon: Sparkles,
    summary:
      "We distil overlapping income-tax, GST, customs, and regulatory rules into decisive, actionable advice for leadership teams.",
    image: "/images/hero-bulb.jpg",
  },
  {
    title: "Global & Cross-Border Perspective",
    icon: Globe2,
    summary:
      "From Free Trade Agreements and SVB representation to cross-border holding structures, we align domestic execution with international realities.",
    image: "/images/globe-earth.jpg",
  },
  {
    title: "Commercial Pragmatism",
    icon: Compass,
    summary:
      "Tax is never treated as an isolated compliance afterthought—every position supports cash flow, supply-chain efficiency, and business scale.",
    image: "/images/city-globe.jpg",
  },
  {
    title: "Scrutiny-Resilient Defence",
    icon: Scale,
    summary:
      "Every opinion, valuation benchmark, and exemption claim is built with rigorous documentation to endure regulatory audits and litigation.",
    image: "/images/vector-globe.jpg",
  },
];

export function HeroInteractive() {
  const heroRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const glowOverlayRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [activePillar, setActivePillar] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (bgImgRef.current) {
        bgImgRef.current.style.transform = `translate3d(${(x - 50) * -0.14}px, ${(y - 50) * -0.14}px, 0) scale(1.04)`;
      }
      if (glowOverlayRef.current) {
        glowOverlayRef.current.style.background = `radial-gradient(600px circle at ${x}% ${y}%, rgba(185,150,101,0.22), transparent 60%)`;
      }
    });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#162134] text-white"
    >
      {/* Background Hero Image */}
      <img
        ref={bgImgRef}
        src="/images/hero-bulb.jpg"
        alt="Strategic Clarity"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 ease-out will-change-transform"
        style={{ transform: "scale(1.04)" }}
      />

      {/* Brand Navy + Deep Purple Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(22,33,52,0.95) 0%, rgba(22,33,52,0.78) 52%, rgba(52,47,89,0.88) 100%)",
        }}
      />

      {/* Interactive Cursor Spotlight Glow (updated via DOM ref, zero React lag) */}
      <div
        ref={glowOverlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(600px circle at 50% 40%, rgba(185,150,101,0.22), transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B99665]/40 bg-white/5 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#B99665]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B99665]">
                Atharva Advisors
              </span>
            </div>

            <SplitTextReveal
              as="h1"
              text={siteConfig.tagline}
              mode="words"
              staggerMs={65}
              immediate
              className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-white"
            />

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#F3F5F4]/85">
              {siteConfig.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/#services"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#B99665] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-white hover:text-[#162134]"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/knowledge-centre"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#B99665] hover:text-[#B99665]"
              >
                <span>Knowledge Centre</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Interactive Focus Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-[#162134]/85 p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B99665]">
                  Advisory Lens
                </span>
                <span className="text-xs text-[#B3B5B4]">Interactive Overview</span>
              </div>

              {/* Pillar Tabs */}
              <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-white/5 p-1.5">
                {HERO_PILLARS.map((pillar, idx) => (
                  <button
                    key={pillar.key}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                      activePillar === idx
                        ? "bg-[#B99665] text-white shadow"
                        : "text-[#B3B5B4] hover:text-white"
                    }`}
                  >
                    {pillar.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 min-h-[145px]">
                <span className="inline-block rounded-full bg-[#342F59] px-3 py-1 text-[11px] font-semibold text-[#B99665]">
                  {HERO_PILLARS[activePillar].metric}
                </span>
                <h2 className="mt-3 font-serif-display text-2xl font-semibold text-white">
                  {HERO_PILLARS[activePillar].title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#B3B5B4]">
                  {HERO_PILLARS[activePillar].desc}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-center">
                <Link
                  href="/services/direct-tax"
                  className="rounded-xl bg-white/5 p-2.5 transition-colors hover:bg-white/10"
                >
                  <div className="text-xs font-semibold text-[#B99665]">Direct Tax</div>
                  <div className="mt-0.5 text-[11px] text-[#B3B5B4]">6 Practices</div>
                </Link>
                <Link
                  href="/services/goods-and-services-tax"
                  className="rounded-xl bg-white/5 p-2.5 transition-colors hover:bg-white/10"
                >
                  <div className="text-xs font-semibold text-[#B99665]">GST</div>
                  <div className="mt-0.5 text-[11px] text-[#B3B5B4]">7 Practices</div>
                </Link>
                <Link
                  href="/services/customs-international-trade"
                  className="rounded-xl bg-white/5 p-2.5 transition-colors hover:bg-white/10"
                >
                  <div className="text-xs font-semibold text-[#B99665]">Customs</div>
                  <div className="mt-0.5 text-[11px] text-[#B3B5B4]">9 Practices</div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutInteractiveSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = CORE_VALUES[selectedIdx];

  return (
    <section id="about" className="bg-[#F3F5F4] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Interactive Visual Stack */}
          <ScrollReveal className="lg:col-span-6">
            <div
              data-cursor-label="EXPLORE"
              className="group relative overflow-hidden rounded-3xl bg-[#162134] shadow-2xl"
            >
              <img
                src={active.image}
                alt={active.title}
                loading="lazy"
                decoding="async"
                className="h-[380px] sm:h-[440px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#162134] via-[#162134]/35 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-[#162134]/85 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B99665]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>The Atharva Standard</span>
                </div>
                <h3 className="mt-2 font-serif-display text-2xl font-semibold text-white">
                  {active.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F3F5F4]/85">
                  {active.summary}
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Narrative & Interactive Core Value Selector */}
          <ScrollReveal delayMs={120} className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B99665]">
                About Atharva Advisors
              </p>
              <SplitTextReveal
                as="h2"
                text="Strategic Tax & Regulatory Counsel Built for Decisive Action"
                mode="words"
                staggerMs={45}
                className="mt-3 font-serif-display text-3xl sm:text-4xl font-semibold text-[#162134] leading-tight"
              />
              <p className="mt-4 text-base leading-relaxed text-[#162134]/75">
                {siteConfig.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CORE_VALUES.map((val, idx) => {
                const Icon = val.icon;
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={val.title}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-[#B99665] bg-white shadow-md"
                        : "border-[#B3B5B4]/35 bg-white/60 hover:bg-white hover:border-[#B99665]/50"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                          isSelected
                            ? "bg-[#162134] text-[#B99665]"
                            : "bg-[#F3F5F4] text-[#342F59]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-semibold text-sm text-[#162134]">
                        {val.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <div className="flex items-center gap-3">
                <img
                  src="/images/logo-full.png"
                  alt="Atharva Advisors"
                  loading="lazy"
                  className="h-14 w-auto object-contain"
                />
                <div className="border-l border-[#B3B5B4]/50 pl-3 text-xs text-[#162134]/70">
                  <div className="font-semibold text-[#162134]">Transactions • Tax • Regulatory</div>
                  <div>Serving enterprises, startups & global groups</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export function ServicesInteractiveSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = servicesData[activeIndex];

  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading — explicitly "Services" */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B99665]">
              Services
            </p>
            <SplitTextReveal
              as="h2"
              text="Focused Advisory Across Every Tax Frontier"
              mode="words"
              staggerMs={50}
              className="mt-2 font-serif-display text-3xl sm:text-5xl font-semibold text-[#162134]"
            />
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#162134] hover:text-[#B99665]"
          >
            <span>Compare All Practices</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Practice Selector Cards */}
        <ScrollReveal className="grid grid-cols-1 gap-5 md:grid-cols-3 mb-10">
          {servicesData.map((svc, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={svc.slug}
                type="button"
                data-cursor-label="SELECT"
                onClick={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 ${
                  active
                    ? "border-[#B99665] bg-[#162134] text-white shadow-[0_20px_50px_rgba(22,33,52,0.22)] -translate-y-1"
                    : "border-[#B3B5B4]/40 bg-[#F3F5F4]/70 text-[#162134] hover:border-[#B99665]/70 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold uppercase tracking-widest ${
                      active ? "text-[#B99665]" : "text-[#342F59]"
                    }`}
                  >
                    0{idx + 1} / Practice
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      active
                        ? "bg-[#B99665]/20 text-[#B99665]"
                        : "bg-white text-[#162134]/70"
                    }`}
                  >
                    {svc.subServices.length} Modules
                  </span>
                </div>

                <h3 className="mt-4 font-serif-display text-2xl font-semibold">
                  {svc.shortTitle}
                </h3>
                <p
                  className={`mt-2 line-clamp-2 text-xs leading-relaxed ${
                    active ? "text-[#B3B5B4]" : "text-[#162134]/70"
                  }`}
                >
                  {svc.subtitle}
                </p>
              </button>
            );
          })}
        </ScrollReveal>

        {/* Active Practice Detail Split View */}
        <ScrollReveal delayMs={100}>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start rounded-3xl border border-[#B3B5B4]/30 bg-[#F3F5F4]/40 p-6 sm:p-10">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative overflow-hidden rounded-2xl bg-[#162134] shadow-lg">
                <img
                  src={current.heroImage}
                  alt={current.title}
                  loading="lazy"
                  decoding="async"
                  className="h-64 w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#162134]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="rounded-full bg-[#B99665] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Service Practice
                  </span>
                  <h3 className="mt-2 font-serif-display text-2xl font-semibold text-white">
                    {current.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#162134]/80">
                {current.overview}
              </p>

              <div className="space-y-2">
                {current.highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#162134]">
                    <CheckCircle2 className="h-4 w-4 text-[#B99665] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href={`/services/${current.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#162134] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#B99665]"
                >
                  <span>Open Full {current.shortTitle} Page</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#342F59]">
                  Our Services Include ({current.subServices.length})
                </span>
                <span className="text-xs text-[#162134]/60">Click any module to expand</span>
              </div>
              <ServiceAccordion items={current.subServices} />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
