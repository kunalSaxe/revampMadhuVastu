"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
}

export default function PageHeader({ title }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-[#6b0f1a]/25 to-transparent" />
      <div className="absolute inset-0 mandala-bg opacity-40" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-7xl px-6 text-center"
      >
        <span className="mb-4 inline-block text-2xl text-[#d4af37]/60">ॐ</span>
        <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl">
          <span className="glow-text">{title}</span>
        </h1>
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-[#f5e6d3]/50">
          <Link href="/" className="transition-colors hover:text-[#d4af37]">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 text-[#d4af37]/50" />
          <span className="text-[#d4af37]">{title}</span>
        </div>
      </motion.div>
    </section>
  );
}
