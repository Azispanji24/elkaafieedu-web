"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, CheckCircle2, Lightbulb, ArrowUpRight } from "lucide-react";
import { SELECTION_STEPS, CONTACT_INFO } from "@/data/elkaafieData";

const STEP_TIPS: Record<number, { meta: string; tip: string }> = {
  1: {
    meta: "Tahap Awal",
    tip: "Siapkan scan ijazah/SKL dan transkrip nilai asli agar proses konsultasi peminatan fakultas berjalan cepat.",
  },
  2: {
    meta: "Evaluasi Awal",
    tip: "Jangan khawatir dengan nilai awal; asesmen ini bertujuan memetakan level kelas persiapan agar belajar lebih efektif.",
  },
  3: {
    meta: "3–4 Bulan",
    tip: "Ikuti seluruh sesi online Zoom & Google Meet menggunakan kitab standar Markaz Tathwir dan kerjakan bank soal berkala.",
  },
  4: {
    meta: "Ujian Resmi",
    tip: "Pastikan koneksi internet stabil dan gunakan headset yang jelas saat mengikuti sesi Istima' (mendengar).",
  },
  5: {
    meta: "Pemantapan",
    tip: "Konsisten memperkaya kosakata akademik dan aktif berdiskusi kaidah Nahwu-Sharaf bersama pengajar.",
  },
  6: {
    meta: "Tahap Seleksi",
    tip: "Ulangi latihan pemahaman teks kitab dan soal-soal Hadatsah Muadalah yang telah dibedah di kelas persiapan.",
  },
  7: {
    meta: "Keberangkatan",
    tip: "Pastikan paspor masih berlaku panjang dan seluruh berkas asli siap diserahkan untuk penerjemahan serta pengurusan OIAA & visa.",
  },
};

export default function SelectionTimeline() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const current = SELECTION_STEPS.find((s) => s.step === activeStep) ?? SELECTION_STEPS[0];
  const tipInfo = STEP_TIPS[current.step];

  return (
    <section id="alur-seleksi" className="py-20 sm:py-24 bg-[#F8FAF9] bg-dot-grid">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <span className="inline-block rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D97706]">
              Khusus Jalur Al-Azhar Mesir
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2421]">
              Perjalanan Menuju{" "}
              <span className="font-serif italic font-semibold text-[#0F4C45]">
                Universitas Al-Azhar
              </span>
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="text-sm text-[#0F2421]/70 max-w-md md:text-right">
              Kenali 7 tahapan persiapan dan seleksi menuju studi di Universitas Al-Azhar Kairo,
              mulai dari persiapan awal hingga proses keberangkatan.
            </p>
            <Link
              href="/program/kuliah-al-azhar"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F4C45] hover:text-[#D97706] transition-colors"
            >
              <span>Pelajari Jalur Al-Azhar</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Stitch 5:7 Sticky Scrollytelling Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: 7 Clickable Step Cards */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {SELECTION_STEPS.map((item) => {
              const isActive = item.step === activeStep;
              const isPast = item.step < activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  className={`w-full text-left rounded-2xl p-3.5 sm:p-4 min-h-[44px] border transition-all flex items-center gap-3.5 cursor-pointer ${
                    isActive
                      ? "bg-white border-[#0F4C45] shadow-md ring-2 ring-[#0F4C45]/15"
                      : isPast
                      ? "bg-emerald-50/70 border-[#0F4C45]/20 hover:bg-white"
                      : "bg-white/75 border-[#0F4C45]/10 hover:bg-white hover:border-[#0F4C45]/25"
                  }`}
                >
                  <span
                    className={`h-9 w-9 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${
                      isActive
                        ? "bg-[#0F4C45] text-white"
                        : isPast
                        ? "bg-[#0F4C45]/15 text-[#0F4C45]"
                        : "bg-[#F2F6F5] text-[#0F4C45]"
                    }`}
                  >
                    {isPast ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      String(item.step).padStart(2, "0")
                    )}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-extrabold text-[#0F2421] truncate">
                      {item.shortLabel}
                    </p>
                    <p className="text-xs text-[#0F2421]/60 truncate">
                      {item.step === 6 ? "Tahap Akhir Seleksi" : item.tag}
                    </p>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-[#0F4C45]" : "text-[#0F2421]/35"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Detail Panel */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl bg-white border border-[#0F4C45]/12 p-6 sm:p-8 shadow-lg space-y-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-amber-100 text-amber-800 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
                    Langkah {String(current.step).padStart(2, "0")} dari 07 •{" "}
                    {current.step === 6 ? "Tahap Akhir Seleksi" : current.tag}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
                      disabled={activeStep === 1}
                      aria-label="Tahap Sebelumnya"
                      className="h-11 w-11 rounded-full border border-[#0F4C45]/20 flex items-center justify-center text-[#0F4C45] disabled:opacity-35 hover:bg-[#F2F6F5] transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveStep((prev) => Math.min(7, prev + 1))}
                      disabled={activeStep === 7}
                      aria-label="Tahap Berikutnya"
                      className="h-11 w-11 rounded-full bg-[#0F4C45] text-white flex items-center justify-center disabled:opacity-35 hover:bg-[#092E2A] transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F2421]">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#0F2421]/75 leading-relaxed">
                    {current.step === 6
                      ? "Tahap ujian akhir kelayakan masuk Universitas Al-Azhar Kairo sebagai penentu kelulusan sebelum memasuki proses pemberkasan dan keberangkatan."
                      : current.description}
                  </p>
                </div>

                {/* Pro Tip Box */}
                <div className="rounded-2xl bg-[#0F4C45]/6 border border-[#0F4C45]/12 p-4 flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-extrabold text-[#0F4C45] uppercase tracking-wider">
                      Catatan Pembina El-Kaafie ({tipInfo.meta})
                    </p>
                    <p className="text-xs sm:text-sm text-[#0F2421]/75 mt-1 leading-relaxed">
                      {tipInfo.tip}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#0F4C45]/10">
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}?text=${encodeURIComponent(
                      `Assalamu'alaikum Admin, saya ingin bertanya mengenai Tahap ${current.step}: ${current.title}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-bold text-[#0F4C45] hover:text-[#D97706] transition-colors"
                  >
                    <span>Tanyakan Detail Tahap Ini</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
                      disabled={activeStep === 1}
                      className="px-4 py-2 min-h-[44px] rounded-full border border-[#0F4C45]/20 text-xs font-bold text-[#0F4C45] disabled:opacity-35 hover:bg-[#F2F6F5] cursor-pointer disabled:cursor-not-allowed"
                    >
                      Sebelumnya
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveStep((prev) => Math.min(7, prev + 1))}
                      disabled={activeStep === 7}
                      className="px-4 py-2 min-h-[44px] rounded-full bg-[#0F4C45] text-white text-xs font-bold disabled:opacity-35 hover:bg-[#092E2A] cursor-pointer disabled:cursor-not-allowed"
                    >
                      Selanjutnya
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
