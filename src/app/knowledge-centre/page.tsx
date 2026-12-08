import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { readKnowledgeArticles } from "@/lib/knowledge";
import { KnowledgeHub } from "@/components/KnowledgeHub";
import { SplitTextReveal } from "@/components/MotionReveal";

export const dynamic = "force-dynamic";

export default async function KnowledgeCentrePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const articles = await readKnowledgeArticles();

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-[#162134] py-20 text-white">
        <img
          src="/images/vector-globe.jpg"
          alt="Global Regulatory Insights"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#162134] via-[#162134]/90 to-[#342F59]/80"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B99665] hover:text-white mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B99665]">
            Insights & Regulatory Alerts
          </p>
          <SplitTextReveal
            as="h1"
            text="Knowledge Centre"
            mode="chars"
            staggerMs={35}
            immediate
            className="mt-3 font-serif-display text-4xl sm:text-5xl font-semibold tracking-tight"
          />
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#B3B5B4]">
            Curated tax alerts, technical briefs, and policy commentary across Direct Tax,
            Indirect Tax, and Customs & International Trade Advisory.
          </p>
        </div>
      </section>

      {/* Main Knowledge Archive */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <KnowledgeHub
          initialArticles={articles}
          initialCategory={params.category || "All"}
          enableSearch
        />
      </section>
    </div>
  );
}
