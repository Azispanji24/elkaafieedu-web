"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { FAQS, CONTACT_INFO } from "@/data/elkaafieData";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import ScrollReveal, { ScrollStaggerGroup, ScrollStaggerItem } from "@/components/ScrollReveal";

export default function TestimonialFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-white">
      {/* Full-Width Stagger Testimonials Section (Edge-to-Edge) */}
      <div className="space-y-8 mb-16 sm:mb-20">
        <ScrollReveal>
          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <div className="max-w-2xl mx-auto">
              <span className="inline-block rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F4C45]">
                Testimoni Peserta &amp; Wali
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#092E2A]">
                Pengalaman{" "}
                <span className="font-serif italic font-semibold text-[#0F4C45]">
                  Santri &amp; Orang Tua
                </span>
              </h2>
              <p className="mt-2.5 text-sm text-[#435B55] leading-relaxed">
                Geser atau klik kartu untuk membaca cerita peserta dan wali santri selama mengikuti
                pembinaan di El-Kaafie Center.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <StaggerTestimonials />
        </ScrollReveal>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* 5:7 FAQ Header & Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <ScrollReveal>
              <div className="flex flex-col items-center lg:items-start">
                <span className="inline-block rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                  Pertanyaan Umum (FAQ)
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2421] text-center lg:text-left">
                  Pertanyaan yang Sering{" "}
                  <span className="font-serif italic font-semibold text-[#0F4C45]">
                    Diajukan Wali &amp; Santri
                  </span>
                </h2>
                <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-[#0F2421]/70 leading-relaxed text-center lg:text-left">
                  Hal yang paling sering ditanyakan oleh calon mahasiswa dan orang tua sebelum
                  memutuskan bergabung.
                </p>
              </div>

              <div className="mt-5 rounded-2xl bg-[#F8FAF9] border border-[#0F4C45]/10 p-5 space-y-2">
                <p className="text-sm font-extrabold text-[#0F4C45]">Masih punya pertanyaan lain?</p>
                <p className="text-xs text-[#0F2421]/70">
                  Tim konsultan kami siap membantu menjawab pertanyaan Anda via WhatsApp resmi.
                </p>
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] text-xs font-bold text-[#0F4C45] hover:text-[#D97706] transition-colors pt-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat Langsung dengan Konsultan</span>
                </a>
              </div>
            </ScrollReveal>
          </div>

          <ScrollStaggerGroup className="lg:col-span-7 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <ScrollStaggerItem key={idx}>
                  <div
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-[#0F4C45]/30 bg-[#F8FAF9]"
                        : "border-[#0F4C45]/10 bg-white hover:border-[#0F4C45]/25"
                    }`}
                  >
                    <button
                      id={`faq-btn-${idx}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 min-h-[44px] text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#0F2421]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-5 h-5 text-[#0F4C45] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${idx}`}
                          role="region"
                          aria-labelledby={`faq-btn-${idx}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-[#0F2421]/75 leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStaggerGroup>
        </div>
      </div>
    </section>
  );
}
