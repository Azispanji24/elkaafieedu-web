# 02 — USER SEGMENTS & JOURNEYS
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  
**Catatan:** Segmen di bawah merupakan hasil penyempurnaan *Provisional Personas* dari Phase 01 berdasarkan layanan nyata `elkaafieedu.com`. Validasi langsung dengan pengguna/admin disarankan setelah peluncuran.

---

## 1. User Segmentation & Prioritization

| Prioritas | User Segment | Main Goal | Main Questions | Critical Information | Primary Action |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary 1** | **Calon Mahasiswa / Santri (Lulusan SMA/MA/Pesantren)** | Memilih jalur studi Timur Tengah yang paling cocok & memahami persiapan bahasanya. | *"Bisa belajar dari nol? Online atau offline? Apa beda jalur Al-Azhar dan Yordania?"* | Rincian 4 program, sistem belajar Zoom/GMeet, 7 tahapan seleksi Al-Azhar, syarat dokumen. | Klik tab program / buka modal **Daftar Sekarang**. |
| **Primary 2** | **Orang Tua / Wali Santri** | Memastikan lembaga amanah, pembina jelas, biaya transparan, dan anak didampingi di luar negeri. | *"Siapa pembinanya? Kantornya di mana? Biaya Rp 17jt / Rp 26,7jt sudah termasuk apa saja?"* | Profil Dr. Rizzaldy, rincian fasilitas paket, dokumentasi keberangkatan, alamat Baleendah, kontak WA langsung. | Klik **Konsultasi WA** atau cek rincian biaya & profil pembina. |
| **Secondary 1** | **Pelajar SMP/MTs & Orang Tua Pencari Ma'had** | Mengetahui peluang beasiswa formal setingkat SMP–SMA di Al-Azhar Kairo. | *"Apakah Ma'had gratis? Ada asramanya? Benar masuk S1 Al-Azhar tanpa tes?"* | Keunggulan Ma'had (Full Beasiswa, asrama pelajar Indonesia, jalur akselerasi). | Pilih program **Ma'had (SMA) Al-Azhar** di modal pendaftaran. |
| **Secondary 2** | **Pencari Informasi / Pembaca Artikel** | Memahami istilah & dunia perkuliahan di Mesir (*Tahdid Mustawa*, *Hadatsah Muadalah*). | *"Apa itu Ujian Tahdid Mustawa? Bagaimana suasana kuliah di Al-Azhar?"* | Artikel panduan edukatif dan dokumentasi kegiatan nyata. | Baca artikel lengkap & eksplorasi program terkait. |
| **Supporting** | **Calon Mitra Pesantren / Sekolah** *(Hipotesis — perlu validasi)* | Menilai profesionalisme El-Kaafie untuk kerja sama pembinaan santri. | *"Siapa direktur dan tim pengelolanya? Bagaimana rekam jejak kelulusannya?"* | Profil pimpinan, tingkat kelulusan 99%, galeri kegiatan, kontak resmi. | Hubungi email/WA resmi lembaga. |

**Prioritas Desain Homepage:** Difokuskan pada **Primary 1 (Calon Santri)** dan **Primary 2 (Orang Tua/Wali)** karena keduanya merupakan pengambil keputusan langsung untuk pendaftaran program.

---

## 2. Refined User Journeys

### Journey 1 — First-Time Visitor
- **Segment:** Pengunjung baru (via link WA/Instagram/Google).
- **Context:** Membuka website pertama kali lewat smartphone atau laptop dengan waktu singkat.
- **Goal:** Memahami dalam <10 detik apa itu El-Kaafie Center dan apakah relevan bagi kebutuhannya.
- **Entry Point:** Homepage Hero (`/`).
- **Steps:** Lihat navbar & logo → baca `<h1>` Hero & subjudul → lihat foto keberangkatan & 4 metrik → putuskan eksplorasi `#program` atau keluar.
- **Current Pain Points (Web Live):** Tertahan poster gambar tanpa `<h1>` dan CTA. *(Di prototipe lokal sudah teratasi).*
- **Proposed Experience:** Hero editorial langsung menjawab *siapa El-Kaafie, negara tujuan (Mesir & Yordania), binaan siapa, dan tombol aksi utama*.
- **CTA:** `Daftar Sekarang` (Primary) & `Jelajahi Program` (Secondary).
- **Success Criteria:** Pengunjung langsung masuk ke section program atau menekan CTA konsultasi tanpa bingung mencari menu.

### Journey 2 — Prospective Student
- **Segment:** Lulusan SMA/MA/Pesantren yang ingin kuliah ke Al-Azhar atau Yordania.
- **Goal:** Menemukan jalur yang sesuai kemampuan bahasa & memahami tahapan yang harus dijalani.
- **Entry Point:** Hero CTA `Jelajahi Program` atau Navbar `Program` & `Alur Seleksi`.
- **Steps:** Buka `#program` → klik tab *Kelas Persiapan Bahasa* → cek jadwal online & biaya → gulir ke `#alur-seleksi` → klik Tahap 1–7 untuk paham alur *Tahdid Mustawa* s.d. *Hadatsah Muadalah*.
- **Current Pain Points:** Belum ada ringkasan perbandingan berdampingan antara jalur *Al-Azhar (dengan tes)* dan *Yordania (tanpa tes)*.
- **Proposed Experience:** Menambahkan blok perbandingan ringkas di atas/bawah tab program agar calon santri langsung tahu opsi terbaiknya.
- **Success Criteria:** Calon santri memahami proses dari pendaftaran awal hingga pemberkasan fakultas.

### Journey 3 — Parent / Guardian
- **Segment:** Orang tua/wali yang membiayai studi anak.
- **Goal:** Memverifikasi kredibilitas lembaga, transparansi biaya total, dan keamanan pendampingan di luar negeri.
- **Entry Point:** Homepage → scroll ke `#program`, `#pembina`, `#galeri`, `#faq`, dan Footer.
- **Steps:** Cek rincian fasilitas paket (`Rp 17.000.000` / `Rp 26.700.000`) → baca profil *Dr. Rizzaldy* & tim → lihat foto nyata keberangkatan di `#galeri` → baca `#faq` → cek alamat Baleendah di footer → hubungi admin via WA.
- **Current Pain Points:** Baru ada 1 testimoni (dari Yordania) dan belum ada informasi legalitas lembaga; masih ada konflik angka biaya Yordania dari web lama (`26,7jt` vs terbilang `24,7jt`) yang menunggu konfirmasi.
- **Proposed Experience:** Menyajikan testimoni multi-jalur (Al-Azhar, Yordania, Ma'had), legalitas terverifikasi di footer, dan tombol WA yang selalu mudah dijangkau tanpa menutupi alamat.
- **Success Criteria:** Orang tua merasa yakin untuk menghubungi admin guna konsultasi lanjutan.

### Journey 4 — Program Explorer
- **Segment:** Pengunjung yang membandingkan opsi program sebelum memutuskan.
- **Goal:** Membandingkan syarat tes, durasi, biaya, dan fasilitas dari 4 program.
- **Entry Point:** Section `#program`.
- **Steps:** Klik antar-tab 4 program → catat perbedaan biaya & syarat → (jika fitur comparison tersedia) lihat tabel perbandingan ringkas → pilih satu program.
- **Opportunities:** Menyediakan halaman detail khusus `/program/[slug]` di fase lanjutan agar setiap program bisa dibagikan link-nya secara terpisah ke orang tua/grup keluarga.

### Journey 5 — Consultation / Registration
- **Segment:** Pengunjung yang siap mendaftar atau bertanya spesifik.
- **Goal:** Mengirim data pendaftaran awal atau terhubung langsung dengan Admin El-Kaafie tanpa hambatan.
- **Entry Point:** Tombol `Daftar Sekarang` (Navbar/Hero/Program/Pre-footer) atau `Konsultasi WA` / Floating WA.
- **Steps:** Klik `Daftar Sekarang` → modal terbuka → pilih kartu program → isi Nama, No. WA, Asal Sekolah/Pesantren → klik *Kirim Pendaftaran via WhatsApp* (pesan otomatis terisi) atau *Buka Google Form*.
- **Recovery Path:** Jika pengguna ragu mengisi form, tersedia tombol langsung `Buka Google Form` atau chat WA biasa melalui tombol footer/floating.
- **Success Criteria:** Pesan WA atau pengisian form terkirim tanpa error dan admin menerima konteks program yang dipilih.
