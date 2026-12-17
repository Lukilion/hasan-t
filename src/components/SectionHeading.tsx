"use client";

import React, { useState } from "react";
import { buildDisclosurePanelId } from "@/utils/disclosure";
import { CollapsiblePanel, DropdownIconButton } from "./ThinLineDisclosure";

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
        <span className="section-highlight">{highlight}</span>{" "}
        <span className="text-[#222325] dark:text-white">{rest}</span>
        {subtitle && (
          <DropdownIconButton
            isOpen={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            controls={panelId}
            label={`Toggle description for ${fullTitle}`}
            size="lg"
            accentColor="#E46CE7"
            className="align-middle ml-2 sm:ml-3 -mt-1"
            iconClassName="text-[#74767E] dark:text-white/55 group-hover:text-[#7E1885] dark:group-hover:text-[#E46CE7]"
          />
        )}
      </h2>

      <div className="relative mt-4 w-44 sm:w-56 flex items-center justify-center">
        <div
          className="h-[2px] w-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #590B67 16%, #9D25A3 42%, #E46CE7 55%, #9D25A3 76%, transparent 100%)",
          }}
        />
        <div
          className="absolute h-[6px] w-3/4 rounded-full blur-sm opacity-75"
          style={{
            background:
              "radial-gradient(circle, #E46CE7 0%, rgba(157, 37, 163, 0.35) 45%, rgba(89, 11, 103, 0) 78%)",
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
