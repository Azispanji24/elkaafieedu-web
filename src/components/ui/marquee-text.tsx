"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface MarqueeTextProps {
  items: string[];
  className?: string;
  speedSec?: number;
  variant?: "hero" | "section" | "green-shimmer";
  ariaLabel?: string;
}

export default function MarqueeText({
  items,
  className,
  speedSec = 38,
  variant = "section",
  ariaLabel = "Informasi Berjalan",
}: MarqueeTextProps) {
  // Double the items inside each track to guarantee coverage on ultra-wide screens
  const fullItems = [...items, ...items];
  const isGreen = variant === "green-shimmer";

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden select-none py-2.5 sm:py-3.5",
        variant === "hero" &&
          "bg-white/80 backdrop-blur-md border-y border-[#0F4C45]/10 shadow-[0_2px_12px_rgba(15,76,69,0.03)]",
        variant === "section" &&
          "bg-[#0F4C45]/[0.035] border-y border-[#0F4C45]/10",
        isGreen &&
          "bg-[#0F4C45] text-white border-y border-white/15 shadow-[0_4px_20px_rgba(15,76,69,0.18)]",
        className
      )}
      aria-label={ariaLabel}
      role="region"
    >
      {/* Auto shimmer sweep when variant is green-shimmer */}
      {isGreen && <div className="page-header-shimmer" aria-hidden="true" />}

      {/* Subtle edge fades (left & right) for smooth entrance and exit */}
      <div
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 z-10",
          isGreen
            ? "bg-gradient-to-r from-[#0F4C45] via-[#0F4C45]/85 to-transparent"
            : "bg-gradient-to-r from-[#F8FAF9] via-[#F8FAF9]/80 to-transparent"
        )}
        aria-hidden="true"
      />
      <div
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 z-10",
          isGreen
            ? "bg-gradient-to-l from-[#0F4C45] via-[#0F4C45]/85 to-transparent"
            : "bg-gradient-to-l from-[#F8FAF9] via-[#F8FAF9]/80 to-transparent"
        )}
        aria-hidden="true"
      />

      <div
        className="marquee-track flex w-max relative z-[5]"
        style={{ animationDuration: `${speedSec}s` }}
      >
        {/* Track 1 */}
        <div className="flex shrink-0 items-center gap-6 sm:gap-8 pr-6 sm:pr-8">
          {fullItems.map((item, idx) => (
            <span
              key={`t1-${idx}`}
              className={cn(
                "inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-wide transition-colors",
                isGreen
                  ? "text-emerald-100 hover:text-white"
                  : "text-[#0F4C45] hover:text-[#092E2A]"
              )}
            >
              <span
                className={cn(
                  "inline-block h-1.5 w-1.5 rotate-45 shrink-0",
                  isGreen ? "bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.6)]" : "bg-[#D97706] opacity-80"
                )}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">{item}</span>
            </span>
          ))}
        </div>

        {/* Track 2 (Clone for 100% seamless infinite loop) */}
        <div
          className="flex shrink-0 items-center gap-6 sm:gap-8 pr-6 sm:pr-8"
          aria-hidden="true"
        >
          {fullItems.map((item, idx) => (
            <span
              key={`t2-${idx}`}
              className={cn(
                "inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-wide transition-colors",
                isGreen
                  ? "text-emerald-100 hover:text-white"
                  : "text-[#0F4C45] hover:text-[#092E2A]"
              )}
            >
              <span
                className={cn(
                  "inline-block h-1.5 w-1.5 rotate-45 shrink-0",
                  isGreen ? "bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.6)]" : "bg-[#D97706] opacity-80"
                )}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">{item}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
