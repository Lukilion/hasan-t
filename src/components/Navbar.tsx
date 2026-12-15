"use client";

import React, { useEffect, useState } from "react";
import { Globe, Menu, X } from "lucide-react";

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

  return (
    <header className="fixed top-3 inset-x-0 z-50 flex justify-center px-3 pointer-events-none">
      <div className="pointer-events-auto w-[96%] lg:w-[88%] max-w-7xl rounded-2xl border border-[#FFA012]/25 bg-[#FFA012]/[0.08] backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.5)] px-4 sm:px-6 py-2.5 transition-all">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Avatar Ring + Shimmer Name */}
          <a
            href="#top"
            onClick={(e) => scrollTo(e, "top")}
            aria-label="Hasan T. — Scroll to top"
            className="nav-brand flex items-center gap-3 cursor-pointer"
          >
            <span className="nav-logo-ring w-10 h-10 block">
              <img
                src="/images/hasan.jpg"
                alt="Hasan Tareen (Hasan T.) portrait"
                width={40}
                height={40}
                className="nav-logo-img"
              />
            </span>
            <span className="brand-shimmer font-bold tracking-[0.22em] text-base sm:text-lg uppercase">
              HASAN
            </span>
          </a>

          {/* Center: Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollTo(e, item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? "text-[#FFA012] bg-[#FFA012]/12 shadow-[0_0_16px_rgba(255,160,18,0.18)]"
                      : "text-gray-300 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Social Icons */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="https://github.com/Lukilion"
              target="_blank"
              rel="noopener noreferrer me"
              aria-label="GitHub"
              className="w-9 h-9 rounded-xl border border-white/10 bg-black/40 flex items-center justify-center hover:border-[#FFA012]/60 hover:bg-[#FFA012]/10 transition"
            >
              <img
                src="https://cdn.simpleicons.org/github/FFFFFF"
                alt="GitHub"
                width={16}
                height={16}
                className="w-4 h-4"
              />
            </a>
            <a
              href="https://www.upwork.com/freelancers/~01d420a534c350aa70"
              target="_blank"
              rel="noopener noreferrer me"
              aria-label="Upwork Profile"
              className="w-9 h-9 rounded-xl border border-white/10 bg-black/40 flex items-center justify-center hover:border-[#14A800]/70 hover:bg-[#14A800]/15 transition"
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
              className="w-9 h-9 rounded-xl border border-white/10 bg-black/40 flex items-center justify-center hover:border-[#1DBF73]/70 hover:bg-[#1DBF73]/15 transition"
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
              className="w-9 h-9 rounded-xl border border-white/10 bg-black/40 flex items-center justify-center hover:border-[#FFA012]/60 hover:bg-[#FFA012]/10 transition text-[#FFA012]"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden w-10 h-10 rounded-xl border border-[#FFA012]/30 bg-black/50 flex items-center justify-center text-[#FFA012] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollTo(e, item.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                  activeId === item.id
                    ? "text-[#FFA012] bg-[#FFA012]/12"
                    : "text-gray-300 hover:text-white hover:bg-white/[0.06]"
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-2 mt-1 border-t border-white/10 px-2">
              <a
                href="https://github.com/Lukilion"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-black/40 border border-white/10"
              >
                <img
                  src="https://cdn.simpleicons.org/github/FFFFFF"
                  alt="GitHub"
                  className="w-4 h-4"
                />
              </a>
              <a
                href="https://www.upwork.com/freelancers/~01d420a534c350aa70"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-black/40 border border-white/10"
              >
                <img
                  src="https://cdn.simpleicons.org/upwork/14A800"
                  alt="Upwork"
                  className="w-4 h-4"
                />
              </a>
              <a
                href="https://www.fiverr.com/kashaf_005"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-black/40 border border-white/10"
              >
                <img
                  src="https://cdn.simpleicons.org/fiverr/1DBF73"
                  alt="Fiverr"
                  className="w-4 h-4"
                />
              </a>
              <a
                href="https://reliablzz.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-black/40 border border-white/10 text-[#FFA012]"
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
