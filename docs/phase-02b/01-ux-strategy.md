# 01 — UX STRATEGY
**Proyek:** Pengembangan Website El-Kaafie Center (`elkaafieedu.com`)  
**Fase:** Phase 02B — UX Strategy, User Journey & Information Architecture  

---

## 1. UX Vision
Menjadikan website **El-Kaafie Center** sebagai **gerbang informasi dan konsultasi studi Timur Tengah yang paling jelas, terstruktur, dan menenangkan hati** bagi calon santri serta orang tua/wali di Indonesia—mengubah pengalaman lama yang pasif dan membingungkan menjadi perjalanan pengambilan keputusan yang terarah, transparan, dan berbasis bukti.

---

## 2. Core Experience
Berdasarkan temuan Phase 01 & 02A, pengalaman inti (*Core Experience*) yang harus dirasakan pengunjung adalah:
1. **Clear (Jelas):** Dalam 5–10 detik pertama, pengunjung awam langsung memahami bahwa El-Kaafie Center adalah konsultan persiapan bahasa Arab (*Markaz Tathwir*) dan pendampingan studi ke Universitas Al-Azhar Mesir, Ma'had SMA, serta Yordania.
2. **Trustworthy (Tepercaya):** Kepercayaan dibangun lewat data yang terverifikasi (*99% kelulusan Hadatsah Muadalah* pada laporan angkatan sebelumnya), profil langsung *Dr. H. Rizzaldy Satria Wiwaha, Lc., M.Hum.*, dokumentasi nyata 240+ foto kegiatan, dan alamat fisik yang jelas.
3. **Supportive (Membantu):** Istilah teknis Timur Tengah (*Tahdid Mustawa*, *Dauroh Lughowy*, *Hadatsah Muadalah*, *OIAA*) dijelaskan secara bertahap agar calon santri tidak merasa terintimidasi.
4. **Actionable (Mendorong Tindakan Nyata):** Setiap informasi program bermuara pada langkah berikutnya yang jelas—baik membandingkan jalur, berkonsultasi via WhatsApp, maupun mengisi formulir pendaftaran.

---

## 3. UX Principles (Pedoman Pengembangan)

### Principle 1: Clarity Before Decoration
- **Meaning:** Kejelasan pesan, hierarki teks, dan keterbacaan selalu lebih utama daripada efek visual atau animasi.
- **Design Implication:** Kontras warna tinggi (teks gelap di atas kanvas terang `#F8FAF9`), ukuran font nyaman, dan hindari teks miring atau elemen dekoratif yang menimpa konten.
- **Implementation Implication:** Semua informasi penting (harga, durasi, fasilitas) wajib berupa HTML teks, bukan gambar poster.
- **Application on El-Kaafie Edu:** Mengganti poster berulang di web lama dengan Hero editorial dan Tab Program berbasis teks terstruktur.

### Principle 2: Progressive Disclosure for Complex Information
- **Meaning:** Informasi akademik & administrasi Timur Tengah yang panjang disajikan bertahap agar tidak membuat pengguna kewalahan (*cognitive overload*).
- **Design Implication:** Gunakan tab, stepper bertahap, dan accordion daripada menumpuk 15–30 poin sekaligus dalam satu blok statis.
- **Implementation Implication:** Detail 4 program dipisah dalam tab interaktif; 7 tahap seleksi dipecah per langkah; tanya-jawab dimasukkan ke FAQ accordion.
- **Application on El-Kaafie Edu:** Pengunjung memilih program dulu sebelum melihat rincian biaya dan daftar dokumen paket keberangkatan.

### Principle 3: Every Interaction Must Have a Clear Purpose
- **Meaning:** Interaktivitas harus memecahkan masalah pengguna (memilih, membandingkan, memahami alur), bukan sekadar hiasan.
- **Design Implication:** Setiap komponen interaktif (tab, filter, modal, stepper) harus memberi umpan balik visual dan tujuan akhir yang jelas.
- **Implementation Implication:** Hindari animasi scroll agresif yang memotong teks (seperti bug Elementor web lama); gunakan transisi ringan dan menghormati `prefers-reduced-motion`.
- **Application on El-Kaafie Edu:** Tombol daftar di setiap tab program otomatis memilihkan program tersebut di `RegistrationModal`.

### Principle 4: Trust Must Be Supported by Verifiable Information
- **Meaning:** Klaim keunggulan harus didukung bukti nyata dan tidak boleh ada data yang bertentangan atau dikarang.
- **Design Implication:** Pisahkan dengan jelas antara fakta terverifikasi dan data yang masih menunggu konfirmasi stakeholder.
- **Implementation Implication:** Data `CONFLICT`/`PENDING` ditandai di `content-validation-tracker.md` dan tidak ditetapkan sepihak.
- **Application on El-Kaafie Edu:** Menampilkan foto asli pembina, dokumentasi kelas/keberangkatan asli, serta artikel prestasi yang dapat dibaca utuh.

### Principle 5: Mobile Experience Is a First-Class Experience
- **Meaning:** Mayoritas calon santri dan orang tua mengakses link dari WhatsApp/Instagram melalui smartphone; pengalaman mobile tidak boleh menjadi versi "yang diperkecil" dari desktop.
- **Design Implication:** Tata letak mobile disusun vertikal bersih tanpa elemen bertumpuk, dengan area sentuh minimal `44×44px`.
- **Implementation Implication:** Breakpoint `< 1024px` pada `#pembina` menggunakan stacking khusus; semua filter/tab/tombol memiliki `min-h-[44px]`.
- **Application on El-Kaafie Edu:** Memastikan halaman dapat digulir nyaman satu tangan tanpa horizontal overflow.

### Principle 6: Important Actions Must Be Obvious & Frictionless
- **Meaning:** Pengunjung tidak boleh mencari-cari cara menghubungi admin atau mendaftar.
- **Design Implication:** Tempatkan CTA primer (`Daftar Sekarang`) di navbar, hero, tiap detail program, dan pre-footer, didukung CTA sekunder (`Konsultasi WA`).
- **Implementation Implication:** Pesan WhatsApp diformat otomatis sesuai program yang diminati agar admin cepat merespons.
- **Application on El-Kaafie Edu:** Modal pendaftaran memberi dua jalur aman: langsung kirim ke WA Admin atau buka Google Form resmi.

---

## 4. Experience Goals & Measurable Success Criteria

| Experience Goal | Evaluable / Measurable Success Criteria | Status Baseline |
| :--- | :--- | :--- |
| **First-time visitor langsung paham identitas lembaga** | Pengunjung dapat menyebutkan layanan utama & negara tujuan dalam <10 detik tanpa scroll melewati Hero (diuji via *5-second comprehension test*). | *Metrics to be established* |
| **Pengunjung dapat membedakan 4 jalur program** | Pengunjung dapat menemukan perbedaan syarat tes & biaya antara Al-Azhar, Yordania, dan Ma'had dalam ≤3 klik. | *Metrics to be established* |
| **Alur menuju konsultasi/pendaftaran jelas & bebas error** | 100% CTA memiliki tujuan aktif (0 dead link), dan rasio klik-ke-WA/Form dapat dilacak setelah peluncuran. | 0 dead link tercapai di Phase 02A |
| **Pengalaman mobile nyaman & aksesibel** | 0 horizontal overflow di viewport `360–430px`, 100% kontrol utama `≥ 44px`, dan skor Lighthouse Accessibility `≥ 90`. | Layout & touch target tercapai di Phase 02A |
| **Kredibilitas terjaga oleh konsistensi data** | 0 kontradiksi antara angka biaya, durasi program, dan nomor WhatsApp di seluruh halaman. | Menunggu konfirmasi stakeholder |
