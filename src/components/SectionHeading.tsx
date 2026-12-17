"use client";

import React, { useState } from "react";
import { buildDisclosurePanelId } from "@/utils/disclosure";
import { CircleChevronIcon, CollapsiblePanel } from "./ThinLineDisclosure";

interface SectionHeadingProps {
  id?: string;
  highlight: string;
  rest: string;
  subtitle?: string;
}

export function SectionHeading({ id, highlight, rest, subtitle }: SectionHeadingProps) {
  const [isOpen, setIsOpen] = useState(false);
  const fullTitle = `${highlight} ${rest}`.trim();
  const panelId = buildDisclosurePanelId("section-desc", id || fullTitle);

  return (
    <div className="flex flex-col items-center text-center mb-10 sm:mb-14 px-2">
      <h2
        id={id}
        className="section-title text-xl sm:text-4xl md:text-5xl font-black tracking-wider uppercase leading-tight break-words max-w-full"
      >
        {subtitle ? (
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls={panelId}
            aria-label={`Toggle description for ${fullTitle}`}
            className="group inline text-center cursor-pointer rounded-xl px-1.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
          >
            <span className="section-highlight">{highlight}</span>{" "}
            <span className="text-[#222325] dark:text-white">{rest}</span>
            <CircleChevronIcon
              isOpen={isOpen}
              size="lg"
              className="inline-block align-middle ml-2.5 sm:ml-3.5 -mt-1 text-[#74767E] dark:text-white/55 group-hover:text-[#B45309] dark:group-hover:text-[#FFD012]"
              accentColor="#FFA012"
            />
          </button>
        ) : (
          <>
            <span className="section-highlight">{highlight}</span>{" "}
            <span className="text-[#222325] dark:text-white">{rest}</span>
          </>
        )}
      </h2>

      <div className="relative mt-4 w-44 sm:w-56 flex items-center justify-center">
        <div
          className="h-[2px] w-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #ffa01290 25%, #ffd012 50%, #ffa01290 75%, transparent 100%)",
          }}
        />
        <div
          className="absolute h-[6px] w-3/4 rounded-full blur-sm opacity-75"
          style={{
            background:
              "radial-gradient(circle, #ffa012 0%, rgba(255,160,18,0) 75%)",
          }}
        />
      </div>

      {subtitle && (
        <CollapsiblePanel id={panelId} isOpen={isOpen} className="w-full max-w-2xl">
          <p className="pt-4 text-sm sm:text-base text-[#74767E] dark:text-gray-400 leading-relaxed">
            {subtitle}
          </p>
        </CollapsiblePanel>
      )}
    </div>
  );
}
