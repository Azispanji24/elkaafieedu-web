"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  MapPin,
  ArrowUpRight,
  Sparkles,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { PROGRAMS, CONTACT_INFO } from "@/data/elkaafieData";

interface ProgramShowcaseProps {
  onOpenRegister: (programId?: string) => void;
}

export default function ProgramShowcase({ onOpenRegister }: ProgramShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(PROGRAMS[0].id);
  const activeProgram = PROGRAMS.find((p) => p.id === activeId) ?? PROGRAMS[0];

  return (
    <section id="program" className="py-20 sm:py-24 bg-[#F2F4F3]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-block rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D97706]">
            Kurikulum Resmi &amp; Terarah
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2421]">
            Temukan{" "}
            <span className="font-serif italic font-semibold text-[#0F4C45]">
              Jalur Studi
            </span>{" "}
            Timur Tengah Anda
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#0F2421]/70">
            Pilihan pembinaan komprehensif yang disesuaikan dengan jenjang pendidikan, target
            kampus, dan kesiapan berkas calon mahasiswa.
          </p>
        </div>

        {/* Interactive Sliding Pill Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-10">
          {PROGRAMS.map((prog) => {
            const isActive = prog.id === activeId;
            return (
              <button
                key={prog.id}
                type="button"
                onClick={() => setActiveId(prog.id)}
                className={`relative px-4 sm:px-5 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  isActive ? "text-white" : "text-[#0F2421]/75 hover:text-[#0F4C45] bg-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProgramTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0F4C45] shadow-md"
                  />
                )}
                <span className="relative z-10">{prog.title}</span>
              </button>
            );
          })}
        </div>

        {/* Stitch-Inspired 8:4 Split Program Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProgram.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* Left 8-Col Main Detail Card */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-[#0F4C45]/10 p-6 sm:p-8 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-800 px-3 py-1 text-xs font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      {activeProgram.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F6F5] border border-[#0F4C45]/12 px-3 py-1 text-xs font-semibold text-[#0F4C45]">
                      <MapPin className="w-3.5 h-3.5" />
                      {activeProgram.country}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#0F4C45]">
                      {activeProgram.price}
                    </span>
                    <span className="block text-[11px] font-semibold text-[#0F2421]/60">
                      {activeProgram.priceNote}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F2421]">
                  {activeProgram.title}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-[#0F4C45] mt-1">
                  {activeProgram.subtitle}
                </p>
                <p className="text-sm sm:text-base text-[#0F2421]/75 leading-relaxed mt-3">
                  {activeProgram.description}
                </p>

                {/* 2-Column Highlights & Facilities */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-[#0F4C45]/10">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706] mb-3">
                      Keunggulan Program
                    </p>
                    <ul className="space-y-2.5">
                      {activeProgram.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#0F2421]/85">
                          <CheckCircle2 className="w-4 h-4 text-[#0F4C45] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706] mb-3">
                      {activeProgram.includesTitle}
                    </p>
                    <ul className="space-y-2">
                      {activeProgram.includes.map((inc, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#0F2421]/80">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#D97706] mt-1.5 shrink-0" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#0F4C45]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0F2421]/75">
                  <Clock className="w-4 h-4 text-[#0F4C45] shrink-0" />
                  <span>{activeProgram.duration}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href={`/program/${activeProgram.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#0F4C45]/20 bg-white hover:bg-[#F2F6F5] text-[#0F4C45] px-5 py-3 min-h-[44px] text-sm font-bold transition-all"
                  >
                    <span>Pelajari Program</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenRegister(activeProgram.id)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#092E2A] text-white px-6 py-3 min-h-[44px] text-sm font-bold shadow-sm hover:shadow-md transition-all cursor-pointer"
                  >
                    <span>Daftar {activeProgram.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right 4-Col Side Visual & Consultation Card */}
            <div className="lg:col-span-4 rounded-3xl overflow-hidden shadow-md bg-white border border-[#0F4C45]/10 flex flex-col">
              <div className="relative h-52 w-full bg-[#092E2A]">
                <Image
                  src={activeProgram.image}
                  alt={activeProgram.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092E2A]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                    Pendampingan Resmi
                  </span>
                  <h4 className="text-lg font-extrabold leading-snug">
                    Terarah &amp; Terpercaya
                  </h4>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#0F4C45] text-xs font-extrabold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-[#D97706]" />
                    <span>Bimbingan Alumni Timur Tengah</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#0F2421]/75 leading-relaxed">
                    Seluruh program dibina langsung oleh{" "}
                    <strong className="text-[#0F2421]">Dr. H. Rizzaldy Satria Wiwaha, Lc., M.Hum.</strong>{" "}
                    beserta tim pengajar &amp; administrasi profesional di Bandung dan negara tujuan.
                  </p>
                </div>

                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}?text=${encodeURIComponent(
                    `Assalamu'alaikum Admin El-Kaafie Center, saya ingin konsultasi gratis mengenai ${activeProgram.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-[#F8FAF9] hover:bg-[#0F4C45]/5 border border-[#0F4C45]/15 flex items-center gap-3 transition-colors min-h-[44px]"
                >
                  <div className="h-10 w-10 rounded-full bg-amber-100 text-[#D97706] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-[#0F4C45]">
                      Konsultasi Gratis Calon Wali
                    </p>
                    <p className="text-[11px] text-[#0F2421]/65">
                      Diskusikan rencana studi via WhatsApp Admin
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 text-center">
          <Link
            href="/program"
            className="inline-flex items-center gap-2 rounded-full bg-white border border-[#0F4C45]/18 hover:border-[#0F4C45] px-6 py-3 min-h-[44px] text-sm font-bold text-[#0F4C45] shadow-sm transition-all"
          >
            <span>Lihat Semua Program &amp; Rincian Lengkap</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
