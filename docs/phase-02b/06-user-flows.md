# 06 — USER FLOWS
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  

---

## Flow 1 — Discover El-Kaafie Edu (Pengunjung Baru)
- **Starting Point:** Homepage (`/`) dari iklan, media sosial, atau pencarian Google.
- **User Intent:** Memahami lembaga ini bergerak di bidang apa dan apakah sesuai tujuannya.
- **Decision Points:** Apakah layanan Mesir/Yordania sesuai kebutuhan? → Lanjut eksplorasi program atau langsung konsultasi.
- **Possible Friction:** Terlalu banyak teks di awal atau istilah Arab yang tidak dijelaskan.
- **Recovery Path:** Subjudul Hero menjelaskan dengan bahasa Indonesia sederhana; CTA `Konsultasi WA` selalu tersedia.
- **Completion State:** Pengunjung masuk ke `#program` atau membuka kontak WA.

```mermaid
flowchart LR
    A["Masuk Homepage (/)"] --> B["Baca Hero: H1 + Subjudul + 4 Metrik"]
    B --> C{"Sesuai Minat Studi Timur Tengah?"}
    C -- "Ya, ingin lihat pilihan" --> D["Klik 'Jelajahi Program' (#program)"]
    C -- "Butuh tanya langsung" --> E["Klik 'Konsultasi WA'"]
    C -- "Masih ragu / cari tahu dulu" --> F["Scroll ke #pembina & #galeri"]
```

---

## Flow 2 — Find the Right Program (Eksplorasi & Perbandingan Program)
- **Starting Point:** Section `#program` (atau `/program` di fase lanjutan).
- **User Intent:** Memilih program paling tepat (Persiapan Bahasa, Keberangkatan Al-Azhar, Yordania, atau Ma'had SMA).
- **Information Needed:** Syarat tes, durasi, sistem belajar (online), total biaya, dan fasilitas paket.
- **Possible Friction:** Bingung membedakan Al-Azhar (perlu tes Tahdid Mustawa) vs Yordania (tanpa tes).
- **Recovery Path:** Arahkan ke 7 Tahapan Seleksi (`#alur-seleksi`) atau gunakan tombol WA per program.
- **Completion State:** Pengguna mengklik `Daftar [Nama Program]` dan masuk ke modal dengan program sudah terpilih otomatis.

```mermaid
flowchart TD
    A["Masuk #program"] --> B["Lihat 4 Tab Program (atau Matriks Perbandingan)"]
    B --> C{"Sudah Punya Pilihan Negara/Jenjang?"}
    C -- "Mesir S1 (Belum Siap Bahasa)" --> D["Tab: Kelas Persiapan Bahasa (Rp 400rb/bln)"]
    C -- "Mesir S1 (Sudah Lulus Tes)" --> E["Tab: Keberangkatan Al-Azhar (Rp 17jt)"]
    C -- "Yordania S1 (Tanpa Tes)" --> F["Tab: Kuliah di Yordania (Rp 26,7jt*)"]
    C -- "SMP/SMA Beasiswa" --> G["Tab: Ma'had Al-Azhar Kairo"]
    D & E & F & G --> H["Cek Rincian Fasilitas & Biaya"]
    H --> I["Klik 'Daftar Program Ini' -> Buka RegistrationModal"]
```

---

## Flow 3 — Parent Trust Journey (Evaluasi Kredibilitas oleh Orang Tua)
- **Starting Point:** Homepage (`/`) dari rekomendasi anak atau kenalan.
- **User Intent:** Memastikan keamanan, kejelasan pembina, dan transparansi biaya sebelum menyetujui pendaftaran.
- **Information Needed:** Profil Dr. Rizzaldy & tim, foto nyata keberangkatan, testimoni, jawaban FAQ, alamat kantor fisik.
- **Possible Friction:** Khawatir biaya tersembunyi atau tidak ada pendampingan di luar negeri.
- **Recovery Path:** FAQ menjawab cakupan biaya paket; Footer menampilkan alamat Baleendah + kontak langsung.
- **Completion State:** Orang tua merasa tenang dan menyetujui/menghubungi admin WA.

```mermaid
flowchart LR
    A["Masuk Homepage"] --> B["Cek Rincian Paket Biaya (#program)"]
    B --> C["Cek Profil Dr. Rizzaldy & Tim (#pembina)"]
    C --> D["Lihat Foto Keberangkatan Asli (#galeri)"]
    D --> E["Baca Testimoni & FAQ (#faq)"]
    E --> F["Verifikasi Alamat Kantor di Footer"]
    F --> G["Klik WhatsApp Admin untuk Konfirmasi"]
```

---

## Flow 4 — Registration / Consultation (Konversi)
- **Starting Point:** Tombol `Daftar Sekarang` (Navbar, Hero, Program Card, Pre-Footer) atau tombol Floating WA.
- **User Intent:** Mendaftarkan diri/anak atau menanyakan hal spesifik ke admin.
- **Decision Points:** Ingin langsung chat WA terformat atau mengisi Google Form resmi?
- **Possible Friction:** Pengguna menutup modal secara tidak sengaja atau belum siap mengisi form panjang.
- **Recovery Path:** Tombol `Escape` / klik luar menutup modal dengan fokus kembali ke tombol asal; opsi `Buka Google Form` dan `Chat Admin WA` biasa tetap tersedia.
- **Completion State:** Terbuka tab WhatsApp dengan pesan terformat rapi berisi nama, sekolah asal, dan program pilihan, atau Google Form resmi terbuka.

```mermaid
flowchart TD
    A["Klik 'Daftar Sekarang'"] --> B["Buka RegistrationModal (role=dialog)"]
    B --> C["Pilih 1 dari 4 Kartu Program"]
    C --> D{"Pilih Jalur Lanjut"}
    D -- "Isi Form Cepat (Nama, WA, Asal Sekolah)" --> E["Klik 'Kirim Pendaftaran via WhatsApp'"]
    D -- "Isi Formulir Lengkap Google" --> F["Klik 'Buka Google Form'"]
    E --> G["WhatsApp Admin Terbuka dengan Pesan Terformat"]
    F --> H["Google Form Resmi Terbuka"]
```

---

## Flow 5 — Content Discovery (Membaca Panduan & Artikel)
- **Starting Point:** Section `#artikel` di Homepage (atau `/artikel` di fase lanjutan).
- **User Intent:** Mencari pemahaman tentang *Tahdid Mustawa*, *Hadatsah Muadalah*, atau profil Universitas Al-Azhar.
- **Interaction:** Klik `Baca Selengkapnya` → buka Article Reader Modal (atau `/artikel/[slug]`).
- **Completion State:** Pembaca memahami materi dan diarahkan ke program persiapan bahasa jika berminat.

```mermaid
flowchart LR
    A["Lihat 4 Kartu Artikel (#artikel)"] --> B["Klik 'Baca Selengkapnya'"]
    B --> C["Baca Artikel Penuh (Modal / Halaman Detail)"]
    C --> D{"Tertarik Persiapan?"}
    D -- "Ya" --> E["Arahkan ke #program / Daftar Sekarang"]
    D -- "Tutup" --> F["Tekan Escape / Tutup -> Kembali ke Daftar Artikel"]
```
