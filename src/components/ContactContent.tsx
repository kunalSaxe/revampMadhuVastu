"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { contactContent, siteConfig } from "@/lib/data";

export default function ContactContent() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeader subtitle="Get In Touch" title="For Any Query" />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl font-bold text-[#fff8f0] md:text-3xl">
              {contactContent.title}
            </h3>
            <div className="mt-6 space-y-4 leading-relaxed text-[#f5e6d3]/65">
              {contactContent.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="glow-border overflow-hidden rounded-lg">
              <Image
                src="/img/about.png"
                alt="Contact Vastu Consultants"
                width={600}
                height={500}
                className="w-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <motion.a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="glass-card glow-border group flex items-start gap-5 rounded-lg p-8 transition-all"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[#d4af37]/20 bg-gradient-to-br from-[#d4af37]/20 to-[#6b0f1a]/20 transition-colors group-hover:from-[#d4af37]/30 group-hover:to-[#6b0f1a]/30">
              <Phone className="h-6 w-6 text-[#d4af37]" />
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold text-[#fff8f0]">
                Phone
              </h4>
              <p className="mt-2 text-[#f5e6d3]/65">{siteConfig.phone}</p>
              <p className="text-[#f5e6d3]/65">{siteConfig.phoneDelhi}</p>
            </div>
          </motion.a>

          <motion.a
            href={`mailto:${siteConfig.email}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="glass-card glow-border group flex items-start gap-5 rounded-lg p-8 transition-all"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[#d4af37]/20 bg-gradient-to-br from-[#d4af37]/20 to-[#6b0f1a]/20 transition-colors group-hover:from-[#d4af37]/30 group-hover:to-[#6b0f1a]/30">
              <Mail className="h-6 w-6 text-[#d4af37]" />
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold text-[#fff8f0]">
                Email
              </h4>
              <p className="mt-2 text-[#f5e6d3]/65">{siteConfig.email}</p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
