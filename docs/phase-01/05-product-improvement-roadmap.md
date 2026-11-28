# DOCUMENT 05 — PRODUCT IMPROVEMENT ROADMAP
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  
**Pendekatan Prioritas:** Impact × Effort (`P0` Critical → `P3` Nice to Have)

---

## P0 — Critical (Wajib Diselesaikan Sebelum Presentasi / Go-Live)

### P0-1: Perbaikan Layout Mobile Section `#pembina` (Elias Author Hero)
- **Problem:** Pada viewport mobile (`390×844`), foto potret menimpa nama `"RIZZALDY WIWAHA"`, stempel `"SIAP BERANGKAT"` menimpa teks surat, dan lingkaran `"BUKA"` menutupi teks buku 3D saat dibuka.
- **Proposed Solution:** Menyusun ulang CSS breakpoint `< 640px` pada `elias-author-hero.tsx` agar potret dan nama tidak saling bertumpuk, memberi ruang aman untuk stempel surat, serta menonaktifkan overlay lingkaran `"BUKA"` pada perangkat layar sentuh.
- **User Benefit:** Pengguna smartphone dapat membaca profil Direktur, pesan pembina, dan isi modul buku dengan jelas tanpa terhalang.
- **Institutional Benefit:** Menjaga kesan profesional dan wibawa pimpinan lembaga saat diakses wali santri lewat HP.
- **Estimated Effort:** Kecil (2–3 jam).
- **Dependencies:** Tidak ada.
- **Success Criteria:** Zero text/image overlap pada viewport `390×844` dan `375×812`.

### P0-2: Validasi & Sinkronisasi Data Resmi dengan Stakeholder
- **Problem:** Website lama memuat data bertentangan (durasi kelas 3 vs 4 bulan, 46 vs 64 pertemuan, nomor WA `0812-2759-3377` vs `0821-3065-5914`, teks terbilang Yordania Rp 24,7jt vs Rp 26,7jt, deadline Juli–Agustus 2026).
- **Proposed Solution:** Mengonfirmasi seluruh angka, jadwal batch aktif, dan kontak resmi saat meeting tanggal 1, lalu memperbarui `elkaafieData.ts`.
- **User Benefit:** Mendapat informasi biaya, durasi, dan kontak yang 100% akurat dan konsisten.
- **Institutional Benefit:** Menghindari komplain atau kesalahpahaman administrasi dari calon pendaftar.
- **Estimated Effort:** Kecil (1 jam setelah data diterima).
- **Dependencies:** Konfirmasi langsung dari pemilik El-Kaafie Center.
- **Success Criteria:** Seluruh angka, jadwal, dan nomor WA seragam di seluruh halaman dan modal.

---

## P1 — High Impact (Dampak Besar pada Usability, Trust & Accessibility)

### P1-1: Pemenuhan Standar Touch Target Mobile (≥ 44px)
- **Problem:** Tombol menu mobile, tab program, tombol prev/next timeline, filter galeri, dan tombol baca artikel di mobile masih berukuran `16–37.6px`.
- **Proposed Solution:** Meningkatkan `min-h-[44px]` dan area klik pada seluruh elemen interaktif di breakpoint mobile.
- **User Benefit:** Navigasi satu tangan di smartphone jauh lebih nyaman dan bebas salah pencet.
- **Institutional Benefit:** Menurunkan *bounce rate* pengguna mobile.
- **Estimated Effort:** Kecil (1–2 jam).
- **Dependencies:** Tidak ada.
- **Success Criteria:** Seluruh tombol/tautan interaktif utama memiliki tinggi sentuh minimal `44px`.

### P1-2: Perbaikan Aksesibilitas Modal, FAQ & Heading `#pembina`
- **Problem:** Lightbox galeri & Article Reader belum memiliki `role="dialog"`, tombol `Escape` belum menutup modal, FAQ belum memiliki `aria-expanded`, dan `<h2>` Elias terbaca kosong di *accessibility tree*.
- **Proposed Solution:** Menambahkan `role="dialog"`, `aria-modal="true"`, `keydown` `Escape` listener pada semua modal, `aria-expanded` pada tombol FAQ, dan teks aksesibel pada `<h2>` Elias.
- **User Benefit:** Dapat dioperasikan penuh via keyboard (`Tab` + `Escape`) dan ramah pembaca layar.
- **Institutional Benefit:** Memenuhi praktik web modern dan meningkatkan skor aksesibilitas.
- **Estimated Effort:** Kecil (2 jam).
- **Dependencies:** Tidak ada.
- **Success Criteria:** `[role="dialog"]` terdeteksi di semua modal, `Escape` menutup modal, dan `aria-expanded` sinkron pada FAQ.

### P1-3: Penyelesaian Overlap Floating WhatsApp Widget dengan Footer
- **Problem:** Pada desktop (`1440×900`), tombol WA melayang menutupi alamat kantor Baleendah di pojok kanan bawah footer saat scroll penuh.
- **Proposed Solution:** Menambahkan padding aman atau mengatur posisi/visibilitas tombol melayang agar tidak menutupi teks alamat footer.
- **User Benefit:** Alamat kantor dan kontak di footer terbaca utuh.
- **Institutional Benefit:** Transparansi lokasi fisik tetap terjaga.
- **Estimated Effort:** Sangat kecil (30 menit).
- **Dependencies:** Tidak ada.
- **Success Criteria:** Seluruh teks footer terbaca tanpa tertutup tombol melayang di `1440×900`.

### P1-4: Penambahan Testimoni Multi-Jalur & Legalitas Lembaga
- **Problem:** Baru tersedia 1 testimoni (Yordania); belum ada testimoni mahasiswa Al-Azhar Mesir, Ma'had, maupun tautan media sosial/legalitas resmi di footer.
- **Proposed Solution:** Mengubah blok testimoni menjadi *interactive carousel/grid* berisi 3–5 testimoni asli lintas program dan menambahkan ikon sosmed + info legalitas di footer.
- **User Benefit:** Calon santri dari berbagai jalur mendapat gambaran nyata pengalaman seniornya.
- **Institutional Benefit:** Meningkatkan *social proof* dan kepercayaan wali santri secara signifikan.
- **Estimated Effort:** Sedang (2–3 jam).
- **Dependencies:** Aset testimoni & link sosmed/legalitas resmi dari stakeholder.
- **Success Criteria:** Minimal 3 testimoni valid tampil interaktif dan link sosmed aktif di footer.

---

## P2 — Improvement (Pengayaan Informasi, SEO & Navigasi Lanjutan)

### P2-1: Kartu Perbandingan Cepat Jalur Studi (Mesir vs Yordania vs Ma'had)
- **Problem:** Pengunjung awam harus berpindah-pindah tab untuk membandingkan perbedaan utama antarprogram.
- **Proposed Solution:** Menambahkan matriks perbandingan ringkas (Syarat Tes, Biaya Awal, Durasi, Status Beasiswa) di atas atau bawah tab program.
- **Estimated Effort:** Sedang (3–4 jam).
- **Dependencies:** Data final program dari stakeholder.
- **Success Criteria:** Pengunjung dapat membandingkan 4 program dalam satu pandangan.

### P2-2: Dedicated Subpages untuk SEO & Deep-Linking (`/program/[slug]`, `/artikel/[slug]`)
- **Problem:** Semua konten berada di 1 halaman (`/`), sehingga artikel/program belum punya URL terpisah untuk dibagikan atau diranking Google.
- **Proposed Solution:** Membuat halaman dinamis Next.js untuk setiap artikel dan program lengkap dengan `generateMetadata` (OpenGraph & SEO).
- **Estimated Effort:** Sedang (4–6 jam).
- **Dependencies:** Konten final artikel & program.
- **Success Criteria:** Setiap artikel dan program memiliki URL unik yang valid dan terindeks rapi.

### P2-3: Peta Lokasi Kantor Interaktif (Google Maps)
- **Problem:** Alamat di Baleendah Bandung baru berupa teks statis.
- **Proposed Solution:** Menyematkan peta interaktif / tautan Google Maps resmi pada bagian Kontak/Footer.
- **Estimated Effort:** Kecil (1 jam).
- **Dependencies:** Koordinat/link Google Maps resmi dari stakeholder.

---

## P3 — Nice to Have (Fase Lanjutan Pasca-Peluncuran)

### P3-1: Integrasi Headless CMS / WordPress REST API untuk Artikel & Galeri
- **Problem:** Jika tim admin El-Kaafie rutin menulis artikel setiap minggu, update manual lewat kode kurang efisien.
- **Proposed Solution:** Menghubungkan halaman `/artikel` ke WordPress REST API (atau CMS ringan seperti Sanity) agar tim admin bisa posting mandiri sementara frontend tetap memakai Next.js yang cepat.
- **Estimated Effort:** Tinggi (1–2 hari).
- **Dependencies:** Konfirmasi kebutuhan alur kerja admin dari stakeholder.
