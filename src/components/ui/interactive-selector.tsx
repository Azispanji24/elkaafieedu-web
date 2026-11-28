"use client";

import React, { useEffect, useState } from "react";

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

export interface InteractiveSelectorOption {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  badge?: string;
}

interface InteractiveSelectorProps {
  options: InteractiveSelectorOption[];
  activeIndex: number;
  onSelect: (index: number, option: InteractiveSelectorOption) => void;
  className?: string;
}

export function InteractiveSelector({
  options,
  activeIndex,
  onSelect,
  className,
}: InteractiveSelectorProps) {
  const [animatedOptions, setAnimatedOptions] = useState<number[]>([]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    options.forEach((_, i) => {
      const timer = setTimeout(() => {
        setAnimatedOptions((prev) => (prev.includes(i) ? prev : [...prev, i]));
      }, 120 * i);
      timers.push(timer);
    });

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [options.length]);

  return (
    <div className={cn("w-full", className)}>
      <div
        role="listbox"
        aria-label="Pilih jalur studi"
        className="flex h-[340px] w-full flex-col items-stretch gap-2 overflow-hidden sm:h-[360px] sm:flex-row sm:gap-1.5"
      >
        {options.map((option, index) => {
          const isActive = activeIndex === index;
          const isVisible = animatedOptions.includes(index);

          return (
            <button
              key={option.id}
              type="button"
              role="option"
              aria-selected={isActive}
              onClick={() => onSelect(index, option)}
              className={cn(
                "group relative flex cursor-pointer flex-col justify-end overflow-hidden rounded-[16px] border-2 text-left transition-all duration-700 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]",
                isActive
                  ? "border-[#F59E0B] shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
                  : "border-white/15 shadow-[0_10px_25px_rgba(0,0,0,0.3)] hover:border-white/40"
              )}
              style={{
                backgroundImage: `url('${option.image}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateX(0)" : "translateX(-24px)",
                flex: isActive ? "6 1 0%" : "1.1 1 0%",
                minHeight: isActive ? "160px" : "48px",
                minWidth: "56px",
                backgroundColor: "#0C3C36",
                zIndex: isActive ? 10 : 1,
                willChange: "flex-grow, box-shadow",
              }}
            >
              {/* Subtle dark gradient at bottom so text is always readable */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                style={{
                  background: isActive
                    ? "linear-gradient(to top, rgba(9,46,42,0.92) 0%, rgba(9,46,42,0.38) 45%, rgba(9,46,42,0.08) 100%)"
                    : "linear-gradient(to top, rgba(9,46,42,0.88) 0%, rgba(9,46,42,0.55) 100%)",
                }}
              />

              {/* Top-left badge when expanded */}
              {option.badge && (
                <div
                  className={cn(
                    "pointer-events-none absolute top-3 left-3 z-10 transition-all duration-500",
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-2 opacity-0"
                  )}
                >
                  <span className="inline-flex items-center rounded-full bg-[#F59E0B] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#092E2A] uppercase shadow-sm">
                    {option.badge}
                  </span>
                </div>
              )}

              {/* Label with icon and info */}
              <div className="relative z-10 flex w-full items-center gap-3 px-3 py-3 sm:px-3.5 sm:py-4">
                <div
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-full border-2 backdrop-blur-md transition-all duration-300 sm:size-11",
                    isActive
                      ? "border-[#F59E0B] bg-[#092E2A]/90 shadow-[0_0_20px_rgba(245,158,11,0.35)]"
                      : "border-white/25 bg-[#092E2A]/80 group-hover:border-white/50"
                  )}
                >
                  {option.icon}
                </div>

                <div
                  className={cn(
                    "min-w-0 overflow-hidden transition-all duration-500",
                    isActive
                      ? "max-w-[360px] translate-x-0 opacity-100"
                      : "max-w-0 translate-x-4 opacity-0 sm:max-w-0"
                  )}
                >
                  <div className="truncate text-[15px] font-bold text-white sm:text-[17px]">
                    {option.title}
                  </div>
                  <div className="line-clamp-1 text-[12px] text-[#B7CFCB] sm:text-[13px]">
                    {option.description}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default InteractiveSelector;
