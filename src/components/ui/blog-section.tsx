"use client";

import React from "react";
import Link from "next/link";
import { LazyImage } from "./lazy-image";
import { cn } from "@/lib/utils";

export interface BlogPost {
  title: string;
  slug: string;
  description: string;
  image: string;
  createdAt: string;
  author: string;
  readTime: string;
  category?: string;
  onClick?: (e: React.MouseEvent) => void;
}

export const DEFAULT_BLOGS: BlogPost[] = [
  {
    title: "Panduan Lengkap Ujian Tahdid Mustawa Markaz Tathwir 2025",
    slug: "/artikel/apa-itu-ujian-tahdid-mustawa",
    description:
      "Ujian penentuan tingkat kemampuan bahasa Arab resmi Al-Azhar sebelum memulai perkuliahan. Simak alur, tipe materi soal nahwu-sharaf, dan tips kelulusan.",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-10.jpeg",
    createdAt: "2025-08-25",
    author: "Ust. M. Raihan, Lc.",
    readTime: "7 min read",
    category: "Akademik Al-Azhar",
  },
  {
    title: "Strategi Sukses Ujian Hadatsah Muadalah untuk Santri Pondok",
    slug: "/artikel/lulus-ujian-hadatsah-muadalah",
    description:
      "Persiapan penyetaraan ijazah madrasah dan pesantren agar diakui secara legal oleh Majlis A'la Al-Azhar Mesir dan Kementerian Luar Negeri.",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-8.jpeg",
    createdAt: "2025-07-14",
    author: "Tim Akademik El-Kaafie",
    readTime: "5 min read",
    category: "Jalur Seleksi",
  },
  {
    title: "Kehidupan Mahasiswa Indonesia di Kairo: Biaya Hidup & Asrama",
    slug: "/artikel/kehidupan-santri-di-kairo",
    description:
      "Gambaran nyata seputar adaptasi budaya, pilihan asrama ikatan alumni, transportasi harian, serta estimasi biaya hidup bulanan santri di Mesir.",
    image: "/images/gallery/Al-Azhar-University-Cairo-Egypt.jpg",
    createdAt: "2025-06-30",
    author: "Aldi Septian",
    readTime: "6 min read",
    category: "Kehidupan Kairo",
  },
  {
    title: "Proses Legalisasi Berkas Kemenag, Kemlu, dan Kedutaan Mesir",
    slug: "/artikel/panduan-administrasi-dan-pemberkasan",
    description:
      "Langkah-langkah resmi penerjemahan tersumpah, pengesahan dokumen ijazah, SKCK internasional, serta pengajuan visa pelajar ke Kedutaan Besar.",
    image: "/images/hero/alazhar-editorial-bg.jpg",
    createdAt: "2025-06-18",
    author: "Rima Amalia, A.Md.",
    readTime: "8 min read",
    category: "Administrasi & Visa",
  },
  {
    title: "Mengenal Jalur Beasiswa OIAA dan Jalur Mandiri Resmi Kemenag",
    slug: "/artikel/jalur-studi-timur-tengah",
    description:
      "Perbedaan mendasar antara seleksi beasiswa resmi Organisasi Internasional Alumni Al-Azhar (OIAA) dan jalur mandiri terakreditasi.",
    image: "/images/gallery/20230603_091418-scaled.jpg",
    createdAt: "2025-05-20",
    author: "Ust. M. Raihan, Lc.",
    readTime: "4 min read",
    category: "Jalur Seleksi",
  },
  {
    title: "Kurikulum Markaz Tathwir: Tahapan Mustawa 1 hingga Mutamayyiz",
    slug: "/artikel/kurikulum-markaz-tathwir",
    description:
      "Membedah jenjang pembelajaran bahasa Arab standar Markaz Tathwir mulai dari tingkat Mubtadi', Mutawassith, hingga Mutaqaddim.",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-11-1.jpeg",
    createdAt: "2025-05-02",
    author: "Tim Pengajaran",
    readTime: "9 min read",
    category: "Kurikulum Bahasa",
  },
];

interface BlogSectionProps {
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  blogs?: BlogPost[];
  className?: string;
  showHeader?: boolean;
}

export function BlogSection({
  title = "Wawasan & Panduan Studi Timur Tengah",
  subtitle = "Kumpulan panduan, informasi seleksi, dan wawasan resmi seputar studi di Universitas Al-Azhar Kairo dan universitas di Yordania.",
  eyebrow = "Informasi & Artikel",
  blogs = DEFAULT_BLOGS,
  className,
  showHeader = true,
}: BlogSectionProps) {
  return (
    <div className={cn("relative mx-auto w-full max-w-6xl grow", className)}>
      {/* Decorative Radial Gradients from component spec */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 isolate -z-10 opacity-70 overflow-hidden"
      >
        <div className="-rotate-45 bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,rgba(15,76,69,0.08)_0,rgba(15,76,69,0.02)_50%,transparent_80%)] absolute top-0 left-0 h-[500px] w-[350px] -translate-y-40 rounded-full" />
        <div className="-rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(15,76,69,0.05)_0,transparent_80%)] absolute top-0 right-10 h-[500px] w-[240px] -translate-y-32 rounded-full" />
      </div>

      {showHeader && (
        <div className="space-y-3 px-4 sm:px-6 py-8">
          {eyebrow && (
            <span className="inline-block rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F4C45]">
              {eyebrow}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#092E2A]">
            {title}
          </h2>
          <p className="text-[#435B55] text-sm sm:text-base max-w-3xl leading-relaxed">
            {subtitle}
          </p>
          <div className="pt-4">
            <div className="h-px w-full border-b border-dashed border-[#0F4C45]/20" />
          </div>
        </div>
      )}

      {/* Grid of Blog Cards */}
      <div className="grid p-4 sm:p-6 md:grid-cols-2 lg:grid-cols-3 z-10 gap-5 sm:gap-6">
        {blogs.map((blog) => {
          const Content = (
            <>
              <LazyImage
                src={blog.image}
                fallback="/images/hero/alazhar-editorial-bg.jpg"
                inView={true}
                alt={blog.title}
                ratio={16 / 9}
                className="transition-all duration-500 group-hover:scale-105"
              />
              <div className="space-y-2.5 px-2.5 pb-2.5 pt-1">
                <div className="text-[#435B55] flex flex-wrap items-center gap-2 text-[11px] sm:text-xs">
                  <span className="font-bold text-[#0F4C45]">by {blog.author}</span>
                  <div className="bg-[#0F4C45]/30 size-1 rounded-full" />
                  <span>{blog.createdAt}</span>
                  <div className="bg-[#0F4C45]/30 size-1 rounded-full" />
                  <span>{blog.readTime}</span>
                </div>

                <h3 className="line-clamp-2 text-base sm:text-lg font-extrabold tracking-tight text-[#092E2A] group-hover:text-[#0F4C45] transition-colors leading-snug">
                  {blog.title}
                </h3>

                <p className="text-[#435B55] line-clamp-3 text-xs sm:text-sm leading-relaxed">
                  {blog.description}
                </p>

                {blog.category && (
                  <div className="pt-2 flex items-center justify-between">
                    <span className="inline-block rounded-md bg-[#0F4C45]/[0.06] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0F4C45]">
                      {blog.category}
                    </span>
                    <span className="text-xs font-bold text-[#0F4C45] group-hover:translate-x-0.5 transition-transform">
                      Baca Selengkapnya &rarr;
                    </span>
                  </div>
                )}
              </div>
            </>
          );

          if (blog.onClick) {
            return (
              <div
                key={blog.title}
                onClick={blog.onClick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    blog.onClick?.(e as unknown as React.MouseEvent);
                  }
                }}
                className="group cursor-pointer bg-white/90 hover:bg-white border border-[#0F4C45]/12 hover:border-[#0F4C45]/30 hover:shadow-xl hover:shadow-[#0F4C45]/10 transition-all flex flex-col gap-2 rounded-2xl p-3 duration-200"
              >
                {Content}
              </div>
            );
          }

          return (
            <Link
              href={blog.slug}
              key={blog.title}
              className="group bg-white/90 hover:bg-white border border-[#0F4C45]/12 hover:border-[#0F4C45]/30 hover:shadow-xl hover:shadow-[#0F4C45]/10 transition-all flex flex-col gap-2 rounded-2xl p-3 duration-200"
            >
              {Content}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default BlogSection;
