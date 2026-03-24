"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export interface ResourceCard {
  title: string;
  description?: string;
  /** e.g. "Products", "Warehouse Robotics", "Product News" */
  category?: string;
  /** e.g. "8 min read" */
  readTime?: string;
  imageSrc: string;
  href: string;
}

export interface ResourcesSectionProps {
  /** Narrow automation-journey banner at the top */
  journeyBanner: {
    title: string;
    body: string;
    ctaText: string;
    ctaHref: string;
  };
  /** Full-width dark Orbit panel between banner and resource cards */
  orbitPanel: {
    backgroundImageSrc: string;
    heading: string;
    description: string;
    ctaText: string;
    ctaHref: string;
  };
  title: string;
  viewAllHref?: string;
  cards: ResourceCard[];
  bottomCta: {
    imageSrc: string;
    title: string;
    subtitle: string;
    ctaText: string;
    ctaHref: string;
  };
}

function ArrowRight({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

export default function ResourcesSection({
  journeyBanner,
  orbitPanel,
  title,
  viewAllHref = "/solutions",
  cards,
  bottomCta,
}: ResourcesSectionProps) {
  return (
    <>
      {/* ═══════════════════════════════════════════════════════
          1.  Automation journey banner  (white bg, contained)
          ═══════════════════════════════════════════════════ */}
      <section className="bg-white text-black">
        <div className="container-custom pt-12 pb-0">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl bg-[#c8e9f5] px-7 py-6 relative overflow-hidden"
          >
            {/* decorative circles */}
            <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-white/30 blur-2xl" />
            <div aria-hidden className="pointer-events-none absolute right-32 bottom-0 h-32 w-32 rounded-full bg-[#a8d8ee]/60 blur-xl" />

            <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-widest text-black/50 mb-1">Your automation journey starts today</p>
                <h3 className="text-lg md:text-xl font-bold text-black">{journeyBanner.title}</h3>
                <p className="mt-1.5 text-sm text-black/60 max-w-xl">{journeyBanner.body}</p>
              </div>
              <Link
                href={journeyBanner.ctaHref}
                className="inline-flex items-center gap-2 rounded-full border border-black/25 bg-white text-black text-sm font-medium px-5 py-2.5 hover:bg-black/5 transition-colors whitespace-nowrap"
              >
                {journeyBanner.ctaText} <ArrowRight />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          2.  Orbit full-width dark panel
          ═══════════════════════════════════════════════════ */}
      <section className="bg-white">
        <motion.div
          className="relative w-full min-h-[340px] md:min-h-[400px] overflow-hidden bg-[#111]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
        >
          {/* Background image (fills left ~60%) */}
          <Image
            src={orbitPanel.backgroundImageSrc}
            alt="Orbit"
            fill
            className="object-cover object-left opacity-50"
            sizes="100vw"
          />
          {/* left-to-right gradient so right side is darker for text */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/30 to-black/85" />
          {/* bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          {/* Text – positioned in the RIGHT half */}
          <div className="relative z-10 h-full flex items-center justify-end container-custom py-16 md:py-20">
            <motion.div
              className="max-w-lg"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/50 mb-3">Orbit</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.08] whitespace-pre-line">
                {orbitPanel.heading}
              </h2>
              <p className="mt-5 text-[15px] text-white/70 leading-relaxed">{orbitPanel.description}</p>
              <Link
                href={orbitPanel.ctaHref}
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/50 text-white text-sm font-medium px-6 py-3 hover:bg-white/10 transition-colors"
              >
                {orbitPanel.ctaText} <ArrowRight />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          3.  Resource cards  (white bg, contained)
          ═══════════════════════════════════════════════════ */}
      <section className="bg-white text-black">
        <div className="container-custom py-14 md:py-16">

          {/* Section title row */}
          <div className="flex items-center justify-between mb-8">
            <motion.h2
              className="text-2xl md:text-3xl font-bold"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6 }}
            >
              {title}
            </motion.h2>
            {viewAllHref && (
              <Link href={viewAllHref} className="text-sm font-medium text-black/60 hover:text-black inline-flex items-center gap-1.5 transition-colors">
                View All Resources <ArrowRight />
              </Link>
            )}
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="group"
              >
                <Link href={card.href} className="block">
                  {/* Thumbnail */}
                  <div className="relative h-36 md:h-40 overflow-hidden bg-[#111]">
                    <Image
                      src={card.imageSrc}
                      alt={card.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  {/* Card body */}
                  <div className="pt-4 pb-3">
                    <div className="flex items-center gap-2 mb-2">
                      {card.category && (
                        <span className="text-[11px] font-semibold uppercase tracking-wide bg-[#cce9f5] text-[#0a6080] rounded px-2 py-0.5">
                          {card.category}
                        </span>
                      )}
                      {card.readTime && (
                        <span className="text-[11px] text-black/40">{card.readTime}</span>
                      )}
                    </div>
                    <h3 className="text-base font-bold leading-snug group-hover:underline underline-offset-2">
                      {card.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* ── Bottom CTA card ──────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10"
          >
            <div className="relative rounded-2xl overflow-hidden bg-[#0b3040] md:grid md:grid-cols-2 min-h-[200px]">
              {/* Left – robot image */}
              <div className="relative h-48 md:h-auto">
                <Image
                  src={bottomCta.imageSrc}
                  alt=""
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0b3040]/70 md:bg-gradient-to-r md:from-transparent md:to-[#0b3040]" />
              </div>

              {/* Right – text + button */}
              <div className="relative z-10 flex flex-col justify-center p-7 md:p-10">
                <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug">{bottomCta.title}</h3>
                <p className="mt-3 text-[14px] text-white/65 leading-relaxed">{bottomCta.subtitle}</p>
                <Link
                  href={bottomCta.ctaHref}
                  className="mt-7 inline-flex items-center gap-2 w-fit rounded-full border border-white/40 text-white text-sm font-medium px-6 py-3 hover:bg-white/10 transition-colors"
                >
                  {bottomCta.ctaText} <ArrowRight />
                </Link>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  );
}
