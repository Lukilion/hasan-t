"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Globe, Menu, Moon, Play, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "leadership", label: "Venture" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState("about");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveId("about");
      window.history.replaceState(null, "", "#top");
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const isDark = theme === "dark";

  return (
    <header className="fixed top-3 inset-x-0 z-50 flex justify-center px-2.5 sm:px-4 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-7xl lg:w-[94%] xl:w-[88%] rounded-2xl border border-[#E4E5E7] dark:border-[#E46CE7]/25 bg-white/85 dark:bg-[#130d17]/82 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.5)] px-3.5 sm:px-5 lg:px-6 py-2.5 transition-colors duration-200">
        <div className="flex items-center justify-between gap-3 lg:gap-4">
          {/* Left: Avatar Ring + Shimmer Name */}
          <a
            href="#top"
            onClick={(e) => scrollTo(e, "top")}
            aria-label="Hasan T. — Scroll to top"
            className="nav-brand flex items-center gap-2.5 sm:gap-3 cursor-pointer shrink-0"
          >
            <span className="nav-logo-ring w-9 h-9 sm:w-10 sm:h-10 block">
              <img
                src="/images/hasan.jpg"
                alt="Hasan Tareen (Hasan T.) portrait"
                width={40}
                height={40}
                className="nav-logo-img"
              />
            </span>
            <span className="brand-shimmer font-bold tracking-[0.2em] sm:tracking-[0.22em] text-sm sm:text-base lg:text-lg uppercase whitespace-nowrap">
              HASAN
            </span>
          </a>

          {/* Center: Desktop Nav Links (lg+ to prevent crowding on portrait tablets) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollTo(e, item.id)}
                  className={`px-2.5 xl:px-3 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? "text-[#7E1885] dark:text-[#E46CE7] bg-[#9D25A3]/12 dark:bg-[#9D25A3]/22 border border-[#9D25A3]/25 dark:border-[#E46CE7]/30 shadow-[0_0_16px_rgba(228,108,231,0.16)]"
                      : "text-[#52545B] dark:text-gray-300 hover:text-[#222325] dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] border border-transparent"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Icon-only Sun/Moon Theme Toggle + Social Icons */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="w-9 h-9 rounded-xl border border-[#E4E5E7] dark:border-white/15 bg-[#F7F7F7] dark:bg-white/[0.07] flex items-center justify-center text-[#7E1885] dark:text-[#E46CE7] hover:border-[#9D25A3]/60 dark:hover:border-[#E46CE7]/60 hover:bg-[#9D25A3]/10 dark:hover:bg-[#9D25A3]/20 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="https://github.com/Lukilion"
              target="_blank"
              rel="noopener noreferrer me"
              aria-label="GitHub"
              className="w-9 h-9 rounded-xl border border-[#E4E5E7] dark:border-white/10 bg-[#F7F7F7] dark:bg-black/40 flex items-center justify-center hover:border-[#9D25A3]/60 dark:hover:border-[#E46CE7]/60 hover:bg-[#9D25A3]/10 transition"
            >
              <img
                src="https://cdn.simpleicons.org/github/FFFFFF"
                alt="GitHub"
                width={16}
                height={16}
                className="w-4 h-4 icon-adaptive-white"
              />
            </a>
            <a
              href="https://www.upwork.com/freelancers/~01d420a534c350aa70"
              target="_blank"
              rel="noopener noreferrer me"
              aria-label="Upwork Profile"
              className="w-9 h-9 rounded-xl border border-[#E4E5E7] dark:border-white/10 bg-[#F7F7F7] dark:bg-black/40 flex items-center justify-center hover:border-[#14A800]/70 hover:bg-[#14A800]/15 transition"
            >
              <img
                src="https://cdn.simpleicons.org/upwork/14A800"
                alt="Upwork"
                width={16}
                height={16}
                className="w-4 h-4"
              />
            </a>
            <a
              href="https://www.fiverr.com/kashaf_005"
              target="_blank"
              rel="noopener noreferrer me"
              aria-label="Fiverr Profile"
              className="w-9 h-9 rounded-xl border border-[#E4E5E7] dark:border-white/10 bg-[#F7F7F7] dark:bg-black/40 flex items-center justify-center hover:border-[#1DBF73]/70 hover:bg-[#1DBF73]/15 transition"
            >
              <img
                src="https://cdn.simpleicons.org/fiverr/1DBF73"
                alt="Fiverr"
                width={16}
                height={16}
                className="w-4 h-4"
              />
            </a>
            <a
              href="https://reliablzz.com"
              target="_blank"
              rel="noopener noreferrer me"
              aria-label="Reliablz Agency"
              className="w-9 h-9 rounded-xl border border-[#E4E5E7] dark:border-white/10 bg-[#F7F7F7] dark:bg-black/40 flex items-center justify-center hover:border-[#9D25A3]/60 dark:hover:border-[#E46CE7]/60 hover:bg-[#9D25A3]/12 transition text-[#7E1885] dark:text-[#E46CE7]"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile & Tablet Controls: Icon-only Theme Toggle + Hamburger */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="w-10 h-10 rounded-xl border border-[#E4E5E7] dark:border-white/15 bg-[#F7F7F7] dark:bg-black/50 flex items-center justify-center text-[#7E1885] dark:text-[#E46CE7] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="w-10 h-10 rounded-xl border border-[#E4E5E7] dark:border-[#E46CE7]/30 bg-[#F7F7F7] dark:bg-black/50 flex items-center justify-center text-[#7E1885] dark:text-[#E46CE7] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-[#E4E5E7] dark:border-white/10 flex flex-col gap-1.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <Link
                href="/intro"
                onClick={() => setMobileOpen(false)}
                className="brand-gradient-fill w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-white hover:brightness-110 transition inline-flex items-center gap-2 shadow-[0_0_16px_rgba(157,37,163,0.3)]"
              >
                <Play className="w-4 h-4 fill-current" />
                Watch Intro Video
              </Link>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollTo(e, item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                    activeId === item.id
                      ? "text-[#7E1885] dark:text-[#E46CE7] bg-[#9D25A3]/14 dark:bg-[#9D25A3]/22"
                      : "text-[#52545B] dark:text-gray-300 hover:text-[#222325] dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3 pt-2.5 mt-1 border-t border-[#E4E5E7] dark:border-white/10 px-1">
              <a
                href="https://github.com/Lukilion"
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl bg-[#F7F7F7] dark:bg-black/40 border border-[#E4E5E7] dark:border-white/10 flex items-center justify-center"
              >
                <img
                  src="https://cdn.simpleicons.org/github/FFFFFF"
                  alt="GitHub"
                  width={16}
                  height={16}
                  className="w-4 h-4 icon-adaptive-white"
                />
              </a>
              <a
                href="https://www.upwork.com/freelancers/~01d420a534c350aa70"
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="Upwork Profile"
                className="w-10 h-10 rounded-xl bg-[#F7F7F7] dark:bg-black/40 border border-[#E4E5E7] dark:border-white/10 flex items-center justify-center"
              >
                <img
                  src="https://cdn.simpleicons.org/upwork/14A800"
                  alt="Upwork"
                  width={16}
                  height={16}
                  className="w-4 h-4"
                />
              </a>
              <a
                href="https://www.fiverr.com/kashaf_005"
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="Fiverr Profile"
                className="w-10 h-10 rounded-xl bg-[#F7F7F7] dark:bg-black/40 border border-[#E4E5E7] dark:border-white/10 flex items-center justify-center"
              >
                <img
                  src="https://cdn.simpleicons.org/fiverr/1DBF73"
                  alt="Fiverr"
                  width={16}
                  height={16}
                  className="w-4 h-4"
                />
              </a>
              <a
                href="https://reliablzz.com"
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="Reliablz Agency"
                className="w-10 h-10 rounded-xl bg-[#F7F7F7] dark:bg-black/40 border border-[#E4E5E7] dark:border-white/10 flex items-center justify-center text-[#7E1885] dark:text-[#E46CE7]"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
