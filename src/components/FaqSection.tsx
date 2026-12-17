"use client";

import React, { useState } from "react";
import { HelpCircle } from "lucide-react";
import { PORTFOLIO_FAQS } from "@/lib/seo-schema";
import { toggleSingleIndex } from "@/utils/disclosure";
import { SectionHeading } from "./SectionHeading";
import { CollapsiblePanel, DropdownIconButton } from "./ThinLineDisclosure";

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
                    ? "border-[#9D25A3]/45 dark:border-[#E46CE7]/45"
                    : "border-[#E4E5E7] dark:border-white/[0.08]"
                }`}
              >
                {isOpen && (
                  <div
                    className="absolute top-0 inset-x-0 h-[1.5px]"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, #590B67 18%, #9D25A3 42%, #E46CE7 55%, #9D25A3 78%, transparent)",
                    }}
                  />
                )}

                <h3 className="m-0 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left">
                  <span className="flex items-center gap-3 min-w-0">
                    <HelpCircle
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isOpen
                          ? "text-[#7E1885] dark:text-[#E46CE7]"
                          : "text-[#74767E] dark:text-gray-500"
                      }`}
                    />
                    <span className="text-sm sm:text-base font-bold text-[#222325] dark:text-white">
                      {faq.question}
                    </span>
                  </span>
                  <DropdownIconButton
                    isOpen={isOpen}
                    onClick={() => setOpenIndex((prev) => toggleSingleIndex(prev, idx))}
                    controls={panelId}
                    label={`Toggle answer for ${faq.question}`}
                    size="sm"
                    accentColor="#E46CE7"
                    iconClassName="text-[#74767E] dark:text-white/55 group-hover:text-[#7E1885] dark:group-hover:text-[#E46CE7]"
                  />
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
