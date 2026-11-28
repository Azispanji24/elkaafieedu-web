import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ARTICLES } from "@/data/elkaafieData";
import ArticleDetailClient from "@/components/ArticleDetailClient";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Artikel Tidak Ditemukan | El-Kaafie Center" };
  return {
    title: `${article.title} | El-Kaafie Center`,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  return <ArticleDetailClient article={article} />;
}
