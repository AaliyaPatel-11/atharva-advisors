"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Search,
  X,
} from "lucide-react";
import type { KnowledgeArticle } from "@/lib/knowledge";

const CATEGORIES = [
  "All",
  "Direct tax",
  "Indirect tax",
  "Customs and International Trade Advisory",
] as const;

interface KnowledgeHubProps {
  initialArticles: KnowledgeArticle[];
  initialCategory?: string;
  limit?: number;
  enableSearch?: boolean;
}

export function KnowledgeHub({
  initialArticles,
  initialCategory = "All",
  limit,
  enableSearch = false,
}: KnowledgeHubProps) {
  const normalizedInitial =
    CATEGORIES.find((c) => c.toLowerCase() === initialCategory.toLowerCase()) || "All";

  const [selectedCategory, setSelectedCategory] = useState<string>(normalizedInitial);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(null);

  const filteredArticles = useMemo(() => {
    const byCat =
      selectedCategory === "All"
        ? initialArticles
        : initialArticles.filter(
            (a) => a.category.toLowerCase() === selectedCategory.toLowerCase()
          );

    const bySearch = searchQuery.trim()
      ? byCat.filter(
          (a) =>
            a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.tag.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : byCat;

    return typeof limit === "number" ? bySearch.slice(0, limit) : bySearch;
  }, [initialArticles, selectedCategory, searchQuery, limit]);

  return (
    <div>
      {/* Controls Row */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-10">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-[#162134] text-white shadow-md"
                    : "bg-[#F3F5F4] text-[#162134] hover:bg-[#B99665]/20"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {enableSearch && (
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B3B5B4]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search insights..."
                className="w-full rounded-full border border-[#B3B5B4]/50 bg-white pl-10 pr-4 py-2 text-sm text-[#162134] outline-none transition-colors focus:border-[#B99665]"
              />
            </div>
          </div>
        )}
      </div>

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#B3B5B4] bg-[#F3F5F4] p-12 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-[#B99665]" />
          <h3 className="mt-4 font-serif-display text-2xl font-semibold text-[#162134]">
            No publications found
          </h3>
          <p className="mt-2 text-sm text-[#162134]/70">
            Try switching categories or adjusting your search query.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              data-cursor-label="READ"
              onClick={() => setActiveArticle(article)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveArticle(article);
                }
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#B3B5B4]/30 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B99665]/60 hover:shadow-[0_20px_50px_rgba(22,33,52,0.1)]"
            >
              <div className="relative h-48 overflow-hidden bg-[#162134]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#162134]/80 via-[#162134]/20 to-transparent" />
                <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#162134]/85 backdrop-blur-sm px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#B99665]">
                    {article.tag}
                  </span>
                </div>
                <span className="absolute bottom-3 left-3.5 right-3.5 text-[11px] font-medium text-white/90">
                  {article.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-4 text-xs text-[#162134]/60">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#B99665]" />
                    {article.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#B99665]" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="mt-3 font-serif-display text-xl font-semibold leading-snug text-[#162134] transition-colors group-hover:text-[#342F59]">
                  {article.title}
                </h3>

                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#162134]/75">
                  {article.summary}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#F3F5F4] pt-4 text-xs font-semibold text-[#162134]">
                  <span className="text-[#162134]/65">{article.author}</span>
                  <span className="inline-flex items-center gap-1 text-[#B99665] group-hover:translate-x-1 transition-transform">
                    Read Brief <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[950] flex items-center justify-center bg-[#162134]/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#162134]">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#162134] via-[#162134]/40 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#162134] shadow-md hover:bg-[#B99665] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-5 left-6 right-6">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="rounded-full bg-[#B99665] px-3 py-0.5 text-[11px] font-semibold text-white">
                    {activeArticle.category}
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-medium text-white">
                    {activeArticle.tag}
                  </span>
                </div>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
                  {activeArticle.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-4 border-b border-[#F3F5F4] pb-4 text-xs text-[#162134]/65">
                <span className="font-semibold text-[#162134]">{activeArticle.author}</span>
                <span>•</span>
                <span>{activeArticle.publishedAt}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <p className="mt-5 rounded-xl bg-[#F3F5F4] p-4 text-sm font-medium leading-relaxed text-[#162134] border-l-4 border-[#B99665]">
                {activeArticle.summary}
              </p>

              <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#162134]/85">
                {activeArticle.content.split(/\n\s*\n/).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F3F5F4] pt-5">
                <Link
                  href="/#contact"
                  onClick={() => setActiveArticle(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#162134] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#B99665]"
                >
                  Discuss This Update With Our Team <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="rounded-full border border-[#B3B5B4] px-5 py-2 text-xs font-semibold text-[#162134] hover:bg-[#F3F5F4]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
