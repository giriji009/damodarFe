"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface VideoHeroProps {
  videoSrc?: string;
  fallbackImage?: string;
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  /** Use static image on mobile for performance */
  mobileImage?: string;
}

export default function VideoHero({
  videoSrc,
  fallbackImage = "/images/hero-fallback.jpg",
  title,
  subtitle,
  ctaText = "Explore Solutions",
  ctaHref = "/solutions",
  mobileImage,
}: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(typeof window !== "undefined" && window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const showVideo = videoSrc && !isMobile && !videoError;
  const showFallback = !showVideo || !videoLoaded;

  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden">
      {/* Background: video or image */}
      <div className="absolute inset-0">
        {showVideo && (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover scale-105 animate-zoom-slow"
            autoPlay
            loop
            muted
            playsInline
            onLoadedData={() => setVideoLoaded(true)}
            onError={() => setVideoError(true)}
            poster={fallbackImage}
          >
            <source src={videoSrc} type="video/mp4" />
            <source src={videoSrc.replace(".mp4", ".webm")} type="video/webm" />
          </video>
        )}
        {(showFallback || isMobile) && (
          <div
            className="absolute inset-0 bg-[#0B0B0B] bg-cover bg-center"
            style={fallbackImage ? { backgroundImage: `url(${fallbackImage})` } : undefined}
          />
        )}
      </div>

      {/* Dark gradient overlay for readability */}
      <div className="video-hero-overlay absolute inset-0 z-10" />

      {/* Content - left aligned */}
      <div className="relative z-20 h-full flex flex-col justify-center container-custom">
        <div className="max-w-2xl">
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              className="mt-6 text-lg md:text-xl text-white/80 max-w-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {subtitle}
            </motion.p>
          )}
          {ctaText && ctaHref && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8"
            >
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded hover:bg-white/90 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                {ctaText}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
