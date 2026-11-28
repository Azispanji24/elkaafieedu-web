"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, Zap, Headphones, ArrowRight } from "lucide-react";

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
      className="relative py-20 sm:py-24 lg:py-28 overflow-hidden bg-[#041a15] text-slate-100 antialiased"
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

      {/* 4. Ambient Radial Glows */}
      <div
        className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Strategic Vision */}
        <div className="max-w-3xl mb-14 lg:mb-16">
          <div className="text-sm sm:text-base font-bold tracking-wider uppercase text-emerald-400 mb-3">
            MENGAPA EL-KAAFIE CENTER
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Tiga Fondasi Utama <br />
            <span className="font-serif italic font-normal text-[#34d399] tracking-normal">
              Keberhasilan Santri
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
            Pendampingan terpadu dari persiapan materi akademik di Indonesia
            hingga kedatangan resmi di asrama Timur Tengah.
          </p>
        </div>

        {/* 3 Pillars Glass Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* CARD 01: Kurikulum Markaz Tathwir */}
          <article className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden group transition-all duration-300 hover:-translate-y-1.5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] hover:shadow-[0_24px_45px_-12px_rgba(0,0,0,0.7),0_0_25px_-4px_rgba(52,211,153,0.18)] bg-gradient-to-b from-[#082b22]/85 to-[#031713]/95 backdrop-blur-xl border border-emerald-400/18 hover:border-emerald-400/40">
            {/* Visual Ambience / Screen Grid Backdrop Representation */}
            <div className="absolute inset-0 opacity-15 pointer-events-none group-hover:opacity-25 transition duration-500 bg-[radial-gradient(circle_at_50%_30%,rgba(20,60,50,0.6)_0%,rgba(2,15,12,0.95)_85%)]">
              <div className="w-full h-1/2 border-b border-emerald-500/10 grid grid-cols-2">
                <div className="border-r border-emerald-500/10 flex items-center justify-center text-[10px] text-emerald-300/40">
                  F
                </div>
                <div className="flex items-center justify-center text-[10px] text-emerald-300/40">
                  M
                </div>
              </div>
            </div>

            <div className="relative z-10">
              {/* Card Header: Number & Badge */}
              <div className="flex items-center justify-between gap-2 mb-6">
                <span className="text-3xl font-extrabold tracking-tighter text-white/90 font-serif">
                  01
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-emerald-900/60 border border-emerald-500/25 text-emerald-300 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  KURIKULUM MESIR
                </span>
              </div>

              {/* Card Title & Excerpt */}
              <h3 className="text-2xl font-bold text-white tracking-tight mb-3 group-hover:text-emerald-200 transition">
                Kurikulum Markaz Tathwir
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                100% mengadopsi kitab standar resmi Mesir agar santri siap
                menghadapi ujian Tahdid Mustawa dengan pemahaman kaidah
                Nahwu–Sharaf mendalam.
              </p>

              {/* Specific Focus Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0b2922]/90 border border-emerald-500/20 text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Kitab Standar Mesir
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0b2922]/90 border border-emerald-500/20 text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Nahwu &amp; Sharaf
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0b2922]/90 border border-emerald-500/20 text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                  Tahdid Mustawa
                </span>
              </div>
            </div>

            {/* Action Button */}
            <div className="relative z-10 pt-2">
              <Link
                href="/program/persiapan-bahasa-arab"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-gradient-to-r from-[#f29913] to-[#e08905] hover:from-[#e08905] hover:to-[#c77a04] text-[#031713] font-bold text-xs sm:text-sm shadow-[0_10px_25px_-5px_rgba(242,153,19,0.35)] transition duration-200 transform active:scale-[0.98]"
              >
                <BookOpen className="w-4 h-4 stroke-[2.2]" />
                <span>Pelajari Kurikulum</span>
                <ArrowRight className="w-4 h-4 stroke-[2.2]" />
              </Link>
            </div>
          </article>

          {/* CARD 02: Persiapan Hadatsah Muadalah */}
          <article className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden group transition-all duration-300 hover:-translate-y-1.5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] hover:shadow-[0_24px_45px_-12px_rgba(0,0,0,0.7),0_0_25px_-4px_rgba(52,211,153,0.18)] bg-gradient-to-b from-[#082b22]/85 to-[#031713]/95 backdrop-blur-xl border border-emerald-400/18 hover:border-emerald-400/40">
            {/* Visual Ambience / Video Conference Simulation */}
            <div className="absolute inset-0 opacity-15 pointer-events-none group-hover:opacity-25 transition duration-500 bg-[radial-gradient(circle_at_50%_30%,rgba(20,60,50,0.6)_0%,rgba(2,15,12,0.95)_85%)]">
              <div className="w-full h-full p-4 flex flex-col justify-between text-slate-500 text-[10px]">
                <div className="flex justify-between">
                  <span>meet.google.com</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
              </div>
            </div>

            <div className="relative z-10">
              {/* Card Header: Number & Badge */}
              <div className="flex items-center justify-between gap-2 mb-6">
                <span className="text-3xl font-extrabold tracking-tighter text-white/90 font-serif">
                  02
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-emerald-900/60 border border-emerald-500/25 text-emerald-300 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" />
                  SELEKSI RESMI
                </span>
              </div>

              {/* Card Title & Excerpt */}
              <h3 className="text-2xl font-bold text-white tracking-tight mb-3 group-hover:text-emerald-200 transition">
                Persiapan Hadatsah Muadalah
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                Pembinaan intensif bersama pengajar alumni Timur Tengah dengan
                simulasi berkala, tryout resmi, dan bank soal terstruktur.
              </p>

              {/* Specific Focus Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0b2922]/90 border border-emerald-500/20 text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Simulasi Berkala
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0b2922]/90 border border-emerald-500/20 text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Tryout Resmi
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0b2922]/90 border border-emerald-500/20 text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  Bank Soal Terstruktur
                </span>
              </div>
            </div>

            {/* Action Button */}
            <div className="relative z-10 pt-2">
              <Link
                href="/program/kuliah-al-azhar"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-gradient-to-r from-[#f29913] to-[#e08905] hover:from-[#e08905] hover:to-[#c77a04] text-[#031713] font-bold text-xs sm:text-sm shadow-[0_10px_25px_-5px_rgba(242,153,19,0.35)] transition duration-200 transform active:scale-[0.98]"
              >
                <Zap className="w-4 h-4 stroke-[2.2]" />
                <span>Simulasi Ujian</span>
                <ArrowRight className="w-4 h-4 stroke-[2.2]" />
              </Link>
            </div>
          </article>

          {/* CARD 03: Pendampingan Kairo & Amman */}
          <article className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden group transition-all duration-300 hover:-translate-y-1.5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] hover:shadow-[0_24px_45px_-12px_rgba(0,0,0,0.7),0_0_25px_-4px_rgba(52,211,153,0.18)] bg-gradient-to-b from-[#082b22]/85 to-[#031713]/95 backdrop-blur-xl border border-emerald-400/18 hover:border-emerald-400/40">
            {/* Visual Ambience / Campus & Departure Atmosphere */}
            <div className="absolute inset-0 opacity-15 pointer-events-none group-hover:opacity-25 transition duration-500 bg-[radial-gradient(circle_at_50%_30%,rgba(20,60,50,0.6)_0%,rgba(2,15,12,0.95)_85%)]">
              <div className="w-full h-full flex items-center justify-center">
                <svg
                  className="w-32 h-32 text-emerald-400/10"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            </div>

            <div className="relative z-10">
              {/* Card Header: Number & Badge */}
              <div className="flex items-center justify-between gap-2 mb-6">
                <span className="text-3xl font-extrabold tracking-tighter text-white/90 font-serif">
                  03
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-emerald-900/60 border border-emerald-500/25 text-emerald-300 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
                  KAIRO &amp; AMMAN
                </span>
              </div>

              {/* Card Title & Excerpt */}
              <h3 className="text-2xl font-bold text-white tracking-tight mb-3 group-hover:text-emerald-200 transition">
                Pendampingan Kairo &amp; Amman
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                Pengurusan berkas OIAA, legalisasi, visa, tiket pesawat, hingga
                penjemputan bandara dan asistensi asrama di negara tujuan.
              </p>

              {/* Specific Focus Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0b2922]/90 border border-emerald-500/20 text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Berkas OIAA &amp; Visa
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0b2922]/90 border border-emerald-500/20 text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Jemput Bandara
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0b2922]/90 border border-emerald-500/20 text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                  Asrama Mesir &amp; Yordania
                </span>
              </div>
            </div>

            {/* Action Button */}
            <div className="relative z-10 pt-2">
              <Link
                href="/kontak"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-gradient-to-r from-[#f29913] to-[#e08905] hover:from-[#e08905] hover:to-[#c77a04] text-[#031713] font-bold text-xs sm:text-sm shadow-[0_10px_25px_-5px_rgba(242,153,19,0.35)] transition duration-200 transform active:scale-[0.98]"
              >
                <Headphones className="w-4 h-4 stroke-[2.2]" />
                <span>Info Asrama &amp; Visa</span>
                <ArrowRight className="w-4 h-4 stroke-[2.2]" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
