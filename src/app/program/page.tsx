"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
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
          />

          <section className="py-14 sm:py-20 bg-[#F8FAF9]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                {PROGRAMS.map((prog) => {
                  const hasConflictNote =
                    prog.id === "persiapan-bahasa" || prog.id === "kuliah-yordania";

                  return (
                    <article
                      key={prog.id}
                      className="rounded-3xl bg-white border border-[#0F4C45]/12 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-56 w-full bg-[#092E2A]">
                          <Image
                            src={prog.image}
                            alt={prog.title}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#092E2A]/80 via-[#092E2A]/20 to-transparent" />
                          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-xs font-bold">
                              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                              {prog.badge}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 text-[#0F4C45] px-3 py-1 text-xs font-bold">
                              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                              {prog.country}
                            </span>
                          </div>
                          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                            <div>
                              <p className="text-xl sm:text-2xl font-extrabold">
                                {prog.price}
                              </p>
                              <p className="text-[11px] text-emerald-100/90 font-medium">
                                {prog.priceNote}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="p-6 sm:p-7 space-y-4">
                          <div>
                            <h2 className="text-xl sm:text-2xl font-extrabold text-[#092E2A]">
                              {prog.title}
                            </h2>
                            <p className="text-xs sm:text-sm font-bold text-[#0F4C45] mt-1">
                              {prog.subtitle}
                            </p>
                          </div>

                          <p className="text-sm text-[#435B55] leading-relaxed">
                            {prog.description}
                          </p>

                          <div className="flex items-start gap-2 text-xs font-semibold text-[#0F2421]/75 bg-[#F4F8F6] rounded-xl p-3 border border-[#0F4C45]/10">
                            <Clock className="w-4 h-4 text-[#0F4C45] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{prog.duration}</span>
                          </div>

                          <ul className="space-y-2 pt-1">
                            {prog.highlights.slice(0, 3).map((item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-xs sm:text-sm text-[#0F2421]/85"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#0F4C45] shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {hasConflictNote && (
                            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 flex items-start gap-2 text-[11px] text-amber-900 leading-relaxed">
                              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                              <span>
                                {prog.id === "persiapan-bahasa"
                                  ? VALIDATION_NOTES.arabicDuration
                                  : VALIDATION_NOTES.jordanCost}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-4 border-t border-[#0F4C45]/10 flex flex-wrap items-center gap-3">
                        <Link
                          href={`/program/${prog.slug}`}
                          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#092E2A] text-white px-5 py-3 min-h-[46px] text-sm font-bold transition-colors"
                        >
                          <span>Pelajari Program</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => onOpenRegister(prog.id)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0F4C45]/20 bg-white hover:bg-[#F1F7F5] text-[#0F4C45] px-5 py-3 min-h-[46px] text-sm font-bold transition-colors cursor-pointer"
                        >
                          <span>Daftar</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Stakeholder Batch Note */}
              <div className="rounded-2xl bg-white border border-[#0F4C45]/12 p-5 flex items-start gap-3 text-xs sm:text-sm text-[#435B55]">
                <AlertCircle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#092E2A]">
                    Informasi Jadwal Batch Aktif (Menunggu Konfirmasi Stakeholder)
                  </p>
                  <p className="mt-0.5">{VALIDATION_NOTES.batchSchedule}</p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </SiteShell>
  );
}
