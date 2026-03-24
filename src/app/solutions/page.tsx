"use client";

import Link from "next/link";
import VideoHero from "@/components/ui/VideoHero";
import SectionWrapper from "@/components/ui/SectionWrapper";
import CTASection from "@/components/ui/CTASection";
import ScrollReveal from "@/components/ui/ScrollReveal";

const solutions = [
  {
    title: "Inspection & Monitoring",
    description: "Deploy autonomous robots for remote inspection in hazardous or hard-to-reach environments. Reduce risk and cost while improving data quality.",
    href: "/products/spot",
  },
  {
    title: "Security & Patrol",
    description: "24/7 mobile security and patrol with persistent monitoring, incident detection, and remote response capabilities.",
    href: "/products/spot",
  },
  {
    title: "Research & Development",
    description: "Platforms for advancing robotics research. Atlas and Spot enable cutting-edge work in mobility and manipulation.",
    href: "/products/atlas",
  },
  {
    title: "Warehouse & Logistics",
    description: "Automate truck unloading, palletizing, and material handling. Stretch integrates with your existing warehouse systems.",
    href: "/products/stretch",
  },
  {
    title: "Fleet Management",
    description: "Orbit software lets you manage, schedule, and scale your robot fleet from a single dashboard.",
    href: "/products/orbit",
  },
  {
    title: "Custom Applications",
    description: "Build custom solutions with our APIs, SDKs, and payload options. Adapt our robots to your unique use case.",
    href: "/contact",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <VideoHero
        videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
        fallbackImage="https://placehold.co/1920x1080/0B0B0B/333?text=Solutions"
        title="Solutions for the real world"
        subtitle="From inspection to logistics, our robots and software are designed to integrate into your operations."
        ctaText="Explore Products"
        ctaHref="/products"
      />

      <SectionWrapper className="bg-[#0B0B0B]">
        <div className="container-custom">
          <ScrollReveal className="mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl">
              Deploy robotics where it matters
            </h2>
            <p className="mt-6 text-white/70 text-lg max-w-2xl">
              Whether you need to inspect assets, secure a site, advance research, or automate logistics—we have a solution.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((sol, i) => (
              <ScrollReveal key={sol.title} delay={i * 0.08}>
                <Link
                  href={sol.href}
                  className="group block p-8 rounded-xl border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300 h-full"
                >
                  <h3 className="text-xl font-semibold text-white group-hover:underline underline-offset-4">
                    {sol.title}
                  </h3>
                  <p className="mt-3 text-white/60 text-sm leading-relaxed">{sol.description}</p>
                  <span className="inline-flex items-center gap-2 mt-4 text-white/80 font-medium group-hover:gap-3 transition-all">
                    Learn more
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <CTASection
        title="Find the right solution for your operations"
        subtitle="Our team can help you identify where robotics can have the biggest impact."
        primaryCta={{ text: "Contact Sales", href: "/contact" }}
        secondaryCta={{ text: "View Industries", href: "/industries" }}
      />
    </>
  );
}
