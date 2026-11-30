#!/usr/bin/env python3
"""
El-Kaafie Center — Premium Client Presentation PDF Generator v2
Fix: background is drawn FIRST per page, then content on top.
"""

from pathlib import Path
from PIL import Image
from reportlab.pdfgen import canvas as rl_canvas
from reportlab.lib import colors
from reportlab.lib.units import inch

# ---------------------------------------------------------------------------
# PATHS
# ---------------------------------------------------------------------------
BASE_DIR = Path(__file__).parent
SCREENSHOTS = BASE_DIR / "screenshots_compressed"
OUTPUT_PDF = BASE_DIR / "El-Kaafie-Center-Website-Redesign-Presentation.pdf"

# ---------------------------------------------------------------------------
# BRAND COLORS
# ---------------------------------------------------------------------------
C_DARK   = colors.HexColor("#092E2A")
C_GREEN  = colors.HexColor("#0F4C45")
C_AMBER  = colors.HexColor("#D97706")
C_AMBER2 = colors.HexColor("#F59E0B")
C_CREAM  = colors.HexColor("#F6F4F0")
C_LIGHT  = colors.HexColor("#F8FAF9")
C_WHITE  = colors.white
C_TEAL   = colors.HexColor("#1D7A6F")
C_GOLD   = colors.HexColor("#B45309")
C_GREY   = colors.HexColor("#6B7280")
C_LGREY  = colors.HexColor("#D1D5DB")

# ---------------------------------------------------------------------------
# PAGE SIZE — 16:9 landscape (1280 x 720 pt equivalent)
# ---------------------------------------------------------------------------
PAGE_W = 13.33 * inch
PAGE_H = 7.5  * inch
MARGIN = 0.5  * inch
CONTENT_W = PAGE_W - 2 * MARGIN

# ---------------------------------------------------------------------------
# HELPERS
# ---------------------------------------------------------------------------
def ss(name: str):
    """Resolve screenshot path — try .jpg then .png."""
    stem = Path(name).stem
    for ext in (".jpg", ".png"):
        p = SCREENSHOTS / (stem + ext)
        if p.exists():
            return str(p)
    return None

def fit(img_path, max_w, max_h):
    """Return (w, h) that fits img into box preserving aspect ratio."""
    if not img_path:
        return max_w, max_h
    with Image.open(img_path) as im:
        iw, ih = im.size
    ratio = min(max_w / iw, max_h / ih)
    return iw * ratio, ih * ratio

def draw_img(c, path, x, y, max_w, max_h, label=None):
    """Draw image fitted into box, optionally with a label below."""
    if not path or not Path(path).exists():
        return
    iw, ih = fit(path, max_w, max_h)
    # Center horizontally within the max_w box
    ix = x + (max_w - iw) / 2
    iy = y
    c.drawImage(path, ix, iy, iw, ih, preserveAspectRatio=True, mask='auto')
    # Thin border
    c.setStrokeColor(C_LGREY)
    c.setLineWidth(0.5)
    c.rect(ix - 1, iy - 1, iw + 2, ih + 2, fill=0, stroke=1)
    if label:
        c.setFont("Helvetica", 7)
        c.setFillColor(C_GREY)
        c.drawCentredString(ix + iw / 2, iy - 0.16 * inch, label)

# ---------------------------------------------------------------------------
# PAGE BACKGROUND — called at START of each page
# ---------------------------------------------------------------------------
def bg(c, color):
    c.setFillColor(color)
    c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)

def bottom_bar(c):
    """Thin amber bar at bottom."""
    c.setFillColor(C_GREEN)
    c.rect(0, 0, PAGE_W, 0.07 * inch, fill=1, stroke=0)

def page_num(c, n, total):
    """Page number centered at bottom."""
    if n == 1:
        return
    c.setFont("Helvetica", 7)
    c.setFillColor(C_GREY)
    c.drawCentredString(PAGE_W / 2, 0.17 * inch, f"{n - 1}  /  {total - 1}")

def section_header(c, title, subtitle=None, dark=False):
    """Accent bar + big title + subtitle near top."""
    text_color = C_WHITE if dark else C_DARK
    sub_color  = C_AMBER2 if dark else C_TEAL
    y_bar  = PAGE_H - MARGIN - 0.05 * inch
    y_title = PAGE_H - MARGIN - 0.42 * inch
    y_sub  = PAGE_H - MARGIN - 0.65 * inch
    # amber accent bar
    c.setFillColor(C_AMBER)
    c.rect(MARGIN, y_bar, 0.4 * inch, 0.045 * inch, fill=1, stroke=0)
    # title
    c.setFont("Helvetica-Bold", 20)
    c.setFillColor(text_color)
    c.drawString(MARGIN, y_title, title)
    if subtitle:
        c.setFont("Helvetica", 9.5)
        c.setFillColor(sub_color)
        c.drawString(MARGIN, y_sub, subtitle)

TOTAL_PAGES = 16

# ---------------------------------------------------------------------------
# BUILD PDF
# ---------------------------------------------------------------------------
def build():
    print(f"Generating: {OUTPUT_PDF}")
    c = rl_canvas.Canvas(str(OUTPUT_PDF), pagesize=(PAGE_W, PAGE_H))
    pn = [1]  # mutable page counter

    def next_page():
        bottom_bar(c)
        page_num(c, pn[0], TOTAL_PAGES)
        c.showPage()
        pn[0] += 1

    # -------------------------------------------------------------------
    # PAGE 1 — COVER
    # -------------------------------------------------------------------
    bg(c, C_DARK)
    # Top & bottom amber stripes
    c.setFillColor(C_AMBER)
    c.rect(0, PAGE_H - 0.14 * inch, PAGE_W, 0.14 * inch, fill=1, stroke=0)
    c.rect(0, 0, PAGE_W, 0.14 * inch, fill=1, stroke=0)
    # Right panel (lighter green)
    c.setFillColor(C_GREEN)
    c.rect(PAGE_W * 0.58, 0.14 * inch, PAGE_W * 0.42, PAGE_H - 0.28 * inch, fill=1, stroke=0)
    # Homepage screenshot in right panel
    img = ss("01_homepage_desktop")
    if img:
        pw = PAGE_W * 0.39
        ph = PAGE_H - 0.9 * inch
        piw, pih = fit(img, pw, ph)
        pix = PAGE_W * 0.595 + (pw - piw) / 2
        piy = 0.45 * inch + (ph - pih) / 2
        c.drawImage(img, pix, piy, piw, pih, preserveAspectRatio=True, mask='auto')
        c.setStrokeColor(C_AMBER)
        c.setLineWidth(1.5)
        c.rect(pix - 3, piy - 3, piw + 6, pih + 6, fill=0, stroke=1)
    # Left text content
    lx = MARGIN
    c.setFont("Helvetica", 8)
    c.setFillColor(C_AMBER2)
    c.drawString(lx, PAGE_H * 0.83, "WEBSITE REDESIGN PRESENTATION  ·  2026")
    c.setStrokeColor(C_AMBER)
    c.setLineWidth(0.5)
    c.line(lx, PAGE_H * 0.81, PAGE_W * 0.52, PAGE_H * 0.81)
    c.setFont("Helvetica-Bold", 42)
    c.setFillColor(C_WHITE)
    c.drawString(lx, PAGE_H * 0.68, "El-Kaafie")
    c.drawString(lx, PAGE_H * 0.555, "Center")
    c.setFont("Helvetica", 11)
    c.setFillColor(C_AMBER2)
    c.drawString(lx, PAGE_H * 0.47, "Gerbang Resmi. Kuliah Timur Tengah.")
    c.setStrokeColor(colors.HexColor("#FFFFFF25"))
    c.line(lx, PAGE_H * 0.43, PAGE_W * 0.5, PAGE_H * 0.43)
    desc = [
        "Prototype Website Redesign",
        "Konsultan Pendidikan Timur Tengah — Mesir & Yordania",
        "Desain baru yang meningkatkan kepercayaan,",
        "keterbacaan, dan pengalaman calon mahasiswa.",
    ]
    c.setFont("Helvetica", 9)
    for i, line in enumerate(desc):
        c.setFillColor(colors.HexColor("#FFFFFFBB") if i == 0 else colors.HexColor("#FFFFFF88"))
        c.drawString(lx, PAGE_H * 0.38 - i * 0.165 * inch, line)
    c.setFont("Helvetica", 7)
    c.setFillColor(colors.HexColor("#FFFFFF55"))
    c.drawString(lx, 0.28 * inch, "Dokumen ini bersifat rahasia — hanya untuk keperluan presentasi klien  ·  elkaafie.com")
    next_page()

    # -------------------------------------------------------------------
    # PAGE 2 — PROJECT OVERVIEW
    # -------------------------------------------------------------------
    bg(c, C_CREAM)
    section_header(c, "Overview Proyek", "Tujuan, audiens, dan konteks redesign")

    cols = [
        ("Klien & Proyek", [
            "El-Kaafie Center — Konsultan Pendidikan Timur Tengah",
            "Redesign dari versi lama ke tampilan modern & profesional",
            "Live prototype: elkaafieedu-web.vercel.app",
        ]),
        ("Tujuan Redesign", [
            "Meningkatkan kepercayaan (trust) calon mahasiswa",
            "Mempermudah penemuan & perbandingan program",
            "Optimasi penuh untuk tampilan mobile",
            "Meningkatkan konversi: konsultasi & pendaftaran",
        ]),
        ("Target Audiens", [
            "Calon mahasiswa SMA/MA yang ingin ke Timur Tengah",
            "Orang tua yang mencari info biaya & jalur pendidikan",
            "Alumni & mitra yang butuh kontak cepat",
        ]),
        ("Teknologi", [
            "Next.js 16 · Tailwind CSS · Framer Motion · GSAP",
            "Deployment: Vercel",
            "Domain: elkaafieedu-web.vercel.app",
        ]),
    ]
    col_w = CONTENT_W / 2 - 0.2 * inch
    for idx, (title, items) in enumerate(cols):
        cx = MARGIN + (idx % 2) * (col_w + 0.4 * inch)
        cy = PAGE_H - 1.6 * inch - (idx // 2) * 2.0 * inch
        # box bg
        c.setFillColor(colors.HexColor("#0F4C4512"))
        c.roundRect(cx, cy - 1.6 * inch, col_w, 1.7 * inch, 6, fill=1, stroke=0)
        # accent top
        c.setFillColor(C_AMBER)
        c.rect(cx, cy + 0.1 * inch - 0.04 * inch, 0.3 * inch, 0.04 * inch, fill=1, stroke=0)
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(C_GREEN)
        c.drawString(cx + 0.15 * inch, cy - 0.18 * inch, title)
        c.setFont("Helvetica", 8.5)
        c.setFillColor(C_DARK)
        for i, item in enumerate(items):
            c.drawString(cx + 0.15 * inch, cy - 0.42 * inch - i * 0.21 * inch, "·  " + item)
    next_page()

    # -------------------------------------------------------------------
    # PAGE 3 — DESIGN DIRECTION
    # -------------------------------------------------------------------
    bg(c, C_CREAM)
    section_header(c, "Arah Desain", "Palet warna, tipografi & prinsip visual")

    # Color swatches
    swatches = [
        (C_DARK,   "#092E2A", "Primary Dark"),
        (C_GREEN,  "#0F4C45", "Brand Green"),
        (C_TEAL,   "#1D7A6F", "Mid Teal"),
        (C_AMBER,  "#D97706", "Accent Amber"),
        (C_AMBER2, "#F59E0B", "Light Amber"),
        (C_CREAM,  "#F6F4F0", "Warm Cream"),
        (C_WHITE,  "#FFFFFF", "White"),
    ]
    sw_w, sw_h = 0.9 * inch, 0.6 * inch
    sy = PAGE_H - 1.6 * inch
    for i, (clr, hex_, label) in enumerate(swatches):
        sx = MARGIN + i * (sw_w + 0.1 * inch)
        c.setFillColor(clr)
        c.roundRect(sx, sy - sw_h, sw_w, sw_h, 4, fill=1, stroke=0)
        if clr == C_WHITE or clr == C_CREAM:
            c.setStrokeColor(C_LGREY); c.setLineWidth(0.5)
            c.roundRect(sx, sy - sw_h, sw_w, sw_h, 4, fill=0, stroke=1)
        c.setFont("Helvetica-Bold", 7)
        c.setFillColor(C_DARK)
        c.drawCentredString(sx + sw_w / 2, sy - sw_h - 0.14 * inch, hex_)
        c.setFont("Helvetica", 6.5)
        c.drawCentredString(sx + sw_w / 2, sy - sw_h - 0.26 * inch, label)

    # Typography
    ty_y = PAGE_H - 2.8 * inch
    c.setFont("Helvetica-Bold", 10)
    c.setFillColor(C_GREEN)
    c.drawString(MARGIN, ty_y, "TIPOGRAFI")
    c.setFont("Helvetica-Bold", 22)
    c.setFillColor(C_DARK)
    c.drawString(MARGIN, ty_y - 0.35 * inch, "Plus Jakarta Sans — Sans Serif")
    c.setFont("Helvetica-Oblique", 18)
    c.setFillColor(C_AMBER)
    c.drawString(MARGIN, ty_y - 0.7 * inch, "Playfair Display — Serif Italic")
    c.setFont("Helvetica", 9)
    c.setFillColor(C_GREY)
    c.drawString(MARGIN, ty_y - 1.0 * inch, "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz")

    # Principles
    px = MARGIN + CONTENT_W * 0.5
    py = PAGE_H - 2.8 * inch
    c.setFont("Helvetica-Bold", 10)
    c.setFillColor(C_GREEN)
    c.drawString(px, py, "PRINSIP DESAIN")
    principles = [
        ("✦", "Liquid Glass", "Glassmorphism efek pada navbar & hero mobile"),
        ("✦", "Mobile-First", "Optimasi penuh untuk semua ukuran smartphone"),
        ("✦", "Editorial", "Layout split-panel ala majalah premium"),
        ("✦", "Motion Design", "Animasi halus dengan Framer Motion & GSAP"),
        ("✦", "Trust-Building", "Foto asli, testimoni nyata, data terverifikasi"),
    ]
    for i, (icon, title, desc) in enumerate(principles):
        iy = py - 0.3 * inch - i * 0.55 * inch
        c.setFont("Helvetica-Bold", 9)
        c.setFillColor(C_AMBER)
        c.drawString(px, iy, icon + "  " + title)
        c.setFont("Helvetica", 8.5)
        c.setFillColor(C_GREY)
        c.drawString(px + 0.15 * inch, iy - 0.19 * inch, desc)
    next_page()

    # -------------------------------------------------------------------
    # PAGE 4 — HOMEPAGE HERO
    # -------------------------------------------------------------------
    bg(c, C_LIGHT)
    section_header(c, "Homepage — Hero Section",
        "Animated mosaic foto · Liquid glass navbar · Floating UI cards")
    _two_col(c, ss("01_homepage_desktop"), ss("01_homepage_mobile"),
             "Desktop  1440 × 900", "Mobile  390 × 844")
    next_page()

    # -------------------------------------------------------------------
    # PAGE 5 — HOMEPAGE FEATURES
    # -------------------------------------------------------------------
    bg(c, C_CREAM)
    section_header(c, "Homepage — Fitur Utama",
        "6 komponen utama yang membangun pengalaman homepage")
    features = [
        ("Mosaic Hero", "Foto real mahasiswa dengan layout animated mosaic. Floating cards program muncul secara dinamis saat halaman dibuka."),
        ("Liquid Glass Navbar", "Navbar transparan dengan efek glassmorphism dan blur. Sticky saat scroll, dropdown program halus."),
        ("Editorial Split-Panel", "Dua kolom ala majalah — visual besar di kiri, deskripsi program di kanan. Mobile: accordion."),
        ("GSAP Gallery Strip", "Galeri foto miring 2 baris dengan animasi parallax saat scroll — efek visual premium."),
        ("Testimonial Carousel", "Staggered testimonial cards dengan animasi masuk yang halus dan data alumni nyata."),
        ("Registration Modal", "One-page modal: pilih program → isi nama → konfirmasi via WhatsApp. Semua dalam 1 flow."),
    ]
    col_w2 = CONTENT_W / 2 - 0.2 * inch
    for idx, (ftitle, fdesc) in enumerate(features):
        fcx = MARGIN + (idx % 2) * (col_w2 + 0.4 * inch)
        fcy = PAGE_H - 1.6 * inch - (idx // 2) * 1.7 * inch
        c.setFillColor(C_AMBER)
        c.circle(fcx + 0.08 * inch, fcy - 0.05 * inch, 0.055 * inch, fill=1, stroke=0)
        c.setFont("Helvetica-Bold", 10.5)
        c.setFillColor(C_DARK)
        c.drawString(fcx + 0.22 * inch, fcy - 0.08 * inch, ftitle)
        c.setFont("Helvetica", 8.5)
        c.setFillColor(C_GREY)
        # Simple word wrap
        words = fdesc.split()
        line, ly = "", fcy - 0.3 * inch
        for word in words:
            test = (line + " " + word).strip()
            if c.stringWidth(test, "Helvetica", 8.5) > col_w2 - 0.2 * inch:
                c.drawString(fcx + 0.22 * inch, ly, line)
                ly -= 0.17 * inch
                line = word
            else:
                line = test
        if line:
            c.drawString(fcx + 0.22 * inch, ly, line)
    next_page()

    # -------------------------------------------------------------------
    # PAGE 6 — PROGRAM OVERVIEW
    # -------------------------------------------------------------------
    bg(c, C_LIGHT)
    section_header(c, "Halaman Program",
        "Overview semua jalur · Perbandingan 4 program · Mobile accordion")
    _two_col(c, ss("02_program_desktop"), ss("02_program_mobile"),
             "Desktop  1440 × 900", "Mobile  390 × 844")
    next_page()

    # -------------------------------------------------------------------
    # PAGE 7 — PROGRAM DETAIL x4
    # -------------------------------------------------------------------
    bg(c, C_CREAM)
    section_header(c, "Detail Setiap Program",
        "Halaman khusus untuk masing-masing jalur pendidikan")
    quads = [
        (ss("03_persiapan_bahasa_desktop"), "Persiapan Bahasa Arab"),
        (ss("04_kuliah_alazhar_desktop"),   "Kuliah Al-Azhar, Mesir"),
        (ss("05_kuliah_yordania_desktop"),  "Kuliah Yordania"),
        (ss("06_mahad_alazhar_desktop"),    "Ma'had (SMA) Al-Azhar"),
    ]
    top = PAGE_H - 1.5 * inch
    gh  = top - 0.5 * inch
    cw  = CONTENT_W / 2 - 0.15 * inch
    ch  = gh / 2 - 0.15 * inch
    for idx, (img, label) in enumerate(quads):
        gx = MARGIN + (idx % 2) * (cw + 0.3 * inch)
        gy = top - (idx // 2 + 1) * ch - (idx // 2) * 0.3 * inch
        draw_img(c, img, gx, gy + 0.18 * inch, cw, ch - 0.18 * inch, label)
    next_page()

    # -------------------------------------------------------------------
    # PAGE 8 — TENTANG KAMI
    # -------------------------------------------------------------------
    bg(c, C_LIGHT)
    section_header(c, "Tentang Kami",
        "Leadership · Tim pembina · Galeri kegiatan · Mission statement")
    _two_col(c, ss("07_tentang_kami_desktop"), ss("07_tentang_kami_mobile"),
             "Desktop  1440 × 900", "Mobile  390 × 844")
    next_page()

    # -------------------------------------------------------------------
    # PAGE 9 — GALERI
    # -------------------------------------------------------------------
    bg(c, C_CREAM)
    section_header(c, "Galeri Dokumentasi",
        "Filter kategori · Photo grid · Lightbox viewer · Kegiatan nyata")
    _two_col(c, ss("08_galeri_desktop"), ss("08_galeri_mobile"),
             "Desktop  1440 × 900", "Mobile  390 × 844")
    next_page()

    # -------------------------------------------------------------------
    # PAGE 10 — ARTIKEL
    # -------------------------------------------------------------------
    bg(c, C_LIGHT)
    section_header(c, "Artikel & Informasi",
        "Article listing · Detail artikel · Konten edukasi calon mahasiswa")
    _two_col(c, ss("09_artikel_desktop"), ss("10_artikel_detail_desktop"),
             "Halaman Listing Artikel", "Halaman Detail Artikel")
    next_page()

    # -------------------------------------------------------------------
    # PAGE 11 — KONTAK
    # -------------------------------------------------------------------
    bg(c, C_CREAM)
    section_header(c, "Kontak & Konsultasi",
        "Info kontak · Form konsultasi · WhatsApp floating CTA")
    _two_col(c, ss("11_kontak_desktop"), ss("11_kontak_mobile"),
             "Desktop  1440 × 900", "Mobile  390 × 844")
    next_page()

    # -------------------------------------------------------------------
    # PAGE 12 — MOBILE EXPERIENCE (5 screens in a row)
    # -------------------------------------------------------------------
    bg(c, C_LIGHT)
    section_header(c, "Pengalaman Mobile",
        "Optimasi penuh untuk smartphone — 390 × 844  ·  Mobile-first design")
    mob_screens = [
        (ss("01_homepage_mobile"),    "Beranda"),
        (ss("02_program_mobile"),     "Program"),
        (ss("07_tentang_kami_mobile"),"Tentang Kami"),
        (ss("08_galeri_mobile"),      "Galeri"),
        (ss("11_kontak_mobile"),      "Kontak"),
    ]
    n = 5
    cell_w = CONTENT_W / n - 0.08 * inch
    avail_h = PAGE_H - 1.55 * inch - 0.5 * inch
    for idx, (img, label) in enumerate(mob_screens):
        mx = MARGIN + idx * (cell_w + 0.1 * inch)
        my = 0.45 * inch
        draw_img(c, img, mx, my, cell_w, avail_h, label)
    next_page()

    # -------------------------------------------------------------------
    # PAGE 13 — RESPONSIVE COMPARISON (2 pairs stacked)
    # -------------------------------------------------------------------
    bg(c, C_CREAM)
    section_header(c, "Desain Responsif",
        "Perbandingan desktop vs mobile — konsistensi di semua perangkat")
    pairs = [
        (ss("04_kuliah_alazhar_desktop"),  ss("04_kuliah_alazhar_mobile"),  "Kuliah Al-Azhar, Mesir"),
        (ss("05_kuliah_yordania_desktop"), ss("05_kuliah_yordania_mobile"), "Kuliah Yordania"),
    ]
    pair_h = (PAGE_H - 1.6 * inch - 0.4 * inch) / 2 - 0.1 * inch
    for ridx, (dp, mp, lbl) in enumerate(pairs):
        ry_top = PAGE_H - 1.55 * inch - ridx * (pair_h + 0.25 * inch)
        c.setFont("Helvetica-Bold", 9)
        c.setFillColor(C_GREEN)
        c.drawString(MARGIN, ry_top + 0.04 * inch, lbl)
        d_max_w = CONTENT_W * 0.70
        m_max_w = CONTENT_W * 0.25
        # desktop
        if dp and Path(dp).exists():
            dw, dh = fit(dp, d_max_w, pair_h - 0.15 * inch)
            dy = ry_top - dh
            c.drawImage(dp, MARGIN, dy, dw, dh, preserveAspectRatio=True, mask='auto')
            c.setStrokeColor(C_LGREY); c.setLineWidth(0.5)
            c.rect(MARGIN - 1, dy - 1, dw + 2, dh + 2, fill=0, stroke=1)
            c.setFont("Helvetica", 7); c.setFillColor(C_GREY)
            c.drawString(MARGIN, dy - 0.14 * inch, "Desktop")
        # mobile
        mx = MARGIN + CONTENT_W * 0.73
        if mp and Path(mp).exists():
            mw, mh = fit(mp, m_max_w, pair_h - 0.15 * inch)
            my = ry_top - mh
            c.drawImage(mp, mx, my, mw, mh, preserveAspectRatio=True, mask='auto')
            c.setStrokeColor(C_LGREY); c.setLineWidth(0.5)
            c.rect(mx - 1, my - 1, mw + 2, mh + 2, fill=0, stroke=1)
            c.setFont("Helvetica", 7); c.setFillColor(C_GREY)
            c.drawString(mx, my - 0.14 * inch, "Mobile")
    next_page()

    # -------------------------------------------------------------------
    # PAGE 14 — UX & INTERACTION
    # -------------------------------------------------------------------
    bg(c, C_LIGHT)
    section_header(c, "UX & Interaksi",
        "Fitur interaksi utama yang meningkatkan pengalaman pengguna")
    ux_items = [
        ("Navigasi", [
            "Liquid glass navbar — blur transparan, sticky scroll, dropdown program",
            "Mobile hamburger menu — smooth slide-in Framer Motion",
            "Breadcrumb — posisi halaman selalu jelas di setiap page",
        ]),
        ("Animasi & Motion", [
            "GSAP gallery strip — parallax 2 baris foto miring saat scroll",
            "Framer Motion stagger — section muncul bertahap dengan easing",
            "Mosaic hero — floating cards muncul sequential saat load",
        ]),
        ("Konversi & CTA", [
            "Registration Modal — pilih program → nama → WhatsApp dalam 1 flow",
            "WhatsApp floating button — CTA persisten di semua halaman",
            "'Daftar Program Sekarang' — CTA utama hero section",
        ]),
        ("Trust & Konten", [
            "Foto asli pembina & mahasiswa — tidak ada stock photo generik",
            "Testimonial stagger carousel — cerita nyata dari alumni",
            "Program detail — biaya transparan & syarat lengkap",
        ]),
    ]
    col_w3 = CONTENT_W / 2 - 0.2 * inch
    for idx, (cat, items) in enumerate(ux_items):
        ucx = MARGIN + (idx % 2) * (col_w3 + 0.4 * inch)
        ucy = PAGE_H - 1.6 * inch - (idx // 2) * 2.1 * inch
        c.setFillColor(C_GREEN)
        c.roundRect(ucx, ucy - 0.03 * inch, 0.06 * inch, 0.06 * inch, 2, fill=1, stroke=0)
        c.setFont("Helvetica-Bold", 10.5)
        c.setFillColor(C_DARK)
        c.drawString(ucx + 0.15 * inch, ucy, cat)
        c.setFont("Helvetica", 8.5)
        c.setFillColor(C_GREY)
        for i, item in enumerate(items):
            c.drawString(ucx + 0.15 * inch, ucy - 0.3 * inch - i * 0.22 * inch, "·  " + item)
    next_page()

    # -------------------------------------------------------------------
    # PAGE 15 — SITEMAP
    # -------------------------------------------------------------------
    bg(c, C_CREAM)
    section_header(c, "Struktur Website",
        "Peta lengkap halaman & navigasi — semua route yang tersedia")
    routes = [
        ("/ Beranda",        C_DARK,  ["Hero animasi mosaic foto", "Keunggulan & editorial", "GSAP gallery strip", "Testimonial carousel", "Artikel terbaru"]),
        ("/program",         C_GREEN, ["Program overview", "Perbandingan 4 jalur", "→ /persiapan-bahasa-arab", "→ /kuliah-al-azhar", "→ /kuliah-yordania", "→ /mahad-al-azhar"]),
        ("/tentang-kami",    C_TEAL,  ["Leadership section", "Tim pembina grid", "Galeri kegiatan", "Mission statement"]),
        ("/galeri",          C_AMBER, ["Filter kategori", "Photo grid", "Lightbox viewer"]),
        ("/artikel",         C_GOLD,  ["Article card listing", "→ /artikel/[slug]", "Detail artikel lengkap"]),
        ("/kontak",          C_GREY,  ["Info kontak lengkap", "Form konsultasi", "WhatsApp floating CTA"]),
    ]
    bw = (CONTENT_W - 0.4 * inch) / 3
    bh = 2.3 * inch
    gutter = 0.2 * inch
    top_y = PAGE_H - 1.5 * inch
    for idx, (title, clr, items) in enumerate(routes):
        col = idx % 3; row = idx // 3
        bx = MARGIN + col * (bw + gutter)
        by = top_y - row * (bh + gutter) - bh
        c.setFillColor(clr)
        c.roundRect(bx, by, bw, bh, 7, fill=1, stroke=0)
        c.setFont("Helvetica-Bold", 9.5)
        c.setFillColor(C_WHITE)
        c.drawString(bx + 0.18 * inch, by + bh - 0.32 * inch, title)
        c.setStrokeColor(colors.HexColor("#FFFFFF30"))
        c.setLineWidth(0.5)
        c.line(bx + 0.1 * inch, by + bh - 0.42 * inch, bx + bw - 0.1 * inch, by + bh - 0.42 * inch)
        c.setFont("Helvetica", 8)
        c.setFillColor(colors.HexColor("#FFFFFFCC"))
        for i, item in enumerate(items):
            c.drawString(bx + 0.18 * inch, by + bh - 0.62 * inch - i * 0.2 * inch, "·  " + item)
    next_page()

    # -------------------------------------------------------------------
    # PAGE 16 — CLOSING
    # -------------------------------------------------------------------
    bg(c, C_DARK)
    c.setFillColor(C_AMBER)
    c.rect(0, PAGE_H - 0.14 * inch, PAGE_W, 0.14 * inch, fill=1, stroke=0)
    c.rect(0, 0, PAGE_W, 0.14 * inch, fill=1, stroke=0)
    # Subtle circle decoration
    c.setFillColor(colors.HexColor("#0F4C4540"))
    c.circle(PAGE_W * 0.15, PAGE_H * 0.3, 1.5 * inch, fill=1, stroke=0)
    c.circle(PAGE_W * 0.85, PAGE_H * 0.7, 1.0 * inch, fill=1, stroke=0)
    # Content
    c.setFont("Helvetica", 9)
    c.setFillColor(C_AMBER2)
    c.drawCentredString(PAGE_W / 2, PAGE_H * 0.75, "NEXT STEP")
    c.setFont("Helvetica-Bold", 32)
    c.setFillColor(C_WHITE)
    c.drawCentredString(PAGE_W / 2, PAGE_H * 0.63, "Siap Melanjutkan ke")
    c.setFont("Helvetica-Bold", 32)
    c.setFillColor(C_AMBER2)
    c.drawCentredString(PAGE_W / 2, PAGE_H * 0.52, "Tahap Produksi?")
    c.setStrokeColor(colors.HexColor("#FFFFFF25"))
    c.setLineWidth(0.5)
    c.line(PAGE_W * 0.3, PAGE_H * 0.47, PAGE_W * 0.7, PAGE_H * 0.47)
    c.setFont("Helvetica", 10)
    c.setFillColor(colors.HexColor("#FFFFFFCC"))
    c.drawCentredString(PAGE_W / 2, PAGE_H * 0.41,
        "Hubungi Tim El-Kaafie Center untuk diskusi lebih lanjut")
    c.setFont("Helvetica-Bold", 11)
    c.setFillColor(C_AMBER2)
    c.drawCentredString(PAGE_W / 2, PAGE_H * 0.34, "elkaafieedu-web.vercel.app")
    c.setFont("Helvetica-Oblique", 10)
    c.setFillColor(colors.HexColor("#FFFFFF66"))
    c.drawCentredString(PAGE_W / 2, PAGE_H * 0.26, '"Gerbang Resmi. Kuliah Timur Tengah."')
    c.setFont("Helvetica", 7)
    c.setFillColor(colors.HexColor("#FFFFFF44"))
    c.drawCentredString(PAGE_W / 2, 0.28 * inch,
        "Dokumen ini bersifat rahasia — hanya untuk keperluan presentasi klien  ·  November 2026")
    next_page()

    # -------------------------------------------------------------------
    c.save()
    size_mb = OUTPUT_PDF.stat().st_size / 1024 / 1024
    print(f"✓ PDF saved: {OUTPUT_PDF}")
    print(f"  Pages : {TOTAL_PAGES}")
    print(f"  Size  : {size_mb:.2f} MB")


# ---------------------------------------------------------------------------
# TWO-COLUMN LAYOUT HELPER (desktop left, mobile right)
# ---------------------------------------------------------------------------
def _two_col(c, desktop_p, mobile_p, d_label, m_label):
    top_y = PAGE_H - 1.52 * inch
    avail_h = top_y - 0.5 * inch
    d_max_w = CONTENT_W * 0.70
    m_max_w = CONTENT_W * 0.26

    if desktop_p and Path(desktop_p).exists():
        dw, dh = fit(desktop_p, d_max_w, avail_h)
        dy = top_y - dh
        c.drawImage(desktop_p, MARGIN, dy, dw, dh, preserveAspectRatio=True, mask='auto')
        c.setStrokeColor(C_LGREY); c.setLineWidth(0.5)
        c.rect(MARGIN - 1, dy - 1, dw + 2, dh + 2, fill=0, stroke=1)
        c.setFont("Helvetica", 7.5); c.setFillColor(C_GREY)
        c.drawString(MARGIN, dy - 0.17 * inch, d_label)

    mx = MARGIN + CONTENT_W * 0.73
    if mobile_p and Path(mobile_p).exists():
        mw, mh = fit(mobile_p, m_max_w, avail_h)
        my = top_y - mh
        c.drawImage(mobile_p, mx, my, mw, mh, preserveAspectRatio=True, mask='auto')
        c.setStrokeColor(C_LGREY); c.setLineWidth(0.5)
        c.rect(mx - 1, my - 1, mw + 2, mh + 2, fill=0, stroke=1)
        c.setFont("Helvetica", 7.5); c.setFillColor(C_GREY)
        c.drawString(mx, my - 0.17 * inch, m_label)


if __name__ == "__main__":
    build()
