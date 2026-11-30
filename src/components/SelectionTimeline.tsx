"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { CONTACT_INFO } from "@/data/elkaafieData";
import ScrollReveal from "@/components/ScrollReveal";

interface GeneralStage {
  step: number;
  index: string;
  shortTitle: string;
  title: string;
  summary: string;
  pathwayNote: string;
  relevantLinks: { label: string; href: string }[];
}

const GENERAL_STAGES: GeneralStage[] = [
  {
    step: 1,
    index: "01",
    shortTitle: "Konsultasi & Pemetaan",
    title: "Konsultasi Awal & Pemetaan Kesiapan",
    summary:
      "Kami membantu meninjau latar belakang pendidikan (SMA/MA/pesantren), target negara tujuan, serta kemampuan dasar bahasa Arab calon peserta.",
    pathwayNote:
      "Berlaku fleksibel untuk seluruh calon peserta, baik yang masih di tahap persiapan bahasa maupun yang sudah siap pemberkasan.",
    relevantLinks: [
      { label: "Lihat Semua Program", href: "/program" },
      { label: "Persiapan Bahasa Arab", href: "/program/persiapan-bahasa-arab" },
    ],
  },
  {
    step: 2,
    index: "02",
    shortTitle: "Menentukan Jalur Studi",
    title: "Memilih Jalur Studi yang Tepat",
    summary:
      "Peserta menentukan jalur pembinaan yang paling sesuai: kelas bahasa online, program S1 Al-Azhar Mesir, kuliah di Yordania, atau Ma'had (SMA) Al-Azhar.",
    pathwayNote:
      "Setiap jalur memiliki alur berbeda—misalnya jalur Yordania langsung tanpa tes masuk, sedangkan jalur Al-Azhar menempuh ujian bahasa.",
    relevantLinks: [
      { label: "Kuliah Al-Azhar Mesir", href: "/program/kuliah-al-azhar" },
      { label: "Kuliah Yordania", href: "/program/kuliah-yordania" },
      { label: "Ma'had (SMA) Al-Azhar", href: "/program/mahad-al-azhar" },
    ],
  },
  {
    step: 3,
    index: "03",
    shortTitle: "Persiapan Akademik",
    title: "Persiapan Bahasa & Pembekalan Materi",
    summary:
      "Bagi jalur yang memerlukan penguatan bahasa atau ujian seleksi, peserta mengikuti kelas intensif daring berbasis kurikulum Markaz Tathwir dan latihan soal.",
    pathwayNote:
      "Wajib/relevan untuk target Ujian Tahdid Mustawa & Al-Azhar. Peserta jalur langsung Yordania atau yang telah lulus tes dapat langsung ke tahap administrasi.",
    relevantLinks: [
      { label: "Kelas Persiapan Bahasa Arab", href: "/program/persiapan-bahasa-arab" },
      { label: "Ma'had (SMA) Al-Azhar", href: "/program/mahad-al-azhar" },
    ],
  },
  {
    step: 4,
    index: "04",
    shortTitle: "Seleksi & Administrasi",
    title: "Ujian Jalur Terkait & Penyiapan Berkas",
    summary:
      "Menjalani tahapan ujian resmi bagi jalur tes (seperti Tahdid Mustawa & Hadatsah Muadalah), atau langsung penerjemahan, legalisasi, dan penyetaraan dokumen.",
    pathwayNote:
      "Detail urutan seleksi, syarat dokumen, serta jadwal pembukaan mengikuti ketentuan masing-masing negara dan lembaga tujuan.",
    relevantLinks: [
      { label: "Alur 7 Tahap Al-Azhar", href: "/program/kuliah-al-azhar" },
      { label: "Alur Jalur Yordania", href: "/program/kuliah-yordania" },
    ],
  },
  {
    step: 5,
    index: "05",
    shortTitle: "Keberangkatan & Tahap Lanjutan",
    title: "Pengurusan Visa, Keberangkatan & Adaptasi",
    summary:
      "Pendampingan pengurusan visa, tiket pesawat, penjemputan di bandara negara tujuan (Kairo atau Amman), hingga penempatan asrama awal dan daftar ulang.",
    pathwayNote:
      "Peserta kelas bahasa online dapat melanjutkan ke tahap ini setelah dinyatakan siap berangkat sesuai jalur kampus yang dipilih.",
    relevantLinks: [
      { label: "Keberangkatan Al-Azhar", href: "/program/kuliah-al-azhar" },
      { label: "Kuliah di Yordania", href: "/program/kuliah-yordania" },
    ],
  },
];

export default function SelectionTimeline() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const prefersReducedMotion = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    GENERAL_STAGES.findIndex((s) => s.step === activeStep)
  );
  const current = GENERAL_STAGES[activeIndex] ?? GENERAL_STAGES[0];

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIdx = (idx + 1) % GENERAL_STAGES.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + GENERAL_STAGES.length) % GENERAL_STAGES.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = GENERAL_STAGES.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const target = GENERAL_STAGES[nextIdx];
      setActiveStep(target.step);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="alur-seleksi"
      className="scroll-mt-20 py-14 sm:py-16 lg:py-20 bg-[#F8FAF9] border-t border-[#0F4C45]/10"
      aria-labelledby="journey-overview-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Editorial Section Header */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-end pb-7 sm:pb-8 border-b border-[#0F4C45]/12 text-center lg:text-left">
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D97706] mb-2">
                Gambaran Proses Pendampingan
              </p>
              <h2
                id="journey-overview-title"
                className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold tracking-tight text-[#092E2A] leading-[1.14] text-center lg:text-left"
              >
                Perjalanan Anda{" "}
                <span className="font-serif italic font-normal text-[#0F4C45]">
                  Menuju Studi
                </span>{" "}
                di Timur Tengah
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-between gap-2">
              <p className="text-xs sm:text-sm text-[#0F2421]/70 leading-relaxed text-center lg:text-right max-w-md">
                Setiap perjalanan memiliki tujuan yang berbeda. Kami membantu Anda
                mengenali pilihan studi, mempersiapkan kebutuhan, dan menjalani
                proses sesuai jalur yang Anda pilih.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Desktop: Compact Editorial Split Overview (lg+) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-12 pt-7 lg:pt-8 items-start">
          {/* Left 5-Col: 5 Conceptual Stages */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Tahapan Umum Pendampingan El-Kaafie Center"
            className="lg:col-span-5 flex flex-col divide-y divide-[#0F4C45]/12 border-b border-[#0F4C45]/12"
          >
            {GENERAL_STAGES.map((stage, idx) => {
              const isActive = stage.step === activeStep;
              return (
                <button
                  key={stage.step}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`journey-tab-${stage.step}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`journey-panel-${stage.step}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveStep(stage.step)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`group relative w-full text-left py-3.5 pl-4 pr-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C45] ${
                    isActive ? "bg-white/80" : "hover:bg-white/45"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full transition-colors ${
                      isActive
                        ? "bg-[#0F4C45]"
                        : "bg-transparent group-hover:bg-[#0F4C45]/25"
                    }`}
                  />
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span
                        className={`text-xs font-extrabold tabular-nums shrink-0 ${
                          isActive
                            ? "text-[#D97706]"
                            : "text-[#0F4C45]/45 group-hover:text-[#0F4C45]"
                        }`}
                      >
                        {stage.index}
                      </span>
                      <span
                        className={`text-base font-extrabold tracking-tight truncate ${
                          isActive
                            ? "text-[#092E2A]"
                            : "text-[#0F2421]/70 group-hover:text-[#092E2A]"
                        }`}
                      >
                        {stage.shortTitle}
                      </span>
                    </div>
                    <ArrowRight
                      aria-hidden="true"
                      className={`w-4 h-4 shrink-0 transition-all ${
                        isActive
                          ? "text-[#0F4C45] opacity-100 translate-x-0"
                          : "text-[#0F4C45]/40 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7-Col: Clean Editorial Stage Detail */}
          <div className="lg:col-span-7">
            <motion.div
              key={current.step}
              id={`journey-panel-${current.step}`}
              role="tabpanel"
              aria-labelledby={`journey-tab-${current.step}`}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0.25, y: 4 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F4C45]/75">
                <span className="text-[#D97706]">Tahap {current.index}</span>
                <span aria-hidden="true">/</span>
                <span>Menyesuaikan Jalur Pilihan</span>
              </div>

              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#092E2A]">
                {current.title}
              </h3>

              <p className="mt-2.5 text-sm sm:text-[15px] text-[#0F2421]/75 leading-relaxed max-w-2xl">
                {current.summary}
              </p>

              {/* Pathway Variation Callout */}
              <div className="mt-5 py-4 border-y border-[#0F4C45]/12">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F4C45]">
                  Penyesuaian per Jalur Studi
                </p>
                <p className="mt-1 text-sm text-[#0F2421]/75 leading-relaxed">
                  {current.pathwayNote}
                </p>
              </div>

              {/* Relevant Program Links & Inquiry */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {current.relevantLinks.map((lnk) => (
                    <Link
                      key={lnk.href}
                      href={lnk.href}
                      className="inline-flex items-center gap-1 text-sm font-bold text-[#0F4C45] hover:text-[#D97706] transition-colors underline underline-offset-4 decoration-[#0F4C45]/30 hover:decoration-[#D97706]"
                    >
                      <span>{lnk.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>

                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}?text=${encodeURIComponent(
                    `Assalamu'alaikum Admin El-Kaafie Center, saya ingin konsultasi mengenai tahap "${current.shortTitle}" untuk jalur studi saya.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2421]/70 hover:text-[#0F4C45] transition-colors"
                >
                  <span>Tanyakan Tahap Ini</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile & Tablet (< lg): Compact Accordion Disclosure */}
        <div className="lg:hidden mt-4 divide-y divide-[#0F4C45]/12 border-b border-[#0F4C45]/12">
          {GENERAL_STAGES.map((stage) => {
            const isOpen = stage.step === activeStep;
            return (
              <div key={stage.step} className="py-0.5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mobile-journey-${stage.step}`}
                  onClick={() => setActiveStep(isOpen ? 0 : stage.step)}
                  className="w-full py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C45]"
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span
                      className={`text-xs font-extrabold tabular-nums shrink-0 ${
                        isOpen ? "text-[#D97706]" : "text-[#0F4C45]/50"
                      }`}
                    >
                      {stage.index}
                    </span>
                    <span
                      className={`text-base font-extrabold tracking-tight truncate ${
                        isOpen ? "text-[#092E2A]" : "text-[#0F2421]/80"
                      }`}
                    >
                      {stage.shortTitle}
                    </span>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 shrink-0 text-[#0F4C45] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`mobile-journey-${stage.step}`}
                    className="pb-4 pt-1 space-y-3"
                  >
                    <p className="text-sm text-[#0F2421]/75 leading-relaxed">
                      {stage.summary}
                    </p>
                    <p className="text-xs text-[#0F4C45] leading-relaxed border-l-2 border-[#0F4C45]/30 pl-3">
                      {stage.pathwayNote}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
                      {stage.relevantLinks.map((lnk) => (
                        <Link
                          key={lnk.href}
                          href={lnk.href}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0F4C45] underline underline-offset-4"
                        >
                          <span>{lnk.label}</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
