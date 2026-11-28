# DOCUMENT 02 — CONTENT VALIDATION TRACKER
**Proyek:** El-Kaafie Center (`elkaafieedu.com`)  
**Fase:** Phase 02A — Content Integrity & Audit  
**Aturan:** Data berstatus `CONFLICT` atau `PENDING` tidak boleh ditetapkan sepihak tanpa konfirmasi tertulis dari pemilik/admin El-Kaafie Center.

---

## Tabel Validasi Konten & Data Lembaga

| Data | Source A | Source B | Status | Required Action |
| :--- | :--- | :--- | :--- | :--- |
| **Durasi & Jumlah Pertemuan Kelas Persiapan Bahasa** | Poster gambar di homepage `elkaafieedu.com`: *"3 bulan"*, *"4-5 pertemuan"*; halaman `/program/`: *"46 Pertemuan secara daring / online (selama 3 bulan)"*, *"4 pertemuan dalam satu pekan"*. | Teks body homepage `elkaafieedu.com`: *"4 bulan / 64 pertemuan"*, *"4 pertemuan/pekan"*. | **CONFLICT** | Konfirmasi kepada Direktur/Manager Pengajaran apakah program aktif berdurasi **3 bulan (46 pertemuan)** atau **4 bulan (64 pertemuan)**. Selama belum dikonfirmasi, prototipe menampilkan rentang umum *"3–4 Bulan • 4 Pertemuan / Pekan"* dan tidak mengklaim salah satu sebagai angka tunggal. |
| **Nomor WhatsApp Admin Resmi** | Header, `/program/`, `/contact/`, footer `elkaafieedu.com`: `0812-2759-3377` (dan `0895-3132-5206`). | Poster promosi di homepage `elkaafieedu.com`: `0821-3065-5914`. | **CONFLICT** | Konfirmasi nomor WhatsApp utama yang aktif melayani pendaftar baru. Saat ini prototipe menggunakan `0812-2759-3377` (nomor yang konsisten di header, `/contact/`, dan footer resmi). |
| **Biaya Keberangkatan Kuliah di Yordania** | Halaman `/program/` `elkaafieedu.com` (angka): `Rp. 26,700,000`. | Halaman `/program/` `elkaafieedu.com` (terbilang di baris tepat di bawahnya): *"(Dua puluh empat juta tujuh ratus ribu rupiah)"*. | **CONFLICT** | Konfirmasi apakah total biaya keberangkatan Yordania yang benar adalah **Rp 26.700.000** atau **Rp 24.700.000** sebelum publikasi final. |
| **Deadline Pendaftaran Batch Aktif** | Poster gambar di homepage `elkaafieedu.com`: *"Deadline Pendaftaran: 06 Juli 2026 - 17 Agustus 2026"*. | Tidak ada jadwal batch terbaru di teks HTML `/program/` maupun `/`. | **PENDING** | Minta jadwal pembukaan dan batas pendaftaran batch aktif terbaru dari admin El-Kaafie Center. Tidak ditampilkan sebagai deadline aktif di prototipe. |
| **Tingkat Kelulusan Hadatsah Muadalah (99%)** | Artikel resmi `elkaafieedu.com` (*29 Oktober 2025*): *"Para peserta program bimbingan kami 99% berhasil lulus Ujian Hadatsah Muadalah"*. | — | **VERIFIED** | Boleh digunakan dengan menyertakan konteks *"Peserta bimbingan El-Kaafie Center (laporan angkatan sebelumnya)"*. |
| **Daftar Pengelola & Jabatan** | Halaman `/about-us/` `elkaafieedu.com`: Dr. H. Rizzaldy Satria Wiwaha, Lc., M.Hum. (Direktur), Aldi Ramdani, M.Pd. (Manager Pengajaran), Rima Amalia Syafitri, A.Md., APS. (Manager Pengembangan). | — | **VERIFIED** | Dipertahankan sesuai sumber resmi. |
| **Alamat Kantor & Email** | Halaman `/contact/` `elkaafieedu.com`: Jalan Adipati Agung, Kelurahan Baleendah, Kabupaten Bandung, Jawa Barat; `elkaafieedu@gmail.com`; `rizzaldy.satria.wiwaha@uinsgd.ac.id`. | — | **VERIFIED** | Dipertahankan sesuai sumber resmi. |
| **Visi, Misi & Sejarah Berdiri Lembaga** | Tidak ditemukan naskah terstruktur Visi, Misi, dan tahun berdiri di `elkaafieedu.com`. | — | **PENDING** | Minta naskah resmi Visi, Misi, dan tahun berdiri dari stakeholder. Tidak dikarang di prototipe. |
| **Testimoni Alumni Lintas Jalur** | Homepage `elkaafieedu.com`: 1 testimoni (*Zafina Putri Mulyana*, Yarmouk University Yordania, `5.0`). | Belum ada testimoni mahasiswa Al-Azhar Kairo & Ma'had SMA. | **PENDING** | Minta 3–5 testimoni resmi mahasiswa/alumni Al-Azhar Mesir dan Ma'had dari stakeholder. |
| **Nomor Legalitas (SK Yayasan) & Link Media Sosial** | Tidak tersedia di footer/halaman `/contact/` `elkaafieedu.com`. | — | **PENDING** | Konfirmasi jika yayasan memiliki SK Kemenkumham dan tautan resmi Instagram/YouTube/TikTok. |
