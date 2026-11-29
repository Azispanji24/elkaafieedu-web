"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { PROGRAMS, type ProgramItem } from "@/data/elkaafieData";

interface ProgramShowcaseProps {
  onOpenRegister: (programId?: string) => void;
  hideHeader?: boolean;
}

interface PathwayMeta {
  index: string;
  audience: string;
  format: string;
}

const PATHWAY_META: Record<string, PathwayMeta> = {
  "persiapan-bahasa": {
    index: "01",
    audience: "Siswa & santri persiapan Ujian Tahdid Mustawa Markaz Tathwir",
    format: "3–4 Bulan · 4x/pekan (Online)",
  },
  "keberangkatan-al-azhar": {
    index: "02",
    audience: "Calon mahasiswa yang telah lulus tes seleksi Al-Azhar Mesir",
    format: "Pra-keberangkatan s.d. Kairo",
  },
  "kuliah-yordania": {
    index: "03",
    audience: "Calon mahasiswa S1 jalur langsung tanpa tes masuk di Yordania",
    format: "Sistem SKS · Buka 2x setahun",
  },
  "mahad-al-azhar": {
    index: "04",
    audience: "Pelajar setingkat SMP–SMA jalur akselerasi ke S1 Al-Azhar",
    format: "Sekolah formal Al-Azhar Kairo",
  },
};

function getMeta(program: ProgramItem, idx: number): PathwayMeta {
  return (
    PATHWAY_META[program.id] ?? {
      index: String(idx + 1).padStart(2, "0"),
      audience: program.subtitle,
      format: program.duration,
    }
  );
}

export default function ProgramShowcase({
  onOpenRegister,
  hideHeader = false,
}: ProgramShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(PROGRAMS[0].id);
  const prefersReducedMotion = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    PROGRAMS.findIndex((p) => p.id === activeId)
  );
  const activeProgram = PROGRAMS[activeIndex] ?? PROGRAMS[0];
  const activeMeta = getMeta(activeProgram, activeIndex);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIdx = (idx + 1) % PROGRAMS.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + PROGRAMS.length) % PROGRAMS.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = PROGRAMS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const target = PROGRAMS[nextIdx];
      setActiveId(target.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="program"
      className={
        hideHeader
          ? "py-12 sm:py-16 bg-[#F8FAF9]"
          : "py-20 sm:py-28 bg-[#F8FAF9] border-t border-[#0F4C45]/10"
      }
      aria-labelledby={hideHeader ? undefined : "program-section-title"}
      aria-label={hideHeader ? "Pilihan Jalur Studi Timur Tengah" : undefined}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        {!hideHeader && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 sm:pb-14 border-b border-[#0F4C45]/12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D97706] mb-3">
                Jalur Pembinaan Resmi
              </p>
              <h2
                id="program-section-title"
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#092E2A] leading-[1.12]"
              >
                Temukan{" "}
                <span className="font-serif italic font-normal text-[#0F4C45]">
                  Jalur Studi
                </span>{" "}
                Timur Tengah Anda
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-3">
              <p className="text-sm sm:text-base text-[#0F2421]/70 leading-relaxed lg:text-right max-w-md">
                Empat jalur pembinaan terstruktur yang disesuaikan dengan jenjang
                pendidikan, kesiapan bahasa, dan negara tujuan studi Anda.
              </p>
              <Link
                href="/program"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F4C45] hover:text-[#D97706] transition-colors underline underline-offset-4 decoration-[#0F4C45]/30 hover:decoration-[#D97706]"
              >
                <span>Bandingkan semua program</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {/* Desktop: Asymmetric Editorial Split Selector (lg+) */}
        <div
          className={`hidden lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16 items-start ${
            hideHeader ? "pt-2" : "pt-10"
          }`}
        >
          {/* Left 5-Col: Numbered Editorial Pathway Index */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Daftar Jalur Studi El-Kaafie Center"
            className="lg:col-span-5 flex flex-col divide-y divide-[#0F4C45]/12 border-b border-[#0F4C45]/12"
          >
            {PROGRAMS.map((prog, idx) => {
              const isActive = prog.id === activeId;
              const meta = getMeta(prog, idx);

              return (
                <button
                  key={prog.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`pathway-tab-${prog.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`pathway-panel-${prog.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(prog.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`group relative w-full text-left py-6 pl-5 pr-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C45] ${
                    isActive
                      ? "bg-white/75"
                      : "hover:bg-white/45"
                  }`}
                >
                  {/* Active Left Accent Rule */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-full transition-colors ${
                      isActive
                        ? "bg-[#0F4C45]"
                        : "bg-transparent group-hover:bg-[#0F4C45]/25"
                    }`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-xs font-extrabold tabular-nums tracking-wider transition-colors ${
                          isActive
                            ? "text-[#D97706]"
                            : "text-[#0F4C45]/45 group-hover:text-[#0F4C45]"
                        }`}
                      >
                        {meta.index}
                      </span>
                      <div>
                        <h3
                          className={`text-lg font-extrabold tracking-tight transition-colors ${
                            isActive
                              ? "text-[#092E2A]"
                              : "text-[#0F2421]/70 group-hover:text-[#092E2A]"
                          }`}
                        >
                          {prog.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-[13px] text-[#0F2421]/60 leading-snug">
                          {prog.country} · {meta.format}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      aria-hidden="true"
                      className={`w-4 h-4 shrink-0 mt-1 transition-all ${
                        isActive
                          ? "text-[#0F4C45] translate-x-0 opacity-100"
                          : "text-[#0F4C45]/40 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7-Col: Editorial Feature Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProgram.id}
                id={`pathway-panel-${activeProgram.id}`}
                role="tabpanel"
                aria-labelledby={`pathway-tab-${activeProgram.id}`}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col"
              >
                {/* Clean Authentic Photography (No overlay text) */}
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#092E2A]/10">
                  <Image
                    src={activeProgram.image}
                    alt={`${activeProgram.title} — El-Kaafie Center`}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                    priority={activeIndex === 0}
                  />
                </div>

                {/* Primary Hierarchy: Title, Audience, Description */}
                <div className="mt-7">
                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0F4C45]/75">
                    <span className="text-[#D97706]">{activeMeta.index}</span>
                    <span aria-hidden="true">/</span>
                    <span>{activeProgram.country}</span>
                  </div>

                  <h3 className="mt-2.5 text-2xl xl:text-3xl font-extrabold tracking-tight text-[#092E2A]">
                    {activeProgram.title}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#0F4C45]">
                    Cocok untuk: {activeMeta.audience}
                  </p>

                  <p className="mt-3 text-[15px] text-[#0F2421]/75 leading-relaxed max-w-2xl">
                    {activeProgram.description}
                  </p>
                </div>

                {/* Secondary Hierarchy: Concise 3-Column Editorial Spec Strip */}
                <dl className="mt-7 py-5 border-y border-[#0F4C45]/12 grid grid-cols-3 gap-6">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#0F2421]/50">
                      Tujuan
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-[#092E2A]">
                      {activeProgram.country}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#0F2421]/50">
                      Format &amp; Durasi
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-[#092E2A]">
                      {activeMeta.format}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[#0F2421]/50">
                      Estimasi Biaya
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-[#092E2A]">
                      {activeProgram.price}
                      <span className="block text-[11px] font-medium text-[#0F2421]/60">
                        {activeProgram.priceNote}
                      </span>
                    </dd>
                  </div>
                </dl>

                {/* Clear Action Hierarchy: 1 Primary + 1 Secondary */}
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenRegister(activeProgram.id)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#092E2A] text-white px-6 py-3 min-h-[46px] text-sm font-bold transition-all cursor-pointer"
                  >
                    <span>Konsultasi Program</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <Link
                    href={`/program/${activeProgram.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#0F4C45]/20 text-[#0F4C45] px-5 py-3 min-h-[46px] text-sm font-bold transition-all"
                  >
                    <span>Pelajari Detail Program</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile & Tablet (< lg): Editorial Accordion Disclosure */}
        <div className="lg:hidden mt-6 divide-y divide-[#0F4C45]/12 border-b border-[#0F4C45]/12">
          {PROGRAMS.map((prog, idx) => {
            const isOpen = prog.id === activeId;
            const meta = getMeta(prog, idx);

            return (
              <div key={prog.id} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mobile-pathway-${prog.id}`}
                  onClick={() => setActiveId(isOpen ? "" : prog.id)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C45]"
                >
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span
                      className={`text-xs font-extrabold tabular-nums shrink-0 ${
                        isOpen ? "text-[#D97706]" : "text-[#0F4C45]/50"
                      }`}
                    >
                      {meta.index}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`text-base sm:text-lg font-extrabold tracking-tight ${
                          isOpen ? "text-[#092E2A]" : "text-[#0F2421]/80"
                        }`}
                      >
                        {prog.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#0F2421]/60 truncate">
                        {prog.country} · {prog.price}
                      </p>
                    </div>
                  </div>

                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 shrink-0 text-[#0F4C45] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`mobile-pathway-${prog.id}`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.22,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pt-2 space-y-4">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#092E2A]/10">
                          <Image
                            src={prog.image}
                            alt={`${prog.title} — El-Kaafie Center`}
                            fill
                            sizes="100vw"
                            className="object-cover"
                          />
                        </div>

                        <p className="text-xs font-semibold text-[#0F4C45]">
                          Cocok untuk: {meta.audience}
                        </p>

                        <p className="text-sm text-[#0F2421]/75 leading-relaxed">
                          {prog.description}
                        </p>

                        <dl className="py-3.5 border-y border-[#0F4C45]/12 grid grid-cols-2 gap-4">
                          <div>
                            <dt className="text-[10px] font-bold uppercase tracking-wider text-[#0F2421]/50">
                              Format &amp; Durasi
                            </dt>
                            <dd className="mt-0.5 text-xs font-bold text-[#092E2A]">
                              {meta.format}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[10px] font-bold uppercase tracking-wider text-[#0F2421]/50">
                              Estimasi Biaya
                            </dt>
                            <dd className="mt-0.5 text-xs font-bold text-[#092E2A]">
                              {prog.price} · {prog.priceNote}
                            </dd>
                          </div>
                        </dl>

                        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                          <button
                            type="button"
                            onClick={() => onOpenRegister(prog.id)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C45] text-white px-5 py-3 min-h-[44px] text-sm font-bold cursor-pointer"
                          >
                            <span>Konsultasi Program</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>

                          <Link
                            href={`/program/${prog.slug}`}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#0F4C45]/20 text-[#0F4C45] px-5 py-3 min-h-[44px] text-sm font-bold"
                          >
                            <span>Pelajari Detail Program</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
