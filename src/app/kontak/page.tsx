"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import { CONTACT_INFO, PROGRAMS, VALIDATION_NOTES } from "@/data/elkaafieData";

export default function KontakPage() {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [program, setProgram] = useState(PROGRAMS[0].title);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSimulatedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim()) return;
    setSubmitted(true);
  };

  return (
    <SiteShell>
      {(onOpenRegister) => (
        <>
          <PageHeader
            breadcrumbs={[
              { label: "Beranda", href: "/" },
              { label: "Kontak" },
            ]}
            eyebrow="Hubungi Kami"
            title="Kontak &"
            titleAccent="Konsultasi Resmi"
            description="Tim admin dan pembina El-Kaafie Center siap melayani konsultasi calon mahasiswa maupun orang tua/wali terkait jalur masuk Al-Azhar Mesir, Yordania, dan Ma'had SMA."
            imageSrc="/images/headers/header-kontak.jpg"
            imageAlt="Serambi masjid dan kampus Al-Azhar Kairo"
          />

          <section className="py-8 sm:py-16 bg-[#F8FAF9]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              {/* Left: Verified Contact Info */}
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-3xl bg-white border border-[#0F4C45]/12 p-4 sm:p-8 shadow-sm space-y-5 sm:space-y-6">
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#092E2A] text-center sm:text-left">
                    Informasi Kontak <span className="font-serif italic font-semibold text-[#0F4C45]">Resmi</span>
                  </h2>

                  <div className="space-y-3 sm:space-y-4">
                    <a
                      href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 p-3 sm:p-3.5 rounded-2xl bg-[#F4F8F6] hover:bg-[#EAF3F0] border border-[#0F4C45]/10 transition-colors"
                    >
                      <Phone className="w-4 sm:w-5 h-4 sm:h-5 text-[#0F4C45] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C45]">
                          WhatsApp Admin Utama
                        </p>
                        <p className="text-sm sm:text-base font-extrabold text-[#092E2A] mt-0.5">
                          {CONTACT_INFO.whatsappPrimaryDisplay}
                        </p>
                      </div>
                    </a>

                    <a
                      href={`https://wa.me/${CONTACT_INFO.whatsappSecondary}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 p-3 sm:p-3.5 rounded-2xl bg-[#F4F8F6] hover:bg-[#EAF3F0] border border-[#0F4C45]/10 transition-colors"
                    >
                      <Phone className="w-4 sm:w-5 h-4 sm:h-5 text-[#0F4C45] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C45]">
                          WhatsApp Admin Pendamping
                        </p>
                        <p className="text-sm sm:text-base font-extrabold text-[#092E2A] mt-0.5">
                          {CONTACT_INFO.whatsappSecondaryDisplay}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-3 p-3 sm:p-3.5 rounded-2xl bg-[#F4F8F6] border border-[#0F4C45]/10">
                      <Mail className="w-4 sm:w-5 h-4 sm:h-5 text-[#0F4C45] shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="space-y-0.5 sm:space-y-1">
                        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C45]">
                          Email Resmi
                        </p>
                        <a
                          href={`mailto:${CONTACT_INFO.emailPrimary}`}
                          className="block text-xs sm:text-sm font-bold text-[#092E2A] hover:underline break-all"
                        >
                          {CONTACT_INFO.emailPrimary}
                        </a>
                        <a
                          href={`mailto:${CONTACT_INFO.emailAcademic}`}
                          className="block text-[11px] sm:text-xs font-semibold text-[#435B55] hover:underline break-all"
                        >
                          {CONTACT_INFO.emailAcademic}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 sm:p-3.5 rounded-2xl bg-[#F4F8F6] border border-[#0F4C45]/10">
                      <MapPin className="w-4 sm:w-5 h-4 sm:h-5 text-[#0F4C45] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0F4C45]">
                          Alamat Kantor
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-[#092E2A] leading-relaxed mt-0.5">
                          {CONTACT_INFO.address}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Conflict Validation Note */}
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 sm:p-3.5 flex items-start gap-2 text-xs text-amber-900 leading-relaxed">
                    <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{VALIDATION_NOTES.whatsappConflict}</span>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-1">
                    <a
                      href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#092E2A] text-white px-5 py-3 sm:py-3.5 min-h-[44px] sm:min-h-[48px] text-xs sm:text-sm font-bold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Chat Langsung via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenRegister()}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#0F4C45]/20 bg-white hover:bg-[#F1F7F5] text-[#0F4C45] px-5 py-2.5 sm:py-3 min-h-[44px] sm:min-h-[46px] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      <span>Buka Formulir Pendaftaran</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Simulated Prototype Consultation Form */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-white border border-[#0F4C45]/12 p-4 sm:p-8 shadow-sm space-y-5 sm:space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="w-full sm:w-auto text-center sm:text-left">
                      <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#092E2A]">
                        Formulir Permohonan <span className="font-serif italic font-semibold text-[#0F4C45]">Konsultasi</span>
                      </h2>
                      <p className="text-xs sm:text-sm text-[#435B55] mt-1">
                        Antarmuka formulir untuk kebutuhan review prototipe (tanpa pengiriman
                        backend/database).
                      </p>
                    </div>
                    <span className="rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-[11px] font-bold">
                      Prototype Only
                    </span>
                  </div>

                  {submitted ? (
                    <div className="rounded-2xl bg-[#EAF3F0] border border-[#0F4C45]/20 p-6 space-y-3">
                      <div className="flex items-center gap-2 text-[#0F4C45] font-extrabold text-base">
                        <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                        <span>Simulasi Pengiriman Berhasil (Mode Prototipe)</span>
                      </div>
                      <p className="text-sm text-[#0F2421]/80 leading-relaxed">
                        Terima kasih, <strong>{name}</strong>. Pada versi produksi, pesan untuk
                        program <strong>{program}</strong> akan diteruskan ke tim admin. Untuk
                        konsultasi nyata saat ini, silakan lanjutkan melalui WhatsApp Admin.
                      </p>
                      <div className="flex flex-wrap gap-3 pt-2">
                        <a
                          href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}?text=${encodeURIComponent(
                            `Assalamu'alaikum Admin El-Kaafie Center, saya ${name} ingin konsultasi mengenai ${program}. ${message}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#0F4C45] text-white px-5 py-2.5 text-xs font-bold"
                        >
                          <span>Kirim via WhatsApp Sekarang</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="rounded-full border border-[#0F4C45]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#0F4C45] cursor-pointer"
                        >
                          Reset Simulasi
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSimulatedSubmit} className="space-y-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold text-[#092E2A] mb-1.5"
                        >
                          Nama Lengkap Calon Peserta / Wali
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Contoh: Ahmad Fauzan"
                          className="w-full rounded-xl border border-[#0F4C45]/20 bg-[#F8FAF9] px-4 py-3 text-base sm:text-sm text-[#092E2A] focus:outline-none focus:ring-2 focus:ring-[#0F4C45]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-wa"
                            className="block text-xs font-bold text-[#092E2A] mb-1.5"
                          >
                            Nomor WhatsApp Aktif
                          </label>
                          <input
                            id="contact-wa"
                            type="tel"
                            required
                            value={whatsapp}
                            onChange={(e) => setWhatsapp(e.target.value)}
                            placeholder="08xx-xxxx-xxxx"
                            className="w-full rounded-xl border border-[#0F4C45]/20 bg-[#F8FAF9] px-4 py-3 text-base sm:text-sm text-[#092E2A] focus:outline-none focus:ring-2 focus:ring-[#0F4C45]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-program"
                            className="block text-xs font-bold text-[#092E2A] mb-1.5"
                          >
                            Program yang Diminati
                          </label>
                          <select
                            id="contact-program"
                            value={program}
                            onChange={(e) => setProgram(e.target.value)}
                            className="w-full rounded-xl border border-[#0F4C45]/20 bg-[#F8FAF9] px-4 py-3 text-base sm:text-sm text-[#092E2A] focus:outline-none focus:ring-2 focus:ring-[#0F4C45]"
                          >
                            {PROGRAMS.map((p) => (
                              <option key={p.id} value={p.title}>
                                {p.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-bold text-[#092E2A] mb-1.5"
                        >
                          Pertanyaan atau Rencana Studi
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tuliskan jenjang pendidikan saat ini atau pertanyaan seputar jadwal/persyaratan..."
                          className="w-full rounded-xl border border-[#0F4C45]/20 bg-[#F8FAF9] px-4 py-3 text-base sm:text-sm text-[#092E2A] focus:outline-none focus:ring-2 focus:ring-[#0F4C45]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#D97706] to-[#B45309] hover:opacity-95 text-white px-7 py-3.5 min-h-[48px] text-sm font-extrabold shadow-md transition-all cursor-pointer"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Kirim Pesan (Simulasi Prototipe)</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </SiteShell>
  );
}
