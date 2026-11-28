import type React from "react";
import { cn } from "@/lib/utils";

interface GradientBgProps {
  children?: React.ReactNode;
  className?: string;
}

/**
 * Light Green Variant of the Elegant Pattern Background (adapted for El-Kaafie Edu brand)
 * Replaces dark/black backgrounds with a clean, luminous light palette (#EDF5F2 / #F8FAF9 / #FFFFFF)
 * and cyan rays with El-Kaafie's signature deep green (#0F4C45), emerald (#10B981), and subtle amber (#D97706).
 *
 * Full-width coverage without any horizontal seams, cuts, or abrupt masking drops.
 */
export function LightGradientBg({ children, className }: GradientBgProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-[#F7FAF8]",
        className
      )}
    >
      {/* 1. Base luminous ambient gradient spanning the entire container */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(135% 120% at 20% 10%, #EDF5F2 0%, #F3F8F5 35%, #F8FAF9 70%, #FFFFFF 100%)",
        }}
        aria-hidden="true"
      />

      {/* 2. Full-bleed skewed fading green streaks (expanded container to prevent skew clipping) */}
      <div className="absolute -inset-x-[35%] -inset-y-[20%] pointer-events-none overflow-hidden">
        {/* Streak 1: Deep El-Kaafie Green (#0F4C45) */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            background:
              "linear-gradient(180deg, rgba(15, 76, 69, 0.45) 0%, rgba(15, 76, 69, 0) 100%)",
            maskImage:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 18%, rgba(0, 0, 0, 0) 36%, rgb(0, 0, 0) 55%, rgba(0, 0, 0, 0.13) 67%, rgb(0, 0, 0) 78%, rgba(0, 0, 0, 0) 97%)",
            WebkitMaskImage:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 18%, rgba(0, 0, 0, 0) 36%, rgb(0, 0, 0) 55%, rgba(0, 0, 0, 0.13) 67%, rgb(0, 0, 0) 78%, rgba(0, 0, 0, 0) 97%)",
            transform: "skewX(45deg)",
          }}
        />

        {/* Streak 2: Emerald Green (#10B981) */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "linear-gradient(180deg, rgba(16, 185, 129, 0.38) 0%, rgba(16, 185, 129, 0) 100%)",
            maskImage:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 11%, rgb(0, 0, 0) 25%, rgba(0, 0, 0, 0.55) 41%, rgba(0, 0, 0, 0.13) 67%, rgb(0, 0, 0) 78%, rgba(0, 0, 0, 0) 97%)",
            WebkitMaskImage:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 11%, rgb(0, 0, 0) 25%, rgba(0, 0, 0, 0.55) 41%, rgba(0, 0, 0, 0.13) 67%, rgb(0, 0, 0) 78%, rgba(0, 0, 0, 0) 97%)",
            transform: "skewX(45deg)",
          }}
        />

        {/* Streak 3: Rich Pine Green */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            background:
              "linear-gradient(180deg, rgba(15, 76, 69, 0.4) 0%, rgba(15, 76, 69, 0) 100%)",
            maskImage:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 9%, rgb(0, 0, 0) 20%, rgba(0, 0, 0, 0.55) 28%, rgba(0, 0, 0, 0.424) 40%, rgb(0, 0, 0) 48%, rgba(0, 0, 0, 0.267) 54%, rgba(0, 0, 0, 0.13) 78%, rgb(0, 0, 0) 88%, rgba(0, 0, 0, 0) 97%)",
            WebkitMaskImage:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 9%, rgb(0, 0, 0) 20%, rgba(0, 0, 0, 0.55) 28%, rgba(0, 0, 0, 0.424) 40%, rgb(0, 0, 0) 48%, rgba(0, 0, 0, 0.267) 54%, rgba(0, 0, 0, 0.13) 78%, rgb(0, 0, 0) 88%, rgba(0, 0, 0, 0) 97%)",
            transform: "skewX(45deg)",
          }}
        />

        {/* Streak 4: Warm Subtle Amber/Gold (#D97706) */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            background:
              "linear-gradient(180deg, rgba(217, 119, 6, 0.28) 0%, rgba(217, 119, 6, 0) 100%)",
            maskImage:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 17%, rgba(0, 0, 0, 0.55) 26%, rgb(0, 0, 0) 35%, rgba(0, 0, 0) 47%, rgba(0, 0, 0, 0.13) 69%, rgb(0, 0, 0) 79%, rgba(0, 0, 0, 0) 97%)",
            WebkitMaskImage:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 17%, rgba(0, 0, 0, 0.55) 26%, rgb(0, 0, 0) 35%, rgba(0, 0, 0) 47%, rgba(0, 0, 0, 0.13) 69%, rgb(0, 0, 0) 79%, rgba(0, 0, 0, 0) 97%)",
            transform: "skewX(45deg)",
          }}
        />

        {/* Streak 5: Ambient Teal-Green */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "linear-gradient(180deg, rgba(15, 76, 69, 0.38) 0%, rgba(15, 76, 69, 0) 100%)",
            maskImage:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 20%, rgba(0, 0, 0, 0.55) 27%, rgb(0, 0, 0) 42%, rgba(0, 0, 0) 48%, rgba(0, 0, 0, 0.13) 67%, rgb(0, 0, 0) 74%, rgb(0, 0, 0) 82%, rgba(0, 0, 0, 0.47) 88%, rgba(0, 0, 0, 0) 97%)",
            WebkitMaskImage:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 20%, rgba(0, 0, 0, 0.55) 27%, rgb(0, 0, 0) 42%, rgba(0, 0, 0) 48%, rgba(0, 0, 0, 0.13) 67%, rgb(0, 0, 0) 74%, rgb(0, 0, 0) 82%, rgba(0, 0, 0, 0.47) 88%, rgba(0, 0, 0, 0) 97%)",
            transform: "skewX(45deg)",
          }}
        />
      </div>

      {/* 3. Subtle organic texture pattern from 21st.dev */}
      <div
        className="absolute inset-0 opacity-[0.035] bg-repeat pointer-events-none"
        style={{
          backgroundImage:
            'url("https://cdn.21st.dev/assets/mirror/f5/f55dfc553c100e6da0ad95258a042b4100f0ff4bb03a5313d1f541984275e262.png")',
          backgroundSize: "149.76px",
        }}
        aria-hidden="true"
      />

      {/* 4. Subtle green dot pattern overlay across the full width */}
      <div
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(15, 76, 69, 0.08) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      {/* 5. Soft radial highlight for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 20% 20%, rgba(15, 76, 69, 0.06) 0%, rgba(16, 185, 129, 0.02) 40%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Content wrapper */}
      {children && <div className="relative z-10">{children}</div>}
    </div>
  );
}

/**
 * Original Dark Gradient Background preserved for completeness
 */
export function DarkGradientBg({ children, className }: GradientBgProps) {
  return (
    <div
      className={cn(
        "relative min-h-screen w-full bg-black overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-100"
          style={{
            background:
              "radial-gradient(100% 100% at 0% 0%, rgb(46, 46, 46) 0%, rgb(0, 0, 0) 100%)",
            maskImage:
              "radial-gradient(125% 100% at 0% 0%, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0.224) 88.2883%, rgba(0, 0, 0, 0) 100%)",
            WebkitMaskImage:
              "radial-gradient(125% 100% at 0% 0%, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0.224) 88.2883%, rgba(0, 0, 0, 0) 100%)",
          }}
        >
          {/* Skewed fading blue streaks */}
          {[
            "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 20%, rgba(0, 0, 0, 0) 36%, rgb(0, 0, 0) 55%, rgba(0, 0, 0, 0.13) 67%, rgb(0, 0, 0) 78%, rgba(0, 0, 0, 0) 97%)",
            "linear-gradient(90deg, rgba(0, 0, 0, 0) 11%, rgb(0, 0, 0) 25%, rgba(0, 0, 0, 0.55) 41%, rgba(0, 0, 0, 0.13) 67%, rgb(0, 0, 0) 78%, rgba(0, 0, 0, 0) 97%)",
            "linear-gradient(90deg, rgba(0, 0, 0, 0) 9%, rgb(0, 0, 0) 20%, rgba(0, 0, 0, 0.55) 28%, rgba(0, 0, 0, 0.424) 40%, rgb(0, 0, 0) 48%, rgba(0, 0, 0, 0.267) 54%, rgba(0, 0, 0, 0.13) 78%, rgb(0, 0, 0) 88%, rgba(0, 0, 0, 0) 97%)",
            "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 17%, rgba(0, 0, 0, 0.55) 26%, rgb(0, 0, 0) 35%, rgba(0, 0, 0) 47%, rgba(0, 0, 0, 0.13) 69%, rgb(0, 0, 0) 79%, rgba(0, 0, 0, 0) 97%)",
            "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 20%, rgba(0, 0, 0, 0.55) 27%, rgb(0, 0, 0) 42%, rgba(0, 0, 0) 48%, rgba(0, 0, 0, 0.13) 67%, rgb(0, 0, 0) 74%, rgb(0, 0, 0) 82%, rgba(0, 0, 0, 0.47) 88%, rgba(0, 0, 0, 0) 97%)",
          ].map((mask, idx) => (
            <div
              key={idx}
              className="absolute inset-0 opacity-20"
              style={{
                background:
                  "linear-gradient(rgb(0, 207, 255) 0%, rgba(0, 207, 255, 0) 100%)",
                maskImage: mask,
                WebkitMaskImage: mask,
                transform: "skewX(45deg)",
              }}
            />
          ))}
        </div>
      </div>

      <div
        className="absolute inset-0 opacity-5 bg-repeat pointer-events-none"
        style={{
          backgroundImage:
            'url("https://cdn.21st.dev/assets/mirror/f5/f55dfc553c100e6da0ad95258a042b4100f0ff4bb03a5313d1f541984275e262.png")',
          backgroundSize: "149.76px",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(30, 41, 59, 0.2) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {children && <div className="relative z-10">{children}</div>}
    </div>
  );
}

export const ElegantHeroPattern = LightGradientBg;
export default LightGradientBg;
