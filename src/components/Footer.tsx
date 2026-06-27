"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-[#d4af37]/15">
      <div className="absolute inset-0 bg-gradient-to-t from-[#6b0f1a]/20 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-6 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="/"
            className="font-display text-3xl font-bold tracking-wider text-[#fff8f0]"
          >
            V<span className="text-[#d4af37]">a</span>stu
          </Link>

          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4af37]/50" />
            <span className="text-[#d4af37]">✦</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4af37]/50" />
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#f5e6d3]/60 italic">
            &ldquo;{siteConfig.tagline}&rdquo;
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-[#f5e6d3]/70 transition-colors hover:text-[#d4af37]"
            >
              <Phone className="h-4 w-4" />
              {siteConfig.phone}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 text-[#f5e6d3]/70 transition-colors hover:text-[#d4af37]"
            >
              <Mail className="h-4 w-4" />
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#f5e6d3]/70 transition-colors hover:text-[#d4af37]"
            >
              <InstagramIcon className="h-4 w-4" />
              @{siteConfig.instagram.handle}
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
