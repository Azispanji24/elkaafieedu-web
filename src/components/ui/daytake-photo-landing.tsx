"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import SiteNavbar from "@/components/SiteNavbar";
import {
  Aperture,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Check,
  Crop,
  Download,
  Focus,
  GraduationCap,
  Headphones,
  Heart,
  Image as ImageIcon,
  MapPin,
  Menu,
  MessageCircle,
  Pause,
  Play,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";
import "@fontsource-variable/manrope";
import { GALLERY_ITEMS, HERO_MARQUEE_ITEMS, PROGRAMS, TEAM_MEMBERS } from "@/data/elkaafieData";
import KeunggulanCards from "@/components/KeunggulanCards";
import MarqueeText from "@/components/ui/marquee-text";
import Team from "@/components/ui/team-02";
import ScrollReveal from "@/components/ScrollReveal";
import HeroGlossyLogo from "@/components/HeroGlossyLogo";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);



function PreviewDialog({
  label,
  onClose,
  children,
}: {
  label: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  function close() {
    dialog.current?.close();
    onClose();
  }

  return (
    <dialog
      ref={dialog}
      className="preview-dialog"
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="preview-dialog-inner">
        <button
          type="button"
          className="preview-icon-button preview-close"
          aria-label="Tutup dialog"
          onClick={close}
        >
          <X aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  );
}

const pageStyles = `:root {
  font-family: "Manrope Variable", var(--font-sans), system-ui, sans-serif;
  font-synthesis: none;
  color-scheme: light;
  --page: #ffffff;
  --outer: #ffffff;
  --ink: #092e2a;
  --muted: #4b635e;
  --line: #e2ebe7;
  --surface: #f4f8f6;
  --accent: #d97706;
  --accent-ink: #ffffff;
  --focus: #0f4c45;
  --blue: #0f4c45;
  --about: #f0f6f4;
  --feature-blue: #0f4c45;
  --feature-violet: #d97706;
  --feature-cyan: #1d7a6f;
}

.daytake-shell {
  width: 100%;
  background: var(--page);
  color: var(--ink);
  padding: 0;
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
}

.preview-icon-button {
  display: inline-grid;
  place-items: center;
  flex: none;
  inline-size: 44px;
  block-size: 44px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--page);
  color: var(--ink);
  cursor: pointer;
}

.preview-icon-button:hover:enabled { background: var(--surface); }
.preview-icon-button:disabled { opacity: .4; }
.preview-icon-button svg { inline-size: 18px; block-size: 18px; }

.preview-dialog {
  color: var(--ink);
  background: var(--page);
  border: 1px solid var(--line);
  padding: 0;
  width: min(760px, calc(100% - 28px));
  max-height: calc(100% - 28px);
  overscroll-behavior: contain;
  margin: auto;
  border-radius: 16px;
}

.preview-dialog::backdrop { background: rgb(9 24 21 / .74); backdrop-filter: blur(4px); }
.preview-dialog-inner { position: relative; }
.preview-close { position: absolute; z-index: 2; top: 12px; right: 12px; }

.preview-skip {
  position: fixed;
  top: 8px;
  left: 8px;
  z-index: 60;
  transform: translateY(-150%);
  color: var(--ink);
  background: var(--page);
  padding: 12px 16px;
  border-radius: 8px;
}
.preview-skip:focus { transform: none; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
  }
}

.daytake-shell {
  width: 100%;
  background: var(--page);
  color: var(--ink);
  padding: 0;
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
}

.daytake {
  width: 100%;
  margin: 0;
  background: var(--page);
  border-radius: 0;
  overflow-x: clip;
  box-shadow: none;
  color: var(--ink);
  border: none;
}
.daytake-wrap {
  width: 100%;
  max-width: 1240px;
  margin-inline: auto;
  padding-inline: clamp(18px, 4vw, 40px);
}

.daytake-navbar-wrap {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  pointer-events: none;
  padding: 18px 24px 0;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.daytake-navbar-wrap.scrolled {
  padding-top: 10px;
}
.daytake-navbar-island {
  pointer-events: auto;
  width: 100%;
  max-width: 1180px;
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 14px 8px 20px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(15, 76, 69, 0.12);
  box-shadow: 0 10px 32px -4px rgba(9, 46, 42, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.8) inset;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.daytake-navbar-wrap.scrolled .daytake-navbar-island {
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 14px 38px -4px rgba(9, 46, 42, 0.13), 0 0 0 1px rgba(15, 76, 69, 0.14);
  padding: 6px 12px 6px 16px;
}
.daytake-logo {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  flex-shrink: 0;
}
.daytake-logo img {
  height: 48px;
  width: auto;
  max-width: 230px;
  object-fit: contain;
  transition: transform 0.2s ease;
}
.daytake-logo:hover img {
  transform: scale(1.03);
}
.daytake-nav-pill-group {
  display: flex;
  align-items: center;
  gap: 2px;
  background: rgba(15, 76, 69, 0.04);
  padding: 4px;
  border-radius: 999px;
  border: 1px solid rgba(15, 76, 69, 0.08);
}
.daytake-nav-item {
  position: relative;
  padding: 7px 16px;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 750;
  color: #1a2a26;
  text-decoration: none;
  transition: color 0.2s ease;
  white-space: nowrap;
}
.daytake-nav-item:hover {
  color: #0f4c45;
}
.daytake-nav-pill-active {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(9, 46, 42, 0.08);
  border: 1px solid rgba(15, 76, 69, 0.07);
  z-index: 1;
}
.daytake-nav-item span {
  position: relative;
  z-index: 2;
}
.daytake-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
.daytake-contact-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #0f4c45;
  text-decoration: none;
  padding: 8px 14px;
  border-radius: 999px;
  background: #f1f7f5;
  border: 1px solid rgba(15, 76, 69, 0.12);
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}
.daytake-contact-link:hover {
  background: #e3efeb;
  border-color: rgba(15, 76, 69, 0.25);
  transform: translateY(-1px);
}
.daytake-status-dot-wrap {
  position: relative;
  display: flex;
  width: 8px;
  height: 8px;
}
.daytake-status-dot-ping {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: #10b981;
  opacity: 0.75;
  animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
}
.daytake-status-dot-core {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #059669;
}
.daytake-nav-cta {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 42px;
  padding: 0 20px;
  border-radius: 999px;
  border: 0;
  background: linear-gradient(135deg, #0f4c45 0%, #092e2a 100%);
  color: #ffffff;
  font-size: 0.84rem;
  font-weight: 800;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 4px 14px rgba(15, 76, 69, 0.28);
  transition: all 0.2s ease;
}
.daytake-nav-cta:hover {
  background: linear-gradient(135deg, #135d54 0%, #0c3833 100%);
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(15, 76, 69, 0.38);
}
.daytake-nav-cta svg {
  width: 15px;
  height: 15px;
  transition: transform 0.2s ease;
}
.daytake-nav-cta:hover svg {
  transform: translate(2px, -2px);
}
.daytake-mobile-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(15, 76, 69, 0.15);
  background: #f1f7f5;
  color: #0f4c45;
  cursor: pointer;
  transition: all 0.2s ease;
}
.daytake-mobile-toggle:hover {
  background: #e3efeb;
}
.daytake-mobile-drawer {
  pointer-events: auto;
  max-width: 1180px;
  margin: 8px auto 0;
  padding: 16px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(15, 76, 69, 0.14);
  box-shadow: 0 16px 40px -8px rgba(9, 46, 42, 0.16);
}
.daytake-mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.daytake-mobile-nav a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border-radius: 14px;
  font-size: 0.92rem;
  font-weight: 750;
  color: #112420;
  text-decoration: none;
  transition: all 0.2s ease;
}
.daytake-mobile-nav a:hover {
  background: #eaf3f0;
  color: #0f4c45;
}
.daytake-mobile-actions {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid rgba(15, 76, 69, 0.08);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.daytake-mobile-actions .daytake-contact-link,
.daytake-mobile-actions .daytake-nav-cta {
  width: 100%;
  justify-content: center;
}

.daytake-hero {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  min-height: 100vh;
  padding-top: 84px;
  overflow: clip;
  background: var(--page);
  width: 100%;
}
.daytake-hero-bg-photo {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}
.daytake-hero-bg-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 40%;
  opacity: 0.34;
}
.daytake-hero-bg-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.55) 0%,
    rgba(255, 255, 255, 0.25) 52%,
    rgba(255, 255, 255, 0.08) 100%
  );
}
.daytake-hero-content {
  position: relative;
  z-index: 20;
  padding: 36px 0 72px;
  width: 100%;
  max-width: 580px;
  margin: 0;
  pointer-events: none;
}
.daytake-hero-content a, .daytake-hero-content button {
  pointer-events: auto;
}
.daytake-brand-intro {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 16px;
}
.daytake-brand-wordmark {
  font-family: var(--font-serif), "Playfair Display", Georgia, serif;
  font-style: italic;
  font-size: clamp(1.5rem, 2.2vw, 2.05rem);
  font-weight: 600;
  letter-spacing: -0.01em;
  color: #0f4c45;
  line-height: 1.2;
}
.daytake h1 {
  font-family: var(--font-sans), "Plus Jakarta Sans", system-ui, sans-serif;
  font-size: clamp(2.35rem, 4.3vw, 3.85rem);
  line-height: 1.1;
  letter-spacing: -0.035em;
  font-weight: 850;
  color: #092e2a;
  margin: 0;
}
.daytake h1 span {
  color: #0f4c45;
  white-space: nowrap;
  display: inline-block;
}
.daytake-hero p {
  max-width: 46ch;
  margin: 22px 0 32px;
  font-size: clamp(0.98rem, 1.15vw, 1.08rem);
  line-height: 1.72;
  color: #435b55;
}
.daytake-hero-buttons {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}
.daytake-primary {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  padding: 13px 28px;
  border: 1px solid rgba(255, 255, 255, 0.34);
  border-radius: 9999px;
  background: linear-gradient(180deg, #e5890f 0%, #d97706 48%, #b45309 100%);
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow:
    inset 0 1.5px 0 rgba(255, 255, 255, 0.62),
    inset 0 -2px 3px rgba(0, 0, 0, 0.22),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08),
    0 10px 22px -10px rgba(9, 46, 42, 0.62);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}
.daytake-primary:hover {
  filter: brightness(1.08) saturate(1.05);
  box-shadow:
    inset 0 1.5px 0 rgba(255, 255, 255, 0.7),
    inset 0 -2px 3px rgba(0, 0, 0, 0.22),
    0 12px 26px -8px rgba(9, 46, 42, 0.68);
  transform: translateY(-1.5px);
}
.daytake-primary:active {
  transform: translateY(0) scale(0.98);
}
.daytake-primary svg {
  width: 16px;
  height: 16px;
  transition: transform 0.2s ease;
}
.daytake-primary:hover svg {
  transform: translateX(3px);
}
.daytake-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 13px 26px;
  border: 1px solid rgba(255, 255, 255, 0.82);
  border-radius: 9999px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0.62));
  -webkit-backdrop-filter: blur(14px) saturate(1.6);
  backdrop-filter: blur(14px) saturate(1.6);
  color: #0f4c45;
  font-size: 0.9rem;
  font-weight: 750;
  cursor: pointer;
  box-shadow:
    inset 0 1px 0 #ffffff,
    inset 0 -1px 0 rgba(9, 46, 42, 0.06),
    0 8px 20px -10px rgba(9, 46, 42, 0.32);
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}
.daytake-secondary:hover {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0.78));
  color: #092e2a;
  transform: translateY(-1.5px);
  box-shadow:
    inset 0 1px 0 #ffffff,
    inset 0 -1px 0 rgba(9, 46, 42, 0.08),
    0 10px 24px -8px rgba(9, 46, 42, 0.38);
}
.daytake-secondary:active {
  transform: translateY(0);
}

.daytake-counter {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  margin-top: 32px;
  padding: 10px 20px 10px 12px;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid rgba(15, 76, 69, 0.12);
  box-shadow: 0 4px 18px -4px rgba(9, 46, 42, 0.08);
  width: fit-content;
  max-width: 100%;
}
.daytake-counter-stat {
  display: flex;
  align-items: center;
  gap: 10px;
}
.daytake-counter-icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: linear-gradient(135deg, #e8f5f1 0%, #d5ece4 100%);
  border: 1px solid rgba(15, 76, 69, 0.14);
  color: #0f4c45;
  flex-shrink: 0;
}
.daytake-counter-icon svg {
  width: 20px;
  height: 20px;
  color: #0f4c45;
}
.daytake-counter strong {
  font-family: var(--font-sans), system-ui, sans-serif;
  font-size: 1.65rem;
  font-weight: 850;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.03em;
  color: #0f4c45;
  line-height: 1;
}
.daytake-counter-sep {
  width: 1px;
  height: 32px;
  background: rgba(15, 76, 69, 0.12);
  flex-shrink: 0;
}
.daytake-counter-data {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.daytake-counter small {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.74rem;
  font-weight: 800;
  color: #092e2a;
  letter-spacing: 0.02em;
}
.daytake-counter-desc {
  font-size: 0.76rem;
  font-weight: 500;
  color: #55726b;
  line-height: 1.3;
}

.daytake-hero-marquee-wrap {
  position: absolute;
  z-index: 25;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
}

.daytake-mosaic {
  --mosaic-gap: clamp(10px, 1.2vw, 18px);
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  left: 52%;
  width: 48%;
  overflow: hidden;
  contain: paint;
  display: flex;
  align-items: center;
  perspective: 1200px;
  pointer-events: none;
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 96%, transparent),
              linear-gradient(180deg, #000 0%, #000 90%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 96%, transparent),
                      linear-gradient(180deg, #000 0%, #000 90%, transparent);
}
.daytake-mosaic-grid {
  flex: none;
  width: 100%;
  height: 1120px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--mosaic-gap);
  transform-style: preserve-3d;
  transform: rotateX(15deg) rotateY(-20deg) rotateZ(-8deg) translateZ(-40px);
  transform-origin: 50% 50%;
}
.daytake-mosaic-column { min-width: 0; overflow: visible; }
.daytake-mosaic-track { will-change: transform; }
.daytake-mosaic-set { display: grid; gap: var(--mosaic-gap); padding-bottom: var(--mosaic-gap); }
.daytake-mosaic-tile {
  width: 100%;
  aspect-ratio: 0.88;
  height: auto;
  object-fit: cover;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0 8px 24px -4px rgba(9, 46, 42, 0.12);
  background: var(--surface);
  opacity: 1;
}
.daytake-mosaic::after { content: ""; position: absolute; inset: 0 auto 0 0; width: 16%; backdrop-filter: blur(8px); mask-image: linear-gradient(90deg, #000, transparent); }

.daytake-mosaic-fade-top {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 90px;
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.65) 0%,
    rgba(255, 255, 255, 0) 100%
  );
  pointer-events: none;
  z-index: 15;
}

.daytake-mosaic-fade-bottom {
  position: absolute;
  bottom: 0;
  right: 0;
  left: 0;
  height: 100px;
  background: linear-gradient(
    to top,
    rgba(255, 255, 255, 0.75) 0%,
    rgba(255, 255, 255, 0) 100%
  );
  pointer-events: none;
  z-index: 15;
}

.daytake-mosaic-fade-left {
  display: none;
}

.daytake-hero-floating-logo-wrap {
  position: absolute;
  top: 48%;
  left: 76%;
  transform: translate(-50%, -50%);
  z-index: 28;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.daytake-hero-floating-logo-wrap > * {
  pointer-events: auto;
}

@media (max-width: 1023px) {
  .daytake-hero-floating-logo-wrap {
    top: 46%;
    left: 75%;
    transform: translate(-50%, -50%) scale(0.9);
  }
}

@media (max-width: 759px) {
  .daytake-hero-floating-logo-wrap {
    position: relative;
    top: auto;
    left: auto;
    transform: none;
    margin: 14px auto 8px;
    z-index: 25;
    order: 2;
    display: flex;
    justify-content: center;
    width: min(200px, 70vw);
  }
}

.daytake-features { padding-block: clamp(54px, 6vw, 88px); }
.daytake-feature-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(24px, 5vw, 76px); }
.daytake-feature { --feature: var(--feature-blue); }
.daytake-feature:nth-child(2) { --feature: var(--feature-violet); }
.daytake-feature:nth-child(3) { --feature: var(--feature-cyan); }
.daytake-feature-icon {
  width: 58px; height: 58px; display: grid; place-items: center; border-radius: 50%; margin-bottom: 20px;
  background: var(--feature); color: #fff; box-shadow: 0 8px 20px color-mix(in srgb, var(--feature) 22%, transparent);
}
.daytake-feature-icon svg { width: 25px; height: 25px; stroke-width: 1.8; }
.daytake .daytake-feature h2 { max-width: 20ch; font-size: 1.18rem; line-height: 1.3; letter-spacing: -.025em; }
.daytake-feature p { max-width: 34ch; font-size: .86rem; line-height: 1.7; color: var(--muted); margin: 10px 0 0; }

.daytake-library { position: relative; padding: 56px 0 32px; overflow: clip; background: var(--page); }
.daytake-library-bg-photo {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}
.daytake-library-bg-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 40%;
  opacity: 0.58;
}
.daytake-library-bg-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(248, 250, 249, 0.74) 0%,
    rgba(248, 250, 249, 0.36) 48%,
    rgba(248, 250, 249, 0.78) 100%
  );
}
.daytake-library-heading { position: relative; z-index: 1; text-align: center; margin-bottom: 32px; }
.daytake-library-badge { display: inline-block; border-radius: 9999px; background-color: rgba(15, 76, 69, 0.1); padding: 4px 14px; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: #0F4C45; }
.daytake-library-heading h2 { font-size: clamp(1.85rem, 3.6vw, 2.5rem); font-weight: 800; letter-spacing: -0.025em; color: #092E2A; margin: 12px 0 0; }
.daytake-library-heading h2 span { font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif; font-style: italic; font-weight: 400; color: #0F4C45; }
.daytake-library-heading p { margin: 10px auto 0; font-size: .95rem; color: #435B55; max-width: 48ch; line-height: 1.6; }
.daytake-gallery { position: relative; z-index: 1; --gallery-gap: 18px; --gallery-card: clamp(190px, 20vw, 270px); padding: 20px 0; overflow: clip; }
.daytake-gallery-tilt { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; rotate: 2deg; margin-inline: -30px; }
.daytake-gallery-lane { display: flex; overflow-x: auto; overflow-y: hidden; overflow-anchor: none; scrollbar-width: none; padding: 8px 0; overscroll-behavior-x: contain; touch-action: pan-x pan-y; }
.daytake-gallery-lane::-webkit-scrollbar { display: none; }
.daytake-gallery-group { display: flex; flex: none; gap: var(--gallery-gap); padding-right: var(--gallery-gap); }
.daytake-photo-arrival { flex: 0 0 var(--gallery-card); width: var(--gallery-card); }
.daytake-photo {
  width: 100%; aspect-ratio: 1.55; position: relative; padding: 0;
  display: block; border: 0; border-radius: 13px; background: var(--surface); overflow: hidden; cursor: pointer;
}
.daytake-photo > img { width: 100%; height: 100%; object-fit: cover; object-position: center 35%; transition: scale .45s; }
.daytake-photo:hover > img { scale: 1.035; }
.daytake-photo-badge { position: absolute; display: grid; place-items: center; border-radius: 50%; }
.daytake-category-badge { top: 10px; left: 10px; width: 27px; height: 27px; color: #0f4c45; background: #fffdf9; }
.daytake-category-badge svg { width: 13px; height: 13px; }
.daytake-play-badge { bottom: 10px; right: 10px; width: 34px; height: 34px; background: #d97706; color: #fff; }
.daytake-play-badge svg { width: 13px; height: 13px; margin-left: 1px; }
.daytake-photo-caption { position: absolute; left: 12px; bottom: 12px; max-width: 72%; color: #fff; font-size: .75rem; font-weight: 700; opacity: 0; text-shadow: 0 2px 6px rgb(0 0 0 / .75); transition: opacity .25s; text-align: left; }
.daytake-photo:hover .daytake-photo-caption, .daytake-photo:focus-visible .daytake-photo-caption { opacity: 1; }
.daytake-gallery-footer { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; color: var(--muted); font-size: .76rem; margin-top: 12px; }
.daytake-motion-toggle { display: inline-flex; align-items: center; gap: 7px; min-width: 64px; min-height: 44px; border: 0; background: transparent; color: var(--muted); font-size: .76rem; cursor: pointer; }
.daytake-motion-toggle:hover { color: var(--blue); }
.daytake-motion-toggle svg { width: 13px; height: 13px; }

.daytake-editorial-bg-photo {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}
.daytake-editorial-bg-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 45%;
  opacity: 0.37;
}
.daytake-editorial-bg-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.22) 0%,
    rgba(255, 255, 255, 0.45) 50%,
    rgba(255, 255, 255, 0.62) 100%
  );
}
.daytake-editorial {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  align-items: center; column-gap: clamp(32px, 5.5vw, 85px);
  padding-block: 80px; margin-block: 0; position: relative;
}
.daytake-editorial-figure { margin: 0; min-width: 0; z-index: 1; }
.daytake-editorial-stage { position: relative; isolation: isolate; aspect-ratio: 1 / 1.12; }
.daytake-editorial-media { position: absolute; inset: 0 auto auto 7%; width: 76%; height: 93%; transform-origin: center bottom; }
.daytake-editorial-photo { display: block; padding: 0; border: 0; width: 100%; height: 100%; border-radius: 24px; overflow: hidden; background: #143631; cursor: pointer; }
.daytake-editorial-photo img { width: 100%; height: 100%; object-fit: cover; }
.daytake-editorial-photo[data-full-frame="true"] img { object-fit: contain; }
.daytake-editorial-open { position: absolute; right: -18px; top: 14px; width: 56px; height: 56px; display: grid; place-items: center; border: 0; border-radius: 50%; background: var(--accent); color: var(--accent-ink); box-shadow: 0 8px 20px rgb(217 119 6 / .25); cursor: pointer; }
.daytake-editorial-open svg { width: 21px; height: 21px; }
.daytake-editorial-toolbar { position: absolute; top: 24%; left: 0; width: 44px; display: grid; padding: 5px 0; background: rgb(255 255 255 / .82); backdrop-filter: blur(14px); border-radius: 99px; box-shadow: 0 7px 20px rgb(9 46 42 / .12); }
.daytake-editorial-toolbar button, .daytake-editorial-toolbar a { display: grid; place-items: center; width: 44px; height: 40px; padding: 0; border: 0; background: transparent; color: #36524c; cursor: pointer; }
.daytake-editorial-toolbar svg { width: 16px; height: 16px; }
.daytake-editorial-toolbar [aria-pressed="true"], .daytake-editorial-toolbar :is(a,button):hover { color: #0f4c45; }
.daytake-audio { position: absolute; z-index: 3; left: 0; bottom: 9%; width: 49%; padding: 10px 12px; border-radius: 11px; background: #fff; color: #1d4d44; box-shadow: 0 9px 24px rgb(9 46 42 / .16); }
.daytake-waveform { display: flex; align-items: center; justify-content: space-between; gap: 2px; height: 30px; }
.daytake-waveform i { display: block; flex: 1; max-width: 3px; border-radius: 2px; background: #1d7a6f; }
.daytake-waveform i:nth-child(n+19) { background: #bcd6ce; }
.daytake-audio-meta { display: flex; align-items: center; justify-content: space-between; margin-top: 5px; font-size: .56rem; font-weight: 700; }
.daytake-audio-meta > span:first-child { display: flex; gap: 5px; align-items: center; }
.daytake-audio-progress { position: absolute; left: 0; bottom: 0; width: 62%; height: 3px; background: #1d7a6f; border-radius: 0 0 0 11px; }
.daytake-editorial-line { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.daytake-editorial-line path { fill: none; stroke: var(--blue); stroke-width: .35; stroke-linecap: round; stroke-linejoin: round; }
.daytake-editorial-card { position: absolute; z-index: 2; width: 31%; left: 67%; text-align: left; padding: 7px; border: 1px solid var(--line); border-radius: 12px; background: var(--page); color: var(--ink); box-shadow: 0 10px 26px rgb(9 46 42 / .14); cursor: pointer; font-family: var(--font-sans), "Plus Jakarta Sans", system-ui, sans-serif; }
.daytake-editorial-question { top: 47%; }
.daytake-editorial-result { top: 75%; left: 52%; width: 29%; }
.daytake-editorial-card img { width: 100%; height: auto; aspect-ratio: 1.85; object-fit: cover; border-radius: 8px; }
.daytake-editorial-card strong { display: block; padding: 6px 2px 2px; font-size: clamp(.65rem, .85vw, .78rem); font-weight: 750; letter-spacing: -0.015em; line-height: 1.25; color: #092e2a; }
.daytake-editorial-card small { display: block; color: #527a71; font-size: clamp(.52rem, .64vw, .6rem); font-weight: 500; padding: 1px 2px 3px; }
.daytake-mini-image { position: relative; display: block; }
.daytake-mini-image i { position: absolute; display: grid; place-items: center; width: 23px; height: 23px; right: -8px; top: 4px; border-radius: 50%; color: #fff; background: #d97706; }
.daytake-mini-image svg { width: 10px; height: 10px; }
.daytake-editorial-figure figcaption { margin: 28px 7% 0; max-width: 76%; font-family: var(--font-sans), "Plus Jakarta Sans", system-ui, sans-serif; font-size: .78rem; line-height: 1.5; font-weight: 500; color: #527a71; position: relative; z-index: 4; }
.daytake-editorial-content { position: relative; z-index: 1; }
.daytake-editorial-content h2 { font-family: var(--font-sans), "Plus Jakarta Sans", system-ui, sans-serif; font-size: clamp(2rem, 3.5vw, 3.35rem); line-height: 1.1; letter-spacing: -0.035em; font-weight: 850; color: #092e2a; margin: 0; }
.daytake-editorial-content h2 span { font-family: var(--font-serif), "Playfair Display", Georgia, serif; font-style: italic; font-weight: 500; color: #0f4c45; display: inline-block; }
.daytake-editorial-content > p { max-width: 42ch; margin: 20px 0 28px; font-family: var(--font-sans), "Plus Jakarta Sans", system-ui, sans-serif; font-size: clamp(0.95rem, 1.1vw, 1.05rem); line-height: 1.68; color: #425e57; font-weight: 500; }
.daytake-editorial-actions { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
.daytake-watch { display: inline-flex; align-items: center; gap: 9px; padding: 0; border: 0; background: transparent; color: #092e2a; font-family: var(--font-sans), "Plus Jakarta Sans", system-ui, sans-serif; font-size: .86rem; font-weight: 700; min-height: 48px; cursor: pointer; }
.daytake-watch > span { display: grid; place-items: center; width: 38px; height: 38px; border: 1px solid var(--line); border-radius: 50%; background: var(--page); }
.daytake-watch svg { width: 12px; height: 12px; color: var(--blue); }
.daytake-watch:hover { color: var(--blue); }
.daytake-trust { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; border-top: 1px solid var(--line); margin-top: 32px; padding-top: 20px; }
.daytake-trust-item { display: flex; align-items: center; gap: 8px; font-family: var(--font-sans), "Plus Jakarta Sans", system-ui, sans-serif; font-size: .74rem; line-height: 1.45; color: #425e57; font-weight: 600; }
.daytake-trust-item svg { width: 18px; height: 18px; flex: none; color: var(--blue); }
.daytake-trust-item:nth-child(2) svg { color: var(--accent); }
.daytake-trust-item:nth-child(3) svg { color: #1d7a6f; }

.daytake-people { padding: 36px 0 72px; text-align: center; overflow: clip; }
.daytake-people h2 { font-size: clamp(1.9rem, 3.3vw, 3.2rem); }
.daytake-people > .daytake-wrap > p { font-size: .95rem; color: var(--muted); margin: 14px 0 0; }
.daytake-portrait-field { width: min(1120px, 100%); position: relative; isolation: isolate; margin: 20px auto 6px; height: 390px; }
.daytake-portrait-line { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: -1; }
.daytake-portrait-trace { fill: none; stroke: color-mix(in srgb, var(--blue) 30%, var(--page)); stroke-width: 1.5; }
.daytake-portrait-line-phone { display: none; }
.daytake-creators { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(4, 1fr); width: 100%; }
.daytake-creator-arrival { padding-top: 40px; }
.daytake-creator-arrival:nth-child(2) { padding-top: 140px; }
.daytake-creator-arrival:nth-child(3) { padding-top: 20px; }
.daytake-creator-arrival:nth-child(4) { padding-top: 120px; }
.daytake-creator { display: inline-grid; justify-items: center; padding: 0; border: 0; background: transparent; color: var(--ink); border-radius: 24px; cursor: pointer; }
.daytake-creator-plate {
  position: relative; display: block; width: clamp(148px, 15vw, 188px); aspect-ratio: 1;
  margin-bottom: 18px;
}
.daytake-creator-backplate { position: absolute; inset: 0; border-radius: 28%; transform: rotate(var(--tilt)); background: #d6ede7; }
.daytake-creator-backplate.lavender { background: repeating-linear-gradient(35deg, #d6ede7 0 9px, #c4e4dc 9px 11px); }
.daytake-creator-backplate.pink { background: #fbe3c4; }
.daytake-creator-backplate.cream { background: #e1efe9; }
.daytake-creator-backplate.yellow { background: repeating-linear-gradient(-35deg, #f7e6bf 0 9px, #edd7a3 9px 11px); }
.daytake-creator-body { position: absolute; inset: 9% 10%; border-radius: 17px; background: #fffefa; box-shadow: 0 8px 18px #092e2a14; }
.daytake-creator-avatar { position: absolute; width: 38%; aspect-ratio: 1; left: 31%; top: 16%; border-radius: 50%; overflow: hidden; transform-origin: 50% 50%; background: #eef4f2; }
.daytake-creator-avatar img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; }
.daytake-creator-caption { position: absolute; inset: 58% 10% auto; display: grid; justify-items: center; gap: 6px; color: #112420; }
.daytake-creator-caption strong { font-size: clamp(.62rem, .86vw, .76rem); line-height: 1.25; letter-spacing: -.015em; }
.daytake-creator-badge { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; font-size: .56rem; font-weight: 700; border-radius: 99px; color: #0f4c45; background: #e4f2ee; }
.daytake-creator-badge svg { width: 10px; height: 10px; }
.daytake-creator-specialty { font-size: .72rem; color: var(--muted); font-weight: 600; }
.daytake-creator:hover .daytake-creator-caption strong { color: #0f4c45; }
.daytake-particle-arrival { position: absolute; pointer-events: none; }
.daytake-particle { display: block; width: 10px; height: 10px; border-radius: 50%; background: #0f4c45; }
.particle-0 { left: 3%; top: 56%; }
.particle-1 { left: 29%; top: 9%; }
.particle-1 .daytake-particle { width: 15px; height: 15px; background: #d97706; }
.particle-2 { left: 62%; top: 78%; }
.particle-2 .daytake-particle { width: 6px; height: 6px; background: #1d7a6f; }
.particle-3 { left: 91%; top: 8%; }
.particle-3 .daytake-particle { width: 9px; height: 9px; background: #d97706; }
.daytake-text-link { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; color: var(--blue); font-size: .85rem; font-weight: 750; }
.daytake-text-link svg { width: 16px; height: 16px; }
.daytake-text-link:hover { text-decoration: underline; text-underline-offset: .3em; }

.daytake-dialog-photo { width: 100%; height: min(62vh, 520px); object-fit: contain; background: var(--surface); }
.daytake-dialog-info { display: flex; justify-content: space-between; align-items: center; gap: 18px; padding: 22px; }
.daytake-dialog-info h2 { font-size: 1.25rem; margin: 0; }
.daytake-dialog-info p { margin: 8px 0 0; color: var(--muted); font-size: .86rem; line-height: 1.6; }

@media (max-width: 1000px) {
  .daytake { width: 100%; max-width: 100vw; }
  .daytake-wrap { width: 100%; padding-inline: 24px; }
  .daytake-navbar-wrap { padding-inline: 18px; }
  .daytake-contact-link { display: none; }
  .daytake-logo img { height: 42px; }
  .daytake-nav-item { padding: 6px 12px; font-size: 0.82rem; }
  .daytake-hero { min-height: 520px; }
  .daytake-hero h1 { font-size: 2.35rem; }
  .daytake-hero-content { padding-bottom: 56px; max-width: 52%; }
  .daytake-mosaic { inset: 0 0 0 56%; width: 44%; }
  .daytake-mosaic-grid { height: 680px; }
  .daytake-editorial { column-gap: 32px; }
  .daytake-editorial-content h2 { font-size: 2.2rem; }
  .daytake-trust { gap: 8px; }
  .daytake-trust-item { flex-direction: column; align-items: start; }
}
@media (max-width: 759px) {
  .daytake-shell { padding: 0; width: 100%; overflow-x: clip; }
  .daytake { width: 100%; border-radius: 0; overflow-x: clip; }
  .daytake-wrap { width: 100%; padding-inline: 16px; }
  @media (min-width: 390px) {
    .daytake-wrap { padding-inline: 20px; }
  }
  .daytake-navbar-wrap { padding: 10px 12px 0; }
  .daytake-navbar-island { padding: 6px 10px 6px 14px; }
  .daytake-logo img { height: 36px; }
  .daytake-nav-pill-group { display: none; }
  .daytake-contact-link { display: none; }
  .daytake-mobile-toggle { display: inline-flex; }
  .daytake-nav-cta { padding: 0 15px; font-size: 0.78rem; min-height: 44px; }
  .daytake-hero {
    display: flex;
    flex-direction: column;
    min-height: 0;
    padding-top: 76px;
    padding-bottom: 24px;
    width: 100%;
    overflow: clip;
  }
  .daytake-hero > .daytake-wrap {
    order: 1;
  }
  .daytake-hero-content {
    padding: 8px 0 12px;
    max-width: 100%;
  }
  .daytake-brand-intro {
    gap: 4px;
    margin-bottom: 8px;
  }
  .daytake-brand-wordmark {
    font-size: 1.4rem;
  }
  .daytake-hero h1 {
    font-size: clamp(1.75rem, 7vw, 2.35rem);
    line-height: 1.15;
    text-wrap: balance;
  }
  .daytake-hero h1 span {
    white-space: normal;
  }
  .daytake-hero p {
    font-size: 0.94rem;
    margin: 12px 0 18px;
    max-width: 100%;
    line-height: 1.6;
  }
  .daytake-hero-buttons {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    width: 100%;
  }
  .daytake-primary,
  .daytake-secondary {
    width: 100%;
    min-height: 48px;
  }
  .daytake-counter {
    margin-top: 16px;
    width: 100%;
    padding: 10px 14px;
    gap: 12px;
  }
  .daytake-counter strong {
    font-size: 1.35rem;
  }
  .daytake-hero-mobile-logo {
    display: flex;
    justify-content: center;
    width: 100%;
    margin-bottom: 12px;
  }
  .daytake-mosaic {
    display: none !important;
  }
  .daytake-mosaic-fade-top,
  .daytake-mosaic-fade-bottom,
  .daytake-mosaic-fade-left {
    display: none !important;
  }
  .daytake-mosaic-grid { height: 480px; width: 100%; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .daytake-mosaic-tile { aspect-ratio: .94; border-radius: 12px; }
  .daytake-hero-marquee-wrap {
    order: 2;
    position: static;
    margin-top: 18px;
    margin-bottom: 6px;
    width: 100%;
  }
  .daytake-features { padding-block: 38px 42px; }
  .daytake-feature-grid { grid-template-columns: 1fr; gap: 26px; }
  .daytake-feature { display: grid; grid-template-columns: 47px 1fr; gap: 4px 14px; }
  .daytake-feature-icon { width: 47px; height: 47px; grid-row: span 2; margin: 0; }
  .daytake-feature-icon svg { width: 21px; height: 21px; }
  .daytake .daytake-feature h2 { font-size: 1.04rem; max-width: none; }
  .daytake-feature p { font-size: .8rem; margin: 3px 0 0; }
  .daytake-library { padding-top: 32px; padding-bottom: 20px; }
  .daytake-library-heading { margin-bottom: 20px; }
  .daytake-library-heading h2 { font-size: clamp(1.75rem, 7.2vw, 2.4rem); }
  .daytake-library-heading p { font-size: .82rem; margin-top: 10px; }
  .daytake-gallery { --gallery-gap: 12px; --gallery-card: clamp(166px, 48vw, 240px); padding: 14px 0; }
  .daytake-gallery-tilt { gap: 6px; }
  .daytake-photo { border-radius: 11px; }
  .daytake-category-badge { width: 23px; height: 23px; top: 8px; left: 8px; }
  .daytake-category-badge svg { width: 11px; height: 11px; }
  .daytake-play-badge { width: 29px; height: 29px; bottom: 8px; right: 8px; }
  .daytake-play-badge svg { width: 11px; height: 11px; }
  .daytake-gallery-footer { margin-top: 8px; font-size: .68rem; }
  .daytake-photo-caption { display: none !important; }
  .daytake-editorial { grid-template-columns: 1fr; gap: 28px; padding: 32px 0 40px; margin-block: 0; }
  .daytake-editorial-figure { max-width: 360px; width: 100%; justify-self: center; margin-inline: auto; }
  .daytake-editorial-stage { aspect-ratio: 1 / 1.08; width: 100%; position: relative; }
  .daytake-editorial-media { width: 78%; left: 10%; right: auto; top: 2%; height: 90%; }
  .daytake-editorial-photo { border-radius: 20px; box-shadow: 0 12px 30px -6px rgba(9, 46, 42, 0.18); }
  .daytake-editorial-open { width: 44px; height: 44px; right: -12px; top: 8px; z-index: 5; }
  .daytake-editorial-open svg { width: 18px; height: 18px; }
  .daytake-editorial-toolbar {
    top: 14%;
    left: 2px;
    width: 38px;
    padding: 4px 0;
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    box-shadow: 0 4px 16px rgba(9, 46, 42, 0.12);
    z-index: 5;
  }
  .daytake-editorial-toolbar :is(button,a) { width: 38px; height: 38px; }
  .daytake-editorial-toolbar svg { width: 13px; height: 13px; }
  .daytake-audio {
    position: absolute;
    left: 4%;
    bottom: 2%;
    width: 48%;
    padding: 8px 10px;
    border-radius: 12px;
    box-shadow: 0 10px 24px rgba(9, 46, 42, 0.16);
    z-index: 5;
  }
  .daytake-waveform { height: 22px; }
  .daytake-waveform i { max-height: 22px; max-width: 2.2px; }
  .daytake-audio-meta { font-size: 0.54rem; font-weight: 700; margin-top: 4px; }
  .daytake-editorial-line { display: none; }
  .daytake-editorial-card {
    position: absolute;
    z-index: 4;
    border-radius: 12px;
    box-shadow: 0 10px 24px rgba(9, 46, 42, 0.18);
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }
  .daytake-editorial-question {
    top: 18%;
    right: 2px;
    left: auto;
    width: 38%;
    padding: 6px;
  }
  .daytake-editorial-result {
    bottom: 4%;
    right: 2px;
    left: auto;
    top: auto;
    width: 40%;
    padding: 6px;
  }
  .daytake-editorial-card strong {
    font-size: 0.68rem;
    padding: 4px 2px 1px;
    line-height: 1.2;
  }
  .daytake-editorial-card small {
    font-size: 0.52rem;
    padding: 1px 2px;
  }
  .daytake-editorial-figure figcaption {
    margin: 16px auto 0;
    max-width: 90%;
    text-align: center;
    font-size: 0.8rem;
  }
  .daytake-editorial-content { padding: 0 12px; }
  .daytake-editorial-content h2 { font-size: 2rem; }
  .daytake-editorial-content > p { font-size: .86rem; margin: 16px 0 22px; }
  .daytake-editorial-actions { gap: 14px; }
  .daytake-trust { margin-top: 24px; padding-top: 18px; }
  .daytake-trust-item { flex-direction: row; align-items: center; font-size: .62rem; gap: 7px; }
  .daytake-trust-item svg { width: 16px; height: 16px; }
  .daytake-people { padding: 44px 0 38px; }
  .daytake-people h2 { font-size: 2rem; }
  .daytake-people > .daytake-wrap > p { font-size: .84rem; margin-top: 12px; }
  .daytake-portrait-field { width: min(420px, 100%); height: 530px; margin-top: 18px; }
  .daytake-portrait-line-wide { display: none; }
  .daytake-portrait-line-phone { display: block; }
  .daytake-creators { grid-template-columns: repeat(2, 1fr); grid-template-rows: 240px 240px; }
  .daytake-creator-arrival { padding-top: 24px; }
  .daytake-creator-arrival:nth-child(2) { padding-top: 80px; }
  .daytake-creator-arrival:nth-child(3) { padding-top: 12px; }
  .daytake-creator-arrival:nth-child(4) { padding-top: 66px; }
  .daytake-creator-plate { width: clamp(130px, 35vw, 155px); margin-bottom: 15px; }
  .daytake-creator-caption { gap: 5px; }
  .daytake-creator-caption strong { font-size: .62rem; }
  .daytake-creator-badge { padding: 2px 6px; font-size: .52rem; }
  .daytake-creator-specialty { font-size: .62rem; }
  .particle-1 { top: 4%; left: 52%; }
  .particle-2 { top: 44%; left: 10%; }
  .particle-3 { top: 51%; left: 87%; }
  .daytake-dialog-info { padding: 17px; flex-direction: column; align-items: flex-start; }
  .daytake-dialog-info h2 { font-size: 1.15rem; }
}
@media (prefers-reduced-motion: reduce) {
  .daytake-mosaic-grid { transform: rotate(-8deg); }
  .daytake-mosaic-track { will-change: auto; }
  .daytake-gallery-copy { display: none; }
  .daytake-motion-toggle { display: none; }
  .daytake-primary, .daytake-photo > img { transition: none; }
}
`;

interface PhotoNote {
  id: number;
  title: string;
  category: string;
  description: string;
  src: string;
  width: number;
  height: number;
}

interface DaytakeLandingPageProps {
  onOpenRegister: (programId?: string) => void;
  children?: ReactNode;
}

export function DaytakeLandingPage({ onOpenRegister, children }: DaytakeLandingPageProps) {
  const photos: PhotoNote[] = [
    {
      id: 1,
      title: "Kedatangan Mahasiswa di Kairo",
      category: "Penjemputan Asrama",
      description:
        "Penyambutan dan pendampingan mahasiswa baru Al-Azhar University setibanya di Kairo bersama tim perwakilan El-Kaafie Center.",
      src: "/images/hero/hero-alazhar-arrival.webp",
      width: 600,
      height: 750,
    },
    {
      id: 2,
      title: "Benteng Citadel & Masjid Muhammad Ali",
      category: "Ziarah Sejarah",
      description:
        "Kunjungan studi sejarah Islam di Citadel of Saladin Kairo bersama Pembina El-Kaafie Center Ust. Rizzaldy.",
      src: "/images/hero/hero-citadel-cairo.webp",
      width: 750,
      height: 500,
    },
    {
      id: 3,
      title: "Eksplorasi Piramida & Sphinx Giza",
      category: "Kultur & Wisata",
      description:
        "Eksplorasi budaya dan peradaban dunia di kompleks Piramida & Sphinx Kairo oleh mahasiswa bimbingan El-Kaafie.",
      src: "/images/hero/hero-pyramid-cairo.webp",
      width: 750,
      height: 500,
    },
    {
      id: 4,
      title: "Mahasiswa Al-Azhar University Kairo",
      category: "Kehidupan Kampus",
      description:
        "Mahasiswa bimbingan resmi El-Kaafie Center menempuh studi sarjana di kampus tertua di dunia, Al-Azhar Kairo.",
      src: "/images/hero/hero-student-alazhar.webp",
      width: 600,
      height: 750,
    },
    {
      id: 5,
      title: "Rihlah Perpustakaan Alexandria",
      category: "Studi Tour",
      description:
        "Kunjungan riset dan literatur di Bibliotheca Alexandrina, perpustakaan megah kelas dunia di pesisir Mediterania Alexandria.",
      src: "/images/hero/hero-alexandria-library.webp",
      width: 750,
      height: 500,
    },
    {
      id: 6,
      title: "Kelas Persiapan Bahasa & Daurah",
      category: "Akademik",
      description:
        "Bimbingan intensif persiapan bahasa Arab kurikulum Markaz Tathwir dan seleksi Hadatsah Muadalah.",
      src: "/images/hero/hero-student-mesir.webp",
      width: 600,
      height: 750,
    },
    {
      id: 7,
      title: "Ziarah Arsitektur Klasik Kairo",
      category: "Kajian Sejarah",
      description:
        "Mempelajari peradaban dan khazanah Islam di masjid-masjid bersejarah era Kesultanan Mamluk Kairo.",
      src: "/images/hero/hero-masjid-cairo.webp",
      width: 750,
      height: 500,
    },
    {
      id: 8,
      title: "Pembinaan Beasiswa & Hadatsah",
      category: "Prestasi Santri",
      description:
        "Sesi penyerahan beasiswa dan pembinaan intensif mahasiswa penerima beasiswa Al-Ihsan & El-Kaafie.",
      src: "/images/gallery/IMG-20251020-WA0031-scaled.jpg",
      width: 750,
      height: 500,
    },
    {
      id: 9,
      title: "Kampus Universitas Al-Azhar Mesir",
      category: "Universitas Mitra",
      description:
        "Kampus universitas Islam terkemuka di Kairo, Mesir sebagai destinasi utama studi keislaman.",
      src: "/images/gallery/Al-Azhar-University-Cairo-Egypt.jpg",
      width: 750,
      height: 500,
    },
    {
      id: 10,
      title: "Kampus University of Jordan (Amman)",
      category: "Studi Yordania",
      description:
        "Pilihan studi sarjana & pascasarjana di kampus negeri favorit Kerajaan Yordania Hasyimiyah.",
      src: "/images/gallery/ju.jpg",
      width: 750,
      height: 500,
    },
    {
      id: 11,
      title: "Kelas Online Bimbingan Hadatsah",
      category: "Kelas Online",
      description:
        "Bimbingan interaktif tatap muka online persiapan seleksi dan ujian mustawa bersama tim pengajar alumni Timur Tengah.",
      src: "/images/gallery/IMG-20251020-WA0037.jpg",
      width: 750,
      height: 500,
    },
    {
      id: 12,
      title: "Ujian Dauroh Lughowy Mesir",
      category: "Dauroh Resmi",
      description:
        "Pelaksanaan ujian daurah lughawiyyah santri persiapan keberangkatan menuju Universitas Al-Azhar Kairo.",
      src: "/images/gallery/IMG-20251020-WA0008.jpg",
      width: 750,
      height: 500,
    },
  ];

  // Ensure we always have 12+ photos for mosaic & gallery
  const p = (idx: number) => photos[idx % photos.length];

  const mosaic = [
    [p(0), p(10), p(6), p(9)],
    [p(1), p(4), p(3), p(2)],
    [p(5), p(8), p(7), p(11)],
  ];

  const galleryRows = [
    [p(0), p(2), p(5)],
    [p(7), p(9), p(11)],
  ];

  const editorialImg = "/images/gallery/IMG-20251020-WA0031-scaled.jpg";
  const jordanImg = PROGRAMS[2]?.image ?? "/images/gallery/ju.jpg";
  const mahadImg =
    PROGRAMS[3]?.image ?? "/images/gallery/Al-Azhar-University-Cairo-Egypt.jpg";

  const features = [
    {
      title: "Kurikulum Markaz Tathwir.",
      description:
        "100% mengadopsi kitab standar resmi Mesir agar santri siap menghadapi ujian Tahdid Mustawa.",
      icon: BookOpen,
    },
    {
      title: "Persiapan Terstruktur Hadatsah Muadalah.",
      description:
        "Pembinaan intensif bersama pengajar alumni Timur Tengah dengan tryout dan bank soal terstruktur.",
      icon: GraduationCap,
    },
    {
      title: "Pendampingan Kairo & Amman.",
      description:
        "Pengurusan berkas OIAA, legalisasi, visa, tiket pesawat, hingga penjemputan asrama di negara tujuan.",
      icon: Headphones,
    },
  ];

  const creators = [
    {
      id: TEAM_MEMBERS[0]?.id ?? "rizzaldy",
      src: TEAM_MEMBERS[0]?.image ?? "/images/team-rizzaldy-cutout.png",
      name: "Ust. Rizzaldy S. W., Lc., M.H.",
      specialty: "Pembina & Akademik",
      badge: "Direktur",
      bio: TEAM_MEMBERS[0]?.bio ?? "",
      color: "lavender",
      tilt: -8,
    },
    {
      id: TEAM_MEMBERS[1]?.id ?? "aldi",
      src: TEAM_MEMBERS[1]?.image ?? "/images/team-aldi.png",
      name: "Ustadz Aldi",
      specialty: "Pengajar & Kurikulum",
      badge: "Pengajar",
      bio: TEAM_MEMBERS[1]?.bio ?? "",
      color: "pink",
      tilt: 6,
    },
    {
      id: TEAM_MEMBERS[2]?.id ?? "rima",
      src: TEAM_MEMBERS[2]?.image ?? "/images/team-rima.png",
      name: "Ustadzah Rima",
      specialty: "Konsultasi & Pemberkasan",
      badge: "Pembina",
      bio: TEAM_MEMBERS[2]?.bio ?? "",
      color: "cream",
      tilt: -5,
    },
    {
      id: "tim-lapangan",
      src: "/images/gallery/IMG-20251020-WA0031-scaled.jpg",
      name: "Tim Kairo & Amman",
      specialty: "Penjemputan & Asrama",
      badge: "Pendamping",
      bio: "Tim lapangan resmi El-Kaafie Center yang mendampingi mahasiswa baru saat tiba di Bandara Kairo & Amman hingga menempati asrama.",
      color: "yellow",
      tilt: 8,
    },
  ];

  const waves = [
    {
      layout: "wide",
      box: "0 0 1120 390",
      path: "M -20 190 C 60 190 66 134 140 134 S 300 234 420 234 S 582 114 700 114 S 864 214 980 214 S 1080 170 1140 170",
    },
    {
      layout: "phone",
      box: "0 0 400 560",
      path: "M -16 150 C 35 150 45 110 100 110 S 245 175 300 175 C 425 175 420 390 300 390 S 155 335 100 335 C 10 335 -5 470 50 520",
    },
  ];
  const waveform = [
    5, 11, 18, 9, 22, 15, 8, 24, 30, 16, 23, 11, 20, 28, 16, 9, 21, 32, 19, 25,
    14, 7, 15, 23, 12, 29, 18, 8, 20, 13, 6, 11,
  ];


  const [selected, setSelected] = useState<{
    title: string;
    description: string;
    src: string;
  } | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);
  const [saved, setSaved] = useState(false);
  const [fullFrame, setFullFrame] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Keunggulan", href: "#tentang" },
    { label: "Galeri", href: "#galeri" },
    { label: "Jalur Studi", href: "#jalur-studi" },
    { label: "Pembina", href: "#pembina" },
    { label: "Rincian Biaya", href: "#program" },
  ];

  const root = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const library = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        {
          reduce: "(prefers-reduced-motion: reduce)",
          wide: "(min-width: 760px)",
          tall: "(min-height: 650px)",
        },
        (context) => {
          const { reduce, wide, tall } = context.conditions!;
          const select = gsap.utils.selector(root);

          if (reduce) {
            if (counter.current) counter.current.textContent = "99%";
            return;
          }

          const counterValue = { value: 75 };
          const intro = gsap.timeline({ defaults: { ease: "power2.out" } });
          intro.to(
            counterValue,
            {
              value: 99,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => {
                if (counter.current) {
                  counter.current.textContent = `${Math.round(counterValue.value)}%`;
                }
              },
            },
            0.15
          );

          const unfurl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: hero.current,
              start: "top top",
              end: wide
                ? () => "+=" + Math.round(innerHeight * 1.5)
                : "bottom top",
              pin: !!wide,
              pinSpacing: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
          unfurl
            .addLabel("unfurl", 0)
            .fromTo(
              select(".daytake-mosaic-grid"),
              { rotationX: 18, rotationY: -22, rotationZ: -10, z: -80 },
              { rotationX: 4, rotationY: -6, rotationZ: -2, z: 20, duration: 1 },
              "unfurl"
            );

          const tracks = gsap.utils.toArray<HTMLElement>(
            ".daytake-mosaic-track",
            root.current
          );
          if (tracks[0]) {
            unfurl.fromTo(
              tracks[0],
              { yPercent: -18 },
              { yPercent: -58, duration: 1 },
              "unfurl"
            );
          }
          if (tracks[1]) {
            unfurl.fromTo(
              tracks[1],
              { yPercent: -42 },
              { yPercent: -2, duration: 1 },
              "unfurl"
            );
          }
          if (tracks[2]) {
            unfurl.fromTo(
              tracks[2],
              { yPercent: -22 },
              { yPercent: -62, duration: 1 },
              "unfurl"
            );
          }

          const featureCards = select(".daytake-feature");
          const featureIcons = select(".daytake-feature-icon");
          gsap
            .timeline({
              defaults: { duration: 0.55, ease: "power3.out" },
              scrollTrigger: {
                trigger: select(".daytake-features")[0],
                start: "top 82%",
                once: true,
              },
            })
            .fromTo(
              featureCards,
              { opacity: 0.3, x: wide ? 28 : 12 },
              { opacity: 1, x: 0, stagger: 0.13 },
              0
            )
            .fromTo(
              featureIcons,
              { scale: 0.55 },
              { scale: 1, stagger: 0.13, ease: "back.out(1.5)" },
              0.08
            );

          const badges = gsap.timeline({ paused: true }).fromTo(
            select(".daytake-photo-badge"),
            { scale: 0, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.44,
              stagger: 0.018,
              ease: "back.out(1.45)",
            }
          );
          const arrival = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: {
              trigger: library.current,
              start: "top 92%",
              end: "top 50%",
              scrub: 0.45,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (self.progress > 0.96) badges.play();
              },
            },
          });
          arrival.addLabel("photos", 0);
          gsap.utils
            .toArray<HTMLElement>(".daytake-gallery-group", root.current)
            .forEach((group) => {
              arrival.fromTo(
                group.querySelectorAll(".daytake-photo-arrival"),
                { x: () => Math.min(innerWidth, 1300) * 0.83, autoAlpha: 0 },
                { x: 0, autoAlpha: 1, duration: 0.65, stagger: 0.09 },
                "photos"
              );
            });

          const editorialTimeline = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: {
              trigger: select(".daytake-editorial")[0],
              start: "top 88%",
              end: wide ? "center 43%" : "top 12%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });
          editorialTimeline
            .addLabel("grow", 0)
            .fromTo(
              select(".daytake-editorial-media"),
              { scale: 0.65, yPercent: 12 },
              { scale: 1, yPercent: 0, duration: 0.75, ease: "none" },
              "grow"
            )
            .addLabel("assemble", 0.42)
            .fromTo(
              select(".daytake-editorial-toolbar"),
              { x: -65, autoAlpha: 0 },
              { x: 0, autoAlpha: 1, duration: 0.38 },
              "assemble"
            )
            .fromTo(
              select(".daytake-audio"),
              { y: 56, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.4 },
              "assemble+=.1"
            )
            .fromTo(
              select(".daytake-editorial-question"),
              { x: 38, y: 26, scale: 0.7, autoAlpha: 0 },
              {
                x: 0,
                y: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 0.43,
                ease: "back.out(1.1)",
              },
              "assemble+=.14"
            )
            .fromTo(
              select(".daytake-editorial-actions"),
              { x: 35, autoAlpha: 0 },
              { x: 0, autoAlpha: 1, duration: 0.35 },
              "assemble+=.15"
            )
            .fromTo(
              select(".daytake-trust-item"),
              { x: 20, autoAlpha: 0 },
              { x: 0, autoAlpha: 1, duration: 0.3, stagger: 0.07 },
              "assemble+=.3"
            )
            .fromTo(
              select(".daytake-editorial-connector"),
              { drawSVG: "0%" },
              { drawSVG: "100%", duration: 0.4, ease: "none" },
              "assemble+=.38"
            )
            .fromTo(
              select(".daytake-editorial-result"),
              { scale: 0.85, autoAlpha: 0 },
              { scale: 1, autoAlpha: 1, duration: 0.25 },
              "assemble+=.66"
            );

          const field = select(".daytake-portrait-field")[0] as HTMLElement | undefined;
          let revealFocusedCreator: ((event: FocusEvent) => void) | undefined;
          if (field) {
            const peopleTimeline = gsap.timeline({
              defaults: { ease: "power2.out" },
              scrollTrigger: {
                trigger: select(".daytake-people")[0],
                start: "clamp(top 72%)",
                end: "clamp(bottom 92%)",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            });
            peopleTimeline
              .fromTo(
                select(".daytake-portrait-line"),
                { y: 40 },
                { y: 0, duration: 1.5 },
                0
              )
              .fromTo(
                select(".daytake-portrait-trace"),
                { drawSVG: "0%" },
                { drawSVG: "100%", duration: 1.65, ease: "none" },
                0.12
              );

            select(".daytake-creator-arrival").forEach(
              (item: HTMLElement, index: number) => {
                const inner = index === 1 || index === 2;
                const side = index < 2 ? -1 : 1;
                const at = inner
                  ? 0.22 + (index - 1) * 0.09
                  : 1.02 + (index === 3 ? 0.08 : 0);
                const plate = item.querySelector(".daytake-creator-backplate");
                const avatar = item.querySelector(".daytake-creator-avatar");
                const body = item.querySelector(".daytake-creator-body");
                const caption = item.querySelector(".daytake-creator-caption");
                const travel = field.clientWidth * (wide ? 0.34 : 0.23);
                if (inner) {
                  peopleTimeline.fromTo(
                    item,
                    { y: 110, scale: 0.7 },
                    { y: 0, scale: 1, duration: 0.94 },
                    0
                  );
                } else {
                  peopleTimeline.fromTo(
                    item,
                    { x: side * travel, y: 56, scale: 0.72 },
                    {
                      motionPath: {
                        path: [
                          { x: side * travel, y: 56 },
                          { x: side * travel * 0.43, y: -28 },
                          { x: 0, y: 0 },
                        ],
                        curviness: 1.2,
                      },
                      scale: 1,
                      duration: 1.05,
                    },
                    0.48
                  );
                }
                peopleTimeline
                  .fromTo(
                    plate,
                    { opacity: 0, rotation: creators[index].tilt + side * 16 },
                    { opacity: 1, rotation: creators[index].tilt, duration: 0.85 },
                    inner ? 0 : 0.2
                  )
                  .fromTo(
                    avatar,
                    { scale: 0.1, autoAlpha: 0 },
                    { scale: 1, autoAlpha: 1, duration: 0.46, ease: "power3.out" },
                    at
                  )
                  .fromTo(
                    body,
                    { clipPath: "circle(2% at 50% 27%)", opacity: 0 },
                    { clipPath: "circle(100% at 50% 45%)", opacity: 1, duration: 0.48 },
                    at + 0.24
                  )
                  .fromTo(
                    caption,
                    { y: 8, autoAlpha: 0 },
                    { y: 0, autoAlpha: 1, duration: 0.25 },
                    at + 0.47
                  );
              }
            );

            select(".daytake-particle-arrival").forEach(
              (dot: HTMLElement, index: number) => {
                const direction = index % 2 ? -1 : 1;
                const reach = wide ? 135 : 45;
                peopleTimeline.fromTo(
                  dot,
                  { x: direction * -reach, y: 62, autoAlpha: 0 },
                  {
                    autoAlpha: 1,
                    duration: 1.9,
                    ease: "none",
                    motionPath: {
                      path: [
                        { x: direction * -reach, y: 62 },
                        { x: direction * -reach * 0.2, y: -48 - index * 7 },
                        { x: 0, y: 0 },
                      ],
                      curviness: 1.5,
                    },
                  },
                  index * 0.035
                );
              }
            );

            revealFocusedCreator = (event: FocusEvent) => {
              if (
                (event.target as HTMLElement).matches(
                  ".daytake-creator:focus-visible"
                )
              ) {
                peopleTimeline.scrollTrigger?.getTween()?.progress(1);
                peopleTimeline.progress(1);
              }
            };
            field.addEventListener("focusin", revealFocusedCreator);
          }

          let disposed = false;
          const refresh = () => {
            if (!disposed) ScrollTrigger.refresh();
          };
          document.fonts.ready.then(refresh);

          return () => {
            disposed = true;
            if (field && revealFocusedCreator) {
              field.removeEventListener("focusin", revealFocusedCreator);
            }
          };
        }
      );
      return () => media.revert();
    },
    { scope: root }
  );

  useEffect(() => {
    const strip = gallery.current;
    if (!strip) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const tracks = gsap.utils
        .toArray<HTMLDivElement>(".daytake-gallery-lane", strip)
        .map((lane, index) => ({
          lane,
          group: lane.firstElementChild as HTMLElement,
          direction: index === 0 ? 1 : -1,
          period: 0,
          position: 0,
          rendered: 0,
          resumeAt: 0,
        }));
      const measure = () => {
        tracks.forEach((track) => {
          const period = track.group.offsetWidth;
          if (period === track.period) return;
          track.position = track.period
            ? (track.position / track.period) * period
            : track.direction === 1
              ? 0
              : period;
          track.period = period;
          track.lane.scrollLeft = track.position;
          track.rendered = track.lane.scrollLeft;
        });
      };
      const tick = (time: number, elapsed: number) => {
        if (document.hidden || root.current?.dataset.motionPaused === "true")
          return;
        const inspecting =
          !!strip.querySelector(":focus-visible") || strip.matches(":active");
        for (const track of tracks) {
          if (track.lane.scrollLeft !== track.rendered) {
            track.position = track.lane.scrollLeft;
            track.rendered = track.lane.scrollLeft;
            track.resumeAt = time + 0.8;
          }
          if (time < track.resumeAt || inspecting || !track.period) continue;
          track.position = gsap.utils.wrap(
            0,
            track.period,
            track.position + track.direction * Math.min(elapsed, 48) * 0.032
          );
          track.lane.scrollLeft = track.position;
          track.rendered = track.lane.scrollLeft;
        }
      };
      measure();
      const resize = new ResizeObserver(measure);
      tracks.forEach((track) => resize.observe(track.group));
      const view = new IntersectionObserver(([entry]) => {
        gsap.ticker.remove(tick);
        if (entry.isIntersecting) gsap.ticker.add(tick);
      });
      view.observe(strip);
      return () => {
        resize.disconnect();
        view.disconnect();
        gsap.ticker.remove(tick);
      };
    });
    return () => media.revert();
  }, []);

  const motionControl = (
    <button
      className="daytake-motion-toggle"
      type="button"
      aria-label={
        motionPaused ? "Lanjutkan gerakan galeri" : "Jeda gerakan galeri"
      }
      aria-pressed={motionPaused}
      onClick={() => setMotionPaused((value) => !value)}
    >
      {motionPaused ? (
        <Play aria-hidden="true" />
      ) : (
        <Pause aria-hidden="true" />
      )}
      <span>{motionPaused ? "Putar" : "Jeda"}</span>
    </button>
  );

  function photoCard(photo: PhotoNote, copy = false) {
    return (
      <div className="daytake-photo-arrival" key={`${photo.id}-${copy}`}>
        <button
          className="daytake-photo"
          type="button"
          tabIndex={copy ? -1 : undefined}
          onMouseDown={copy ? (event) => event.preventDefault() : undefined}
          aria-label={"Lihat foto " + photo.title}
          onClick={() =>
            setSelected({
              title: photo.title,
              description: photo.description,
              src: photo.src,
            })
          }
        >
          <img
            src={photo.src}
            alt={copy ? "" : photo.description}
            width={photo.width}
            height={photo.height}
            loading="lazy"
          />
          <span className="daytake-photo-caption">{photo.title}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="daytake-shell">
      <div
        className="daytake"
        ref={root}
        id="beranda"
        data-motion-paused={motionPaused || !!selected}
      >
        <style>{pageStyles}</style>
        <a className="preview-skip" href="#program">
          Lompat ke daftar program
        </a>

        {/* Shared Multi-Page Floating Pill Navbar */}
        <SiteNavbar onOpenRegister={onOpenRegister} />

        <main>
          {/* HERO + 3D MOSAIC */}
          <section
            className="daytake-hero"
            ref={hero}
            aria-labelledby="daytake-title"
          >
            {/* Full-screen Al-Azhar architectural background with subtle opacity */}
            <div className="daytake-hero-bg-photo" aria-hidden="true">
              <img
                src="/images/hero/alazhar-hero-bg.webp"
                alt=""
                fetchPriority="high"
              />
            </div>

            <div className="daytake-mosaic" aria-hidden="true">
              <div className="daytake-mosaic-grid">
                {mosaic.map((column, index) => (
                  <div className="daytake-mosaic-column" key={index}>
                    <div className="daytake-mosaic-track">
                      {[0, 1].map((copy) => (
                        <div className="daytake-mosaic-set" key={copy}>
                          {column.map((photo, pIdx) => (
                            <img
                              key={`${photo.id}-${copy}-${pIdx}`}
                              src={photo.src}
                              alt=""
                              width={358}
                              height={358}
                              className="daytake-mosaic-tile"
                              fetchPriority={
                                index === 1 && copy === 0 ? "high" : "auto"
                              }
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft white shadow/gradient fade overlays */}
            <div className="daytake-mosaic-fade-top" aria-hidden="true" />
            <div className="daytake-mosaic-fade-bottom" aria-hidden="true" />
            <div className="daytake-mosaic-fade-left" aria-hidden="true" />

            <div className="daytake-wrap">
              <div className="daytake-hero-content">
                {/* Mobile-Only Liquid Glass Logo above brand intro & headline */}
                <div className="daytake-hero-mobile-logo sm:hidden">
                  <HeroGlossyLogo className="w-full max-w-[210px] sm:max-w-[240px] mx-auto mb-4" />
                </div>

                {/* Brand Identity Above Headline */}
                <div className="daytake-brand-intro" aria-label="El-Kaafie Center">
                  <span className="daytake-brand-wordmark font-serif italic">El-Kaafie Center</span>
                </div>

                <h1 id="daytake-title">
                  Gerbang Resmi. <br className="hidden sm:inline" />
                  <span>Kuliah Timur Tengah.</span>
                </h1>
                <p>
                  Pendampingan intensif belajar Bahasa Arab, persiapan seleksi{" "}
                  <span className="whitespace-nowrap">Al-Azhar Mesir</span>, kuliah
                  Yordania, hingga Ma&apos;had SMA dari nol sampai tiba di asrama
                  Kairo &amp; Amman.
                </p>
                <div className="daytake-hero-buttons">
                  <button
                    type="button"
                    onClick={() => onOpenRegister()}
                    className="daytake-primary daytake-hero-cta"
                  >
                    <span>Daftar Program Sekarang</span>
                    <ArrowRight aria-hidden="true" />
                  </button>
                  <a href="#program" className="daytake-secondary">
                    Jelajahi Program
                  </a>
                </div>
                <div className="daytake-counter">
                  <div className="daytake-counter-stat">
                    <span className="daytake-counter-icon">
                      <GraduationCap aria-hidden="true" />
                    </span>
                    <strong aria-label="99%">
                      <span ref={counter} aria-hidden="true">
                        99%
                      </span>
                    </strong>
                  </div>
                  <div className="daytake-counter-sep" aria-hidden="true" />
                  <div className="daytake-counter-data">
                    <small>
                      Kelulusan Hadatsah Muadalah
                      <Check className="size-3.5 text-emerald-600 inline ml-1.5" aria-hidden="true" />
                    </small>
                    <span className="daytake-counter-desc">
                      Angkatan bimbingan sebelumnya • Persiapan Al-Azhar Mesir
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Continuous Marquee Text Ticker */}
            <div className="daytake-hero-marquee-wrap w-full">
              <MarqueeText
                items={HERO_MARQUEE_ITEMS}
                variant="green-shimmer"
                speedSec={34}
                ariaLabel="Jalur dan Program Studi Timur Tengah"
              />
            </div>
          </section>

          {/* 3 KEUNGGULAN UTAMA (BENTO NOTCHED CARDS) */}
          <KeunggulanCards onOpenRegister={onOpenRegister} />

          {/* EDITORIAL SHOWCASE JALUR STUDI */}
          <section
            id="jalur-studi"
            className="relative overflow-hidden bg-white scroll-mt-24 sm:scroll-mt-28"
            aria-labelledby="daytake-editorial-title"
          >
            {/* Full-bleed Al-Azhar courtyard background with subtle opacity */}
            <div className="daytake-editorial-bg-photo" aria-hidden="true">
              <img
                src="/images/hero/alazhar-editorial-bg.jpg"
                alt=""
                loading="lazy"
              />
            </div>

            <div className="daytake-editorial daytake-wrap relative z-10">
            <ScrollReveal direction="up" distance={25} className="w-full">
            <figure className="daytake-editorial-figure">
              <div className="daytake-editorial-stage">
                <div className="daytake-editorial-media">
                  <button
                    className="daytake-editorial-photo"
                    type="button"
                    data-full-frame={fullFrame}
                    aria-label="Lihat foto pembinaan Al-Azhar"
                    onClick={() =>
                      setSelected({
                        title: "Pembinaan & Keberangkatan Al-Azhar",
                        description:
                          "Pendampingan menyeluruh mulai dari kelas persiapan bahasa hingga pemberkasan OIAA, visa, tiket, dan asrama di Kairo.",
                        src: editorialImg,
                      })
                    }
                  >
                    <img
                      src={editorialImg}
                      alt="Suasana pembinaan calon mahasiswa Timur Tengah El-Kaafie Center"
                      width={800}
                      height={1000}
                      loading="lazy"
                    />
                  </button>
                  <button
                    className="daytake-editorial-open"
                    type="button"
                    aria-label="Daftar program Al-Azhar"
                    onClick={() => onOpenRegister("keberangkatan-al-azhar")}
                  >
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                </div>

                <div
                  className="daytake-editorial-toolbar"
                  role="group"
                  aria-label="Alat pratinjau foto"
                >
                  <button
                    type="button"
                    aria-label="Perbesar foto"
                    onClick={() =>
                      setSelected({
                        title: "Pembinaan & Keberangkatan Al-Azhar",
                        description:
                          "Suasana pembinaan dan pemetaan kemampuan bahasa Arab calon mahasiswa Universitas Al-Azhar.",
                        src: editorialImg,
                      })
                    }
                  >
                    <ImageIcon aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Tampilkan foto penuh"
                    aria-pressed={fullFrame}
                    onClick={() => setFullFrame((value) => !value)}
                  >
                    <Crop aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={saved ? "Batal simpan" : "Simpan program"}
                    aria-pressed={saved}
                    onClick={() => setSaved((value) => !value)}
                  >
                    {saved ? (
                      <Check aria-hidden="true" />
                    ) : (
                      <Heart aria-hidden="true" />
                    )}
                  </button>
                  <a
                    href={editorialImg}
                    download="elkaafie-pembinaan.jpg"
                    aria-label="Unduh foto"
                  >
                    <Download aria-hidden="true" />
                  </a>
                </div>

                <div
                  className="daytake-audio"
                  aria-label="Informasi kelas persiapan bahasa online"
                >
                  <div className="daytake-waveform" aria-hidden="true">
                    {waveform.map((height, index) => (
                      <i key={index} style={{ height }} />
                    ))}
                  </div>
                  <div className="daytake-audio-meta">
                    <span>
                      <BookOpen size={11} aria-hidden="true" /> Kelas Bahasa
                      Online
                    </span>
                    <span>Markaz Tathwir</span>
                  </div>
                  <span className="daytake-audio-progress" aria-hidden="true" />
                </div>

                <svg
                  className="daytake-editorial-line"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="daytake-editorial-connector"
                    d="M 86 61 H 94 Q 97 61 97 64 V 85 Q 97 88 94 88 H 79 M 82 86 L 79 88 L 82 90"
                  />
                </svg>

                <button
                  className="daytake-editorial-card daytake-editorial-question"
                  type="button"
                  aria-label="Pilih Program Kuliah Yordania"
                  onClick={() => onOpenRegister("kuliah-yordania")}
                >
                  <span className="daytake-mini-image">
                    <img
                      src={jordanImg}
                      alt="Kampus Yordania"
                      width={358}
                      height={200}
                      loading="lazy"
                    />
                    <i>
                      <ArrowUpRight aria-hidden="true" />
                    </i>
                  </span>
                  <strong>Kuliah Yordania</strong>
                  <small>Jalur Tanpa Tes Masuk</small>
                </button>

                <button
                  className="daytake-editorial-card daytake-editorial-result"
                  type="button"
                  aria-label="Pilih Program Ma'had SMA Al-Azhar"
                  onClick={() => onOpenRegister("mahad-al-azhar")}
                >
                  <img
                    src={mahadImg}
                    alt="Ma'had Al-Azhar Kairo"
                    width={358}
                    height={200}
                    loading="lazy"
                  />
                  <strong>Ma&apos;had (SMA) Al-Azhar</strong>
                  <small>Pendidikan Formal Kairo</small>
                </button>
              </div>
              <figcaption>
                Pendampingan terstruktur mulai dari persiapan bahasa hingga
                keberangkatan ke Kairo &amp; Amman.
              </figcaption>
            </figure>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={25} delay={0.12} className="w-full">
            <div className="daytake-editorial-content">
              <h2 id="daytake-editorial-title">
                Pendampingan <br className="hidden sm:inline" />
                Terarah &amp; <span>Menyeluruh.</span>
              </h2>
              <p>
                El-Kaafie Center membimbing calon mahasiswa secara bertahap:
                mulai dari pemetaan kemampuan bahasa Arab, pendalaman materi
                seleksi, hingga asistensi pemberkasan dan penjemputan di negara
                tujuan.
              </p>
              <div className="daytake-editorial-actions">
                <button
                  type="button"
                  onClick={() => onOpenRegister()}
                  className="daytake-primary"
                >
                  Daftar Program Sekarang <ArrowRight aria-hidden="true" />
                </button>
                <Link href="/program" className="daytake-watch">
                  <span>
                    <ArrowDown aria-hidden="true" />
                  </span>
                  Pelajari Semua Jalur
                </Link>
              </div>
              <div className="daytake-trust">
                <div className="daytake-trust-item">
                  <Aperture aria-hidden="true" />
                  <span>
                    Kurikulum Standar <span className="hidden sm:inline"><br /></span>Markaz Tathwir
                  </span>
                </div>
                <div className="daytake-trust-item">
                  <BadgeCheck aria-hidden="true" />
                  <span>
                    Pembinaan Pra &amp; <span className="hidden sm:inline"><br /></span>Pasca Keberangkatan
                  </span>
                </div>
                <div className="daytake-trust-item">
                  <MessageCircle aria-hidden="true" />
                  <span>
                    Konsultasi Wali <span className="hidden sm:inline"><br /></span>&amp; Calon Santri
                  </span>
                </div>
              </div>
            </div>
            </ScrollReveal>
            </div>
          </section>

          {/* TIM PEMBINA & PENGAJAR - SHADCN TEAM-02 STYLE */}
          <Team
            id="pembina"
            badgeText=""
            title={
              <>
                Dibimbing langsung
                <br />
                oleh{" "}
                <span className="font-serif italic font-normal text-emerald-200">
                  Para Pembina.
                </span>
              </>
            }
            subtitle="Alumni Timur Tengah yang mendampingi santri dari persiapan di Indonesia hingga tiba di asrama Kairo & Amman."
            onOpenRegister={() => onOpenRegister()}
          />

          {/* HOMEPAGE INJECTED SECTIONS (PROGRAM SHOWCASE & SELECTION TIMELINE) */}
          {children}

          {/* GALERI 2 BARIS MIRING (DOKUMENTASI KEGIATAN & KAMPUS) */}
          <section
            className="daytake-library"
            id="galeri"
            ref={library}
            aria-labelledby="library-title"
          >
            <div className="daytake-library-bg-photo" aria-hidden="true">
              <img src="/images/hero/alazhar-hero-bg.webp" alt="" />
            </div>
            <ScrollReveal>
              <div className="daytake-library-heading daytake-wrap">
                <span className="daytake-library-badge">
                  Dokumentasi Kegiatan
                </span>
                <h2 id="library-title">
                  Dokumentasi <span>Kegiatan &amp; Kampus</span>
                </h2>
                <p>
                  Suasana kelas bahasa Arab, ujian Tahdid Mustawa, dauroh, hingga
                  keberangkatan ke Timur Tengah.
                </p>
              </div>
            </ScrollReveal>
            <div className="daytake-gallery" ref={gallery}>
              <div className="daytake-gallery-tilt">
                {galleryRows.map((row, index) => (
                  <div
                    className="daytake-gallery-lane"
                    key={index}
                    aria-label={
                      index === 0
                        ? "Baris galeri pertama"
                        : "Baris galeri kedua"
                    }
                  >
                    {[0, 1, 2].map((copy) => (
                      <div
                        key={copy}
                        className={
                          "daytake-gallery-group" +
                          (copy ? " daytake-gallery-copy" : "")
                        }
                        aria-hidden={copy ? "true" : undefined}
                      >
                        {row.map((photo) => photoCard(photo, !!copy))}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="daytake-gallery-footer daytake-wrap">
              <span>Kurasi dokumentasi kegiatan belajar, ujian &amp; keberangkatan.</span>
              <div className="flex flex-wrap items-center gap-4">
                <Link className="daytake-text-link" href="/galeri">
                  Lihat Semua Dokumentasi <ArrowUpRight aria-hidden="true" />
                </Link>
                {motionControl}
              </div>
            </div>
          </section>
        </main>

        {selected && (
          <PreviewDialog
            label={selected.title}
            onClose={() => setSelected(null)}
          >
            <img
              className="daytake-dialog-photo"
              src={selected.src}
              alt={selected.title}
            />
            <div className="daytake-dialog-info">
              <div>
                <h2>{selected.title}</h2>
                <p>{selected.description}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelected(null);
                  onOpenRegister();
                }}
                className="daytake-primary"
              >
                Konsultasi <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </PreviewDialog>
        )}
      </div>
    </div>
  );
}

export default DaytakeLandingPage;
