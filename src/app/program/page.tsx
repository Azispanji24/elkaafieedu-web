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
              <div className="pt-8 sm:pt-12 border-t border-[#0F4C45]/12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between items-center sm:items-start text-center sm:text-left gap-4 mb-6 sm:mb-8">
                  <div className="w-full text-center sm:text-left">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D97706]">
                      Ringkasan Komparatif
                    </p>
                    <h2
                      id="comparison-title"
                      className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#092E2A] text-center sm:text-left"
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
                    className="self-center sm:self-auto inline-flex items-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#092E2A] text-white px-5 py-2.5 min-h-[44px] text-sm font-bold transition-all cursor-pointer shadow-sm"
                  >
                    <span>Konsultasi Pemilihan Jalur</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Hairline Editorial List with mobile-first card rhythm */}
                <div className="divide-y divide-[#0F4C45]/12 border-y border-[#0F4C45]/12">
                  {PROGRAMS.map((prog, idx) => (
                    <div
                      key={prog.id}
                      className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 md:gap-6 items-start md:items-center"
                    >
                      <div className="md:col-span-5 flex items-start sm:items-baseline gap-3 sm:gap-4">
                        <span className="text-xs font-extrabold tabular-nums text-[#D97706] pt-0.5 sm:pt-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base sm:text-lg font-extrabold text-[#092E2A] leading-snug">
                              {prog.title}
                            </h3>
                            <span className="md:hidden text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#0F4C45]/10 text-[#0F4C45]">
                              {prog.country}
                            </span>
                          </div>
                          <p className="text-xs text-[#0F2421]/70 mt-1 leading-relaxed">
                            {prog.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="hidden md:block md:col-span-2 text-xs sm:text-sm font-semibold text-[#0F4C45]">
                        {prog.country}
                      </div>

                      <div className="md:col-span-3 flex items-center justify-between md:block pl-6 md:pl-0 border-t border-[#0F4C45]/6 md:border-none pt-2 md:pt-0">
                        <div>
                          <p className="text-sm font-extrabold text-[#092E2A]">
                            {prog.price}
                          </p>
                          <p className="text-[11px] text-[#0F2421]/60">
                            {prog.priceNote}
                          </p>
                        </div>
                        <div className="md:hidden">
                          <Link
                            href={`/program/${prog.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#0F4C45] hover:text-[#D97706] transition-colors py-1 px-2.5 rounded-md bg-[#0F4C45]/6"
                          >
                            <span>Detail</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>

                      <div className="hidden md:flex md:col-span-2 md:justify-end">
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
