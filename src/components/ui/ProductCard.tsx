"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface ProductCardProps {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  index?: number;
}

export default function ProductCard({ slug, name, tagline, image, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/products/${slug}`} className="group block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#111]">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <h3 className="text-2xl md:text-3xl font-bold group-hover:underline underline-offset-4">
              {name}
            </h3>
            <p className="text-white/70 mt-1">{tagline}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
