"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { services } from "@/lib/data";

export default function ServicesSection() {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#6b0f1a]/8 to-transparent" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          subtitle="What we do"
          title="Expert Consultancy Services"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`group relative overflow-hidden rounded-lg p-8 transition-all duration-500 ${
                service.featured
                  ? "glass-card glow-border bg-gradient-to-br from-[#d4af37]/12 to-[#6b0f1a]/10"
                  : "glass-card hover:border-[#d4af37]/30"
              }`}
            >
              <div className="absolute top-0 right-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-[#e8860c]/5 transition-all group-hover:bg-[#e8860c]/10" />

              <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-lg border border-[#d4af37]/20 bg-gradient-to-br from-[#d4af37]/20 to-[#6b0f1a]/20">
                <Image
                  src={service.icon}
                  alt={service.title}
                  width={48}
                  height={48}
                  className={service.iconSize}
                />
              </div>

              <h3 className="mb-3 font-display text-lg font-semibold text-[#fff8f0]">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#f5e6d3]/55">
                {service.description}
              </p>

              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#d4af37] to-[#e8860c] transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
