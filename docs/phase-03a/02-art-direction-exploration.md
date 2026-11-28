# 02 — ART DIRECTION EXPLORATION (3 DISTINCT DIRECTIONS)
**Proyek:** Redesign Website El-Kaafie Center (`elkaafieedu.com`)  

---

## DIRECTION A — MODERN INSTITUTIONAL ("Academic Heritage")

### A. Concept
- **Design Concept:** Menempatkan El-Kaafie Center sebagai **institusi konsultan pendidikan internasional yang terstruktur, mapan, dan berwibawa**—menggabungkan ketegasan grid modular ala lembaga kebudayaan global (*Goethe-Institut*) dengan kehangatan warna hijau-emas identitas El-Kaafie.
- **Core Visual Metaphor:** *The Modern Madrasah Ledger* — keteraturan kitab akademik yang disusun dalam blok-blok modular bersih, garis pemisah tipis presisi, dan ruang putih yang lapang.
- **Personality & Positioning:** Berwibawa, terpercaya, sistematis, dan tahan lama (*timeless*).
- **Emotional Response:** Ketenangan dan keyakinan penuh bagi orang tua/wali bahwa lembaga ini dikelola secara profesional.

### B. Color Strategy
- **Primary:** Deep Emerald Teal (`#0F4C45`) — selaras langsung dengan warna logo El-Kaafie, melambangkan keteduhan keilmuan Islam dan stabilitas.
- **Secondary:** Dark Forest Slate (`#092E2A`) — digunakan untuk section kontras tinggi (Profil Pembina / Footer) guna memisahkan segmen narasi.
- **Neutral:** Crisp Warm White (`#FFFFFF`), Stone Canvas (`#F7F8F7`), Charcoal Ink (`#112220`), Muted Slate (`#546663`).
- **Accent:** Burnished Amber Gold (`#D97706`) — hanya untuk CTA sekunder, badge status, dan indikator angka penting.
- **Contrast Strategy:** Rasio kontras minimal `7:1` pada seluruh teks utama; menghindari teks tipis di atas foto tanpa *overlay* solid/gradasi gelap.

### C. Typography Strategy
- **Display & Headings:** **Plus Jakarta Sans (700/800)** — geometris, tegas, mudah dibaca di segala ukuran layar, dengan sentuhan **Playfair Display (600 Italic)** secara terbatas untuk 1–2 kata penekanan (*"Al-Azhar Mesir"*).
- **Body & UI:** **Plus Jakarta Sans (400/500)** — keterbacaan optimal untuk rincian biaya, syarat dokumen, dan tabel perbandingan.
- **Arabic Considerations:** Jika kelak menampilkan istilah/kutipan Arab (*Al-Azhar*, *Markaz Tathwir*), gunakan **Amiri** atau **IBM Plex Sans Arabic** dengan `line-height` longgar (`1.8`).

### D. Layout Philosophy
- **Grid & Width:** 12-kolom presisi dengan `max-w-6xl` (`1152px`), margin luar konsisten, dan garis batas tipis (`1px solid rgba(15,76,69,0.12)`) untuk memisahkan modul.
- **Section Rhythm:** Ritme bergantian antara kanvas putih, blok abu-hangat lembut, dan 1–2 blok gelap berwibawa.
- **Mobile Philosophy:** *Strict single-column stack* dengan kartu berbatas jelas dan jarak vertikal seragam (`py-16`).

### E. Photography & Image Direction
- **Style & Treatment:** Foto dokumentasi asli dibingkai dalam rasio seragam (`4:3` dan `16:9`) dengan sudut membulat moderat (`rounded-2xl`), *color grading* netral-hangat agar foto WhatsApp lapangan tampak konsisten.
- **Subject Positioning:** Foto keberangkatan bandara dan kelas tatap muka ditempatkan berdampingan dengan data faktual sebagai *visual proof*.

### F. UI Component Personality
- **Navigation:** Sticky bar bersih (*floating pill* atau *full-width crisp bar*) dengan garis bawah aktif yang presisi.
- **Buttons:** Pill solid `#0F4C45` untuk Primary CTA, outline tegas untuk Secondary CTA.
- **Program Cards & FAQ:** Kartu terstruktur dengan border tipis, badge negara, dan tabel/daftar ikon rapi.

### G. Motion & Interaction
- **Purposeful Motion:** Transisi tab (`200ms ease-out`), fade-in ringan saat elemen masuk layar (sekali saja, tanpa geser horizontal yang memotong teks), dan pembukaan accordion yang halus.
- **Essential vs Optional:** Transisi tab & modal adalah esensial; marquee bersifat opsional.
- **Mobile & Reduced Motion:** Nonaktifkan efek hover kompleks di layar sentuh; hormati `prefers-reduced-motion` secara penuh.

### H. Strengths & Risks
- **Strengths:** Paling kuat membangun kepercayaan orang tua, sangat mudah dipelihara, minim risiko bug layout lintas perangkat.
- **Risks:** Jika kurang berhati-hati dalam *art direction* foto dan tipografi aksen, dapat terasa terlalu formal atau kaku bagi calon santri muda.

---

## DIRECTION B — EDITORIAL & CULTURAL ("Kairo & Nusantara Journal")

### A. Concept
- **Design Concept:** Memperlakukan perjalanan studi ke Mesir dan Yordania sebagai **kisah intelektual dan budaya yang inspiratif**, layaknya publikasi editorial (*monograph / journal*) dengan komposisi tipografi besar dan potret manusia yang menonjol.
- **Core Visual Metaphor:** *The Scholar's Monograph* — halaman buku cetak modern dengan kertas krem hangat, tipografi serif-display berkarakter, dan detail seperti stempel/catatan pinggir (sejalan dengan komponen *Elias Author Hero*).
- **Personality & Positioning:** Berbudaya, reflektif, humanis, dan penuh aspirasi keilmuan.

### B. Color Strategy
- **Primary:** Deep Ink Charcoal (`#141E1C`) & Heritage Teal (`#0F4C45`).
- **Background:** Warm Parchment / Ivory Paper (`#F6F4F0`) dan Cream Surface (`#EFECE4`).
- **Accent:** Terracotta / Saffron (`#C85A17` / `#D97706`) yang terinspirasi warna pasir Kairo dan aksen matahari logo El-Kaafie.
- **Contrast Strategy:** Teks tinta gelap di atas kertas krem hangat untuk kenyamanan membaca jangka panjang (*long-form reading*).

### C. Typography Strategy
- **Display:** **Playfair Display** atau **Cormorant Garamond** berukuran besar dengan kontras tebal-tipis yang elegan.
- **Body & UI:** **Plus Jakarta Sans** atau **Figtree** untuk menjaga kejernihan komponen interaktif (tab, form, harga).
- **Mono Accent:** **IBM Plex Mono** untuk label metadata (*Tahap 01*, *Batch*, *Tanggal Artikel*).

### D. Layout Philosophy
- **Grid & Width:** Grid asimetris (`5:7` atau `4:8`) pada desktop dengan ruang kosong luas (*generous whitespace*) untuk menonjolkan potret dan kutipan.
- **Mobile Philosophy:** Harus berhati-hati menyederhanakan komposisi asimetris menjadi tumpukan vertikal bersih (seperti pelajaran dari Phase 02A pada `#pembina`).

### E. Photography & Image Direction
- **Treatment:** Potret tokoh (*Dr. Rizzaldy*), arsitektur Al-Azhar, dan momen santri di Kairo tampil besar sebagai penggerak cerita, dengan perlakuan *duotone* halus atau bingkai editorial.

### F. UI Component Personality
- **Buttons:** Pill beroutline tinta dengan lingkaran panah aksen yang terisi halus saat di-hover.
- **Content Cards:** Kartu artikel menyerupai majalah dengan tanggal mono dan kutipan menonjol.

### G. Motion & Interaction
- **Motion:** *Masked text reveal* pada judul utama, buku 3D interaktif pada profil pembina, dan *typewriter note* untuk pesan pembina.
- **Mobile & Reduced Motion:** Efek *cursor spotlight* dan buku 3D disederhanakan pada mobile agar keterbacaan tidak terganggu.

### H. Strengths & Risks
- **Strengths:** Sangat berkarakter, membedakan El-Kaafie secara telak dari kompetitor konsultan studi yang generik.
- **Risks:** Kompleksitas responsivitas tinggi di layar HP sempit; jika berlebihan, calon santri yang hanya ingin cepat melihat harga dan syarat dokumen bisa merasa harus "membaca terlalu banyak" sebelum bertindak.

---

## DIRECTION C — CONTEMPORARY EDUCATIONAL EXPERIENCE ("Guided Campus Companion")

### A. Concept
- **Design Concept:** Menghadirkan pengalaman digital yang **ramah, interaktif, dan berpusat pada siswa (*student-centered*)**—membimbing calon santri selangkah demi selangkah dari kebingungan awal hingga siap mendaftar, terinspirasi oleh kejelasan *EF Education First* dan *Markaz Mehira* namun dengan sentuhan modern yang bersih.
- **Core Visual Metaphor:** *The Interactive Study Compass* — antarmuka yang memandu pilihan (pemilih jalur, perbandingan instan, kartu langkah interaktif).

### B. Color Strategy
- **Primary:** Vibrant Academic Teal (`#0F5E55`) dan Deep Emerald (`#0B3B35`).
- **Secondary / Surface:** Cool Alabaster (`#F8FAF9`) dengan kartu putih bersih (`#FFFFFF`) dan aksen lembut Mint Tint (`#E6F2F0`).
- **Accent:** Warm Sun Gold (`#F59E0B`) khusus untuk penanda pilihan populer dan tombol konversi.

### C. Typography Strategy
- **Display & Headings:** **Plus Jakarta Sans (800)** dengan *tracking* rapat yang terasa modern dan energik bagi generasi muda (usia SMA/pesantren).
- **Body & UI:** **Plus Jakarta Sans (400/500)** — bersih, ringkas, dan berorientasi pemindaian cepat (*scannability*).

### D. Layout Philosophy
- **Grid & Width:** Bento-grid terstruktur dan kartu interaktif yang memudahkan perbandingan cepat (*side-by-side comparison*).
- **Section Rhythm:** Setiap section langsung menjawab satu pertanyaan spesifik dengan komponen interaktif (Tab, Stepper, Filter, Accordion).
- **Mobile Philosophy:** Sangat ramah layar sentuh dengan pill-pill pilihan besar (`44px+`) dan alur vertikal ringkas.

### E. Photography & Image Direction
- **Treatment:** Foto kegiatan kelas online, foto santri tersenyum saat pelepasan bandara, dan foto kampus Al-Azhar/Yordania dipotong rapi dengan *badge* konteks (*"Kelas Daring"*, *"99% Kelulusan"*).

### F. UI Component Personality
- **Navigation:** Floating pill navbar yang ringan dan persisten.
- **Program Cards & Selection:** Tab + matriks perbandingan + tombol daftar spesifik per jalur.
- **Forms:** Modal 2-langkah yang terasa ringan dan cepat.

### G. Motion & Interaction
- **Motion:** Sliding pill indicator (`layoutId`), transisi kartu halus, progress bar pada stepper 7 tahap, dan micro-feedback pada tombol.
- **Mobile & Reduced Motion:** Seluruh interaksi berbasis klik/tap bekerja identik di desktop maupun mobile.

### H. Strengths & Risks
- **Strengths:** Paling mudah digunakan oleh calon santri dan masyarakat awam, sangat kuat untuk *program discovery* dan konversi, serta sangat adaptif di mobile.
- **Risks:** Jika tidak dikawal oleh tipografi dan foto autentik, berisiko terlihat terlalu mirip produk teknologi/SaaS umum dan kehilangan nuansa wibawa lembaga pendidikan Islam.
