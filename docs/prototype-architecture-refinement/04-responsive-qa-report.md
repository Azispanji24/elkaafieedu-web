# 04 — Responsive QA Report

**Project:** El-Kaafie Center (`elkaafieedu-web`)  
**Tested URL:** `http://localhost:3000`

---

## 1. Viewports & Routes Tested
- **Desktop (`1440x900`):** `/`, `/program`, `/program/persiapan-bahasa-arab`, `/tentang-kami`, `/galeri`, `/artikel`, `/artikel/lulus-ujian-hadatsah-muadalah`, `/kontak`
- **Tablet (`768x1024`):** `/`, `/program`, `/galeri`, `/tentang-kami`, `/artikel`, `/kontak`
- **Mobile (`390x844` & `360x800`):** `/`, `/program`, `/galeri`, `/tentang-kami`, `/artikel`, `/kontak`

## 2. Issues Found & Resolved
- **Horizontal Overflow Check:** Zero horizontal overflow across all tested viewports (`360px`, `390px`, `768px`, `1440px`) on every route.
- **Interactive Controls:**
  - Desktop `Program` dropdown opens/closes cleanly and navigates to `/program/persiapan-bahasa-arab`.
  - Mobile drawer (`360px` & `768px`) opens cleanly and expands the `Program` accordion to show all 5 program routes.
  - `/galeri` category filter pills (`Tahdid Mustawa`) filter items accurately, and lightbox opens & closes via `Escape`.
- **Touch Target Polish Applied:**
  - During QA, the mobile `Program` accordion chevron (`40x40px`), expanded sublinks (`36px` height), and header `Daftar Sekarang` button (`42px` height) were noted as slightly below `44px`.
  - Updated `SiteNavbar.tsx` so the accordion toggle (`min-w-[44px] min-h-[44px]`), sublinks (`min-h-[44px]`), and `Daftar Sekarang` button (`min-h-[44px]`) all meet strict `>= 44px` touch-target sizing.

## 3. Remaining Non-Blocking Observations
- None blocking prototype review; all visible images load (`0` broken images), `0` console errors, and `0` failed network requests across all routes.
