"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, TrendingUp, Handshake, ChevronRight } from "lucide-react";

interface KeunggulanCardsProps {
  onOpenRegister?: (programId?: string) => void;
}

export default function KeunggulanCards({ onOpenRegister }: KeunggulanCardsProps) {
  // Section background color matches the canvas behind the cards
  const SECTION_BG = "#F7F9F7";

  return (
    <section
      id="tentang"
      className="py-16 sm:py-20 lg:py-24 bg-[#F7F9F7]"
      aria-label="Keunggulan El-Kaafie Center"
    >
      <div className="daytake-wrap">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10 sm:mb-14">
          <span className="inline-block rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F4C45]">
            Mengapa El-Kaafie Center
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#092E2A]">
            Tiga Fondasi Utama{" "}
            <span className="font-serif italic font-normal text-[#0F4C45]">
              Keberhasilan Santri
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B635E]">
            Pendampingan terpadu dari persiapan materi akademik di Indonesia
            hingga kedatangan resmi di asrama Timur Tengah.
          </p>
        </div>

        {/* 3 Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* ============================================================== */}
          {/* CARD 1: PURE WHITE (Akademik & Kurikulum) */}
          {/* ============================================================== */}
          <div className="group relative flex flex-col justify-between bg-white rounded-[28px] p-7 sm:p-8 min-h-[380px] sm:min-h-[410px] border border-[#0F4C45]/10 shadow-[0_8px_24px_-8px_rgba(9,46,42,0.06)] transition-transform duration-300 hover:-translate-y-1 overflow-hidden">
            {/* Card Content */}
            <div className="relative z-10">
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

            {/* Stepped Bottom-Left Cutout Notch */}
            <div
              className="absolute bottom-0 left-0 w-[156px] h-[58px] rounded-tr-[22px] rounded-bl-[28px] pointer-events-auto"
              style={{ backgroundColor: SECTION_BG }}
            >
              {/* Concave fillet (top transition) */}
              <svg
                className="absolute -top-4 left-0 w-4 h-4 pointer-events-none"
                style={{ fill: SECTION_BG }}
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M 0 0 C 0 8.836 7.164 16 16 16 H 0 Z" />
              </svg>

              {/* Concave fillet (right transition) */}
              <svg
                className="absolute bottom-0 -right-4 w-4 h-4 pointer-events-none"
                style={{ fill: SECTION_BG }}
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M 0 0 C 8.836 0 16 7.164 16 16 H 0 Z" />
              </svg>

              {/* Pill Button placed inside Notch */}
              <div className="absolute inset-0 flex items-center justify-center p-2">
                <Link
                  href="/program/persiapan-bahasa-arab"
                  className="w-full h-full rounded-full bg-white border border-[#0F4C45]/15 text-[#092E2A] text-xs font-bold tracking-wide shadow-sm flex items-center justify-center gap-1.5 hover:bg-[#F2F6F4] transition-colors"
                >
                  Explore More <ChevronRight className="size-3.5 stroke-[2.5]" />
                </Link>
              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* CARD 2: VIBRANT SPRING GREEN (Persiapan & Hadatsah Muadalah) */}
          {/* ============================================================== */}
          <div className="group relative flex flex-col justify-between bg-[#9FE88E] rounded-[28px] p-7 sm:p-8 min-h-[380px] sm:min-h-[410px] shadow-[0_12px_32px_-10px_rgba(159,232,142,0.45)] transition-transform duration-300 hover:-translate-y-1 overflow-hidden">
            {/* Decorative Concentric Rings Graphic (matching reference) */}
            <div
              className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full border-[1.5px] border-[#092E2A]/12 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-20 -right-20 w-68 h-68 rounded-full border-[1.5px] border-[#092E2A]/10 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-30 -right-30 w-88 h-88 rounded-full border-[1.5px] border-[#092E2A]/8 pointer-events-none"
              aria-hidden="true"
            />

            {/* Card Content */}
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

            {/* Stepped Bottom-Left Cutout Notch */}
            <div
              className="absolute bottom-0 left-0 w-[156px] h-[58px] rounded-tr-[22px] rounded-bl-[28px] pointer-events-auto"
              style={{ backgroundColor: SECTION_BG }}
            >
              {/* Concave fillet (top transition) */}
              <svg
                className="absolute -top-4 left-0 w-4 h-4 pointer-events-none"
                style={{ fill: SECTION_BG }}
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M 0 0 C 0 8.836 7.164 16 16 16 H 0 Z" />
              </svg>

              {/* Concave fillet (right transition) */}
              <svg
                className="absolute bottom-0 -right-4 w-4 h-4 pointer-events-none"
                style={{ fill: SECTION_BG }}
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M 0 0 C 8.836 0 16 7.164 16 16 H 0 Z" />
              </svg>

              {/* Pill Button placed inside Notch */}
              <div className="absolute inset-0 flex items-center justify-center p-2">
                <Link
                  href="/program/kuliah-al-azhar"
                  className="w-full h-full rounded-full bg-[#8AE076] text-[#092E2A] text-xs font-bold tracking-wide shadow-sm flex items-center justify-center gap-1.5 hover:brightness-95 transition-all"
                >
                  Explore More <ChevronRight className="size-3.5 stroke-[2.5]" />
                </Link>
              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* CARD 3: DEEP SIGNATURE FOREST GREEN (Pendampingan Kairo & Amman) */}
          {/* ============================================================== */}
          <div className="group relative flex flex-col justify-between bg-[#092E2A] rounded-[28px] p-7 sm:p-8 min-h-[380px] sm:min-h-[410px] shadow-[0_12px_32px_-10px_rgba(9,46,42,0.4)] transition-transform duration-300 hover:-translate-y-1 overflow-hidden">
            {/* Decorative Concentric Rings Graphic (matching reference) */}
            <div
              className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full border-[1.5px] border-emerald-400/10 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-20 -right-20 w-68 h-68 rounded-full border-[1.5px] border-emerald-400/8 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-30 -right-30 w-88 h-88 rounded-full border-[1.5px] border-emerald-400/5 pointer-events-none"
              aria-hidden="true"
            />

            {/* Card Content */}
            <div className="relative z-10">
              <div className="w-12 h-12 flex items-center justify-center text-emerald-400 mb-6">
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

            {/* Stepped Bottom-Left Cutout Notch */}
            <div
              className="absolute bottom-0 left-0 w-[156px] h-[58px] rounded-tr-[22px] rounded-bl-[28px] pointer-events-auto"
              style={{ backgroundColor: SECTION_BG }}
            >
              {/* Concave fillet (top transition) */}
              <svg
                className="absolute -top-4 left-0 w-4 h-4 pointer-events-none"
                style={{ fill: SECTION_BG }}
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M 0 0 C 0 8.836 7.164 16 16 16 H 0 Z" />
              </svg>

              {/* Concave fillet (right transition) */}
              <svg
                className="absolute bottom-0 -right-4 w-4 h-4 pointer-events-none"
                style={{ fill: SECTION_BG }}
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M 0 0 C 8.836 0 16 7.164 16 16 H 0 Z" />
              </svg>

              {/* Pill Button placed inside Notch */}
              <div className="absolute inset-0 flex items-center justify-center p-2">
                {onOpenRegister ? (
                  <button
                    type="button"
                    onClick={() => onOpenRegister()}
                    className="w-full h-full rounded-full bg-[#06211E] border border-emerald-500/20 text-white text-xs font-bold tracking-wide shadow-sm flex items-center justify-center gap-1.5 hover:bg-[#0C3B34] transition-colors"
                  >
                    Explore More <ChevronRight className="size-3.5 stroke-[2.5]" />
                  </button>
                ) : (
                  <Link
                    href="/kontak"
                    className="w-full h-full rounded-full bg-[#06211E] border border-emerald-500/20 text-white text-xs font-bold tracking-wide shadow-sm flex items-center justify-center gap-1.5 hover:bg-[#0C3B34] transition-colors"
                  >
                    Explore More <ChevronRight className="size-3.5 stroke-[2.5]" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
