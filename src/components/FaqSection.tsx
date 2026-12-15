"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { PORTFOLIO_FAQS } from "@/lib/seo-schema";
import { SectionHeading } from "./SectionHeading";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
                className="relative rounded-2xl overflow-hidden transition-all duration-300"
                style={{
                  background: "rgba(10, 10, 16, 0.82)",
                  backdropFilter: "blur(22px) saturate(155%)",
                  WebkitBackdropFilter: "blur(22px) saturate(155%)",
                  border: isOpen
                    ? "1px solid rgba(255, 160, 18, 0.42)"
                    : "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow: isOpen
                    ? "0 16px 40px rgba(0,0,0,0.5), 0 0 24px rgba(255,160,18,0.1)"
                    : "0 10px 28px rgba(0,0,0,0.35)",
                }}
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
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer group"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <HelpCircle
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          isOpen
                            ? "text-[#FFA012]"
                            : "text-gray-500 group-hover:text-[#FFA012]"
                        }`}
                      />
                      <span className="text-sm sm:text-base font-bold text-white group-hover:text-[#FFD012] transition-colors">
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#FFA012] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                {/* Keep answers in SSR DOM for full search engine crawlability */}
                <div
                  id={panelId}
                  className={
                    isOpen
                      ? "px-5 sm:px-6 pb-5 pt-0 text-sm text-gray-300 leading-relaxed border-t border-white/[0.06]"
                      : "hidden"
                  }
                >
                  <p className="pt-3.5 pl-7">{faq.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
