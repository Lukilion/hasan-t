"use client";

import React, { useState } from "react";
import { Calendar, Clock, ExternalLink, MapPin } from "lucide-react";
import { ExperienceEntry } from "@/data/types";
import { buildDisclosurePanelId, toggleKeyInSet } from "@/utils/disclosure";
import { SectionHeading } from "./SectionHeading";
import { CircleChevronIcon, CollapsiblePanel } from "./ThinLineDisclosure";

export function ExperienceTimeline({
  entries,
}: {
  entries: ExperienceEntry[];
}) {
  const [openEntryIds, setOpenEntryIds] = useState<Set<string>>(() => new Set());

  return (
    <section
      id="experience"
      className="relative w-full py-12 px-4 sm:px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading highlight="WORK" rest="EXPERIENCE" />

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] timeline-track">
            <div className="timeline-line w-full" />
          </div>

          <div className="flex flex-col gap-8 sm:gap-10 max-w-2xl mx-auto lg:max-w-none">
            {entries.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              const isOpen = openEntryIds.has(entry.id);
              const panelId = buildDisclosurePanelId("experience-desc", entry.id);

              return (
                <div
                  key={entry.id}
                  className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-start"
                >
                  <div
                    className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-9 z-10 w-5 h-5 rounded-full items-center justify-center"
                    style={{
                      background: `${entry.accent}2a`,
                      border: `2px solid ${entry.accent}`,
                      boxShadow: `0 0 18px ${entry.accent}`,
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: entry.accent }}
                    />
                  </div>

                  {!isLeft && <div className="hidden lg:block" />}

                  <article
                    className="portfolio-card relative rounded-2xl overflow-hidden p-5 sm:p-7"
                    style={{
                      border: `1px solid ${entry.accent}38`,
                    }}
                  >
                    <div
                      className="absolute top-0 inset-x-0 h-[2px]"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${entry.accent}95 30%, ${entry.accent} 50%, ${entry.accent}95 70%, transparent)`,
                        boxShadow: `0 0 14px ${entry.accent}`,
                      }}
                    />
                    <div className="card-grain pointer-events-none absolute inset-0" />

                    <div className="relative z-10 space-y-4">
                      <div>
                        <h3
                          className="text-xl sm:text-2xl font-bold"
                          style={{
                            color: entry.accent,
                          }}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setOpenEntryIds((prev) =>
                                toggleKeyInSet(prev, entry.id)
                              )
                            }
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            aria-label={`Toggle details for ${entry.role}`}
                            className="group w-full flex items-center justify-between gap-3 text-left cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
                          >
                            <span>{entry.role}</span>
                            <CircleChevronIcon
                              isOpen={isOpen}
                              size="md"
                              className="text-[#74767E] dark:text-white/50 group-hover:text-[#222325] dark:group-hover:text-white"
                              accentColor={entry.accent}
                            />
                          </button>
                        </h3>
                        <p className="text-sm sm:text-base font-semibold mt-0.5 text-[#52545B] dark:text-white/80">
                          {entry.organization}
                        </p>

                        <CollapsiblePanel id={panelId} isOpen={isOpen}>
                          <div className="pt-3.5 mt-3.5 border-t border-[#E4E5E7] dark:border-white/10 space-y-3">
                            <p className="text-sm text-[#52545B] dark:text-gray-300 leading-relaxed">
                              {entry.intro}
                            </p>

                            <ul className="space-y-2 text-xs sm:text-sm text-[#52545B] dark:text-gray-300">
                              {entry.bullets.map((b) => (
                                <li key={b} className="flex items-start gap-2.5">
                                  <span
                                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                                    style={{ background: entry.accent }}
                                  />
                                  <span className="leading-relaxed">{b}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CollapsiblePanel>
                      </div>

                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFA012]/12 border border-[#C87200]/35 dark:border-[#FFA012]/30 text-[#9A4E00] dark:text-[#FFD012]">
                          <Calendar className="w-3.5 h-3.5" />
                          {entry.dateRange}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F7F7] dark:bg-white/[0.05] border border-[#E4E5E7] dark:border-white/12 text-[#52545B] dark:text-gray-300">
                          <Clock className="w-3.5 h-3.5" />
                          {entry.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F7F7] dark:bg-white/[0.05] border border-[#E4E5E7] dark:border-white/12 text-[#52545B] dark:text-gray-300">
                          <MapPin className="w-3.5 h-3.5" />
                          {entry.mode}
                        </span>
                      </div>

                      {entry.proofLinks.length > 0 && (
                        <div className="pt-2 space-y-2">
                          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#74767E] dark:text-white/40">
                            Proof of Work
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {entry.proofLinks.map((link) => (
                              <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#9A4E00] dark:text-[#FFD012] bg-[#FFA012]/12 border border-[#C87200]/35 dark:border-[#FFA012]/30 hover:bg-[#FFA012]/20 transition"
                              >
                                {link.label}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="pt-3 border-t border-[#E4E5E7] dark:border-white/10 space-y-2">
                        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#74767E] dark:text-white/40">
                          Technologies Used
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {entry.technologies.map((tech) => {
                            const isWhiteIcon =
                              tech.icon.endsWith("/FFFFFF") ||
                              tech.icon.endsWith("/E8EDF2");
                            return (
                              <span
                                key={tech.name}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-[#222325] dark:text-gray-200"
                                style={{
                                  background: `${tech.color}16`,
                                  border: `1px solid ${tech.color}40`,
                                }}
                              >
                                <img
                                  src={tech.icon}
                                  alt=""
                                  className={`w-3.5 h-3.5 shrink-0 ${
                                    isWhiteIcon ? "icon-adaptive-white" : ""
                                  }`}
                                />
                                {tech.name}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </article>

                  {isLeft && <div className="hidden lg:block" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
