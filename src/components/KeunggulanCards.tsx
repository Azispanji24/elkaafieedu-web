"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Laptop, Route } from "lucide-react";
import ScrollReveal, { ScrollStaggerGroup, ScrollStaggerItem } from "@/components/ScrollReveal";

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
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-[#F8FAF9] border-y border-[#0F4C45]/10"
      aria-labelledby="why-elkaafie-heading"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. Base Static Dot Matrix Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(15, 76, 69, 0.2) 1.2px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      {/* 2. Interactive Cursor Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0.4,
          background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(15, 76, 69, 0.09) 0%, rgba(217, 119, 6, 0.04) 45%, transparent 75%)`,
        }}
        aria-hidden="true"
      />

      {/* 3. High-Intensity Emerald Dots Masked to Cursor Radius */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-200"
        style={{
          opacity: isHovered ? 0.85 : 0,
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #0F4C45 1.8px, transparent 0)",
          backgroundSize: "28px 28px",
          maskImage: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between items-center lg:items-start text-center lg:text-left gap-4 sm:gap-5 mb-8 sm:mb-12">
            <div className="max-w-2xl w-full text-center lg:text-left">
              <h2
                id="why-elkaafie-heading"
                className="text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#092E2A] leading-tight text-center lg:text-left"
              >
                Mengapa{" "}
                <span className="font-serif italic font-normal text-[#0F4C45]">
                  El-Kaafie Center?
                </span>
              </h2>
              <p className="mt-2.5 sm:mt-3 text-xs sm:text-base text-[#435B55] leading-relaxed text-center lg:text-left">
                Pendampingan yang terarah untuk membantu Anda mempersiapkan langkah
                menuju pendidikan di Timur Tengah.
              </p>
            </div>

            {onOpenRegister && (
              <button
                type="button"
                onClick={() => onOpenRegister()}
                className="self-center lg:self-auto inline-flex items-center gap-2 rounded-full border border-[#0F4C45]/20 bg-white hover:bg-[#F1F7F5] text-[#0F4C45] px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0"
              >
                <span>Konsultasi Jalur Studi</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </ScrollReveal>

        {/* 4 Editorial Benefit Cards with Subtle Border Shimmer */}
        <ScrollStaggerGroup className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 sm:gap-5 items-stretch">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <ScrollStaggerItem key={item.number} className="h-full">
                <article className="editorial-shimmer-card group relative h-full rounded-2xl bg-white border border-[#0F4C45]/12 p-4 sm:p-7 flex flex-col justify-between transition-[border-color,background-color,box-shadow] duration-300">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2.5 sm:mb-5">
                      <span className="text-xs font-extrabold tabular-nums tracking-wider text-[#D97706]">
                        {item.number}
                      </span>
                      <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-[#0F4C45]/[0.06] text-[#0F4C45] transition-colors duration-300 group-hover:bg-[#0F4C45]/10">
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden={true} />
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-[#092E2A] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm text-[#435B55] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-3.5 sm:mt-5 pt-2.5 sm:pt-4 border-t border-[#0F4C45]/8">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 min-h-[36px] sm:min-h-[44px] text-xs font-bold text-[#0F4C45] hover:text-[#092E2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C45] focus-visible:ring-offset-2 rounded-md transition-colors"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </ScrollStaggerItem>
            );
          })}
        </ScrollStaggerGroup>
      </div>
    </section>
  );
}
