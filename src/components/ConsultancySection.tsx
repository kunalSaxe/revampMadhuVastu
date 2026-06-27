"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { consultancyText } from "@/lib/data";

export default function ConsultancySection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/8 via-[#6b0f1a]/15 to-[#e8860c]/8" />
      <div className="absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="mb-4 inline-block text-xl text-[#d4af37]/50">✦</span>
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            <span className="glow-text">Consultancy with us.</span>
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-[#f5e6d3]/65">
            {consultancyText.split("Acharaya Madhu Ahuja Ji")[0]}
            <strong className="text-[#d4af37]">Acharaya Madhu Ahuja Ji</strong>
            {consultancyText.split("Acharaya Madhu Ahuja Ji")[1]}
          </p>

          <Link href="/contact" className="btn-primary group mt-10 inline-flex">
            Get a Quote
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
