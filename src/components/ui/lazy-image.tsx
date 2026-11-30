"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface LazyImageProps {
  src: string;
  fallback?: string;
  inView?: boolean;
  alt: string;
  ratio?: number;
  className?: string;
}

export function LazyImage({
  src,
  fallback = "/images/gallery/Al-Azhar-University-Cairo-Egypt.jpg",
  alt,
  ratio = 16 / 9,
  className,
}: LazyImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl bg-[#0F4C45]/[0.06]"
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={imgSrc || fallback}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className={cn(
          "object-cover object-center transition-all duration-500",
          !isLoaded && "scale-105 blur-[2px]",
          className
        )}
        onLoad={() => setIsLoaded(true)}
        onError={() => setImgSrc(fallback)}
      />
    </div>
  );
}
