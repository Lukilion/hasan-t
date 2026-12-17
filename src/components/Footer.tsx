"use client";

import React, { useState } from "react";
import { CircleChevronIcon, CollapsiblePanel } from "./ThinLineDisclosure";

const QUICK_LINKS = [
  { id: "top", label: "Back to Top" },
  { id: "about", label: "About" },
  { id: "projects", label: "Featured Work" },
  { id: "achievements", label: "Achievements" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "leadership", label: "Venture" },
  { id: "faq", label: "FAQ" },
];

const FOOTER_SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/Lukilion",
    icon: "https://cdn.simpleicons.org/github/FFA012",
  },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~01d420a534c350aa70",
    icon: "https://cdn.simpleicons.org/upwork/14A800",
  },
  {
    label: "Fiverr",
    href: "https://www.fiverr.com/kashaf_005",
    icon: "https://cdn.simpleicons.org/fiverr/1DBF73",
  },
  {
    label: "Email",
    href: "mailto:contact@reliablzz.com",
    icon: "https://cdn.simpleicons.org/gmail/EF4444",
  },
];

export function Footer() {
  const [isBioOpen, setIsBioOpen] = useState(false);
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "#top");
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <footer className="relative w-full mt-16 border-t border-[#E4E5E7] dark:border-[#2A2C30] bg-white/90 dark:bg-[#0E0F12] overflow-hidden transition-colors duration-200">
      {/* Sliding Amber Light Beam Divider */}
      <div className="footer-light-beam" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Left: Avatar + Name + Bio + Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="footer-logo-ring rounded-full w-16 h-16 shrink-0">
                <img
                  src="/images/hasan.jpg"
                  alt="Hasan Tareen (Hasan T.) portrait"
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div>
                <div className="creator-name section-title text-xl font-black tracking-wider">
                  HASAN T.
                </div>
                <div className="h-[2px] w-24 mt-1 rounded-full bg-gradient-to-r from-[#FFA012] via-[#FFD012] to-transparent" />
                <button
                  type="button"
                  onClick={() => setIsBioOpen((prev) => !prev)}
                  aria-expanded={isBioOpen}
                  aria-controls="footer-bio-panel"
                  aria-label="Toggle footer bio description"
                  className="group mt-1 inline-flex items-center gap-1.5 text-xs text-[#74767E] dark:text-gray-400 hover:text-[#B45309] dark:hover:text-[#FFD012] cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
                >
                  <span>Full-Stack Developer &amp; CEO, Reliablz</span>
                  <CircleChevronIcon
                    isOpen={isBioOpen}
                    size="xs"
                    className="text-[#74767E] dark:text-white/50 group-hover:text-[#B45309] dark:group-hover:text-[#FFD012]"
                    accentColor="#FFA012"
                  />
                </button>
              </div>
            </div>
            <CollapsiblePanel id="footer-bio-panel" isOpen={isBioOpen}>
              <p className="text-xs sm:text-sm text-[#74767E] dark:text-gray-400 leading-relaxed max-w-sm">
                Hasan Tareen (Hasan T.) — Architecting reliable web platforms,
                e-commerce ecosystems, and SEO-driven growth systems from Lahore,
                Pakistan for businesses worldwide.
              </p>
            </CollapsiblePanel>
            <p className="text-xs font-mono tracking-widest text-[#B45309] dark:text-[#FFA012]">
              Build . Scale . Lead ;
            </p>
          </div>

          {/* Middle: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-[#74767E] dark:text-white/50">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#52545B] dark:text-gray-400">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => scrollTo(e, link.id)}
                    className="hover:text-[#B45309] dark:hover:text-[#FFA012] transition cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Connect */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-[#74767E] dark:text-white/50">
              Connect &amp; Ecosystem
            </h3>
            <div className="flex items-center gap-3">
              {FOOTER_SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    s.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer me"
                  }
                  aria-label={s.label}
                  className="w-11 h-11 rounded-xl border border-[#E4E5E7] dark:border-white/12 bg-[#F7F7F7] dark:bg-white/[0.04] flex items-center justify-center hover:border-[#C87200]/60 dark:hover:border-[#FFA012]/60 hover:bg-[#FFA012]/10 transition"
                >
                  <img
                    src={s.icon}
                    alt={s.label}
                    width={20}
                    height={20}
                    loading="lazy"
                    decoding="async"
                    className="w-5 h-5"
                  />
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-[#74767E] dark:text-gray-400 pt-1">
              <a
                href="https://reliablzz.com"
                target="_blank"
                rel="noopener noreferrer me"
                className="hover:text-[#B45309] dark:hover:text-[#FFA012] transition"
              >
                reliablzz.com
              </a>
              <span>·</span>
              <a
                href="https://marketplace.reliablzz.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#B45309] dark:hover:text-[#FFA012] transition"
              >
                marketplace.reliablzz.com
              </a>
              <span>·</span>
              <a
                href="https://tools.reliablzz.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#B45309] dark:hover:text-[#FFA012] transition"
              >
                tools.reliablzz.com
              </a>
              <span>·</span>
              <a
                href="https://brand.reliablzz.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#B45309] dark:hover:text-[#FFA012] transition"
              >
                brand.reliablzz.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E4E5E7] dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#74767E] dark:text-gray-500">
          <span suppressHydrationWarning>
            Copyright &copy; 2026 Hasan Tareen (Hasan T.). Lahore, Pakistan · All
            rights reserved.
          </span>
          <span>
            Created by{" "}
            <span className="text-[#B45309] dark:text-[#FFA012] font-semibold">
              Hasan T. · Reliablz
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
