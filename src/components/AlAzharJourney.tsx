"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";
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

export default function AlAzharJourney() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const prefersReducedMotion = useReducedMotion();
  const current =
    SELECTION_STEPS.find((s) => s.step === activeStep) ?? SELECTION_STEPS[0];
  const tipInfo = STEP_TIPS[current.step];

  return (
    <div className="rounded-3xl bg-white border border-[#0F4C45]/12 p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#0F4C45]/10">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D97706]">
            Khusus Jalur Al-Azhar Mesir
          </p>
          <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold tracking-tight text-[#092E2A]">
            7 Tahapan Persiapan &amp; Perjalanan Menuju{" "}
            <span className="font-serif italic font-semibold text-[#0F4C45]">
              Al-Azhar Kairo
            </span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#435B55] max-w-sm">
          Pilih setiap tahapan untuk melihat rincian proses dari pendaftaran awal
          hingga daftar ulang fakultas di Kairo.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-start">
        {/* Left: 7 Clickable Steps */}
        <div className="lg:col-span-5 flex flex-col gap-2">
          {SELECTION_STEPS.map((item) => {
            const isActive = item.step === activeStep;
            const isPast = item.step < activeStep;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(item.step)}
                className={`w-full text-left rounded-2xl p-3 min-h-[44px] border transition-all flex items-center gap-3 cursor-pointer ${
                  isActive
                    ? "bg-[#F1F7F5] border-[#0F4C45] ring-1 ring-[#0F4C45]/20"
                    : isPast
                    ? "bg-emerald-50/50 border-[#0F4C45]/15 hover:bg-[#F8FAF9]"
                    : "bg-white border-[#0F4C45]/10 hover:bg-[#F8FAF9] hover:border-[#0F4C45]/25"
                }`}
              >
                <span
                  className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${
                    isActive
                      ? "bg-[#0F4C45] text-white"
                      : isPast
                      ? "bg-[#0F4C45]/15 text-[#0F4C45]"
                      : "bg-[#F2F6F5] text-[#0F4C45]"
                  }`}
                >
                  {isPast ? (
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    String(item.step).padStart(2, "0")
                  )}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-extrabold text-[#092E2A] truncate">
                    {item.shortLabel}
                  </p>
                  <p className="text-[11px] text-[#0F2421]/60 truncate">
                    {item.step === 6 ? "Tahap Akhir Seleksi" : item.tag}
                  </p>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-[#0F4C45]" : "text-[#0F2421]/30"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Right: Active Step Detail */}
        <div className="lg:col-span-7">
          <motion.div
            key={current.step}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0.25, y: 4 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
            className="rounded-2xl bg-[#F8FAF9] border border-[#0F4C45]/10 p-5 sm:p-6 space-y-5"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-full bg-amber-100 text-amber-800 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider">
                Langkah {String(current.step).padStart(2, "0")} dari 07 •{" "}
                {current.step === 6 ? "Tahap Akhir Seleksi" : current.tag}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
                  disabled={activeStep === 1}
                  aria-label="Tahap Sebelumnya"
                  className="h-11 w-11 rounded-full border border-[#0F4C45]/20 bg-white flex items-center justify-center text-[#0F4C45] disabled:opacity-35 hover:bg-[#F2F6F5] transition-colors cursor-pointer disabled:cursor-not-allowed"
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
              <h3 className="text-lg sm:text-xl font-extrabold text-[#092E2A]">
                {current.title}
              </h3>
              <p className="mt-2 text-sm text-[#435B55] leading-relaxed">
                {current.step === 6
                  ? "Tahap ujian akhir kelayakan masuk Universitas Al-Azhar Kairo sebagai penentu kelulusan sebelum memasuki proses pemberkasan dan keberangkatan."
                  : current.description}
              </p>
            </div>

            <div className="rounded-xl bg-white border border-[#0F4C45]/10 p-4 flex items-start gap-3">
              <Lightbulb
                className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-extrabold text-[#0F4C45] uppercase tracking-wider">
                  Catatan Pembina ({tipInfo.meta})
                </p>
                <p className="text-xs sm:text-sm text-[#435B55] mt-1 leading-relaxed">
                  {tipInfo.tip}
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#0F4C45]/10">
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}?text=${encodeURIComponent(
                  `Assalamu'alaikum Admin, saya ingin bertanya mengenai Tahap ${current.step} Jalur Al-Azhar: ${current.title}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F4C45] hover:text-[#D97706] transition-colors"
              >
                <span>Tanyakan Detail Tahap Ini</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
