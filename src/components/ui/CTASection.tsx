"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface CTASectionProps {
  title: string;
  subtitle?: string;
  primaryCta?: { text: string; href: string };
  secondaryCta?: { text: string; href: string };
  className?: string;
}

export default function CTASection({
  title,
  subtitle,
  primaryCta = { text: "Contact Sales", href: "/contact" },
  secondaryCta,
  className = "",
}: CTASectionProps) {
  return (
    <section className={`section-padding bg-[#111] ${className}`}>
      <div className="container-custom text-center">
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {title}
        </motion.h2>
        {subtitle && (
          <motion.p
            className="mt-4 text-white/70 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {subtitle}
          </motion.p>
        )}
        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link
            href={primaryCta.href}
            className="px-8 py-4 bg-white text-black font-semibold rounded hover:bg-white/90 transition-all hover:scale-[1.02]"
          >
            {primaryCta.text}
          </Link>
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className="px-8 py-4 border border-white/30 text-white font-semibold rounded hover:bg-white/10 transition-all"
            >
              {secondaryCta.text}
            </Link>
          )}
        </motion.div>
      </div>
    </section>
  );
}
