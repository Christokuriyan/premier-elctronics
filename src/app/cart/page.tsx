"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCartWhatsAppMessage, getCartWhatsAppUrl } from "@/lib/whatsapp";
import { ProductImage } from "@/components/ProductImage";

export default function CartPage() {
  const {
    items,
    totalItems,
    totalUnits,
    hydrated,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");

  const customer = useMemo(
    () => ({ name, business, city, note }),
    [name, business, city, note]
  );

  const previewText = useMemo(
    () => (items.length > 0 ? formatCartWhatsAppMessage(items, customer) : ""),
    [items, customer]
  );

  const whatsappUrl = useMemo(
    () => (items.length > 0 ? getCartWhatsAppUrl(items, customer) : "#"),
    [items, customer]
  );

  return (
    <div className="bg-slate-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-500"
        >
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-semibold text-slate-900">Inquiry Cart</span>
        </nav>

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              Your Inquiry Cart
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Review your selected products and send the entire list to Premier Electronics on WhatsApp for pricing &amp; availability.
            </p>
          </div>
          {hydrated && items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              Clear All Items
            </button>
          )}
        </div>

        {!hydrated ? (
          <div className="h-64 animate-pulse rounded-3xl bg-slate-200/70" />
        ) : items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <ShoppingCart className="h-8 w-8" />
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Your cart is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              Start adding ABS enclosures, IP65 waterproof boxes, junction boxes, or accessories to build your WhatsApp order list.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Browse All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Cart Items List */}
            <div className="space-y-3 lg:col-span-7">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-2"
                  >
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                      {item.categoryName}
                    </p>
                    <Link
                      href={`/product/${item.slug}`}
                      className="mt-0.5 block font-display text-base font-bold text-slate-900 hover:text-blue-700"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Model: <span className="font-mono font-semibold text-slate-700">{item.code}</span>
                      {item.selectedNote ? ` • Note: ${item.selectedNote}` : ""}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-2 text-slate-600 hover:bg-slate-200 rounded-l-xl"
                      >
                        <Minus className="h-3.5 w-3.5" />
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
                        className="w-12 border-x border-slate-200 bg-white py-1.5 text-center text-xs font-bold text-slate-900 focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-2 text-slate-600 hover:bg-slate-200 rounded-r-xl"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary & WhatsApp Checkout */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  WhatsApp Checkout
                </h2>
                <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-xs">
                  <span className="text-slate-600">
                    {totalItems} unique product{totalItems === 1 ? "" : "s"}
                  </span>
                  <span className="font-bold text-slate-900">
                    {totalUnits} total unit{totalUnits === 1 ? "" : "s"}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Optional Contact Details
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-base focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                    />
                    <input
                      type="text"
                      placeholder="City / Town"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-base focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Company / Shop Name (optional)"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    placeholder="Any special notes (color option, delivery, pickup time...)"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="mt-5">
                  <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Message Preview
                  </p>
                  <pre className="max-h-44 overflow-y-auto whitespace-pre-wrap rounded-2xl bg-emerald-50 p-3.5 font-sans text-[11px] leading-relaxed text-emerald-950 ring-1 ring-emerald-200">
                    {previewText}
                  </pre>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-[#1FB858] active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5" />
                  Buy Now on WhatsApp
                </a>
                <p className="mt-2.5 text-center text-[11px] text-slate-500">
                  Opens WhatsApp with your complete cart ready to send. Prices are shared directly by our Thrissur team.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
