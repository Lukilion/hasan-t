"use client";

import React, { useState } from "react";
import { HelpCircle } from "lucide-react";
import { PORTFOLIO_FAQS } from "@/lib/seo-schema";
import { toggleSingleIndex } from "@/utils/disclosure";
import { SectionHeading } from "./SectionHeading";
import { CircleChevronIcon, CollapsiblePanel } from "./ThinLineDisclosure";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative w-full py-12 px-4 sm:px-6 md:px-10"
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          id="faq-heading"
          highlight="FREQUENTLY"
          rest="ASKED"
          subtitle="Quick answers about Hasan Tareen (Hasan T.), full-stack web engineering, technical & local SEO, and working with Reliablz."
        />

        <div className="space-y-3">
          {PORTFOLIO_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <article
                key={faq.question}
                className={`portfolio-card relative rounded-2xl overflow-hidden transition-all duration-300 border ${
                  isOpen
                    ? "border-[#C87200]/45 dark:border-[#FFA012]/42"
                    : "border-[#E4E5E7] dark:border-white/[0.08]"
                }`}
              >
                {isOpen && (
                  <div
                    className="absolute top-0 inset-x-0 h-[1.5px]"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, #ffa01295 30%, #ffd012 50%, #ffa01295 70%, transparent)",
                    }}
                  />
                )}

                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex((prev) => toggleSingleIndex(prev, idx))}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFA012]"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <HelpCircle
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          isOpen
                            ? "text-[#B45309] dark:text-[#FFA012]"
                            : "text-[#74767E] dark:text-gray-500 group-hover:text-[#B45309] dark:group-hover:text-[#FFA012]"
                        }`}
                      />
                      <span className="text-sm sm:text-base font-bold text-[#222325] dark:text-white group-hover:text-[#B45309] dark:group-hover:text-[#FFD012] transition-colors">
                        {faq.question}
                      </span>
                    </span>
                    <CircleChevronIcon
                      isOpen={isOpen}
                      size="sm"
                      className="text-[#74767E] dark:text-white/55 group-hover:text-[#B45309] dark:group-hover:text-[#FFD012]"
                      accentColor="#FFA012"
                    />
                  </button>
                </h3>

                {/* Keep answers in SSR DOM for full search engine crawlability */}
                <CollapsiblePanel id={panelId} isOpen={isOpen}>
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-[#52545B] dark:text-gray-300 leading-relaxed border-t border-[#E4E5E7] dark:border-white/[0.06]">
                    <p className="pt-3.5 pl-7">{faq.answer}</p>
                  </div>
                </CollapsiblePanel>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
