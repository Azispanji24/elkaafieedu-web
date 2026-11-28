"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Headphones,
  Menu,
  X,
} from "lucide-react";
import { CONTACT_INFO, PROGRAMS } from "@/data/elkaafieData";

interface SiteNavbarProps {
  onOpenRegister: (programId?: string) => void;
}

const NAV_ITEMS = [
  { label: "Beranda", href: "/" },
  { label: "Program", href: "/program", hasDropdown: true },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Galeri", href: "/galeri" },
  { label: "Artikel", href: "/artikel" },
  { label: "Kontak", href: "/kontak" },
];

const PROGRAM_DROPDOWN_LINKS = [
  { label: "Semua Program", href: "/program", badge: "Overview" },
  {
    label: "Kelas Persiapan Bahasa Arab",
    href: "/program/persiapan-bahasa-arab",
    badge: "Online",
  },
  {
    label: "Program Kuliah Al-Azhar",
    href: "/program/kuliah-al-azhar",
    badge: "Mesir",
  },
  {
    label: "Program Kuliah Yordania",
    href: "/program/kuliah-yordania",
    badge: "Yordania",
  },
  {
    label: "Program Ma'had Al-Azhar",
    href: "/program/mahad-al-azhar",
    badge: "Beasiswa",
  },
];

export default function SiteNavbar({ onOpenRegister }: SiteNavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<number | null>(null);
  const [programDropdownOpen, setProgramDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProgramOpen, setMobileProgramOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProgramDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProgramDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProgramDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setProgramDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setProgramDropdownOpen(false);
    }, 140);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 pointer-events-none ${
        scrolled
          ? "px-3 pt-2.5 sm:px-6 lg:px-10"
          : "px-3 pt-3.5 sm:px-6 lg:px-10"
      }`}
    >
      <div
        className={`pointer-events-auto mx-auto max-w-[1180px] rounded-full border transition-all duration-300 flex items-center justify-between gap-2 sm:gap-3 ${
          scrolled
            ? "bg-[#092E2A]/95 border-emerald-500/25 shadow-[0_12px_40px_-6px_rgba(0,0,0,0.4)] px-3 py-1.5 sm:pl-4 sm:pr-2.5"
            : "bg-[#092E2A]/90 border-emerald-500/20 shadow-[0_8px_32px_-4px_rgba(0,0,0,0.3)] px-3.5 py-2 sm:pl-4 sm:pr-2.5"
        } backdrop-blur-xl`}
      >
        {/* Left: Brand Logo in white pill badge for contrast */}
        <Link
          href="/"
          className="inline-flex items-center shrink-0 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 rounded-full bg-white px-2.5 py-1 shadow-sm"
          aria-label="El-Kaafie Center Beranda"
        >
          <img
            src="/images/logo-elkaafie.png"
            alt="El-Kaafie Center"
            width={220}
            height={54}
            className="h-7 sm:h-8 lg:h-9 w-auto max-w-[170px] object-contain"
          />
        </Link>

        {/* Center: Sliding Magnetic Hover Pill Nav (Desktop) */}
        <nav
          className="hidden lg:flex items-center gap-0.5 relative"
          aria-label="Navigasi utama"
          onMouseLeave={() => setHoveredNav(null)}
        >
          {NAV_ITEMS.map((item, idx) => {
            const active = isActive(item.href);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => {
                    setHoveredNav(idx);
                    openDropdown();
                  }}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onFocus={() => setHoveredNav(idx)}
                      className={`relative px-3.5 py-2 rounded-full text-[0.84rem] font-bold whitespace-nowrap transition-colors inline-flex items-center gap-1 ${
                        active
                          ? "text-emerald-300 bg-white/12"
                          : "text-white/85 hover:text-white"
                      }`}
                    >
                      {hoveredNav === idx && !active && (
                        <motion.span
                          layoutId="site-nav-hover-pill"
                          className="absolute inset-0 rounded-full bg-white/10"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setProgramDropdownOpen((prev) => !prev)
                      }
                      aria-expanded={programDropdownOpen}
                      aria-haspopup="menu"
                      aria-label="Buka submenu Program"
                      className="relative z-10 -ml-2 mr-0.5 p-1.5 rounded-full text-emerald-300/80 hover:text-emerald-200 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          programDropdownOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Program Dropdown Panel */}
                  <AnimatePresence>
                    {programDropdownOpen && (
                      <motion.div
                        role="menu"
                        aria-label="Daftar Program El-Kaafie"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        onMouseEnter={openDropdown}
                        onMouseLeave={scheduleCloseDropdown}
                        className="absolute left-0 top-full mt-2.5 w-80 rounded-2xl bg-[#092E2A]/98 backdrop-blur-2xl border border-emerald-500/30 shadow-[0_20px_48px_-10px_rgba(0,0,0,0.5)] p-2 z-50 text-white"
                      >
                        {PROGRAM_DROPDOWN_LINKS.map((progLink, i) => {
                          const subActive = pathname === progLink.href;
                          return (
                            <Link
                              key={progLink.href}
                              href={progLink.href}
                              role="menuitem"
                              onClick={() => setProgramDropdownOpen(false)}
                              className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-[0.83rem] font-bold transition-colors ${
                                subActive
                                  ? "bg-white/15 text-emerald-300"
                                  : "text-white/85 hover:bg-white/10 hover:text-white"
                              } ${i === 0 ? "border-b border-emerald-500/20 mb-1 pb-2.5 rounded-b-lg" : ""}`}
                            >
                              <span>{progLink.label}</span>
                              <span
                                className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                  i === 0
                                    ? "bg-emerald-400 text-[#092E2A]"
                                    : "bg-emerald-400/20 text-emerald-300 border border-emerald-400/30"
                                }`}
                              >
                                {progLink.badge}
                              </span>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => {
                  setHoveredNav(idx);
                  setProgramDropdownOpen(false);
                }}
                onFocus={() => setHoveredNav(idx)}
                className={`relative px-3.5 py-2 rounded-full text-[0.84rem] font-bold whitespace-nowrap transition-colors ${
                  active
                    ? "text-emerald-300 bg-white/12"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {hoveredNav === idx && !active && (
                  <motion.span
                    layoutId="site-nav-hover-pill"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[0.78rem] font-bold text-emerald-300 bg-[#06211E] border border-emerald-500/30 hover:bg-[#0C3832] transition-all whitespace-nowrap"
            aria-label="Konsultasi WhatsApp"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{CONTACT_INFO.whatsappPrimaryDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenRegister()}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 sm:px-5 rounded-full bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#F59E0B] hover:to-[#D97706] text-white text-[0.82rem] font-extrabold shadow-[0_4px_16px_rgba(217,119,6,0.35)] hover:shadow-[0_6px_20px_rgba(217,119,6,0.45)] hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Daftar Sekarang</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
          </button>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Glassmorphic Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden pointer-events-auto mx-auto max-w-[1180px] mt-2 p-4 rounded-3xl bg-[#092E2A]/98 backdrop-blur-2xl border border-emerald-500/30 shadow-[0_16px_40px_-8px_rgba(0,0,0,0.5)] max-h-[82vh] overflow-y-auto text-white"
          >
            <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);

                if (item.hasDropdown) {
                  return (
                    <div key={item.label} className="flex flex-col">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex-1 flex items-center py-3 px-3.5 rounded-xl text-[0.94rem] font-bold transition-colors ${
                            active
                              ? "bg-white/15 text-emerald-300"
                              : "text-white/85 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileProgramOpen((prev) => !prev)}
                          aria-expanded={mobileProgramOpen}
                          aria-label="Tampilkan daftar program"
                          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-emerald-300 hover:bg-white/10 cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              mobileProgramOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                      <AnimatePresence>
                        {mobileProgramOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden pl-4 pr-1 py-1 flex flex-col gap-1"
                          >
                            {PROGRAM_DROPDOWN_LINKS.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center justify-between min-h-[44px] py-2.5 px-3 rounded-xl text-xs font-bold transition-colors ${
                                  pathname === sub.href
                                    ? "bg-emerald-400/20 text-emerald-300"
                                    : "text-white/80 hover:bg-white/10 hover:text-white"
                                }`}
                              >
                                <span>{sub.label}</span>
                                <span className="text-[10px] text-emerald-300/80">
                                  {sub.badge}
                                </span>
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-3 px-3.5 rounded-xl text-[0.94rem] font-bold transition-colors ${
                      active
                        ? "bg-white/15 text-emerald-300"
                        : "text-white/85 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-60" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-3 pt-3 border-t border-emerald-500/20 flex flex-col gap-2">
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] rounded-full bg-[#06211E] border border-emerald-500/30 text-emerald-300 text-sm font-bold"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>WhatsApp: {CONTACT_INFO.whatsappPrimaryDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRegister();
                }}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-gradient-to-r from-[#D97706] to-[#B45309] text-white text-sm font-extrabold cursor-pointer shadow-md"
              >
                <span>Daftar Sekarang</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
