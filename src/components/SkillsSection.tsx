"use client";

import React from "react";
import { TechItem } from "@/data/types";
import { SectionHeading } from "./SectionHeading";

interface SkillsSectionProps {
  coreSkills: TechItem[];
  languages: TechItem[];
  frameworks: TechItem[];
  tools: TechItem[];
}

function SkillPill({ item }: { item: TechItem }) {
  const isWhiteIcon =
    item.icon.endsWith("/FFFFFF") || item.icon.endsWith("/E8EDF2");
  return (
    <div
      tabIndex={0}
      className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 focus:outline-none cursor-default bg-white/80 dark:bg-transparent shadow-xs dark:shadow-none"
      style={{
        border: `1px solid ${item.color}42`,
      }}
    >
      <img
        src={item.icon}
        alt=""
        className={`w-4 h-4 shrink-0 ${isWhiteIcon ? "icon-adaptive-white" : ""}`}
      />
      <span className="text-xs sm:text-sm font-medium text-[#222325] dark:text-gray-200 group-hover:text-black dark:group-hover:text-white transition">
        {item.name}
      </span>
    </div>
  );
}

const TREE_LAYERS = [
  ["Next.js", "React", "TypeScript"],
  ["WordPress", "Node.js", "Tailwind CSS", "PHP"],
  ["Stripe Connect", "PostgreSQL", "Firebase", "REST APIs", "Vercel"],
  ["Technical SEO", "Core Web Vitals", "WooCommerce", "StackCP DNS"],
];

export function SkillsSection({
  coreSkills,
  languages,
  frameworks,
  tools,
}: SkillsSectionProps) {
  return (
    <section id="skills" className="relative w-full py-12 px-4 sm:px-6 md:px-10">
      <div className="max-w-7xl mx-auto space-y-16">
        <SectionHeading
          highlight="TECHNICAL"
          rest="EXPERTISE"
          subtitle="Full-stack web engineering, WordPress architecture, payments integration, and technical SEO tooling."
        />

        {/* 1. Core Skills */}
        <div className="space-y-4">
          <h3 className="text-center text-xs font-bold uppercase tracking-[0.28em] text-[#B45309] dark:text-[#FFA012]/80">
            Core Disciplines
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {coreSkills.map((s) => (
              <SkillPill key={s.name} item={s} />
            ))}
          </div>
        </div>

        {/* 2. Golden Branching Architecture Tree (Desktop) */}
        <div className="hidden md:flex flex-col items-center relative py-6">
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl opacity-50"
            style={{
              background:
                "radial-gradient(50% 45% at 50% 50%, rgba(255,160,18,0.09) 0%, transparent 72%)",
            }}
          />
          <div className="relative z-10 flex flex-col items-center gap-6 w-full max-w-4xl">
            <div className="px-5 py-2 rounded-full border border-[#C87200]/45 dark:border-[#FFA012]/50 bg-[#FFA012]/15 text-[#9A4E00] dark:text-[#FFD012] text-xs font-bold tracking-[0.25em] uppercase shadow-[0_0_24px_rgba(255,160,18,0.18)]">
              Hasan T. · Full-Stack Stack
            </div>
            {TREE_LAYERS.map((layer, layerIdx) => (
              <div
                key={layerIdx}
                className="relative flex flex-col items-center w-full"
              >
                {/* Vertical golden trunk connector */}
                <div className="w-[1.5px] h-5 bg-gradient-to-b from-[#C87200]/70 dark:from-[#FFA012]/70 to-[#C87200]/25 dark:to-[#FFA012]/25 shadow-[0_0_8px_#FFA012]" />
                {/* Horizontal glowing branch */}
                <div className="w-3/4 max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-[#C87200]/45 dark:via-[#FFA012]/45 to-transparent mb-4" />
                <div className="flex flex-wrap justify-center gap-3">
                  {layer.map((node) => (
                    <span
                      key={node}
                      className="px-4 py-1.5 rounded-lg text-xs font-semibold text-[#222325] dark:text-white/90 bg-white dark:bg-[#0a0a12]/90 border border-[#E4E5E7] dark:border-[#FFA012]/30 shadow-xs dark:shadow-[0_0_16px_rgba(255,160,18,0.12)] hover:border-[#C87200] dark:hover:border-[#FFA012] hover:text-[#B45309] dark:hover:text-[#FFD012] transition"
                    >
                      {node}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Categorized Skill Grids */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            { title: "Programming Languages", items: languages, accent: "#C87200" },
            { title: "Frameworks & CMS", items: frameworks, accent: "#2563EB" },
            { title: "Cloud, Payments & SEO", items: tools, accent: "#16A34A" },
          ].map((group) => (
            <div
              key={group.title}
              className="portfolio-card relative rounded-2xl p-6 overflow-hidden space-y-4"
              style={{
                border: `1px solid ${group.accent}35`,
              }}
            >
              <div
                className="absolute top-0 inset-x-0 h-[1.5px]"
                style={{
                  background: `linear-gradient(90deg, transparent, ${group.accent}95 50%, transparent)`,
                }}
              />
              <h3
                className="text-sm font-bold uppercase tracking-[0.18em]"
                style={{ color: group.accent }}
              >
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <SkillPill key={item.name} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
