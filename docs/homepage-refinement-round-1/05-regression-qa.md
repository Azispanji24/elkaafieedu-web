# 05 — Regression QA (Round 1)

**Project:** El-Kaafie Center (`elkaafieedu-web`)

---

## 1. Interactions & Links Verified
- **Hero & Navbar:** Approved hero preserved; `Jelajahi Program` scrolls to `#program`; `Daftar Program Sekarang` opens `RegistrationModal`.
- **Program Preview (`ProgramShowcase`):** All 4 tabs switch cleanly without price catalog clutter; `Pelajari Program` links to `/program/persiapan-bahasa-arab`, `/program/kuliah-al-azhar`, `/program/kuliah-yordania`, `/program/mahad-al-azhar`; `Lihat Semua Program` links to `/program`.
- **Al-Azhar Study Journey (`SelectionTimeline`):** Displays `"Khusus Jalur Al-Azhar Mesir"`; steps `01`–`07` and Prev/Next buttons update active state across desktop, tablet, and mobile; `Pelajari Jalur Al-Azhar` links to `/program/kuliah-al-azhar`.
- **Gallery Preview:** Curated to 6 unique photos (3+3); lightbox opens on click; `Lihat Semua Dokumentasi` links to `/galeri`.
- **Pembina & Team:** `Kenali Pembina & Tim` links to `/tentang-kami`.
- **Article Preview:** Curated to 3 articles (`a2`, `a3`, `a4`); `Jelajahi Semua Artikel` links to `/artikel`.
- **FAQ & Final CTA:** All 5 FAQ items toggle `aria-expanded` cleanly; Final CTA shows `"Mulai Rencanakan Studi ke Timur Tengah."` and `"Konsultasi Rencana Studi"` → `/kontak`.

## 2. Build Result
- `npm run build` passed cleanly after the final edit (0 TypeScript errors, 19 static/prerendered routes).
