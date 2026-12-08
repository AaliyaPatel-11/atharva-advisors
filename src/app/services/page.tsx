import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data/services";
import { ScrollReveal, SplitTextReveal } from "@/components/MotionReveal";

export const metadata = {
  title: "Services",
  description:
    "Explore Atharva Advisors services across Direct Tax & Regulatory, Goods and Services Tax (GST), and Customs & International Trade Advisory.",
};

export default function ServicesOverviewPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[#162134] py-20 text-white">
        <img
          src="/images/global-strategy.jpg"
          alt="Atharva Advisors Services"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#162134] via-[#162134]/90 to-[#342F59]/85"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B99665] hover:text-white mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B99665]">
            Our Services
          </p>
          <SplitTextReveal
            as="h1"
            text="Integrated Tax, Regulatory & Trade Practices"
            mode="words"
            staggerMs={55}
            immediate
            className="mt-3 font-serif-display text-4xl sm:text-5xl font-semibold"
          />
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#B3B5B4]">
            Strategic advisory services engineered for clarity across domestic taxation, GST
            compliance, and cross-border customs regimes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {servicesData.map((svc, idx) => (
          <div
            key={svc.slug}
            className="grid grid-cols-1 gap-8 overflow-hidden rounded-3xl border border-[#B3B5B4]/35 bg-[#F3F5F4]/50 p-6 sm:p-10 lg:grid-cols-12 items-center"
          >
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
              <div className="overflow-hidden rounded-2xl bg-[#162134] shadow-lg">
                <img
                  src={svc.heroImage}
                  alt={svc.title}
                  className="h-72 w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B99665]">
                Practice 0{idx + 1}
              </span>
              <h2 className="font-serif-display text-3xl font-semibold text-[#162134]">
                {svc.title}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#162134]/80">
                {svc.overview}
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-2">
                {svc.subServices.slice(0, 4).map((sub) => (
                  <div key={sub.number} className="flex items-start gap-2 text-xs text-[#162134]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B99665]" />
                    <span className="font-medium">{sub.title}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3">
                <Link
                  href={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#162134] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#B99665]"
                >
                  <span>Explore {svc.shortTitle}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
