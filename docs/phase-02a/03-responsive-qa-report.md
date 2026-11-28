# DOCUMENT 03 — RESPONSIVE QA REPORT
**Proyek:** El-Kaafie Center (`elkaafieedu.com`)  
**URL Uji:** `http://localhost:3000`  

---

## 1. Tested Viewports & Results Summary

| Kategori | Viewport | Horizontal Overflow | `#pembina` Layout | Touch Target / Clearance | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `360 × 800` | 0 overflow (`body.width = 352px`) | Potret 20px di bawah `h2`; stempel rapi di pojok kanan atas | Semua tombol utama `≥ 44px` | **PASS** |
| **Mobile** | `375 × 812` | 0 overflow (`body.width = 367.2px`) | Tidak ada tumpang tindih | Semua tombol utama `≥ 44px` | **PASS** |
| **Mobile** | `390 × 844` | 0 overflow (`body.width = 382.4px`) | Potret 20px di bawah `h2`; surat & stempel terbaca jelas | Toggle menu `44×44px`, tabs/filter/baca `44px` | **PASS** |
| **Mobile** | `430 × 932` | 0 overflow (`body.width = 422.4px`) | Tidak ada tumpang tindih | Semua tombol utama `≥ 44px` | **PASS** |
| **Tablet** | `768 × 1024` | 0 overflow | Potret tersusun 20px di bawah `RIZZALDY WIWAHA`, 2 kolom bio/buku rapi | Navigasi & kartu seimbang | **PASS** |
| **Desktop** | `1280 × 800` | 0 overflow | Komposisi editorial penuh (jarak horizontal potret–buku `119.6px`) | Navbar penuh 1 baris | **PASS** |
| **Desktop** | `1440 × 900` | 0 overflow (`0` console errors) | Komposisi editorial penuh; buku 3D terbuka rapi | Floating WA (`y=836..880`) tidak menimpa alamat (`y=651..711`) maupun copyright (`y=788..804`) | **PASS** |

---

## 2. Issues Found During QA & Resolution
1. **Lingkaran `"BUKA"` saat klik buku 3D di `1440×900`:** Selama QA ditemukan bahwa jika pointer tetap diam tepat setelah mengklik buku 3D, lingkaran `"BUKA"` masih terlihat sesaat hingga pointer digerakkan karena `InkCursor` hanya mendengar `pointermove`. **Sudah diperbaiki** dengan menambahkan event listener `click` pada `InkCursor` di `elias-author-hero.tsx`.
2. **Aborted `_next/image` saat lompat scroll cepat:** Saat pengujian melompat mendadak ke dasar halaman, 5 gambar galeri lazy-loaded dibatalkan (`net::ERR_ABORTED`) oleh browser; pada alur navigasi normal di `1440×900`, seluruh network request sukses (`0` error).

---

## 3. Captured QA Evidence (Screenshots)
- Mobile `#pembina` (`390×844`): `C:\Users\Azis panji Gumilang\.gemini\antigravity\brain\c9e695b7-afe4-46f8-a25a-6b1f419c051d\browser_sandbox\screenshots\step_10_shot_1.png` & `step_10_shot_2.png`
- Tablet `#pembina` (`768×1024`): `step_18_shot_1.png`
- Desktop `#pembina` (`1280×800`): `step_18_shot_2.png`
- Footer & Floating WA clearance (`1440×900`): `step_14_shot_1.png`
- Open 3D Book unobstructed (`1440×900`): `step_18_shot_3.png`
