# 05 — Prototype Limitations & Stakeholder Validation

**Project:** El-Kaafie Center (`elkaafieedu-web`)

---

## 1. Prototype Limitations (Intentionally Out of Scope)
- **No Backend / Database / Auth:** All routes are statically prerendered (`next build` generated 19 static pages).
- **Simulated Contact Form (`/kontak`):** Labeled `Prototype Only`; submitting displays a simulated confirmation with a direct WhatsApp handoff link rather than sending to a backend/email API.
- **Registration Modal:** Continues to route to the existing WhatsApp / Google Form flow without payment or backend submission.

## 2. Conflicting Official Data Preserved for Stakeholder Validation
1. **Durasi & Jumlah Pertemuan Kelas Persiapan Bahasa:**
   - Source A: `3 bulan (46 pertemuan)` vs Source B: `4 bulan (64 pertemuan)` at 4 meetings/week.
   - Prototype displays `3–4 Bulan • 4 Pertemuan / Pekan` with an explicit validation note on `/program` and `/program/persiapan-bahasa-arab`.
2. **Biaya Keberangkatan Kuliah di Yordania:**
   - Numeric text: `Rp 26.700.000` vs spelled-out text: `Dua puluh empat juta tujuh ratus ribu rupiah (Rp 24.700.000)`.
   - Prototype preserves `Rp 26.700.000` alongside an explicit validation note on `/program` and `/program/kuliah-yordania`.
3. **Nomor WhatsApp Admin Resmi:**
   - Header/contact/footer: `0812-2759-3377` (and `0895-3132-5206`) vs promotional poster: `0821-3065-5914`.
   - Prototype uses `0812-2759-3377` and surfaces the conflict note on `/kontak`.

## 3. Pending Content / Placeholders Requiring Owner Approval
- **Jadwal Batch Pendaftaran Aktif:** Marked as pending confirmation on `/program`.
- **Visi, Misi, Sejarah Berdiri & Legalitas (SK Yayasan):** Marked as explicit `[Placeholder]` cards on `/tentang-kami`.
- **Biaya Pengurusan Ma'had (SMA) Al-Azhar:** Marked as pending confirmation on `/program/mahad-al-azhar`.
- **Testimoni Lintas Jalur:** Homepage continues to reuse the single verified testimonial (`Zafina Putri Mulyana`) without fabricating Al-Azhar/Ma'had testimonials.
- **Klaim "Gerbang Resmi" & "99% Kelulusan Hadatsah Muadalah":** Preserved from existing site/article; requires stakeholder confirmation for official legal/cohort attribution.
