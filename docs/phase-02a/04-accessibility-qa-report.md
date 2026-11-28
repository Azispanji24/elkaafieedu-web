# DOCUMENT 04 — ACCESSIBILITY QA REPORT
**Proyek:** El-Kaafie Center (`elkaafieedu.com`)  
**URL Uji:** `http://localhost:3000`  

---

## 1. Accessibility Issues Resolved

| Area | Temuan Phase 01 | Perbaikan Phase 02A | Hasil Verifikasi QA |
| :--- | :--- | :--- | :--- |
| **Heading `#pembina`** | `<h2>` terbaca kosong di *accessibility tree* karena span per huruf menggunakan `aria-hidden`. | Menambahkan `aria-label="RIZZALDY WIWAHA"` langsung pada tag `<h2>`. | **PASS** — Kedua `<h2>` di `#pembina` memiliki *accessible name* non-kosong. |
| **Gallery Lightbox Modal** | Tidak ada `role="dialog"`, tidak menutup dengan `Escape`, tidak memindahkan/mengembalikan fokus. | Menambahkan `role="dialog"`, `aria-modal="true"`, `aria-label`, listener `Escape` + panah kiri/kanan, fokus ke tombol tutup, dan pengembalian fokus ke kartu galeri pemicu. | **PASS** — `Escape` menutup modal (`role="dialog"` count menjadi `0`) dan fokus kembali ke tombol pemicu. |
| **Article Reader Modal** | Tidak ada `role="dialog"`, tidak menutup dengan `Escape`, tidak mengembalikan fokus. | Menambahkan `role="dialog"`, `aria-modal="true"`, `aria-label`, listener `Escape`, fokus ke tombol tutup, dan pengembalian fokus ke tombol `"Baca Selengkapnya"`. | **PASS** — `Escape` menutup modal dan fokus kembali ke pemicu. |
| **Registration Modal** | Sudah punya `role="dialog"`, namun `Escape` belum menutup modal dan fokus tidak kembali ke tombol pemicu. | Menambahkan listener `Escape`, penguncian scroll body, `htmlFor`/`id` pada seluruh `<label>` & `<input>`, fokus masuk ke tombol tutup, dan pengembalian fokus saat ditutup. | **PASS** — `Escape` menutup modal dan fokus kembali ke pemicu. |
| **FAQ Accordion** | Tombol pertanyaan belum memiliki `aria-expanded` dan relasi panel. | Menambahkan `aria-expanded`, `aria-controls`, `id`, serta `role="region"` dan `aria-labelledby`. | **PASS** — Awal `["true","false","false","false","false"]`, berubah akurat saat diklik. |
| **Mobile Touch Targets** | Elemen kontrol mobile berukuran `16–37.6px`. | Ditingkatkan menjadi minimal `44px` (`min-h-[44px]` / `h-11 w-11`). | **PASS** — Terukur `44px` pada menu, tab program, kontrol timeline, filter galeri, dan tombol baca artikel. |

---

## 2. Remaining Limitations (Catatan Transparan)
- **Focus Trap Penuh di Dalam Modal:** Saat ini fokus otomatis masuk ke tombol tutup modal saat dibuka, menutup lewat `Escape`, dan kembali ke trigger saat ditutup; namun jika pengguna menekan `Tab` berulang kali di luar batas elemen modal, belum dipasang *strict focus-trap loop* (dapat ditambahkan jika diperlukan pada fase lanjutan).
- **Preferensi Reduced Motion:** Didukung secara native oleh `motion/react` (`useReducedMotion`) pada komponen `elias-author-hero.tsx`.
