"use client";

import { motion } from "framer-motion";

const diyas = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  size: ((i * 7 + 3) % 20) / 10 + 1,
  left: (i * 17 + 11) % 100,
  top: (i * 23 + 7) % 100,
  opacity: ((i * 13) % 50) / 100 + 0.08,
  duration: ((i * 5) % 40) / 10 + 2,
  delay: ((i * 3) % 30) / 10,
}));

export default function CosmicBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#120a08]" />
      <div className="absolute inset-0 mandala-bg opacity-60" />
      <div className="absolute inset-0 rangoli-dots opacity-30" />

      {/* Warm saffron glow — top */}
      <motion.div
        className="absolute -top-1/4 left-1/4 h-[700px] w-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(232,134,12,0.12) 0%, transparent 70%)",
        }}
        animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Logo mustard gold glow — center-right */}
      <motion.div
        className="absolute top-1/3 -right-1/4 h-[600px] w-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.1) 0%, transparent 70%)",
        }}
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Maroon warmth — bottom */}
      <motion.div
        className="absolute -bottom-1/4 left-1/3 h-[500px] w-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(107,15,26,0.15) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Rotating mandala ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          className="h-[900px] w-[900px] animate-rotate-slow rounded-full border border-[#d4af37]/5"
          style={{
            background:
              "repeating-conic-gradient(from 0deg, transparent 0deg 20deg, rgba(212,175,55,0.04) 20deg 22deg)",
          }}
        />
        <div
          className="absolute inset-16 animate-rotate-slow rounded-full border border-[#e8860c]/8"
          style={{
            animationDirection: "reverse",
            animationDuration: "55s",
            background:
              "repeating-conic-gradient(from 15deg, transparent 0deg 30deg, rgba(232,134,12,0.05) 30deg 32deg)",
          }}
        />
      </div>

      {/* Floating golden particles (diya-like) */}
      {diyas.map((diya) => (
        <motion.div
          key={diya.id}
          className="absolute rounded-full"
          style={{
            width: diya.size,
            height: diya.size,
            left: `${diya.left}%`,
            top: `${diya.top}%`,
            background:
              diya.id % 3 === 0
                ? "rgba(212,175,55,0.6)"
                : "rgba(232,134,12,0.5)",
            boxShadow: "0 0 4px rgba(212,175,55,0.4)",
          }}
          animate={{ opacity: [0.1, 0.7, 0.1] }}
          transition={{
            duration: diya.duration,
            repeat: Infinity,
            delay: diya.delay,
          }}
        />
      ))}
    </div>
  );
}
