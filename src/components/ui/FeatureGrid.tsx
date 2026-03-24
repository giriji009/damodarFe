"use client";

import { motion } from "framer-motion";

export interface FeatureItem {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

interface FeatureGridProps {
  features: FeatureItem[];
  columns?: 2 | 3 | 4;
}

export default function FeatureGrid({ features, columns = 3 }: FeatureGridProps) {
  return (
    <div
      className={`grid gap-8 md:gap-12 ${
        columns === 2
          ? "md:grid-cols-2"
          : columns === 4
          ? "md:grid-cols-2 lg:grid-cols-4"
          : "md:grid-cols-2 lg:grid-cols-3"
      }`}
    >
      {features.map((feature, i) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="group p-6 rounded-lg border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300"
        >
          {feature.icon && (
            <div className="mb-4 text-white/80 group-hover:text-white transition-colors">
              {feature.icon}
            </div>
          )}
          <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
          <p className="text-white/60 text-sm leading-relaxed">{feature.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
