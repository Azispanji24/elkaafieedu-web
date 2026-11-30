"use client";

import React from "react";
import Image from "next/image";

export interface TeamPhoniMember {
  id: string;
  tag: string;
  name: string;
  credential?: string;
  bio: string;
  image: string;
}

export const DEFAULT_TEAM_PHONI: TeamPhoniMember[] = [
  {
    id: "rizzaldy",
    tag: "DIREKTUR & PEMBINA AKADEMIK",
    name: "Dr. H. Rizzaldy S. W., Lc., M.Hum.",
    credential: "Alumni S3 Mesir & Al-Azhar Kairo",
    bio: "Membina langsung kurikulum persiapan bahasa Arab, materi seleksi Hadatsah Muadalah, dan legalitas santri ke Al-Azhar Mesir & Yordania.",
    image: "/images/team-rizzaldy.png",
  },
  {
    id: "aldi",
    tag: "MANAGER PENGAJARAN",
    name: "Aldi Ramdani, M.Pd.",
    credential: "Koordinator Kurikulum Markaz Tathwir",
    bio: "Mengelola standar pengajaran kitab resmi Mesir, evaluasi tryout berkala, serta pendampingan intensif kaidah Nahwu-Sharaf dan Tahdid Mustawa.",
    image: "/images/team-aldi.png",
  },
  {
    id: "rima",
    tag: "MANAGER PENGEMBANGAN",
    name: "Rima Amalia Syafitri, A.Md., APS.",
    credential: "Administrasi & Layanan Santriwati",
    bio: "Mengkoordinasikan layanan konsultasi wali santri, administrasi pendaftaran, pemberkasan visa kedutaan, serta asrama santriwati.",
    image: "/images/team-rima.png",
  },
  {
    id: "lapangan",
    tag: "PENDAMPING LAPANGAN",
    name: "Tim Kairo & Amman",
    credential: "Penjemputan Bandara & Asrama",
    bio: "Tim resmi El-Kaafie di Timur Tengah yang siaga menjemput santri di bandara kedatangan, mendampingi ke asrama, hingga orientasi kampus.",
    image: "/images/gallery/IMG-20251020-WA0031-scaled.jpg",
  },
];

interface TeamPhoniSectionProps {
  id?: string;
  tag?: string;
  countTag?: string;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  actionTag?: string;
  actionHref?: string;
  onActionClick?: () => void;
  members?: TeamPhoniMember[];
  className?: string;
  containerClassName?: string;
  onSelectMember?: (member: TeamPhoniMember) => void;
}

export function TeamPhoniSection({
  id = "pembina",
  tag = "THE TEAM",
  countTag = "04",
  title,
  subtitle,
  actionTag = "[ KONSULTASI PEMBINA ↗ ]",
  actionHref = "https://wa.me/6281227593377?text=Halo%20Admin%20El-Kaafie,%20saya%20ingin%20konsultasi%20dengan%20tim%20pembina",
  onActionClick,
  members = DEFAULT_TEAM_PHONI,
  className = "",
  containerClassName = "",
  onSelectMember,
}: TeamPhoniSectionProps) {
  return (
    <section
      id={id}
      className={`relative py-16 sm:py-24 bg-[#FBFBFA] border-y border-[#0F4C45]/8 text-left ${className}`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName}`}
      >
        {/* Top meta tags */}
        <div className="flex items-center justify-between text-xs font-mono font-medium tracking-widest text-[#0F4C45]/70 uppercase">
          <span>[ {tag} ]</span>
          <span>[ {countTag} ]</span>
        </div>

        {/* Header row */}
        <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 sm:pb-14">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#092E2A] tracking-tight leading-[1.15]">
              {title || (
                <>
                  Dibimbing langsung
                  <br />
                  oleh{" "}
                  <span className="font-serif italic font-semibold text-[#0F4C45]">
                    Para Pembina.
                  </span>
                </>
              )}
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#435B55] max-w-xl leading-relaxed">
              {subtitle ||
                "Alumni Timur Tengah dan praktisi pendidikan yang mendampingi santri dari masa persiapan di Indonesia hingga tiba di asrama Kairo & Amman."}
            </p>
          </div>

          <div className="shrink-0">
            {onActionClick ? (
              <button
                type="button"
                onClick={onActionClick}
                className="font-mono text-xs font-bold tracking-wider text-[#D97706] hover:text-[#B45309] uppercase transition-colors"
              >
                {actionTag}
              </button>
            ) : (
              <a
                href={actionHref}
                target={actionHref.startsWith("http") ? "_blank" : undefined}
                rel={
                  actionHref.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="font-mono text-xs font-bold tracking-wider text-[#D97706] hover:text-[#B45309] uppercase transition-colors"
              >
                {actionTag}
              </a>
            )}
          </div>
        </div>

        {/* Interlocking 4-Column Grid */}
        <div className="relative">
          {/* Subtle brand orange indicator dot matching reference screenshot */}
          <div
            className="hidden xl:block absolute -left-8 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#EA580C]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 items-stretch">
            {members.map((member, idx) => {
              // Alternating checkerboard pattern:
              // Even columns (0, 2): Photo on top, Text Card on bottom
              // Odd columns (1, 3): Text Card on top, Photo on bottom
              // On mobile (<sm), Photo always renders first for clear visual pairing
              const isEvenColumn = idx % 2 === 0;

              return (
                <div
                  key={member.id}
                  className="flex flex-col gap-4 sm:gap-5 lg:gap-6"
                >
                  {/* Photo Block */}
                  <div
                    onClick={() => onSelectMember?.(member)}
                    className={`relative rounded-3xl overflow-hidden bg-[#E7EFEA] border border-[#0F4C45]/10 shadow-[0_2px_12px_rgba(0,0,0,0.03)] h-[280px] sm:h-[300px] lg:h-[320px] group ${
                      onSelectMember ? "cursor-pointer" : ""
                    } ${
                      isEvenColumn
                        ? "order-1"
                        : "order-1 sm:order-2"
                    }`}
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Text Card Block */}
                  <div
                    onClick={() => onSelectMember?.(member)}
                    className={`rounded-3xl bg-white p-6 sm:p-7 border border-[#0F4C45]/12 shadow-[0_2px_16px_rgba(0,0,0,0.03)] flex flex-col justify-between h-[280px] sm:h-[300px] lg:h-[320px] transition-all duration-300 hover:shadow-lg hover:border-[#0F4C45]/25 hover:-translate-y-0.5 ${
                      onSelectMember ? "cursor-pointer" : ""
                    } ${
                      isEvenColumn
                        ? "order-2"
                        : "order-2 sm:order-1"
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-wider text-neutral-400 uppercase block">
                        [ {member.tag} ]
                      </span>
                    </div>

                    <div>
                      <h3 className="font-extrabold text-[#092E2A] text-base sm:text-lg tracking-tight uppercase leading-snug">
                        {member.name}
                      </h3>
                      {member.credential && (
                        <p className="text-xs font-semibold text-[#0F4C45] mt-1">
                          {member.credential}
                        </p>
                      )}
                      <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed mt-2.5 line-clamp-4">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
