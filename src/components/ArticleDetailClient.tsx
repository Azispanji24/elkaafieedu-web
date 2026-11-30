"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import { ARTICLES, ArticleItem } from "@/data/elkaafieData";

interface ArticleDetailClientProps {
  article: ArticleItem;
}

export default function ArticleDetailClient({ article }: ArticleDetailClientProps) {
  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <SiteShell>
      {(onOpenRegister) => (
        <>
          <PageHeader
            breadcrumbs={[
              { label: "Beranda", href: "/" },
              { label: "Artikel", href: "/artikel" },
              { label: article.title },
            ]}
            eyebrow={article.category}
            title={article.title}
            description={article.excerpt}
          />

          <section className="py-12 sm:py-16 bg-[#F8FAF9]">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-10">
              <article className="rounded-3xl bg-white border border-[#0F4C45]/10 overflow-hidden shadow-sm">
                <div className="relative h-64 sm:h-96 w-full bg-[#092E2A]">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6 sm:p-10 space-y-6">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#0F4C45] pb-5 border-b border-[#0F4C45]/10">
                    <span className="rounded-full bg-[#0F4C45]/10 px-3 py-1">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#0F2421]/65">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{article.date}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#0F2421]/65">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-[#0F2421]/85 leading-relaxed">
                    {article.content.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-[#0F4C45]/10 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href="/artikel"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0F4C45] hover:underline"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Kembali ke Daftar Artikel</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => onOpenRegister()}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#092E2A] text-white px-5 py-2.5 min-h-[44px] text-sm font-bold transition-colors cursor-pointer"
                    >
                      <span>Konsultasi Program</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Related Articles */}
              <div className="space-y-5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#092E2A]">
                  Artikel <span className="font-serif italic font-semibold text-[#0F4C45]">Lainnya</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      href={`/artikel/${item.slug}`}
                      className="group rounded-2xl bg-white border border-[#0F4C45]/10 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
                    >
                      <div className="relative h-36 w-full bg-[#092E2A]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4 flex-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#D97706]">
                          {item.category}
                        </span>
                        <h3 className="text-sm font-extrabold text-[#092E2A] mt-1 line-clamp-2 group-hover:text-[#0F4C45]">
                          {item.title}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </SiteShell>
  );
}
