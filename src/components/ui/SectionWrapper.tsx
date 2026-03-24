"use client";

import { motion } from "framer-motion";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  /** Optional id for anchor links */
  id?: string;
  /** Framer motion variants for children stagger */
  as?: "section" | "div";
}

export default function SectionWrapper({ children, className = "", id, as: Component = "section" }: SectionWrapperProps) {
  return (
    <Component
      id={id}
      className={`section-padding ${className}`}
    >
      {children}
    </Component>
  );
}
