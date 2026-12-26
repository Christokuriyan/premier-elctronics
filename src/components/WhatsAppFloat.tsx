"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  const pathname = usePathname();
  const isProductPage = pathname?.startsWith("/product/");

  return (
    <a
      href={getGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Premier Electronics on WhatsApp"
      className={`group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-30 items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-emerald-900/25 transition-all hover:scale-105 hover:bg-[#1FB858] active:scale-95 sm:bottom-5 sm:right-5 sm:px-4 sm:py-3 ${
        isProductPage ? "hidden sm:flex" : "flex"
      }`}
    >
      <span className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]" />
      <MessageCircle className="relative h-6 w-6 shrink-0" />
      <span className="relative hidden text-xs font-bold sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
