"use client";

import React from "react";
import Image from "next/image";
import { Award, GraduationCap, ShieldCheck, Quote, Check, ArrowRight } from "lucide-react";
import { TEAM_MEMBERS, CONTACT_INFO } from "@/data/elkaafieData";

export default function LeadershipSection() {
  const director = TEAM_MEMBERS.find((m) => m.id === "rizzaldy") ?? TEAM_MEMBERS[0];
  const supportTeam = TEAM_MEMBERS.filter((m) => m.id !== "rizzaldy");

  return (
    <section
      id="pembina"
      className="relative py-20 sm:py-24 bg-[#F6F4F0] border-y border-[#0F4C45]/10 overflow-hidden"
    >
      {/* Editorial Watermark Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.04]"
      >
        <span className="text-[13vw] font-serif font-black tracking-widest text-[#0F4C45] whitespace-nowrap">
          RIZZALDY WIWAHA
        </span>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D97706]">
            <Award className="w-3.5 h-3.5" />
            Pembina &amp; Tim Pengajar
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2421]">
            Dibimbing Langsung Oleh{" "}
            <span className="font-serif italic font-semibold text-[#0F4C45]">
              Alumni &amp; Pakar Timur Tengah
            </span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#0F2421]/70">
            Seluruh program El-Kaafie Center dibina langsung oleh alumni doktoral universitas
            terkemuka di Mesir bersama tim pengajaran dan administrasi profesional.
          </p>
        </div>

        {/* 3-Column Editorial Bento Spotlight (Stitch AI Inspired) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Bio & Credentials */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <div className="rounded-3xl bg-white border border-[#0F4C45]/10 p-6 shadow-md space-y-4">
              <span className="inline-block rounded-full bg-[#0F4C45]/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0F4C45]">
                Direktur &amp; Pembina
              </span>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F2421] leading-snug">
                {director.name}
              </h3>

              <p className="text-xs sm:text-sm text-[#0F2421]/75 leading-relaxed">
                {director.bio}
              </p>

              <div className="space-y-2 pt-1 text-xs font-bold text-[#0F4C45]">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 shrink-0 text-[#0F4C45]" />
                  <span>{director.credential}</span>
                </div>
                <div className="flex items-center gap-2 text-[#D97706]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Pembina Kurikulum Markaz Tathwir</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}?text=${encodeURIComponent(
                    "Assalamu'alaikum Admin El-Kaafie Center, saya ingin konsultasi program pembinaan bersama Dr. Rizzaldy."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#092E2A] text-white py-3 px-5 min-h-[44px] text-xs sm:text-sm font-bold transition-all"
                >
                  <span>Konsultasi dengan Tim Pembina</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Center: Cutout Portrait Centerpiece */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col items-center">
            <div className="relative w-full max-w-[320px] flex flex-col items-center group">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-[#0F4C45]/12 blur-2xl -z-10"
              />
              <div className="relative w-full aspect-[4/4.4] flex items-end justify-center">
                <Image
                  src="/images/team-rizzaldy-cutout.png"
                  alt={director.name}
                  width={1036}
                  height={1121}
                  className="w-full h-auto max-h-[380px] object-contain drop-shadow-xl transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#0F4C45]/12 shadow-md text-center">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#D97706]">
                  Pembina Sentral Santri
                </p>
                <p className="text-xs font-bold text-[#0F4C45]">
                  Mengawal Persiapan hingga Keberangkatan
                </p>
              </div>
            </div>
          </div>

          {/* Right: Pesan Pembina & Seal */}
          <div className="lg:col-span-4 order-3">
            <div className="rounded-3xl bg-white border border-[#0F4C45]/10 p-6 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <Quote className="w-7 h-7 text-[#D97706]" />
                <span className="rounded-full bg-amber-100 text-amber-800 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">
                  Pesan Pembina
                </span>
              </div>

              <p className="font-serif italic text-sm sm:text-base text-[#0F2421] leading-relaxed">
                &ldquo;Menuntut ilmu di Al-Azhar Mesir maupun Yordania dimulai dari niat yang
                lurus, kesiapan bahasa Arab yang kokoh, serta pendampingan yang terarah dari
                persiapan hingga tiba di kampus tujuan.&rdquo;
              </p>

              <div>
                <p className="text-xs font-extrabold text-[#0F4C45]">{director.name}</p>
                <p className="text-[11px] text-[#0F2421]/60">{director.role}</p>
              </div>

              <div className="rounded-2xl bg-[#F8FAF9] border border-[#0F4C45]/10 p-3.5 flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-[#D97706] text-white flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F4C45]">
                    Siap Berangkat
                  </p>
                  <p className="text-[11px] text-[#0F2421]/65">
                    Pendampingan pemberkasan OIAA, visa &amp; asrama
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Academic & Management Team */}
        <div className="mt-12 pt-8 border-t border-[#0F4C45]/10">
          <div className="text-center mb-6">
            <h3 className="text-lg font-extrabold text-[#0F2421]">
              Tim Pengajaran &amp; Manajemen El-Kaafie Center
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {supportTeam.map((member) => (
              <div
                key={member.id}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl bg-white border border-[#0F4C45]/10 p-5 shadow-sm"
              >
                <div className="relative h-24 w-20 rounded-xl overflow-hidden bg-[#F8FAF9] border border-[#0F4C45]/10 shrink-0">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D97706]">
                    <GraduationCap className="w-3.5 h-3.5" />
                    {member.credential}
                  </span>
                  <h4 className="text-base font-extrabold text-[#0F2421]">{member.name}</h4>
                  <p className="text-xs font-semibold text-[#0F4C45]">{member.role}</p>
                  <p className="text-xs text-[#0F2421]/70 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
