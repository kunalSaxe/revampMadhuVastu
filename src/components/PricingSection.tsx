"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { pricingPlans } from "@/lib/data";

export default function PricingSection() {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#d4af37]/5 to-transparent" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          subtitle="Consultancy Package"
          title="Consultancy Pricing Plan"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative flex flex-col overflow-hidden rounded-lg p-8 ${
                plan.featured
                  ? "glow-border bg-gradient-to-b from-[#d4af37]/12 to-[#6b0f1a]/10"
                  : "glass-card"
              }`}
            >
              {plan.popular && (
                <span className="absolute top-4 right-4 rounded border border-[#d4af37]/40 bg-gradient-to-r from-[#d4af37] to-[#e8c84a] px-3 py-1 text-xs font-bold text-[#1a0f0a] uppercase">
                  Popular
                </span>
              )}

              <h3 className="font-display text-lg font-semibold text-[#fff8f0]">
                {plan.title}
              </h3>

              <div className="mt-4 mb-6">
                <span className="text-sm text-[#d4af37]">₹</span>
                <span className="font-display text-4xl font-bold text-[#fff8f0]">
                  {plan.price}
                </span>
                <span className="ml-2 text-sm text-[#f5e6d3]/35 line-through">
                  ₹{plan.originalPrice}
                </span>
              </div>

              <ul className="mb-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-[#f5e6d3]/60"
                  >
                    <span className="text-[#d4af37]">✦</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link href="/contact" className="btn-primary w-full text-center">
                Book Now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
