# 08 — CONTENT REQUIREMENTS & VALIDATION
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  
**Sumber Validasi:** `docs/phase-02a/02-content-validation-tracker.md` & ekstraksi resmi `elkaafieedu.com`

---

## 1. Content Inventory & Verification Blueprint

| Content Block | Purpose | Audience | Source | Status | Required Action / Dependency |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Identitas Lembaga & Positioning** | Menjelaskan El-Kaafie Center sebagai Konsultan Pendidikan Timur Tengah. | Semua segmen | `elkaafieedu.com` (`/`, `/about-us/`) | **VERIFIED** | Pertahankan di Hero & Footer. |
| **Tingkat Kelulusan Hadatsah Muadalah (99%)** | Bukti hasil bimbingan angkatan sebelumnya. | Calon santri & Orang tua | Artikel `29 Okt 2025` di `elkaafieedu.com` | **VERIFIED** | Cantumkan konteks *"angkatan sebelumnya"*. |
| **Profil Direktur & Tim Pengelola** | Menunjukkan pembina resmi (*Dr. H. Rizzaldy Satria Wiwaha, Lc., M.Hum.*, *Aldi Ramdani, M.Pd.*, *Rima Amalia Syafitri, A.Md., APS.*). | Orang tua & Mitra | Halaman `/about-us/` | **VERIFIED** | Foto asli sudah tersedia lokal. |
| **Kelas Persiapan Bahasa — Durasi & Pertemuan** | Menginformasikan lama belajar & frekuensi kelas online. | Calon santri | Poster `/` (3 bln / 46x) vs Body `/` (4 bln / 64x) | **CONFLICT** | **Wajib konfirmasi stakeholder** sebelum peluncuran final. |
| **Biaya Kelas Bahasa (`Rp 400.000`) & Paket Al-Azhar (`Rp 17.000.000`)** | Transparansi biaya persiapan & keberangkatan Mesir. | Orang tua & Calon santri | Halaman `/program/` | **VERIFIED** *(perlu cek apakah ada update 2026/2027)* | Konfirmasi singkat apakah tarif masih berlaku untuk batch terbaru. |
| **Biaya Keberangkatan Yordania** | Transparansi biaya proses ke Yordania. | Orang tua & Calon santri | Halaman `/program/` (`Rp 26.700.000` vs terbilang `24,7jt`) | **CONFLICT** | **Wajib konfirmasi stakeholder** angka final yang berlaku. |
| **Ma'had (SMA) Al-Azhar Full Beasiswa** | Menjelaskan sekolah formal setingkat SMP–SMA di bawah Al-Azhar. | Pelajar SMP & Orang tua | Halaman `/program/` | **VERIFIED** | Konfirmasi jadwal pembukaan pendaftaran Ma'had terdekat. |
| **7 Tahapan Seleksi Al-Azhar** | Memetakan langkah dari pendaftaran s.d. daftar ulang fakultas. | Calon santri | Homepage `elkaafieedu.com` | **VERIFIED** | Dipertahankan dalam Timeline Interaktif. |
| **Nomor WhatsApp Admin** | Saluran konsultasi & pendaftaran utama. | Semua segmen | Header/Contact (`0812-2759-3377`) vs Poster (`0821-3065-5914`) | **CONFLICT** | **Wajib konfirmasi stakeholder** nomor utama & nomor cadangan. |
| **Alamat Kantor & Email** | Bukti lokasi fisik Baleendah Bandung & email resmi. | Orang tua & Mitra | Halaman `/contact/` | **VERIFIED** | Tambahkan link titik Google Maps resmi (`PENDING`). |
| **Jadwal Batch Pendaftaran Aktif** | Memberi urgensi & kejelasan kapan kelas dimulai. | Calon santri | Poster lama (Jul–Agu 2026) | **PENDING** | Minta jadwal batch terbaru dari admin. |
| **Visi, Misi & Sejarah Berdiri** | Memperkuat profil institusi pada halaman Tentang Kami. | Orang tua & Mitra | Tidak tersedia di web lama | **PENDING** | Minta naskah resmi jika ingin ditampilkan. |
| **Testimoni Alumni Lintas Jalur** | Bukti kepuasan alumni Al-Azhar Mesir & Ma'had (saat ini baru 1 dari Yordania). | Orang tua & Calon santri | Homepage (1 testimoni) | **PENDING** | Minta 3–5 testimoni resmi tambahan. |
| **Legalitas Yayasan (SK) & Link Sosmed** | Meningkatkan kepercayaan formal & akses media sosial. | Orang tua & Mitra | Tidak tersedia di web lama | **PENDING** | Minta nomor SK (jika ada) & URL IG/YT/TikTok resmi. |
| **Dokumentasi Foto (240+ Foto)** | Bukti kegiatan kelas, ujian, dan keberangkatan. | Semua segmen | `/galley/` & Media Library WP | **VERIFIED** | Sudah diunduh lokal di `public/images/gallery/`. |
| **4 Artikel Panduan** | Edukasi *Hadatsah Muadalah*, *Tahdid Mustawa*, *Al-Azhar*, *Mesir*. | Pencari info & SEO | WP Posts `elkaafieedu.com` | **VERIFIED** | Siap dipindahkan ke route `/artikel/[slug]` di P2. |

---

## 2. Daftar Permintaan Aset & Konfirmasi untuk Pertemuan Tanggal 1
1. Konfirmasi final **3 data `CONFLICT`** (durasi kelas bahasa, nomor WA utama, biaya Yordania).
2. Jadwal pembukaan & batas pendaftaran batch terdekat.
3. Tambahan 3–5 testimoni alumni Al-Azhar Kairo & Ma'had (nama, kampus/fakultas, kutipan, foto opsional).
4. Tautan resmi Instagram, YouTube, TikTok, Google Maps kantor Baleendah, serta nomor legalitas lembaga (jika tersedia).
5. Kepastian apakah tim admin membutuhkan CMS untuk menulis artikel baru secara mandiri.
