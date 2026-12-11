"use client";

import { useState } from "react";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import type { ServiceSubItem } from "@/data/services";

export function ServiceAccordion({ items }: { items: ServiceSubItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.number}
            className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
              isOpen
                ? "border-[#0098BB] bg-white shadow-[0_14px_40px_rgba(4,24,90,0.08)]"
                : "border-[#B3B5B4]/35 bg-[#F3F5F4]/60 hover:border-[#0098BB]/60 hover:bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
            >
              <div className="flex items-center gap-4">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors ${
                    isOpen
                      ? "bg-[#04185A] text-[#0098BB]"
                      : "bg-white text-[#04185A] border border-[#B3B5B4]/40"
                  }`}
                >
                  {item.number}
                </span>
                <span className="font-serif-display text-lg sm:text-xl font-semibold text-[#04185A]">
                  {item.title}
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#0098BB] transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-[#F3F5F4] px-5 pb-5 pt-4 sm:px-6 sm:pl-[4.75rem]">
                {item.intro && (
                  <p className="mb-3.5 text-sm leading-relaxed text-[#04185A]/80">
                    {item.intro}
                  </p>
                )}
                <ul className="space-y-2.5">
                  {item.points.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#04185A]/80"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0098BB]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
