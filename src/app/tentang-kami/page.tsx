"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  Compass,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import Team from "@/components/ui/team-02";
import CircularImageCarousel, {
  GallerySlide,
} from "@/components/ui/circular-image-carousel";
import {
  CONTACT_INFO,
  GALLERY_ITEMS,
  TEAM_MEMBERS,
} from "@/data/elkaafieData";

const ABOUT_SLIDES: GallerySlide[] = [
  {
    src: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-10.jpeg",
    title: "Kelas Persiapan Bahasa Arab Tatap Muka",
    badge: "Kelas Markaz Tathwir",
    alt: "Suasana kelas persiapan bahasa Arab intensif El-Kaafie Center",
  },
  {
    src: "/images/gallery/Al-Azhar-University-Cairo-Egypt.jpg",
    title: "Universitas Al-Azhar Kairo, Mesir",
    badge: "Kairo, Mesir",
    alt: "Kampus bersejarah Universitas Al-Azhar di Kairo",
  },
  {
    src: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-8.jpeg",
    title: "Pelaksanaan Ujian Tahdid Mustawa & Dauroh",
    badge: "Ujian Resmi",
    alt: "Ujian Tahdid Mustawa dan evaluasi berkala santri",
  },
  {
    src: "/images/gallery/Students-of-Al-Azhar-Al-Sharif-in-Al-Moez-Street-in-Cairo-Egypt.jpg",
    title: "Kehidupan Akademik Santri di Kairo",
    badge: "Kehidupan Mahasiswa",
    alt: "Mahasiswa Indonesia di kawasan Al-Moez Kairo",
  },
  {
    src: "/images/gallery/20230603_091418-scaled.jpg",
    title: "Pembinaan Karakter & Kemandirian Santri",
    badge: "Bimbingan Pembina",
    alt: "Pembinaan langsung bersama asatidz alumni Timur Tengah",
  },
];

export default function TentangKamiPage() {
  const highlightsGallery = GALLERY_ITEMS.slice(0, 4);

  return (
    <SiteShell>
      {(onOpenRegister) => (
        <>
          <PageHeader
            breadcrumbs={[
              { label: "Beranda", href: "/" },
              { label: "Tentang Kami" },
            ]}
            eyebrow="Profil Lembaga"
            title="Tentang"
            titleAccent="El-Kaafie Center"
            description="Lembaga konseling, pembinaan bahasa Arab, serta pendampingan pra dan pasca keberangkatan studi ke Universitas Al-Azhar Kairo, Ma'had SMA Al-Azhar, dan universitas di Yordania."
            imageSrc="/images/hero/alazhar-editorial-bg.jpg"
            imageAlt="Arsitektur bersejarah Universitas Al-Azhar Kairo"
          />

          {/* Profil & Pendekatan Lembaga */}
          <section className="py-14 sm:py-20 bg-[#F8FAF9]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
              {/* Editorial Intro with Asymmetric Multi-Image Gallery (IKAPMI Bandung Style) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left Column: Narrative Copy */}
                <div className="lg:col-span-6 space-y-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0F4C45]">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Profil &amp; Dedikasi Lembaga</span>
                  </span>
                  
                  <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#092E2A] leading-tight">
                    Membuka Jalan Studi Berkualitas ke{" "}
                    <span className="font-serif italic font-semibold text-[#0F4C45]">
                      Universitas Al-Azhar &amp; Timur Tengah
                    </span>
                  </h2>

                  <p className="text-sm sm:text-base text-[#435B55] leading-relaxed">
                    El-Kaafie Center didirikan atas inisiatif para alumni Timur Tengah yang memahami secara mendalam tantangan nyata yang dihadapi calon santri dan mahasiswa Indonesia—mulai dari kesiapan bahasa Arab akademik, regulasi pemberkasan, hingga adaptasi sosial di negeri perantauan.
                  </p>

                  <p className="text-sm sm:text-base text-[#435B55] leading-relaxed">
                    Kami hadir bukan sekadar sebagai penyedia informasi, melainkan mitra belajar dan pembimbing terpercaya bagi santri dan keluarga. Dengan pendekatan kurikulum Markaz Tathwir Kairo serta pembinaan langsung para asatidz berpengalaman, setiap peserta dipersiapkan secara matang sebelum menempuh Ujian Tahdid Mustawa dan melangkah ke gerbang perguruan tinggi impian.
                  </p>

                  {/* 2 Quick Highlight Badges */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                    <div className="rounded-2xl bg-white border border-[#0F4C45]/12 p-4 shadow-sm">
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <BookOpen className="w-4 h-4 text-[#0F4C45]" aria-hidden="true" />
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#092E2A]">
                          Standar Markaz Tathwir
                        </h3>
                      </div>
                      <p className="text-xs text-[#435B55] leading-relaxed">
                        Mengacu pada kitab resmi dan bank soal terbaru untuk persiapan ujian masuk Al-Azhar.
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white border border-[#0F4C45]/12 p-4 shadow-sm">
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#092E2A]">
                          Pendampingan Nyata
                        </h3>
                      </div>
                      <p className="text-xs text-[#435B55] leading-relaxed">
                        Bimbingan komprehensif mulai dari tanah air hingga penempatan asrama di Kairo dan Amman.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: 3D Circular Image Gallery (Images slide on click/autoplay, while left narrative stays fixed) */}
                <div className="lg:col-span-6 relative flex flex-col items-center">
                  <CircularImageCarousel
                    slides={ABOUT_SLIDES}
                    autoplay={true}
                    autoplayIntervalMs={4500}
                    className="w-full"
                  />

                  {/* Trust Pill beneath the carousel */}
                  <div className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-white border border-[#0F4C45]/15 px-4 py-2 shadow-sm text-xs text-[#092E2A]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0F4C45] text-amber-300 text-[10px] font-bold">
                      ★
                    </span>
                    <span className="font-bold">100% Alumni Timur Tengah</span>
                    <span className="text-[#435B55]">• Mendampingi Setiap Tahap Studi</span>
                  </div>
                </div>
              </div>

              {/* Tiga Pilar Komitmen Lembaga (Clean & Dignified, No AI Slop) */}
              <div className="pt-6 sm:pt-10">
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="inline-block rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F4C45]">
                    Pilar Layanan
                  </span>
                  <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#092E2A]">
                    Komitmen Kami untuk Masa Depan Santri
                  </h3>
                  <p className="mt-2 text-sm text-[#435B55]">
                    Nilai dan landasan kerja yang kami pegang teguh dalam setiap program pendampingan.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="rounded-2xl bg-white border border-[#0F4C45]/12 p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#0F4C45]/10 text-[#0F4C45] flex items-center justify-center mb-4">
                        <BookOpen className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h4 className="text-base font-extrabold text-[#092E2A]">
                        Pengajaran Bahasa Standar Kairo
                      </h4>
                      <p className="text-xs sm:text-sm text-[#435B55] mt-2.5 leading-relaxed">
                        Materi dirancang berbasis kurikulum Markaz Tathwir dengan fokus pada penguasaan tata bahasa, pemahaman naskah klasik, serta latihan simulasi soal ujian resmi.
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#0F4C45]/8 text-xs font-semibold text-[#0F4C45]">
                      Fokus Kesiapan Akademik
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white border border-[#0F4C45]/12 p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#D97706] flex items-center justify-center mb-4">
                        <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h4 className="text-base font-extrabold text-[#092E2A]">
                        Transparansi &amp; Integritas Dokumen
                      </h4>
                      <p className="text-xs sm:text-sm text-[#435B55] mt-2.5 leading-relaxed">
                        Kami membimbing alur administrasi resmi—mulai dari legalisasi Kemenag, Kemlu, Kemenkumham hingga kedutaan—dengan keterbukaan informasi dan tanpa janji kelulusan instan.
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#0F4C45]/8 text-xs font-semibold text-[#D97706]">
                      Amanah &amp; Akuntabel
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white border border-[#0F4C45]/12 p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#0F4C45]/10 text-[#0F4C45] flex items-center justify-center mb-4">
                        <Compass className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h4 className="text-base font-extrabold text-[#092E2A]">
                        Jejaring Pendamping di Mesir &amp; Yordania
                      </h4>
                      <p className="text-xs sm:text-sm text-[#435B55] mt-2.5 leading-relaxed">
                        Santri disambut langsung di bandara tujuan, dibantu orientasi lingkungan kampus, serta didampingi dalam pemilihan tempat tinggal yang kondusif bagi kelancaran studi.
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#0F4C45]/8 text-xs font-semibold text-[#0F4C45]">
                      Dukungan Nyata di Lapangan
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Pembina & Tim Pengelola (Full-width seperti Beranda) */}
          <Team
            id="tim"
            badgeText="Tim Pembina & Manajemen"
            title={
              <>
                Tim Pembina &amp;{" "}
                <span className="font-serif italic font-normal text-emerald-200">
                  Manajemen.
                </span>
              </>
            }
            subtitle="Dibina langsung oleh alumni Timur Tengah bersama tim pengajaran dan pengembangan yang mendampingi peserta dari Indonesia hingga kampus tujuan."
            onOpenRegister={() => onOpenRegister()}
          />

          <section className="py-14 sm:py-18 bg-[#F8FAF9]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14">
              {/* Dokumentasi Kelembagaan */}
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#092E2A]">
                    Dokumentasi Pembinaan &amp;{" "}
                    <span className="font-serif italic font-semibold text-[#0F4C45]">
                      Kegiatan
                    </span>
                  </h2>
                  <Link
                    href="/galeri"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F4C45] hover:underline"
                  >
                    <span>Buka Galeri Lengkap</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {highlightsGallery.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-white border border-[#0F4C45]/10 overflow-hidden shadow-sm"
                    >
                      <div className="relative h-40 w-full bg-[#092E2A]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="p-3">
                        <p className="text-xs font-bold text-[#092E2A] line-clamp-1">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Konsultasi CTA */}
              <div className="rounded-3xl bg-white border border-[#0F4C45]/12 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#092E2A]">
                    Ingin Berdiskusi Langsung dengan{" "}
                    <span className="font-serif italic font-semibold text-[#0F4C45]">
                      Tim Pembina?
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#435B55] mt-1">
                    Jadwalkan konsultasi rencana studi atau ajukan pertanyaan seputar jalur masuk
                    Al-Azhar dan Yordania.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenRegister()}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#092E2A] text-white px-5 py-3 min-h-[46px] text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Daftar Konsultasi</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <Link
                    href="/kontak"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0F4C45]/20 bg-white hover:bg-[#F1F7F5] text-[#0F4C45] px-5 py-3 min-h-[46px] text-sm font-bold transition-colors"
                  >
                    <span>Halaman Kontak</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </SiteShell>
  );
}
