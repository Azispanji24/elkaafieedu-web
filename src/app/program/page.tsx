"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, AlertCircle } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import ProgramShowcase from "@/components/ProgramShowcase";
import { PROGRAMS, VALIDATION_NOTES } from "@/data/elkaafieData";

export default function ProgramOverviewPage() {
  return (
    <SiteShell>
      {(onOpenRegister) => (
        <>
          <PageHeader
            breadcrumbs={[
              { label: "Beranda", href: "/" },
              { label: "Program" },
            ]}
            eyebrow="Program Pembinaan Resmi"
            title="Pilihan Jalur Studi"
            titleAccent="Timur Tengah"
            description="El-Kaafie Center menyediakan empat jalur pembinaan dan pendampingan studi yang disesuaikan dengan jenjang pendidikan serta target kampus di Mesir dan Yordania."
            imageSrc="/images/hero/alazhar-hero-bg.webp"
            imageAlt="Pelataran Masjid dan Universitas Al-Azhar Kairo"
          />

          {/* Interactive Editorial Pathway Explorer (Desktop Split + Mobile Accordion) */}
          <ProgramShowcase onOpenRegister={onOpenRegister} hideHeader />

          {/* Clean Editorial Pathway Comparison & Validation Notes */}
          <section
            aria-labelledby="comparison-title"
            className="pb-20 sm:pb-24 pt-4 bg-[#F8FAF9]"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="pt-12 border-t border-[#0F4C45]/12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D97706]">
                      Ringkasan Komparatif
                    </p>
                    <h2
                      id="comparison-title"
                      className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#092E2A]"
                    >
                      Perbandingan Singkat{" "}
                      <span className="font-serif italic font-semibold text-[#0F4C45]">
                        Empat Jalur
                      </span>
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenRegister()}
                    className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#092E2A] text-white px-5 py-2.5 min-h-[44px] text-sm font-bold transition-all cursor-pointer"
                  >
                    <span>Konsultasi Pemilihan Jalur</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Hairline Editorial List (No Heavy Cards) */}
                <div className="divide-y divide-[#0F4C45]/12 border-y border-[#0F4C45]/12">
                  {PROGRAMS.map((prog, idx) => (
                    <div
                      key={prog.id}
                      className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center"
                    >
                      <div className="md:col-span-5 flex items-baseline gap-4">
                        <span className="text-xs font-extrabold tabular-nums text-[#D97706]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="text-base sm:text-lg font-extrabold text-[#092E2A]">
                            {prog.title}
                          </h3>
                          <p className="text-xs text-[#0F2421]/65 mt-0.5">
                            {prog.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="md:col-span-2 text-xs sm:text-sm font-semibold text-[#0F4C45]">
                        {prog.country}
                      </div>

                      <div className="md:col-span-3">
                        <p className="text-sm font-extrabold text-[#092E2A]">
                          {prog.price}
                        </p>
                        <p className="text-[11px] text-[#0F2421]/60">
                          {prog.priceNote}
                        </p>
                      </div>

                      <div className="md:col-span-2 flex md:justify-end">
                        <Link
                          href={`/program/${prog.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F4C45] hover:text-[#D97706] transition-colors underline underline-offset-4 decoration-[#0F4C45]/30 hover:decoration-[#D97706]"
                        >
                          <span>Detail</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quiet Editorial Validation Footnotes */}
                <div className="mt-8 pt-6 border-t border-[#0F4C45]/10 flex items-start gap-3 text-xs text-[#0F2421]/65 leading-relaxed max-w-4xl">
                  <AlertCircle
                    className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p>
                      <strong className="text-[#092E2A]">
                        Catatan Validasi Jadwal &amp; Biaya:
                      </strong>{" "}
                      {VALIDATION_NOTES.batchSchedule}
                    </p>
                    <p>{VALIDATION_NOTES.arabicDuration}</p>
                    <p>{VALIDATION_NOTES.jordanCost}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </SiteShell>
  );
}
