import React from "react";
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
}

export default function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  titleAccent,
  description,
}: PageHeaderProps) {
  return (
    <section className="pt-8 pb-12 sm:pt-12 sm:pb-14 bg-white border-b border-[#0F4C45]/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#0F2421]/60">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />
                  )}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-[#0F4C45] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#0F4C45] font-bold" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <span className="inline-block rounded-full bg-[#0F4C45]/10 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
          {eyebrow}
        </span>
        <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#092E2A] leading-[1.15]">
          {title}{" "}
          {titleAccent && (
            <span className="text-[#0F4C45]">{titleAccent}</span>
          )}
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#435B55] leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
