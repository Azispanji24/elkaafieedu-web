# 03 — INFORMATION ARCHITECTURE & SITEMAP
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  

---

## 1. Analisis Arsitektur Existing vs Rekomendasi
- **Website Live (`elkaafieedu.com`):** Memiliki 6 halaman (`/`, `/program/`, `/artikel/`, `/galley/` [typo], `/about-us/`, `/contact/`), namun konten di homepage tumpang tindih dengan `/program/` dan tidak punya halaman detail per program maupun struktur hierarki yang jelas.
- **Prototipe Lokal (`http://localhost:3000`):** Mengonsolidasikan seluruh konten ke dalam **1 halaman utama (`/`)** dengan 8 section terstruktur. Ini sangat efektif untuk demo dan alur baca cepat (*single-scroll storytelling*), namun untuk **jangka panjang & SEO** direkomendasikan **Hybrid Architecture**:
  - **Homepage (`/`)** sebagai pusat ringkasan & konversi utama (dipertahankan).
  - **Dedicated Subpages** untuk kebutuhan *deep-linking*, berbagi tautan di WhatsApp, dan indeksasi mesin pencari Google.

### Keputusan Konsolidasi & Restrukturisasi
- **Remain (Pertahankan):** Struktur section utama Homepage (`/`), Modal Pendaftaran Tersegmentasi, dan 5 kategori Galeri.
- **Reorganize (Atur Ulang):** Memperbaiki slug `/galley/` (typo di web lama) menjadi `/galeri`; menyatukan informasi kontak & kantor ke Footer + section/halaman Kontak agar tidak ada link mati.
- **Dedicated Pages (Fase Lanjutan P2):** `/program/[slug]` dan `/artikel/[slug]` agar setiap program & artikel punya URL unik.
- **Do Not Add (Jangan Ditambahkan):** Jangan membuat halaman login/LMS siswa, forum komunitas, atau halaman kosong yang belum punya konten terverifikasi.

---

## 2. Proposed Sitemap (Diagram Mermaid & Hierarki)

```mermaid
flowchart TD
    Home["/ (Beranda — Ringkasan & Konversi Utama)"]
    Program["/program (Direktori & Perbandingan Program)"]
    ProgramDetail["/program/[slug] (Detail 4 Program + Dokumen)"]
    Tentang["/tentang-kami (Profil, Visi Misi & Tim Pembina)"]
    Galeri["/galeri (Dokumentasi 5 Kategori)"]
    Artikel["/artikel (Pusat Panduan & Berita)"]
    ArtikelDetail["/artikel/[slug] (Baca Artikel Penuh)"]
    Kontak["/kontak (Alamat, Peta & Konsultasi WA)"]
    Modal["Modal Interaktif: Daftar Sekarang (WA / Google Form)"]

    Home --> Program
    Home --> Tentang
    Home --> Galeri
    Home --> Artikel
    Home --> Kontak
    Home -.-> Modal

    Program --> ProgramDetail
    ProgramDetail -.-> Modal
    Artikel --> ArtikelDetail
    ArtikelDetail -.-> Program
```

### Tujuan Setiap Halaman
1. **`/` (Beranda):** Memperkenalkan El-Kaafie Center, menyajikan ringkasan 4 program, 7 tahapan seleksi, profil pembina, cuplikan galeri/artikel/FAQ, dan memicu pendaftaran.
2. **`/program` & `/program/[slug]`:** Menyediakan perbandingan jalur dan detail lengkap (fasilitas, syarat dokumen, biaya) yang bisa langsung dibagikan lewat link WhatsApp.
3. **`/tentang-kami`:** Menampilkan profil lengkap lembaga, visi & misi *(menunggu naskah stakeholder)*, serta profil Dr. Rizzaldy dan tim pengelola.
4. **`/galeri`:** Menampilkan seluruh 240+ foto dokumentasi asli dengan filter kategori tanpa membuat homepage terlalu berat.
5. **`/artikel` & `/artikel/[slug]`:** Mengedukasi calon santri tentang istilah Al-Azhar & Mesir sekaligus menjadi pintu masuk trafik organik Google (SEO).
6. **`/kontak`:** Menampilkan nomor WA resmi, email, alamat Baleendah, jam layanan *(menunggu konfirmasi)*, dan peta lokasi.

---

## 3. Navigation Strategy

### A. Desktop Navigation (Floating Pill Navbar)
- **Struktur:** Logo kiri (`El-Kaafie Center`) → Menu tengah (`Beranda`, `Program`, `Alur Seleksi`, `Pembina`, `Galeri`, `Artikel`, `FAQ`) → Aksi kanan (`0812-2759-3377` + CTA `Daftar Sekarang`).
- **Alasan Pemilihan Label:** Menggunakan 100% Bahasa Indonesia yang akrab bagi calon santri dan orang tua (menggantikan campuran `Home / About Us / Contact` di web lama). Maksimal 7 item ringkas agar muat dalam satu baris penuh di `≥ 1024px`.
- **Perilaku Sticky:** Tetap tampil utuh di desktop saat di-scroll (tidak berubah menjadi hamburger seperti bug web lama).

### B. Mobile Navigation (`< 1024px`)
- **Struktur:** Logo + tombol hamburger (`44×44px`) membuka drawer vertikal dengan daftar tautan jelas, tombol `Daftar Sekarang`, dan tombol `WhatsApp Admin`.
- **Closing Behavior:** Otomatis menutup saat tautan diklik, saat tombol tutup ditekan, atau saat tombol `Escape` ditekan.

### C. Footer Navigation
- **4 Kolom Seimbang:** (1) Ringkasan Brand & Logo, (2) Tautan Cepat, (3) Program Utama, (4) Kontak & Alamat Fisik Baleendah Bandung (link `wa.me/` dan `mailto:` aktif) + ruang aman bawah agar tidak tertutup tombol Floating WA.
- **Trust & Legalitas (Pending Stakeholder):** Area khusus di kolom brand/bawah untuk tautan media sosial resmi dan nomor legalitas yayasan begitu dikonfirmasi.

---

## 4. SEO & Route Strategy
- **Mengapa Dedicated Routes (`/program/[slug]`, `/artikel/[slug]`) Dibutuhkan:**
  - Halaman tunggal (`#program`, `#artikel`) membatasi Google hanya mengindeks 1 URL (`/`).
  - Dengan URL terpisah, kata kunci spesifik seperti *"Apa itu Ujian Tahdid Mustawa"* atau *"Biaya Kuliah di Yordania Tanpa Tes"* dapat terindeks secara independen dengan `generateMetadata` (title, description, OpenGraph).
  - Memudahkan admin saat membalas chat WA dengan mengirim langsung 1 link spesifik.
- **Catatan Implementasi:** Strategi route ini masuk kategori **P2**—tidak perlu menghalangi peluncuran awal jika prioritas tanggal 1 adalah kesiapan homepage yang solid.
