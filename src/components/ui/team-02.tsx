"use client";

import React, { useState } from "react";
import { User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const InstagramIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath="url(#clip-instagram-team02)">
      <path
        d="M12 2.162c3.204 0 3.584.012 4.849.07 1.17.054 1.805.249 2.228.413.56.218.96.478 1.38.898s.68.82.898 1.38c.164.423.36 1.058.413 2.228.058 1.265.07 1.645.07 4.849s-.012 3.584-.07 4.849c-.053 1.17-.249 1.805-.413 2.228a3.7 3.7 0 0 1-.898 1.38c-.42.42-.82.68-1.38.898-.423.164-1.058.36-2.228.413-1.265.058-1.645.07-4.849.07s-3.584-.012-4.849-.07c-1.17-.053-1.805-.249-2.228-.413a3.7 3.7 0 0 1-1.38-.898c-.42-.42-.68-.82-.898-1.38-.164-.423-.36-1.058-.413-2.228-.058-1.265-.07-1.645-.07-4.849s.012-3.584.07-4.849c.054-1.17.249-1.805.413-2.228.218-.56.478-.96.898-1.38s.82-.68 1.38-.898c.423-.164 1.058-.36 2.228-.413 1.265-.058 1.645-.07 4.849-.07M12 0C8.741 0 8.332.014 7.052.072 5.775.131 4.902.333 4.14.63a5.9 5.9 0 0 0-2.126 1.384A5.9 5.9 0 0 0 .63 4.14c-.297.763-.5 1.635-.558 2.912C.014 8.332 0 8.741 0 12s.014 3.668.072 4.948c.059 1.277.261 2.15.558 2.912.307.79.717 1.459 1.384 2.126A5.9 5.9 0 0 0 4.14 23.37c.763.297 1.635.5 2.912.558C8.332 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.277-.059 2.15-.261 2.912-.558a5.9 5.9 0 0 0 2.126-1.384 5.9 5.9 0 0 0 1.384-2.126c.297-.763.5-1.635.558-2.912.058-1.28.072-1.689.072-4.948s-.014-3.668-.072-4.948c-.059-1.277-.261-2.15-.558-2.912a5.9 5.9 0 0 0-1.384-2.126A5.9 5.9 0 0 0 19.86.63c-.763-.297-1.635-.5-2.912-.558C15.668.014 15.259 0 12 0m0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8m7.846-10.406a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0"
        fill="currentColor"
      />
    </g>
    <defs>
      <clipPath id="clip-instagram-team02">
        <rect width="24" height="24" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath="url(#clip-linkedin-team02)">
      <path
        d="M13.633 13.633h-2.37V9.92c0-.885-.017-2.025-1.234-2.025-1.235 0-1.424.965-1.424 1.96v3.778h-2.37V5.998H8.51v1.043h.031a2.5 2.5 0 0 1 2.246-1.233c2.403 0 2.846 1.58 2.846 3.637zM3.56 4.954a1.376 1.376 0 1 1 0-2.751 1.376 1.376 0 0 1 0 2.751m1.185 8.679H2.372V5.998h2.373zM14.815.001H1.18A1.17 1.17 0 0 0 0 1.154v13.691A1.17 1.17 0 0 0 1.18 16h13.635A1.17 1.17 0 0 0 16 14.845V1.153A1.17 1.17 0 0 0 14.815 0"
        fill="currentColor"
      />
    </g>
    <defs>
      <clipPath id="clip-linkedin-team02">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const DribbbleIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath="url(#clip-dribbble-team02)">
      <path
        d="M15.942 4.242C12.683 7.617 8.333 8.7 1.874 9.117m16.25 1.583c-5.517-1.175-10.117.833-13.65 5.267M7.133 2.292c3.642 5 5 7.85 6.667 14.766M18.333 10a8.333 8.333 0 1 1-16.666 0 8.333 8.333 0 0 1 16.666 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip-dribbble-team02">
        <rect width="20" height="20" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

export type TeamDataMember = {
  name: string;
  role: string;
  image: string;
  socials: {
    icon: React.ReactNode;
    link: string;
  }[];
};

export const teamData: TeamDataMember[] = [
  {
    name: "Dr. H. Rizzaldy S. W., Lc., M.Hum.",
    role: "Direktur & Pembina Utama",
    image:
      "https://cdn.21st.dev/assets/localized/5792e0cd36852f8f590f0828f9b74895b65838964fbea1ca206b1a439b33bb18.webp",
    socials: [
      {
        icon: <InstagramIcon size={16} />,
        link: "https://instagram.com/elkaafiecenter",
      },
      {
        icon: <DribbbleIcon size={16} />,
        link: "#",
      },
      {
        icon: <LinkedinIcon size={16} />,
        link: "https://linkedin.com",
      },
    ],
  },
  {
    name: "Aldi Ramdani, M.Pd.",
    role: "Manager Pengajaran",
    image:
      "https://cdn.21st.dev/assets/localized/a0fe848cd2847e62750ebe64af659b2ff1394864f2aa448104742c90d1f8c0a1.webp",
    socials: [
      {
        icon: <InstagramIcon size={16} />,
        link: "https://instagram.com/elkaafiecenter",
      },
      {
        icon: <DribbbleIcon size={16} />,
        link: "#",
      },
      {
        icon: <LinkedinIcon size={16} />,
        link: "https://linkedin.com",
      },
    ],
  },
  {
    name: "Rima Amalia Syafitri, A.Md., APS.",
    role: "Manager Pengembangan",
    image:
      "https://cdn.21st.dev/assets/localized/3df564d50bb789d99faf9ce48190c23f46a999cc9daf81cfd67378e29d37abb8.webp",
    socials: [
      {
        icon: <InstagramIcon size={16} />,
        link: "https://instagram.com/elkaafiecenter",
      },
      {
        icon: <DribbbleIcon size={16} />,
        link: "#",
      },
      {
        icon: <LinkedinIcon size={16} />,
        link: "https://linkedin.com",
      },
    ],
  },
  {
    name: "Tim Kairo & Amman",
    role: "Pendamping Lapangan",
    image:
      "https://cdn.21st.dev/assets/localized/5fab15662c7084e46436e597d16bc420c66701a9f05ba1a2e2d76017e75e8881.webp",
    socials: [
      {
        icon: <InstagramIcon size={16} />,
        link: "https://instagram.com/elkaafiecenter",
      },
      {
        icon: <DribbbleIcon size={16} />,
        link: "#",
      },
      {
        icon: <LinkedinIcon size={16} />,
        link: "https://linkedin.com",
      },
    ],
  },
];

export interface TeamProps {
  id?: string;
  badgeText?: string;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  members?: TeamDataMember[];
  className?: string;
  onOpenRegister?: () => void;
}

const Team = ({
  id = "pembina",
  badgeText = "Team",
  title = "Dibimbing langsung oleh Para Pembina.",
  subtitle = "Alumni Timur Tengah yang mendampingi santri dari persiapan di Indonesia hingga tiba di asrama Kairo & Amman.",
  members = teamData,
  className = "",
  onOpenRegister,
}: TeamProps) => {
  const [mousePos, setMousePos] = useState({ x: 500, y: 300 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id={id}
      className={`relative overflow-hidden bg-[#0F4C45] text-slate-100 antialiased ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. Base Static Dot Matrix Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.4) 1.2px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      {/* 2. Interactive Cursor Spotlight (Illuminating the Dot Grid around Cursor) */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0.45,
          background: `radial-gradient(550px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.16) 0%, rgba(20, 95, 86, 0.2) 45%, transparent 75%)`,
        }}
        aria-hidden="true"
      />

      {/* 3. High-Intensity Bright Dots Layer Masked to Cursor Radius */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-200"
        style={{
          opacity: isHovered ? 0.9 : 0,
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #A7F3D0 1.6px, transparent 0)",
          backgroundSize: "28px 28px",
          maskImage: `radial-gradient(320px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(320px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
        }}
        aria-hidden="true"
      />

      {/* 4. Ambient Radial Glows */}
      <div
        className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-emerald-400/15 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#1B7065]/20 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 lg:py-20 sm:py-16 py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 xl:px-16">
          <div className="flex flex-col items-center justify-center gap-14 sm:gap-16">
            <motion.div
              initial={{ y: -40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="max-w-2xl mx-auto flex flex-col items-center justify-center text-center gap-4"
            >
              {badgeText ? (
                <Badge
                  variant={"outline"}
                  className="px-3.5 py-1 h-auto text-xs sm:text-sm font-medium border-emerald-300/30 text-emerald-100 bg-emerald-900/40 rounded-full"
                >
                  {badgeText}
                </Badge>
              ) : null}
              <div className="flex flex-col items-center justify-center text-center gap-2.5 sm:gap-3">
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight text-center">
                  {title}
                </h2>
                <p className="text-xs sm:text-base font-normal text-emerald-50/90 leading-relaxed max-w-xl text-center">
                  {subtitle}
                </p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-sm sm:max-w-none mx-auto">
              {members?.map((value, index) => {
                return (
                  <motion.div
                    key={index}
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.1,
                      ease: [0.21, 0.47, 0.32, 0.98],
                    }}
                    className="group flex flex-col items-center sm:items-start text-center sm:text-left gap-3.5 sm:gap-6"
                  >
                    <div className="relative w-full max-w-[220px] sm:max-w-none h-48 sm:h-80 mx-auto overflow-hidden rounded-2xl bg-emerald-950/35 border border-white/12 flex items-center justify-center">
                      <div
                        className="flex h-20 w-20 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-white/10 border border-white/15 text-emerald-200/70 transition-transform duration-500 group-hover:scale-105"
                        aria-hidden="true"
                      >
                        <User className="h-10 w-10 sm:h-14 sm:w-14" strokeWidth={1.5} />
                      </div>
                      <div className="absolute inset-0 bg-gray-950/40 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3 sm:p-5">
                        <div className="flex gap-2">
                          {value.socials.map((social, idx) => (
                            <a
                              key={idx}
                              href={social.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center min-w-[36px] min-h-[36px] sm:min-w-[44px] sm:min-h-[44px] bg-white text-slate-900 p-2 sm:p-2.5 rounded-full hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all duration-200 shadow-md"
                              aria-label={`Tautan media sosial ${value.name}`}
                            >
                              {social.icon}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-center sm:items-start gap-1">
                      <h3 className="text-base sm:text-xl font-bold text-white">
                        {value.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-emerald-200/80">
                        {value.role}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
