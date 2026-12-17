"use client";

import React from "react";

interface CircleChevronIconProps {
  isOpen: boolean;
  highlighted?: boolean;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
  accentColor?: string;
}

const SIZE_CLASSES: Record<NonNullable<CircleChevronIconProps["size"]>, string> = {
  xs: "w-[18px] h-[18px]",
  sm: "w-5 h-5",
  md: "w-6 h-6",
  lg: "w-7 h-7 sm:w-8 sm:h-8",
};

/**
 * Minimalist thin-line circular chevron icon matching the user's attached reference:
 * crisp uniform thin-stroke circle with a centered rounded chevron that smoothly
 * rotates 180° when expanded.
 */
export function CircleChevronIcon({
  isOpen,
  highlighted = false,
  size = "md",
  className = "",
  accentColor,
}: CircleChevronIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        SIZE_CLASSES[size]
      } ${isOpen ? "rotate-180" : "rotate-0"} ${className}`}
      style={(isOpen || highlighted) && accentColor ? { color: accentColor } : undefined}
    >
      <circle
        cx="12"
        cy="12"
        r="10.25"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M8.25 10.4L12 14.15L15.75 10.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface DropdownIconButtonProps {
  isOpen: boolean;
  highlighted?: boolean;
  onClick: () => void;
  controls: string;
  label: string;
  size?: "xs" | "sm" | "md" | "lg";
  accentColor?: string;
  className?: string;
  iconClassName?: string;
}

/**
 * Dedicated thin-line circular dropdown trigger button so descriptions and guiding
 * notes open exclusively when clicking the dropdown icon itself.
 */
export function DropdownIconButton({
  isOpen,
  highlighted = false,
  onClick,
  controls,
  label,
  size = "md",
  accentColor,
  className = "",
  iconClassName = "",
}: DropdownIconButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls={controls}
      aria-label={label}
      className={`group inline-flex items-center justify-center rounded-full p-1 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7] ${className}`}
    >
      <CircleChevronIcon
        isOpen={isOpen}
        highlighted={highlighted}
        size={size}
        accentColor={accentColor}
        className={iconClassName}
      />
    </button>
  );
}

interface CollapsiblePanelProps {
  id: string;
  isOpen: boolean;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

/**
 * Smooth grid-row collapsible container that keeps description text in the SSR DOM
 * for SEO crawlability while presenting a clean, zero-clutter collapsed state.
 */
export function CollapsiblePanel({
  id,
  isOpen,
  children,
  className = "",
  innerClassName = "",
}: CollapsiblePanelProps) {
  return (
    <div
      id={id}
      aria-hidden={!isOpen}
      className={`grid min-w-0 transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isOpen
          ? "grid-rows-[1fr] opacity-100"
          : "grid-rows-[0fr] opacity-0 pointer-events-none"
      } ${className}`}
    >
      <div className={`min-w-0 overflow-hidden ${innerClassName}`}>{children}</div>
    </div>
  );
}
