# DOCUMENT 05 — REGRESSION TEST REPORT
**Proyek:** El-Kaafie Center (`elkaafieedu.com`)  
**URL Uji:** `http://localhost:3000`  

---

## 1. Features Tested & Results

| Fitur / Alur | Skenario Uji | Hasil | Catatan |
| :--- | :--- | :--- | :--- |
| **Production Build** | `npm run build` (Next.js 16.4.6 Turbopack + TypeScript) | **PASS** | 0 compile errors, 0 type errors. |
| **Desktop & Mobile Navigation** | Klik 7 link navbar (`Beranda`, `Program`, `Alur Seleksi`, `Pembina`, `Galeri`, `Artikel`, `FAQ`) & mobile drawer | **PASS** | Drawer mobile auto-close saat link diklik. |
| **Program Tabs (`#program`)** | Switch antar 4 tab (*Kelas Persiapan Bahasa*, *Keberangkatan Al-Azhar*, *Kuliah di Yordania*, *Ma'had SMA*) | **PASS** | Judul, harga, durasi, dan fasilitas berubah akurat. |
| **Selection Timeline (`#alur-seleksi`)** | Klik step langsung + tombol `Sebelumnya` / `Selanjutnya` | **PASS** | Boundary disable pada Tahap 1 dan Tahap 7 bekerja. |
| **Leadership Spotlight (`#pembina`)** | Klik buku 3D, cek typewriter *Pesan Pembina*, cek tautan `#program` internal | **PASS** | Buku 3D terbuka (`aria-expanded="true"`), tautan internal tidak buka tab baru. |
| **Gallery Filter & Lightbox (`#galeri`)** | Filter `Tahdid Mustawa` (4 foto), `Semua` (8 foto awal / 24 ekspansi), buka Lightbox, Prev/Next, `Escape` | **PASS** | Semua filter dan navigasi Lightbox berfungsi. |
| **Article Reader (`#artikel`)** | Buka modal artikel, baca konten, tutup via tombol & `Escape` | **PASS** | Modal terbuka & tertutup bersih. |
| **FAQ Accordion (`#faq`)** | Toggle buka/tutup item 0 dan item 1 | **PASS** | State visual & `aria-expanded` sinkron. |
| **Registration Modal** | Buka dari Hero/Navbar/Program, pilih program, isi form, tutup via `Escape` / tombol tutup | **PASS** | Pre-select program dari tab aktif berfungsi; pesan WA terformat & link Google Form valid. |
| **Console & Network Health** | Pantau console error & status HTTP pada desktop `1440×900` | **PASS** | **0** console errors. |

---

## 2. Outstanding Bugs / Blockers
- **Tidak ada blocker teknis pada prototipe.**
- **Blocker Konten (Non-Teknis):** Penetapan final durasi Kelas Bahasa (3 vs 4 bulan), nomor WA utama (`0812-2759-3377` vs `0821-3065-5914`), dan nominal Yordania (`Rp 26,7jt` vs `Rp 24,7jt`) menunggu konfirmasi stakeholder saat pertemuan tanggal 1 (tercatat di `02-content-validation-tracker.md`).
