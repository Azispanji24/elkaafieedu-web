"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, CheckCircle2, ExternalLink, MessageCircle } from "lucide-react";
import { PROGRAMS, CONTACT_INFO } from "@/data/elkaafieData";

interface RegistrationModalProps {
  isOpen: boolean;
  initialProgramId?: string;
  onClose: () => void;
}

export default function RegistrationModal({
  isOpen,
  initialProgramId,
  onClose,
}: RegistrationModalProps) {
  const [selectedProgramId, setSelectedProgramId] = useState<string>(
    initialProgramId || PROGRAMS[0].id
  );
  const [nama, setNama] = useState("");
  const [asalSekolah, setAsalSekolah] = useState("");
  const [noWa, setNoWa] = useState("");
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (initialProgramId) {
      setSelectedProgramId(initialProgramId);
    }
  }, [initialProgramId]);

  useEffect(() => {
    if (!isOpen) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      requestAnimationFrame(() => lastFocusedRef.current?.focus());
    };
  }, [isOpen, onClose]);

  const selectedProgram =
    PROGRAMS.find((p) => p.id === selectedProgramId) ?? PROGRAMS[0];

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Assalamu'alaikum Admin El-Kaafie Center,%0A%0ASaya ingin mendaftar program:%0A*${encodeURIComponent(
      selectedProgram.title
    )}*%0A%0A- Nama Lengkap: ${encodeURIComponent(
      nama || "-"
    )}%0A- Asal Sekolah/Pesantren: ${encodeURIComponent(
      asalSekolah || "-"
    )}%0A- No. WhatsApp: ${encodeURIComponent(noWa || "-")}%0A%0AMohon informasi langkah selanjutnya. Terima kasih.`;
    window.open(`https://wa.me/${CONTACT_INFO.whatsappPrimary}?text=${msg}`, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Formulir Pendaftaran El-Kaafie Center"
            initial={{ scale: 0.95, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-2xl p-4 sm:p-8"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup Form Pendaftaran"
              className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-[#F2F6F5] text-[#0F2421] flex items-center justify-center hover:bg-[#0F4C45] hover:text-white transition-colors cursor-pointer z-10 shadow-sm"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div className="mb-4 sm:mb-5 pr-10 sm:pr-12">
              <span className="inline-block rounded-full bg-[#0F4C45]/10 px-3 py-1 text-[11px] sm:text-xs font-bold text-[#0F4C45]">
                Pendaftaran Online
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#092E2A] mt-1.5 sm:mt-2 leading-tight">
                Pilih Program yang Anda Minati
              </h3>
              <p className="text-xs sm:text-sm text-[#0F2421]/70 mt-1 leading-relaxed">
                Pilih jalur pembinaan di bawah, lalu lanjutkan konsultasi cepat via WhatsApp
                Admin atau isi Google Form resmi.
              </p>
            </div>

            {/* Step 1: Program Grid (Compact, landscape cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-5 sm:mb-6">
              {PROGRAMS.map((prog) => {
                const active = prog.id === selectedProgramId;
                return (
                  <button
                    type="button"
                    key={prog.id}
                    onClick={() => setSelectedProgramId(prog.id)}
                    className={`text-left rounded-2xl p-3 sm:p-4 min-h-[44px] border flex flex-col justify-between transition-all cursor-pointer ${
                      active
                        ? "border-[#0F4C45] bg-[#F1F7F5] ring-2 ring-[#0F4C45]/18 shadow-sm"
                        : "border-[#0F4C45]/12 bg-white hover:border-[#0F4C45]/35 hover:bg-[#F8FAF9]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#0F4C45]">
                          {prog.country}
                        </span>
                        {active && (
                          <CheckCircle2 className="w-4 h-4 text-[#0F4C45] shrink-0" />
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-[#092E2A] mt-0.5 sm:mt-1 leading-snug">
                        {prog.title}
                      </p>
                    </div>
                    <p className="text-xs font-bold text-[#D97706] mt-1.5 sm:mt-2">
                      {prog.price}{" "}
                      <span className="text-[#0F2421]/55 font-normal text-[11px] sm:text-xs">
                        ({prog.priceNote})
                      </span>
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Step 2: Quick Form */}
            <form onSubmit={handleWhatsAppSubmit} className="space-y-3 sm:space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                <div>
                  <label htmlFor="reg-nama" className="block text-xs font-bold text-[#0F2421] mb-1">
                    Nama Lengkap Calon Peserta
                  </label>
                  <input
                    id="reg-nama"
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Contoh: Ahmad Fauzan"
                    className="w-full rounded-xl border border-[#0F4C45]/20 px-3 py-2 sm:px-3.5 sm:py-2.5 min-h-[42px] sm:min-h-[44px] text-sm focus:outline-none focus:border-[#0F4C45]"
                  />
                </div>
                <div>
                  <label htmlFor="reg-wa" className="block text-xs font-bold text-[#0F2421] mb-1">
                    No. WhatsApp Aktif
                  </label>
                  <input
                    id="reg-wa"
                    type="tel"
                    required
                    value={noWa}
                    onChange={(e) => setNoWa(e.target.value)}
                    placeholder="0812-xxxx-xxxx"
                    className="w-full rounded-xl border border-[#0F4C45]/20 px-3 py-2 sm:px-3.5 sm:py-2.5 min-h-[42px] sm:min-h-[44px] text-sm focus:outline-none focus:border-[#0F4C45]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reg-asal" className="block text-xs font-bold text-[#0F2421] mb-1">
                  Asal Sekolah / Pondok Pesantren
                </label>
                <input
                  id="reg-asal"
                  type="text"
                  required
                  value={asalSekolah}
                  onChange={(e) => setAsalSekolah(e.target.value)}
                  placeholder="Contoh: Pondok Pesantren ... / MAN ..."
                  className="w-full rounded-xl border border-[#0F4C45]/20 px-3 py-2 sm:px-3.5 sm:py-2.5 min-h-[42px] sm:min-h-[44px] text-sm focus:outline-none focus:border-[#0F4C45]"
                />
              </div>

              <div className="pt-1.5 sm:pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#092E2A] text-white py-3 sm:py-3.5 px-5 min-h-[44px] text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Kirim Pendaftaran via WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={CONTACT_INFO.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0F4C45]/25 text-[#0F4C45] hover:bg-[#F2F6F5] py-2.5 sm:py-3.5 px-5 min-h-[42px] sm:min-h-[44px] text-xs sm:text-sm font-bold transition-all text-center"
                >
                  <span>Buka Google Form</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
