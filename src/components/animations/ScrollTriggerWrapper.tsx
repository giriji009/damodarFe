"use client";

import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollTriggerWrapperProps {
  children: ReactNode;
  className?: string;
  /** Animation: fade, slideUp, slideLeft, scale */
  animation?: "fade" | "slideUp" | "slideLeft" | "scale";
  start?: string;
  end?: string;
  scrub?: boolean | number;
}

export default function ScrollTriggerWrapper({
  children,
  className = "",
  animation = "slideUp",
  start = "top 85%",
  end = "bottom 15%",
  scrub = false,
}: ScrollTriggerWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const animMap = {
      fade: { opacity: 0 },
      slideUp: { opacity: 0, y: 60 },
      slideLeft: { opacity: 0, x: 60 },
      scale: { opacity: 0, scale: 0.95 },
    };
    const to = {
      fade: { opacity: 1 },
      slideUp: { opacity: 1, y: 0 },
      slideLeft: { opacity: 1, x: 0 },
      scale: { opacity: 1, scale: 1 },
    };

    gsap.fromTo(el, animMap[animation], {
      ...to[animation],
      duration: scrub ? 1 : 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start,
        end,
        scrub: scrub === true ? 1 : scrub,
        toggleActions: scrub ? "play none none reverse" : "play none none none",
      },
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [animation, start, end, scrub]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
