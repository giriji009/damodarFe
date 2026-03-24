"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export interface SolutionTile {
  kind?: "default" | "industries";
  title: string;
  /** Used only for the "industries" tile overlay */
  description?: string;
  imageSrc: string;
  href: string;
}

export interface SolutionsImageGridProps {
  title: string;
  description: string;
  tiles: SolutionTile[];
}

function LearnMoreLink({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 text-sm font-medium",
        dark ? "text-white" : "text-black/70",
      ].join(" ")}
    >
      Learn More
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </span>
  );
}

export default function SolutionsImageGrid({ title, description, tiles }: SolutionsImageGridProps) {
  return (
    <section className="bg-white text-black">
      <div className="container-custom py-16 md:py-20">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">{title}</h2>
          <p className="mt-4 text-[15px] text-black/55 max-w-2xl">{description}</p>
        </motion.div>

        {/* ── Tile grid ──────────────────────────────────────────────── */}
        {/*
          3 equal columns at md+.
          Each tile: image top (fixed height) + content below.
          The "industries" tile has a full-height dark background with text overlay.
        */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {tiles.map((tile, idx) => {
            const isIndustries = tile.kind === "industries";

            if (isIndustries) {
              /* ── Industries tile ── */
              return (
                <motion.div
                  key={tile.title}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: idx * 0.04 }}
                  className="group"
                >
                  <Link href={tile.href} className="block relative overflow-hidden min-h-[320px] bg-[#1a2d3f]">
                    <Image
                      src={tile.imageSrc}
                      alt={tile.title}
                      fill
                      className="object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    {/* gradient so text is always readable */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                    {/* Overlay text */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6">
                      <h3 className="text-3xl font-bold text-white leading-tight">{tile.title}</h3>
                      {tile.description && (
                        <p className="mt-3 text-white/70 text-sm leading-relaxed max-w-xs">{tile.description}</p>
                      )}
                      {/* White pill button matching the screenshot */}
                      <span className="mt-6 inline-flex items-center gap-2 w-fit rounded-full border border-white/50 text-white text-[13px] font-medium px-5 py-2.5 group-hover:bg-white/10 transition-colors">
                        Learn More
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            }

            /* ── Regular solution tile ── */
            return (
              <motion.div
                key={tile.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.04 }}
                className="group"
              >
                <Link href={tile.href} className="block">
                  {/* Image – no border radius to match BD screenshot */}
                  <div className="relative h-44 md:h-52 overflow-hidden bg-[#111]">
                    <Image
                      src={tile.imageSrc}
                      alt={tile.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>

                  {/* Title + link – clean, no description, matching screenshot */}
                  <div className="pt-5 pb-4">
                    <h3 className="text-xl font-bold leading-snug">{tile.title}</h3>
                    <div className="mt-3">
                      <LearnMoreLink />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
