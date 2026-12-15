"use client";

import React, { useEffect, useRef, useState } from "react";
import { AchievementCardData } from "@/data/types";
import { SectionHeading } from "./SectionHeading";

function FlipAchievementCard({
  item,
  delayMs,
}: {
  item: AchievementCardData;
  delayMs: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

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
          className="achievement-front relative rounded-2xl p-6 min-h-[196px] flex flex-col justify-between overflow-hidden transition-transform duration-300 hover:-translate-y-1"
          style={{
            background: "rgba(10, 10, 16, 0.78)",
            backdropFilter: "blur(24px) saturate(160%)",
            WebkitBackdropFilter: "blur(24px) saturate(160%)",
            border: `1px solid ${item.accent}2a`,
            boxShadow: `0 16px 40px rgba(0,0,0,0.45), 0 0 28px ${item.accent}12`,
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
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
              {item.category}
            </span>
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: `${item.accent}18`,
                border: `1px solid ${item.accent}45`,
                boxShadow: `0 0 16px ${item.accent}25`,
              }}
            >
              <img src={item.icon} alt="" className="w-5 h-5" />
            </div>
          </div>

          <div className="my-3">
            <div
              className="section-title text-3xl sm:text-4xl font-black tracking-wide"
              style={{
                color: item.accent,
                textShadow: `0 0 24px ${item.accent}55`,
              }}
            >
              {item.metric}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Back Face (3D Flip Reveal) */}
        <div
          className="achievement-back rounded-2xl"
          style={{
            background: `linear-gradient(135deg, #090912, ${item.accent}1a)`,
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {bottomCards.map((card, i) => (
              <FlipAchievementCard
                key={card.category}
                item={card}
                delayMs={i * 100}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
