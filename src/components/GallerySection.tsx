"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { galleryFilters, galleryImages } from "@/lib/data";

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <section className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          subtitle="Certified Expertise, Proven Results"
          title="Vastu Representations"
        />

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {galleryFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`relative rounded border px-6 py-2.5 text-sm font-semibold tracking-widest uppercase transition-all duration-300 ${
                activeFilter === filter.id
                  ? "border-[#d4af37]/50 text-[#1a0f0a]"
                  : "border-[#d4af37]/20 text-[#f5e6d3]/60 hover:border-[#d4af37]/40 hover:text-[#e8c84a]"
              }`}
            >
              {activeFilter === filter.id && (
                <motion.span
                  layoutId="gallery-filter"
                  className="absolute inset-0 rounded bg-gradient-to-r from-[#d4af37] to-[#e8c84a]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{filter.label}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((image, i) => (
              <motion.div
                key={image.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg"
              >
                <Image
                  src={image.src}
                  alt="Gallery"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#6b0f1a]/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-0 rounded-lg border border-transparent transition-colors duration-300 group-hover:border-[#d4af37]/50" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
