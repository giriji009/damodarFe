"use client";

import Link from "next/link";
import VideoHero from "@/components/ui/VideoHero";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTASection from "@/components/ui/CTASection";

const industries = [
  {
    id: "energy",
    name: "Energy & Utilities",
    description: "Inspect refineries, power plants, and infrastructure. Reduce confined-space entry and improve safety.",
    link: "/products/spot",
  },
  {
    id: "construction",
    name: "Construction",
    description: "Monitor job sites, document progress, and enhance safety with autonomous mobile robots.",
    link: "/products/spot",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    description: "Automate material handling, quality checks, and logistics within the factory floor.",
    link: "/products/stretch",
  },
  {
    id: "defense",
    name: "Defense & Government",
    description: "Deploy robots for reconnaissance, CBRN assessment, and operations in contested environments.",
    link: "/products/spot",
  },
  {
    id: "logistics",
    name: "Logistics & Warehousing",
    description: "Unload trucks, build pallets, and move goods with Stretch and fleet management software.",
    link: "/products/stretch",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <VideoHero
        videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
        fallbackImage="https://placehold.co/1920x1080/0B0B0B/333?text=Industries"
        title="Industries we serve"
        subtitle="From energy to logistics, our robots are at work across sectors—solving real problems in the real world."
        ctaText="Explore Solutions"
        ctaHref="/solutions"
      />

      <SectionWrapper className="bg-[#0B0B0B]">
        <div className="container-custom">
          <ScrollReveal className="mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl">
              Where our robots work
            </h2>
            <p className="mt-6 text-white/70 text-lg max-w-2xl">
              Industries worldwide use Boston Dynamics robots to improve safety, efficiency, and outcomes.
            </p>
          </ScrollReveal>
          <div className="space-y-4">
            {industries.map((ind, i) => (
              <ScrollReveal key={ind.id} delay={i * 0.06}>
                <Link
                  href={ind.link}
                  id={ind.id}
                  className="group block p-8 md:p-10 rounded-xl border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white group-hover:underline underline-offset-4">
                        {ind.name}
                      </h3>
                      <p className="mt-2 text-white/60 max-w-2xl">{ind.description}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-white/80 font-medium group-hover:gap-3 transition-all shrink-0">
                      Learn more
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <CTASection
        title="Bring robotics to your industry"
        primaryCta={{ text: "Contact Sales", href: "/contact" }}
        secondaryCta={{ text: "View Customers", href: "/customers" }}
      />
    </>
  );
}
