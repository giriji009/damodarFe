"use client";

import Link from "next/link";
import VideoHero from "@/components/ui/VideoHero";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTASection from "@/components/ui/CTASection";

const values = [
  { title: "Real-world focus", description: "We build robots that work in the environments that matter—factories, refineries, construction sites, and beyond." },
  { title: "Dynamic movement", description: "Our robots move with agility and adaptability, inspired by how humans and animals navigate the world." },
  { title: "Continuous innovation", description: "From research to product, we push the boundaries of what robots can do." },
];

export default function CompanyPage() {
  return (
    <>
      <VideoHero
        videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
        fallbackImage="https://placehold.co/1920x1080/0B0B0B/333?text=Company"
        title="About Boston Dynamics"
        subtitle="We create robots that move like humans and animals, for the real world."
        ctaText="Careers"
        ctaHref="/careers"
      />

      <SectionWrapper className="bg-[#0B0B0B]">
        <div className="container-custom max-w-3xl">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our mission</h2>
            <p className="text-white/80 text-lg leading-relaxed">
              Boston Dynamics is a global leader in mobile robotics. We combine the principles of dynamic control and
              balance with sophisticated mechanical design, cutting-edge electronics, and software for perception and
              navigation. Our robots are used in industries ranging from oil and gas to construction, manufacturing,
              logistics, and defense—and in research institutions worldwide.
            </p>
          </ScrollReveal>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-[#111]">
        <div className="container-custom">
          <ScrollReveal className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">What we believe</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.1}>
                <div className="p-8 rounded-xl border border-white/10 bg-white/[0.02]">
                  <h3 className="text-xl font-semibold text-white">{v.title}</h3>
                  <p className="mt-3 text-white/60 text-sm leading-relaxed">{v.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <CTASection
        title="Join us"
        subtitle="We're always looking for talented people who want to build the future of robotics."
        primaryCta={{ text: "View Careers", href: "/careers" }}
        secondaryCta={{ text: "Contact", href: "/contact" }}
      />
    </>
  );
}
