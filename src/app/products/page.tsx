import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getAllProducts, getNavCategories, toProductSummary } from "@/lib/catalog";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "All Electrical Enclosures, ABS Cabinets & Accessories (482+ Items)",
  description:
    "Browse the complete catalog of 482+ electrical boxes, IP65 waterproof enclosures, solar AC-DC boxes, stabilizer cabinets, junction boxes, and electronic accessories at Premier Electronics, Thrissur.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const products = getAllProducts();
  const categories = getNavCategories();
  const initialProducts = products.slice(0, 24).map(toProductSummary);

  return (
    <div className="bg-slate-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-semibold text-slate-900">All Products</span>
        </nav>

        {/* Page Header */}
        <div className="mb-8 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Complete Product Catalog
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            All {products.length} molded enclosures, electrical boxes, lighting housings, and accessories across {categories.length} categories. Add items to your cart and send the list directly to our WhatsApp for instant pricing.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-80 animate-pulse rounded-2xl bg-slate-200/70" />
              ))}
            </div>
          }
        >
          <CatalogBrowser
            products={initialProducts}
            categories={categories}
            totalProducts={products.length}
            enableLazyIndex
          />
        </Suspense>
      </div>
    </div>
  );
}
