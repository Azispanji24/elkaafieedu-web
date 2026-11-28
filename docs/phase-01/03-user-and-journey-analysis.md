# DOCUMENT 03 — USER & JOURNEY ANALYSIS
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  
**Catatan Metodologi:** Karena belum ada data analitik/riset pengguna langsung, segmen dan persona di bawah ini disusun sebagai **Provisional Personas (Assumption-Based)** berdasarkan layanan nyata yang tersedia di `elkaafieedu.com` dan **memerlukan validasi stakeholder**.

---

## 1. User Segments & Provisional Personas

### Segmen A — Calon Mahasiswa / Santri Lulusan SMA/MA/Pesantren *(Provisional)*
- **Siapa mereka:** Pelajar kelas 12 atau alumni pesantren yang bercita-cita kuliah S1 di Universitas Al-Azhar Kairo atau Yordania.
- **Tujuan:** Memahami jalur masuk, kurikulum persiapan bahasa, jadwal kelas online, serta tahapan ujian (Tahdid Mustawa, Dauroh Lughowy, Hadatsah Muadalah).
- **Pertanyaan Utama:** *"Apakah saya yang belum lancar bahasa Arab bisa ikut? Belajarnya online atau offline? Berapa biayanya per bulan? Kapan batch terdekat buka?"*
- **Hambatan:** Bingung membedakan istilah teknis Mesir (*Markaz Tathwir*, *Tahdid Mustawa*, *Muadalah*, *OIAA*) dan khawatir gagal tes.

### Segmen B — Orang Tua / Wali Santri *(Provisional)*
- **Siapa mereka:** Orang tua yang membiayai dan memastikan keamanan serta kredibilitas lembaga sebelum melepas anaknya studi ke luar negeri.
- **Tujuan:** Memastikan lembaga asli, dibina oleh pakar yang jelas, biaya transparan tanpa biaya tersembunyi, serta ada pendampingan di Mesir/Yordania.
- **Pertanyaan Utama:** *"Siapa pembina utamanya? Di mana kantor aslinya? Biaya Rp 17 juta / Rp 26,7 juta sudah termasuk tiket dan asrama atau belum? Siapa yang menjemput di bandara Kairo?"*
- **Hambatan:** Ragu jika informasi kontak tidak responsif, tampilan web terlihat tidak profesional, atau angka biaya/jadwal tidak konsisten.

### Segmen C — Pelajar SMP/MTs & Orang Tua Pencari Beasiswa SMA *(Provisional)*
- **Siapa mereka:** Siswa setingkat SMP atau orang tuanya yang tertarik menyekolahkan anak ke **Ma'had (SMA) Al-Azhar Kairo**.
- **Tujuan:** Mengetahui syarat beasiswa penuh, fasilitas asrama pelajar Indonesia, dan keuntungan masuk S1 Al-Azhar tanpa tes.

### Segmen D — Pengunjung Mobile / Masyarakat Awam *(Provisional)*
- **Siapa mereka:** Pengunjung yang membuka link dari WhatsApp/Instagram melalui smartphone di daerah dengan koneksi standar.
- **Tujuan:** Membaca cepat profil, harga, dan langsung menekan tombol WhatsApp tanpa harus mengunduh poster atau men-zoom layar.

---

## 2. User Journey Analysis (5 Skenario Utama)

### Scenario 1 — First-Time Visitor
- **User Goal:** Memahami dalam <10 detik apa itu El-Kaafie Center dan apa layanannya.
- **User Steps:** Membuka homepage → membaca Hero → melihat metrik & marquee → menentukan lanjut scroll atau keluar.
- **Current Experience:**
  - *Website Live:* Gagal di 5 detik pertama karena hanya tampil poster gambar terpotong tanpa `<h1>` dan tanpa tombol CTA.
  - *Prototipe Lokal:* Sudah jelas (`<h1>` + subjudul + CTA + foto keberangkatan + 4 metrik).
- **Pain Points & Missing Info:** Pada prototipe lokal, pengunjung belum melihat ringkasan jadwal pembukaan pendaftaran batch aktif (*intake*) secara eksplisit di area Hero.
- **Recommended Improvements:** Pertahankan struktur Hero lokal, tambahkan badge status pendaftaran aktif yang terverifikasi stakeholder (misal *"Pendaftaran Batch [Bulan/Tahun] Dibuka"*).

### Scenario 2 — Information Seeker (Program & Alur Seleksi)
- **User Goal:** Membandingkan program (Al-Azhar vs Yordania vs Ma'had) dan memahami proses dari nol hingga berangkat.
- **User Steps:** Klik menu `Program` → baca rincian tiap jalur → klik `Alur Seleksi` untuk memahami 7 tahap.
- **Current Experience:** Tab `#program` dan stepper `#alur-seleksi` pada prototipe lokal sudah sangat memudahkan penemuan informasi dibanding halaman panjang di web lama.
- **Pain Points:** Belum ada **perbandingan ringkas berdampingan** antara jalur Mesir (dengan tes) vs Yordania (tanpa tes) untuk orang yang masih bingung memilih negara tujuan; serta belum ada halaman URL khusus per program.
- **Recommended Improvements:** Tambahkan tabel/kartu *Perbandingan Singkat Mesir vs Yordania* dan siapkan halaman detail khusus per program (`/program/[slug]`) pada fase lanjutan.

### Scenario 3 — Prospective Participant / Parent (Menuju Pendaftaran)
- **User Goal:** Bertanya hal spesifik atau langsung mendaftar program yang diminati.
- **User Steps:** Klik `Daftar Sekarang` → pilih program → isi nama, asal sekolah, no. WA → kirim ke WhatsApp atau Google Form.
- **Current Experience:** `RegistrationModal` di prototipe lokal sudah memisahkan jalur program dan memformat pesan WA secara otomatis.
- **Pain Points:** Modal belum bisa ditutup dengan tombol `Escape`; di mobile belum ada kejelasan estimasi waktu respons admin atau jam operasional layanan.
- **Recommended Improvements:** Tambahkan dukungan keyboard `Escape` pada semua modal, serta cantumkan jam layanan admin di modal/kontak (setelah konfirmasi stakeholder).

### Scenario 4 — Trust Evaluation
- **User Goal:** Meyakinkan diri bahwa El-Kaafie Center amanah, berpengalaman, dan punya rekam jejak nyata.
- **User Steps:** Cek profil Dr. Rizzaldy (`#pembina`) → lihat galeri keberangkatan (`#galeri`) → baca testimoni (`#faq`) → cek alamat kantor di footer.
- **Current Experience:** Prototipe lokal sudah menampilkan profil Dr. Rizzaldy + tim, 24 foto asli, artikel kelulusan 99%, dan alamat Baleendah.
- **Pain Points:** Testimoni baru ada **1 orang** (dari Yordania, belum ada testimoni mahasiswa Al-Azhar Kairo), belum ada informasi legalitas lembaga/yayasan, dan di desktop tombol WA melayang menutupi teks alamat footer.
- **Recommended Improvements:** Minta 3–5 testimoni alumni Al-Azhar Kairo & Yordania dari stakeholder, tampilkan legalitas resmi (jika ada) di footer, dan beri jarak aman di footer agar alamat tidak tertutup tombol WA.

### Scenario 5 — Mobile User (`390×844`)
- **User Goal:** Mengakses seluruh informasi dan tombol navigasi dengan nyaman memakai satu tangan.
- **User Steps:** Buka web di HP → buka menu → scroll ke program, pembina, galeri, FAQ → klik WA/Daftar.
- **Current Experience:** Tidak ada horizontal overflow dan drawer navigasi bekerja rapi.
- **Pain Points:**
  1. Di `#pembina`, foto Dr. Rizzaldy menimpa nama raksasa dan stempel menimpa teks surat.
  2. Beberapa tombol (tab program, filter galeri, prev/next timeline, tombol tutup/buka) memiliki tinggi di bawah `44px`.
  3. Di layar kecil, membuka buku 3D terhalang lingkaran `"BUKA"` di tengah halaman.
- **Recommended Improvements:** Buat tata letak mobile khusus untuk `#pembina` (stacking bersih tanpa overlap), perbesar padding vertikal elemen interaktif mobile menjadi minimal `44px`, dan sembunyikan/geser kursor kustom `"BUKA"` di layar sentuh.
