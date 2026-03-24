"use client";

import { useEffect } from "react";

/**
 * Initializes Lenis smooth scrolling. Call once in root layout.
 * Tuned for trackpad: smoothWheel OFF so trackpad's native momentum isn't doubled.
 * Snappier lerp and wheel multiplier for better feel on laptop trackpads.
 */
export function useLenis() {
  useEffect(() => {
    let lenis: { raf: (time: number) => void; destroy: () => void } | null = null;
    let rafId: number | undefined;

    const init = async () => {
      try {
        const Lenis = (await import("@studio-freight/lenis")).default;
        lenis = new Lenis({
          duration: 1,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical",
          // Critical for trackpad: don't add extra momentum on top of native trackpad inertia
          smoothWheel: false,
          // Slightly reduce so trackpad isn't oversensitive
          wheelMultiplier: 0.85,
          lerp: 0.1,
        });

        function raf(time: number) {
          lenis?.raf(time);
          rafId = requestAnimationFrame(raf);
        }
        rafId = requestAnimationFrame(raf);
      } catch {
        // Fallback: native scroll
      }
    };

    init();

    return () => {
      if (rafId != null) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);
}
