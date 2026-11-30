"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone, ArrowUpRight, MessageCircle } from "lucide-react";
import { CONTACT_INFO, PROGRAMS } from "@/data/elkaafieData";
import { ScrollReveal } from "@/components/ScrollReveal";

interface FooterProps {
  onOpenRegister: (programId?: string) => void;
}

export default function Footer({ onOpenRegister }: FooterProps) {
  return (
    <>
      {/* Pre-Footer Conversion Banner */}
      <section className="py-10 sm:py-16 bg-[#F8FAF9]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal direction="up">
            <div className="rounded-3xl bg-[#0F4C45] text-white p-6 sm:p-12 flex flex-col lg:flex-row items-center lg:items-center justify-between text-center lg:text-left gap-5 sm:gap-6 shadow-xl relative overflow-hidden">
              <div className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-amber-400/15 blur-2xl" />
              <div className="max-w-2xl relative">
                <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                  Mulai Rencanakan Studi ke Timur Tengah.
                </h2>
                <p className="mt-2 text-xs sm:text-base text-emerald-100/85 leading-relaxed">
                  Masih bingung menentukan jalur studi yang tepat? Diskusikan rencana pendidikanmu
                  bersama tim El-Kaafie Center.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 relative shrink-0 w-full lg:w-auto">
                <Link
                  href="/kontak"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#092E2A] px-5 py-3 min-h-[44px] sm:min-h-[48px] text-xs sm:text-sm font-extrabold shadow-md transition-all text-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Konsultasi Rencana Studi</span>
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenRegister()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3 min-h-[44px] sm:min-h-[48px] text-xs sm:text-sm font-bold transition-all cursor-pointer text-center"
                >
                  <span>Daftar Program</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Main 4-Column Footer */}
      <footer className="bg-[#092E2A] text-white pt-10 sm:pt-16 pb-20 sm:pb-24 border-t border-emerald-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-10 pb-8 sm:pb-12 border-b border-white/10">
            {/* Brand */}
            <div className="lg:col-span-4 space-y-3 sm:space-y-4">
              <Link href="/" className="inline-block transition-opacity hover:opacity-90">
                <Image
                  src="/images/logo-elkaafie-white.png"
                  alt="El-Kaafie Center - Konsultan Pendidikan Timur Tengah"
                  width={260}
                  height={130}
                  className="h-11 sm:h-16 w-auto object-contain"
                />
              </Link>
              <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed">
                Lembaga konseling, pembinaan bahasa Arab, persiapan pra dan pasca keberangkatan,
                serta pendampingan studi ke Universitas Al-Azhar Kairo dan Yordania.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-2 sm:space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Tautan Cepat
              </p>
              <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-emerald-100/80">
                <li><Link href="/" className="inline-flex items-center py-1 sm:py-0 min-h-[32px] sm:min-h-0 hover:text-white transition-colors">Beranda</Link></li>
                <li><Link href="/program" className="inline-flex items-center py-1 sm:py-0 min-h-[32px] sm:min-h-0 hover:text-white transition-colors">Program</Link></li>
                <li><Link href="/tentang-kami" className="inline-flex items-center py-1 sm:py-0 min-h-[32px] sm:min-h-0 hover:text-white transition-colors">Tentang Kami</Link></li>
                <li><Link href="/galeri" className="inline-flex items-center py-1 sm:py-0 min-h-[32px] sm:min-h-0 hover:text-white transition-colors">Galeri</Link></li>
                <li><Link href="/artikel" className="inline-flex items-center py-1 sm:py-0 min-h-[32px] sm:min-h-0 hover:text-white transition-colors">Artikel</Link></li>
                <li><Link href="/kontak" className="inline-flex items-center py-1 sm:py-0 min-h-[32px] sm:min-h-0 hover:text-white transition-colors">Kontak</Link></li>
              </ul>
            </div>

            {/* Programs */}
            <div className="lg:col-span-3 space-y-2 sm:space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Program Utama
              </p>
              <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-emerald-100/80">
                {PROGRAMS.map((p) => (
                  <li key={p.id}>
                    <Link href={`/program/${p.slug}`} className="inline-flex items-center py-1 sm:py-0 min-h-[32px] sm:min-h-0 hover:text-white transition-colors">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Office */}
            <div className="lg:col-span-3 space-y-2 sm:space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Kontak &amp; Kantor
              </p>
              <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-emerald-100/80">
                <li>
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-white transition-colors py-0.5"
                  >
                    <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>{CONTACT_INFO.whatsappPrimaryDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappSecondary}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-white transition-colors py-0.5"
                  >
                    <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>{CONTACT_INFO.whatsappSecondaryDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.emailPrimary}`}
                    className="flex items-center gap-2 hover:text-white transition-colors py-0.5"
                  >
                    <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>{CONTACT_INFO.emailPrimary}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2 pt-0.5">
                  <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span className="leading-snug">{CONTACT_INFO.address}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-5 pb-20 sm:pb-12 lg:pb-0 lg:pr-56 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-2 sm:gap-3 text-xs text-emerald-200/60">
            <p>© 2026 El-Kaafie Center. Seluruh hak cipta dilindungi.</p>
            <p>Konsultan Pendidikan Timur Tengah — Bandung, Jawa Barat</p>
          </div>
        </div>
      </footer>

      {/* Persistent Contextual Floating WhatsApp Widget */}
      <a
        href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}?text=${encodeURIComponent(
          "Assalamu'alaikum Admin El-Kaafie Center, saya ingin bertanya mengenai pendaftaran."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp El-Kaafie Center"
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-4 sm:bottom-5 sm:right-5 z-40 flex items-center justify-center gap-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white h-12 w-12 lg:h-auto lg:w-auto lg:px-4 lg:py-3 shadow-[0_12px_30px_-6px_rgba(5,150,105,0.6)] hover:scale-105 transition-all"
      >
        <MessageCircle className="w-5 h-5 fill-white/15 shrink-0" />
        <span className="hidden lg:inline text-xs font-bold">Butuh Bantuan? Chat Admin</span>
      </a>
    </>
  );
}
