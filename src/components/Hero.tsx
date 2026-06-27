"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden">
      {/* Mandala rings */}
      <div className="absolute top-1/2 right-0 h-[520px] w-[520px] -translate-y-1/2 translate-x-1/4 rounded-full border border-[#d4af37]/15 animate-rotate-slow" />
      <div
        className="absolute top-1/2 right-0 h-[420px] w-[420px] -translate-y-1/2 translate-x-1/4 rounded-full border border-[#e8860c]/10 animate-rotate-slow"
        style={{ animationDirection: "reverse", animationDuration: "35s" }}
      />
      <div className="absolute top-1/2 right-0 h-[320px] w-[320px] -translate-y-1/2 translate-x-1/4 rounded-full border border-dashed border-[#6b0f1a]/20 animate-rotate-slow" style={{ animationDuration: "50s" }} />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 py-20 lg:flex-row lg:py-32">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-6 inline-flex items-center gap-3 rounded border border-[#d4af37]/35 bg-[#d4af37]/8 px-5 py-2 text-xs font-semibold tracking-[0.25em] text-[#e8c84a] uppercase"
          >
            <span className="text-base text-[#d4af37]">ॐ</span>
            Vastu &amp; Astrology Experts
            <span className="text-base text-[#d4af37]">ॐ</span>
          </motion.div>

          <h1 className="font-display text-4xl leading-tight font-bold tracking-tight md:text-5xl lg:text-6xl xl:text-7xl">
            <span className="block text-[#fff8f0]">Align Your Space,</span>
            <span className="glow-text mt-2 block">Align Your Life</span>
          </h1>

          <p className="mt-2 font-display text-sm tracking-[0.3em] text-[#d4af37]/70 uppercase">
            Where Universal Energy Flows Into Your Life
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#f5e6d3]/65 lg:text-xl">
            Expert Vastu solutions blending timeless wisdom with modern living
            for balanced living environments.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link href="/price" className="btn-primary group">
              Get a Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="btn-outline">
              Contact Us
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative hidden flex-1 md:block"
        >
          <div className="relative mx-auto max-w-md">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#d4af37]/25 via-[#e8860c]/15 to-[#6b0f1a]/20 blur-3xl animate-pulse-glow" />
            <div className="glow-border relative rounded-lg p-1">
              <div className="overflow-hidden rounded-lg bg-[#1a0f0a]/60 backdrop-blur-sm">
                <Image
                  src="/img/head1.png"
                  alt="Vastu Consultant"
                  width={500}
                  height={600}
                  className="animate-float w-full object-cover"
                  priority
                />
              </div>
            </div>
            <motion.div
              className="absolute -bottom-4 -left-4 rounded-lg border border-[#d4af37]/20 glass-card px-5 py-3"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <p className="font-display text-2xl font-bold text-[#d4af37]">12+</p>
              <p className="text-xs text-[#f5e6d3]/50">Years Experience</p>
            </motion.div>
            <motion.div
              className="absolute -top-4 -right-4 rounded-lg border border-[#e8860c]/20 glass-card px-5 py-3"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <p className="font-display text-2xl font-bold text-[#e8860c]">500+</p>
              <p className="text-xs text-[#f5e6d3]/50">Happy Clients</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom decorative divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent" />
    </section>
  );
}
