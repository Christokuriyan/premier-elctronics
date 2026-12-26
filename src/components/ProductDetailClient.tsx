"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Store,
} from "lucide-react";
import type { Product } from "@/types/catalog";
import { siteConfig } from "@/config/site";
import { useCart } from "@/context/CartContext";
import { getSingleProductWhatsAppUrl } from "@/lib/whatsapp";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, getItemQuantity } = useCart();
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const inCartQty = getItemQuantity(product.id);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(product.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-5">
      {/* Quote / Availability Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
            Price on WhatsApp Quote
          </p>
          <p className="mt-0.5 text-xs text-amber-900/80">
            Contact us for latest retail &amp; bulk wholesale pricing in Thrissur.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
          Available
        </span>
      </div>

      {/* Model Ref + Copy */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-slate-500">Model / Ref Code:</span>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 font-mono font-bold text-slate-900">
          {product.code}
          <button
            type="button"
            onClick={handleCopy}
            className="text-slate-500 transition hover:text-blue-600"
            aria-label="Copy model code"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </span>
        {inCartQty > 0 && (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-blue-700">
            <Check className="h-3.5 w-3.5" />
            {inCartQty} currently in cart
          </span>
        )}
      </div>

      {/* Optional preference note */}
      <div>
        <label
          htmlFor="variant-note"
          className="mb-1.5 block text-xs font-semibold text-slate-700"
        >
          Color / Variant Note (optional)
        </label>
        <input
          id="variant-note"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={
            product.specs.variantNote
              ? `e.g. ${product.specs.variantNote}`
              : "e.g. Grey / White / Transparent lid / bulk packing"
          }
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      {/* Quantity + Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="inline-flex h-12 items-center justify-between rounded-xl border border-slate-300 bg-white sm:w-36">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="flex h-full w-11 items-center justify-center rounded-l-xl text-slate-700 transition hover:bg-slate-100"
          >
            <Minus className="h-4 w-4" />
          </button>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => {
              const v = parseInt(e.target.value, 10);
              if (!Number.isNaN(v) && v >= 1) setQty(v);
            }}
            aria-label="Quantity"
            className="w-12 text-center text-sm font-bold text-slate-900 focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
            aria-label="Increase quantity"
            className="flex h-full w-11 items-center justify-center rounded-r-xl text-slate-700 transition hover:bg-slate-100"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product, qty, note.trim() || undefined, true)}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-blue-600 active:scale-[0.98]"
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>
      </div>

      {/* Direct WhatsApp Buy Now */}
      <a
        href={getSingleProductWhatsAppUrl(product, qty, note.trim() || undefined)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-13 w-full items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-[#1FB858] active:scale-[0.98]"
      >
        <MessageCircle className="h-5 w-5" />
        Buy Now on WhatsApp ({qty} unit{qty === 1 ? "" : "s"})
      </a>

      {/* Trust mini-cards */}
      <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-3">
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3">
          <Store className="h-4 w-4 shrink-0 text-blue-600" />
          <div className="text-[11px] leading-tight">
            <p className="font-bold text-slate-900">Thrissur Pickup</p>
            <p className="text-slate-500">{siteConfig.address.line2}</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3">
          <Truck className="h-4 w-4 shrink-0 text-blue-600" />
          <div className="text-[11px] leading-tight">
            <p className="font-bold text-slate-900">Bulk Supply</p>
            <p className="text-slate-500">Retail &amp; Wholesale</p>
          </div>
        </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3">
          <ShieldCheck className="h-4 w-4 shrink-0 text-blue-600" />
          <div className="text-[11px] leading-tight">
            <p className="font-bold text-slate-900">25+ Years Trusted</p>
            <p className="text-slate-500">Est. {siteConfig.foundedYear} • Thrissur</p>
          </div>
        </div>
      </div>

      {/* Native-app-style sticky mobile bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-slate-200 bg-white/95 px-3 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(15,23,42,0.08)] backdrop-blur-md sm:hidden">
        <button
          type="button"
          onClick={() => addToCart(product, qty, note.trim() || undefined, true)}
          className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 text-xs font-bold text-white active:scale-[0.98]"
        >
          <ShoppingCart className="h-4 w-4" />
          Add ({qty})
        </button>
        <a
          href={getSingleProductWhatsAppUrl(product, qty, note.trim() || undefined)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 flex-[1.3] items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 text-xs font-bold text-white shadow-sm active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Buy Now
        </a>
      </div>
    </div>
  );
}
