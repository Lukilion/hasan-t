'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  SKILL_TAXONOMY,
  STACK_TREE_LAYERS,
  TECH_CATEGORIES,
  TECH_TILES,
  isTileHighlighted,
  stepIndex,
  type TechCategoryId,
} from '../data/techExpertiseData';
import { toggleSingleIndex } from '@/utils/disclosure';
import { TechIcon } from './TechIcons';
import { CollapsiblePanel, DropdownIconButton } from './ThinLineDisclosure';

const ROW_ANIMATIONS = [
  'animate-marquee-left',
  'animate-marquee-right',
  'animate-marquee-left-slow',
  'animate-marquee-right-slow',
];

export function TechnicalExpertiseShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isAutoCycling, setIsAutoCycling] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const [isArchIntroOpen, setIsArchIntroOpen] = useState(false);

  const activeCategory = TECH_CATEGORIES[activeIndex];

  useEffect(() => {
    if (!isAutoCycling || isHovered || openIndex !== null) {
      return;
    }
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => stepIndex(prev, 1, TECH_CATEGORIES.length));
    }, 5000);
    return () => window.clearInterval(interval);
  }, [isAutoCycling, isHovered, openIndex]);

  const handleSelectDomain = (index: number) => {
    setActiveIndex(index);
    setOpenIndex((prev) => (prev === index ? prev : null));
    setIsAutoCycling(false);
  };

  const handleToggleDropdown = (index: number) => {
    setActiveIndex(index);
    setOpenIndex((prev) => toggleSingleIndex(prev, index));
    setIsAutoCycling(false);
  };

  const handleStep = (delta: number) => {
    const nextIdx = stepIndex(activeIndex, delta, TECH_CATEGORIES.length);
    setActiveIndex(nextIdx);
    setOpenIndex(null);
    setIsAutoCycling(false);
  };

  const handleSelectById = (categoryId: TechCategoryId) => {
    const idx = TECH_CATEGORIES.findIndex((cat) => cat.id === categoryId);
    if (idx !== -1) {
      setActiveIndex(idx);
      setOpenIndex(null);
      setIsAutoCycling(false);
    }
  };

  const rows = [0, 1, 2, 3].map((rowIndex) =>
    TECH_TILES.filter((tile) => tile.row === rowIndex)
  );

  return (
    <section id="skills" aria-labelledby="skills-heading" className="w-full scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row — heading with thin-line collapsible intro */}
        <div className="mb-10 max-w-2xl min-w-0">
          <p className="text-xs font-semibold text-[#7E1885] dark:text-[#E46CE7] tracking-wide mb-2">
            Technical Expertise
          </p>
          <h2
            id="skills-heading"
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#222325] dark:text-white leading-tight break-words"
          >
            <span>Every layer of modern web engineering, connected.</span>
            <DropdownIconButton
              isOpen={isIntroOpen}
              onClick={() => setIsIntroOpen((prev) => !prev)}
              controls="skills-intro-panel"
              label="Toggle description for Technical Expertise"
              size="md"
              accentColor="#E46CE7"
              className="align-middle ml-2 -mt-1"
              iconClassName="text-[#74767E] dark:text-zinc-400 group-hover:text-[#7E1885] dark:group-hover:text-[#E46CE7]"
            />
          </h2>
          <CollapsiblePanel id="skills-intro-panel" isOpen={isIntroOpen}>
            <p className="pt-3 text-sm sm:text-base leading-relaxed text-[#52545B] dark:text-zinc-400">
              <span className="font-semibold text-[#222325] dark:text-zinc-100">
                Full-stack Next.js, custom WordPress, payment rails, and technical SEO — end to end.{' '}
              </span>
              Explore the production frameworks, gateways, and audit tooling powering my client builds and the Reliablz ecosystem.
            </p>
          </CollapsiblePanel>
        </div>

        {/* Unified Full-Bleed Feature Viewer */}
        <div
          role="group"
          aria-label="Technical expertise domains and technology stack"
          className="relative rounded-2xl border border-white/[0.08] bg-[#0B0C10] overflow-hidden shadow-2xl min-h-[540px] lg:min-h-[476px]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          data-testid="tech-expertise-showcase"
          data-active-category={activeCategory.id}
        >
          {/* LAYER 1: Full-Bleed 4-Row Borderless Floating Logo Backdrop */}
          <div
            className="absolute inset-0 z-0 flex flex-col justify-center gap-6 sm:gap-7 py-8 overflow-hidden select-none"
            aria-label="Technologies Hasan Tareen builds with"
          >
            {rows.map((rowTiles, rowIdx) => (
              <div
                key={`tech-row-${rowIdx}`}
                aria-hidden={rowIdx >= 2 ? 'true' : undefined}
                className="overflow-hidden"
              >
                <ul
                  className={`flex w-max flex-nowrap items-center gap-10 sm:gap-14 ${ROW_ANIMATIONS[rowIdx]} ${
                    isHovered ? 'marquee-paused' : ''
                  }`}
                >
                  {[...rowTiles, ...rowTiles].map((tile, dupIdx) => {
                    const isCopy = dupIdx >= rowTiles.length;
                    const highlighted = isTileHighlighted(tile, activeCategory.id);
                    return (
                      <li
                        key={`${tile.id}-${dupIdx}`}
                        aria-hidden={isCopy ? 'true' : undefined}
                        className="shrink-0"
                      >
                        <button
                          type="button"
                          tabIndex={isCopy || rowIdx >= 2 ? -1 : 0}
                          onClick={() => handleSelectById(tile.categories[0])}
                          aria-label={`${tile.name} — ${tile.subtitle}`}
                          className="group flex flex-col items-center text-center min-w-[144px] sm:min-w-[164px] py-1.5 px-2 rounded-xl transition-opacity duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]"
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className="transition-colors duration-300"
                              style={{
                                color: highlighted ? activeCategory.accentHex : '#52525B',
                              }}
                            >
                              <TechIcon iconKey={tile.iconKey} className="h-6 w-6" />
                            </span>
                            <span
                              className={`font-display text-lg sm:text-[1.2rem] font-semibold tracking-tight whitespace-nowrap transition-colors duration-300 ${
                                highlighted
                                  ? 'text-white'
                                  : 'text-zinc-500/75 group-hover:text-zinc-300'
                              }`}
                            >
                              {tile.name}
                            </span>
                          </span>
                          <span
                            className={`mt-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-300 ${
                              highlighted ? 'text-zinc-300' : 'text-zinc-600'
                            }`}
                          >
                            {tile.subtitle}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* LAYER 2: Unified Atmospheric Scrim (smooth left fade + active-category radial spotlight + edge vignettes) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 transition-all duration-500"
            style={{
              background: [
                `radial-gradient(ellipse 46% 58% at 69% 48%, ${activeCategory.glowRgba} 0%, transparent 70%)`,
                'linear-gradient(90deg, #0B0C10 0%, #0B0C10 28%, rgba(11,12,16,0.92) 41%, rgba(11,12,16,0.22) 56%, rgba(11,12,16,0.12) 86%, #0B0C10 100%)',
                'linear-gradient(180deg, #0B0C10 0%, rgba(11,12,16,0.08) 18%, rgba(11,12,16,0.08) 82%, #0B0C10 100%)',
              ].join(', '),
            }}
          />

          {/* Mobile dark readability scrim behind top accordion */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 lg:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,12,16,0.96) 0%, rgba(11,12,16,0.94) 68%, rgba(11,12,16,0.34) 82%, rgba(11,12,16,0.94) 100%)',
            }}
          />

          {/* LAYER 3: Foreground Interactive Grid */}
          <div className="relative z-20 grid grid-cols-1 lg:grid-cols-[410px_minmax(0,1fr)] items-stretch min-h-[540px] lg:min-h-[476px]">
            {/* Left Accordion + Stacked Circular Up/Down Steppers */}
            <div className="flex flex-col justify-center p-5 sm:p-7 lg:p-8">
              <div className="flex items-center gap-3.5 my-auto">
                <ul
                  id="tech-expertise-domain-list"
                  aria-label="Technical expertise domains"
                  className="flex-1 space-y-2"
                >
                  {TECH_CATEGORIES.map((category, index) => {
                    const isActive = index === activeIndex;
                    const isOpen = openIndex === index;
                    const panelId = `tech-panel-${category.id}`;
                    return (
                      <li key={category.id}>
                        <div
                          className={`transition-all duration-300 ${
                            isOpen
                              ? 'rounded-2xl px-5 py-4 backdrop-blur-md'
                              : isActive
                                ? 'rounded-xl px-4 py-3.5 backdrop-blur-md'
                                : 'rounded-xl border border-transparent border-b-white/[0.08] px-4 py-3.5 hover:bg-white/[0.04]'
                          }`}
                          style={
                            isActive || isOpen
                              ? {
                                  backgroundColor: category.badgeBgRgba,
                                  border: `1px solid ${category.borderRgba}`,
                                  boxShadow: isOpen
                                    ? `0 0 32px ${category.glowRgba}, 0 18px 36px rgba(0, 0, 0, 0.55)`
                                    : `0 0 24px ${category.glowRgba}`,
                                }
                              : undefined
                          }
                        >
                          <div className="flex items-center justify-between gap-2.5">
                            <button
                              type="button"
                              onClick={() => handleSelectDomain(index)}
                              aria-pressed={isActive}
                              className="flex-1 min-w-0 text-left font-display text-base font-semibold tracking-tight transition-colors duration-200 cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]"
                              style={{
                                color: isActive || isOpen ? category.accentHex : '#D4D4D8',
                                textShadow:
                                  isActive || isOpen
                                    ? `0 0 18px ${category.glowRgba}`
                                    : undefined,
                              }}
                            >
                              {category.title}
                            </button>

                            <span className="inline-flex items-center gap-1.5 shrink-0">
                              {isOpen && (
                                <span
                                  className="text-[11px] font-mono tabular-nums"
                                  style={{ color: category.accentHex }}
                                >
                                  0{index + 1}/04
                                </span>
                              )}
                              <DropdownIconButton
                                isOpen={isOpen}
                                highlighted={isActive}
                                onClick={() => handleToggleDropdown(index)}
                                controls={panelId}
                                label={`Toggle description for ${category.title}`}
                                size="sm"
                                accentColor={category.accentHex}
                                iconClassName="text-zinc-400 group-hover:text-white"
                              />
                            </span>
                          </div>

                          <CollapsiblePanel id={panelId} isOpen={isOpen}>
                            <div
                              className="pt-3 mt-3 space-y-3"
                              style={{ borderTop: `1px solid ${category.borderRgba}` }}
                            >
                              <p className="text-sm text-zinc-200 leading-relaxed">
                                {category.description}
                              </p>
                              <p
                                className="text-xs font-mono"
                                style={{ color: category.accentHex }}
                              >
                                {category.codeContext}
                              </p>
                              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                                <span
                                  className="block h-full w-full opacity-80"
                                  style={{ backgroundColor: category.accentHex }}
                                />
                              </div>
                            </div>
                          </CollapsiblePanel>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Vertical Up / Down Stepper Arrows */}
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous technical domain"
                    aria-controls="tech-expertise-domain-list"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#161922]/85 text-zinc-300 hover:text-white hover:border-white/[0.22] backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]"
                  >
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next technical domain"
                    aria-controls="tech-expertise-domain-list"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#161922]/85 text-zinc-300 hover:text-white hover:border-white/[0.22] backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]"
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Visual Area: Floating Glowing Code Chip */}
            <div className="pointer-events-none flex items-center justify-center px-6 py-12 lg:py-0">
              <code
                data-testid="tech-center-chip"
                className="rounded-xl px-6 sm:px-7 py-3.5 font-mono text-sm sm:text-lg font-medium text-white backdrop-blur-xl transition-all duration-300"
                style={{
                  backgroundColor: activeCategory.badgeBgRgba,
                  border: `1px solid ${activeCategory.borderRgba}`,
                  boxShadow: `0 0 48px ${activeCategory.glowRgba}, 0 20px 48px rgba(0, 0, 0, 0.78)`,
                }}
              >
                {activeCategory.codeChip}
              </code>
            </div>
          </div>
        </div>

        {/* Centered Caption Below Feature Viewer */}
        <p className="mt-5 text-center text-xs sm:text-sm text-[#52545B] dark:text-zinc-400">
          And every production integration in between — custom REST APIs, webhooks, and DNS authentication included.
        </p>

        {/* 4-Layer Stack Tree & Skill Taxonomy */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#E4E5E7] dark:border-white/[0.08] pt-10">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#222325] dark:text-white">
                <span>Production Stack Architecture</span>
                <DropdownIconButton
                  isOpen={isArchIntroOpen}
                  onClick={() => setIsArchIntroOpen((prev) => !prev)}
                  controls="stack-architecture-desc"
                  label="Toggle description for Production Stack Architecture"
                  size="xs"
                  accentColor="#E46CE7"
                  className="align-middle ml-1.5 -mt-0.5"
                  iconClassName="text-[#74767E] dark:text-zinc-400 group-hover:text-[#7E1885] dark:group-hover:text-[#E46CE7]"
                />
              </h3>
              <CollapsiblePanel id="stack-architecture-desc" isOpen={isArchIntroOpen}>
                <p className="pt-1.5 text-xs text-[#52545B] dark:text-zinc-400 leading-relaxed">
                  Four integrated layers from frontend rendering down to edge DNS &amp; Core Web Vitals.
                </p>
              </CollapsiblePanel>
            </div>
            <div className="divide-y divide-[#E4E5E7] dark:divide-white/[0.07] border-t border-b border-[#E4E5E7] dark:border-white/[0.07]">
              {STACK_TREE_LAYERS.map((layer) => (
                <div key={layer.layer} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-4">
                  <span className="font-mono text-xs text-[#7E1885] dark:text-[#E46CE7] tabular-nums shrink-0 w-16">
                    {layer.layer}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#222325] dark:text-zinc-100">
                      {layer.items.join(' · ')}
                    </p>
                    <p className="text-xs text-[#74767E] dark:text-zinc-500 mt-0.5">{layer.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SKILL_TAXONOMY.map((group) => (
              <div
                key={group.group}
                className="rounded-xl border border-white/[0.07] bg-[#101218] p-5"
              >
                <h3 className="font-display text-sm font-semibold text-white">
                  {group.group}
                </h3>
                <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                  {group.items.map((item, idx) => (
                    <span key={item}>
                      {item}
                      {idx < group.items.length - 1 && (
                        <span className="mx-1.5 text-zinc-600" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
