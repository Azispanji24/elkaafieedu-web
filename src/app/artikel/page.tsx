"use client";

import React from "react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import BlogSection, { BlogPost } from "@/components/ui/blog-section";
import { ARTICLES } from "@/data/elkaafieData";

export default function ArtikelListingPage() {
  const blogPosts: BlogPost[] = ARTICLES.map((article) => ({
    title: article.title,
    slug: `/artikel/${article.slug}`,
    description: article.excerpt,
    image: article.image,
    createdAt: article.date,
    author: "Tim Redaksi El-Kaafie",
    readTime: article.readTime,
    category: article.category,
  }));

  return (
    <SiteShell>
      {() => (
        <>
          <PageHeader
            breadcrumbs={[
              { label: "Beranda", href: "/" },
              { label: "Artikel" },
            ]}
            eyebrow="Informasi & Wawasan"
            title="Artikel & Panduan"
            titleAccent="Studi Timur Tengah"
            description="Kumpulan informasi resmi seputar persiapan Ujian Tahdid Mustawa, Hadatsah Muadalah, wawasan Universitas Al-Azhar Kairo, serta kabar pembinaan El-Kaafie Center."
            imageSrc="/images/headers/header-artikel.jpg"
            imageAlt="Ruang baca dan perpustakaan modern di Mesir"
          />

          <section className="py-12 sm:py-16 bg-[#F8FAF9] relative overflow-hidden">
            <BlogSection
              showHeader={false}
              blogs={blogPosts}
              className="py-2"
            />
          </section>
        </>
      )}
    </SiteShell>
  );
}
