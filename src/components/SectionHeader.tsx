"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  subtitle: string;
  title: string;
  align?: "center" | "left";
}

export default function SectionHeader({
  subtitle,
  title,
  align = "center",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${align === "center" ? "text-center" : "text-left"}`}
    >
      <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.3em] text-[#d4af37] uppercase">
        <span className="text-[#d4af37]/50">✦</span>
        {subtitle}
        <span className="text-[#d4af37]/50">✦</span>
      </span>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#fff8f0] md:text-4xl lg:text-5xl">
        <span className="glow-text">{title}</span>
      </h2>
      <div
        className={`mt-4 flex items-center gap-2 ${align === "center" ? "justify-center" : ""}`}
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#d4af37]/60" />
        <span className="h-1 w-1 rotate-45 bg-[#d4af37]" />
        <span className="h-px w-16 bg-gradient-to-r from-[#d4af37] to-[#e8860c]" />
        <span className="h-1 w-1 rotate-45 bg-[#e8860c]" />
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#e8860c]/60" />
      </div>
    </motion.div>
  );
}
