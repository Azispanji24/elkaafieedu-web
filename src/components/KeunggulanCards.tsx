"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Headphones,
  MessageCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";

interface KeunggulanCardsProps {
  onOpenRegister?: (programId?: string) => void;
}

const FOUNDATIONS = [
  {
    num: "01",
    tag: "KURIKULUM MESIR",
    title: "Kurikulum Markaz Tathwir",
    description:
      "100% mengadopsi kitab standar resmi Mesir agar santri siap menghadapi ujian Tahdid Mustawa dengan pemahaman kaidah Nahwu-Sharaf mendalam.",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-3.jpeg",
    pills: [
      { label: "Kitab Standar Mesir", dotColor: "bg-amber-400" },
      { label: "Nahwu & Sharaf", dotColor: "bg-emerald-400" },
      { label: "Tahdid Mustawa", dotColor: "bg-cyan-400" },
    ],
    ctaText: "Pelajari Kurikulum",
    ctaHref: "/program/persiapan-bahasa-arab",
    icon: BookOpen,
  },
  {
    num: "02",
    tag: "SELEKSI RESMI",
    title: "Persiapan Hadatsah Muadalah",
    description:
      "Pembinaan intensif bersama pengajar alumni Timur Tengah dengan simulasi berkala, tryout resmi, dan bank soal terstruktur.",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-10.jpeg",
    pills: [
      { label: "Simulasi Berkala", dotColor: "bg-amber-400" },
      { label: "Tryout Resmi", dotColor: "bg-emerald-400" },
      { label: "Bank Soal Terstruktur", dotColor: "bg-cyan-400" },
    ],
    ctaText: "Simulasi Ujian",
    ctaHref: "/program/kuliah-al-azhar",
    icon: TrendingUp,
  },
  {
    num: "03",
    tag: "KAIRO & AMMAN",
    title: "Pendampingan Kairo & Amman",
    description:
      "Pengurusan berkas OIAA, legalisasi, visa, tiket pesawat, hingga penjemputan bandara dan asistensi asrama di negara tujuan.",
    image: "/images/gallery/IMG-20251020-WA0031-scaled.jpg",
    pills: [
      { label: "Berkas OIAA & Visa", dotColor: "bg-amber-400" },
      { label: "Jemput Bandara", dotColor: "bg-emerald-400" },
      { label: "Asrama Mesir & Yordania", dotColor: "bg-cyan-400" },
    ],
    ctaText: "Info Asrama & Visa",
    ctaHref: "/kontak",
    icon: Headphones,
  },
];

export default function KeunggulanCards({ onOpenRegister }: KeunggulanCardsProps) {
  const [mousePos, setMousePos] = useState({ x: 500, y: 300 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="tentang"
      className="relative py-20 sm:py-24 lg:py-28 overflow-hidden bg-gradient-to-br from-[#051C1A] via-[#092E2A] to-[#0A3832]"
      aria-label="Keunggulan El-Kaafie Center"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. Base Static Dot Matrix Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(52, 211, 153, 0.7) 1.2px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      {/* 2. Interactive Cursor Spotlight (Illuminating the Dot Grid around Cursor) */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0.45,
          background: `radial-gradient(550px circle at ${mousePos.x}px ${mousePos.y}px, rgba(52, 211, 153, 0.22) 0%, rgba(16, 185, 129, 0.08) 45%, transparent 75%)`,
        }}
        aria-hidden="true"
      />

      {/* 3. High-Intensity Bright Dots Layer Masked to Cursor Radius */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-200"
        style={{
          opacity: isHovered ? 0.85 : 0,
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #34D399 1.6px, transparent 0)",
          backgroundSize: "28px 28px",
          maskImage: `radial-gradient(320px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(320px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
        }}
        aria-hidden="true"
      />

      {/* 4. Ambient Radial Glow from Top Center */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none rounded-full blur-3xl opacity-25 bg-emerald-400"
        aria-hidden="true"
      />

      <div className="daytake-wrap relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="inline-block rounded-full bg-emerald-400/15 border border-emerald-400/25 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300 shadow-sm">
            Mengapa El-Kaafie Center
          </span>
          <h2 className="mt-3.5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Tiga Fondasi Utama{" "}
            <span className="font-serif italic font-normal text-emerald-300">
              Keberhasilan Santri
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#C0DDD6] leading-relaxed">
            Pendampingan terpadu dari persiapan materi akademik di Indonesia
            hingga kedatangan resmi di asrama Timur Tengah.
          </p>
        </div>

        {/* 3 Photo Gradient Cards with Shimmer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {FOUNDATIONS.map((card) => {
            const IconComponent = card.icon;

            return (
              <div
                key={card.num}
                className="group relative rounded-[28px] overflow-hidden border border-white/18 shadow-[0_20px_50px_rgba(0,0,0,0.45)] hover:shadow-[0_25px_65px_rgba(0,0,0,0.65)] hover:border-white/35 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* 1. Authentic Photography Background */}
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* 2. Cinematic Dark Gradient Overlay (matching user reference) */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/75 to-[#041715]/95 pointer-events-none" />

                {/* 3. Top Specular Border Highlight Line */}
                <div
                  className="absolute top-0 left-6 right-6 h-[1.5px] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* 4. Animated Shimmer Sheen Sweep on Hover */}
                <div
                  className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Card Content (Relative Z-10) */}
                <div className="relative z-10 p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  {/* Top Header Row */}
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-3xl sm:text-4xl font-light text-white/90 tracking-tight">
                        {card.num}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-white/90 tracking-wide uppercase">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        {card.tag}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-2xl sm:text-[1.65rem] font-normal text-white tracking-tight mt-5 mb-3 leading-snug">
                      {card.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
                      {card.description}
                    </p>
                  </div>

                  {/* Middle: Feature Pills Row */}
                  <div className="mt-6 pt-2">
                    <div className="flex flex-wrap gap-2">
                      {card.pills.map((pill, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-xs text-white/90 font-medium"
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${pill.dotColor}`}
                          />
                          {pill.label}
                        </span>
                      ))}
                    </div>

                    {/* Bottom Divider & Glowing Golden Amber CTA Button */}
                    <div className="border-t border-white/15 mt-6 pt-5 flex items-center justify-end">
                      <Link
                        href={card.ctaHref}
                        className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#D97706] text-neutral-950 font-bold text-xs sm:text-sm shadow-[0_4px_20px_rgba(245,158,11,0.35)] hover:shadow-[0_6px_28px_rgba(245,158,11,0.55)] transition-all hover:scale-105 active:scale-95"
                      >
                        <IconComponent className="w-4 h-4 text-neutral-950 stroke-[2.2]" />
                        <span>{card.ctaText}</span>
                        <ArrowRight className="w-4 h-4 text-neutral-950 stroke-[2.2]" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
