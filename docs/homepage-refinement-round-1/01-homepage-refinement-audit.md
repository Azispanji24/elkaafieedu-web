# 01 — Homepage Refinement Audit (Round 1)

**Project:** El-Kaafie Center (`elkaafieedu-web`)  
**Phase:** Homepage Refinement Round 1  

---

## 1. Previous Homepage Structure & Main Problems
1. **Program & Pricing Repetition:** Program names and prices (`Rp 400.000/bln`, `Rp 17.000.000`, `Rp 26.700.000`, `Full Beasiswa`) were repeated in `#jalur-studi`, `ProgramShowcase`, and `FAQS`.
2. **99% Claim Repetition:** The `99%` Hadatsah Muadalah statistic appeared in 4+ places on the homepage (Hero trust card, `#jalur-studi` trust strip, `SelectionTimeline` step 6, and `ArticlesSection` card 1).
3. **Unclear Study Journey Scope:** `SelectionTimeline` ("7 Tahapan Seleksi Masuk Universitas Al-Azhar") lacked an explicit badge clarifying that the 7-stage process applies specifically to the **Al-Azhar Egypt pathway**, not Yordania or Ma'had.
4. **Oversized Homepage Gallery & Article Grid:** Gallery preview displayed 12 photos across 2 lanes (repeated 3x), and Article preview displayed all 4 articles instead of a curated 3-article selection.

## 2. Changes Implemented
- **Preserved:** Hero visual composition, brand identity (`El-Kaafie`), headline, photo collage, floating pill navbar, color palette (`#092E2A`, `#0F4C45`, `#D97706`), typography (`Plus Jakarta Sans`), and overall section order.
- **Consolidated:**
  - `ProgramShowcase` (`#program`): Now serves as the **single primary Program Preview** on `/` showing concise pathway differentiators and highlights without duplicating full fee tables (detailed fees remain on `/program` and `/program/[slug]`).
  - `#jalur-studi` (`daytake-photo-landing.tsx`): Removed duplicate price tags and duplicate `99%` trust badge; reframed as **Pendampingan Terarah & Menyeluruh** linking to `/program`.
  - `99%` statistic: Consolidated to **one primary featured appearance** in the Hero credential card with context (`"Angkatan bimbingan sebelumnya • Persiapan Al-Azhar Mesir"`).
- **Refined:**
  - `SelectionTimeline`: Explicitly labeled `"Khusus Jalur Al-Azhar Mesir"` / `"Perjalanan Menuju Universitas Al-Azhar"` with CTA `"Pelajari Jalur Al-Azhar"` → `/program/kuliah-al-azhar`.
  - Gallery Preview: Curated to 6 selected photos (3+3) with CTA `"Lihat Semua Dokumentasi"` → `/galeri`.
  - Pembina & Team: Refined CTA to `"Kenali Pembina & Tim"` → `/tentang-kami`.
  - Article Preview: Curated to 3 articles (`a2`, `a3`, `a4`) with headline `"Persiapkan Langkahmu dengan Informasi yang Tepat"` and CTA `"Jelajahi Semua Artikel"` → `/artikel`.
  - Pre-Footer Final CTA: Refined to `"Mulai Rencanakan Studi ke Timur Tengah."` with primary CTA `"Konsultasi Rencana Studi"` → `/kontak`.
