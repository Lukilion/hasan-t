import React from "react";

interface SectionHeadingProps {
  id?: string;
  highlight: string;
  rest: string;
  subtitle?: string;
}

export function SectionHeading({ id, highlight, rest, subtitle }: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-center text-center mb-10 sm:mb-16 px-2">
      <h2
        id={id}
        className="section-title text-2xl sm:text-4xl md:text-5xl font-black tracking-wider uppercase leading-tight break-words max-w-full"
      >
        <span className="section-highlight">{highlight}</span>{" "}
        <span className="text-[#222325] dark:text-white">{rest}</span>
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
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#74767E] dark:text-gray-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
