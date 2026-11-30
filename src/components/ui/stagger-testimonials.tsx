"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, User } from "lucide-react";
import { cn } from "@/lib/utils";

const SQRT_5000 = Math.sqrt(5000);

interface StaggerTestimonialItem {
  tempId: number;
  testimonial: string;
  name: string;
  role: string;
  rating: number;
}

const testimonials: StaggerTestimonialItem[] = [
  {
    tempId: 0,
    testimonial:
      "Materi Nahwu-Sharaf dari kitab standar Markaz Tathwir dijelaskan bertahap sehingga saya lebih siap menghadapi pola soal Tahdid Mustawa.",
    name: "Muhammad Farhan",
    role: "Peserta Persiapan Bahasa Arab",
    rating: 5.0,
  },
  {
    tempId: 1,
    testimonial:
      "Kelas online via Zoom sangat membantu santri dari luar daerah. Empat kali pertemuan sepekan tetap terasa intensif dan terpantau.",
    name: "Siti Rahmawati",
    role: "Alumni Kelas Persiapan Bahasa",
    rating: 5.0,
  },
  {
    tempId: 2,
    testimonial:
      "Sebagai orang tua, kami merasa tenang karena komunikasi dari tim pembina jelas mulai dari pemberkasan hingga informasi keberangkatan.",
    name: "H. Ahmad Fauzi",
    role: "Wali Santri Tujuan Kairo",
    rating: 5.0,
  },
  {
    tempId: 3,
    testimonial:
      "Simulasi dan tryout berkala membuat kami terbiasa dengan manajemen waktu saat menghadapi Ujian Hadatsah Muadalah.",
    name: "Nadia Khairunnisa",
    role: "Peserta Bimbingan Al-Azhar",
    rating: 5.0,
  },
  {
    tempId: 4,
    testimonial:
      "Konsultasi awal membantu anak kami memilih jalur Ma'had SMA Al-Azhar sesuai kesiapan usia dan kemampuan bahasanya.",
    name: "Ustadzah Nurul Hidayah",
    role: "Wali Murid Ma'had Al-Azhar",
    rating: 5.0,
  },
  {
    tempId: 5,
    testimonial:
      "Alhamdulillah, pembinaan dan keberangkatan bersama El-Kaafie Center terasa terarah dan terbantu—mulai konsultasi awal hingga administrasi menuju Yordania.",
    name: "Zafina Putri Mulyana",
    role: "Mahasiswi Yarmouk University, Yordania",
    rating: 5.0,
  },
  {
    tempId: 6,
    testimonial:
      "Pengurusan visa, tiket, hingga penjemputan di Bandara Kairo berjalan tertib sehingga kami tidak bingung saat pertama kali tiba di Mesir.",
    name: "Rizky Maulana",
    role: "Mahasiswa Baru Al-Azhar Kairo",
    rating: 5.0,
  },
  {
    tempId: 7,
    testimonial:
      "Evaluasi langsung dari pengajar alumni Timur Tengah memberi gambaran nyata tentang budaya belajar di kampus tujuan.",
    name: "Aisyah Azzahra",
    role: "Peserta Dauroh Lughowy",
    rating: 5.0,
  },
  {
    tempId: 8,
    testimonial:
      "Panduan berkas OIAA dan daftar ulang disusun rapi per tahap, sangat meringankan calon mahasiswa yang masih sekolah di pesantren.",
    name: "Hafizh Ramadhan",
    role: "Peserta Jalur Keberangkatan Al-Azhar",
    rating: 5.0,
  },
];

interface TestimonialCardProps {
  position: number;
  testimonial: StaggerTestimonialItem;
  handleMove: (steps: number) => void;
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  position,
  testimonial,
  handleMove,
  cardSize,
}) => {
  const isCenter = position === 0;

  return (
    <div
      onClick={() => handleMove(position)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleMove(position);
        }
      }}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer border-2 p-6 sm:p-7 transition-[transform,background-color,border-color,box-shadow] duration-500 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]",
        isCenter
          ? "z-10 bg-[#0F4C45] text-white border-[#0F4C45]"
          : "z-0 bg-white text-[#092E2A] border-[#0F4C45]/15 hover:border-[#0F4C45]/50"
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath:
          "polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)",
        transform: `
          translate(-50%, -50%)
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -58 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter
          ? "0px 8px 0px 4px rgba(15, 76, 69, 0.2)"
          : "0px 4px 18px -8px rgba(9, 46, 42, 0.12)",
      }}
    >
      <span
        className={cn(
          "absolute block origin-top-right rotate-45",
          isCenter ? "bg-[#092E2A]" : "bg-[#0F4C45]/15"
        )}
        style={{
          right: -2,
          top: 48,
          width: SQRT_5000,
          height: 2,
        }}
        aria-hidden="true"
      />

      {/* Blank Profile Avatar + 5-Star Rating Row */}
      <div className="mb-3.5 flex items-center justify-between gap-3 pr-6">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border",
            isCenter
              ? "bg-white/15 border-white/25 text-white/85"
              : "bg-[#F2F7F5] border-[#0F4C45]/15 text-[#0F4C45]/70"
          )}
          aria-hidden="true"
        >
          <User className="h-5 w-5" />
        </div>

        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
              aria-hidden="true"
            />
          ))}
          <span
            className={cn(
              "ml-1 text-xs font-bold tabular-nums",
              isCenter ? "text-amber-300" : "text-[#D97706]"
            )}
          >
            {testimonial.rating.toFixed(1)}
          </span>
        </div>
      </div>

      <h3
        className={cn(
          "text-[13px] sm:text-[15px] font-medium leading-snug sm:leading-relaxed",
          isCenter ? "text-white" : "text-[#092E2A]"
        )}
      >
        &ldquo;{testimonial.testimonial}&rdquo;
      </h3>

      <div className="absolute bottom-5 sm:bottom-6 left-6 sm:left-7 right-6 sm:right-7">
        <p
          className={cn(
            "text-xs sm:text-sm font-extrabold",
            isCenter ? "text-amber-300" : "text-[#D97706]"
          )}
        >
          {testimonial.name}
        </p>
        <p
          className={cn(
            "text-[11px] sm:text-xs italic mt-0.5 line-clamp-1",
            isCenter ? "text-emerald-100/80" : "text-[#435B55]"
          )}
        >
          {testimonial.role}
        </p>
      </div>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState(testimonials);

  const handleMove = (steps: number) => {
    if (steps === 0) return;
    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setTestimonialsList(newList);
  };

  useEffect(() => {
    const updateSize = () => {
      const width = typeof window !== "undefined" ? window.innerWidth : 1024;
      if (width >= 640) {
        setCardSize(365);
      } else if (width >= 375) {
        setCardSize(280);
      } else {
        setCardSize(Math.max(240, width - 48));
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden bg-white"
      style={{ height: 550 }}
    >
      {/* Left & Right White Edge Fade Shadows */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 lg:w-44 bg-gradient-to-r from-white via-white/85 to-transparent z-20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 lg:w-44 bg-gradient-to-l from-white via-white/85 to-transparent z-20"
        aria-hidden="true"
      />

      {testimonialsList.map((testimonial, index) => {
        const position =
          testimonialsList.length % 2
            ? index - (testimonialsList.length + 1) / 2
            : index - testimonialsList.length / 2;
        return (
          <TestimonialCard
            key={testimonial.tempId}
            testimonial={testimonial}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        );
      })}

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 z-30">
        <button
          type="button"
          onClick={() => handleMove(-1)}
          className={cn(
            "flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center text-xl sm:text-2xl transition-colors cursor-pointer",
            "bg-white text-[#092E2A] border-2 border-[#0F4C45]/20 hover:bg-[#0F4C45] hover:text-white hover:border-[#0F4C45]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C45] focus-visible:ring-offset-2"
          )}
          aria-label="Testimoni sebelumnya"
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          onClick={() => handleMove(1)}
          className={cn(
            "flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center text-xl sm:text-2xl transition-colors cursor-pointer",
            "bg-white text-[#092E2A] border-2 border-[#0F4C45]/20 hover:bg-[#0F4C45] hover:text-white hover:border-[#0F4C45]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C45] focus-visible:ring-offset-2"
          )}
          aria-label="Testimoni berikutnya"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};
