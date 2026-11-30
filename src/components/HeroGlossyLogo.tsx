"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { GlassFilter } from "@/components/ui/liquid-glass";

interface HeroGlossyLogoProps {
  className?: string;
}

export default function HeroGlossyLogo({ className = "" }: HeroGlossyLogoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const restingRotX = 6;
  const restingRotY = -10;
  const restingRotZ = -1.5;

  const currentRotX = useRef(restingRotX);
  const currentRotY = useRef(restingRotY);
  const targetRotX = useRef(restingRotX);
  const targetRotY = useRef(restingRotY);
  const isHovered = useRef(false);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const card = cardRef.current;
    if (!container || !card) return;

    const cardEl = card;
    const containerEl = container;

    function updateCardTransform() {
      const ease = isHovered.current ? 0.12 : 0.08;
      currentRotX.current += (targetRotX.current - currentRotX.current) * ease;
      currentRotY.current += (targetRotY.current - currentRotY.current) * ease;

      const scale = isHovered.current ? 1.03 : 1.0;
      cardEl.style.transform = `perspective(1000px) rotateX(${currentRotX.current.toFixed(
        2
      )}deg) rotateY(${currentRotY.current.toFixed(
        2
      )}deg) rotateZ(${restingRotZ}deg) scale3d(${scale}, ${scale}, ${scale})`;

      if (
        Math.abs(targetRotX.current - currentRotX.current) > 0.03 ||
        Math.abs(targetRotY.current - currentRotY.current) > 0.03 ||
        isHovered.current
      ) {
        rafId.current = requestAnimationFrame(updateCardTransform);
      } else {
        cardEl.style.transform = `perspective(1000px) rotateX(${restingRotX}deg) rotateY(${restingRotY}deg) rotateZ(${restingRotZ}deg) scale3d(1, 1, 1)`;
        rafId.current = null;
      }
    }

    function handlePointerMove(e: PointerEvent) {
      const rect = containerEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const normX = Math.max(-1, Math.min(1, (x / rect.width) * 2 - 1));
      const normY = Math.max(-1, Math.min(1, (y / rect.height) * 2 - 1));

      targetRotY.current = restingRotY + normX * 14;
      targetRotX.current = restingRotX - normY * 12;

      const pctX = Math.round(Math.max(0, Math.min(100, (x / rect.width) * 100)));
      const pctY = Math.round(Math.max(0, Math.min(100, (y / rect.height) * 100)));
      cardEl.style.setProperty("--mouse-x", `${pctX}%`);
      cardEl.style.setProperty("--mouse-y", `${pctY}%`);
      cardEl.style.setProperty("--glare-opacity", "0.92");

      isHovered.current = true;
      if (!rafId.current) {
        rafId.current = requestAnimationFrame(updateCardTransform);
      }
    }

    function handlePointerLeave() {
      isHovered.current = false;
      targetRotX.current = restingRotX;
      targetRotY.current = restingRotY;
      cardEl.style.setProperty("--glare-opacity", "0.55");
      cardEl.style.setProperty("--mouse-x", "50%");
      cardEl.style.setProperty("--mouse-y", "50%");
      if (!rafId.current) {
        rafId.current = requestAnimationFrame(updateCardTransform);
      }
    }

    function handlePointerEnter() {
      isHovered.current = true;
      cardEl.style.setProperty("--glare-opacity", "0.92");
    }

    containerEl.addEventListener("pointermove", handlePointerMove);
    containerEl.addEventListener("pointerenter", handlePointerEnter);
    containerEl.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      containerEl.removeEventListener("pointermove", handlePointerMove);
      containerEl.removeEventListener("pointerenter", handlePointerEnter);
      containerEl.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="hero-logo-container"
      className={`relative select-none cursor-pointer flex flex-col items-center justify-center ${className}`}
      style={{ perspective: 1200 }}
    >
      {/* Ambient Aura Glow Behind Glass Box */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 sm:-inset-6 bg-gradient-to-tr from-[#0F4C45]/20 via-emerald-400/15 to-amber-400/15 rounded-3xl blur-2xl opacity-75 pointer-events-none -z-10 animate-pulse"
        style={{ animationDuration: "5s" }}
      />

      {/* 3D Skewed Interactive Liquid Glass Box */}
      <div
        ref={cardRef}
        id="hero-interactive-logo"
        className="hero-glossy-logo relative w-full flex items-center justify-center preserve-3d rounded-2xl sm:rounded-[22px] overflow-hidden p-4 sm:p-5 md:p-5.5 transition-all duration-700"
        style={{
          transform: `perspective(1000px) rotateX(${restingRotX}deg) rotateY(${restingRotY}deg) rotateZ(${restingRotZ}deg)`,
          boxShadow: "0 6px 6px rgba(0, 0, 0, 0.15), 0 0 20px rgba(0, 0, 0, 0.08)",
          transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 2.2)",
        }}
      >
        {/* Glass Layer 0: Liquid Refraction & Optical Distortion */}
        <div
          className="absolute inset-0 z-0 overflow-hidden rounded-2xl sm:rounded-[22px]"
          style={{
            backdropFilter: "blur(3px)",
            WebkitBackdropFilter: "blur(3px)",
            filter: "url(#glass-distortion)",
            isolation: "isolate",
          }}
        />

        {/* Glass Layer 1: True Translucent Liquid White Tint (See-Through) */}
        <div
          className="absolute inset-0 z-10 rounded-2xl sm:rounded-[22px]"
          style={{
            background: "rgba(255, 255, 255, 0.25)",
          }}
        />

        {/* Glass Layer 2: Inset Specular Highlights & Beveled Glass Edges */}
        <div
          className="absolute inset-0 z-20 rounded-2xl sm:rounded-[22px] overflow-hidden pointer-events-none"
          style={{
            boxShadow:
              "inset 2px 2px 1px 0 rgba(255, 255, 255, 0.55), inset -1px -1px 1px 1px rgba(255, 255, 255, 0.45)",
            border: "1px solid rgba(255, 255, 255, 0.45)",
          }}
        />

        {/* Dynamic Specular Liquid Sheen Tracking Mouse */}
        <div
          className="pointer-events-none absolute inset-0 z-20 rounded-2xl sm:rounded-[22px] opacity-70 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 255, 255, 0.5) 0%, transparent 60%)",
          }}
        />

        {/* Inner Logo Asset Container */}
        <div className="relative z-30 w-full aspect-[701/362] flex items-center justify-center">
          <img
            src="/images/logo-elkaafie-hd.png"
            alt="Logo Resmi El-Kaafie Center"
            width={701}
            height={362}
            className="hero-logo-img-depth w-full h-full object-contain pointer-events-none select-none contrast-[1.05] brightness-[1.02]"
            draggable={false}
          />

          {/* Glossy Specular Glare & Shimmer Layer Masked to Logo Silhouette ("Kilat & Mengkilat") */}
          <div
            className="hero-logo-shine-mask pointer-events-none absolute inset-0"
            style={{
              maskImage: "url('/images/logo-elkaafie-hd.png')",
              WebkitMaskImage: "url('/images/logo-elkaafie-hd.png')",
              maskSize: "contain",
              WebkitMaskSize: "contain",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskPosition: "center",
              WebkitMaskPosition: "center",
            }}
          >
            {/* Dynamic Cursor Follow Glare ("Mengkilat" spotlight) */}
            <div className="hero-logo-glare-radial absolute inset-0" />
            {/* Sweeping Holographic Shimmer / Kilat Beam */}
            <div className="hero-logo-glare-shimmer absolute inset-0" />
          </div>
        </div>
      </div>

      {/* Soft Grounded Floor Shadow under the Glass Box */}
      <div
        aria-hidden="true"
        className="hero-logo-floor-shadow absolute -bottom-3 sm:-bottom-3.5 left-1/2 -translate-x-1/2 w-[84%] h-4 sm:h-5 rounded-full"
      />
    </div>
  );
}
