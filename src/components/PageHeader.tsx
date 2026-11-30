import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  titleAccent,
  description,
  imageSrc = "/images/hero/alazhar-hero-bg.webp",
  imageAlt = "Kawasan Universitas Al-Azhar Kairo",
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden pt-9 pb-12 sm:pt-14 sm:pb-16 bg-[#0F4C45] border-b border-white/10">
      {/* Right-side ambient photo with smooth emerald gradient blend */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[64%] lg:w-[58%]"
        aria-hidden="true"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover object-center opacity-85 md:opacity-95"
        />
        {/* Mobile readability overlay */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(15, 76, 69, 0.94) 0%, rgba(15, 76, 69, 0.86) 55%, rgba(15, 76, 69, 0.78) 100%)",
          }}
        />
        {/* Desktop & Tablet center-to-right gradient blend */}
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #0F4C45 0%, #0F4C45 18%, rgba(15, 76, 69, 0.88) 42%, rgba(15, 76, 69, 0.42) 72%, rgba(15, 76, 69, 0.14) 100%)",
          }}
        />
        {/* Subtle top/bottom vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F4C45]/60 via-transparent to-[#0F4C45]/30" />
      </div>

      {/* Automatic diagonal shimmer / kilat sweep */}
      <div className="page-header-shimmer" aria-hidden="true" />

      {/* Left content column & Right-side Brand Logo */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6 sm:gap-8">
        <div className="max-w-2xl w-full">
          {/* Top Row: Breadcrumb on the left, Logo on the top-right aligned with Breadcrumb (Mobile: inline, Desktop: in right column) */}
          <div className="flex items-center justify-between gap-3 mb-5">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-white/70">
                {breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === breadcrumbs.length - 1;
                  return (
                    <li key={crumb.label} className="inline-flex items-center gap-1.5">
                      {idx > 0 && (
                        <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                      )}
                      {crumb.href && !isLast ? (
                        <Link
                          href={crumb.href}
                          className="hover:text-white transition-colors"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="text-emerald-200 font-bold" aria-current="page">
                          {crumb.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>

            {/* Mobile-Only Top-Right Logo: Exactly aligned horizontally with "Beranda" breadcrumb */}
            <div className="md:hidden shrink-0 flex items-center justify-end">
              <Image
                src="/images/logo-elkaafie-white.png"
                alt="Logo El-Kaafie Center"
                width={120}
                height={60}
                priority
                className="h-9 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] filter"
              />
            </div>
          </div>

          <span className="inline-block rounded-full bg-white/10 border border-white/15 backdrop-blur-sm px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
            {eyebrow}
          </span>
          <h1 className="mt-3.5 text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white leading-[1.15]">
            {title}{" "}
            {titleAccent && (
              <span className="font-serif italic font-semibold text-emerald-200">{titleAccent}</span>
            )}
          </h1>
          <p className="mt-3.5 max-w-xl text-sm sm:text-base text-white/80 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Desktop-Only Brand Logo (Besar di kolom kanan, disembunyikan di mobile karena sudah di top-right) */}
        <div className="hidden md:flex shrink-0 self-center items-center justify-end">
          <div className="relative transition-transform duration-300 hover:scale-105">
            <Image
              src="/images/logo-elkaafie-white.png"
              alt="Logo El-Kaafie Center"
              width={340}
              height={170}
              priority
              className="h-20 md:h-24 lg:h-28 xl:h-32 w-auto object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)] filter"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
