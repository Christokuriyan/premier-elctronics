"use client";

import React from "react";
import Link from "next/link";
import { Check, MessageCircle, Plus, Ruler } from "lucide-react";
import type { ProductCardData } from "@/types/catalog";
import { useCart } from "@/context/CartContext";
import { getSingleProductWhatsAppUrl } from "@/lib/whatsapp";
import { ProductImage } from "@/components/ProductImage";

interface ProductCardProps {
  product: ProductCardData;
  priority?: boolean;
}

export const ProductCard = React.memo(function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  const { addToCart, getItemQuantity } = useCart();
  const inCartQty = getItemQuantity(product.id);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300/80 hover:shadow-xl hover:shadow-slate-200/70">
      {/* Image Studio Frame */}
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-gradient-to-b from-slate-50 to-white p-2.5 sm:p-4"
      >
        {/* Top Badges */}
        <div className="pointer-events-none absolute left-2 right-2 top-2 z-10 flex items-start justify-between gap-1 sm:left-3 sm:right-3 sm:top-3 sm:gap-2">
          {product.badge ? (
            <span
              className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide shadow-sm sm:px-2.5 sm:text-[10px] ${
                product.badge.includes("IP65")
                  ? "bg-blue-600 text-white"
                  : product.badge.includes("Solar")
                    ? "bg-amber-500 text-slate-950"
                    : "bg-slate-900 text-white"
              }`}
            >
              {product.badge}
            </span>
          ) : (
            <span />
          )}

          {inCartQty > 0 && (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-600 px-1.5 py-0.5 text-[9px] font-bold text-white shadow-sm sm:gap-1 sm:px-2 sm:text-[10px]">
              <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              {inCartQty}
              <span className="hidden sm:inline">in cart</span>
            </span>
          )}
        </div>

        <ProductImage
          src={product.image}
          alt={`${product.name} - ${product.categoryName} | Premier Electronics Thrissur`}
          priority={priority}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col border-t border-slate-100 p-2.5 sm:p-4">
        <div className="flex items-center justify-between gap-1">
          <Link
            href={`/category/${product.categorySlug}`}
            className="truncate text-[10px] font-semibold uppercase tracking-wider text-blue-600 hover:underline sm:text-[11px]"
          >
            {product.categoryName}
          </Link>
        </div>

        <Link href={`/product/${product.slug}`} className="mt-1 block sm:mt-1.5">
          <h3 className="font-display text-[13px] font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-700 line-clamp-2 sm:text-[15px]">
            {product.name}
          </h3>
        </Link>

        {/* Dimensions / Quote note */}
        <div className="mt-2 flex flex-col items-start gap-1 sm:mt-2.5 sm:gap-1.5">
          {product.specs.dimensions && (
            <span className="inline-flex max-w-full items-center gap-1 truncate rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 sm:px-2 sm:text-[11px]">
              <Ruler className="h-2.5 w-2.5 shrink-0 text-slate-400 sm:h-3 sm:w-3" />
              <span className="truncate">{product.specs.dimensions}</span>
            </span>
          )}
          <span className="inline-flex items-center rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 ring-1 ring-inset ring-amber-200/70 sm:px-2 sm:text-[11px]">
            Quote on WhatsApp
          </span>
        </div>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-1 gap-1.5 pt-3 sm:grid-cols-2 sm:gap-2 sm:pt-4">
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-slate-900 px-2.5 py-2 text-[11px] font-semibold text-white transition-all hover:bg-blue-600 active:scale-[0.97] sm:gap-1.5 sm:px-3 sm:py-2.5 sm:text-xs"
          >
            <Plus className="h-3.5 w-3.5 shrink-0" />
            <span>Add to Cart</span>
          </button>
          <a
            href={getSingleProductWhatsAppUrl(product, 1)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#25D366]/12 px-2.5 py-2 text-[11px] font-semibold text-[#128C4A] ring-1 ring-inset ring-[#25D366]/30 transition-all hover:bg-[#25D366] hover:text-white active:scale-[0.97] sm:gap-1.5 sm:px-3 sm:py-2.5 sm:text-xs"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span>Buy Now</span>
          </a>
        </div>
      </div>
    </article>
  );
});
