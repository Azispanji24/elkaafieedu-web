"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, TrendingUp, Handshake, ChevronRight } from "lucide-react";

interface KeunggulanCardsProps {
  onOpenRegister?: (programId?: string) => void;
}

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

      <div className="daytake-wrap relative z-10">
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

        {/* 3 Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* ============================================================== */}
          {/* CARD 1: PURE WHITE (Akademik & Kurikulum) */}
          {/* ============================================================== */}
          <div className="group relative flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5">
            {/* Main Body */}
            <div className="relative bg-white rounded-t-[28px] rounded-tr-[28px] rounded-br-[28px] rounded-bl-[20px] p-7 sm:p-8 flex-1 flex flex-col justify-between shadow-[0_20px_48px_-12px_rgba(0,0,0,0.35)]">
              <div>
                <div className="w-12 h-12 flex items-center justify-center text-[#092E2A] mb-6">
                  <BookOpen className="size-8 stroke-[1.75]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#092E2A] leading-snug tracking-tight">
                  Kurikulum Markaz Tathwir.
                </h3>
                <p className="mt-3 text-sm text-[#4B635E] leading-relaxed">
                  100% mengadopsi kitab standar resmi Mesir agar santri siap
                  menghadapi ujian Tahdid Mustawa dengan pemahaman kaidah Nahwu-Sharaf mendalam.
                </p>
              </div>
            </div>

            {/* Stepped Bottom-Left Cutout Notch (Transparent to Reveal Dot Animation) */}
            <div className="flex items-end -mt-[1px]">
              {/* Notch Area containing Pill Button */}
              <div className="relative pr-3 pt-3">
                {/* Concave fillet SVG connecting to right extension */}
                <svg
                  className="absolute -top-4 right-0 w-4 h-4 text-white fill-current pointer-events-none"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path d="M 0 0 C 8.836 0 16 7.164 16 16 H 0 Z" />
                </svg>

                <Link
                  href="/program/persiapan-bahasa-arab"
                  className="inline-flex items-center gap-1.5 h-11 px-5 rounded-full bg-white border border-[#0F4C45]/15 text-[#092E2A] text-xs font-bold tracking-wide shadow-md hover:bg-[#F2F6F4] transition-colors"
                >
                  Explore More <ChevronRight className="size-3.5 stroke-[2.5]" />
                </Link>
              </div>

              {/* Right Extension matching Card Color */}
              <div className="flex-1 bg-white h-11 rounded-bl-[16px] rounded-br-[28px] shadow-[0_20px_48px_-12px_rgba(0,0,0,0.35)]" />
            </div>
          </div>

          {/* ============================================================== */}
          {/* CARD 2: VIBRANT SPRING GREEN (Persiapan & Hadatsah Muadalah) */}
          {/* ============================================================== */}
          <div className="group relative flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5">
            {/* Main Body */}
            <div className="relative bg-[#9FE88E] rounded-t-[28px] rounded-tr-[28px] rounded-br-[28px] rounded-bl-[20px] p-7 sm:p-8 flex-1 overflow-hidden flex flex-col justify-between shadow-[0_20px_48px_-12px_rgba(0,0,0,0.35)]">
              {/* Decorative Concentric Rings Graphic */}
              <div
                className="absolute -bottom-8 -right-8 w-44 h-44 rounded-full border-[1.5px] border-[#092E2A]/12 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-16 -right-16 w-60 h-60 rounded-full border-[1.5px] border-[#092E2A]/10 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-24 -right-24 w-76 h-76 rounded-full border-[1.5px] border-[#092E2A]/8 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="w-12 h-12 flex items-center justify-center text-[#092E2A] mb-6">
                  <TrendingUp className="size-8 stroke-[1.75]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#092E2A] leading-snug tracking-tight">
                  Persiapan Terstruktur Hadatsah Muadalah.
                </h3>
                <p className="mt-3 text-sm text-[#0F3E35] leading-relaxed font-medium">
                  Pembinaan intensif bersama pengajar alumni Timur Tengah dengan
                  simulasi berkala, tryout resmi, dan bank soal terstruktur.
                </p>
              </div>
            </div>

            {/* Stepped Bottom-Left Cutout Notch */}
            <div className="flex items-end -mt-[1px]">
              {/* Notch Area containing Pill Button */}
              <div className="relative pr-3 pt-3">
                {/* Concave fillet SVG connecting to right extension */}
                <svg
                  className="absolute -top-4 right-0 w-4 h-4 text-[#9FE88E] fill-current pointer-events-none"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path d="M 0 0 C 8.836 0 16 7.164 16 16 H 0 Z" />
                </svg>

                <Link
                  href="/program/kuliah-al-azhar"
                  className="inline-flex items-center gap-1.5 h-11 px-5 rounded-full bg-[#8EE07B] text-[#092E2A] text-xs font-bold tracking-wide shadow-md hover:brightness-95 transition-all"
                >
                  Explore More <ChevronRight className="size-3.5 stroke-[2.5]" />
                </Link>
              </div>

              {/* Right Extension matching Card Color */}
              <div className="flex-1 bg-[#9FE88E] h-11 rounded-bl-[16px] rounded-br-[28px] shadow-[0_20px_48px_-12px_rgba(0,0,0,0.35)]" />
            </div>
          </div>

          {/* ============================================================== */}
          {/* CARD 3: DEEP EMERALD FOREST (Pendampingan Kairo & Amman) */}
          {/* ============================================================== */}
          <div className="group relative flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5">
            {/* Main Body */}
            <div className="relative bg-gradient-to-b from-[#0F3F39] to-[#072521] border border-emerald-400/30 rounded-t-[28px] rounded-tr-[28px] rounded-br-[28px] rounded-bl-[20px] p-7 sm:p-8 flex-1 overflow-hidden flex flex-col justify-between shadow-[0_20px_48px_-12px_rgba(0,0,0,0.45)]">
              {/* Decorative Concentric Rings Graphic */}
              <div
                className="absolute -bottom-8 -right-8 w-44 h-44 rounded-full border-[1.5px] border-emerald-400/15 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-16 -right-16 w-60 h-60 rounded-full border-[1.5px] border-emerald-400/12 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-24 -right-24 w-76 h-76 rounded-full border-[1.5px] border-emerald-400/8 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="w-12 h-12 flex items-center justify-center text-emerald-300 mb-6">
                  <Handshake className="size-8 stroke-[1.75]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug tracking-tight">
                  Pendampingan Kairo &amp; Amman.
                </h3>
                <p className="mt-3 text-sm text-[#C0DBD5] leading-relaxed">
                  Pengurusan berkas OIAA, legalisasi, visa, tiket pesawat, hingga
                  penjemputan bandara dan asistensi asrama di negara tujuan.
                </p>
              </div>
            </div>

            {/* Stepped Bottom-Left Cutout Notch */}
            <div className="flex items-end -mt-[1px]">
              {/* Notch Area containing Pill Button */}
              <div className="relative pr-3 pt-3">
                {/* Concave fillet SVG connecting to right extension */}
                <svg
                  className="absolute -top-4 right-0 w-4 h-4 text-[#0F3F39] fill-current pointer-events-none"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path d="M 0 0 C 8.836 0 16 7.164 16 16 H 0 Z" />
                </svg>

                {onOpenRegister ? (
                  <button
                    type="button"
                    onClick={() => onOpenRegister()}
                    className="inline-flex items-center gap-1.5 h-11 px-5 rounded-full bg-[#06211E] border border-emerald-400/30 text-white text-xs font-bold tracking-wide shadow-md hover:bg-[#0C3B34] transition-colors"
                  >
                    Explore More <ChevronRight className="size-3.5 stroke-[2.5]" />
                  </button>
                ) : (
                  <Link
                    href="/kontak"
                    className="inline-flex items-center gap-1.5 h-11 px-5 rounded-full bg-[#06211E] border border-emerald-400/30 text-white text-xs font-bold tracking-wide shadow-md hover:bg-[#0C3B34] transition-colors"
                  >
                    Explore More <ChevronRight className="size-3.5 stroke-[2.5]" />
                  </Link>
                )}
              </div>

              {/* Right Extension matching Card Color */}
              <div className="flex-1 bg-gradient-to-b from-[#0F3F39] to-[#072521] border-b border-r border-emerald-400/30 h-11 rounded-bl-[16px] rounded-br-[28px] shadow-[0_20px_48px_-12px_rgba(0,0,0,0.45)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
