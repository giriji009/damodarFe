"use client";

import { useState } from "react";
import VideoHero from "@/components/ui/VideoHero";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <VideoHero
        videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
        fallbackImage="https://placehold.co/1920x1080/0B0B0B/333?text=Contact+Sales"
        title="Contact sales"
        subtitle="Get in touch to learn how our robots can work for you."
        ctaText=""
        ctaHref=""
      />

      <SectionWrapper className="bg-[#0B0B0B]">
        <div className="container-custom max-w-2xl">
          <ScrollReveal className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Request a demo or quote</h2>
            <p className="mt-4 text-white/70">
              Tell us about your use case and we'll get back to you.
            </p>
          </ScrollReveal>

          {submitted ? (
            <ScrollReveal>
              <div className="p-8 rounded-xl border border-white/20 bg-white/[0.05] text-center">
                <h3 className="text-xl font-semibold text-white">Thank you</h3>
                <p className="mt-2 text-white/70">
                  We've received your message and will be in touch soon.
                </p>
              </div>
            </ScrollReveal>
          ) : (
            <ScrollReveal>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">
                    Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 transition-colors"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-white/80 mb-2">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 transition-colors"
                    placeholder="Company name"
                  />
                </div>
                <div>
                  <label htmlFor="interest" className="block text-sm font-medium text-white/80 mb-2">
                    Product interest
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 transition-colors"
                  >
                    <option value="">Select...</option>
                    <option value="spot">Spot</option>
                    <option value="atlas">Atlas</option>
                    <option value="stretch">Stretch</option>
                    <option value="orbit">Orbit</option>
                    <option value="general">General inquiry</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 transition-colors resize-none"
                    placeholder="Tell us about your use case..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full md:w-auto px-8 py-4 bg-white text-black font-semibold rounded hover:bg-white/90 transition-colors"
                >
                  Submit
                </button>
              </form>
            </ScrollReveal>
          )}
        </div>
      </SectionWrapper>
    </>
  );
}
