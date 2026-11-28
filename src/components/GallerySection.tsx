"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, X, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/elkaafieData";

const CATEGORIES = [
  "Semua",
  "Kelas Persiapan Bahasa",
  "Tahdid Mustawa",
  "Dauroh Lughowy",
  "Hadatsah Muadalah",
  "Keberangkatan Al-Azhar",
] as const;

export default function GallerySection() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("Semua");
  const [showAll, setShowAll] = useState(false);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const filtered =
    filter === "Semua"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const displayed = showAll || filter !== "Semua" ? filtered : filtered.slice(0, 6);

  const currentIdx = lightbox ? filtered.findIndex((i) => i.id === lightbox.id) : -1;
  const goPrev = () => {
    if (currentIdx > 0) setLightbox(filtered[currentIdx - 1]);
  };
  const goNext = () => {
    if (currentIdx >= 0 && currentIdx < filtered.length - 1) setLightbox(filtered[currentIdx + 1]);
  };

  const openLightbox = (item: GalleryItem, triggerEl: HTMLElement) => {
    triggerRef.current = triggerEl;
    setLightbox(item);
  };

  const closeLightbox = () => {
    setLightbox(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && currentIdx > 0) setLightbox(filtered[currentIdx - 1]);
      if (e.key === "ArrowRight" && currentIdx >= 0 && currentIdx < filtered.length - 1) {
        setLightbox(filtered[currentIdx + 1]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightbox, currentIdx, filtered]);

  return (
    <section id="galeri" className="py-20 sm:py-24 bg-[#F2F4F3]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D97706]">
              Dokumentasi Nyata
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2421]">
              Galeri{" "}
              <span className="font-serif italic font-semibold text-[#0F4C45]">
                Pembinaan &amp; Keberangkatan
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setShowAll(false);
                }}
                className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs font-bold transition-all cursor-pointer ${
                  filter === cat
                    ? "bg-[#0F4C45] text-white shadow-sm"
                    : "bg-white text-[#0F2421]/75 hover:text-[#0F4C45]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Stitch Bento Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence>
            {displayed.map((item, idx) => {
              const isWide = filter === "Semua" && !showAll && (idx === 0 || idx === 5);
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => openLightbox(item, e.currentTarget)}
                  className={`group relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-white border border-[#0F4C45]/10 shadow-sm text-left cursor-pointer ${
                    isWide ? "lg:col-span-2" : ""
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#092E2A]/90 via-[#092E2A]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      {item.category}
                    </span>
                    <p className="text-sm font-bold leading-snug mt-0.5">{item.title}</p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filter === "Semua" && filtered.length > 6 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 rounded-full border border-[#0F4C45]/25 bg-white hover:bg-[#0F4C45] hover:text-white text-[#0F4C45] px-6 py-3 min-h-[44px] text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs"
            >
              <Images className="w-4 h-4" />
              <span>
                {showAll
                  ? "Tampilkan Lebih Ringkas"
                  : `Lihat Semua Dokumentasi (${filtered.length} Foto)`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal with Prev/Next & Full Accessibility */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Pratinjau Galeri: ${lightbox.title}`}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl bg-white overflow-hidden shadow-2xl"
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup Galeri"
                className="absolute top-3 right-3 z-20 h-11 w-11 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-72 sm:h-[440px] w-full bg-[#092E2A]">
                <Image
                  src={lightbox.image}
                  alt={lightbox.title}
                  fill
                  className="object-contain"
                />
                {currentIdx > 0 && (
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Foto Sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}
                {currentIdx < filtered.length - 1 && (
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Foto Berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0F4C45]">
                    {lightbox.category}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0F2421] mt-1">{lightbox.title}</h3>
                  <p className="text-sm text-[#0F2421]/75 mt-1">{lightbox.caption}</p>
                </div>
                <span className="text-xs font-bold text-[#0F2421]/45 shrink-0">
                  {currentIdx + 1} / {filtered.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
