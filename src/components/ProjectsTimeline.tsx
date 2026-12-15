"use client";

import React, { useState } from "react";
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Globe,
  Quote,
  Star,
  UserCheck,
} from "lucide-react";
import { PortfolioProject } from "@/data/types";
import { SectionHeading } from "./SectionHeading";

interface ProjectsTimelineProps {
  projects: PortfolioProject[];
}

export function ProjectsTimeline({ projects }: ProjectsTimelineProps) {
  const [showAll, setShowAll] = useState(false);

  return (
    <section
      id="projects"
      className="relative w-full py-12 px-4 sm:px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          highlight="FEATURED"
          rest="WORK"
          subtitle="Verified client websites, custom full-stack builds, and flagship platforms delivered via Upwork, Fiverr, and Reliablz."
        />

        {/* Alternating Vertical Timeline */}
        <div className="relative">
          {/* Center Golden Timeline Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] timeline-track">
            <div className="timeline-line w-full" />
          </div>

          <div className="flex flex-col gap-10 md:gap-14">
            {projects.map((project, index) => {
              const isLeft = index % 2 === 0;
              const isCollapsed = !showAll && index >= 6;
              return (
                <div
                  key={project.id}
                  className={
                    isCollapsed
                      ? "hidden"
                      : "relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center"
                  }
                >
                  {/* Timeline Node Dot (Desktop) */}
                  <div
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-10 z-10 w-5 h-5 rounded-full items-center justify-center"
                    style={{
                      background: `${project.accent}28`,
                      border: `2px solid ${project.accent}`,
                      boxShadow: `0 0 18px ${project.accent}`,
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: project.accent }}
                    />
                  </div>

                  {/* Spacer on opposite side */}
                  {!isLeft && <div className="hidden md:block" />}

                  {/* Project Card */}
                  <article
                    className={`relative rounded-2xl overflow-hidden p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 ${
                      isLeft ? "md:pr-7" : "md:pl-7"
                    }`}
                    style={{
                      background: "rgba(9, 9, 15, 0.80)",
                      backdropFilter: "blur(24px) saturate(160%)",
                      WebkitBackdropFilter: "blur(24px) saturate(160%)",
                      border: `1px solid ${project.accent}2e`,
                      boxShadow: `0 20px 50px rgba(0,0,0,0.55), 0 0 36px ${project.accent}12`,
                    }}
                  >
                    {/* Top Glowing Accent Bar */}
                    <div
                      className="absolute top-0 inset-x-0 h-[2px]"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${project.accent}95 30%, ${project.accent} 50%, ${project.accent}95 70%, transparent)`,
                        boxShadow: `0 0 14px ${project.accent}`,
                      }}
                    />
                    <div className="card-grain pointer-events-none absolute inset-0" />

                    <div className="relative z-10 space-y-4">
                      {/* Header Row: Icon + Title + Platform/Rating */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 overflow-hidden p-1.5"
                            style={{
                              background: `${project.accent}18`,
                              border: `1px solid ${project.accent}45`,
                              boxShadow: `0 0 16px ${project.accent}25`,
                            }}
                          >
                            {project.iconUrl ? (
                              <img
                                src={project.iconUrl}
                                alt={`${project.title} icon`}
                                width={28}
                                height={28}
                                loading="lazy"
                                decoding="async"
                                className="w-7 h-7 object-contain rounded"
                              />
                            ) : (
                              <Globe
                                className="w-5 h-5"
                                style={{ color: project.accent }}
                              />
                            )}
                          </div>
                          <div className="min-w-0">
                            <h3
                              className="text-xl sm:text-2xl font-bold tracking-tight truncate"
                              style={{
                                color: project.accent,
                                textShadow: `0 0 22px ${project.accent}40`,
                              }}
                            >
                              {project.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400 mt-0.5">
                              <span className="inline-flex items-center gap-1 text-white/80 font-medium">
                                <UserCheck className="w-3.5 h-3.5 text-[#FFA012]" />
                                {project.client}
                              </span>
                              {project.location && (
                                <>
                                  <span>·</span>
                                  <span className="text-gray-400">
                                    {project.location}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {project.rating && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFA012]/12 border border-[#FFA012]/35 text-[#FFD012] text-xs font-bold shrink-0">
                            <Star className="w-3 h-3 fill-[#FFD012]" />
                            {project.rating}
                          </span>
                        )}
                      </div>

                      {/* Framed Visual Showcase Banner */}
                      <div
                        className="relative rounded-xl overflow-hidden border border-white/10"
                        style={{
                          background: `linear-gradient(135deg, ${project.accent}20 0%, rgba(10,10,18,0.95) 55%, rgba(6,6,12,0.98) 100%)`,
                        }}
                      >
                        <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-black/50">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                          </div>
                          {project.liveUrl && project.liveDomain ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[11px] font-mono text-gray-300 hover:text-[#FFA012] transition truncate max-w-[240px]"
                            >
                              <Globe className="w-3 h-3 shrink-0" />
                              {project.liveDomain}
                            </a>
                          ) : (
                            <span className="text-[11px] font-mono text-gray-400">
                              {project.location || "Client Web Project"}
                            </span>
                          )}
                          <span
                            className="text-[10px] font-semibold uppercase tracking-widest"
                            style={{ color: project.accent }}
                          >
                            Live
                          </span>
                        </div>

                        {project.previewImage ? (
                          <div className="relative h-44 sm:h-48 w-full overflow-hidden">
                            <img
                              src={project.previewImage}
                              alt={`${project.title} preview`}
                              className="w-full h-full object-cover object-top"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090f] via-transparent to-transparent" />
                          </div>
                        ) : (
                          <div className="p-5 flex flex-col justify-between min-h-[124px]">
                            <p className="text-sm sm:text-base font-semibold text-white/95 leading-snug">
                              {project.tagline}
                            </p>
                            {project.highlights && project.highlights.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {project.highlights.map((h) => (
                                  <span
                                    key={h}
                                    className="px-2.5 py-1 rounded-md text-[11px] font-medium text-white/85"
                                    style={{
                                      background: `${project.accent}18`,
                                      border: `1px solid ${project.accent}35`,
                                    }}
                                  >
                                    {h}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Tagline & Summary */}
                      <p className="text-sm text-gray-300 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Verified Client Quote if present */}
                      {project.clientQuote && (
                        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 flex items-start gap-2.5">
                          <Quote
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: project.accent }}
                          />
                          <p className="text-xs italic text-gray-300 leading-relaxed">
                            &ldquo;{project.clientQuote}&rdquo;
                          </p>
                        </div>
                      )}

                      {/* Exact Date Range & Duration */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
                          <Calendar className="w-3.5 h-3.5 text-[#FFA012]" />
                          {project.dateRange}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
                          <Clock className="w-3.5 h-3.5 text-gray-400" />
                          {project.duration}
                        </span>
                      </div>

                      {/* Resources */}
                      {project.resources.length > 0 && (
                        <div className="pt-2 space-y-2">
                          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                            Resources
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {project.resources.map((res) => (
                              <a
                                key={res.label}
                                href={res.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-200 bg-white/[0.05] border border-white/12 hover:border-[#FFA012]/60 hover:text-[#FFA012] transition"
                              >
                                <img
                                  src={res.icon}
                                  alt=""
                                  width={14}
                                  height={14}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-3.5 h-3.5 shrink-0"
                                />
                                {res.label}
                                <ExternalLink className="w-3 h-3 opacity-60" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Technologies Used */}
                      <div className="pt-3 border-t border-white/10 space-y-2">
                        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                          Technologies Used
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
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
                                width={14}
                                height={14}
                                loading="lazy"
                                decoding="async"
                                className="w-3.5 h-3.5 shrink-0"
                              />
                              {tech.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>

                  {/* Spacer on opposite side */}
                  {isLeft && <div className="hidden md:block" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Show More / Show Less */}
        {projects.length > 6 && (
          <div className="mt-12 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl border border-[#FFA012]/45 bg-[#FFA012]/10 text-[#FFD012] font-semibold text-sm tracking-wide hover:bg-[#FFA012]/20 hover:shadow-[0_0_24px_rgba(255,160,18,0.28)] transition cursor-pointer"
            >
              {showAll ? (
                <>
                  Show Less <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Show More Work ({projects.length - 6} More){" "}
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
            {showAll && (
              <a
                href="https://github.com/Lukilion"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#FFA012] transition"
              >
                Explore all repositories on GitHub <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
