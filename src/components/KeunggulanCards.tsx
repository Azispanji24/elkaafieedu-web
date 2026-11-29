"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Laptop, Route } from "lucide-react";

interface KeunggulanCardsProps {
  onOpenRegister?: (programId?: string) => void;
}

interface BenefitItem {
  number: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

const BENEFITS: BenefitItem[] = [
  {
    number: "01",
    title: "Persiapan Terarah",
    description:
      "Pembinaan bahasa Arab berbasis materi Markaz Tathwir disertai latihan pola soal Ujian Tahdid Mustawa dan Hadatsah Muadalah sesuai jenjang tujuan.",
    href: "/program/persiapan-bahasa-arab",
    linkLabel: "Lihat Persiapan Bahasa",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Pendampingan Personal",
    description:
      "Konsultasi langsung bersama tim pembina untuk memetakan pilihan jalur studi di Mesir maupun Yordania sesuai latar belakang dan target peserta.",
    href: "/program",
    linkLabel: "Jelajahi Jalur Studi",
    icon: Compass,
  },
  {
    number: "03",
    title: "Pembelajaran Fleksibel",
    description:
      "Kelas persiapan bahasa Arab diselenggarakan secara daring melalui Zoom dan Google Meet sebanyak empat pertemuan per pekan dari berbagai daerah.",
    href: "/program/persiapan-bahasa-arab",
    linkLabel: "Cek Skema Kelas",
    icon: Laptop,
  },
  {
    number: "04",
    title: "Pendampingan Proses Studi",
    description:
      "Bantuan administrasi pemberkasan, pengurusan visa, keberangkatan, hingga penjemputan dan penempatan asrama sesuai ketentuan jalur program.",
    href: "/program/kuliah-al-azhar",
    linkLabel: "Lihat Alur Proses",
    icon: Route,
  },
];

export default function KeunggulanCards({ onOpenRegister }: KeunggulanCardsProps) {
  return (
    <section
      id="tentang"
      className="py-16 sm:py-20 lg:py-24 bg-[#0F4C45] text-slate-100 border-y border-white/10 antialiased"
      aria-labelledby="why-elkaafie-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2
              id="why-elkaafie-heading"
              className="text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-white leading-tight"
            >
              Mengapa{" "}
              <span className="font-serif italic font-normal text-emerald-200">
                El-Kaafie Center?
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-emerald-50/85 leading-relaxed">
              Pendampingan yang terarah untuk membantu Anda mempersiapkan langkah
              menuju pendidikan di Timur Tengah.
            </p>
          </div>

          {onOpenRegister && (
            <button
              type="button"
              onClick={() => onOpenRegister()}
              className="self-start lg:self-auto inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/18 text-white px-5 py-2.5 min-h-[44px] text-sm font-bold transition-colors cursor-pointer shrink-0 backdrop-blur-sm"
            >
              <span>Konsultasi Jalur Studi</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* 4 Editorial Benefit Cards with Subtle Border Shimmer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 items-stretch">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.number}
                className="editorial-shimmer-card group relative rounded-2xl bg-white border border-white/20 p-6 sm:p-7 flex flex-col justify-between transition-[border-color,background-color,box-shadow] duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="text-xs font-extrabold tabular-nums tracking-wider text-[#D97706]">
                      {item.number}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F4C45]/[0.06] text-[#0F4C45] transition-colors duration-300 group-hover:bg-[#0F4C45]/10">
                      <Icon className="w-4 h-4" aria-hidden={true} />
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold tracking-tight text-[#092E2A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#435B55] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#0F4C45]/8">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-bold text-[#0F4C45] hover:text-[#092E2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C45] focus-visible:ring-offset-2 rounded-md transition-colors"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
