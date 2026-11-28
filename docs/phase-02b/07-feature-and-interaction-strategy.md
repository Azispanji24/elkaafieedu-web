# 07 — FEATURE & INTERACTION STRATEGY
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  

---

## 1. Klasifikasi & Evaluasi Fitur (Berdasarkan Masalah Pengguna)

| Feature | Klasifikasi | User Problem yang Diselesaikan | Status Saat Ini | Keputusan & Alasan | Complexity | Priority | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Program Tabs (`#program`)** | **CORE INTERACTION** | Memisahkan 4 program agar tidak menjadi tembok teks panjang. | Sudah ada | **RETAIN & IMPROVE:** Pertahankan tab; lengkapi dengan perbandingan ringkas di atas/bawahnya setelah data dikonfirmasi. | Rendah | **P0** | Konfirmasi data konflik |
| **Smart Registration Modal** | **CORE INTERACTION** | Mengganti CTA mati & mengarahkan pendaftar sesuai program minatnya. | Sudah ada | **RETAIN:** Berfungsi baik dengan aksesibilitas penuh (`role="dialog"`, `Escape`, focus return). | Rendah | **P0** | Konfirmasi WA utama & link GForm |
| **Contextual Floating WhatsApp** | **CORE INTERACTION** | Pengunjung butuh akses konsultasi instan dari bagian mana pun. | Sudah ada | **RETAIN:** Sudah diberi *footer clearance* agar tidak menutupi alamat. | Rendah | **P0** | Nomor WA aktif |
| **7-Step Selection Timeline** | **SUPPORTING INTERACTION** | Istilah tahapan seleksi Al-Azhar membingungkan calon santri awam. | Sudah ada | **RETAIN:** Stepper interaktif sangat membantu pemahaman alur bertahap. | Rendah | **P1** | — |
| **FAQ Accordion** | **SUPPORTING INTERACTION** | Pertanyaan berulang wali santri soal belajar online & cakupan biaya. | Sudah ada | **RETAIN:** Sudah aksesibel dengan `aria-expanded`; perbarui isi jika ada tambahan dari admin. | Rendah | **P1** | Validasi jawaban FAQ oleh admin |
| **Gallery Filter & Lightbox** | **SUPPORTING INTERACTION** | Membuktikan kegiatan kelas, ujian, dan keberangkatan benar-benar nyata. | Sudah ada | **RETAIN:** 5 kategori & 24 foto asli bekerja baik. | Rendah | **P1** | — |
| **Article Reader Modal** | **SUPPORTING INTERACTION** | Memungkinkan baca artikel langsung tanpa pindah halaman. | Sudah ada | **RETAIN → UPGRADE (P2):** Pertahankan di homepage, lalu tambah route `/artikel/[slug]` untuk SEO. | Sedang | **P2** | — |
| **Program Comparison Matrix** | **SUPPORTING INTERACTION** | Pengunjung belum bisa melihat beda 4 program dalam satu pandangan. | Belum ada | **ADD (P2):** Tabel ringkas 4 kolom (*Tes Masuk*, *Biaya*, *Durasi*, *Target*) membantu keputusan cepat. | Rendah | **P2** | Konfirmasi data final |
| **Testimonial Carousel** | **SUPPORTING INTERACTION** | Saat ini baru 1 testimoni (Yordania); calon pendaftar Mesir butuh bukti serupa. | Baru 1 kartu | **IMPROVE (P1/P2):** Ubah menjadi slider/grid 3–5 testimoni lintas jalur begitu data alumni diterima. | Rendah | **P1** | Testimoni resmi dari stakeholder |
| **Interactive Google Maps Embed** | **ENHANCEMENT** | Wali luar kota ingin memastikan titik kantor Baleendah Bandung. | Belum ada | **ADD (P2):** Tambahkan link/embed Google Maps pada bagian Kontak/Footer. | Rendah | **P2** | Link titik Google Maps resmi |
| **Leadership 3D Book & Letter (`Elias`)** | **ENHANCEMENT** | Membuat profil Direktur & nilai lembaga terasa modern dan berkesan. | Sudah ada | **RETAIN (Stabilized):** Sudah dirapikan di mobile & desktop pada Phase 02A. | Sedang | **P1** | — |
| **Trust Marquee Ticker** | **DECORATIVE / SUPPORTING** | Memberi ringkasan cepat keunggulan di bawah Hero. | Sudah ada | **RETAIN:** Ringan (CSS animation) dan jeda saat hover; tidak menghalangi konten utama. | Rendah | **P2** | — |
| **Search Bar / Live Chat Bot / LMS Login** | **REMOVE / AVOID** | Tidak ada ribuan halaman atau sistem kursus internal; search bar kosong hanya memicu ekspektasi palsu (seperti bug di `afwajacenter.com`). | Tidak ada | **AVOID:** Jangan tambahkan search bar atau fitur LMS sebelum kebutuhan nyata dan kontennya tersedia. | Tinggi | **—** | — |

---

## 2. Conversion & CTA Strategy

| Level | Label CTA | Penempatan | Tujuan / Aksi | Ekspektasi Pengguna |
| :--- | :--- | :--- | :--- | :--- |
| **Primary CTA** | `Daftar Sekarang` | Navbar (kanan), Hero, Pre-Footer Banner | Membuka `RegistrationModal` untuk memilih program lalu lanjut WA/Google Form. | Memulai pendaftaran dengan pilihan jalur yang jelas. |
| **Program Contextual CTA** | `Daftar [Nama Program]` | Di dalam masing-masing panel Tab Program | Membuka `RegistrationModal` dengan program terkait sudah **terpilih otomatis**. | Tidak perlu memilih ulang program yang baru saja dibaca. |
| **Secondary CTA (Exploration)** | `Jelajahi Program` | Hero | Smooth scroll ke `#program`. | Melihat daftar & biaya program sebelum memutuskan daftar. |
| **Secondary CTA (Consultation)** | `Konsultasi WA` / `Chat Admin WA` | Hero, Pre-Footer, Floating Widget, Footer | Membuka `https://wa.me/6281227593377` dengan pesan pembuka yang sopan & relevan. | Langsung terhubung dengan admin untuk bertanya. |
| **Content CTA** | `Baca Selengkapnya` / `Lihat Semua Dokumentasi` | Kartu Artikel / Galeri | Membuka Article Reader / ekspansi seluruh 24 foto galeri. | Mendapat informasi penuh tanpa keluar konteks. |

> [!IMPORTANT]
> **Aturan Keamanan CTA WhatsApp:** Selama nomor `0821-3065-5914` (poster lama) vs `0812-2759-3377` (header/contact/footer) masih berstatus `CONFLICT`, seluruh tautan WA mengarah ke `0812-2759-3377` dan wajib dikonfirmasi ulang oleh stakeholder pada pertemuan tanggal 1.
