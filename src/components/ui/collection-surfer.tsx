"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  MotionValue,
  AnimatePresence,
} from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface CollectionItem {
  id: number;
  image: string;
  title: string;
  caption?: string;
  category?: string;
}

export type CollectionSurferVariant = "magnetic" | "uplift" | "simple";

// Default items from El-Kaafie gallery
const DEFAULT_ITEMS: CollectionItem[] = [
  {
    id: 1,
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-10.jpeg",
    title: "Kelas Persiapan Bahasa Arab 2025",
    caption: "Sesi intensif pembelajaran nahwu-sharaf kurikulum Markaz Tathwir.",
    category: "Kelas Bahasa Arab",
  },
  {
    id: 2,
    image: "/images/gallery/Al-Azhar-University-Cairo-Egypt.jpg",
    title: "Universitas Al-Azhar Kairo Mesir",
    caption: "Kawasan bersejarah Universitas Al-Azhar yang menjadi pusat peradaban ilmu Islam.",
    category: "Kampus Al-Azhar",
  },
  {
    id: 3,
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-8.jpeg",
    title: "Ujian Tahdid Mustawa & Dauroh",
    caption: "Pelaksanaan simulasi ujian resmi penentuan tingkat bahasa Arab santri.",
    category: "Ujian Resmi",
  },
  {
    id: 4,
    image: "/images/gallery/Students-of-Al-Azhar-Al-Sharif-in-Al-Moez-Street-in-Cairo-Egypt.jpg",
    title: "Mahasiswa Indonesia di Jalan Al-Moez",
    caption: "Aktivitas santri di kawasan cagar budaya Islam Al-Moez Kairo.",
    category: "Kehidupan Mahasiswa",
  },
  {
    id: 5,
    image: "/images/gallery/20230603_091418-scaled.jpg",
    title: "Bimbingan Belajar & Konsultasi Mandiri",
    caption: "Pendampingan langsung oleh asatidz alumni Al-Azhar.",
    category: "Bimbingan Belajar",
  },
  {
    id: 6,
    image: "/images/gallery/20251029_232908_0000.png",
    title: "Kelulusan Hadatsah Muadalah",
    caption: "Syukuran dan evaluasi kelulusan santri ujian muadalah masuk Al-Azhar.",
    category: "Prestasi Santri",
  },
  {
    id: 7,
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-6.jpeg",
    title: "Praktik Muhadatsah & Kalam Arabi",
    caption: "Latihan percakapan bahasa Arab fusha dan ammiyah sehari-hari.",
    category: "Kelas Bahasa Arab",
  },
  {
    id: 8,
    image: "/images/gallery/20190922_112747-scaled.jpg",
    title: "Orientasi Kampus & Penjemputan Bandara",
    caption: "Penyambutan santri baru setibanya di Bandara Internasional Kairo.",
    category: "Keberangkatan Kairo",
  },
  {
    id: 9,
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-11-1.jpeg",
    title: "Diskusi Kitab Turots & Kaidah Nahwu",
    caption: "Pendalaman kaidah bahasa Arab bersama pembina.",
    category: "Kelas Bahasa Arab",
  },
  {
    id: 10,
    image: "/images/gallery/WhatsApp-Image-2026-09-17-at-17.33.55.jpeg",
    title: "Pelepasan Santri ke Timur Tengah",
    caption: "Momen haru keberangkatan santri bersama keluarga menuju Kairo dan Amman.",
    category: "Keberangkatan",
  },
  {
    id: 11,
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-3.jpeg",
    title: "Tryout Berkala Ujian Masuk Mesir",
    caption: "Simulasi ujian berkala untuk memetakan kesiapan santri.",
    category: "Ujian Resmi",
  },
  {
    id: 12,
    image: "/images/gallery/20251020_232537_0000.png",
    title: "Sosialisasi Beasiswa & Jalur Mandiri",
    caption: "Pemaparan alur pendaftaran resmi Kemenag dan OIAA bagi wali santri.",
    category: "Sosialisasi",
  },
  {
    id: 13,
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-5.jpeg",
    title: "Pembekalan Adab & Mental Perantauan",
    caption: "Nasihat dan pembekalan adab tholabul ilmi di negeri Kinanah.",
    category: "Pembinaan Santri",
  },
  {
    id: 14,
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-9.jpeg",
    title: "Kunjungan & Studi Lapangan Kairo",
    caption: "Ziarah ilmiah ke masjid dan perpustakaan bersejarah Al-Azhar.",
    category: "Kehidupan Mahasiswa",
  },
  {
    id: 15,
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-4.jpeg",
    title: "Keluarga Besar Santri El-Kaafie",
    caption: "Kekeluargaan erat antar angkatan santri dan ikatan alumni di Kairo.",
    category: "Ikatan Alumni",
  },
  {
    id: 16,
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-12.jpeg",
    title: "Pemberkasan Visa & OIAA Al-Azhar",
    caption: "Pendampingan administrasi legalisasi dokumen hingga tuntas.",
    category: "Administrasi",
  },
];

interface CollectionSurferProps {
  items?: CollectionItem[];
  variant?: CollectionSurferVariant;
  className?: string;
  onItemSelect?: (item: CollectionItem, index: number) => void;
  titleHeader?: string;
  subtitleHeader?: string;
}

export function CollectionSurfer({
  items = DEFAULT_ITEMS,
  variant = "magnetic",
  className,
  onItemSelect,
  titleHeader = "DOKUMENTASI FOTO",
  subtitleHeader = "EL-KAAFIE",
}: CollectionSurferProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Lightbox state for when a card is clicked ("KETIKA GAMBAR DI KLIK HARUS KEBUKA")
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  // Duplicate items for infinite buffer
  const duplicatedItems = [...items, ...items];
  const scrollPerItem = 450;
  const loopDistance = items.length * scrollPerItem;

  // Track scroll inside container or window
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    mass: 0.1,
    stiffness: 100,
    damping: 20,
  });

  // Calculate looped translation
  const loopedProgress = useTransform(smoothProgress, [0, 1], [0, loopDistance]);

  // Step vector
  const stepX = 240;
  const stepY = -84;
  const stepZ = -288;

  const x = useTransform(
    loopedProgress,
    [0, loopDistance],
    [0, -items.length * stepX]
  );
  const y = useTransform(
    loopedProgress,
    [0, loopDistance],
    [0, -items.length * stepY]
  );
  const z = useTransform(
    loopedProgress,
    [0, loopDistance],
    [0, -items.length * stepZ]
  );

  // Mouse tracking for magnetic effect
  const mouseX = useMotionValue(-10000);
  const mouseY = useMotionValue(-10000);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (variant === "simple") return;
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const handleMouseLeave = () => {
    if (variant === "simple") return;
    mouseX.set(-10000);
    mouseY.set(-10000);
  };

  const handleCardClick = (item: CollectionItem, index: number) => {
    const originalIndex = index % items.length;
    setSelectedItem(items[originalIndex]);
    setSelectedIndex(originalIndex);
    if (onItemSelect) {
      onItemSelect(items[originalIndex], originalIndex);
    }
  };

  const handleNextModal = useCallback(() => {
    setSelectedIndex((prev) => {
      const nextIdx = (prev + 1) % items.length;
      setSelectedItem(items[nextIdx]);
      return nextIdx;
    });
  }, [items]);

  const handlePrevModal = useCallback(() => {
    setSelectedIndex((prev) => {
      const prevIdx = (prev - 1 + items.length) % items.length;
      setSelectedItem(items[prevIdx]);
      return prevIdx;
    });
  }, [items]);

  // Keyboard navigation for modal
  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
      if (e.key === "ArrowRight") handleNextModal();
      if (e.key === "ArrowLeft") handlePrevModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem, handleNextModal, handlePrevModal]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative bg-[#061815] text-white w-full select-none",
        className
      )}
    >
      {/* Scroll track height: provides smooth scrolling distance for the 3D surfer */}
      <div style={{ height: "400vh" }} className="w-full pointer-events-none" />

      {/* Sticky viewport */}
      <div
        className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center perspective-container"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Ambient background lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(15,76,69,0.35),_transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(217,119,6,0.12),_transparent_60%)] pointer-events-none" />

        {/* UI Overlays */}
        <div className="absolute top-6 sm:top-10 left-6 sm:left-10 z-30 pointer-events-none">
          <span className="inline-block rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-300 backdrop-blur-md mb-2">
            3D Galeri Interaktif
          </span>
          <h2 className="font-heading font-extrabold text-[clamp(1.75rem,5vw,3.5rem)] leading-[0.95] tracking-tight text-white drop-shadow-md">
            {titleHeader}
          </h2>
          <h2 className="font-heading font-extrabold text-[clamp(1.75rem,5vw,3.5rem)] leading-[0.95] tracking-tight text-emerald-300 drop-shadow-md">
            {subtitleHeader}
            <span className="text-[0.45em] align-top relative top-[0.4em] ml-2 font-mono tabular-nums text-white/70">
              ({items.length} Foto)
            </span>
          </h2>
        </div>

        {/* Bottom instructions & scroll indicator */}
        <div className="absolute bottom-6 sm:bottom-10 right-6 sm:right-10 z-30 flex items-center gap-2.5 font-mono text-xs tracking-wider uppercase text-white/80 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/15 pointer-events-none">
          <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span>Scroll untuk Berselancar • Klik Foto untuk Perbesar</span>
        </div>

        {/* 3D Scene */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            perspective: "2000px",
            perspectiveOrigin: "12% 18%",
          }}
        >
          {/* Animated 3D Track */}
          <motion.div
            className="relative w-0 h-0"
            style={{
              x,
              y,
              z,
              transformStyle: "preserve-3d",
            }}
          >
            {duplicatedItems.map((item, i) => (
              <Card
                key={`${item.id}-${i}`}
                item={item}
                i={i}
                stepX={stepX}
                stepY={stepY}
                stepZ={stepZ}
                mouseX={mouseX}
                mouseY={mouseY}
                scrollSpring={smoothProgress}
                variant={variant}
                totalItems={items.length}
                onClick={() => handleCardClick(item, i)}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal ("KETIKA GAMBAR DI KLIK HARUS KEBUKA") */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-4xl w-full bg-[#092E2A] rounded-3xl overflow-hidden border border-white/20 shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#061815]">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3 py-0.5 text-xs font-bold">
                    {selectedItem.category || "Dokumentasi"}
                  </span>
                  <span className="text-white/60 text-xs font-mono">
                    Foto {selectedIndex + 1} dari {items.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="rounded-full w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
                  aria-label="Tutup foto"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main Image View */}
              <div className="relative w-full h-[52vh] sm:h-[62vh] bg-black/40 flex items-center justify-center">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 80vw"
                  className="object-contain"
                  priority
                />

                {/* Left/Right Navigation inside modal */}
                <button
                  type="button"
                  onClick={handlePrevModal}
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-colors border border-white/20 cursor-pointer shadow-lg"
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  type="button"
                  onClick={handleNextModal}
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-colors border border-white/20 cursor-pointer shadow-lg"
                  aria-label="Foto selanjutnya"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Caption Footer */}
              <div className="px-6 py-5 bg-[#061815] border-t border-white/10">
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  {selectedItem.title}
                </h3>
                {selectedItem.caption && (
                  <p className="mt-1.5 text-xs sm:text-sm text-white/80 leading-relaxed">
                    {selectedItem.caption}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Card({
  item,
  i,
  stepX,
  stepY,
  stepZ,
  mouseX,
  mouseY,
  scrollSpring,
  variant,
  totalItems,
  onClick,
}: {
  item: CollectionItem;
  i: number;
  stepX: number;
  stepY: number;
  stepZ: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  scrollSpring: MotionValue<number>;
  variant: CollectionSurferVariant;
  totalItems: number;
  onClick: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Calculate distance from mouse to center of card
  const distance = useTransform([mouseX, mouseY, scrollSpring], (values) => {
    if (!ref.current || variant === "simple") return 200;
    const x = Number(values[0]) || 0;
    const y = Number(values[1]) || 0;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dist = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
    return dist;
  });

  // --- Magnetic Variant ---
  const targetScale = useTransform(distance, [0, 400], [1.38, 1]);
  const springScale = useSpring(targetScale, {
    mass: 0.5,
    stiffness: 300,
    damping: 20,
  });

  // --- Uplift Variant ---
  const targetUplift = useTransform(distance, [0, 400], [-80, 0]);
  const springUplift = useSpring(targetUplift, {
    mass: 0.5,
    stiffness: 300,
    damping: 20,
  });

  // Combine transforms
  const transform = useTransform([springScale, springUplift], ([s, u]) => {
    let scaleValue = 1;
    let upliftValue = 0;

    if (variant === "magnetic") {
      scaleValue = Number(s);
    } else if (variant === "uplift") {
      upliftValue = Number(u);
    }

    const baseX = i * stepX;
    const baseY = i * stepY;
    const baseZ = i * stepZ;

    return `translate3d(${baseX}px, ${baseY + upliftValue}px, ${baseZ}px) rotateY(-50deg) scale(${scaleValue})`;
  });

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      className="absolute w-[280px] sm:w-[320px] h-[380px] sm:h-[420px] bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl border border-white/20 transition-all duration-300 ease-out group cursor-pointer hover:border-amber-400/80"
      style={{
        transform,
        transformStyle: "preserve-3d",
      }}
      role="button"
      tabIndex={0}
      aria-label={`Buka foto: ${item.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {/* Index number */}
      <div className="absolute top-3 left-3 z-20 text-white font-mono text-xs font-bold bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/20">
        {String((i % totalItems) + 1).padStart(2, "0")}
      </div>

      {/* Image with zoom and brightness on hover */}
      <div className="relative w-full h-full brightness-85 group-hover:brightness-105 group-hover:scale-105 transition-all duration-500">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="320px"
          className="object-cover object-center"
        />
      </div>

      {/* Gradient vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

      {/* Title & Click hint at bottom */}
      <div className="absolute bottom-4 left-4 right-4 z-20 text-white pointer-events-none">
        {item.category && (
          <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1">
            {item.category}
          </span>
        )}
        <h4 className="text-sm font-extrabold line-clamp-2 leading-snug drop-shadow-md">
          {item.title}
        </h4>
        <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300 opacity-80 group-hover:opacity-100 transition-opacity">
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Klik untuk perbesar</span>
        </div>
      </div>
    </motion.div>
  );
}

export default CollectionSurfer;
