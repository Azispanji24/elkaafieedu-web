"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import { ARTICLES } from "@/data/elkaafieData";

export default function ArtikelListingPage() {
  return (
    <SiteShell>
      {() => (
        <>
          <PageHeader
            breadcrumbs={[
              { label: "Beranda", href: "/" },
              { label: "Artikel" },
            ]}
            eyebrow="Informasi & Wawasan"
            title="Artikel & Panduan"
            titleAccent="Studi Timur Tengah"
            description="Kumpulan informasi resmi seputar persiapan Ujian Tahdid Mustawa, Hadatsah Muadalah, wawasan Universitas Al-Azhar Kairo, serta kabar pembinaan El-Kaafie Center."
            imageSrc="/images/headers/header-artikel.jpg"
            imageAlt="Ruang baca dan perpustakaan modern di Mesir"
          />

          <section className="py-12 sm:py-16 bg-[#F8FAF9]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                {ARTICLES.map((article) => (
                  <article
                    key={article.id}
                    className="group rounded-3xl bg-white border border-[#0F4C45]/10 overflow-hidden shadow-sm hover:shadow-lg hover:border-[#0F4C45]/25 transition-all flex flex-col"
                  >
                    <Link
                      href={`/artikel/${article.slug}`}
                      className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#092E2A] block"
                    >
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-xs font-bold text-[#0F4C45]">
                        {article.category}
                      </span>
                    </Link>

                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-[#0F2421]/60 font-semibold mb-2.5">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#0F4C45]" aria-hidden="true" />
                            <span>{article.date}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#0F4C45]" aria-hidden="true" />
                            <span>{article.readTime}</span>
                          </span>
                        </div>

                        <h2 className="text-xl font-extrabold text-[#092E2A] leading-snug group-hover:text-[#0F4C45] transition-colors">
                          <Link href={`/artikel/${article.slug}`}>
                            {article.title}
                          </Link>
                        </h2>

                        <p className="text-sm text-[#435B55] mt-2.5 leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>

                      <Link
                        href={`/artikel/${article.slug}`}
                        className="inline-flex items-center gap-2 min-h-[44px] text-sm font-bold text-[#0F4C45] hover:text-[#D97706] transition-colors self-start"
                      >
                        <span>Baca Artikel Lengkap</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </SiteShell>
  );
}
