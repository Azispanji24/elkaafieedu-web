import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Great_Vibes } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "600", "700"],
});

const greatVibes = Great_Vibes({
  variable: "--font-calligraphy",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "El-Kaafie Center | Konsultan Pendidikan Timur Tengah (Mesir & Yordania)",
  description:
    "Lembaga pembinaan, persiapan bahasa Arab (Markaz Tathwir), dan pendampingan resmi studi ke Universitas Al-Azhar Kairo Mesir, Ma'had SMA Al-Azhar, serta universitas di Yordania.",
  keywords: [
    "El-Kaafie Center",
    "Kuliah di Al-Azhar Mesir",
    "Konsultan Pendidikan Timur Tengah",
    "Tahdid Mustawa",
    "Markaz Tathwir",
    "Kuliah di Yordania",
    "Ma'had Al-Azhar",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${playfair.variable} ${greatVibes.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F8FAF9] text-[#0F2421] font-sans selection:bg-[#0F4C45] selection:text-white">
        {children}
      </body>
    </html>
  );
}
