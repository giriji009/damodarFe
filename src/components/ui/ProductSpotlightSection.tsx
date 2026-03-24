"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface LogoChip { label: string }

export interface ProductSpotlightSectionProps {
  variant?: "light" | "teal";
  heading: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
  topLogos?: LogoChip[];
  /** Bleed image into the section below */
  imageOverlap?: boolean;
}

export default function ProductSpotlightSection({
  variant = "light",
  heading,
  description,
  ctaText,
  ctaHref,
  imageSrc,
  imageAlt,
  reverse = false,
  topLogos,
  imageOverlap = false,
}: ProductSpotlightSectionProps) {
  const isLight = variant === "light";

  return (
    <section
      className="relative overflow-visible"
      style={
        isLight
          ? { background: "#f5f5f5" }
          : { background: "linear-gradient(180deg,#0f2027 0%,#134e5e 55%,#2c5364 100%)" }
      }
    >
      {/* ── max-width container ─────────────────────────────── */}
      <div
        className="mx-auto w-full px-6 md:px-20 py-24 md:py-28"
        style={{ maxWidth: "1400px" }}
      >
        {/* ── Logo strip (Spot only) ──────────────────────── */}
        {topLogos && topLogos.length > 0 && (
          <div className="mb-16 text-center">
            <p className="text-[11px] uppercase tracking-[0.22em] text-black/40 mb-5">
              Trusted globally as one of the top robotics companies
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-3">
              {topLogos.map((l) => (
                <span key={l.label} className="text-sm font-bold tracking-wide text-black/40">
                  {l.label}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── Two-column grid ─────────────────────────────── */}
        {/*  ratio: text 1fr  |  image 1.2fr  */}
        <div
          className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] items-center gap-16 md:gap-20"
          style={reverse ? { direction: "rtl" } : undefined}
        >
          {/* Text column – always ltr internally */}
          <motion.div
            style={{ direction: "ltr" }}
            className="flex flex-col gap-7"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2
              className="font-bold leading-[1.05] tracking-tight whitespace-pre-line"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.25rem)",
                color: isLight ? "#111" : "#fff",
              }}
            >
              {heading}
            </h2>

            <p
              className="leading-relaxed"
              style={{
                fontSize: "clamp(15px, 1.1vw, 17px)",
                color: isLight ? "#6b7280" : "#d1d5db",
                maxWidth: "420px",
              }}
            >
              {description}
            </p>

            {/* CTA — minimal pill with accent dot */}
            <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-3 group"
              >
                {/* accent dot */}
                <span
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: isLight ? "#e0f2f8" : "rgba(255,255,255,0.12)",
                    border: isLight ? "1px solid rgba(0,0,0,0.12)" : "1px solid rgba(255,255,255,0.35)",
                  }}
                >
                  <svg className="w-3 h-3" fill="none" stroke={isLight ? "#0a6080" : "#fff"} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <span
                  className="text-sm font-semibold underline underline-offset-4 transition-opacity group-hover:opacity-70"
                  style={{ color: isLight ? "#111" : "#fff" }}
                >
                  {ctaText}
                </span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Image column */}
          <motion.div
            style={{ direction: "ltr", position: "relative", zIndex: imageOverlap ? 2 : 1 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative w-full mx-auto overflow-hidden"
              style={{
                maxWidth: isLight ? "620px" : "450px",
                aspectRatio: "4/3",
                borderRadius: isLight ? "16px" : "20px",
                background: isLight ? "#111" : "#0a2535",
                /* ── overlap into next section ── */
                marginBottom: imageOverlap ? "-90px" : undefined,
                /* glow */
                boxShadow: isLight
                  ? "0 24px 80px rgba(0,0,0,0.20), 0 4px 24px rgba(0,0,0,0.12)"
                  : "0 24px 80px rgba(0,0,0,0.55), 0 0 60px rgba(19,78,94,0.4)",
              }}
            >
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
              />
              {/* subtle bottom gradient */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: isLight
                    ? "linear-gradient(to top, rgba(0,0,0,0.08) 0%, transparent 60%)"
                    : "linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%)",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
