"use client";

import React, { useEffect, useRef, useState } from "react";
import { AchievementCardData } from "@/data/types";
import { buildDisclosurePanelId } from "@/utils/disclosure";
import { SectionHeading } from "./SectionHeading";
import { CircleChevronIcon, CollapsiblePanel } from "./ThinLineDisclosure";

function FlipAchievementCard({
  item,
  delayMs,
}: {
  item: AchievementCardData;
  delayMs: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const panelId = buildDisclosurePanelId("achievement-desc", item.category);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setTimeout(() => setRevealed(true), delayMs);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delayMs]);

  return (
    <div ref={ref} className="achievement-flip-wrapper">
      <div className={`achievement-flipper ${revealed ? "" : "is-back"}`}>
        {/* Front Face */}
        <div
          className="achievement-front portfolio-card relative rounded-2xl p-5 sm:p-6 min-h-[146px] flex flex-col justify-between overflow-hidden hover:-translate-y-1"
          style={{
            border: `1px solid ${item.accent}35`,
          }}
        >
          <div
            className="absolute top-0 inset-x-0 h-[1.5px]"
            style={{
              background: `linear-gradient(90deg, transparent, ${item.accent}90 30%, ${item.accent} 50%, ${item.accent}90 70%, transparent)`,
              boxShadow: `0 0 12px ${item.accent}`,
            }}
          />

          <div className="flex items-start justify-between gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#74767E] dark:text-white/50">
              {item.category}
            </span>
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: `${item.accent}18`,
                border: `1px solid ${item.accent}45`,
                boxShadow: `0 0 16px ${item.accent}20`,
              }}
            >
              <img src={item.icon} alt="" className="w-5 h-5" />
            </div>
          </div>

          <div className="mt-3">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              aria-label={`Toggle description for ${item.category}`}
              className="group w-full flex items-center justify-between gap-3 text-left cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
            >
              <span
                className="section-title text-3xl sm:text-4xl font-black tracking-wide"
                style={{
                  color: item.accent,
                }}
              >
                {item.metric}
              </span>
              <CircleChevronIcon
                isOpen={isOpen}
                size="sm"
                className="text-[#74767E] dark:text-white/50 group-hover:text-[#222325] dark:group-hover:text-white"
                accentColor={item.accent}
              />
            </button>

            <CollapsiblePanel id={panelId} isOpen={isOpen}>
              <p className="pt-3 mt-3 border-t border-[#E4E5E7] dark:border-white/10 text-xs sm:text-sm text-[#52545B] dark:text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </CollapsiblePanel>
          </div>
        </div>

        {/* Back Face (3D Flip Reveal) */}
        <div
          className="achievement-back rounded-2xl bg-[#F7F7F7] dark:bg-[#090912]"
          style={{
            border: `1px solid ${item.accent}35`,
          }}
        >
          <div
            className="back-grid"
            style={{ ["--gc" as string]: `${item.accent}22` }}
          />
          <div
            className="back-ring back-ring-1"
            style={{ borderColor: `${item.accent}45` }}
          />
          <div
            className="back-ring back-ring-2"
            style={{ borderColor: `${item.accent}25` }}
          />
          <span
            className="section-title text-5xl font-black opacity-40"
            style={{ color: item.accent }}
          >
            {item.backSymbol}
          </span>
        </div>
      </div>
    </div>
  );
}

export function AchievementsBento({
  topCards,
  bottomCards,
}: {
  topCards: AchievementCardData[];
  bottomCards: AchievementCardData[];
}) {
  return (
    <section
      id="achievements"
      className="relative w-full py-12 px-4 sm:px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          highlight="VERIFIED"
          rest="ACHIEVEMENTS"
          subtitle="Proven client delivery metrics across Upwork, Fiverr, GitHub, and the Reliablz ecosystem."
        />

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {topCards.map((card, i) => (
              <FlipAchievementCard
                key={card.category}
                item={card}
                delayMs={(i % 4) * 90}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bottomCards.map((card, i) => (
              <div
                key={card.category}
                className={i === 2 ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <FlipAchievementCard
                  item={card}
                  delayMs={i * 100}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
