"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useContactNumber } from "@/context/ContactNumberContext";

export default function FloatingContactButtons() {
  const { getWhatsAppUrl } = useContactNumber();
  const [isHovered, setIsHovered] = useState(false);

  const whatsappUrl = getWhatsAppUrl(
    "Hi, I want to order vapes with 30-45 min free express delivery in Noida."
  );

  return (
    <aside
      aria-label="Quick WhatsApp Ordering"
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-center select-none"
    >
      {/* WhatsApp Floating Button with Status Indicator & Ambient Halo */}
      <div className="relative flex items-center">
        {/* Tooltip on Desktop */}
        {isHovered && (
          <div className="hidden sm:flex items-center absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-emerald-950 text-emerald-300 text-xs font-semibold whitespace-nowrap shadow-xl border border-emerald-800/60 animate-in fade-in slide-in-from-right-1 duration-150">
            <span>Order on WhatsApp (30-45 Min Free Delivery)</span>
            <div className="w-1.5 h-1.5 bg-emerald-950 border-r border-b border-emerald-800/60 rotate-[-45deg] absolute -right-1" />
          </div>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="group relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#059669] via-[#10b981] to-[#22c55e] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(16,185,129,0.45)] hover:shadow-[0_10px_32px_rgba(16,185,129,0.65)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Order vapes on WhatsApp with 30-45 min express Noida delivery"
        >
          {/* Ambient Soft Green Halo */}
          <span className="absolute -inset-2 rounded-full bg-emerald-400/30 blur-md -z-10 group-hover:bg-emerald-400/45 transition-all duration-300 animate-pulse" />

          {/* Top-Right Online Status Pulse Ring */}
          <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-[#10b981] border-2 border-white shadow-xs flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
          </span>

          <FaWhatsapp className="w-6 h-6 sm:w-7 sm:h-7 text-white group-hover:scale-110 transition-transform duration-200" />
        </a>
      </div>
    </aside>
  );
}
