"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { cn } from "@/lib/utils";

export interface GallerySlide {
  src: string;
  title: string;
  badge: string;
  alt: string;
}

interface CircularImageCarouselProps {
  slides: GallerySlide[];
  autoplay?: boolean;
  className?: string;
  autoplayIntervalMs?: number;
}

function calculateGap(width: number) {
  const minWidth = 320;
  const maxWidth = 640;
  const minGap = 28;
  const maxGap = 56;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth) return maxGap;
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export function CircularImageCarousel({
  slides,
  autoplay = true,
  className,
  autoplayIntervalMs = 4500,
}: CircularImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPrev, setHoverPrev] = useState(false);
  const [hoverNext, setHoverNext] = useState(false);
  const [containerWidth, setContainerWidth] = useState(500);

  const containerRef = useRef<HTMLDivElement>(null);
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const slidesLength = useMemo(() => slides.length, [slides]);
  const activeSlide = useMemo(
    () => slides[activeIndex] || slides[0],
    [activeIndex, slides]
  );

  // Resize listener for 3D gap
  useEffect(() => {
    function handleResize() {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Autoplay
  useEffect(() => {
    if (autoplay && slidesLength > 1) {
      autoplayTimerRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % slidesLength);
      }, autoplayIntervalMs);
    }
    return () => {
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
    };
  }, [autoplay, slidesLength, autoplayIntervalMs]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slidesLength);
    if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
  }, [slidesLength]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slidesLength) % slidesLength);
    if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
  }, [slidesLength]);

  // Compute 3D transforms for carousel
  function getImageStyle(index: number): React.CSSProperties {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.45;
    const isActive = index === activeIndex;
    const isLeft = (activeIndex - 1 + slidesLength) % slidesLength === index;
    const isRight = (activeIndex + 1) % slidesLength === index;

    if (isActive) {
      return {
        zIndex: 30,
        opacity: 1,
        pointerEvents: "auto",
        transform: "translateX(0px) translateY(0px) scale(1) rotateY(0deg)",
        transition: "all 0.75s cubic-bezier(.4,1.8,.3,1)",
      };
    }
    if (isLeft) {
      return {
        zIndex: 20,
        opacity: 0.85,
        pointerEvents: "auto",
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.88) rotateY(16deg)`,
        transition: "all 0.75s cubic-bezier(.4,1.8,.3,1)",
      };
    }
    if (isRight) {
      return {
        zIndex: 20,
        opacity: 0.85,
        pointerEvents: "auto",
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.88) rotateY(-16deg)`,
        transition: "all 0.75s cubic-bezier(.4,1.8,.3,1)",
      };
    }
    return {
      zIndex: 10,
      opacity: 0,
      pointerEvents: "none",
      transform: "translateX(0px) scale(0.7)",
      transition: "all 0.75s cubic-bezier(.4,1.8,.3,1)",
    };
  }

  return (
    <div className={cn("relative w-full flex flex-col items-center", className)}>
      {/* 3D Perspective Container */}
      <div
        ref={containerRef}
        className="relative w-full h-[280px] sm:h-[340px] md:h-[380px] perspective-[1000px] flex items-center justify-center select-none overflow-x-clip"
      >
        {slides.map((slide, idx) => (
          <div
            key={`${slide.src}-${idx}`}
            style={getImageStyle(idx)}
            onClick={() => {
              if (idx !== activeIndex) {
                setActiveIndex(idx);
                if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
              }
            }}
            className="absolute inset-x-4 sm:inset-x-8 inset-y-0 rounded-3xl overflow-hidden shadow-2xl border-2 border-white/60 bg-[#092E2A] cursor-pointer will-change-transform"
          >
            <Image
              src={slide.src}
              alt={slide.alt || slide.title}
              fill
              sizes="(max-width: 768px) 90vw, 45vw"
              className="object-cover object-center"
              priority={idx === 0}
            />

            {/* Subtle dark gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#092E2A]/90 via-[#092E2A]/20 to-transparent pointer-events-none" />

            {/* Caption badge & title on bottom */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 text-white pointer-events-none">
              <span className="inline-block rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-[10px] sm:text-xs font-bold text-amber-300 border border-white/15">
                {slide.badge}
              </span>
              <p className="mt-1.5 text-xs sm:text-sm md:text-base font-extrabold text-white line-clamp-1">
                {slide.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Controls: Prev/Next Arrow Buttons & Indicators */}
      <div className="mt-6 flex items-center justify-between w-full max-w-sm px-4">
        {/* Indicators */}
        <div className="flex items-center gap-1.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
              }}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                idx === activeIndex
                  ? "w-7 bg-[#0F4C45]"
                  : "w-2 bg-[#0F4C45]/25 hover:bg-[#0F4C45]/50"
              )}
              aria-label={`Pindah ke slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Arrow Buttons Styled in Brand Green & Amber */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            onMouseEnter={() => setHoverPrev(true)}
            onMouseLeave={() => setHoverPrev(false)}
            aria-label="Foto sebelumnya"
            className={cn(
              "w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 shadow-md",
              hoverPrev
                ? "bg-[#D97706] text-white scale-105"
                : "bg-[#0F4C45] text-white hover:bg-[#092E2A]"
            )}
          >
            <FaArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            onMouseEnter={() => setHoverNext(true)}
            onMouseLeave={() => setHoverNext(false)}
            aria-label="Foto selanjutnya"
            className={cn(
              "w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 shadow-md",
              hoverNext
                ? "bg-[#D97706] text-white scale-105"
                : "bg-[#0F4C45] text-white hover:bg-[#092E2A]"
            )}
          >
            <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CircularImageCarousel;
