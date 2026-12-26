"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCartWhatsAppMessage, getCartWhatsAppUrl } from "@/lib/whatsapp";
import { ProductImage } from "@/components/ProductImage";

export function CartDrawer() {
  const {
    items,
    totalItems,
    totalUnits,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const customer = useMemo(
    () => ({ name: customerName, city, note }),
    [customerName, city, note]
  );

  const whatsappUrl = useMemo(
    () => (items.length > 0 ? getCartWhatsAppUrl(items, customer) : "#"),
    [items, customer]
  );

  const previewText = useMemo(
    () => (items.length > 0 ? formatCartWhatsAppMessage(items, customer) : ""),
    [items, customer]
  );

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer */}
      <aside className="relative z-10 flex h-[100dvh] w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
              <ShoppingCart className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                Inquiry Cart
              </h2>
              <p className="text-xs text-slate-500">
                {totalItems === 0
                  ? "No items added yet"
                  : `${totalItems} product${totalItems === 1 ? "" : "s"} • ${totalUnits} total unit${totalUnits === 1 ? "" : "s"}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-red-50 hover:text-red-600"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close cart"
              className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <ShoppingCart className="h-7 w-7" />
            </div>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              Your cart is empty
            </h3>
            <p className="mt-1.5 max-w-xs text-sm text-slate-500">
              Add electrical boxes, ABS enclosures, or accessories to your cart and send the entire list to our WhatsApp in one tap.
            </p>
            <Link
              href="/products"
              onClick={closeCart}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Browse All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.productId}
                    className="flex gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-3"
                  >
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={closeCart}
                      className="h-18 w-18 shrink-0 overflow-hidden rounded-xl border border-slate-200/80 bg-white p-1.5"
                    >
                      <ProductImage
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="text-sm font-semibold leading-snug text-slate-900 hover:text-blue-600 line-clamp-2"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId)}
                          aria-label={`Remove ${item.name}`}
                          className="shrink-0 rounded-lg p-1 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="mt-0.5 truncate text-[11px] font-medium text-slate-500">
                        {item.categoryName}
                        {item.selectedNote ? ` • ${item.selectedNote}` : ""}
                      </p>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-slate-600 transition hover:bg-slate-100 rounded-l-lg"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) => {
                              const v = parseInt(e.target.value, 10);
                              if (!Number.isNaN(v) && v >= 1) {
                                updateQuantity(item.productId, v);
                              }
                            }}
                            aria-label={`Quantity for ${item.name}`}
                            className="w-10 border-x border-slate-200 py-1 text-center text-xs font-bold text-slate-900 focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-slate-600 transition hover:bg-slate-100 rounded-r-lg"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-[11px] font-semibold text-amber-700">
                          Price on quote
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Optional customer details */}
              <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Optional Details for Faster Quote
                </p>
                <div className="mt-3 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder="Your name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-xs"
                    />
                    <input
                      type="text"
                      placeholder="City / Location"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-xs"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Notes (color preference, bulk qty, pickup/delivery...)"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-xs"
                  />
                </div>

                {/* Live WhatsApp Message Preview Toggle */}
                <button
                  type="button"
                  onClick={() => setShowPreview((p) => !p)}
                  className="mt-3 flex w-full items-center justify-between text-xs font-medium text-slate-600 hover:text-blue-600"
                >
                  <span>Preview WhatsApp message</span>
                  {showPreview ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
                {showPreview && (
                  <pre className="mt-2 max-h-40 overflow-y-auto whitespace-pre-wrap rounded-xl bg-emerald-50 p-3 font-sans text-[11px] leading-relaxed text-emerald-950 ring-1 ring-emerald-200">
                    {previewText}
                  </pre>
                )}
              </div>
            </div>

            {/* Footer CTA */}
            <div className="border-t border-slate-200 bg-white px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(15,23,42,0.06)]">
              <div className="mb-3 flex items-center justify-between text-xs text-slate-600">
                <span>No online payment required now</span>
                <span className="font-semibold text-slate-900">
                  {totalUnits} unit{totalUnits === 1 ? "" : "s"}
                </span>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition-all hover:bg-[#1FB858] active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5" />
                Buy Now on WhatsApp
              </a>
              <Link
                href="/cart"
                onClick={closeCart}
                className="mt-2 block text-center text-xs font-semibold text-slate-500 hover:text-blue-600"
              >
                Open full cart page →
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
