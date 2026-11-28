"use client";

import React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, MessageCircle, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export interface TeamMemberItem {
  name: string;
  role: string;
  credential?: string;
  bio?: string;
  image: string;
  whatsappText?: string;
}

export const ELKAAFIE_TEAM: TeamMemberItem[] = [
  {
    name: "Dr. H. Rizzaldy S. W., Lc., M.Hum.",
    role: "Direktur & Pembina Utama",
    credential: "Alumni S3 Mesir & Al-Azhar Kairo",
    bio: "Membina langsung kurikulum persiapan bahasa Arab, materi seleksi Hadatsah Muadalah, dan legalitas santri ke Al-Azhar Mesir & Yordania.",
    image: "/images/team-rizzaldy.png",
    whatsappText: "Halo Admin El-Kaafie, saya ingin konsultasi dengan Dr. H. Rizzaldy Satria Wiwaha.",
  },
  {
    name: "Aldi Ramdani, M.Pd.",
    role: "Manager Pengajaran",
    credential: "Koordinator Kurikulum Markaz Tathwir",
    bio: "Mengelola standar pengajaran kitab resmi Mesir, tryout berkala, serta pendampingan intensif kaidah Nahwu-Sharaf dan Tahdid Mustawa.",
    image: "/images/team-aldi.png",
    whatsappText: "Halo Admin El-Kaafie, saya ingin konsultasi kurikulum pengajaran dengan Ustadz Aldi Ramdani.",
  },
  {
    name: "Rima Amalia Syafitri, A.Md., APS.",
    role: "Manager Pengembangan",
    credential: "Administrasi & Layanan Santriwati",
    bio: "Mengkoordinasikan layanan konsultasi wali santri, administrasi pendaftaran, pemberkasan visa kedutaan, serta asrama santriwati.",
    image: "/images/team-rima.png",
    whatsappText: "Halo Admin El-Kaafie, saya ingin konsultasi pendaftaran santriwati dengan Ustadzah Rima Amalia.",
  },
  {
    name: "Tim Kairo & Amman",
    role: "Pendamping Lapangan",
    credential: "Penjemputan Bandara & Asrama",
    bio: "Tim resmi El-Kaafie di Timur Tengah yang siaga menjemput santri di bandara kedatangan, mendampingi ke asrama, hingga orientasi kampus.",
    image: "/images/gallery/IMG-20251020-WA0031-scaled.jpg",
    whatsappText: "Halo Admin El-Kaafie, saya ingin info terkait tim pendampingan lapangan Kairo & Amman.",
  },
];

interface TeamProps {
  id?: string;
  badgeText?: string;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  members?: TeamMemberItem[];
  className?: string;
  onOpenRegister?: () => void;
  onSelectMember?: (member: TeamMemberItem) => void;
}

export default function Team({
  id = "pembina",
  badgeText = "Dewan Pembina",
  title = "Dibimbing langsung oleh Para Pembina.",
  subtitle = "Alumni Timur Tengah yang mendampingi santri dari persiapan di Indonesia hingga tiba di asrama Kairo & Amman.",
  members = ELKAAFIE_TEAM,
  className = "",
  onOpenRegister,
  onSelectMember,
}: TeamProps) {
  return (
    <section id={id} className={`py-16 sm:py-20 lg:py-24 bg-transparent text-left ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-12 sm:gap-16">
          {/* Section Header */}
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            className="max-w-2xl mx-auto flex flex-col items-center justify-center text-center gap-3.5"
          >
            <Badge
              variant="outline"
              className="px-3.5 py-1 text-xs font-bold uppercase tracking-wider border-[#0F4C45]/30 text-[#0F4C45] bg-[#0F4C45]/5 rounded-full"
            >
              {badgeText}
            </Badge>

            <div className="flex flex-col items-center justify-center gap-3">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#092E2A] leading-tight">
                {title}
              </h2>
              <p className="text-sm sm:text-base font-normal text-slate-600 max-w-xl leading-relaxed">
                {subtitle}
              </p>
            </div>
          </motion.div>

          {/* Team Cards Grid wrapped in consistent brand green boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full items-stretch">
            {members.map((member, index) => {
              const waLink = `https://wa.me/6281227593377?text=${encodeURIComponent(
                member.whatsappText || `Halo Admin El-Kaafie, saya ingin konsultasi dengan ${member.name}.`
              )}`;

              return (
                <motion.div
                  key={index}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.1,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className="group flex flex-col justify-between rounded-3xl border-2 border-[#0F4C45]/20 bg-white p-4 sm:p-5 shadow-sm hover:shadow-xl hover:border-[#0F4C45] transition-all duration-300"
                >
                  {/* Photo with hover overlay */}
                  <div>
                    <div className="relative w-full h-72 sm:h-80 overflow-hidden rounded-2xl bg-[#EAF3F0] border border-[#0F4C45]/10">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#0F4C45]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 bg-white text-[#0F4C45] px-3.5 py-2 rounded-full font-bold text-xs shadow-md hover:bg-[#F2F7F5] transition-transform duration-200 active:scale-95"
                          aria-label={`Konsultasi dengan ${member.name}`}
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-[#0F4C45]" />
                          <span>Konsultasi</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Member Details */}
                    <div className="flex flex-col gap-1 mt-4">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F4C45]">
                        {member.role}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#092E2A] leading-snug">
                        {member.name}
                      </h3>
                      {member.credential && (
                        <p className="text-xs font-semibold text-[#527a71]">
                          {member.credential}
                        </p>
                      )}
                      {member.bio && (
                        <p className="text-xs sm:text-[13px] font-normal text-slate-600 mt-2 leading-relaxed line-clamp-3">
                          {member.bio}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Card Bottom: Quick Consultation Link */}
                  <div className="pt-4 mt-4 border-t border-[#0F4C45]/10 flex items-center justify-between">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F4C45] hover:text-[#092E2A] transition-colors"
                    >
                      <span>Tanya via WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
