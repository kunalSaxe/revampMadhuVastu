"use client";

import { Clock, Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function TopBar() {
  return (
    <div className="hidden border-b border-[#d4af37]/15 bg-[#6b0f1a]/30 backdrop-blur-md md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5">
        <div className="flex items-center gap-3 text-sm">
          <Clock className="h-4 w-4 text-[#d4af37]" />
          <span className="font-semibold text-[#fff8f0]">{siteConfig.hours}</span>
          <span className="text-[#f5e6d3]/50">{siteConfig.days}</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Phone className="h-4 w-4 text-[#d4af37]" />
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="font-semibold text-[#fff8f0] transition-colors hover:text-[#e8c84a]"
          >
            {siteConfig.phone}
          </a>
          <span className="text-[#f5e6d3]/50">For Appointment</span>
        </div>
      </div>
    </div>
  );
}
