import React from "react";
import { Calendar, Clock, ExternalLink, MapPin } from "lucide-react";
import { ExperienceEntry } from "@/data/types";
import { SectionHeading } from "./SectionHeading";

export function ExperienceTimeline({
  entries,
}: {
  entries: ExperienceEntry[];
}) {
  return (
    <section
      id="experience"
      className="relative w-full py-12 px-4 sm:px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading highlight="WORK" rest="EXPERIENCE" />

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] timeline-track">
            <div className="timeline-line w-full" />
          </div>

          <div className="flex flex-col gap-10">
            {entries.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={entry.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start"
                >
                  <div
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-9 z-10 w-5 h-5 rounded-full items-center justify-center"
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

                  {!isLeft && <div className="hidden md:block" />}

                  <article
                    className="relative rounded-2xl overflow-hidden p-6 sm:p-7"
                    style={{
                      background: "rgba(10, 10, 16, 0.80)",
                      backdropFilter: "blur(24px) saturate(160%)",
                      WebkitBackdropFilter: "blur(24px) saturate(160%)",
                      border: `1px solid ${entry.accent}30`,
                      boxShadow: `0 18px 45px rgba(0,0,0,0.5), 0 0 32px ${entry.accent}14`,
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
                            textShadow: `0 0 20px ${entry.accent}45`,
                          }}
                        >
                          {entry.role}
                        </h3>
                        <p
                          className="text-sm sm:text-base font-semibold mt-0.5"
                          style={{ color: `${entry.accent}cc` }}
                        >
                          {entry.organization}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFA012]/10 border border-[#FFA012]/30 text-[#FFD012]">
                          <Calendar className="w-3.5 h-3.5" />
                          {entry.dateRange}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/12 text-gray-300">
                          <Clock className="w-3.5 h-3.5" />
                          {entry.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/12 text-gray-300">
                          <MapPin className="w-3.5 h-3.5" />
                          {entry.mode}
                        </span>
                      </div>

                      <p className="text-sm text-gray-300 leading-relaxed">
                        {entry.intro}
                      </p>

                      <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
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

                      {entry.proofLinks.length > 0 && (
                        <div className="pt-2 space-y-2">
                          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                            Proof of Work
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {entry.proofLinks.map((link) => (
                              <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#FFD012] bg-[#FFA012]/10 border border-[#FFA012]/30 hover:bg-[#FFA012]/20 transition"
                              >
                                {link.label}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="pt-3 border-t border-white/10 space-y-2">
                        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                          Technologies Used
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {entry.technologies.map((tech) => (
                            <span
                              key={tech.name}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-gray-200"
                              style={{
                                background: `${tech.color}12`,
                                border: `1px solid ${tech.color}30`,
                              }}
                            >
                              <img
                                src={tech.icon}
                                alt=""
                                className="w-3.5 h-3.5 shrink-0"
                              />
                              {tech.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>

                  {isLeft && <div className="hidden md:block" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
