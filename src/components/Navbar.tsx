"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CONTACT_INFO } from "@/data/elkaafieData";

interface NavbarProps {
  onOpenRegister: (programId?: string) => void;
}

const NAV_LINKS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Program", href: "#program" },
  { label: "Alur Seleksi", href: "#alur-seleksi" },
  { label: "Pembina", href: "#pembina" },
  { label: "Galeri", href: "#galeri" },
  { label: "Artikel", href: "#artikel" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar({ onOpenRegister }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`mx-auto max-w-6xl pointer-events-auto transition-all duration-300 rounded-full border ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-[#0F4C45]/15 shadow-[0_12px_36px_-10px_rgba(15,76,69,0.16)] py-2.5 px-4 sm:px-6"
            : "bg-white/80 backdrop-blur-md border-[#0F4C45]/10 shadow-[0_8px_24px_-12px_rgba(15,76,69,0.1)] py-3 px-4 sm:px-6"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#beranda" className="flex items-center shrink-0 group">
            <Image
              src="/images/logo-elkaafie.png"
              alt="El-Kaafie Center — Konsultan Pendidikan Timur Tengah"
              width={180}
              height={72}
              className="h-9 sm:h-11 w-auto object-contain transition-transform group-hover:scale-105"
              priority
            />
          </a>

          {/* Desktop Navigation — stays visible on scroll */}
          <nav className="hidden lg:flex items-center gap-0.5 bg-[#F2F6F5] p-1 rounded-full border border-[#0F4C45]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#0F2421]/80 hover:text-[#0F4C45] hover:bg-white rounded-full transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold whitespace-nowrap text-[#0F4C45] hover:bg-[#0F4C45]/8 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{CONTACT_INFO.whatsappPrimaryDisplay}</span>
            </a>

            <button
              onClick={() => onOpenRegister()}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0F4C45] hover:bg-[#092E2A] text-white px-4 py-2 text-xs font-bold whitespace-nowrap shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <span>Daftar Sekarang</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-full bg-[#F2F6F5] text-[#0F4C45] hover:bg-[#0F4C45]/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-auto max-w-6xl mt-2 pointer-events-auto rounded-3xl bg-white/95 backdrop-blur-xl border border-[#0F4C45]/15 shadow-xl p-5"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 min-h-[44px] flex items-center rounded-xl text-sm font-semibold text-[#0F2421] hover:bg-[#F2F6F5] hover:text-[#0F4C45] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[#0F4C45]/10 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenRegister();
                }}
                className="w-full flex items-center justify-center gap-2 rounded-full bg-[#0F4C45] text-white py-3 text-sm font-bold shadow-sm cursor-pointer"
              >
                <span>Daftar Sekarang</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 rounded-full border border-[#0F4C45]/20 text-[#0F4C45] py-2.5 text-sm font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp Admin ({CONTACT_INFO.whatsappPrimaryDisplay})</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
