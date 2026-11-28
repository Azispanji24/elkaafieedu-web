# 10 — UX ACCEPTANCE CRITERIA
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  
**Tujuan:** Daftar kriteria terukur/teruji untuk memvalidasi hasil pengembangan pada Phase 03 sebelum peluncuran resmi.

---

## 1. Homepage & First-Time Comprehension
- [ ] Dalam 1 layar pertama (`1440×900` dan `390×844`), pengunjung dapat membaca `<h1>`, layanan utama (Mesir & Yordania), dan minimal 1 CTA utama (`Daftar Sekarang`) tanpa harus scroll.
- [ ] Seluruh informasi penting (biaya, durasi, syarat) berbentuk teks HTML yang dapat disalin dan dibaca mesin pencari (bukan poster gambar).
- [ ] Tinggi halaman dan urutan section mengikuti alur logis: Orientasi → Program → Alur Seleksi → Pembina → Galeri → Artikel → Testimoni & FAQ → Kontak/Footer.

## 2. Program Discovery & Decision Support
- [ ] Pengunjung dapat berpindah antar 4 program dengan respons instan dan melihat durasi, biaya, serta cakupan fasilitas masing-masing.
- [ ] Menekan tombol daftar di dalam salah satu program otomatis membuka modal pendaftaran dengan program tersebut sudah terpilih.
- [ ] *(Untuk P2)* Tersedia perbandingan ringkas berdampingan antara jalur Al-Azhar, Yordania, dan Ma'had.

## 3. Navigation & Wayfinding
- [ ] Navbar desktop tetap tampil utuh (tidak berubah menjadi hamburger) saat halaman di-scroll pada lebar `≥ 1024px`.
- [ ] Seluruh label menu menggunakan Bahasa Indonesia yang konsisten dan akrab bagi pengguna awam.
- [ ] Drawer mobile terbuka/tertutup mulus dan otomatis menutup ketika salah satu tautan diklik.
- [ ] 100% tautan internal dan eksternal memiliki tujuan aktif (0 `href="#"` mati, 0 tombol no-op).

## 4. Mobile UX & Responsiveness
- [ ] 0 *horizontal overflow* pada seluruh viewport uji (`360×800`, `375×812`, `390×844`, `430×932`, `768×1024`, `1280×800`, `1440×900`).
- [ ] Tidak ada tumpang tindih teks, gambar, stempel, atau tombol melayang pada section `#pembina` maupun Footer di semua ukuran layar.
- [ ] Seluruh tombol utama, tab, filter galeri, kontrol timeline, dan kontrol modal memiliki tinggi/area sentuh minimal `44×44px` pada mobile.

## 5. Accessibility & Keyboard Support
- [ ] Hanya ada satu `<h1>` di halaman utama, dengan hierarki `<h2>` dan `<h3>` yang berurutan dan memiliki *accessible name* non-kosong.
- [ ] Seluruh modal (Pendaftaran, Galeri Lightbox, Article Reader) memiliki `role="dialog"`, `aria-modal="true"`, `aria-label`, dapat ditutup dengan tombol `Escape`, memindahkan fokus ke dalam dialog saat dibuka, dan mengembalikan fokus ke elemen pemicu saat ditutup.
- [ ] Seluruh tombol FAQ memiliki `aria-expanded` yang sinkron dengan status panel (`aria-controls` & `role="region"`).
- [ ] Seluruh gambar memiliki atribut `alt` yang deskriptif.

## 6. Content Integrity, Trust & Conversion
- [ ] 0 kontradiksi antara angka biaya, durasi program, dan nomor WhatsApp di seluruh website setelah konfirmasi stakeholder.
- [ ] Tidak ada informasi atau klaim lembaga yang dikarang tanpa sumber resmi.
- [ ] Pesan WhatsApp otomatis dari modal pendaftaran mencantumkan nama peserta, asal sekolah/pesantren, no. WA, dan nama program pilihan dengan format yang rapi.
- [ ] 0 *console errors* dan 0 *failed network requests* pada kondisi penggunaan normal.
