"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { aboutContent } from "@/lib/data";

interface AboutSectionProps {
  showButton?: boolean;
}

export default function AboutSection({ showButton = true }: AboutSectionProps) {
  return (
    <section className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-lg bg-gradient-to-br from-[#d4af37]/15 to-[#6b0f1a]/15 blur-2xl" />
            <div className="glow-border relative overflow-hidden rounded-lg">
              <Image
                src={aboutContent.image}
                alt="About Vastu Consultants"
                width={600}
                height={500}
                className="w-full object-cover"
              />
            </div>
          </motion.div>

          <div>
            <SectionHeader
              subtitle={aboutContent.subtitle}
              title={aboutContent.title}
              align="left"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 leading-relaxed text-[#f5e6d3]/65"
            >
              {aboutContent.paragraphs.map((p, i) => (
                <p key={i}>
                  {i === 0 ? (
                    <>
                      The foundation of my journey in Vastu and astrology was
                      built on a deep passion for helping others find balance
                      and clarity in life. I am{" "}
                      <strong className="text-[#d4af37]">
                        Acharaya Madhu Ahuja ji
                      </strong>
                      , a certified astrologer and vastu consultant with over{" "}
                      <strong className="text-[#e8860c]">12 years</strong> of
                      experience. Backed by numerous professional certifications
                      and years of dedicated practice, I have guided countless
                      individuals toward emotional peace, career stability,
                      harmonious relationships, and spiritual growth.
                    </>
                  ) : (
                    p
                  )}
                </p>
              ))}
            </motion.div>
            {showButton && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-8"
              >
                <Link href="/about" className="btn-primary group inline-flex">
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
