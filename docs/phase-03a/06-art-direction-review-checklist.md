# 06 — ART DIRECTION REVIEW CHECKLIST
**Proyek:** Redesign Website El-Kaafie Center (`elkaafieedu.com`)  
**Penggunaan:** Digunakan sebagai *quality gate* saat mengerjakan Phase 03B (Wireframe) dan Phase 03C (UI Refinement / Subpages).

---

## Checklist Verifikasi Visual & Pengalaman Pengguna

### 1. Identitas & Konsistensi Warna
- [ ] Warna primer menggunakan `#0F4C45` (selaras logo), latar `#F8FAF9`, blok gelap `#092E2A`, dan aksen `#F59E0B` / `#D97706`.
- [ ] Tidak ada warna baru di luar palet (misal biru tua atau kuning neon yang bertabrakan dengan logo).
- [ ] Rasio kontras teks memenuhi standar keterbacaan (`≥ 4.5:1` untuk teks normal, `≥ 3:1` untuk teks besar).

### 2. Tipografi & Hierarki
- [ ] `Plus Jakarta Sans` digunakan untuk seluruh UI, tabel, tombol, dan paragraf.
- [ ] `Playfair Display (italic)` hanya digunakan secara selektif pada aksen judul utama.
- [ ] Seluruh informasi biaya, jadwal, dan syarat tampil sebagai teks HTML (bukan poster gambar).

### 3. Komposisi, Responsivitas & Aset
- [ ] Seluruh foto berasal dari aset resmi El-Kaafie Center (`public/images/`) dengan rasio seragam.
- [ ] Tidak ada teks di atas gambar tanpa *gradient overlay* yang memadai.
- [ ] Pada mobile (`360–430px`), tidak ada elemen bertumpuk, terpotong, atau horizontal overflow.
- [ ] Seluruh tombol, tab, dan filter memiliki area sentuh minimal `44×44px`.

### 4. Interaksi & Konversi
- [ ] Setiap animasi memiliki fungsi UX yang jelas dan mendukung `prefers-reduced-motion`.
- [ ] CTA `Daftar Sekarang` dan `Konsultasi WA` terlihat jelas tanpa saling bersaing.
- [ ] Data yang masih berstatus `CONFLICT` atau `PENDING` tidak dipublikasikan sebagai fakta final sebelum konfirmasi stakeholder.
