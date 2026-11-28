import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROGRAMS } from "@/data/elkaafieData";
import ProgramDetailClient from "@/components/ProgramDetailClient";

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) return { title: "Program Tidak Ditemukan | El-Kaafie Center" };
  return {
    title: `${program.title} | El-Kaafie Center`,
    description: program.description,
  };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) notFound();

  return <ProgramDetailClient program={program} />;
}
