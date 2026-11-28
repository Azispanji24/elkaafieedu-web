"use client";

import React from "react";
import { ShieldCheck, BookOpen, Globe2, Award, PlaneTakeoff, Users } from "lucide-react";

const PILLARS = [
  { icon: BookOpen, text: "Kurikulum Resmi Markaz Tathwir Mesir" },
  { icon: Award, text: "99% Kelulusan Ujian Hadatsah Muadalah" },
  { icon: Users, text: "Binaan Langsung Dr. H. Rizzaldy Satria Wiwaha, Lc., M.Hum." },
  { icon: PlaneTakeoff, text: "Pendampingan Penuh Jakarta – Kairo & Yordania" },
  { icon: Globe2, text: "Jalur S1 Al-Azhar, Yordania & Ma'had SMA Full Beasiswa" },
  { icon: ShieldCheck, text: "Konsultasi & Pemberkasan Resmi OIAA" },
];

export default function TrustMarquee() {
  return (
    <div className="bg-[#092E2A] text-white py-3.5 border-y border-emerald-800/40 overflow-hidden">
      <div className="animate-marquee flex items-center gap-8">
        {[...PILLARS, ...PILLARS].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-emerald-50/90 whitespace-nowrap"
            >
              <Icon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{item.text}</span>
              <span className="text-emerald-600 ml-4">•</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
