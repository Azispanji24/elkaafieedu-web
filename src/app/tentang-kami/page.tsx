"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Compass,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import {
  CONTACT_INFO,
  GALLERY_ITEMS,
  TEAM_MEMBERS,
  VALIDATION_NOTES,
} from "@/data/elkaafieData";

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
          />

          {/* Profil & Pendekatan Lembaga */}
          <section className="py-14 sm:py-18 bg-[#F8FAF9]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0F4C45]">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Profil Lembaga</span>
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#092E2A] leading-tight">
                    Pendampingan Terstruktur dari Indonesia hingga Asrama Tujuan
                  </h2>
                  <p className="text-sm sm:text-base text-[#435B55] leading-relaxed">
                    El-Kaafie Center hadir untuk mendampingi siswa, santri, serta orang tua/wali
                    dalam mempersiapkan studi ke Timur Tengah secara terarah—mulai dari kelas
                    persiapan bahasa Arab berbasis kitab standar Markaz Tathwir, simulasi Ujian
                    Tahdid Mustawa dan Hadatsah Muadalah, hingga pemberkasan, visa, dan penempatan
                    di Mesir maupun Yordania.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="rounded-2xl bg-white border border-[#0F4C45]/12 p-4">
                      <BookOpen className="w-5 h-5 text-[#0F4C45] mb-2" aria-hidden="true" />
                      <h3 className="text-sm font-extrabold text-[#092E2A]">
                        Kurikulum Markaz Tathwir
                      </h3>
                      <p className="text-xs text-[#435B55] mt-1 leading-relaxed">
                        Menggunakan kitab standar resmi Mesir serta bank soal terbaru untuk
                        persiapan ujian masuk.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white border border-[#0F4C45]/12 p-4">
                      <ShieldCheck className="w-5 h-5 text-[#D97706] mb-2" aria-hidden="true" />
                      <h3 className="text-sm font-extrabold text-[#092E2A]">
                        Pendampingan Menyeluruh
                      </h3>
                      <p className="text-xs text-[#435B55] mt-1 leading-relaxed">
                        Asistensi dari konsultasi awal, penerjemahan berkas, pengurusan OIAA/visa,
                        hingga penjemputan di lokasi tujuan.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden bg-[#092E2A] shadow-lg border border-[#0F4C45]/10">
                    <Image
                      src="/images/gallery/Al-Azhar-University-Cairo-Egypt.jpg"
                      alt="Universitas Al-Azhar Kairo, Mesir"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#092E2A]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <p className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Kantor Pusat: {CONTACT_INFO.address}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visi, Misi & Sejarah (Placeholder Menunggu Konfirmasi Stakeholder) */}
              <div className="rounded-3xl bg-white border border-amber-300/70 p-6 sm:p-8 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Compass className="w-5 h-5 text-[#D97706]" aria-hidden="true" />
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#092E2A]">
                      Visi, Misi, Sejarah Berdiri &amp; Legalitas Lembaga
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-[11px] font-bold">
                    <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Menunggu Konfirmasi Stakeholder</span>
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#435B55] leading-relaxed">
                  {VALIDATION_NOTES.institutionalPending} Bagian ini disiapkan sebagai placeholder
                  struktur agar naskah resmi tidak dikarang sebelum persetujuan pimpinan.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-[#F8FAF9] border border-dashed border-[#0F4C45]/25 p-5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F4C45]">
                      Sejarah Berdiri
                    </p>
                    <p className="text-xs text-[#435B55] mt-2 leading-relaxed">
                      [Placeholder] Tahun berdiri dan kronologi pendirian El-Kaafie Center
                      menunggu konfirmasi resmi pemilik/pimpinan lembaga.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F8FAF9] border border-dashed border-[#0F4C45]/25 p-5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F4C45]">
                      Visi &amp; Misi Resmi
                    </p>
                    <p className="text-xs text-[#435B55] mt-2 leading-relaxed">
                      [Placeholder] Naskah Visi dan poin Misi resmi lembaga menunggu pengesahan
                      tertulis dari Direktur El-Kaafie Center.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F8FAF9] border border-dashed border-[#0F4C45]/25 p-5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F4C45]">
                      Legalitas &amp; SK Yayasan
                    </p>
                    <p className="text-xs text-[#435B55] mt-2 leading-relaxed">
                      [Placeholder] Nomor SK Kemenkumham / akta yayasan akan ditampilkan setelah
                      diverifikasi oleh tim administrasi.
                    </p>
                  </div>
                </div>
              </div>

              {/* Pembina & Tim Pengelola (Verified Data) */}
              <div className="space-y-6">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0F4C45]">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pembina &amp; Pengelola</span>
                  </span>
                  <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#092E2A]">
                    Tim Pembina &amp; Manajemen El-Kaafie Center
                  </h2>
                  <p className="mt-2 text-sm text-[#435B55]">
                    Dibina langsung oleh alumni Timur Tengah bersama tim pengajaran dan
                    pengembangan yang mendampingi peserta dari Indonesia hingga kampus tujuan.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TEAM_MEMBERS.map((member) => (
                    <article
                      key={member.id}
                      className="rounded-3xl bg-white border border-[#0F4C45]/12 overflow-hidden shadow-sm flex flex-col"
                    >
                      <div className="relative h-64 w-full bg-[#EAF3F0]">
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <span className="inline-block rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5 text-[11px] font-bold">
                            {member.role}
                          </span>
                          <h3 className="text-lg font-extrabold text-[#092E2A] mt-2">
                            {member.name}
                          </h3>
                          <p className="text-xs font-bold text-[#0F4C45] mt-0.5">
                            {member.credential}
                          </p>
                          <p className="text-xs sm:text-sm text-[#435B55] mt-3 leading-relaxed">
                            {member.bio}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Dokumentasi Kelembagaan */}
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#092E2A]">
                    Dokumentasi Pembinaan &amp; Kegiatan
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
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#092E2A]">
                    Ingin Berdiskusi Langsung dengan Tim Pembina?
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
