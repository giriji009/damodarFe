"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import VideoHero from "@/components/ui/VideoHero";
import SectionWrapper from "@/components/ui/SectionWrapper";
import FeatureGrid from "@/components/ui/FeatureGrid";
import CTASection from "@/components/ui/CTASection";
import ScrollReveal from "@/components/ui/ScrollReveal";
import productsData from "@/data/products.json";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const product = productsData.products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center container-custom">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white">Product not found</h1>
          <Link href="/products" className="mt-4 inline-block text-white/80 hover:text-white">
            Back to products
          </Link>
        </div>
      </div>
    );
  }

  const specs = product.specs as unknown as Record<string, string>;
  const specEntries = Object.entries(specs ?? {});

  return (
    <>
      <VideoHero
        videoSrc={product.heroVideo}
        fallbackImage={product.heroFallbackImage}
        title={product.name}
        subtitle={product.tagline}
        ctaText="Contact Sales"
        ctaHref="/contact"
      />

      <SectionWrapper className="bg-[#0B0B0B]">
        <div className="container-custom max-w-3xl">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Overview</h2>
            <p className="text-white/80 text-lg leading-relaxed">{product.description}</p>
          </ScrollReveal>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-[#111]">
        <div className="container-custom">
          <ScrollReveal className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Features</h2>
          </ScrollReveal>
          <FeatureGrid features={product.features} columns={4} />
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-[#0B0B0B]">
        <div className="container-custom">
          <ScrollReveal className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Use cases</h2>
          </ScrollReveal>
          <div className="flex flex-wrap gap-3">
            {(product.useCases || []).map((useCase: string, i: number) => (
              <ScrollReveal key={useCase} delay={i * 0.05}>
                <span className="inline-block px-5 py-2.5 rounded-full border border-white/20 text-white/90 bg-white/[0.03]">
                  {useCase}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {specEntries.length > 0 && (
        <SectionWrapper className="bg-[#111]">
          <div className="container-custom">
            <ScrollReveal className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Specifications</h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {specEntries.map(([key, value], i) => (
                <ScrollReveal key={key} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-white/10 bg-white/[0.02]">
                    <dt className="text-sm uppercase tracking-wider text-white/50">{key}</dt>
                    <dd className="mt-2 text-lg font-semibold text-white">{value}</dd>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </SectionWrapper>
      )}

      <CTASection
        title={`Interested in ${product.name}?`}
        subtitle="Get in touch with our sales team to discuss deployment."
        primaryCta={{ text: "Contact Sales", href: "/contact" }}
      />
    </>
  );
}
