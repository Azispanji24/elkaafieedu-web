# 09 — UX PRIORITIZATION & ROADMAP
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  
**Cakupan:** Panduan eksekusi lanjutan (Phase 03 dan seterusnya) setelah stabilisasi Phase 02A selesai.

---

## 1. Impact × Effort Matrix

| Item | Deskripsi | User / Trust Impact | Effort | Priority | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UX-01** | **Sinkronisasi Data Resmi Hasil Meeting** (durasi, WA, biaya Yordania, jadwal batch) | Kritis (hilangkan konflik data) | Sangat Kecil | **P0 — Must Have** | Konfirmasi stakeholder tanggal 1 |
| **UX-02** | **Staging Deployment & Preview Review** sebelum migrasi domain | Kritis (validasi aman bersama beliau) | Kecil | **P0 — Must Have** | Akun Vercel/Cloudflare Pages |
| **UX-03** | **Testimoni Multi-Jalur** (Al-Azhar Kairo + Yordania + Ma'had) | Tinggi (menjawab keraguan wali) | Kecil | **P1 — High Value** | Data 3–5 testimoni dari stakeholder |
| **UX-04** | **Footer Legalitas, Sosmed & Jam Layanan** | Tinggi (menambah kredibilitas resmi) | Sangat Kecil | **P1 — High Value** | Link sosmed, SK (opsional), jam kerja |
| **UX-05** | **Matriks Perbandingan 4 Program** (Al-Azhar vs Yordania vs Ma'had) | Tinggi (mempercepat keputusan) | Kecil | **P2 — Improvement** | UX-01 selesai |
| **UX-06** | **Dedicated SEO Routes (`/program/[slug]`, `/artikel/[slug]`)** | Tinggi (SEO & share link WA) | Sedang | **P2 — Improvement** | Konten final artikel & program |
| **UX-07** | **Halaman Dedikasi `/galeri`, `/tentang-kami`, `/kontak` + Google Maps** | Sedang–Tinggi | Sedang | **P2 — Improvement** | Naskah Visi/Misi & titik Google Maps |
| **UX-08** | **Migrasi DNS ke `elkaafieedu.com` (Menjaga MX Record Email)** | Kritis (Go-Live) | Kecil | **P1 — High Value** | ACC final stakeholder + akses DNS |
| **UX-09** | **Integrasi Headless CMS** (posting artikel/galeri mandiri) | Sedang | Tinggi | **P3 — Future Opportunity** | Konfirmasi kebutuhan alur kerja admin |

---

## 2. Proposed Development Sequence (Urutan Eksekusi Phase 03)
1. **Tahap 1 — Meeting & Data Lock (Tanggal 1):** Presentasikan prototipe Phase 02A (`http://localhost:3000`), konfirmasi 3 data konflik, dan kumpulkan aset tambahan (testimoni, sosmed, Google Maps).
2. **Tahap 2 — Content Lock & P1 Enrichment:** Update `elkaafieData.ts` dengan data terkonfirmasi, pasang testimoni tambahan & tautan sosmed/legalitas, lalu deploy ke URL *staging*.
3. **Tahap 3 — P2 Information Architecture Expansion:** Bangun matriks perbandingan program serta halaman dinamis `/program/[slug]` dan `/artikel/[slug]` untuk SEO & kemudahan berbagi tautan.
4. **Tahap 4 — Go-Live Migration:** Arahkan DNS domain `elkaafieedu.com` ke server baru (dengan menjaga MX Record email tetap utuh) dan lakukan verifikasi akhir pasca-migrasi.
