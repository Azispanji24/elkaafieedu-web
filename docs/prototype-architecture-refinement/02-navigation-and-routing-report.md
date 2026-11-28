# 02 — Navigation & Routing Report

**Project:** El-Kaafie Center (`elkaafieedu-web`)

---

## 1. Navbar Changes (`src/components/SiteNavbar.tsx`)
The existing 21st.dev floating pill navbar design (frosted glass pill, logo placement, magnetic `framer-motion` hover pill, live WhatsApp status badge, `Daftar Sekarang` CTA button, and mobile frosted-glass drawer) was extracted into a shared `SiteNavbar` component used across both `/` and all dedicated pages via `SiteShell`.

### Updated Top-Level Menu
1. **Beranda** → `/`
2. **Program** → `/program` (with accessible dropdown toggle)
3. **Tentang Kami** → `/tentang-kami`
4. **Galeri** → `/galeri`
5. **Artikel** → `/artikel`
6. **Kontak** → `/kontak`
7. **Daftar Sekarang** → Opens `RegistrationModal` (available on every page)

## 2. Program Dropdown Behavior
- **Desktop:** Hovering or clicking the `Program` chevron opens a rounded glassmorphic dropdown menu (`role="menu"`) containing:
  - `Semua Program` → `/program`
  - `Kelas Persiapan Bahasa Arab` → `/program/persiapan-bahasa-arab`
  - `Program Kuliah Al-Azhar` → `/program/kuliah-al-azhar`
  - `Program Kuliah Yordania` → `/program/kuliah-yordania`
  - `Program Ma'had Al-Azhar` → `/program/mahad-al-azhar`
- **Keyboard & Accessibility:** Supports `Escape` to close, click-outside dismissal, `aria-expanded`, and `aria-haspopup="menu"`.
- **Mobile:** Inside the mobile glass drawer, `Program` includes an expandable accordion toggle revealing all 5 program routes with `>= 44px` touch targets.

## 3. Homepage Preview & Footer Routing
- **ProgramShowcase (`/`):** Added `Pelajari Program` → `/program/[slug]` and `Lihat Semua Program & Rincian Lengkap` → `/program`.
- **Gallery Preview (`/`):** Added `Lihat Semua Galeri` → `/galeri`.
- **Pembina Preview (`/`):** Added `Pelajari Profil & Tim Lengkap` → `/tentang-kami` and `Lihat semua 4 program & biaya` → `/program`.
- **ArticlesSection (`/`):** Card CTAs `Baca Selengkapnya` → `/artikel/[slug]` and header CTA `Lihat Semua Artikel` → `/artikel`.
- **Footer (`src/components/Footer.tsx`):** Updated all `Tautan Cepat` and `Program Utama` links from `#hash` anchors to Next.js `<Link>` routes.
