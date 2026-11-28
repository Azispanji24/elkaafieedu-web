# 05 — PAGE BLUEPRINTS
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  
**Catatan:** Blueprint ini mencakup halaman Beranda (`/`) yang sudah ada di prototipe serta halaman dedikasi yang direkomendasikan pada fase lanjutan agar selaras dengan Sitemap pada `03-information-architecture-and-sitemap.md`.

---

## 1. Daftar Halaman yang Direncanakan

| Route | Nama Halaman | Status Saat Ini | Prioritas |
| :--- | :--- | :--- | :--- |
| `/` | Beranda (*Homepage*) | **Sudah Ada (Prototipe)** | **P0** |
| `/program` | Direktori & Perbandingan Program | Terintegrasi di `/#program` | **P2** |
| `/program/[slug]` | Detail Program Spesifik (4 Halaman) | Terintegrasi di Tab `/#program` | **P2** |
| `/tentang-kami` | Profil Lembaga, Visi Misi & Tim | Terintegrasi di `/#pembina` | **P2** |
| `/galeri` | Arsip Dokumentasi Lengkap | Terintegrasi di `/#galeri` | **P2** |
| `/artikel` & `/artikel/[slug]` | Pusat Panduan & Baca Artikel Penuh | Terintegrasi di `/#artikel` (Modal) | **P2** |
| `/kontak` | Alamat, Peta Lokasi & Konsultasi | Terintegrasi di Footer & Modal | **P2** |

---

## 2. Blueprint Detail per Halaman

### Halaman 1: `/` (Beranda)
- **Purpose:** Titik masuk utama untuk memahami lembaga, mengeksplorasi program, membangun kepercayaan, dan mendorong pendaftaran.
- **Target User:** Semua segmen (Primary: Calon Santri & Orang Tua/Wali).
- **Main Task:** Memahami layanan El-Kaafie, membandingkan 4 program, dan menekan `Daftar Sekarang` atau `Konsultasi WA`.
- **Content Blocks:** Hero + 4 Metrik, Marquee Keunggulan, 4 Tab Program, 7-Step Alur Seleksi, Pembina Spotlight, Galeri (8–24 foto), Artikel (4 kartu), Testimoni & FAQ, Pre-Footer CTA & Footer.
- **Interaction:** Program tabs, Timeline stepper, Team 3D book & letter, Gallery filter + Lightbox, Article Reader modal, FAQ accordion, RegistrationModal.
- **Primary CTA:** `Daftar Sekarang` (membuka modal pendaftaran).
- **Secondary CTA:** `Jelajahi Program` (`#program`) & `Konsultasi WA`.
- **Dependencies:** Konfirmasi data `CONFLICT` pada `08-content-requirements-and-validation.md`.

### Halaman 2: `/program` & `/program/[slug]` *(Fase Lanjutan P2)*
- **Purpose:** Menyediakan URL khusus yang dapat dibagikan langsung lewat WhatsApp serta diindeks Google untuk masing-masing dari 4 program (`kelas-persiapan-bahasa`, `keberangkatan-al-azhar`, `kuliah-yordania`, `mahad-sma-al-azhar`).
- **Target User:** Calon santri yang serius membandingkan satu jalur dan orang tua yang meminta link detail program tertentu.
- **Main Task:** Membaca syarat dokumen lengkap, jadwal, rincian biaya, dan langsung mendaftar program tersebut.
- **Content Blocks:** Breadcrumb (`Beranda / Program / [Nama]`), Ringkasan & Harga Program, Tabel Perbandingan Jalur (di `/program`), Daftar Syarat Dokumen & Fasilitas, Alur Seleksi terkait, FAQ spesifik program, CTA Daftar.
- **Interaction:** Pre-filled `RegistrationModal` sesuai `[slug]` yang dibuka, tombol salin/bagikan tautan.
- **Primary CTA:** `Daftar [Nama Program]`.
- **Secondary CTA:** `Konsultasi Program Ini via WA`.
- **Dependencies:** Konfirmasi final durasi kelas bahasa, nominal Yordania, dan jadwal batch aktif.

### Halaman 3: `/tentang-kami` *(Fase Lanjutan P2)*
- **Purpose:** Memperkenalkan identitas, legalitas, visi misi, dan tim pengelola secara lebih mendalam bagi orang tua dan calon mitra pesantren.
- **Target User:** Orang tua/wali & calon mitra B2B.
- **Main Task:** Memverifikasi latar belakang lembaga dan pengelola.
- **Content Blocks:** Profil singkat El-Kaafie Center, Visi & Misi *(Pending Stakeholder)*, Sejarah singkat *(Pending)*, Struktur Tim (*Dr. Rizzaldy*, *Aldi Ramdani*, *Rima Amalia*), Legalitas *(Pending)*.
- **Primary CTA:** `Hubungi Kami via WA`.
- **Dependencies:** Naskah Visi, Misi, Sejarah, dan Legalitas dari stakeholder.

### Halaman 4: `/galeri` *(Fase Lanjutan P2)*
- **Purpose:** Menampung arsip penuh 240+ foto dokumentasi El-Kaafie (2025–2026) tanpa membebani waktu muat awal Beranda.
- **Target User:** Orang tua/wali yang ingin melihat bukti nyata keberangkatan & suasana kelas.
- **Main Task:** Memfilter foto berdasarkan 5 kategori dan memperbesar foto via Lightbox.
- **Content Blocks:** Filter 5 kategori (*Kelas Persiapan Bahasa*, *Tahdid Mustawa*, *Dauroh Lughowy*, *Hadatsah Muadalah*, *Keberangkatan Al-Azhar*), Grid Foto + Pagination/Load More, Lightbox.
- **Primary CTA:** `Daftar Sekarang`.
- **Dependencies:** Aset foto sudah tersedia lokal di `public/images/gallery/`.

### Halaman 5: `/artikel` & `/artikel/[slug]` *(Fase Lanjutan P2)*
- **Purpose:** Menjadi pusat edukasi studi Mesir/Timur Tengah yang ramah mesin pencari (SEO) dan mudah dibagikan.
- **Target User:** Pencari informasi & calon santri.
- **Main Task:** Menemukan dan membaca panduan lengkap (*Tahdid Mustawa*, *Hadatsah Muadalah*, *Universitas Al-Azhar*) lalu mengeksplorasi program terkait.
- **Content Blocks:** Daftar artikel + kategori, halaman baca artikel dengan metadata SEO (`generateMetadata`), kotak ajakan program terkait di akhir artikel.
- **Primary CTA:** `Pelajari Kelas Persiapan Bahasa`.
- **Dependencies:** Konten 4 artikel sudah tersedia; penambahan artikel baru menunggu tim konten/stakeholder.

### Halaman 6: `/kontak` *(Fase Lanjutan P2)*
- **Purpose:** Memudahkan kunjungan fisik ke kantor Baleendah maupun konsultasi daring.
- **Target User:** Orang tua/wali di Bandung/Jawa Barat & calon peserta.
- **Main Task:** Mendapatkan nomor WA aktif, email, jam layanan, dan titik lokasi Google Maps.
- **Content Blocks:** Kartu Kontak (WA 1, WA 2, Email, Alamat), Embed Google Maps Baleendah Bandung, Jam Layanan *(Pending Stakeholder)*, Form/Trigger Konsultasi WA.
- **Primary CTA:** `Chat WhatsApp Admin`.
- **Dependencies:** Konfirmasi nomor WA utama & link titik Google Maps resmi.
