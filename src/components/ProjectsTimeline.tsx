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
import { buildDisclosurePanelId, toggleKeyInSet } from "@/utils/disclosure";
import { SectionHeading } from "./SectionHeading";
import { CollapsiblePanel, DropdownIconButton } from "./ThinLineDisclosure";

interface ProjectsTimelineProps {
  projects: PortfolioProject[];
}

export function ProjectsTimeline({ projects }: ProjectsTimelineProps) {
  const [showAll, setShowAll] = useState(false);
  const [openProjectIds, setOpenProjectIds] = useState<Set<string>>(() => new Set());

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
          {/* Center Golden Timeline Line (Desktop/Landscape Tablet) */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] timeline-track">
            <div className="timeline-line w-full" />
          </div>

          <div className="flex flex-col gap-8 sm:gap-10 lg:gap-14 max-w-2xl mx-auto lg:max-w-none">
            {projects.map((project, index) => {
              const isLeft = index % 2 === 0;
              const isCollapsed = !showAll && index >= 6;
              const isDescOpen = openProjectIds.has(project.id);
              const descPanelId = buildDisclosurePanelId("project-desc", project.id);
              return (
                <div
                  key={project.id}
                  className={
                    isCollapsed
                      ? "hidden"
                      : "relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center"
                  }
                >
                  {/* Timeline Node Dot (Desktop/Landscape Tablet) */}
                  <div
                    className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-10 z-10 w-5 h-5 rounded-full items-center justify-center"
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
                  {!isLeft && <div className="hidden lg:block" />}

                  {/* Project Card */}
                  <article
                    className={`portfolio-card relative rounded-2xl overflow-hidden p-5 sm:p-7 hover:-translate-y-1 ${
                      isLeft ? "lg:pr-7" : "lg:pl-7"
                    }`}
                    style={{
                      border: `1px solid ${project.accent}38`,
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
                      {/* Header Row: Icon + Title with Thin-Line Dropdown + Rating */}
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 overflow-hidden p-1.5"
                              style={{
                                background: `${project.accent}18`,
                                border: `1px solid ${project.accent}45`,
                                boxShadow: `0 0 16px ${project.accent}20`,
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
                                  className="w-6 h-6 sm:w-7 sm:h-7 object-contain rounded"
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
                                className="text-lg sm:text-2xl font-bold tracking-tight break-words"
                                style={{
                                  color: project.accent,
                                }}
                              >
                                <span>{project.title}</span>
                                <DropdownIconButton
                                  isOpen={isDescOpen}
                                  onClick={() =>
                                    setOpenProjectIds((prev) =>
                                      toggleKeyInSet(prev, project.id)
                                    )
                                  }
                                  controls={descPanelId}
                                  label={`Toggle description for ${project.title}`}
                                  size="sm"
                                  accentColor={project.accent}
                                  className="align-middle ml-1.5 -mt-0.5"
                                  iconClassName="text-[#74767E] dark:text-white/50 group-hover:text-[#222325] dark:group-hover:text-white"
                                />
                              </h3>
                              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-[#74767E] dark:text-gray-400 mt-0.5">
                                <span className="inline-flex items-center gap-1 text-[#222325]/90 dark:text-white/80 font-medium">
                                  <UserCheck className="w-3.5 h-3.5 text-[#7E1885] dark:text-[#E46CE7] shrink-0" />
                                  {project.client}
                                </span>
                                {project.location && (
                                  <>
                                    <span>·</span>
                                    <span className="text-[#74767E] dark:text-gray-400">
                                      {project.location}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>

                          {project.rating && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#9D25A3]/14 dark:bg-[#9D25A3]/24 border border-[#9D25A3]/35 dark:border-[#E46CE7]/40 text-[#7E1885] dark:text-[#E46CE7] text-xs font-bold shrink-0">
                              <Star className="w-3 h-3 fill-[#9D25A3] dark:fill-[#E46CE7]" />
                              {project.rating}
                            </span>
                          )}
                        </div>

                        {/* Collapsible Project Description & Verified Client Quote */}
                        <CollapsiblePanel id={descPanelId} isOpen={isDescOpen}>
                          <div className="pt-3.5 mt-3.5 border-t border-[#E4E5E7] dark:border-white/10 space-y-3">
                            <p className="text-sm text-[#52545B] dark:text-gray-300 leading-relaxed">
                              {project.description}
                            </p>
                            {project.clientQuote && (
                              <div className="rounded-xl border border-[#E4E5E7] dark:border-white/10 bg-[#F7F7F7] dark:bg-white/[0.03] px-3.5 py-2.5 flex items-start gap-2.5">
                                <Quote
                                  className="w-4 h-4 shrink-0 mt-0.5"
                                  style={{ color: project.accent }}
                                />
                                <p className="text-xs italic text-[#52545B] dark:text-gray-300 leading-relaxed">
                                  &ldquo;{project.clientQuote}&rdquo;
                                </p>
                              </div>
                            )}
                          </div>
                        </CollapsiblePanel>
                      </div>

                      {/* Framed Visual Showcase Banner */}
                      <div className="relative rounded-xl overflow-hidden border border-[#E4E5E7] dark:border-white/10 bg-[#F7F7F7] dark:bg-[#090910]">
                        <div className="flex items-center justify-between gap-2 px-3 sm:px-3.5 py-2 border-b border-[#E4E5E7] dark:border-white/10 bg-white/80 dark:bg-black/50">
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                          </div>
                          {project.liveUrl && project.liveDomain ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#52545B] dark:text-gray-300 hover:text-[#7E1885] dark:hover:text-[#E46CE7] transition min-w-0 truncate"
                            >
                              <Globe className="w-3 h-3 shrink-0" />
                              <span className="truncate">{project.liveDomain}</span>
                            </a>
                          ) : (
                            <span className="text-[11px] font-mono text-[#74767E] dark:text-gray-400 truncate">
                              {project.location || "Client Web Project"}
                            </span>
                          )}
                          <span
                            className="text-[10px] font-semibold uppercase tracking-widest shrink-0"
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
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 dark:from-[#09090f] via-transparent to-transparent" />
                          </div>
                        ) : (
                          <div className="p-5 flex flex-col justify-between min-h-[124px]">
                            <p className="text-sm sm:text-base font-semibold text-[#222325] dark:text-white/95 leading-snug">
                              {project.tagline}
                            </p>
                            {project.highlights && project.highlights.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {project.highlights.map((h) => (
                                  <span
                                    key={h}
                                    className="px-2.5 py-1 rounded-md text-[11px] font-medium text-[#222325] dark:text-white/85"
                                    style={{
                                      background: `${project.accent}18`,
                                      border: `1px solid ${project.accent}40`,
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


                      {/* Exact Date Range & Duration */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#62646A] dark:text-gray-400">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F7F7] dark:bg-white/[0.04] border border-[#E4E5E7] dark:border-white/10">
                          <Calendar className="w-3.5 h-3.5 text-[#7E1885] dark:text-[#E46CE7]" />
                          {project.dateRange}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F7F7] dark:bg-white/[0.04] border border-[#E4E5E7] dark:border-white/10">
                          <Clock className="w-3.5 h-3.5 text-[#74767E] dark:text-gray-400" />
                          {project.duration}
                        </span>
                      </div>

                      {/* Resources */}
                      {project.resources.length > 0 && (
                        <div className="pt-2 space-y-2">
                          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#74767E] dark:text-white/40">
                            Resources
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {project.resources.map((res) => {
                              const isWhiteIcon =
                                res.icon.endsWith("/FFFFFF") ||
                                res.icon.endsWith("/E8EDF2");
                              return (
                                <a
                                  key={res.label}
                                  href={res.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#222325] dark:text-gray-200 bg-[#F7F7F7] dark:bg-white/[0.05] border border-[#E4E5E7] dark:border-white/12 hover:border-[#9D25A3]/60 dark:hover:border-[#E46CE7]/60 hover:text-[#7E1885] dark:hover:text-[#E46CE7] transition"
                                >
                                  <img
                                    src={res.icon}
                                    alt=""
                                    width={14}
                                    height={14}
                                    loading="lazy"
                                    decoding="async"
                                    className={`w-3.5 h-3.5 shrink-0 ${
                                      isWhiteIcon ? "icon-adaptive-white" : ""
                                    }`}
                                  />
                                  {res.label}
                                  <ExternalLink className="w-3 h-3 opacity-60" />
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Technologies Used */}
                      <div className="pt-3 border-t border-[#E4E5E7] dark:border-white/10 space-y-2">
                        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#74767E] dark:text-white/40">
                          Technologies Used
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => {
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
                                  width={14}
                                  height={14}
                                  loading="lazy"
                                  decoding="async"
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

                  {/* Spacer on opposite side */}
                  {isLeft && <div className="hidden lg:block" />}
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
              className="brand-gradient-fill inline-flex items-center gap-2 px-7 py-3 rounded-xl border border-[#E46CE7]/45 text-white font-semibold text-sm tracking-wide shadow-[0_6px_22px_rgba(157,37,163,0.3)] hover:brightness-110 hover:shadow-[0_8px_28px_rgba(228,108,231,0.4)] transition cursor-pointer"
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
                className="inline-flex items-center gap-1.5 text-xs text-[#74767E] dark:text-gray-400 hover:text-[#7E1885] dark:hover:text-[#E46CE7] transition"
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
