"use client";

import Link from "next/link";
import VideoHero from "@/components/ui/VideoHero";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ProductCard from "@/components/ui/ProductCard";
import ProductSpotlightSection from "@/components/ui/ProductSpotlightSection";
import SolutionsImageGrid from "@/components/ui/SolutionsImageGrid";
import ResourcesSection from "@/components/ui/ResourcesSection";
import ScrollReveal from "@/components/ui/ScrollReveal";
import productsData from "@/data/products.json";

export default function HomePage() {
  const products = productsData.products;
  const spot    = products.find((p) => p.slug === "spot");
  const stretch = products.find((p) => p.slug === "stretch");
  const atlas   = products.find((p) => p.slug === "atlas");

  const spotImage    = spot?.heroFallbackImage    ?? "https://placehold.co/1200x900/0B0B0B/9fd3ff?text=Spot";
  const stretchImage = stretch?.heroFallbackImage ?? "https://placehold.co/1200x900/0a3040/9fd3ff?text=Stretch";
  const atlasImage   = atlas?.heroFallbackImage   ?? "https://placehold.co/1200x900/0B0B0B/9fd3ff?text=Atlas";

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <VideoHero
        videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
        fallbackImage="https://placehold.co/1920x1080/0B0B0B/333?text=Boston+Dynamics"
        title="Robots that move like humans and animals"
        subtitle="Creating dynamic robots and software for the real world. From inspection to logistics, our robots are built to work where you need them."
        ctaText="Explore Solutions"
        ctaHref="/solutions"
      />

      {/* ── Products grid ──────────────────────────────────── */}
      <SectionWrapper id="products" className="bg-[#0B0B0B]">
        <div className="container-custom">
          <ScrollReveal className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">Our robots</h2>
            <p className="mt-4 text-white/70 text-lg max-w-2xl">
              From agile quadrupeds to humanoids and warehouse automation—each platform built for real-world applications.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {products.map((p, i) => (
              <ProductCard key={p.id} slug={p.slug} name={p.name} tagline={p.tagline} image={p.heroFallbackImage} index={i} />
            ))}
          </div>
          <ScrollReveal delay={0.2} className="mt-12 text-center">
            <Link href="/products" className="inline-flex items-center gap-2 text-white font-semibold hover:text-white/80 transition-colors">
              View all products
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </ScrollReveal>
        </div>
      </SectionWrapper>

      {/* ── Spot spotlight ─────────────────────────────────────
          White bg | text LEFT (narrow) | image RIGHT (wide)
          Logo strip centred above the 2-col layout
      ──────────────────────────────────────────────────────── */}
      <ProductSpotlightSection
        variant="light"
        imageOverlap
        topLogos={[
          { label: "DHL" },
          { label: "bp" },
          { label: "National Grid" },
          { label: "Turner" },
          { label: "Woodside" },
          { label: "MAERSK" },
          { label: "VT Engineering" },
        ]}
        heading={"Your teammate, your tool.\nMeet Spot."}
        description="Our agile mobile robot will redefine your day-to-day—working anywhere you need it, gathering data, keeping people out of harm's way, and exploring without boundaries."
        ctaText="Learn About Spot"
        ctaHref="/products/spot"
        imageSrc={spotImage}
        imageAlt="Spot robot"
      />

      {/* ── Stretch spotlight ──────────────────────────────────
          Teal bg | image LEFT | text RIGHT  (reverse=true)
      ──────────────────────────────────────────────────────── */}
      <ProductSpotlightSection
        variant="teal"
        reverse
        heading={"The Future of\nWarehouse Automation"}
        description="Use Stretch to streamline case handling and warehouse automation. Easy to deploy and flexible, Stretch keeps your operations moving."
        ctaText="Learn About Stretch"
        ctaHref="/products/stretch"
        imageSrc={stretchImage}
        imageAlt="Stretch warehouse robot"
      />

      {/* ── Atlas spotlight ────────────────────────────────────
          White bg | text LEFT | image RIGHT  (no reverse)
      ──────────────────────────────────────────────────────── */}
      <ProductSpotlightSection
        variant="light"
        heading={"Embodied Manufacturing\nIntelligence"}
        description="Atlas isn't just built for our world — it's built to transform it. Atlas has evolved to revolutionize industrial workspaces, bringing unmatched robotic strength and intelligent autonomy."
        ctaText="Learn About Atlas"
        ctaHref="/products/atlas"
        imageSrc={atlasImage}
        imageAlt="Atlas humanoid robot"
      />

      {/* ── Solutions for the real world ───────────────────────
          White bg | 3×2 image tile grid | Industries dark tile
      ──────────────────────────────────────────────────────── */}
      <SolutionsImageGrid
        title="Solutions for the real world"
        description="Give your team the tools to make work better: find solutions to keep your operations productive and keep your people safe."
        tiles={[
          {
            title: "Inspection",
            imageSrc: "https://placehold.co/800x600/0a1a2a/4a90d9?text=Inspection",
            href: "/solutions",
          },
          {
            title: "Digital Twin",
            imageSrc: "https://placehold.co/800x600/0a1a2a/4a90d9?text=Digital+Twin",
            href: "/solutions",
          },
          {
            title: "Warehouse Automation",
            imageSrc: "https://placehold.co/800x600/1a2a0a/4a9049?text=Warehouse",
            href: "/solutions",
          },
          {
            title: "Safety & Response",
            imageSrc: "https://placehold.co/800x600/0a1a2a/4a90d9?text=Safety",
            href: "/solutions",
          },
          {
            title: "Research & Development",
            imageSrc: "https://placehold.co/800x600/1a0a2a/904ad9?text=R%26D",
            href: "/solutions",
          },
          {
            kind: "industries",
            title: "Industries",
            description: "More than just a robotics company, we deliver results in manufacturing, logistics, and beyond. See how our robots are being put to work in your industry.",
            imageSrc: "https://placehold.co/1100x800/0B0B0B/2A4A6A?text=Industries",
            href: "/industries",
          },
        ]}
      />

      {/* ── Resources + Orbit CTA ──────────────────────────────
          Journey banner → Orbit full-width panel → Resource cards → Bottom CTA
      ──────────────────────────────────────────────────────── */}
      <ResourcesSection
        journeyBanner={{
          title: "Hundreds of leading companies are automating tedious and hazardous work with mobile robots.",
          body: "See how you can get started building connected, data-driven processes, streamlining operations, and improving predictability.",
          ctaText: "Get Your Guide",
          ctaHref: "/contact",
        }}
        orbitPanel={{
          backgroundImageSrc: "https://placehold.co/1920x700/0B0B0B/1a3a4a?text=Orbit+Dashboard",
          heading: "Enterprise Data.\nTransformational\nInsight.",
          description: "Orbit is your window into every level of your facility and enterprise. Stay one step ahead of operations, reliability and safety with insights at your fingertips.",
          ctaText: "See Orbit in Action",
          ctaHref: "/products/orbit",
        }}
        title="Robotics & automation resources"
        viewAllHref="/solutions"
        cards={[
          {
            title: "Enterprise Robotics, Redefined",
            category: "Products",
            readTime: "8 min read",
            imageSrc: "https://placehold.co/900x600/0a1a2a/4a90d9?text=Enterprise",
            href: "/contact",
          },
          {
            title: "Inside the Stretch Lab",
            category: "Warehouse Robotics",
            readTime: "3 min read",
            imageSrc: "https://placehold.co/900x600/1a2a0a/4a9049?text=Stretch+Lab",
            href: "/contact",
          },
          {
            title: "See Your Facility Like Never Before",
            category: "Product News",
            readTime: "6 min read",
            imageSrc: "https://placehold.co/900x600/0a1a2a/4a90d9?text=Facility",
            href: "/contact",
          },
        ]}
        bottomCta={{
          imageSrc: "https://placehold.co/900x500/0B0B0B/2A4A6A?text=Spot+Robot",
          title: "Start building tomorrow's solutions today.",
          subtitle: "Have a question about our robots? Reach out to our team.",
          ctaText: "Get Started",
          ctaHref: "/contact",
        }}
      />
    </>
  );
}
