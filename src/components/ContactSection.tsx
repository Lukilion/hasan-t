"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Briefcase, Mail } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const CONTACT_CARDS = [
  {
    title: "Upwork (Top Rated)",
    handle: "Hasan T. · 100% Job Success",
    href: "https://www.upwork.com/freelancers/~01d420a534c350aa70",
    accent: "#14A800",
    icon: "https://cdn.simpleicons.org/upwork/14A800",
  },
  {
    title: "Fiverr (Level 2 Seller)",
    handle: "@kashaf_005 · 5.0★ (113 Orders)",
    href: "https://www.fiverr.com/kashaf_005",
    accent: "#1DBF73",
    icon: "https://cdn.simpleicons.org/fiverr/1DBF73",
  },
  {
    title: "GitHub",
    handle: "github.com/Lukilion",
    href: "https://github.com/Lukilion",
    accent: "#E8EDF2",
    icon: "https://cdn.simpleicons.org/github/E8EDF2",
  },
  {
    title: "Reliablz Agency",
    handle: "reliablzz.com · CEO & Lead Architect",
    href: "https://reliablzz.com",
    accent: "#E46CE7",
    icon: "https://cdn.simpleicons.org/vercel/E46CE7",
  },
  {
    title: "Direct Email",
    handle: "contact@reliablzz.com",
    href: "mailto:contact@reliablzz.com",
    accent: "#EF4444",
    icon: "https://cdn.simpleicons.org/gmail/EF4444",
  },
];

function OrbitSphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let angle = 0;

    // Generate wireframe sphere vertices
    const latSteps = 8;
    const lonSteps = 14;
    const points: { x: number; y: number; z: number }[] = [];
    for (let i = 1; i < latSteps; i++) {
      const phi = (i / latSteps) * Math.PI;
      for (let j = 0; j < lonSteps; j++) {
        const theta = (j / lonSteps) * Math.PI * 2;
        points.push({
          x: Math.sin(phi) * Math.cos(theta),
          y: Math.cos(phi),
          z: Math.sin(phi) * Math.sin(theta),
        });
      }
    }

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) * 0.34;

      ctx.clearRect(0, 0, w, h);

      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const tilt = 0.35;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      const projected = points.map((p) => {
        const x1 = p.x * cosA - p.z * sinA;
        const z1 = p.x * sinA + p.z * cosA;
        const y2 = p.y * cosT - z1 * sinT;
        const z2 = p.y * sinT + z1 * cosT;
        const scale = 2.6 / (2.6 - z2 * 0.7);
        return {
          x: cx + x1 * r * scale,
          y: cy + y2 * r * scale,
          z: z2,
        };
      });

      // Draw geodesic connections (theme-aware contrast)
      const isDark = document.documentElement.classList.contains("dark");
      ctx.lineWidth = isDark ? 0.8 : 0.9;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        const nextLon = i % lonSteps === lonSteps - 1 ? i - (lonSteps - 1) : i + 1;
        const b = projected[nextLon];
        const alpha = Math.max(0.08, ((a.z + b.z) * 0.5 + 1.2) * (isDark ? 0.22 : 0.26));
        ctx.strokeStyle = isDark
          ? `rgba(228, 108, 231, ${alpha.toFixed(3)})`
          : `rgba(157, 37, 163, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        if (i + lonSteps < projected.length) {
          const c = projected[i + lonSteps];
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(c.x, c.y);
          ctx.stroke();
        }
      }

      // Draw glowing vertices
      for (const p of projected) {
        const alpha = Math.max(0.14, (p.z + 1.2) * (isDark ? 0.42 : 0.48));
        ctx.fillStyle = isDark
          ? `rgba(228, 108, 231, ${alpha.toFixed(3)})`
          : `rgba(89, 11, 103, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z > 0 ? 1.9 : 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      angle += 0.0055;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const ORBIT_NODES = [
    { ...CONTACT_CARDS[0], pos: "top-4 left-4 sm:top-6 sm:left-6" },
    { ...CONTACT_CARDS[1], pos: "top-4 right-4 sm:top-6 sm:right-6" },
    { ...CONTACT_CARDS[2], pos: "bottom-9 left-4 sm:bottom-6 sm:left-6" },
    { ...CONTACT_CARDS[3], pos: "bottom-9 right-4 sm:bottom-6 sm:right-6" },
    { ...CONTACT_CARDS[4], pos: "top-1/2 -translate-y-1/2 right-3 sm:right-4" },
  ];

  return (
    <div className="portfolio-card relative rounded-2xl overflow-hidden flex items-center justify-center min-h-[300px] sm:min-h-[430px] p-4 pb-10 sm:pb-4 border border-[#E4E5E7] dark:border-[#E46CE7]/25">
      <div
        className="pointer-events-none absolute w-56 sm:w-64 h-56 sm:h-64 rounded-full blur-3xl opacity-20 dark:opacity-30"
        style={{
          background:
            "radial-gradient(circle, #E46CE7 0%, rgba(157,37,163,0.45) 38%, rgba(89,11,103,0) 72%)",
        }}
      />

      <canvas
        ref={canvasRef}
        width={420}
        height={420}
        className="w-full max-w-[260px] sm:max-w-[360px] aspect-square relative z-10"
      />

      {ORBIT_NODES.map((node) => {
        const isWhiteIcon = node.icon.endsWith("/E8EDF2");
        return (
          <a
            key={node.title}
            href={node.href}
            target={node.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={node.href.startsWith("mailto:") ? undefined : "noopener noreferrer me"}
            title={node.title}
            className={`sc-badge absolute ${node.pos} z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center transition-transform hover:scale-110 bg-white/90 dark:bg-transparent`}
            style={{
              border: `1px solid ${node.accent}55`,
            }}
          >
            <img
              src={node.icon}
              alt={node.title}
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              className={`w-4 h-4 sm:w-5 sm:h-5 ${isWhiteIcon ? "icon-adaptive-white" : ""}`}
            />
          </a>
        );
      })}

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#7E1885] dark:text-[#E46CE7]/75">
        Global Engineering Network
      </div>
    </div>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative w-full py-12 px-4 sm:px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          highlight="LET'S"
          rest="CONNECT"
          subtitle="Have a website, SaaS product, or technical SEO roadmap to ship? Reach out directly or hire me through Upwork, Fiverr, or Reliablz."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start max-w-2xl mx-auto lg:max-w-none">
          {/* Left: Contact Link Cards + Availability + Agency Bar */}
          <div className="space-y-3.5">
            {CONTACT_CARDS.map((card) => {
              const isWhiteIcon = card.icon.endsWith("/E8EDF2");
              return (
                <a
                  key={card.title}
                  href={card.href}
                  target={card.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    card.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer me"
                  }
                  className="portfolio-card group relative flex items-center justify-between gap-3 sm:gap-4 rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 overflow-hidden hover:-translate-y-0.5"
                  style={{
                    border: `1px solid ${card.accent}38`,
                  }}
                >
                  <div
                    className="absolute top-0 inset-x-0 h-[1px]"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${card.accent}95 50%, transparent)`,
                    }}
                  />
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <div
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: `${card.accent}18`,
                        border: `1px solid ${card.accent}45`,
                      }}
                    >
                      <img
                        src={card.icon}
                        alt=""
                        width={20}
                        height={20}
                        loading="lazy"
                        decoding="async"
                        className={`w-5 h-5 ${isWhiteIcon ? "icon-adaptive-white" : ""}`}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-bold text-[#222325] dark:text-white group-hover:text-[#7E1885] dark:group-hover:text-[#E46CE7] transition truncate">
                        {card.title}
                      </div>
                      <div className="text-xs font-medium truncate text-[#52545B] dark:text-gray-300">
                        {card.handle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#74767E] dark:text-white/40 group-hover:text-[#7E1885] dark:group-hover:text-[#E46CE7] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition shrink-0" />
                </a>
              );
            })}

            {/* Green Availability Status Pill */}
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-600/30 dark:border-[#22c55e]/30 text-xs sm:text-sm font-medium text-emerald-900 dark:text-emerald-200">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 shadow-[0_0_10px_#4ade80] animate-pulse shrink-0" />
              <span>
                Available for work — Lahore, Pakistan (PKT) · Serving clients
                worldwide
              </span>
            </div>

            {/* Split Action Bar */}
            <div className="flex items-stretch gap-2">
              <a
                href="https://reliablzz.com/contact/"
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card flex-1 min-w-0 flex items-center justify-between gap-3 rounded-2xl px-4 sm:px-5 py-3.5 border border-[#9D25A3]/35 dark:border-[#E46CE7]/35 hover:border-[#9D25A3] dark:hover:border-[#E46CE7] transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Briefcase className="w-5 h-5 text-[#7E1885] dark:text-[#E46CE7] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#222325] dark:text-white truncate">
                      Book a Project with Reliablz
                    </div>
                    <div className="text-xs text-[#74767E] dark:text-gray-400 truncate">
                      reliablzz.com/contact
                    </div>
                  </div>
                </div>
                <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-[0.22em] text-[#7E1885] dark:text-[#E46CE7] shrink-0">
                  OPEN
                </span>
              </a>
              <a
                href="mailto:contact@reliablzz.com"
                aria-label="Send email to Hasan T."
                className="brand-gradient-fill w-13 sm:w-14 rounded-2xl flex items-center justify-center border border-[#E46CE7]/45 text-white shadow-[0_4px_18px_rgba(157,37,163,0.34)] hover:brightness-110 transition shrink-0"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right: 3D Wireframe Geodesic Orbiting Network */}
          <OrbitSphereCanvas />
        </div>
      </div>
    </section>
  );
}
