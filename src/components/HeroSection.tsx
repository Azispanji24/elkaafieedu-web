"use client";

import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Landmark,
  School,
} from "lucide-react";
import Forge from "@/components/ui/forge-hardware-hero";
import type { ForgeProps } from "@/components/ui/forge-hardware-hero";
import {
  InteractiveSelector,
  type InteractiveSelectorOption,
} from "@/components/ui/interactive-selector";
import { PROGRAMS } from "@/data/elkaafieData";

interface HeroSectionProps {
  onOpenRegister: (programId?: string) => void;
}

/** Crisp SVG Flag of Egypt (Mesir) */
function EgyptFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5 rounded-full object-cover"
      aria-hidden="true"
    >
      <clipPath id="egypt-circle">
        <circle cx="12" cy="12" r="11" />
      </clipPath>
      <g clipPath="url(#egypt-circle)">
        <rect x="0" y="0" width="24" height="8" fill="#CE1126" />
        <rect x="0" y="8" width="24" height="8" fill="#FFFFFF" />
        <rect x="0" y="16" width="24" height="8" fill="#111111" />
        <circle cx="12" cy="12" r="2.1" fill="#C09300" />
      </g>
    </svg>
  );
}

/** Crisp SVG Flag of Jordan (Yordania) */
function JordanFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5 rounded-full object-cover"
      aria-hidden="true"
    >
      <clipPath id="jordan-circle">
        <circle cx="12" cy="12" r="11" />
      </clipPath>
      <g clipPath="url(#jordan-circle)">
        <rect x="0" y="0" width="24" height="8" fill="#111111" />
        <rect x="0" y="8" width="24" height="8" fill="#FFFFFF" />
        <rect x="0" y="16" width="24" height="8" fill="#007A3D" />
        <polygon points="0,0 13,12 0,24" fill="#CE1126" />
        <circle cx="4.5" cy="12" r="1.4" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

const ELKAAFIE_PROJECTS: ForgeProps["projects"] = [
  {
    id: "persiapan-bahasa",
    label: "Kelas Bahasa",
    icon: BookOpen,
    tools: [],
    title: ["Kuasai", "Bahasa Arab", "Dari Nol."],
  },
  {
    id: "keberangkatan-al-azhar",
    label: "Al-Azhar Mesir",
    icon: Landmark,
    tools: [],
    title: ["Gerbang", "Kuliah S1", "Al-Azhar."],
  },
  {
    id: "kuliah-yordania",
    label: "Kuliah Yordania",
    icon: Compass,
    tools: [],
    title: ["Studi Islam", "Kampus", "Yordania."],
  },
  {
    id: "mahad-al-azhar",
    label: "Ma'had SMA",
    icon: School,
    tools: [],
    title: ["Jalur Dini", "Ma'had SMA", "Al-Azhar."],
  },
];

const QUICK_POINTS: Record<string, string[]> = {
  "persiapan-bahasa": [
    "100% Online via Zoom & Meet",
    "Kitab Standar Markaz Tathwir",
    "Tryout Ujian Tahdid Mustawa",
  ],
  "keberangkatan-al-azhar": [
    "Terjemah & Legalisasi Berkas",
    "Visa Kedubes & Tiket Pesawat",
    "Penjemputan & Asrama Kairo",
  ],
  "kuliah-yordania": [
    "Langsung Berangkat Tanpa Tes",
    "Sistem SKS (Lulus < 4 Tahun)",
    "Visa, Tiket & Asrama Amman",
  ],
  "mahad-al-azhar": [
    "Full Beasiswa Pendidikan",
    "Lulus Langsung S1 Tanpa Tes",
    "Asrama Pelajar Indonesia",
  ],
};

const SELECTOR_OPTIONS: InteractiveSelectorOption[] = [
  {
    id: "persiapan-bahasa",
    title: "Kelas Bahasa Arab",
    description: "Persiapan Ujian Tahdid Mustawa (Online)",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-10.jpeg",
    badge: "Paling Diminati",
    icon: <BookOpen className="size-4 text-[#F59E0B]" />,
  },
  {
    id: "keberangkatan-al-azhar",
    title: "Kuliah S1 Al-Azhar Mesir",
    description: "Berkas, Visa, Tiket hingga Asrama Kairo",
    image: "/images/gallery/IMG-20251020-WA0031-scaled.jpg",
    badge: "Pendampingan Penuh",
    icon: <EgyptFlagIcon />,
  },
  {
    id: "kuliah-yordania",
    title: "Kuliah di Yordania",
    description: "Jalur Langsung Tanpa Tes • Sistem SKS",
    image: "/images/gallery/ju.jpg",
    badge: "Tanpa Tes Masuk",
    icon: <JordanFlagIcon />,
  },
  {
    id: "mahad-al-azhar",
    title: "Ma'had (SMA) Al-Azhar",
    description: "Jalur Akselerasi Menuju S1 Al-Azhar",
    image: "/images/gallery/Al-Azhar-University-Cairo-Egypt.jpg",
    badge: "Full Beasiswa",
    icon: <School className="size-4 text-[#F59E0B]" />,
  },
];

export default function HeroSection({ onOpenRegister }: HeroSectionProps) {
  return (
    <div id="beranda" className="relative">
      <Forge
        showNavbar={false}
        brand={{ name: "El-Kaafie Center", href: "#beranda" }}
        projects={ELKAAFIE_PROJECTS}
        defaultProject="keberangkatan-al-azhar"
        copy={{
          eyebrow: "Konsultan Pendidikan Timur Tengah",
          subtext:
            "Pendampingan resmi dari nol di Indonesia hingga tiba di kampus impian Anda — mulai dari kursus Bahasa Arab, persiapan tes seleksi, hingga visa & asrama.",
          primary: { label: "Daftar & Konsultasi", href: "#program" },
          secondary: { label: "Lihat Semua Program", href: "#program" },
          picker: "Pilih tujuan studi Anda",
          hint: "",
          trust: [
            "99% Kelulusan Hadatsah Muadalah",
            "100% Kurikulum Markaz Tathwir",
            "Pendampingan Penuh Kairo & Amman",
          ],
        }}
        theme={{
          page: "#092E2A",
          card: "#0F4C45",
          ink: "#F8FAF9",
          grey: "#B7CFCB",
          accent: "#F59E0B",
          accentDeep: "#D97706",
          onAccent: "#092E2A",
          line: "rgba(255, 255, 255, 0.16)",
        }}
        shader={{
          base: [0.035, 0.18, 0.165],
          light: [0.96, 0.72, 0.35],
          intensity: 0.9,
          speed: 0.5,
          resolution: 0.4,
        }}
        splash={{ enabled: false }}
        intro={{ enabled: true, delay: 0.05, reveal: 0.7, scale: 1.02, blur: 4 }}
        onPrimaryClick={(projectId) => onOpenRegister(projectId)}
        onSecondaryClick={() => {
          document.getElementById("program")?.scrollIntoView({ behavior: "smooth" });
        }}
        renderBoard={(activeProjectId, onSelectProject) => {
          const activeIdx = Math.max(
            0,
            SELECTOR_OPTIONS.findIndex((opt) => opt.id === activeProjectId)
          );
          const program =
            PROGRAMS.find((item) => item.id === activeProjectId) ?? PROGRAMS[1];
          const points = QUICK_POINTS[program.id] ?? program.highlights.slice(0, 3);

          return (
            <div className="space-y-3">
              {/* Interactive Accordion Photo Selector */}
              <InteractiveSelector
                options={SELECTOR_OPTIONS}
                activeIndex={activeIdx}
                onSelect={(_, option) => onSelectProject(option.id)}
              />

              {/* Compact Summary & CTA Bar */}
              <div className="rounded-[18px] border border-white/15 bg-[#0C3C36]/92 p-4 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.6)] backdrop-blur-md">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {points.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2 rounded-[10px] border border-white/10 bg-[#092E2A]/65 px-2.5 py-2 text-[12px] leading-snug text-white/95"
                    >
                      <CheckCircle2
                        aria-hidden
                        className="mt-0.5 size-3.5 shrink-0 text-[#F59E0B]"
                      />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[10.5px] font-medium tracking-wider text-[#B7CFCB] uppercase">
                      {program.priceNote}
                    </p>
                    <p className="text-[20px] font-bold text-white">
                      {program.price}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenRegister(program.id)}
                    className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#F59E0B] px-5 text-[14px] font-semibold text-[#092E2A] transition-colors hover:bg-[#D97706] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                  >
                    <span>Pilih Jalur Ini</span>
                    <ArrowRight aria-hidden className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        }}
      />
    </div>
  );
}
