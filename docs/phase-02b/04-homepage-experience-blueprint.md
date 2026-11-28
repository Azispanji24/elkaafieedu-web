# 04 — HOMEPAGE EXPERIENCE BLUEPRINT
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  

---

## 1. Homepage Narrative Flow (Alur Komunikasi)
Homepage dirancang mengikuti logika pengambilan keputusan calon santri dan orang tua:
1. **Orientasi (Hero & Marquee):** *"Siapa mereka dan apa yang mereka tawarkan?"*
2. **Eksplorasi Pilihan (Program Showcase & Comparison):** *"Program mana yang cocok untuk saya dan berapa biayanya?"*
3. **Pemahaman Proses (7-Step Selection Timeline):** *"Bagaimana alur dari nol sampai berangkat?"*
4. **Pembuktian Otoritas (Pembina & Tim):** *"Siapa yang membimbing? Apakah bisa dipercaya?"*
5. **Bukti Nyata (Galeri & Artikel):** *"Apakah sudah ada buktinya dan seperti apa kegiatannya?"*
6. **Penghilang Keraguan (Testimoni & FAQ):** *"Apa kata peserta lain dan bagaimana jawaban atas kekhawatiran saya?"*
7. **Konversi (Pre-Footer CTA & Footer):** *"Bagaimana saya mendaftar atau bertanya sekarang?"*

---

## 2. Above-the-Fold Strategy (`1440×900` & `390×844`)
Yang **wajib terlihat tanpa scrolling** pada layar pertama:
1. **Floating Navbar** dengan logo resmi dan tombol `Daftar Sekarang`.
2. **Headline `<h1>`:** *"Gerbang Terarah Menuju Universitas Al-Azhar Mesir & Yordania"*.
3. **Subjudul singkat** yang menjelaskan cakupan layanan (bahasa, akademik, pemberkasan).
4. **Dual CTA:** `Daftar Sekarang` (Primary) & `Jelajahi Program` (Secondary) + opsi `Konsultasi WA`.
5. **Visual Autentik:** Foto nyata keberangkatan & kelas (bukan poster flyer).

---

## 3. Section-by-Section Blueprint

| Order | Section | User Question | Purpose | Main Content | Interaction | CTA | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Hero + Trust Stats** | *"El-Kaafie ini lembaga apa? Bisa dipercaya?"* | Menjelaskan positioning dalam <10 detik & memberi bukti awal. | `<h1>`, deskripsi singkat, 2 pill info pembina/online, foto bento asli, 4 metrik (*99% kelulusan*, *Markaz Tathwir*, *2 Negara*, *4 Program*). | Klik CTA ke modal/program. | `Daftar Sekarang`, `Jelajahi Program`, `Konsultasi WA` | **P0** |
| **2** | **Trust Marquee** | *"Apa saja keunggulan utamanya?"* | Penguat ritme visual & ringkasan nilai jual utama. | 6 poin keunggulan terverifikasi dalam ticker berjalan. | Pause on hover. | — | **P2** |
| **3** | **Program Unggulan (+ Perbandingan)** | *"Ada program apa saja, syarat & biayanya bagaimana?"* | Membantu pengunjung memilih jalur studi yang tepat. | 4 Tab interaktif (*Persiapan Bahasa*, *Keberangkatan Al-Azhar*, *Yordania*, *Ma'had SMA*) + rencana ringkasan perbandingan jalur. | Tab switcher + tombol daftar per program. | `Daftar [Nama Program]` | **P0** |
| **4** | **7 Tahapan Seleksi Al-Azhar** | *"Bagaimana prosesnya dari daftar sampai kuliah di Mesir?"* | Menghilangkan rasa bingung terhadap istilah seleksi Mesir. | 7 langkah berurutan (*Pendaftaran* → *Placement* → *Kelas Bahasa* → *Tahdid Mustawa* → *Dauroh* → *Hadatsah Muadalah* → *Pemberkasan*). | Klik step 1–7 + tombol Prev/Next. | — | **P1** |
| **5** | **Pembina & Tim Pengajar** | *"Siapa yang membina anak saya?"* | Membangun otoritas akademik & kepercayaan wali santri. | Spotlight *Dr. H. Rizzaldy Satria Wiwaha, Lc., M.Hum.* (Elias layout) + kartu *Aldi Ramdani, M.Pd.* & *Rima Amalia Syafitri, A.Md., APS.*. | Buku 3D interaktif, *Pesan Pembina* otomatis, cursor spotlight (desktop). | `Konsultasi WA`, `Program Studi` | **P1** |
| **6** | **Galeri Dokumentasi** | *"Apakah kegiatannya benar-benar ada?"* | Bukti visual kelas online, ujian, dan keberangkatan ke Kairo. | Grid 8 foto awal (ekspansi ke 24 foto) dalam 5 kategori asli. | Filter kategori + Lightbox Prev/Next. | `Lihat Semua Dokumentasi` | **P1** |
| **7** | **Wawasan & Artikel** | *"Di mana saya bisa baca panduan tentang Al-Azhar?"* | Edukasi calon mahasiswa & aset SEO. | 4 kartu artikel asli (*Hadatsah Muadalah*, *Tahdid Mustawa*, *Al-Azhar*, *Mesir*). | Buka Article Reader Modal (atau `/artikel/[slug]` di P2). | `Baca Selengkapnya` | **P1** |
| **8** | **Testimoni & FAQ** | *"Apa kata alumni & jawaban pertanyaan umum?"* | Menjawab keberatan terakhir sebelum mendaftar. | Testimoni *Zafina Putri Mulyana* (+ tambahan alumni Mesir nanti) & 5 FAQ accordion. | Accordion buka/tutup (`aria-expanded`). | — | **P1** |
| **9** | **Pre-Footer CTA & Footer** | *"Bagaimana cara menghubungi atau mendatangi kantor?"* | Konversi akhir & informasi kontak/alamat lengkap. | Ajakan konsultasi, 4 kolom footer, link `wa.me/` & `mailto:`, alamat Baleendah + Floating WA. | Klik daftar / langsung chat WA. | `Daftar Sekarang`, `Chat Admin WA` | **P0** |

---

## 4. Strategi Mencegah Homepage Overload
- **Progressive Disclosure:** Hanya 1 program yang tampil detailnya dalam satu waktu (via Tab), hanya 1 tahap seleksi yang dibuka detailnya (via Stepper), hanya 8 foto yang tampil awal di Galeri (sisanya via *"Lihat Semua"*), dan isi artikel dibaca di modal/subhalaman.
- **Hasilnya:** Seluruh cerita lembaga tersampaikan lengkap namun tinggi halaman tetap ringkas dan nyaman dijelajahi di smartphone maupun desktop.
