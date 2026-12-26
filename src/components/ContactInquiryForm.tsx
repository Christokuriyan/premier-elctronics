"use client";

import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function ContactInquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [requirement, setRequirement] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello *${siteConfig.name}*, Thrissur!`,
      "",
      name ? `*Name:* ${name}` : null,
      phone ? `*Phone:* ${phone}` : null,
      quantity ? `*Approx. Qty:* ${quantity}` : null,
      "",
      `*Enquiry:*`,
      requirement || "Looking for electronic enclosures / electrical boxes.",
    ].filter((l) => l !== null);

    window.open(getGeneralWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold text-slate-700">
            Your Name *
          </label>
          <input
            id="c-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Arun Kumar"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="c-phone" className="mb-1.5 block text-xs font-semibold text-slate-700">
            Phone / WhatsApp Number
          </label>
          <input
            id="c-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 98470 XXXXX"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="c-qty" className="mb-1.5 block text-xs font-semibold text-slate-700">
          Order Type / Approximate Quantity
        </label>
        <input
          id="c-qty"
          type="text"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="e.g. 10 pcs retail / 200 pcs wholesale"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      <div>
        <label htmlFor="c-req" className="mb-1.5 block text-xs font-semibold text-slate-700">
          What enclosures or cabinets do you need? *
        </label>
        <textarea
          id="c-req"
          rows={4}
          required
          value={requirement}
          onChange={(e) => setRequirement(e.target.value)}
          placeholder="List model codes, approximate dimensions (mm/inches), IP65 clear or opaque top, etc."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-[#1FB858] active:scale-[0.98]"
      >
        <MessageCircle className="h-5 w-5" />
        Send Enquiry on WhatsApp
      </button>
    </form>
  );
}
