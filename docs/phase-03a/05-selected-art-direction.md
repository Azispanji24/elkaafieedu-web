# 05 — SELECTED ART DIRECTION: "GUIDED ACADEMIC HERITAGE"
**Proyek:** Redesign Website El-Kaafie Center (`elkaafieedu.com`)  
**Arah Terpilih:** Hybrid **Direction C (Core UX & Interactive Discovery)** + **Direction A (Institutional Trust & Structure)** + **Direction B (Editorial Accents on Hero & Leadership)**

---

## 1. Aturan Visual yang Wajib Dijaga di Phase 03B & 03C

### A. Sistem Warna (*Color Tokens*)
- **Canvas Utama:** `#F8FAF9` (*Cool-Warm Alabaster*) dengan tekstur *dot-grid* halus (`rgba(15, 76, 69, 0.12)`).
- **Surface Kartu:** `#FFFFFF` (border `1px solid rgba(15, 76, 69, 0.12)`).
- **Primary Brand:** `#0F4C45` (*El-Kaafie Emerald Teal*) untuk tombol utama, tab aktif, dan penekanan identitas.
- **Dark Contrast Surface:** `#092E2A` (*Deep Forest Slate*) untuk Marquee, Kartu Testimoni, dan Footer.
- **Editorial Paper Surface (Khusus `#pembina`):** `#F6F4F0` (*Warm Parchment*) untuk menjaga kontras hangat pada bagian *Elias Spotlight*.
- **Accent:** `#F59E0B` / `#D97706` (*Academic Amber Gold*) khusus untuk badge prioritas, rating, ikon sorotan, dan CTA sekunder.
- **Teks:** `#0F2421` (utama) dan `#0F2421/70–75` (sekunder).

### B. Sistem Tipografi
- **UI, Headings & Body:** `Plus Jakarta Sans` (400, 500, 600, 700, 800) untuk kejelasan maksimal pada data biaya, syarat, dan navigasi.
- **Editorial Accent:** `Playfair Display` (600 Italic) **hanya** untuk 1–2 frasa penekanan di judul utama (`<h1>` & `<h2>`), bukan untuk teks paragraf atau tombol.

### C. Tata Letak & Ritme (*Layout & Rhythm*)
- **Container:** `max-w-6xl` (`1152px`) dengan padding horizontal konsisten (`px-4 sm:px-6`).
- **Spacing:** Jarak antarsection `py-20 sm:py-24` agar halaman terasa lapang dan tidak sesak.
- **Mobile Rule:** Di bawah `1024px`, dilarang menggunakan posisi `absolute` yang berpotensi menutupi teks; semua elemen tersusun vertikal dengan area sentuh minimal `44×44px`.

### D. Aturan Fotografi & Aset
- Hanya menggunakan aset foto asli El-Kaafie Center (`public/images/gallery/`, potret pembina, logo transparan).
- Tidak boleh menampilkan poster promosi bergambar sebagai pengganti teks HTML informasi program.
- Semua foto dalam grid harus menggunakan `object-cover` dengan rasio seragam (`4:3` atau `16:9`) dan kontras teks aman (jika ada teks di atas foto, wajib memakai *gradient scrim* gelap).

### E. Aturan Gerak (*Motion Rules*)
- Animasi hanya berfungsi untuk memperjelas transisi status (pergantian tab, pembukaan modal, accordion, stepper) dan menghormati `prefers-reduced-motion`.
- Dilarang memakai animasi *slide-in* horizontal yang dapat memotong teks di tepi layar.
