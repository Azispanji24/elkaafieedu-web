"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import AlAzharJourney from "@/components/AlAzharJourney";
import {
  CONTACT_INFO,
  FAQS,
  GALLERY_ITEMS,
  PROGRAMS,
  ProgramItem,
  SELECTION_STEPS,
  VALIDATION_NOTES,
} from "@/data/elkaafieData";

interface ProgramDetailClientProps {
  program: ProgramItem;
}

interface PathwayStep {
  step: number;
  title: string;
  tag: string;
  description: string;
}

const JORDAN_STEPS: PathwayStep[] = [
  {
    step: 1,
    title: "Konsultasi & Pendaftaran Jalur Tanpa Tes",
    tag: "2x Pembukaan / Tahun",
    description:
      "Calon mahasiswa berkonsultasi mengenai pilihan kampus dan jurusan S1 di Yordania melalui jalur langsung tanpa tes seleksi masuk.",
  },
  {
    step: 2,
    title: "Penyiapan & Legalisir Dokumen Wajib",
    tag: "Pemberkasan",
    description:
      "Menyiapkan paspor asli, fotokopi ijazah dan transkrip nilai yang telah dilegalisir, akte kelahiran, serta pas foto 4×6 untuk proses penyetaraan ijazah.",
  },
  {
    step: 3,
    title: "Pengurusan Visa Yordania, Asuransi & Tiket",
    tag: "Pra-Keberangkatan",
    description:
      "El-Kaafie Center mengurus visa masuk Yordania, asuransi penerbangan internasional, tiket Jakarta–Amman, serta pembekalan pra-keberangkatan dan seragam.",
  },
  {
    step: 4,
    title: "Penjemputan, Penyetaraan & Asrama di Yordania",
    tag: "Kedatangan Amman",
    description:
      "Pendampingan keberangkatan dan penjemputan menuju kota tujuan, penyetaraan ijazah di Kementerian Yordania, administrasi universitas, iuran HPMI, dan sewa tempat tinggal 1 bulan pertama.",
  },
];

const MAHAD_STEPS: PathwayStep[] = [
  {
    step: 1,
    title: "Konsultasi Kelayakan Jenjang SMP–SMA",
    tag: "Tahap Awal",
    description:
      "Pemetaan latar belakang pendidikan pelajar usia SMP/SMA yang menargetkan sekolah formal di bawah lembaga Al-Azhar Kairo, Mesir.",
  },
  {
    step: 2,
    title: "Persiapan Bahasa & Pemberkasan Pendaftaran",
    tag: "Persiapan",
    description:
      "Pembinaan penguasaan bahasa Arab dasar bersama pengajar serta penyiapan berkas pendaftaran resmi Ma'had Al-Azhar oleh tim El-Kaafie Center.",
  },
  {
    step: 3,
    title: "Pendampingan Keberangkatan & Asrama Kairo",
    tag: "Penempatan",
    description:
      "Pengurusan keberangkatan menuju Kairo dan penempatan di asrama khusus pelajar Indonesia dengan lingkungan keilmuan internasional.",
  },
  {
    step: 4,
    title: "Pendidikan Formal Ma'had & Jalur ke S1",
    tag: "Full Beasiswa Pendidikan",
    description:
      "Menempuh pendidikan formal bersama ulama dan pengajar native dengan beasiswa biaya pendidikan penuh, sebagai jalur akselerasi menuju S1 Al-Azhar tanpa tes.",
  },
];

const PATHWAY_META: Record<
  string,
  {
    audience: string[];
    stepRange: number[];
    galleryCategories: string[];
    faqIndices: number[];
    validationNote?: string;
  }
> = {
  "persiapan-bahasa-arab": {
    audience: [
      "Lulusan SMA/MA/SMK atau santri pesantren yang ingin melanjutkan kuliah S1 di Universitas Al-Azhar Kairo",
      "Calon peserta yang ingin memetakan dan menguatkan kemampuan bahasa Arab dari dasar hingga siap Ujian Tahdid Mustawa",
      "Peserta dari seluruh Indonesia yang membutuhkan kelas daring fleksibel berbasis kurikulum Markaz Tathwir",
    ],
    stepRange: [1, 2, 3, 4],
    galleryCategories: ["Kelas Persiapan Bahasa", "Tahdid Mustawa"],
    faqIndices: [0, 1, 4],
    validationNote: VALIDATION_NOTES.arabicDuration,
  },
  "kuliah-al-azhar": {
    audience: [
      "Calon mahasiswa yang telah lulus tahapan seleksi / Ujian Hadatsah Muadalah Universitas Al-Azhar Mesir",
      "Orang tua/wali santri yang menginginkan pendampingan legalisasi berkas, visa, tiket, hingga penempatan asrama di Kairo secara aman",
      "Mahasiswa baru Al-Azhar yang membutuhkan asistensi adaptasi awal dan administrasi daftar ulang fakultas di Mesir",
    ],
    stepRange: [5, 6, 7],
    galleryCategories: ["Dauroh Lughowy", "Hadatsah Muadalah", "Keberangkatan Al-Azhar"],
    faqIndices: [1, 3, 4],
  },
  "kuliah-yordania": {
    audience: [
      "Lulusan SMA/MA/Pesantren yang ingin menempuh studi S1 di universitas terkemuka Yordania melalui jalur langsung tanpa tes masuk",
      "Calon mahasiswa yang mencari sistem perkuliahan SKS modern dengan peluang lulus kurang dari 4 tahun melalui semester pendek",
      "Pelajar yang berminat pada lingkungan keislaman klasik, talaqqi bersanad, serta kemudahan akses umrah",
    ],
    stepRange: [],
    galleryCategories: ["Keberangkatan Al-Azhar"],
    faqIndices: [2, 4],
    validationNote: VALIDATION_NOTES.jordanCost,
  },
  "mahad-al-azhar": {
    audience: [
      "Pelajar Indonesia usia SMP/SMA yang ingin menempuh pendidikan formal langsung di bawah lembaga Al-Azhar Kairo, Mesir",
      "Santri yang menargetkan jalur akselerasi agar dapat melanjutkan ke jenjang S1 Universitas Al-Azhar tanpa tes masuk",
      "Keluarga yang mencari program pendidikan formal Al-Azhar dengan pembinaan ulama & native speaker serta beasiswa pendidikan",
    ],
    stepRange: [],
    galleryCategories: ["Keberangkatan Al-Azhar", "Kelas Persiapan Bahasa"],
    faqIndices: [1, 4],
    validationNote:
      "Rincian biaya pengurusan keberangkatan, jadwal seleksi/wawancara, dan tenggat berkas Ma'had (SMA) Al-Azhar menunggu konfirmasi final dari tim admin El-Kaafie Center.",
  },
};

export default function ProgramDetailClient({ program }: ProgramDetailClientProps) {
  const meta = PATHWAY_META[program.slug] ?? PATHWAY_META["persiapan-bahasa-arab"];
  const relevantSteps: PathwayStep[] =
    program.slug === "kuliah-yordania"
      ? JORDAN_STEPS
      : program.slug === "mahad-al-azhar"
      ? MAHAD_STEPS
      : SELECTION_STEPS.filter((s) => meta.stepRange.includes(s.step));
  const relevantGallery = GALLERY_ITEMS.filter((g) =>
    meta.galleryCategories.includes(g.category)
  ).slice(0, 3);
  const relevantFaqs = meta.faqIndices.map((idx) => FAQS[idx]).filter(Boolean);
  const otherPrograms = PROGRAMS.filter((p) => p.slug !== program.slug);

  return (
    <SiteShell>
      {(onOpenRegister) => (
        <>
          <PageHeader
            breadcrumbs={[
              { label: "Beranda", href: "/" },
              { label: "Program", href: "/program" },
              { label: program.title },
            ]}
            eyebrow={`${program.badge} • ${program.country}`}
            title={program.title}
            description={program.subtitle}
          />

          <section className="py-10 sm:py-14 bg-[#F8FAF9]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
              {/* Quick 4-Program Switcher Bar */}
              <nav
                aria-label="Pindah langsung ke program lain"
                className="flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#0F4C45]/12"
              >
                {PROGRAMS.map((prog, idx) => {
                  const isCurrent = prog.slug === program.slug;
                  return (
                    <Link
                      key={prog.id}
                      href={`/program/${prog.slug}`}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold transition-all ${
                        isCurrent
                          ? "bg-[#0F4C45] text-white"
                          : "bg-white border border-[#0F4C45]/18 text-[#0F4C45] hover:border-[#0F4C45] hover:bg-[#F1F7F5]"
                      }`}
                    >
                      <span
                        className={`text-[11px] font-extrabold tabular-nums ${
                          isCurrent ? "text-amber-300" : "text-[#D97706]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{prog.title}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Overview & Action Card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <div className="relative h-64 sm:h-80 w-full rounded-3xl overflow-hidden bg-[#092E2A] shadow-md">
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="rounded-3xl bg-white border border-[#0F4C45]/10 p-6 sm:p-8 shadow-sm space-y-4">
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#092E2A]">
                      Gambaran <span className="font-serif italic font-semibold text-[#0F4C45]">Program</span>
                    </h2>
                    <p className="text-sm sm:text-base text-[#435B55] leading-relaxed">
                      {program.description}
                    </p>

                    <div className="pt-4 border-t border-[#0F4C45]/10">
                      <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#D97706] mb-3 flex items-center gap-2">
                        <Users className="w-4 h-4" aria-hidden="true" />
                        <span>Siapa yang Cocok Mengikuti Program Ini?</span>
                      </h3>
                      <ul className="space-y-2.5">
                        {meta.audience.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[#0F2421]/85"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#0F4C45] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Sticky Right Summary Card */}
                <aside className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
                  <div className="rounded-3xl bg-white border border-[#0F4C45]/14 p-6 sm:p-8 shadow-md space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-xs font-bold">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        {program.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F6F5] px-3 py-1 text-xs font-bold text-[#0F4C45]">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {program.country}
                      </span>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0F2421]/55">
                        Biaya / Skema Program
                      </p>
                      <p className="text-3xl font-extrabold text-[#0F4C45] mt-1">
                        {program.price}
                      </p>
                      <p className="text-xs font-semibold text-[#0F2421]/65 mt-0.5">
                        {program.priceNote}
                      </p>
                    </div>

                    <div className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-[#0F2421]/80 bg-[#F4F8F6] rounded-2xl p-3.5 border border-[#0F4C45]/10">
                      <Clock className="w-4 h-4 text-[#0F4C45] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{program.duration}</span>
                    </div>

                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#D97706] mb-3">
                        {program.includesTitle}
                      </p>
                      <ul className="space-y-2">
                        {program.includes.map((inc, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#0F2421]/85"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#D97706] mt-1.5 shrink-0" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {meta.validationNote && (
                      <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 flex items-start gap-2 text-xs text-amber-900 leading-relaxed">
                        <AlertCircle
                          className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{meta.validationNote}</span>
                      </div>
                    )}

                    <div className="flex flex-col gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => onOpenRegister(program.id)}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#D97706] to-[#B45309] hover:opacity-95 text-white px-6 py-3.5 min-h-[48px] text-sm font-extrabold shadow-md transition-all cursor-pointer"
                      >
                        <span>Daftar {program.title}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <a
                        href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}?text=${encodeURIComponent(
                          `Assalamu'alaikum Admin El-Kaafie Center, saya ingin konsultasi mengenai ${program.title}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#0F4C45]/20 bg-white hover:bg-[#F1F7F5] text-[#0F4C45] px-6 py-3 min-h-[46px] text-sm font-bold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Konsultasi via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </aside>
              </div>

              {/* Keunggulan & Tahapan Jalur Studi */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 rounded-3xl bg-white border border-[#0F4C45]/10 p-6 sm:p-8 shadow-sm">
                  <h2 className="text-xl font-extrabold tracking-tight text-[#092E2A] mb-4">
                    Keunggulan <span className="font-serif italic font-semibold text-[#0F4C45]">Utama</span>
                  </h2>
                  <ul className="space-y-3">
                    {program.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#0F2421]/85 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#0F4C45] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-7 rounded-3xl bg-white border border-[#0F4C45]/10 p-6 sm:p-8 shadow-sm">
                  <h2 className="text-xl font-extrabold tracking-tight text-[#092E2A] mb-4">
                    Alur Persiapan &amp; <span className="font-serif italic font-semibold text-[#0F4C45]">Perjalanan Studi</span>
                  </h2>
                  <div className="space-y-4">
                    {relevantSteps.map((st) => (
                      <div
                        key={st.step}
                        className="flex items-start gap-4 p-4 rounded-2xl bg-[#F8FAF9] border border-[#0F4C45]/10"
                      >
                        <div className="h-9 w-9 rounded-xl bg-[#0F4C45] text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                          {st.step}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm sm:text-base font-extrabold text-[#092E2A]">
                              {st.title}
                            </h3>
                            <span className="text-[10px] font-bold uppercase tracking-wider rounded-full bg-amber-100 text-amber-800 px-2 py-0.5">
                              {st.tag}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#435B55] mt-1 leading-relaxed">
                            {st.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Relocated Full 7-Stage Interactive Al-Azhar Journey (Only on /program/kuliah-al-azhar) */}
              {program.slug === "kuliah-al-azhar" && <AlAzharJourney />}

              {/* Dokumentasi Terkait */}
              {relevantGallery.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#092E2A]">
                      Dokumentasi <span className="font-serif italic font-semibold text-[#0F4C45]">Terkait</span>
                    </h2>
                    <Link
                      href="/galeri"
                      className="text-xs sm:text-sm font-bold text-[#0F4C45] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Lihat Semua Galeri</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {relevantGallery.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl bg-white border border-[#0F4C45]/10 overflow-hidden shadow-sm"
                      >
                        <div className="relative h-48 w-full bg-[#092E2A]">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <p className="text-xs font-extrabold text-[#092E2A]">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#435B55] mt-1">
                            {item.caption}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQ Relevan */}
              {relevantFaqs.length > 0 && (
                <div className="rounded-3xl bg-white border border-[#0F4C45]/10 p-6 sm:p-8 shadow-sm space-y-4">
                  <h2 className="text-xl font-extrabold tracking-tight text-[#092E2A] flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-[#0F4C45]" aria-hidden="true" />
                    <span>
                      Pertanyaan Umum <span className="font-serif italic font-semibold text-[#0F4C45]">Terkait</span>
                    </span>
                  </h2>
                  <div className="divide-y divide-[#0F4C45]/10">
                    {relevantFaqs.map((faq, idx) => (
                      <div key={idx} className="py-4 first:pt-2 last:pb-0">
                        <h3 className="text-sm sm:text-base font-bold text-[#092E2A]">
                          {faq.question}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#435B55] mt-1.5 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigasi Program Lainnya */}
              <div className="pt-4 border-t border-[#0F4C45]/10 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/program"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0F4C45] hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Kembali ke Semua Program</span>
                </Link>
                <div className="flex flex-wrap gap-2">
                  {otherPrograms.map((other) => (
                    <Link
                      key={other.id}
                      href={`/program/${other.slug}`}
                      className="rounded-full bg-white border border-[#0F4C45]/15 hover:border-[#0F4C45] px-4 py-2 text-xs font-bold text-[#0F4C45] transition-colors"
                    >
                      {other.title}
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
