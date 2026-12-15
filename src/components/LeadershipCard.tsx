"use client";

import React, { useEffect, useRef, useState } from "react";
import { Calendar, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export function LeadershipCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [score, setScore] = useState(0);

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
          className="relative rounded-3xl overflow-hidden p-7 sm:p-10"
          style={{
            background: "rgba(10, 10, 16, 0.84)",
            backdropFilter: "blur(28px) saturate(160%)",
            WebkitBackdropFilter: "blur(28px) saturate(160%)",
            border: "1px solid rgba(255, 160, 18, 0.28)",
            boxShadow:
              "0 24px 60px rgba(0,0,0,0.6), 0 0 40px rgba(255,160,18,0.12)",
          }}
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

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
            {/* Left Column: Venture Details */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <img
                  src="/images/reliablz-logo.png"
                  alt="Reliablz logo"
                  className="w-9 h-9 rounded-full border border-[#FFA012]/40 object-contain bg-black/50 p-1"
                />
                <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#FFA012]">
                  Founder &amp; Chief Executive Officer
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Reliablz — Digital Transformation Studio &amp; Ecosystem
              </h3>

              <p className="text-sm italic text-gray-400 leading-relaxed">
                &ldquo;Bringing Visions to Life!&rdquo; — Full-Stack Web
                Engineering, Technical SEO, Custom Marketplaces, and
                Privacy-First Browser Utilities.
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-300 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FFA012]" />
                  Lahore, Pakistan · Serving Global Clients
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FFA012]/35 bg-[#FFA012]/10 text-xs font-semibold text-[#FFD012]">
                <Calendar className="w-3.5 h-3.5" />
                2024 – Present · Active Ecosystem
              </div>
            </div>

            {/* Right Column: Animated Circular Metric Ring + Ecosystem Links */}
            <div className="md:border-l md:border-[#FFA012]/20 md:pl-10 space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,160,18,0.14)"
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
                        filter: "drop-shadow(0 0 8px rgba(255,160,18,0.75))",
                        transition: "stroke-dashoffset 120ms linear",
                      }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="section-title text-2xl font-black text-[#FFD012]">
                      {score}%
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-white/50">
                      Success
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-white/40 block">
                    Client Track Record
                  </span>
                  <div className="text-lg font-bold text-white">
                    100% Job Success · 5.0★
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Upwork Top Rated &amp; Fiverr Level 2 across 110+ completed
                    orders worldwide.
                  </p>
                </div>
              </div>

              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#FFA012]/30 to-transparent" />

              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-white/40 block">
                  Live Ecosystem Platforms
                </span>
                <div className="flex items-start gap-2 text-xs text-gray-300 leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-[#FFA012] shrink-0 mt-0.5" />
                  <span>
                    Operating 4 connected web properties spanning agency
                    delivery, a 2-sided freelance marketplace, and 43
                    client-side tools.
                  </span>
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#FFD012] bg-[#FFA012]/10 border border-[#FFA012]/35 hover:bg-[#FFA012]/20 transition"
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
