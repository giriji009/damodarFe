"use client";

import Link from "next/link";
import Image from "next/image";
import VideoHero from "@/components/ui/VideoHero";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollReveal from "@/components/ui/ScrollReveal";
import productsData from "@/data/products.json";

export default function ProductsPage() {
  const products = productsData.products;

  return (
    <>
      <VideoHero
        videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
        fallbackImage="https://placehold.co/1920x1080/0B0B0B/333?text=Our+Products"
        title="Our products"
        subtitle="Robots and software built for real-world applications. Explore Spot, Atlas, Stretch, and Orbit."
        ctaText="Contact Sales"
        ctaHref="/contact"
      />

      <SectionWrapper className="bg-[#0B0B0B]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {products.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.1}>
                <Link href={`/products/${product.slug}`} className="group block">
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-[#111]">
                    <Image
                      src={product.heroFallbackImage}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <h2 className="text-3xl md:text-4xl font-bold text-white">{product.name}</h2>
                      <p className="text-white/80 mt-2">{product.tagline}</p>
                      <span className="inline-flex items-center gap-2 mt-4 text-white font-semibold group-hover:gap-3 transition-all">
                        Learn more
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
