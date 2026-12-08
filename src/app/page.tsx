import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { readKnowledgeArticles } from "@/lib/knowledge";
import {
  AboutInteractiveSection,
  HeroInteractive,
  ServicesInteractiveSection,
} from "@/components/HomeInteractive";
import { KnowledgeHub } from "@/components/KnowledgeHub";
import { ContactSection } from "@/components/ContactSection";
import { ScrollReveal, SplitTextReveal } from "@/components/MotionReveal";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const articles = await readKnowledgeArticles();

  return (
    <>
      <HeroInteractive />

      <AboutInteractiveSection />

      <ServicesInteractiveSection />

      {/* Knowledge Centre Section */}
      <section id="knowledge-centre" className="bg-[#F3F5F4] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B99665]">
                Knowledge Centre
              </p>
              <SplitTextReveal
                as="h2"
                text="Insights, Tax Alerts & Trade Briefs"
                mode="words"
                staggerMs={55}
                className="mt-2 font-serif-display text-3xl sm:text-5xl font-semibold text-[#162134]"
              />
              <p className="mt-3 text-sm sm:text-base text-[#162134]/75">
                Explore analytical updates across Direct Tax, Indirect Tax, and Customs &
                International Trade Advisory.
              </p>
            </div>

            <Link
              href="/knowledge-centre"
              className="inline-flex items-center gap-2 rounded-full bg-[#162134] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#B99665]"
            >
              <span>View Full Knowledge Centre</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <ScrollReveal>
            <KnowledgeHub initialArticles={articles} limit={6} />
          </ScrollReveal>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
