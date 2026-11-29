# El-Kaafie Edu — Mobile Responsive Audit & QA Report

## 1. Scope & Routes Audited
- **Main pages:** `/`, `/program`, `/tentang-kami`, `/galeri`, `/artikel`, `/kontak`
- **Program detail pages:** `/program/persiapan-bahasa-arab`, `/program/kuliah-al-azhar`, `/program/kuliah-yordania`, `/program/mahad-al-azhar`
- **Article detail pages:** `/artikel/apa-itu-ujian-tahdid-mustawa` (and dynamic `/artikel/[slug]` template)
- **Shared components:** `SiteNavbar`, `daytake-photo-landing` (Hero), `ProgramShowcase`, `SelectionTimeline`, `KeunggulanCards`, `AlAzharJourney`, `RegistrationModal`, `Footer` (including WhatsApp FAB)

---

## 2. Issues Found & Fixed

| Severity | Area | Root Cause / Issue | Resolution | File(s) |
| --- | --- | --- | --- | --- |
| **P0** | Mobile Navbar (`320px–390px`) | `.btn-glass-cta` in `globals.css` set `display: inline-flex;`, overriding Tailwind `hidden xl:inline-flex` and keeping the `0812-2759-3377` phone pill visible on narrow viewports, causing horizontal clipping. | Removed `display: inline-flex;` from `.btn-glass-cta`; scaled mobile logo (`h-7 sm:h-11 lg:h-12 max-w-[118px] sm:max-w-[200px]`), tightened pill padding (`px-2.5 py-1.5 sm:px-3.5 sm:py-2`), and shortened mobile CTA label to `Daftar` (`sm:hidden`). | `src/app/globals.css`, `src/components/SiteNavbar.tsx` |
| **P0** | Mobile Hero Above-the-Fold (`320×640`, `390×844`) | Collage mosaic pushed primary headline, copy, and CTAs below the fold on mobile. | Set flex ordering on `@media (max-width: 759px)` (`order: 1` `.daytake-wrap`, `order: 2` `.daytake-hero-foot`, `order: 3` `.daytake-mosaic` at `height: 210px`) so `h1` and CTAs appear above the fold. | `src/components/ui/daytake-photo-landing.tsx` |
| **P0** | Tablet Hero Overlap (`768×1024`) | Text container and mosaic collage overlapped at `@media (max-width: 1000px)`. | Constrained `.daytake-hero-content { max-width: 52%; }`, `.daytake-hero h1 { font-size: 2.35rem; }`, and `.daytake-mosaic { inset: 0 0 0 56%; width: 44%; }`. | `src/components/ui/daytake-photo-landing.tsx` |
| **P1** | Floating WhatsApp FAB Obstruction (`<1024px`) | Wide `"Butuh Bantuan? Chat Admin"` pill covered bottom footer/form elements on mobile and `768×1024` tablet. | Converted FAB to compact `48×48px` circular button (`h-12 w-12 lg:h-auto lg:w-auto lg:px-4 lg:py-3`) below `lg`, hiding text label (`hidden lg:inline`), plus `pb-16 sm:pb-12 lg:pb-0` on footer bottom bar. | `src/components/Footer.tsx` |
| **P1** | iOS Input Auto-Zoom (`375×812`) | Form inputs used `text-sm` (`14px`) on mobile, triggering iOS Safari zoom on focus. | Updated `#reg-nama`, `#reg-wa`, `#reg-asal` (`RegistrationModal.tsx`) and `#contact-name`, `#contact-wa`, `#contact-program`, `#contact-message` (`kontak/page.tsx`) to `text-base sm:text-sm` (`16px` mobile). | `src/components/RegistrationModal.tsx`, `src/app/kontak/page.tsx` |
| **P1** | Touch Target Size (`<44px`) | Modal close button, Al-Azhar stepper prev/next buttons, and Keunggulan CTA links were under `44px`. | Updated modal close button (`h-11 w-11`), `AlAzharJourney` prev/next buttons (`h-11 w-11`), `KeunggulanCards` CTA links (`min-h-[44px]`), and navbar logo link (`min-h-[44px]`). | `src/components/RegistrationModal.tsx`, `src/components/AlAzharJourney.tsx`, `src/components/KeunggulanCards.tsx`, `src/components/SiteNavbar.tsx` |

---

## 3. Verification Summary

- **Build check:** `npm run build` passed cleanly (`19/19` static pages generated, `0` TypeScript errors).
- **Browser QA viewports tested after fixes:**
  - `320×640`, `360×800`, `375×812`, `390×844`, `430×932`: Zero horizontal overflow across `/`, `/program`, `/program/kuliah-al-azhar`, `/tentang-kami`, `/galeri`, `/artikel`, `/artikel/apa-itu-ujian-tahdid-mustawa`, `/kontak`; navbar fits cleanly with `44px+` hamburger/CTA targets; hero headline and CTAs render above the fold.
  - `768×1024`: Hero text clears right mosaic; WhatsApp FAB renders at `48×48px`.
  - `1440×900`: Desktop regression check passed (6-link navbar, `0812-2759-3377` glass pill `170.39×38px`, `"Daftar Sekarang"`, and `"Butuh Bantuan? Chat Admin"` FAB `225.9×45.6px` preserved).

---

## 4. Remaining Minor Observations & Untested Viewports
- **P2 Inline text links:** Breadcrumb links (`Beranda`, `Program`, `Detail`), `Lihat Semua Galeri`, and desktop footer text links remain standard inline text height (`16–20px`); mobile footer links already enforce `min-h-[44px] sm:min-h-0`.
- **Viewports not included in final post-fix QA pass:** `414×896`, `600×900`, `820×1180`, `1024×768`, `1280×800`, `1366×768`.

---

## 5. Stakeholder Validation Items (`VALIDATION_NOTES` in `elkaafieData.ts`)
- Konfirmasi jadwal pembukaan batch/gelombang pendaftaran terbaru.
- Validasi durasi kelas persiapan bahasa Arab per level/program.
- Konfirmasi rincian total biaya Program Kuliah di Yordania.
- Validasi komponen biaya keberangkatan Ma'had (SMA) Al-Azhar Kairo (di luar status full beasiswa pendidikan).
- Konfirmasi penggunaan dua nomor WhatsApp resmi (`0812-2759-3377` dan `0895-3132-5206`) serta alamat email aktif.
