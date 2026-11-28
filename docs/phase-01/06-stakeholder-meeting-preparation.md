# DOCUMENT 06 — STAKEHOLDER MEETING PREPARATION
**Agenda:** Pertemuan Pembahasan Proyek Website El-Kaafie Center (Tanggal 1)  

---

## A. Key Findings (Temuan Utama untuk Disampaikan ke Pemilik El-Kaafie)
1. **Kondisi Website Lama (`elkaafieedu.com`):**
   - Menggunakan WordPress dengan **8+ plugin builder & addon** tumpang tindih, yang menyebabkan teks terpotong/overlap saat di-scroll, `0` tag `<h1>` (buruk untuk Google/SEO), dan informasi utama masih terjebak dalam gambar poster.
   - Terdapat beberapa tombol mati (`Contact Us` balik ke beranda, `Call Now` `#wa` tidak jalan, nomor footer tidak bisa diklik) dan inkonsistensi informasi antarbagian.
2. **Progres Prototipe Website Baru (Siap Didemonstrasikan):**
   - Sudah dibangun fondasi baru berbasis **Next.js + Tailwind CSS + Motion** yang jauh lebih cepat, bebas plugin bloat, dan memakai **240 foto dokumentasi asli** dari El-Kaafie Center.
   - Sudah memiliki fitur interaktif nyata: **Tab 4 Program dengan rincian biaya transparan**, **Stepper 7 Tahapan Seleksi Al-Azhar**, **Spotlight Pembina Interaktif (buku 3D & pesan pembina)**, **Galeri 5 Kategori + Lightbox**, **Article Reader**, **FAQ Accordion**, dan **Modal Pendaftaran Terintegrasi WhatsApp**.
3. **Temuan Audit Internal pada Prototipe (Transparansi Teknis):**
   - Di desktop sudah sangat rapi dan fungsional, namun pada tampilan HP (`mobile`) masih ada bagian profil pembina yang perlu dirapikan posisinya serta peningkatan standar tombol sentuh & aksesibilitas sebelum live.

---

## B. Critical Questions for Stakeholder (Daftar Pertanyaan saat Meeting)

### 1. Validasi Data & Konten (Wajib Jelas Sebelum Live)
1. **Nomor WhatsApp Resmi:** Mana nomor utama yang dipakai untuk pendaftaran—`0812-2759-3377`, `0895-3132-5206`, atau `0821-3065-5914` (yang tertera di poster lama)?
2. **Durasi & Biaya Kelas Persiapan Bahasa:** Apakah yang berlaku saat ini **3 bulan (46 pertemuan)** atau **4 bulan (64 pertemuan)**? Apakah biayanya tetap **Rp 400.000/bulan**?
3. **Biaya Keberangkatan Yordania:** Di web lama tertulis angka **Rp 26.700.000**, tetapi teks terbilangnya tertulis *"Dua puluh empat juta tujuh ratus ribu rupiah"*. Mana angka yang benar?
4. **Jadwal Batch Terdekat:** Kapan pembukaan & batas pendaftaran batch terbaru (mengingat poster lama mencantumkan Juli–Agustus 2026)?
5. **Visi, Misi & Sejarah Lembaga:** Apakah ada naskah resmi Visi, Misi, dan tahun berdiri El-Kaafie Center yang ingin ditampilkan di bagian Profil?

### 2. Kebutuhan Bisnis & Operasional
6. **Alur Pendaftaran Pilihan:** Saat calon santri klik *Daftar Sekarang*, apakah tim admin lebih nyaman menerima data lewat **WhatsApp terformat** atau langsung masuk ke **Google Form** (`forms.gle/XpnURjMouEu25k4w6`), atau keduanya seperti di prototipe saat ini?
7. **Frekuensi Update Konten:** Seberapa sering tim El-Kaafie akan mengunggah artikel berita atau foto kegiatan baru? Apakah tim admin butuh dashboard CMS sendiri, atau cukup update berkala lewat developer?
8. **Target Kemitraan:** Apakah ada program khusus kerja sama B2B dengan sekolah/pesantren (seperti di `afwajacenter.com`) yang ingin ditonjolkan?

### 3. Aset Tambahan & Kredibilitas
9. **Testimoni Tambahan:** Apakah ada 3–5 testimoni alumni/mahasiswa aktif di **Al-Azhar Kairo** dan **Ma'had SMA** (foto + kutipan singkat) agar tidak hanya 1 testimoni dari Yordania?
10. **Legalitas & Media Sosial:** Apakah yayasan/lembaga memiliki nomor SK Kemenkumham/izin resmi dan link akun Instagram, YouTube, atau TikTok resmi untuk dipasang di footer?

---

## C. Validation Checklist (Asumsi yang Perlu Dikonfirmasi)
- [ ] Konfirmasi bahwa fokus utama website adalah menarik pendaftar **Kelas Persiapan Bahasa**, **Keberangkatan Al-Azhar**, **Yordania**, dan **Ma'had SMA**.
- [ ] Konfirmasi bahwa warna identitas utama (**Hijau Teal `#0F4C45` + Emas `#F59E0B`** sesuai logo) sudah sesuai selera stakeholder.
- [ ] Konfirmasi bahwa saat pindah ke domain utama `elkaafieedu.com`, konfigurasi **email kantor (MX Record)** jika ada harus tetap dipertahankan.

---

## D. Suggested Discussion Flow (Susunan Agenda Meeting)
1. **Menit 0–10:** Tunjukkan temuan singkat masalah di website lama (kenapa kurang informatif & bermasalah di HP/SEO).
2. **Menit 10–25:** Demo langsung prototipe baru (`http://localhost:3000` atau link staging) — tunjukkan Tab Program, Stepper 7 Tahap, Spotlight Pembina, Galeri, dan Modal Daftar.
3. **Menit 25–40:** Sesi konfirmasi data bentrok (nomor WA, durasi, biaya Yordania, jadwal batch) dan kebutuhan admin/CMS.
4. **Menit 40–50:** Kesepakatan *timeline* penyelesaian perbaikan P0–P1, pengumpulan aset testimoni tambahan, dan rencana *go-live* ke domain `elkaafieedu.com`.

---

## E. Proposed Direction (Arah Pengembangan yang Direkomendasikan)
Berdasarkan temuan teknis dan kebutuhan institusi, arah yang paling optimal untuk disepakati bersama stakeholder adalah:
1. **Melanjutkan arsitektur Next.js (Custom Rebuild)** yang sudah dibangun pada prototipe lokal karena jauh lebih cepat, aman, dan interaktif dibanding memperbaiki WordPress lama.
2. **Prioritas Tahap Berikutnya (Phase 02):** Menyelesaikan perbaikan *critical* tampilan mobile (`#pembina` dan touch target 44px) + aksesibilitas modal/FAQ + sinkronisasi data resmi hasil meeting, sebelum melakukan *deployment* ke link staging online dan migrasi DNS domain `elkaafieedu.com`.
3. **Opsi Lanjutan (Jika Admin Rutin Menulis Artikel):** Menambahkan CMS ringan atau subhalaman `/artikel/[slug]` dan `/program/[slug]` untuk memperkuat SEO Google secara bertahap.
