"use client";

import React, { useEffect, useRef, useState } from "react";
import { Calendar, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { toggleKeyInSet } from "@/utils/disclosure";
import { SectionHeading } from "./SectionHeading";
import { CollapsiblePanel, DropdownIconButton } from "./ThinLineDisclosure";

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
          className="portfolio-card relative rounded-3xl overflow-hidden p-5 sm:p-8 lg:p-10 border border-[#E4E5E7] dark:border-[#E46CE7]/30"
        >
          <div
            className="absolute top-0 inset-x-0 h-[2px]"
            style={{
              background:
                "linear-gradient(90deg, transparent, #590B67 18%, #9D25A3 42%, #E46CE7 55%, #9D25A3 78%, transparent)",
              boxShadow: "0 0 16px rgba(228, 108, 231, 0.7)",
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
                  className="w-9 h-9 rounded-full border border-[#9D25A3]/40 dark:border-[#E46CE7]/45 object-contain bg-[#F7F7F7] dark:bg-black/50 p-1 shrink-0"
                />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#7E1885] dark:text-[#E46CE7]">
                  Founder &amp; Chief Executive Officer
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-3xl font-extrabold text-[#222325] dark:text-white leading-tight">
                  <span>Reliablz — Digital Transformation Studio &amp; Ecosystem</span>
                  <DropdownIconButton
                    isOpen={openKeys.has("venture-bio")}
                    onClick={() => toggleSection("venture-bio")}
                    controls="leadership-venture-bio"
                    label="Toggle description for Reliablz Digital Transformation Studio"
                    size="md"
                    accentColor="#E46CE7"
                    className="align-middle ml-1.5 -mt-0.5"
                    iconClassName="text-[#74767E] dark:text-white/55 group-hover:text-[#7E1885] dark:group-hover:text-[#E46CE7]"
                  />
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
                  <MapPin className="w-3.5 h-3.5 text-[#7E1885] dark:text-[#E46CE7] shrink-0" />
                  Lahore, Pakistan · Serving Global Clients
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#9D25A3]/35 dark:border-[#E46CE7]/35 bg-[#9D25A3]/10 dark:bg-[#9D25A3]/20 text-xs font-semibold text-[#7E1885] dark:text-[#E46CE7]">
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                2024 – Present · Active Ecosystem
              </div>
            </div>

            {/* Right Column: Animated Circular Metric Ring + Ecosystem Links */}
            <div className="lg:border-l lg:border-[#E4E5E7] dark:lg:border-[#E46CE7]/20 lg:pl-10 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#E4E5E7] dark:border-white/10 space-y-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-4 sm:gap-6">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <defs>
                      <linearGradient id="reliablz-brand-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#E46CE7" />
                        <stop offset="50%" stopColor="#9D25A3" />
                        <stop offset="100%" stopColor="#590B67" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="rgba(157,37,163,0.18)"
                      strokeWidth="8"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="url(#reliablz-brand-ring)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      style={{
                        filter: "drop-shadow(0 0 8px rgba(228,108,231,0.52))",
                        transition: "stroke-dashoffset 120ms linear",
                      }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="section-title brand-gradient-text text-xl sm:text-2xl font-black tabular-nums">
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
                  <div className="inline-flex items-center gap-1.5 text-base sm:text-lg font-bold text-[#222325] dark:text-white">
                    <span>100% Job Success · 5.0★</span>
                    <DropdownIconButton
                      isOpen={openKeys.has("track-record")}
                      onClick={() => toggleSection("track-record")}
                      controls="leadership-track-record"
                      label="Toggle description for Client Track Record"
                      size="xs"
                      accentColor="#E46CE7"
                      iconClassName="text-[#74767E] dark:text-white/50 group-hover:text-[#7E1885] dark:group-hover:text-[#E46CE7]"
                    />
                  </div>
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

              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#9D25A3]/40 dark:via-[#E46CE7]/35 to-transparent" />

              <div className="space-y-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.26em] text-[#74767E] dark:text-white/55">
                    <span>Live Ecosystem Platforms</span>
                    <DropdownIconButton
                      isOpen={openKeys.has("ecosystem")}
                      onClick={() => toggleSection("ecosystem")}
                      controls="leadership-ecosystem-desc"
                      label="Toggle description for Live Ecosystem Platforms"
                      size="xs"
                      accentColor="#E46CE7"
                      iconClassName="text-[#74767E] dark:text-white/50 group-hover:text-[#7E1885] dark:group-hover:text-[#E46CE7]"
                    />
                  </div>
                  <CollapsiblePanel
                    id="leadership-ecosystem-desc"
                    isOpen={openKeys.has("ecosystem")}
                  >
                    <div className="pt-2.5 flex items-start gap-2 text-xs text-[#52545B] dark:text-gray-300 leading-relaxed">
                      <ShieldCheck className="w-4 h-4 text-[#7E1885] dark:text-[#E46CE7] shrink-0 mt-0.5" />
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#7E1885] dark:text-[#E46CE7] bg-[#9D25A3]/12 dark:bg-[#9D25A3]/20 border border-[#9D25A3]/35 dark:border-[#E46CE7]/35 hover:bg-[#9D25A3]/22 dark:hover:bg-[#9D25A3]/32 transition"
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
