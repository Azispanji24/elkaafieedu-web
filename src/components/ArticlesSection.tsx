"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Calendar, Clock, X } from "lucide-react";
import { ARTICLES, ArticleItem, WHY_ELKAAFIE_MARQUEE_ITEMS } from "@/data/elkaafieData";
import MarqueeText from "@/components/ui/marquee-text";
import { LazyImage } from "@/components/ui/lazy-image";
import { ScrollReveal, ScrollStaggerGroup, ScrollStaggerItem } from "@/components/ScrollReveal";

export default function ArticlesSection() {
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openArticle = (article: ArticleItem, triggerEl: HTMLElement) => {
    triggerRef.current = triggerEl;
    setSelectedArticle(article);
  };

  const closeArticle = () => {
    setSelectedArticle(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  useEffect(() => {
    if (!selectedArticle) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeArticle();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedArticle]);

  return (
    <>
      {/* Continuous Marquee Ticker Hijau Auto-Shimmer di Atas Informasi & Artikel */}
      <div className="w-full relative z-20">
        <MarqueeText
          items={WHY_ELKAAFIE_MARQUEE_ITEMS}
          variant="green-shimmer"
          speedSec={34}
          ariaLabel="Panduan dan Informasi Studi Timur Tengah"
        />
      </div>

      <section id="artikel" className="relative overflow-hidden py-20 sm:py-24 bg-[#F8FAF9]">
      {/* Al-Azhar / Cairo Architectural Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/hero/alazhar-editorial-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-28"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(248, 250, 249, 0.88) 0%, rgba(248, 250, 249, 0.62) 48%, rgba(248, 250, 249, 0.90) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal direction="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between items-center sm:items-start text-center sm:text-left gap-4 mb-8 sm:mb-10">
            <div className="max-w-3xl flex flex-col items-center sm:items-start">
              <span className="inline-block rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F4C45]">
                Informasi &amp; Artikel
              </span>
              <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F2421] text-center sm:text-left">
                Persiapkan Langkahmu dengan{" "}
                <span className="font-serif italic font-semibold text-[#0F4C45]">
                  Informasi yang Tepat
                </span>
              </h2>
              <p className="mt-2 text-xs sm:text-base text-[#0F2421]/70 text-center sm:text-left">
                Kenali proses seleksi, kehidupan akademik, dan berbagai informasi penting seputar
                studi di Mesir dan Timur Tengah.
              </p>
            </div>
            <Link
              href="/artikel"
              className="inline-flex items-center gap-2 rounded-full border border-[#0F4C45]/20 bg-white hover:bg-[#0F4C45] hover:text-white text-[#0F4C45] px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold transition-colors shrink-0 self-center sm:self-end"
            >
              <span>Jelajahi Semua Artikel</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Dashed Accent Line (Blog Section Spec) */}
        <div className="h-px w-full border-b border-dashed border-[#0F4C45]/20 mb-8" />

        <ScrollStaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
          {ARTICLES.filter((a) => a.id !== "a1").map((article) => (
            <ScrollStaggerItem key={article.id} className="h-full">
              <article
                className="group bg-white/95 hover:bg-white border border-[#0F4C45]/12 hover:border-[#0F4C45]/30 hover:shadow-xl hover:shadow-[#0F4C45]/10 transition-all flex flex-col justify-between rounded-2xl p-3 duration-200 h-full"
              >
                <div>
                  <LazyImage
                    src={article.image}
                    fallback="/images/hero/alazhar-editorial-bg.jpg"
                    inView={true}
                    alt={article.title}
                    ratio={16 / 9}
                    className="transition-all duration-500 group-hover:scale-105"
                  />

                  <div className="space-y-2.5 px-2.5 pb-2 pt-3">
                    <div className="text-[#435B55] flex flex-wrap items-center gap-2 text-[11px] sm:text-xs">
                      <span className="font-bold text-[#0F4C45]">by Tim Redaksi</span>
                      <div className="bg-[#0F4C45]/30 size-1 rounded-full" />
                      <span>{article.date}</span>
                      <div className="bg-[#0F4C45]/30 size-1 rounded-full" />
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="line-clamp-2 text-base sm:text-lg font-extrabold tracking-tight text-[#092E2A] group-hover:text-[#0F4C45] transition-colors leading-snug">
                      <Link href={`/artikel/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>

                    <p className="text-[#435B55] line-clamp-3 text-xs sm:text-sm leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-2.5 pt-3 pb-1 flex items-center justify-between border-t border-[#0F4C45]/8 mt-2">
                  <span className="inline-block rounded-md bg-[#0F4C45]/[0.06] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0F4C45]">
                    {article.category}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => openArticle(article, e.currentTarget)}
                    className="text-xs font-bold text-[#0F4C45] hover:text-[#D97706] transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Baca Ringkasan</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            </ScrollStaggerItem>
          ))}
        </ScrollStaggerGroup>
      </div>

      {/* Interactive Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeArticle}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Artikel: ${selectedArticle.title}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-3xl bg-white shadow-2xl"
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeArticle}
                aria-label="Tutup Artikel"
                className="sticky top-3 float-right mr-3 mt-3 z-10 h-11 w-11 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative h-56 sm:h-64 w-full bg-[#092E2A]">
                <Image
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0F4C45]">
                  <span className="rounded-full bg-[#0F4C45]/10 px-3 py-1">
                    {selectedArticle.category}
                  </span>
                  <span className="text-[#0F2421]/55">• {selectedArticle.date}</span>
                </div>
                <h3 className="text-2xl font-extrabold text-[#0F2421] leading-snug">
                  {selectedArticle.title}
                </h3>
                <div className="space-y-3 text-sm sm:text-base text-[#0F2421]/80 leading-relaxed pt-2">
                  {selectedArticle.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
    </>
  );
}
