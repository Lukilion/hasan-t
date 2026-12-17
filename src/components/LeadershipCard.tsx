"use client";

import React, { useEffect, useRef, useState } from "react";
import { Calendar, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { toggleKeyInSet } from "@/utils/disclosure";
import { SectionHeading } from "./SectionHeading";
import { CircleChevronIcon, CollapsiblePanel } from "./ThinLineDisclosure";

export function LeadershipCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [score, setScore] = useState(0);
  const [openKeys, setOpenKeys] = useState<Set<string>>(() => new Set());
  const toggleSection = (key: string) =>
    setOpenKeys((prev) => toggleKeyInSet(prev, key));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        obs.disconnect();
        let current = 0;
        const step = () => {
          current = Math.min(100, current + 3);
          setScore(current);
          if (current < 100) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - score / 100);

  return (
    <section
      id="leadership"
      className="relative w-full py-12 px-4 sm:px-6 md:px-10"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          highlight="VENTURE &"
          rest="LEADERSHIP"
          subtitle="Building Reliablz into a multi-product digital studio, freelance marketplace, and browser utility suite."
        />

        <div
          ref={ref}
          className="portfolio-card relative rounded-3xl overflow-hidden p-5 sm:p-8 lg:p-10 border border-[#E4E5E7] dark:border-[#FFA012]/28"
        >
          <div
            className="absolute top-0 inset-x-0 h-[2px]"
            style={{
              background:
                "linear-gradient(90deg, transparent, #ffa01295 30%, #ffd012 50%, #ffa01295 70%, transparent)",
              boxShadow: "0 0 16px #ffa012",
            }}
          />
          <div className="card-grain pointer-events-none absolute inset-0" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {/* Left Column: Venture Details */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <img
                  src="/images/reliablz-logo.png"
                  alt="Reliablz logo"
                  className="w-9 h-9 rounded-full border border-[#C87200]/35 dark:border-[#FFA012]/40 object-contain bg-[#F7F7F7] dark:bg-black/50 p-1 shrink-0"
                />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#B45309] dark:text-[#FFA012]">
                  Founder &amp; Chief Executive Officer
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-3xl font-extrabold text-[#222325] dark:text-white leading-tight">
                  <button
                    type="button"
                    onClick={() => toggleSection("venture-bio")}
                    aria-expanded={openKeys.has("venture-bio")}
                    aria-controls="leadership-venture-bio"
                    aria-label="Toggle description for Reliablz Digital Transformation Studio"
                    className="group inline text-left cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
                  >
                    <span>Reliablz — Digital Transformation Studio &amp; Ecosystem</span>
                    <CircleChevronIcon
                      isOpen={openKeys.has("venture-bio")}
                      size="md"
                      className="inline-block align-middle ml-2.5 -mt-0.5 text-[#74767E] dark:text-white/55 group-hover:text-[#B45309] dark:group-hover:text-[#FFD012]"
                      accentColor="#FFA012"
                    />
                  </button>
                </h3>

                <CollapsiblePanel
                  id="leadership-venture-bio"
                  isOpen={openKeys.has("venture-bio")}
                >
                  <p className="pt-3 text-sm italic text-[#74767E] dark:text-gray-400 leading-relaxed">
                    &ldquo;Bringing Visions to Life!&rdquo; — Full-Stack Web
                    Engineering, Technical SEO, Custom Marketplaces, and
                    Privacy-First Browser Utilities.
                  </p>
                </CollapsiblePanel>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#52545B] dark:text-gray-300 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B45309] dark:text-[#FFA012] shrink-0" />
                  Lahore, Pakistan · Serving Global Clients
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C87200]/35 dark:border-[#FFA012]/35 bg-[#FFA012]/10 text-xs font-semibold text-[#9A4E00] dark:text-[#FFD012]">
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                2024 – Present · Active Ecosystem
              </div>
            </div>

            {/* Right Column: Animated Circular Metric Ring + Ecosystem Links */}
            <div className="lg:border-l lg:border-[#E4E5E7] dark:lg:border-[#FFA012]/20 lg:pl-10 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#E4E5E7] dark:border-white/10 space-y-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-4 sm:gap-6">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="rgba(200,114,0,0.16)"
                      strokeWidth="8"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="#FFA012"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      style={{
                        filter: "drop-shadow(0 0 8px rgba(255,160,18,0.5))",
                        transition: "stroke-dashoffset 120ms linear",
                      }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="section-title text-xl sm:text-2xl font-black text-[#B45309] dark:text-[#FFD012] tabular-nums">
                      {score}%
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#74767E] dark:text-white/50">
                      Success
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#74767E] dark:text-white/40 block">
                    Client Track Record
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSection("track-record")}
                    aria-expanded={openKeys.has("track-record")}
                    aria-controls="leadership-track-record"
                    aria-label="Toggle description for Client Track Record"
                    className="group inline-flex items-center gap-2 text-base sm:text-lg font-bold text-[#222325] dark:text-white cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
                  >
                    <span>100% Job Success · 5.0★</span>
                    <CircleChevronIcon
                      isOpen={openKeys.has("track-record")}
                      size="xs"
                      className="text-[#74767E] dark:text-white/50 group-hover:text-[#B45309] dark:group-hover:text-[#FFD012]"
                      accentColor="#FFA012"
                    />
                  </button>
                  <CollapsiblePanel
                    id="leadership-track-record"
                    isOpen={openKeys.has("track-record")}
                  >
                    <p className="pt-1.5 text-xs text-[#74767E] dark:text-gray-400 leading-relaxed">
                      Upwork Top Rated &amp; Fiverr Level 2 across 110+ completed
                      orders worldwide.
                    </p>
                  </CollapsiblePanel>
                </div>
              </div>

              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C87200]/30 dark:via-[#FFA012]/30 to-transparent" />

              <div className="space-y-3">
                <div>
                  <button
                    type="button"
                    onClick={() => toggleSection("ecosystem")}
                    aria-expanded={openKeys.has("ecosystem")}
                    aria-controls="leadership-ecosystem-desc"
                    aria-label="Toggle description for Live Ecosystem Platforms"
                    className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.26em] text-[#74767E] dark:text-white/55 hover:text-[#B45309] dark:hover:text-[#FFD012] cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
                  >
                    <span>Live Ecosystem Platforms</span>
                    <CircleChevronIcon
                      isOpen={openKeys.has("ecosystem")}
                      size="xs"
                      className="text-[#74767E] dark:text-white/50 group-hover:text-[#B45309] dark:group-hover:text-[#FFD012]"
                      accentColor="#FFA012"
                    />
                  </button>
                  <CollapsiblePanel
                    id="leadership-ecosystem-desc"
                    isOpen={openKeys.has("ecosystem")}
                  >
                    <div className="pt-2.5 flex items-start gap-2 text-xs text-[#52545B] dark:text-gray-300 leading-relaxed">
                      <ShieldCheck className="w-4 h-4 text-[#B45309] dark:text-[#FFA012] shrink-0 mt-0.5" />
                      <span>
                        Operating 4 connected web properties spanning agency
                        delivery, a 2-sided freelance marketplace, and 43
                        client-side tools.
                      </span>
                    </div>
                  </CollapsiblePanel>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    { label: "reliablzz.com", href: "https://reliablzz.com" },
                    {
                      label: "marketplace.reliablzz.com",
                      href: "https://marketplace.reliablzz.com",
                    },
                    {
                      label: "tools.reliablzz.com",
                      href: "https://tools.reliablzz.com",
                    },
                    {
                      label: "brand.reliablzz.com",
                      href: "https://brand.reliablzz.com",
                    },
                  ].map((site) => (
                    <a
                      key={site.label}
                      href={site.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#9A4E00] dark:text-[#FFD012] bg-[#FFA012]/12 border border-[#C87200]/35 dark:border-[#FFA012]/35 hover:bg-[#FFA012]/20 transition"
                    >
                      {site.label}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
