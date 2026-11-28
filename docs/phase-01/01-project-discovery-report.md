# DOCUMENT 01 — PROJECT DISCOVERY REPORT
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  
**Fase:** Phase 01 — Product Discovery, Requirement Analysis & UX Audit  
**Tanggal:** 25 November 2026  

---

## 1. Project Overview
Proyek ini bertujuan melakukan evaluasi menyeluruh dan perancangan ulang (*rebuild*) website resmi **El-Kaafie Center** (`https://elkaafieedu.com/`). Website lama dibangun menggunakan WordPress dengan beberapa *page builder* yang tumpang tindih dan dinilai oleh stakeholder kurang proper, kurang informatif, serta minim interaktivitas.

Saat ini, proyek telah memiliki **prototipe pengembangan awal** berbasis **Next.js 16.4.6 (App Router, TypeScript, Tailwind CSS v4, Motion / Framer Motion, Lucide React)** di direktori `elkaafieedu-web` yang telah menarik aset dan konten asli dari website utama. Fase 01 ini berfokus pada audit objektif terhadap kondisi aktual (baik website live `elkaafieedu.com` maupun prototipe lokal) sebelum memasuki fase penyempurnaan dan persiapan presentasi pertemuan tanggal 1.

---

## 2. Current Project Status
| Aspek | Kondisi Aktual (Terverifikasi) |
| :--- | :--- |
| **Website Live (`https://elkaafieedu.com/`)** | Aktif berjalan di WordPress `6.7.12` (Blocksy + Elementor + 7+ plugin addon/form). Memiliki 6 halaman (`Home`, `Program`, `Artikel`, `Galeri Kegiatan` di slug `/galley/`, `About Us`, `Contact`) dan 4 artikel blog. |
| **Prototipe Lokal (`elkaafieedu-web`)** | Berjalan di `http://localhost:3000` (Next.js `16.4.6`, React `19.3.0`, TypeScript `5`, Tailwind CSS `4.3.3`, `motion`, `framer-motion`, `lucide-react`). |
| **Struktur Kode Lokal** | Arsitektur *single-page* (`src/app/page.tsx`) dengan 10 komponen modular di `src/components/`, komponen editorial `src/components/ui/elias-author-hero.tsx`, dan pusat data statis `src/data/elkaafieData.ts`. |
| **Aset Lokal** | 240 foto dokumentasi asli (2025–2026) tersimpan di `public/images/gallery/`, logo transparan `logo-elkaafie.png`, dan potret tim pengelola. |

---

## 3. Institutional Understanding (Berdasarkan Sumber Resmi `elkaafieedu.com`)

### A. Institutional Identity (Fakta Terverifikasi)
- **Nama Lembaga:** El-Kaafie Center (*El Kaafie Center*).
- **Positioning Resmi:** *Konsultan Pendidikan Timur Tengah* / Lembaga Pembinaan dan Pendampingan Studi Timur Tengah.
- **Fokus Layanan:** Memberikan konseling, bimbingan belajar bahasa Arab (persiapan pra-keberangkatan), pengurusan pendaftaran & pemberkasan, pengurusan visa, keberangkatan, penyediaan tempat tinggal sementara, hingga pendampingan proaktif di negara tujuan (**Mesir** — Universitas Al-Azhar & Ma'had SMA Al-Azhar; serta **Yordania**).
- **Pimpinan & Pengelola (dari halaman `/about-us/`):**
  - **Direktur & Pembina:** Dr. H. Rizzaldy Satria Wiwaha, Lc., M.Hum. (Alumni S3 Universitas di Cairo, Mesir).
  - **Manager Pengajaran:** Aldi Ramdani, M.Pd.
  - **Manager Pengembangan:** Rima Amalia Syafitri, A.Md., APS.
- **Lokasi Kantor (dari `/contact/`):** Jalan Adipati Agung, Kelurahan Baleendah, Kabupaten Bandung, Jawa Barat.
- **Kontak Tercatat:** `0812-2759-3377`, `0895-3132-5206`, `elkaafieedu@gmail.com`, `rizzaldy.satria.wiwaha@uinsgd.ac.id` *(catatan: pada poster homepage live juga tercantum nomor berbeda `0821-3065-5914`)*.

### B. Program & Layanan Terverifikasi (dari `/program/` dan `/`)
1. **Kelas Persiapan Bahasa Arab:** Online via Zoom & Google Meet, kurikulum standar *Markaz Tathwir* Mesir, biaya `Rp 400.000/bulan` (terdapat inkonsistensi durasi di web live: poster menyebut 3 bulan / 46 pertemuan, teks homepage menyebut 4 bulan / 64 pertemuan).
2. **Program Keberangkatan Al-Azhar:** Paket layanan pasca-kelulusan tes (`Rp 17.000.000`), mencakup terjemah berkas, pemberkasan OIAA, visa Kedubes Mesir, tiket Jakarta–Kairo, handling bandara, sewa tempat tinggal bulan pertama, iuran pangkal PPMI, seragam, dan asistensi di Mesir.
3. **Program Kuliah di Yordania:** Jalur langsung tanpa tes, pembukaan 2x setahun, biaya keberangkatan `Rp 26.700.000` *(catatan: teks terbilang di halaman live tertulis keliru "Dua puluh empat juta tujuh ratus ribu rupiah")*.
4. **Program Ma'had (SMA) Al-Azhar Kairo:** Sekolah formal setingkat SMP–SMA di bawah Al-Azhar Mesir, gratis biaya pendidikan (*Full Beasiswa*), jalur masuk S1 Al-Azhar tanpa tes.

### C. Visi, Misi & Sejarah
- **Status:** Tidak ditemukan halaman atau pernyataan eksplisit "Sejarah Berdiri", "Visi", dan "Misi" terstruktur di `elkaafieedu.com` selain narasi umum di `/about-us/`. **Stakeholder confirmation required.**

---

## 4. Business Goals

### A. Tujuan Terverifikasi dari Sumber Website
1. **Akuisisi & Konversi Calon Peserta Didik:** Mengarahkan pengunjung untuk mendaftar program melalui tombol `Daftar Sekarang` (Google Form `forms.gle/XpnURjMouEu25k4w6`) dan konsultasi WhatsApp.
2. **Edukasi & Penyampaian Informasi Program:** Menjelaskan rincian 4 program utama, alur seleksi Universitas Al-Azhar, serta syarat dokumen keberangkatan.
3. **Membangun Kredibilitas & Kepercayaan Publik:** Menampilkan profil pembina bergelar Doktor alumni Kairo, tingkat kelulusan Hadatsah Muadalah (99% pada artikel 29 Okt 2025), dokumentasi kegiatan, dan testimoni.

### B. Tujuan Hipotetis (Memerlukan Konfirmasi Stakeholder)
- **[Hipotesis]** Memperluas kemitraan B2B dengan pondok pesantren atau sekolah Islam di Indonesia.
- **[Hipotesis]** Menjadikan website sebagai pusat informasi & pengumuman resmi batch pendaftaran berkala (tanpa bergantung pada poster WhatsApp).
- **[Hipotesis]** Mengurangi beban pertanyaan berulang (*repetitive inquiries*) kepada admin WhatsApp dengan menyediakan FAQ dan rincian biaya yang transparan.

---

## 5. Stakeholder Needs
- **Terverifikasi:** Menginginkan website yang lebih proper, interaktif, informatif, modern, dan menggunakan domain yang sama (`elkaafieedu.com`).
- **[Memerlukan Validasi] Kemudahan Update Konten:** Apakah tim El-Kaafie memerlukan CMS/dashboard untuk rutin menulis artikel & mengunggah foto galeri, atau cukup pembaruan berkala oleh developer?
- **[Memerlukan Validasi] Alur Pendaftaran Utama:** Apakah pendaftar lebih diharapkan masuk ke Google Form yang sudah ada, WhatsApp Admin terformat, atau form database internal?
- **[Memerlukan Validasi] Legalitas & Akreditasi:** Apakah yayasan/lembaga memiliki nomor SK Kemenkumham atau izin operasional resmi yang boleh ditampilkan di footer untuk meningkatkan kepercayaan wali santri?

---

## 6. Target Audience & User Needs (Provisional / Berbasis Konten Website)
1. **Calon Mahasiswa / Santri (Lulusan SMA/MA/Pesantren):** Membutuhkan kejelasan jalur masuk (Al-Azhar vs Yordania vs Ma'had), jadwal kelas online, syarat dokumen, dan gambaran kehidupan studi di Timur Tengah.
2. **Orang Tua / Wali Santri:** Membutuhkan rasa aman (*trust*), kejelasan siapa pembina lembaganya, transparansi total biaya (Rp 400rb, Rp 17jt, Rp 26,7jt), alamat kantor yang jelas, dan akses konsultasi langsung.
3. **Pelajar SMP/MTs (Calon Santri Ma'had):** Membutuhkan informasi program beasiswa SMA Al-Azhar dan sistem asrama.
4. **Pengelola / Admin El-Kaafie Center:** Membutuhkan website yang bebas error, konsisten datanya, dan mengarahkan calon pendaftar yang sudah teredukasi ke saluran komunikasi resmi.

---

## 7. Assumptions, Unknowns & Questions Requiring Stakeholder Confirmation
| Kategori | Poin yang Harus Dikonfirmasi |
| :--- | :--- |
| **Inkonsistensi Data** | Nomor WA resmi (`0812-2759-3377` vs `0821-3065-5914`), durasi Kelas Bahasa (`3 bulan / 46 pertemuan` vs `4 bulan / 64 pertemuan`), dan nominal Yordania (`Rp 26.700.000` vs teks `"Dua puluh empat juta tujuh ratus ribu"`). |
| **Jadwal Batch Aktif** | Poster lama mencantumkan deadline Juli–Agustus 2026; perlu konfirmasi jadwal pendaftaran batch terbaru saat ini. |
| **Testimoni & Alumni** | Di web live baru ada 1 testimoni (`Zafina Putri Mulyana`). Perlu konfirmasi apakah ada 3–5 testimoni alumni Al-Azhar/Yordania tambahan yang valid. |
| **Legalitas & Sosmed** | Tautan resmi Instagram, YouTube, TikTok, dan nomor legalitas yayasan/lembaga (jika ingin ditampilkan). |
| **Kebutuhan CMS** | Apakah tim admin butuh dashboard admin untuk posting artikel/galeri secara mandiri? |
