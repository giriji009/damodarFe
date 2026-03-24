"use client";

import Link from "next/link";
import VideoHero from "@/components/ui/VideoHero";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTASection from "@/components/ui/CTASection";

const teams = [
  { name: "Robotics Engineering", description: "Mechanical, electrical, and software roles building our robots." },
  { name: "Perception & Autonomy", description: "Computer vision, ML, and navigation." },
  { name: "Product & Operations", description: "Bringing robots from lab to production and customers." },
  { name: "Business & Sales", description: "Growing our customer base and partnerships." },
];

export default function CareersPage() {
  return (
    <>
      <VideoHero
        videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
        fallbackImage="https://placehold.co/1920x1080/0B0B0B/333?text=Careers"
        title="Build the future of robotics"
        subtitle="Join a team that's pushing the boundaries of what robots can do."
        ctaText="View Open Roles"
        ctaHref="#teams"
      />

      <SectionWrapper id="teams" className="bg-[#0B0B0B]">
        <div className="container-custom">
          <ScrollReveal className="mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl">
              Where you can make an impact
            </h2>
            <p className="mt-6 text-white/70 text-lg max-w-2xl">
              We're hiring across engineering, product, and business. Find your team.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teams.map((team, i) => (
              <ScrollReveal key={team.name} delay={i * 0.08}>
                <div className="p-8 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                  <h3 className="text-xl font-semibold text-white">{team.name}</h3>
                  <p className="mt-2 text-white/60 text-sm">{team.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.3} className="mt-12 text-center">
            <p className="text-white/60 mb-4">Open roles are listed on our careers site.</p>
            <a
              href="https://www.bostondynamics.com/careers"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded hover:bg-white/90 transition-colors"
            >
              Visit Careers Site
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </ScrollReveal>
        </div>
      </SectionWrapper>

      <CTASection
        title="Ready to build with us?"
        primaryCta={{ text: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
