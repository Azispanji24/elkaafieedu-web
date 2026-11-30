"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Eye, X } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import { GALLERY_ITEMS, GalleryItem } from "@/data/elkaafieData";

const CATEGORIES = [
  "Semua Kegiatan",
  "Kelas Persiapan Bahasa",
  "Tahdid Mustawa",
  "Dauroh Lughowy",
  "Hadatsah Muadalah",
  "Keberangkatan Al-Azhar",
] as const;

const INITIAL_VISIBLE = 9;

export default function GaleriPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Semua Kegiatan");
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "Semua Kegiatan") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const displayedItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount]
  );

  const handleSelectCategory = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(INITIAL_VISIBLE);
    setSelectedIndex(null);
  };

  const openLightbox = (index: number, triggerEl: HTMLButtonElement) => {
    triggerRef.current = triggerEl;
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, filteredItems.length]);

  const currentPhoto: GalleryItem | null =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  return (
    <SiteShell>
      {() => (
        <>
          <PageHeader
            breadcrumbs={[
              { label: "Beranda", href: "/" },
              { label: "Galeri" },
            ]}
            eyebrow="Dokumentasi Autentik"
            title="Galeri Kegiatan"
            titleAccent="El-Kaafie Center"
            description="Dokumentasi resmi kegiatan pembelajaran bahasa Arab, pelaksanaan Ujian Tahdid Mustawa, Dauroh Lughowy, Hadatsah Muadalah, hingga keberangkatan santri ke Kairo."
            imageSrc="/images/headers/header-galeri.jpg"
            imageAlt="Pelataran luas kawasan Al-Azhar Kairo"
          />

          <section className="py-12 sm:py-16 bg-[#F8FAF9]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F4C45]">
                  Arsip Dokumentasi
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#092E2A] leading-tight">
                  Dokumentasi Autentik{" "}
                  <span className="font-serif italic font-semibold text-[#0F4C45]">
                    Kegiatan &amp; Kampus
                  </span>
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#435B55]">
                  Jelajahi rekam jejak bimbingan, ujian bahasa Arab, dauroh, hingga keberangkatan santri ke Timur Tengah.
                </p>
              </div>

              {/* Category Filter Bar */}
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Filter kategori galeri"
              >
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  const count =
                    cat === "Semua Kegiatan"
                      ? GALLERY_ITEMS.length
                      : GALLERY_ITEMS.filter((i) => i.category === cat).length;

                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectCategory(cat)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#0F4C45] text-white shadow-sm"
                          : "bg-white text-[#0F2421]/80 border border-[#0F4C45]/15 hover:border-[#0F4C45] hover:text-[#0F4C45]"
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-[#F2F6F5] text-[#0F4C45]"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 3-Column Responsive Photo Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedItems.map((item, idx) => (
                  <article
                    key={item.id}
                    className="group rounded-3xl bg-white border border-[#0F4C45]/10 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={(e) => openLightbox(idx, e.currentTarget)}
                      aria-label={`Lihat foto ${item.title}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#092E2A] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#0F4C45]"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#092E2A]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 text-[#092E2A] px-3 py-1.5 text-xs font-bold shadow-sm">
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Perbesar</span>
                        </span>
                      </div>
                      <span className="absolute top-3 left-3 rounded-full bg-white/92 backdrop-blur-sm px-3 py-1 text-[11px] font-bold text-[#0F4C45]">
                        {item.category}
                      </span>
                    </button>

                    <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-center">
                      <h3 className="text-sm sm:text-base font-extrabold tracking-tight text-[#092E2A] leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      {item.caption && (
                        <p className="text-xs sm:text-sm text-[#435B55] mt-1 leading-relaxed line-clamp-2 sm:line-clamp-none">
                          {item.caption}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {/* Load More */}
              {visibleCount < filteredItems.length && (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 9)}
                    className="inline-flex items-center justify-center rounded-full border border-[#0F4C45]/25 bg-white hover:bg-[#0F4C45] hover:text-white text-[#0F4C45] px-7 py-3 min-h-[48px] text-sm font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    Muat Lebih Banyak ({filteredItems.length - visibleCount} foto lagi)
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Accessible Lightbox Modal */}
          {currentPhoto && selectedIndex !== null && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Pratinjau foto: ${currentPhoto.title}`}
              onClick={closeLightbox}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-3xl w-full rounded-3xl bg-white overflow-hidden shadow-2xl"
              >
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Tutup pratinjau foto"
                  className="absolute top-3 right-3 z-20 h-11 w-11 rounded-full bg-black/65 hover:bg-black text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>

                <div className="relative h-[52vh] sm:h-[60vh] w-full bg-[#092E2A]">
                  <Image
                    src={currentPhoto.image}
                    alt={currentPhoto.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 800px"
                    className="object-contain"
                  />

                  {filteredItems.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex - 1 + filteredItems.length) %
                              filteredItems.length
                          )
                        }
                        aria-label="Foto sebelumnya"
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex + 1) % filteredItems.length
                          )
                        }
                        aria-label="Foto berikutnya"
                        className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>

                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-[#0F4C45]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0F4C45]">
                      {currentPhoto.category}
                    </span>
                    <h3 className="text-lg font-extrabold tracking-tight text-[#092E2A] mt-1">
                      {currentPhoto.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#435B55] mt-0.5">
                      {currentPhoto.caption}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#0F2421]/60 shrink-0">
                    {selectedIndex + 1} dari {filteredItems.length}
                  </span>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </SiteShell>
  );
}
