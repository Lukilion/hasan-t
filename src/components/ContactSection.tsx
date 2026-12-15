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
    accent: "#FFA012",
    icon: "https://cdn.simpleicons.org/vercel/FFA012",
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

      // Draw geodesic connections
      ctx.lineWidth = 0.8;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        const nextLon = i % lonSteps === lonSteps - 1 ? i - (lonSteps - 1) : i + 1;
        const b = projected[nextLon];
        const alpha = Math.max(0.06, ((a.z + b.z) * 0.5 + 1.2) * 0.22);
        ctx.strokeStyle = `rgba(255, 160, 18, ${alpha.toFixed(3)})`;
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
        const alpha = Math.max(0.12, (p.z + 1.2) * 0.38);
        ctx.fillStyle = `rgba(255, 208, 18, ${alpha.toFixed(3)})`;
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
    { ...CONTACT_CARDS[0], pos: "top-6 left-6" },
    { ...CONTACT_CARDS[1], pos: "top-6 right-6" },
    { ...CONTACT_CARDS[2], pos: "bottom-6 left-6" },
    { ...CONTACT_CARDS[3], pos: "bottom-6 right-6" },
    { ...CONTACT_CARDS[4], pos: "top-1/2 -translate-y-1/2 right-4" },
  ];

  return (
    <div
      className="relative rounded-2xl overflow-hidden flex items-center justify-center min-h-[380px] sm:min-h-[450px] p-4"
      style={{
        background: "rgba(8, 8, 13, 0.72)",
        backdropFilter: "blur(18px)",
        border: "1px solid rgba(255, 160, 18, 0.22)",
        boxShadow:
          "0 0 0 1px rgba(255,160,18,0.08), 0 20px 60px rgba(0,0,0,0.6)",
      }}
    >
      <div
        className="pointer-events-none absolute w-64 h-64 rounded-full blur-3xl opacity-25"
        style={{
          background:
            "radial-gradient(circle, #ffa012 0%, rgba(255,160,18,0) 70%)",
        }}
      />

      <canvas
        ref={canvasRef}
        width={420}
        height={420}
        className="w-full max-w-[380px] aspect-square relative z-10"
      />

      {ORBIT_NODES.map((node) => (
        <a
          key={node.title}
          href={node.href}
          target={node.href.startsWith("mailto:") ? undefined : "_blank"}
          rel={node.href.startsWith("mailto:") ? undefined : "noopener noreferrer me"}
          title={node.title}
          className={`sc-badge absolute ${node.pos} z-20 w-11 h-11 rounded-xl flex items-center justify-center transition-transform hover:scale-110`}
          style={{
            background: `${node.accent}18`,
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
            className="w-5 h-5"
          />
        </a>
      ))}

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#FFA012]/65">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start">
          {/* Left: Contact Link Cards + Availability + Agency Bar */}
          <div className="space-y-3.5">
            {CONTACT_CARDS.map((card) => (
              <a
                key={card.title}
                href={card.href}
                target={card.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  card.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer me"
                }
                className="group relative flex items-center justify-between gap-4 rounded-2xl px-5 py-4 overflow-hidden transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "rgba(9, 9, 14, 0.80)",
                  backdropFilter: "blur(22px) saturate(155%)",
                  border: `1px solid ${card.accent}28`,
                  boxShadow: "0 12px 32px rgba(0,0,0,0.45)",
                }}
              >
                <div
                  className="absolute top-0 inset-x-0 h-[1px]"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${card.accent}95 50%, transparent)`,
                  }}
                />
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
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
                      className="w-5 h-5"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm sm:text-base font-bold text-white group-hover:text-[#FFD012] transition">
                      {card.title}
                    </div>
                    <div
                      className="text-xs font-medium truncate"
                      style={{ color: card.accent }}
                    >
                      {card.handle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#FFA012] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition shrink-0" />
              </a>
            ))}

            {/* Green Availability Status Pill */}
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#22c55e]/10 border border-[#22c55e]/30 text-xs sm:text-sm font-medium text-emerald-200">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#4ade80] animate-pulse shrink-0" />
              Available for work — Lahore, Pakistan (PKT) · Serving clients
              worldwide
            </div>

            {/* Split Action Bar (matching Resume Split Bar) */}
            <div className="flex items-stretch gap-2">
              <a
                href="https://reliablzz.com/contact/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-between gap-3 rounded-2xl px-5 py-3.5 bg-[#09090e]/85 border border-[#FFA012]/35 hover:border-[#FFA012] transition"
              >
                <div className="flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-[#FFA012]" />
                  <div>
                    <div className="text-sm font-bold text-white">
                      Book a Project with Reliablz
                    </div>
                    <div className="text-xs text-gray-400">
                      reliablzz.com/contact
                    </div>
                  </div>
                </div>
                <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFA012]">
                  OPEN
                </span>
              </a>
              <a
                href="mailto:contact@reliablzz.com"
                aria-label="Send email to Hasan T."
                className="w-14 rounded-2xl flex items-center justify-center bg-[#FFA012]/15 border border-[#FFA012]/40 text-[#FFD012] hover:bg-[#FFA012]/25 transition shrink-0"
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
