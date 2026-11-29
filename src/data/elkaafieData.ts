export interface ProgramItem {
  id: string;
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  country: "Mesir" | "Yordania" | "Online (Indonesia)";
  price: string;
  priceNote: string;
  duration: string;
  description: string;
  highlights: string[];
  includesTitle: string;
  includes: string[];
  image: string;
}

export interface SelectionStep {
  step: number;
  title: string;
  shortLabel: string;
  description: string;
  tag: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credential: string;
  bio: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Kelas Persiapan Bahasa"
    | "Tahdid Mustawa"
    | "Dauroh Lughowy"
    | "Hadatsah Muadalah"
    | "Keberangkatan Al-Azhar";
  image: string;
  caption: string;
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  content: string[];
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CONTACT_INFO = {
  brandName: "El-Kaafie Center",
  tagline: "Konsultan Pendidikan Timur Tengah",
  whatsappPrimary: "6281227593377",
  whatsappPrimaryDisplay: "0812-2759-3377",
  whatsappSecondary: "6289531325206",
  whatsappSecondaryDisplay: "0895-3132-5206",
  emailPrimary: "elkaafieedu@gmail.com",
  emailAcademic: "rizzaldy.satria.wiwaha@uinsgd.ac.id",
  address: "Jalan Adipati Agung, Kelurahan Baleendah, Kabupaten Bandung, Jawa Barat",
  googleFormUrl: "https://forms.gle/XpnURjMouEu25k4w6",
};

export const HERO_STATS = [
  { value: "99%", label: "Kelulusan Hadatsah Muadalah", note: "Peserta bimbingan Al-Azhar" },
  { value: "100%", label: "Kurikulum Markaz Tathwir", note: "Kitab standar resmi Mesir" },
  { value: "2 Negara", label: "Tujuan Studi Utama", note: "Mesir (Al-Azhar) & Yordania" },
  { value: "4 Program", label: "Jalur Pembinaan", note: "Bahasa, S1 & Ma'had SMA" },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: "persiapan-bahasa",
    slug: "persiapan-bahasa-arab",
    badge: "Paling Diminati",
    title: "Kelas Persiapan Bahasa Arab",
    subtitle: "Persiapan Ujian Tahdid Mustawa & Masuk Universitas Al-Azhar Kairo",
    country: "Online (Indonesia)",
    price: "Rp 400.000",
    priceNote: "Per Bulan / Level",
    duration: "3–4 Bulan • 4 Pertemuan / Pekan (Online via Zoom & Google Meet)",
    description:
      "Program intensif yang dirancang khusus bagi siswa dan santri untuk menghadapi Ujian Tahdid Mustawa Markaz Tathwir sebagai pintu masuk resmi kuliah di Universitas Al-Azhar Mesir.",
    highlights: [
      "Sistem pembelajaran 100% online via Zoom & Google Meet, fleksibel dari mana saja",
      "Mengadopsi kurikulum dan kitab standar asli dari Markaz Tathwir Mesir",
      "Materi ujian dan bank soal terbaru beserta bedah pola soal Tahdid Mustawa",
      "Free konsultasi jalur masuk sampai menuju Universitas Al-Azhar Cairo",
    ],
    includesTitle: "Cakupan Pembinaan",
    includes: [
      "Kelas Bahasa Arab Intensif 4x per pekan",
      "Modul & kitab standar Markaz Tathwir",
      "Simulasi & tryout berkala Tahdid Mustawa",
      "Evaluasi langsung oleh pengajar alumni Timur Tengah",
      "Pendampingan konsultasi pemberkasan awal",
    ],
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-10.jpeg",
  },
  {
    id: "keberangkatan-al-azhar",
    slug: "kuliah-al-azhar",
    badge: "Pendampingan Penuh",
    title: "Program Keberangkatan Al-Azhar",
    subtitle: "Pengurusan Berkas, Visa, Tiket hingga Penjemputan & Asrama di Kairo",
    country: "Mesir",
    price: "Rp 17.000.000",
    priceNote: "Paket Lengkap (Setelah Lulus Tes)",
    duration: "Pra-Keberangkatan di Indonesia s.d. 1 Bulan Pertama di Kairo",
    description:
      "Layanan pendampingan menyeluruh bagi calon mahasiswa yang telah dinyatakan lulus tes Al-Azhar agar proses administrasi, keberangkatan, dan adaptasi awal di Kairo berjalan aman dan terarah.",
    highlights: [
      "Penerjemahan & legalisasi berkas-berkas syarat masuk Universitas Al-Azhar",
      "Pengurusan pemberkasan OIAA dan pendaftaran resmi Universitas Al-Azhar Kairo",
      "Pengurusan visa di Kedubes Mesir Jakarta & tiket pesawat Jakarta–Kairo",
      "Pendampingan di Bandara Soetta, penjemputan Bandara Kairo, dan penyediaan tempat tinggal",
    ],
    includesTitle: "Rincian Fasilitas Paket",
    includes: [
      "Penerjemahan berkas syarat masuk Al-Azhar",
      "Pemberkasan OIAA & pendaftaran Universitas Al-Azhar Kairo",
      "Pengurusan visa di Kedubes Mesir Jakarta",
      "Tiket pesawat Jakarta – Kairo",
      "Handling bandara Soetta & penjemputan di Bandara Kairo",
      "Pencarian rumah / apartemen & biaya sewa 1 bulan pertama",
      "Pendampingan & asistensi di Mesir + iuran pangkal PPMI",
      "Seragam resmi El-Kaafie Center",
    ],
    image: "/images/gallery/IMG-20251020-WA0031-scaled.jpg",
  },
  {
    id: "kuliah-yordania",
    slug: "kuliah-yordania",
    badge: "Tanpa Tes Masuk",
    title: "Program Kuliah di Yordania",
    subtitle: "Jalur Langsung Tanpa Tes • Pembukaan 2 Kali dalam Setahun",
    country: "Yordania",
    price: "Rp 26.700.000",
    priceNote: "Total Biaya Proses Keberangkatan",
    duration: "Pembukaan 2x Setahun • Sistem SKS & Semester Pendek (< 4 Tahun)",
    description:
      "Solusi studi S1 di kampus-kampus terkemuka Yordania dengan sistem perkuliahan SKS modern, kesempatan talaqqi bersanad, kemudahan visa umrah, serta lingkungan sejarah Islam yang kaya.",
    highlights: [
      "Langsung berangkat tanpa tes seleksi masuk, pembukaan pendaftaran 2x setahun",
      "Sistem SKS & semester pendek musim panas (bisa lulus kurang dari 4 tahun)",
      "Kesempatan talaqqi keislaman & sanad Al-Qur'an serta kemudahan visa umrah",
      "Dokumen wajib: Paspor asli, FC ijazah & transkrip legalisir, akte lahir, pas foto 4x6",
    ],
    includesTitle: "Rincian Fasilitas Paket",
    includes: [
      "Visa masuk Yordania & asuransi penerbangan internasional",
      "Tiket internasional Jakarta – Amman (Yordania)",
      "Pembekalan pra-keberangkatan & seragam keberangkatan",
      "Pendampingan keberangkatan & penjemputan menuju kota tujuan",
      "Penyetaraan ijazah & legalisasi dokumen di Kementerian Yordania",
      "Pendampingan administrasi Universitas & iuran HPMI (Ormaba)",
      "Uang sewa tempat tinggal 1 bulan pertama di Yordania",
    ],
    image: "/images/gallery/ju.jpg",
  },
  {
    id: "mahad-al-azhar",
    slug: "mahad-al-azhar",
    badge: "Full Beasiswa",
    title: "Ma'had (SMA) Al-Azhar Kairo",
    subtitle: "Sekolah Formal Setingkat SMP–SMA di Bawah Lembaga Al-Azhar Mesir",
    country: "Mesir",
    price: "Full Beasiswa",
    priceNote: "Gratis Biaya Pendidikan di Al-Azhar",
    duration: "Jalur Akselerasi Persiapan Langsung Masuk S1 Al-Azhar Tanpa Tes",
    description:
      "Program pembinaan dan pengurusan pendaftaran Ma'had Al-Azhar Kairo—sekolah formal di bawah Al-Azhar yang mempersiapkan pelajar Indonesia langsung menuju S1 Universitas Al-Azhar tanpa tes.",
    highlights: [
      "Diajar langsung oleh ulama tingkat dunia & bahasa Arab bersama native",
      "Gratis seluruh biaya pendidikan di Al-Azhar Kairo dengan biaya hidup terjangkau",
      "Tersedia asrama khusus pelajar Indonesia & lingkungan internasional",
      "Lulusan Ma'had dapat masuk Universitas Al-Azhar Cairo tanpa tes",
    ],
    includesTitle: "Keunggulan Utama",
    includes: [
      "Sekolah formal resmi di bawah lembaga pendidikan Al-Azhar Kairo",
      "Akselerasi masa studi lebih cepat menuju jenjang S1",
      "Lingkungan keilmuan internasional & pembinaan karakter",
      "Pendampingan pendaftaran & pengurusan berkas oleh El-Kaafie Center",
    ],
    image: "/images/gallery/Al-Azhar-University-Cairo-Egypt.jpg",
  },
];

export const SELECTION_STEPS: SelectionStep[] = [
  {
    step: 1,
    shortLabel: "Pendaftaran",
    title: "Mengisi Link Pendaftaran & Konsultasi Awal",
    description:
      "Calon peserta mengisi formulir pendaftaran resmi dan berkonsultasi dengan tim admin El-Kaafie Center untuk memilih program yang sesuai dengan latar belakang sekolah/pesantren.",
    tag: "Tahap Awal",
  },
  {
    step: 2,
    shortLabel: "Placement Test",
    title: "Pemetaan Kemampuan Bahasa Arab (Assesment)",
    description:
      "Peserta mengikuti asesmen awal untuk memetakan kemampuan dasar bahasa Arab (Nahwu, Sharaf, Istima', dan Qira'ah) agar ditempatkan pada level kelas yang tepat.",
    tag: "Evaluasi Awal",
  },
  {
    step: 3,
    shortLabel: "Kelas Persiapan",
    title: "Kelas Persiapan Bahasa Intensif (Markaz Tathwir)",
    description:
      "Mengikuti pembelajaran intensif 4 pertemuan per pekan secara online via Zoom/Google Meet menggunakan kitab standar asli Markaz Tathwir dan bank soal terbaru.",
    tag: "3–4 Bulan",
  },
  {
    step: 4,
    shortLabel: "Tahdid Mustawa",
    title: "Ujian Tahdid Mustawa Resmi Al-Azhar",
    description:
      "Peserta mengikuti ujian penentuan level bahasa Arab yang diselenggarakan langsung oleh pihak Universitas Al-Azhar sebagai gerbang resmi menuju tahapan berikutnya.",
    tag: "Ujian Resmi",
  },
  {
    step: 5,
    shortLabel: "Dauroh Lughowy",
    title: "Pendalaman Dauroh Lughowy",
    description:
      "Pemantapan penguasaan bahasa Arab akademik bersama pengajar berpengalaman untuk memastikan kesiapan menghadapi ujian penyetaraan dan perkuliahan berbahasa Arab.",
    tag: "Pemantapan",
  },
  {
    step: 6,
    shortLabel: "Hadatsah Muadalah",
    title: "Ujian Hadatsah Muadalah",
    description:
      "Tahap ujian akhir kelayakan masuk Universitas Al-Azhar Kairo. Pada angkatan sebelumnya, 99% peserta bimbingan El-Kaafie Center berhasil lulus pada tahap ini.",
    tag: "99% Kelulusan",
  },
  {
    step: 7,
    shortLabel: "Pemberkasan",
    title: "Pemberkasan, Visa & Daftar Ulang Per Fakultas",
    description:
      "Pengurusan terjemah dokumen, OIAA, visa Kedubes Mesir, tiket keberangkatan Jakarta–Kairo, penjemputan, asrama bulan pertama, hingga daftar ulang fakultas di Al-Azhar.",
    tag: "Keberangkatan",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "rizzaldy",
    name: "Dr. H. Rizzaldy Satria Wiwaha, Lc., M.Hum.",
    role: "Direktur & Pembina El-Kaafie Center",
    credential: "Alumni S3 Universitas di Cairo, Mesir",
    bio: "Membina dan membimbing langsung seluruh program persiapan bahasa, akademik, serta pendampingan keberangkatan santri menuju Universitas Al-Azhar Kairo dan Yordania agar siap secara keilmuan dan karakter.",
    image: "/images/team-rizzaldy.png",
  },
  {
    id: "aldi",
    name: "Aldi Ramdani, M.Pd.",
    role: "Manager Pengajaran",
    credential: "Koordinator Kurikulum & Kelas Persiapan",
    bio: "Mengelola standar pengajaran kelas persiapan bahasa berbasis kitab Markaz Tathwir, evaluasi tryout berkala, dan pendampingan belajar peserta secara daring.",
    image: "/images/team-aldi.png",
  },
  {
    id: "rima",
    name: "Rima Amalia Syafitri, A.Md., APS.",
    role: "Manager Pengembangan",
    credential: "Administrasi, Kemitraan & Layanan Peserta",
    bio: "Mengkoordinasikan layanan konsultasi wali santri, administrasi pendaftaran, serta pengembangan program pembinaan dan kemitraan lembaga pendidikan.",
    image: "/images/team-rima.png",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  // Kelas Persiapan Bahasa
  {
    id: "g1",
    title: "Kelas Persiapan Bahasa 2025",
    category: "Kelas Persiapan Bahasa",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-10.jpeg",
    caption: "Sesi pembelajaran intensif bahasa Arab berbasis kurikulum Markaz Tathwir.",
  },
  {
    id: "g2",
    title: "Pembinaan Materi & Diskusi",
    category: "Kelas Persiapan Bahasa",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-11-1.jpeg",
    caption: "Pendampingan aktif penguasaan kaidah dan pemahaman teks Arab bersama pengajar.",
  },
  {
    id: "g3",
    title: "Kelas Persiapan Daring & Terarah",
    category: "Kelas Persiapan Bahasa",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-12.jpeg",
    caption: "Suasana belajar interaktif santri dari berbagai daerah di Indonesia.",
  },
  {
    id: "g4",
    title: "Pembelajaran Kitab Markaz Tathwir",
    category: "Kelas Persiapan Bahasa",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-3.jpeg",
    caption: "Pembahasan materi standar resmi Universitas Al-Azhar Kairo.",
  },
  {
    id: "g5",
    title: "Kelas Intensif Online",
    category: "Kelas Persiapan Bahasa",
    image: "/images/gallery/WhatsApp-Image-2026-09-17-at-17.33.55.jpeg",
    caption: "Sesi bimbingan persiapan bahasa angkatan terbaru via Zoom & Google Meet.",
  },
  // Tahdid Mustawa
  {
    id: "g6",
    title: "Ujian Tahdid Mustawa 2025",
    category: "Tahdid Mustawa",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-8.jpeg",
    caption: "Pelaksanaan ujian pemetaan kemampuan bahasa Arab resmi Al-Azhar.",
  },
  {
    id: "g7",
    title: "Peserta Ujian Tahdid Mustawa",
    category: "Tahdid Mustawa",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-9.jpeg",
    caption: "Persiapan dan pelaksanaan evaluasi level bahasa Arab peserta bimbingan.",
  },
  {
    id: "g8",
    title: "Simulasi & Evaluasi Tahdid Mustawa",
    category: "Tahdid Mustawa",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-7.jpeg",
    caption: "Pendampingan teknis dan kesiapan mental peserta sebelum ujian resmi.",
  },
  {
    id: "g9",
    title: "Ujian Pemetaan Bahasa Arab",
    category: "Tahdid Mustawa",
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-6.jpeg",
    caption: "Dokumentasi peserta bimbingan El-Kaafie Center saat mengikuti ujian.",
  },
  // Dauroh Lughowy
  {
    id: "g10",
    title: "Ujian Dauroh Lughowy 2025",
    category: "Dauroh Lughowy",
    image: "/images/gallery/IMG-20251020-WA0008.jpg",
    caption: "Pelaksanaan ujian Dauroh Lughowy sebagai tahap lanjutan studi Al-Azhar.",
  },
  {
    id: "g11",
    title: "Suasana Dauroh Lughowy",
    category: "Dauroh Lughowy",
    image: "/images/gallery/IMG-20251020-WA0009.jpg",
    caption: "Peserta fokus mengerjakan evaluasi kemampuan bahasa Arab akademik.",
  },
  {
    id: "g12",
    title: "Pendalaman Bahasa Akademik",
    category: "Dauroh Lughowy",
    image: "/images/gallery/IMG-20251020-WA0010.jpg",
    caption: "Pembinaan intensif penguasaan teks kitab dan muhadatsah.",
  },
  {
    id: "g13",
    title: "Evaluasi Dauroh Lughowy",
    category: "Dauroh Lughowy",
    image: "/images/gallery/IMG-20251020-WA0011.jpg",
    caption: "Tahap pemantapan menjelang ujian kelayakan fakultas Al-Azhar.",
  },
  // Hadatsah Muadalah
  {
    id: "g14",
    title: "Kelulusan Hadatsah Muadalah",
    category: "Hadatsah Muadalah",
    image: "/images/gallery/IMG-20251020-WA0035.jpg",
    caption: "Dokumentasi peserta bimbingan pada tahapan Ujian Hadatsah Muadalah.",
  },
  {
    id: "g15",
    title: "Peserta Hadatsah Muadalah 2025",
    category: "Hadatsah Muadalah",
    image: "/images/gallery/IMG-20251020-WA0038.jpg",
    caption: "99% peserta bimbingan El-Kaafie Center berhasil lulus Hadatsah Muadalah.",
  },
  {
    id: "g16",
    title: "Kebersamaan Santri Hadatsah",
    category: "Hadatsah Muadalah",
    image: "/images/gallery/IMG-20251020-WA0040.jpg",
    caption: "Momen kebersamaan para peserta setelah menuntaskan ujian masuk.",
  },
  {
    id: "g17",
    title: "Generasi Siap Kuliah Al-Azhar",
    category: "Hadatsah Muadalah",
    image: "/images/gallery/IMG-20251020-WA0042.jpg",
    caption: "Para santri yang telah dinyatakan lulus dan siap memasuki tahap pemberkasan.",
  },
  // Keberangkatan Al-Azhar
  {
    id: "g18",
    title: "Keberangkatan Santri ke Kairo",
    category: "Keberangkatan Al-Azhar",
    image: "/images/gallery/IMG-20251020-WA0031-scaled.jpg",
    caption: "Pelepasan dan pendampingan keberangkatan mahasiswa baru menuju Mesir.",
  },
  {
    id: "g19",
    title: "Pendampingan di Bandara Soetta",
    category: "Keberangkatan Al-Azhar",
    image: "/images/gallery/IMG-20251020-WA0030-scaled.jpg",
    caption: "Tim El-Kaafie Center memastikan proses handling dan keberangkatan berjalan lancar.",
  },
  {
    id: "g20",
    title: "Rombongan Mahasiswa Baru Al-Azhar",
    category: "Keberangkatan Al-Azhar",
    image: "/images/gallery/IMG-20251020-WA0029-scaled.jpg",
    caption: "Rombongan santri El-Kaafie Center siap terbang menuju Kairo, Mesir.",
  },
  {
    id: "g21",
    title: "Kedatangan & Penjemputan Kairo",
    category: "Keberangkatan Al-Azhar",
    image: "/images/gallery/IMG-20251020-WA0088-scaled.jpg",
    caption: "Mahasiswa bimbingan siap memulai perjalanan keilmuan di Timur Tengah.",
  },
  {
    id: "g22",
    title: "Pemberkasan & Penempatan Asrama",
    category: "Keberangkatan Al-Azhar",
    image: "/images/gallery/IMG-20251020-WA0087-scaled.jpg",
    caption: "Asistensi langsung di Kairo mulai dari penjemputan hingga tempat tinggal.",
  },
  {
    id: "g23",
    title: "Dokumentasi Kampus Al-Azhar",
    category: "Keberangkatan Al-Azhar",
    image: "/images/gallery/Al-Azhar-University-Cairo-Egypt.jpg",
    caption: "Universitas Al-Azhar Kairo sebagai tujuan utama pembinaan keilmuan.",
  },
  {
    id: "g24",
    title: "Mahasiswa Indonesia di Kairo",
    category: "Keberangkatan Al-Azhar",
    image: "/images/gallery/Students-of-Al-Azhar-Al-Sharif-in-Al-Moez-Street-in-Cairo-Egypt.jpg",
    caption: "Lingkungan akademik dan sejarah Islam yang kaya di Kairo, Mesir.",
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: "a1",
    slug: "lulus-ujian-hadatsah-muadalah",
    title: "Lulus Ujian Hadatsah Muadalah: Bukti Nyata Kesungguhan Santri El Kaafie Center",
    date: "29 Oktober 2025",
    category: "Prestasi Santri",
    readTime: "3 menit baca",
    excerpt:
      "Alhamdulillah, para peserta program bimbingan El-Kaafie Center 99% berhasil lulus Ujian Hadatsah Muadalah (Ujian Masuk Universitas Al-Azhar, Mesir) dan siap menimba ilmu di Kairo.",
    content: [
      "Alhamdulillah, kabar gembira datang dari keluarga besar El-Kaafie Center. Para peserta program bimbingan kami 99% berhasil lulus Ujian Hadatsah Muadalah (Ujian Masuk Universitas Al-Azhar, Mesir) dan siap menimba ilmu di Universitas Al-Azhar Cairo.",
      "Capaian istimewa ini menjadi bukti nyata kesungguhan para santri selama mengikuti kelas persiapan intensif, tryout berkala, dan pembinaan langsung dari para pengajar alumni Timur Tengah.",
      "El-Kaafie Center terus berkomitmen mendampingi para calon mahasiswa mulai dari persiapan bahasa hingga pemberkasan dan penempatan di Kairo.",
    ],
    image: "/images/gallery/20251029_232908_0000.png",
  },
  {
    id: "a2",
    slug: "apa-itu-ujian-tahdid-mustawa",
    title: "Apa itu Ujian Tahdid Mustawa?",
    date: "20 Oktober 2025",
    category: "Panduan Al-Azhar",
    readTime: "4 menit baca",
    excerpt:
      "Sebelum diterima di Universitas Al-Azhar, setiap calon mahasiswa internasional wajib mengikuti Ujian Tahdid Mustawa — ujian penentuan kemampuan bahasa Arab resmi dari Al-Azhar.",
    content: [
      "Sebelum diterima di Universitas Al-Azhar, setiap calon mahasiswa internasional wajib mengikuti Ujian Tahdid Mustawa — yaitu ujian penentuan kemampuan bahasa Arab yang diselenggarakan langsung oleh pihak Al-Azhar.",
      "Tes ini menjadi gerbang awal yang menentukan kesiapan calon mahasiswa dalam memahami perkuliahan berbahasa Arab di berbagai fakultas Al-Azhar.",
      "Melalui Kelas Persiapan Bahasa El-Kaafie Center yang mengadopsi kurikulum Markaz Tathwir, peserta dibekali latihan soal terbaru dan pendampingan intensif agar dapat melewati Tahdid Mustawa dengan hasil maksimal.",
    ],
    image: "/images/gallery/WhatsApp-Image-2025-09-11-at-14.23.57-8.jpeg",
  },
  {
    id: "a3",
    slug: "tentang-universitas-al-azhar-cairo",
    title: "Tentang Universitas Al-Azhar Cairo",
    date: "20 Oktober 2025",
    category: "Wawasan Kampus",
    readTime: "4 menit baca",
    excerpt:
      "Universitas Al-Azhar di Mesir, salah satu universitas tertua di dunia, berdiri selama lebih dari 1.000 tahun dan melahirkan para cendekiawan serta ulama kelas dunia.",
    content: [
      "Universitas Al-Azhar di Mesir merupakan salah satu pusat keilmuan Islam tertua di dunia yang telah berdiri lebih dari 1.000 tahun dan melahirkan ulama serta cendekiawan kelas dunia.",
      "Dengan tradisi keilmuan yang moderat (wasathiyah), biaya pendidikan yang sangat terjangkau, serta ribuan mahasiswa internasional dari berbagai negara, Al-Azhar menjadi destinasi impian bagi santri dan pelajar Indonesia.",
    ],
    image: "/images/gallery/Al-Azhar-University-Cairo-Egypt.jpg",
  },
  {
    id: "a4",
    slug: "sejarah-singkat-mesir",
    title: "Sejarah Singkat Mesir",
    date: "20 Oktober 2025",
    category: "Wawasan Timur Tengah",
    readTime: "3 menit baca",
    excerpt:
      "Khazanah peradaban masa lalu telah mengangkat Mesir ke pentas sejarah dunia dengan kekayaan budaya, warisan Islam, dan pusat keilmuan yang tak pernah padam.",
    content: [
      "Mesir dikenal bukan hanya karena peninggalan peradaban kuno, tetapi juga karena perannya sebagai jantung perkembangan ilmu pengetahuan Islam klasik hingga modern.",
      "Bagi mahasiswa Indonesia, belajar di Mesir menghadirkan pengalaman langsung berinteraksi dengan para masyaikh, perpustakaan klasik, serta lingkungan sejarah para nabi dan ulama.",
    ],
    image: "/images/gallery/Students-of-Al-Azhar-Al-Sharif-in-Al-Moez-Street-in-Cairo-Egypt.jpg",
  },
];

export const TESTIMONIAL = {
  name: "Zafina Putri Mulyana",
  affiliation: "Mahasiswi Yarmouk University, Yordania — Prodi Fiqh wa Ushuluhu",
  rating: 5.0,
  quote:
    "Alhamdulillah, selama mengikuti pembinaan dan proses keberangkatan bersama El-Kaafie Center, semuanya terasa sangat terarah dan terbantu—mulai dari konsultasi awal hingga pengurusan administrasi menuju Yordania.",
};

export const FAQS: FaqItem[] = [
  {
    question: "Bagaimana sistem belajar Kelas Persiapan Bahasa di El-Kaafie Center?",
    answer:
      "Pembelajaran dilakukan 100% secara online melalui Zoom dan Google Meet sebanyak 4 pertemuan dalam satu pekan (durasi 3–4 bulan), sehingga peserta dari seluruh Indonesia maupun luar daerah dapat mengikuti kelas dengan fleksibel.",
  },
  {
    question: "Apakah kurikulum yang dipakai sesuai standar Universitas Al-Azhar?",
    answer:
      "Ya. Buku pedoman yang digunakan adalah kitab standar asli dari Markaz Tathwir Mesir, dilengkapi bank soal terbaru dan simulasi Ujian Tahdid Mustawa serta Hadatsah Muadalah.",
  },
  {
    question: "Apakah program Kuliah ke Yordania harus mengikuti tes masuk?",
    answer:
      "Tidak. Program Kuliah di Yordania bersama El-Kaafie Center menggunakan jalur langsung tanpa tes masuk dengan pembukaan pendaftaran dua kali dalam setahun.",
  },
  {
    question: "Apa saja yang sudah termasuk dalam Paket Keberangkatan Al-Azhar Rp 17.000.000?",
    answer:
      "Sudah mencakup penerjemahan berkas, pengurusan OIAA & pendaftaran Al-Azhar, visa Kedubes Mesir Jakarta, tiket pesawat Jakarta–Kairo, handling Soetta & penjemputan Kairo, tempat tinggal 1 bulan pertama, iuran pangkal PPMI, seragam, serta asistensi di Mesir.",
  },
  {
    question: "Bagaimana cara mendaftar atau berkonsultasi terlebih dahulu?",
    answer:
      "Anda dapat menekan tombol 'Daftar Sekarang' di website ini untuk memilih program yang diminati, atau langsung menghubungi Admin via WhatsApp di 0812-2759-3377 untuk konsultasi gratis.",
  },
];

export const VALIDATION_NOTES = {
  arabicDuration:
    "Catatan Validasi Stakeholder: Sumber internal menampilkan 3 bulan (46 pertemuan) dan 4 bulan (64 pertemuan) dengan 4 pertemuan/pekan. Prototipe menampilkan rentang 3–4 bulan hingga konfirmasi final.",
  jordanCost:
    "Catatan Validasi Stakeholder: Halaman program asli mencantumkan angka Rp 26.700.000 dengan terbilang 'Dua puluh empat juta tujuh ratus ribu rupiah' (Rp 24.700.000). Menunggu konfirmasi nominal resmi.",
  whatsappConflict:
    "Catatan Validasi Stakeholder: Nomor utama di header/kontak/footer adalah 0812-2759-3377 (dan 0895-3132-5206), sementara poster promosi mencantumkan 0821-3065-5914.",
  batchSchedule:
    "Jadwal pendaftaran batch aktif sedang menunggu konfirmasi resmi dari tim admin El-Kaafie Center.",
  institutionalPending:
    "Naskah resmi Visi & Misi, tahun berdiri, dan nomor legalitas/SK Yayasan sedang menunggu konfirmasi dari pimpinan El-Kaafie Center.",
};

export const HERO_MARQUEE_ITEMS = [
  "Universitas Al-Azhar Kairo",
  "Ma'had SMA Al-Azhar Mesir",
  "Yarmouk & Mutah University Yordania",
  "Kelas Persiapan Bahasa Arab Markaz Tathwir",
  "Simulasi Ujian Tahdid Mustawa",
  "Bimbingan Hadatsah Muadalah",
  "Pemberkasan Resmi, Visa & Tiket Pesawat",
  "Fasilitas Penjemputan & Asrama Kairo",
  "Konsultasi Pemetaan Jalur Studi Timur Tengah",
];

export const WHY_ELKAAFIE_MARQUEE_ITEMS = [
  "Kurikulum Resmi Standar Markaz Tathwir Mesir",
  "Tingkat Kelulusan 99% Hadatsah Muadalah",
  "Konsultasi Personal Pemetaan Jalur Studi",
  "Pembelajaran Fleksibel Online via Zoom & Meet",
  "Pendampingan Lengkap hingga Tiba di Asrama",
  "Dibina Langsung oleh Alumni Timur Tengah",
  "Simulasi & Bedah Pola Soal Ujian Berkala",
  "Pengurusan Berkas OIAA, Visa & Legalisasi",
  "Layanan Konsultasi Terbuka untuk Wali & Santri",
];
