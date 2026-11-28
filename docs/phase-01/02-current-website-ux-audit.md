# DOCUMENT 02 — CURRENT WEBSITE UX AUDIT
**Objek Audit:**
1. **Website Live:** `https://elkaafieedu.com/` (WordPress)
2. **Prototipe Lokal:** `http://localhost:3000` (`elkaafieedu-web` — Next.js 16.4.6)

---

## 1. Website Overview & Existing Page Inventory

### A. Inventaris Halaman Website Live (`elkaafieedu.com`)
| Halaman | URL | Tujuan Utama | Status & Kualitas |
| :--- | :--- | :--- | :--- |
| **Home** | `/` | Pengenalan lembaga, program, alur seleksi, artikel, testimoni | **Bermasalah Kritis:** Hero berupa poster gambar (`0` tag `<h1>`), teks tabrakan/terpotong animasi, CTA mati (`#wa`, `Contact Us` ke `/`), info bentrok. |
| **Program** | `/program/` | Rincian 4 program & biaya | Konten informatif, namun penyajian panjang tanpa tab/navigasi cepat. |
| **Artikel** | `/artikel/` | Daftar berita & panduan studi | Hanya memiliki 4 artikel; di homepage judulnya keliru tertulis *"INSTAGRAM POST"*. |
| **Galeri Kegiatan** | `/galley/` *(typo slug)* | Dokumentasi 5 kategori kegiatan | Memiliki banyak foto asli, namun tidak terstruktur di homepage. |
| **About Us** | `/about-us/` | Profil lembaga & 3 tim pengelola | Cukup jelas, menampilkan nama & jabatan pengelola. |
| **Contact** | `/contact/` | Nomor WA, email akademik, alamat Baleendah | Minimalis; nomor di footer tidak clickable. |

### B. Inventaris Prototipe Lokal (`http://localhost:3000`)
Saat ini prototipe lokal dibangun sebagai **Single-Page Application** (`src/app/page.tsx`) yang mengonsolidasikan seluruh konten inti ke dalam 8 section + 2 modal interaktif (`RegistrationModal`, `Gallery Lightbox`, `Article Reader`). Belum memiliki halaman terpisah (`/program/[slug]`, `/artikel/[slug]`, `/tentang-kami`).

---

## 2. Audit Prototipe Lokal (`http://localhost:3000`) — Desktop (`1440×900`) & Mobile (`390×844`)

### A. Strengths (Bagian yang Sudah Baik & Layak Dipertahankan)
1. **Performa & Kesehatan Teknis:** Memuat dengan HTTP 200, **0 console errors**, **0 failed network requests** (50/50 request `< 400`), dan seluruh 20 elemen `<img>` termuat sempurna dengan atribut `alt` non-kosong.
2. **Hero & Above-the-Fold Clarity:** Memiliki `<h1>` yang jelas, subjudul, nilai utama, 3 CTA fungsional, foto dokumentasi asli, dan 4 kartu metrik kepercayaan (*99% Kelulusan*, *100% Markaz Tathwir*, *2 Negara*, *4 Program*).
3. **Interactive Program Hub (`#program`):** 4 tab program bekerja akurat memperbarui rincian biaya, durasi, cakupan fasilitas, dan menghubungkan tombol daftar langsung ke program terpilih di modal.
4. **Interactive 7-Step Timeline (`#alur-seleksi`):** Menggantikan daftar bertumpuk di web lama menjadi stepper interaktif 7 tahap yang mudah dipahami, dengan tombol *Sebelumnya/Selanjutnya* yang tepat menonaktifkan batas awal/akhir.
5. **Gallery & Article Reader:** Filter 5 kategori galeri berfungsi akurat (8 foto awal + ekspansi ke 24 foto + Lightbox Prev/Next), serta artikel dapat dibaca penuh lewat modal tanpa berpindah halaman.
6. **Zero Horizontal Overflow:** Tidak terjadi horizontal scroll baik di desktop (`1440×900`) maupun mobile (`390×844`).

### B. Weaknesses & Temuan Masalah Spesifik (Observasi Langsung)

#### 1. Mobile Usability Audit (`390×844`)
- **[P0/P1] Tabrakan Layout pada `#pembina` (Elias Author Hero) di Mobile:**
  - *Bukti:* Pada viewport `390×844`, potret `team-rizzaldy-cutout.png` menimpa bagian tengah teks raksasa `"RIZZALDY WIWAHA"` (`"ZZAL"` dan `"W"` tertutup).
  - *Bukti:* Di dalam kartu *"Pesan Pembina"*, stempel bulat `"SIAP BERANGKAT"` menimpa ujung kanan baris pertama teks mesin tik (`"Timur"`) dan terpotong sedikit di tepi kartu.
  - *Bukti:* Saat buku 3D diklik terbuka di mobile, lingkaran gelap `"BUKA"` berada tepat di tengah halaman buku yang terbuka sehingga menutupi sebagian teks kedua halaman.
- **[P1] Touch Target di Bawah Standar 44×44px pada Mobile:**
  - *Bukti Terukur:* Tombol hamburger *Toggle Menu* (`36×36px`), tombol tab `#program` (`36px` tinggi), tombol Prev/Next `#alur-seleksi` (`36–37.6px` tinggi), pill filter `#galeri` (`32px` tinggi), tombol `"Baca Selengkapnya"` pada artikel (`16px` tinggi), dan link footer (`15.2–16px` tinggi) semuanya di bawah rekomendasi minimum aksesibilitas sentuh `44px`.

#### 2. Desktop Usability Audit (`1440×900`)
- **[P1] Overlap Floating WhatsApp Widget dengan Teks Footer:**
  - *Bukti:* Saat halaman di-scroll hingga paling bawah pada `1440×900`, tombol tetap *"Butuh Bantuan? Chat Admin"* di pojok kanan bawah menutupi sebagian teks alamat di kolom kanan bawah footer (`"Jalan Adipati Agung, Kelurahan Baleendah..."`).

#### 3. Accessibility & Semantics Audit
- **[P1] Heading `<h2>` Kosong di `#pembina`:**
  - *Bukti:* `<h2>` pada komponen Elias menggunakan `aria-hidden="true"` pada span per hurufnya dan `<span className="sr-only">` tidak terbaca sebagai nama aksesibel yang konsisten pada inspection tree, menghasilkan `heading [level=2]` kosong.
- **[P1] Modal Tanpa `role="dialog"` & Dukungan Tombol `Escape`:**
  - *Bukti:* `RegistrationModal` sudah memiliki `role="dialog"` dan `aria-modal="true"`, namun **Gallery Lightbox** dan **Article Reader Modal** belum memiliki `role="dialog"` (`[role="dialog"]` count = `0` saat terbuka), dan **ketiga modal tidak tertutup saat menekan tombol `Escape`**.
- **[P2] FAQ Accordion Tanpa `aria-expanded`:**
  - *Bukti:* Kelima tombol pertanyaan pada `#faq` mengembalikan `aria-expanded: null`, sehingga pembaca layar (*screen reader*) tidak mengetahui apakah panel jawaban sedang terbuka atau tertutup.

#### 4. Navigation & Information Architecture Audit
- **Kekuatan:** Menu drawer mobile (`Navbar.tsx`) terbuka dengan baik, menampilkan 7 link section + CTA + WA Admin, dan otomatis menutup saat salah satu link diklik. Focus ring keyboard (`Tab`) terlihat jelas berwarna emas.
- **Kelemahan:** Karena seluruh konten masih berada dalam 1 halaman (`/`), pengguna yang ingin membagikan link spesifik (misalnya link khusus halaman *Program Yordania* atau link *Artikel Tahdid Mustawa*) belum memiliki URL tersendiri (*deep-linkable routes*).

---

## 3. Content Audit (Ringkasan Keputusan per Bagian)
| Area / Konten | Kategori | Alasan & Rekomendasi |
| :--- | :--- | :--- |
| **Hero Copy & 4 Metrik Utama** | **KEEP** | Jelas, berbasis data asli artikel (99% kelulusan), dan langsung menjawab "apa itu El-Kaafie". |
| **Rincian 4 Program & Biaya** | **IMPROVE** | Struktur tab sudah sangat baik, namun **wajib validasi stakeholder** terkait durasi kelas bahasa (3 vs 4 bulan) & teks terbilang Yordania. |
| **7 Tahapan Seleksi Al-Azhar** | **KEEP** | Stepper interaktif jauh lebih mudah dicerna dibanding daftar statis. |
| **Profil Dr. Rizzaldy & Tim** | **RESTRUCTURE (Mobile)** | Desain Elias sangat kuat di desktop, namun layout mobile-nya harus disesuaikan agar foto, stempel, dan buku 3D tidak menimpa teks. |
| **Galeri 5 Kategori (24 Foto)** | **KEEP** | Aset asli lengkap dan relevan; perlu perbaikan aksesibilitas Lightbox (`role="dialog"` & `Escape`). |
| **Artikel (4 Tulisan)** | **IMPROVE** | Perlu URL khusus (`/artikel/[slug]`) agar optimal untuk SEO Google, bukan hanya modal. |
| **Testimoni (Baru 1)** | **ADD** | 1 testimoni (*Zafina Putri Mulyana*) sudah baik; **membutuhkan tambahan dari stakeholder** (minimal 3–5 alumni Al-Azhar & Yordania). |
| **FAQ (5 Pertanyaan)** | **KEEP + IMPROVE** | Sudah menjawab pertanyaan inti; tambahkan atribut `aria-expanded` dan konfirmasi isi jawaban dengan admin. |
| **Legalitas & Sosmed di Footer** | **ADD** | **Stakeholder confirmation required** (SK lembaga, link IG/YT/TikTok resmi). |
