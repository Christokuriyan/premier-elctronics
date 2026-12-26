"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Grid3X3,
  List,
  MessageCircle,
  Search,
  SlidersHorizontal,
  X,
  Plus,
  Ruler,
  ArrowUpRight,
} from "lucide-react";
import type { NavCategory, ProductSummary } from "@/types/catalog";
import { useCart } from "@/context/CartContext";
import { getCachedCatalogIndex, loadCatalogIndex } from "@/lib/catalog-client";
import { getGeneralWhatsAppUrl, getSingleProductWhatsAppUrl } from "@/lib/whatsapp";
import { ProductCard } from "@/components/ProductCard";
import { ProductImage } from "@/components/ProductImage";

interface CatalogBrowserProps {
  products: ProductSummary[];
  categories: NavCategory[];
  activeCategorySlug?: string;
  initialQuery?: string;
  totalProducts?: number;
  enableLazyIndex?: boolean;
}

const PAGE_SIZE = 24;

export function CatalogBrowser({
  products,
  categories,
  activeCategorySlug,
  initialQuery = "",
  totalProducts,
  enableLazyIndex = false,
}: CatalogBrowserProps) {
  const searchParams = useSearchParams();
  const { addToCart } = useCart();

  const urlQuery = searchParams?.get("q") ?? initialQuery;
  const [query, setQuery] = useState(urlQuery);
  const [selectedCat, setSelectedCat] = useState(activeCategorySlug ?? "all");
  const [sortBy, setSortBy] = useState<"default" | "az" | "za">("default");
  const [onlyWithDimensions, setOnlyWithDimensions] = useState(false);
  const [onlyTransparent, setOnlyTransparent] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [fullProducts, setFullProducts] = useState<ProductSummary[] | null>(() => {
    if (!enableLazyIndex) return products;
    return getCachedCatalogIndex();
  });
  const [indexLoading, setIndexLoading] = useState(false);

  const effectiveProducts = fullProducts ?? products;
  const displayTotal = totalProducts ?? effectiveProducts.length;

  // Load full catalog index lazily on /products after hydration
  useEffect(() => {
    if (!enableLazyIndex || fullProducts) return;
    let cancelled = false;
    setIndexLoading(true);
    loadCatalogIndex()
      .then((data) => {
        if (!cancelled) setFullProducts(data);
      })
      .catch(() => {
        // Keep initial SSR slice visible if network request fails
      })
      .finally(() => {
        if (!cancelled) setIndexLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [enableLazyIndex, fullProducts]);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, selectedCat, sortBy, onlyWithDimensions, onlyTransparent]);

  const hasTransparentOptions = useMemo(
    () => effectiveProducts.some((p) => /TR\b|transparent/i.test(p.name)),
    [effectiveProducts]
  );

  const hasDimensionOptions = useMemo(
    () => effectiveProducts.some((p) => Boolean(p.specs.dimensions)),
    [effectiveProducts]
  );

  const filtered = useMemo(() => {
    let list = effectiveProducts;

    if (!activeCategorySlug && selectedCat !== "all") {
      list = list.filter((p) => p.categorySlugs.includes(selectedCat));
    }

    if (onlyWithDimensions) {
      list = list.filter((p) => Boolean(p.specs.dimensions));
    }

    if (onlyTransparent) {
      list = list.filter((p) => /TR\b|transparent/i.test(p.name));
    }

    const q = query.trim().toLowerCase();
    if (q) {
      const terms = q.split(/\s+/).filter(Boolean);
      list = list.filter((p) => {
        const hay = `${p.name} ${p.code} ${p.categoryName} ${p.specs.dimensions ?? ""} ${p.specs.color ?? ""} ${p.specs.material ?? ""}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      });
    }

    if (sortBy === "az") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "za") {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    }

    return list;
  }, [effectiveProducts, activeCategorySlug, selectedCat, onlyWithDimensions, onlyTransparent, query, sortBy]);

  const visibleProducts = filtered.slice(0, visibleCount);
  const remaining = Math.max(0, (fullProducts ? filtered.length : displayTotal) - visibleCount);

  return (
    <div>
      {/* Horizontal Category Pills (when browsing all products) */}
      {!activeCategorySlug && (
        <div className="-mx-4 mb-5 flex items-center gap-2 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:mb-6 sm:px-0">
          <button
            type="button"
            onClick={() => setSelectedCat("all")}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
              selectedCat === "all"
                ? "bg-slate-900 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
            }`}
          >
            All ({displayTotal})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCat(cat.slug)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedCat === cat.slug
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
              }`}
            >
              {cat.shortName}
              <span
                className={`ml-1.5 text-[10px] ${
                  selectedCat === cat.slug ? "text-blue-100" : "text-slate-400"
                }`}
              >
                {cat.productCount}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 lg:max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by model, size (e.g. 200x150), or keyword..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Filter toggles + Sort + View switch */}
        <div className="flex flex-wrap items-center gap-2">
          {hasTransparentOptions && (
            <button
              type="button"
              onClick={() => setOnlyTransparent((v) => !v)}
              className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                onlyTransparent
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300 hover:text-blue-700"
              }`}
            >
              Clear Top (TR)
            </button>
          )}

          {hasDimensionOptions && (
            <button
              type="button"
              onClick={() => setOnlyWithDimensions((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                onlyWithDimensions
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300 hover:text-blue-700"
              }`}
            >
              <Ruler className="h-3.5 w-3.5" />
              With Sizes
            </button>
          )}

          <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "default" | "az" | "za")}
              aria-label="Sort products"
              className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none"
            >
              <option value="default">Catalog Order</option>
              <option value="az">Name: A → Z</option>
              <option value="za">Name: Z → A</option>
            </select>
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`rounded-lg p-1.5 transition ${
                viewMode === "grid"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <Grid3X3 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={`rounded-lg p-1.5 transition ${
                viewMode === "list"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Count summary */}
      <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
        <p>
          Showing <strong className="text-slate-900">{visibleProducts.length}</strong> of{" "}
          <strong className="text-slate-900">
            {fullProducts ? filtered.length : displayTotal}
          </strong>{" "}
          products
          {query.trim() ? ` matching “${query.trim()}”` : ""}
          {indexLoading && !fullProducts ? " • Loading full catalog…" : ""}
        </p>
        {(query || onlyTransparent || onlyWithDimensions || (!activeCategorySlug && selectedCat !== "all")) && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setOnlyTransparent(false);
              setOnlyWithDimensions(false);
              if (!activeCategorySlug) setSelectedCat("all");
            }}
            className="font-semibold text-blue-600 hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Search className="h-6 w-6" />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900">
            No products found
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
            Try clearing your filters or searching by a shorter model number. Looking for a specific enclosure size? Message us directly on WhatsApp.
          </p>
          <a
            href={getGeneralWhatsAppUrl(
              query
                ? `Hello Premier Electronics! I couldn't find "${query}" on your website. Do you supply it?`
                : undefined
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1FB858]"
          >
            <MessageCircle className="h-4 w-4" />
            Enquire on WhatsApp
          </a>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {visibleProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} priority={idx < 4} />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 transition hover:border-blue-300 hover:shadow-md sm:flex-row sm:items-center"
            >
              <Link
                href={`/product/${product.slug}`}
                className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-2"
              >
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                    {product.categoryName}
                  </span>
                  {product.badge && (
                    <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white">
                      {product.badge}
                    </span>
                  )}
                </div>
                <Link
                  href={`/product/${product.slug}`}
                  className="mt-1 inline-flex items-center gap-1 font-display text-base font-bold text-slate-900 hover:text-blue-700"
                >
                  {product.name}
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </Link>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  {product.specs.dimensions && (
                    <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                      <Ruler className="h-3 w-3" />
                      {product.specs.dimensions}
                    </span>
                  )}
                  <span>{product.specs.material}</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-stretch lg:flex-row">
                <button
                  type="button"
                  onClick={() => addToCart(product, 1)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-600"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to Cart
                </button>
                <a
                  href={getSingleProductWhatsAppUrl(product, 1)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366]/12 px-4 py-2.5 text-xs font-bold text-[#128C4A] ring-1 ring-inset ring-[#25D366]/30 transition hover:bg-[#25D366] hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Load More */}
      {remaining > 0 && (
        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            type="button"
            disabled={enableLazyIndex && !fullProducts}
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-slate-900 shadow-sm transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 disabled:opacity-60"
          >
            {enableLazyIndex && !fullProducts
              ? "Loading remaining products…"
              : `Load More Products (${remaining} remaining)`}
          </button>
          {fullProducts && (
            <button
              type="button"
              onClick={() => setVisibleCount(filtered.length)}
              className="text-xs font-semibold text-slate-500 hover:text-blue-600"
            >
              Show all {filtered.length} at once
            </button>
          )}
        </div>
      )}
    </div>
  );
}
