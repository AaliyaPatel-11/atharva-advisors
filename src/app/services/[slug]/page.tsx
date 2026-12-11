import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data/services";
import { ServiceAccordion } from "@/components/ServiceAccordion";
import { ScrollReveal, SplitTextReveal } from "@/components/MotionReveal";

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.shortTitle,
    description: service.overview,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = servicesData.filter((s) => s.slug !== slug);

  return (
    <div className="bg-white">
      {/* Practice Hero */}
      <section className="relative overflow-hidden bg-[#04185A] py-20 sm:py-24 text-white">
        <img
          src={service.heroImage}
          alt={service.title}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04185A] via-[#04185A]/88 to-[#006AA2]/85"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0098BB] hover:text-white mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Services
          </Link>

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#0098BB]">
            Services
          </p>
          <SplitTextReveal
            as="h1"
            text={service.title}
            mode="words"
            staggerMs={55}
            immediate
            className="mt-3 max-w-4xl font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight"
          />
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#F3F5F4]/85">
            {service.subtitle}
          </p>
        </div>
      </section>

      {/* Strategic Overview + Highlights */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-[#F3F5F4] p-7 border border-[#B3B5B4]/30">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0098BB]">
                Practice Overview
              </span>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#04185A]/85">
                {service.overview}
              </p>

              <div className="mt-6 space-y-2.5 border-t border-[#B3B5B4]/30 pt-5">
                {service.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5 text-sm font-medium text-[#04185A]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0098BB]" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl bg-[#04185A] shadow-lg">
              <img
                src={service.secondaryImage}
                alt={service.shortTitle}
                className="h-56 w-full object-cover"
              />
              <div className="p-6 text-white">
                <h3 className="font-serif-display text-xl font-semibold">
                  Speak with our {service.shortTitle} desk
                </h3>
                <p className="mt-1.5 text-xs text-[#B3B5B4]">
                  Schedule an initial advisory discussion tailored to your business structure.
                </p>
                <Link
                  href="/#contact"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0098BB] px-5 py-2.5 text-xs font-semibold text-white hover:bg-white hover:text-[#04185A]"
                >
                  <span>Let&apos;s Converse</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Detailed Sub-Services Accordion */}
          <ScrollReveal className="lg:col-span-7">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#0098BB]">
                Scope of Advisory
              </p>
              <SplitTextReveal
                as="h2"
                text="Our Services Include"
                mode="words"
                staggerMs={55}
                className="mt-2 font-serif-display text-3xl font-semibold text-[#04185A]"
              />
            </div>
            <ServiceAccordion items={service.subServices} />
          </ScrollReveal>
        </div>
      </section>

      {/* Other Services Cross-Navigation */}
      <section className="bg-[#F3F5F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#04185A] mb-8">
            Explore Other Advisory Services
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                data-cursor-label="VIEW"
                className="group flex flex-col justify-between rounded-2xl border border-[#B3B5B4]/35 bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#0098BB] hover:shadow-xl"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0098BB]">
                    Service Practice
                  </span>
                  <h3 className="mt-2 font-serif-display text-2xl font-semibold text-[#04185A] group-hover:text-[#006AA2]">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#04185A]/70">{other.subtitle}</p>
                </div>
                <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#04185A] group-hover:text-[#0098BB]">
                  <span>View Services</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
