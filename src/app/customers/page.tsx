"use client";

import VideoHero from "@/components/ui/VideoHero";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTASection from "@/components/ui/CTASection";

const customers = [
  { name: "Oil & Gas", useCase: "Refinery and facility inspection", product: "Spot" },
  { name: "Utilities", useCase: "Substation and grid monitoring", product: "Spot" },
  { name: "Construction", useCase: "Site documentation and progress tracking", product: "Spot" },
  { name: "Manufacturing", useCase: "Warehouse unloading and palletizing", product: "Stretch" },
  { name: "Defense", useCase: "Reconnaissance and CBRN assessment", product: "Spot" },
  { name: "Research", useCase: "Mobility and manipulation research", product: "Atlas" },
];

export default function CustomersPage() {
  return (
    <>
      <VideoHero
        videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
        fallbackImage="https://placehold.co/1920x1080/0B0B0B/333?text=Customers"
        title="Customers worldwide"
        subtitle="Organizations across industries deploy Boston Dynamics robots to solve real-world challenges."
        ctaText="Contact Sales"
        ctaHref="/contact"
      />

      <SectionWrapper className="bg-[#0B0B0B]">
        <div className="container-custom">
          <ScrollReveal className="mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl">
              Who uses our robots
            </h2>
            <p className="mt-6 text-white/70 text-lg max-w-2xl">
              From Fortune 500 companies to government agencies and research institutions.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {customers.map((c, i) => (
              <ScrollReveal key={c.name} delay={i * 0.08}>
                <div className="p-8 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                  <h3 className="text-xl font-semibold text-white">{c.name}</h3>
                  <p className="mt-2 text-white/60 text-sm">{c.useCase}</p>
                  <p className="mt-2 text-white/40 text-xs">Product: {c.product}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <CTASection
        title="Join our growing list of customers"
        primaryCta={{ text: "Contact Sales", href: "/contact" }}
      />
    </>
  );
}
