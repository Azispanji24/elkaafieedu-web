"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronDown, MessageCircle } from "lucide-react";
import { TESTIMONIAL, FAQS, CONTACT_INFO } from "@/data/elkaafieData";

export default function TestimonialFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16 sm:space-y-20">
        {/* Stitch Full-Width Testimonial Spotlight Card */}
        <div className="rounded-3xl bg-[#092E2A] text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="h-16 w-16 rounded-full bg-amber-400 text-[#092E2A] flex items-center justify-center text-xl font-extrabold mb-3 shadow-md">
                ZP
              </div>
              <h3 className="text-lg font-extrabold text-white">{TESTIMONIAL.name}</h3>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mt-1">
                {TESTIMONIAL.affiliation}
              </p>
              <div className="flex items-center gap-1 mt-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-2 text-xs font-bold text-amber-300">
                  {TESTIMONIAL.rating.toFixed(1)}
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              <Quote className="w-9 h-9 text-amber-400/40" />
              <p className="font-serif italic text-base sm:text-xl text-emerald-50/95 leading-relaxed">
                &ldquo;{TESTIMONIAL.quote}&rdquo;
              </p>
              <p className="text-xs text-emerald-200/75 pt-1">
                Testimoni Peserta Bimbingan El-Kaafie Center • Terverifikasi
              </p>
            </div>
          </div>
        </div>

        {/* 5:7 FAQ Header & Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="inline-block rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                Pertanyaan Umum (FAQ)
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F2421]">
                Pertanyaan yang Sering{" "}
                <span className="font-serif italic font-semibold text-[#0F4C45]">
                  Diajukan Wali &amp; Santri
                </span>
              </h2>
              <p className="mt-3 text-sm text-[#0F2421]/70 leading-relaxed">
                Hal yang paling sering ditanyakan oleh calon mahasiswa dan orang tua sebelum
                memutuskan bergabung.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8FAF9] border border-[#0F4C45]/10 p-5 space-y-2">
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
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
