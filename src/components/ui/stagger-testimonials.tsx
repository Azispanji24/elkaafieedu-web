"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const SQRT_5000 = Math.sqrt(5000);

interface StaggerTestimonialItem {
  tempId: number;
  testimonial: string;
  by: string;
  imgSrc: string;
}

const testimonials: StaggerTestimonialItem[] = [
  {
    tempId: 0,
    testimonial:
      "Materi Nahwu-Sharaf dari kitab standar Markaz Tathwir dijelaskan bertahap sehingga saya lebih siap menghadapi pola soal Tahdid Mustawa.",
    by: "Muhammad Farhan, Peserta Persiapan Bahasa Arab",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/f0/f02fed36023656a5b5df6f247c83c96c53bfa9db5b98085cdee93ffc938a5f37.jpg",
  },
  {
    tempId: 1,
    testimonial:
      "Kelas online via Zoom sangat membantu santri dari luar daerah. Empat kali pertemuan sepekan tetap terasa intensif dan terpantau.",
    by: "Siti Rahmawati, Alumni Kelas Persiapan Bahasa",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/10/10e2bfa5446e5c116e269b649b5f5e0106d96643f0a903048f3a056e40c35cd8.jpg",
  },
  {
    tempId: 2,
    testimonial:
      "Sebagai orang tua, kami merasa tenang karena komunikasi dari tim pembina jelas mulai dari pemberkasan hingga informasi keberangkatan.",
    by: "H. Ahmad Fauzi, Wali Santri Tujuan Kairo",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/5b/5b5b2f3487692d40f629010ea6448d150907f780d8c262c4ca194b7386115c2d.jpg",
  },
  {
    tempId: 3,
    testimonial:
      "Simulasi dan tryout berkala membuat kami terbiasa dengan manajemen waktu saat menghadapi Ujian Hadatsah Muadalah.",
    by: "Nadia Khairunnisa, Peserta Bimbingan Al-Azhar",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/fa/fae47bb0faba45d1e0696b6557ca36c551a738c7d6e3950e82bb69dd2f963a72.jpg",
  },
  {
    tempId: 4,
    testimonial:
      "Konsultasi awal membantu anak kami memilih jalur Ma'had SMA Al-Azhar sesuai kesiapan usia dan kemampuan bahasanya.",
    by: "Ustadzah Nurul Hidayah, Wali Murid Ma'had Al-Azhar",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/b2/b2cd3e4ad761fd9954c265df5f86090c4f17c388c07f78332e75edfd7420f66a.jpg",
  },
  {
    tempId: 5,
    testimonial:
      "Alhamdulillah, pembinaan dan keberangkatan bersama El-Kaafie Center terasa terarah dan terbantu—mulai konsultasi awal hingga administrasi menuju Yordania.",
    by: "Zafina Putri Mulyana, Mahasiswi Yarmouk University Yordania",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/be/be1b67757a13dfec4386e8627236a7194c6bcfb07502dbd82f727f6ccac46bcd.jpg",
  },
  {
    tempId: 6,
    testimonial:
      "Pengurusan visa, tiket, hingga penjemputan di Bandara Kairo berjalan tertib sehingga kami tidak bingung saat pertama kali tiba di Mesir.",
    by: "Rizky Maulana, Mahasiswa Baru Al-Azhar Kairo",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/a4/a4dd47498f54944edb9cd8095fb751847193faac01d922bae494e68d0cf90f4f.jpg",
  },
  {
    tempId: 7,
    testimonial:
      "Evaluasi langsung dari pengajar alumni Timur Tengah memberi gambaran nyata tentang budaya belajar di kampus tujuan.",
    by: "Aisyah Azzahra, Peserta Dauroh Lughowy",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/b4/b48ca5758f41e9f512fa264f7fde87a13a6149e94230111e949268b4780279cc.jpg",
  },
  {
    tempId: 8,
    testimonial:
      "Panduan berkas OIAA dan daftar ulang disusun rapi per tahap, sangat meringankan calon mahasiswa yang masih sekolah di pesantren.",
    by: "Hafizh Ramadhan, Peserta Jalur Keberangkatan Al-Azhar",
    imgSrc:
      "https://cdn.21st.dev/assets/mirror/4f/4fb45af36b546e069b72527fdf4d904855a2b11b301fa738c8bc4d235595c4df.jpg",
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
        "absolute left-1/2 top-1/2 cursor-pointer border-2 p-6 sm:p-8 transition-[transform,background-color,border-color,box-shadow] duration-500 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]",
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
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter
          ? "0px 8px 0px 4px rgba(15, 76, 69, 0.22)"
          : "0px 0px 0px 0px transparent",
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
      <img
        src={testimonial.imgSrc}
        alt={testimonial.by.split(",")[0]}
        className="mb-4 h-14 w-12 bg-[#EAF3F0] object-cover object-top"
        style={{
          boxShadow: isCenter
            ? "3px 3px 0px #092E2A"
            : "3px 3px 0px #F8FAF9",
        }}
      />
      <h3
        className={cn(
          "text-[13px] sm:text-base font-medium leading-snug sm:leading-relaxed",
          isCenter ? "text-white" : "text-[#092E2A]"
        )}
      >
        &ldquo;{testimonial.testimonial}&rdquo;
      </h3>
      <p
        className={cn(
          "absolute bottom-6 sm:bottom-8 left-6 sm:left-8 right-6 sm:right-8 mt-2 text-xs sm:text-sm italic line-clamp-2",
          isCenter ? "text-emerald-200" : "text-[#435B55]"
        )}
      >
        - {testimonial.by}
      </p>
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
      const { matches } = window.matchMedia("(min-width: 640px)");
      setCardSize(matches ? 365 : 290);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden rounded-3xl bg-[#F8FAF9] border border-[#0F4C45]/10"
      style={{ height: 560 }}
    >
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
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 z-20">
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
