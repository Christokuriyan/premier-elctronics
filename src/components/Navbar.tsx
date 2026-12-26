"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  MessageCircle,
  Search,
  ShoppingCart,
  X,
  ArrowRight,
  Phone,
} from "lucide-react";
import type { NavCategory, ProductSummary } from "@/types/catalog";
import { siteConfig } from "@/config/site";
import { useCart } from "@/context/CartContext";
import { loadCatalogIndex, getCachedCatalogIndex } from "@/lib/catalog-client";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/Logo";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ProductImage } from "@/components/ProductImage";

interface NavbarProps {
  categories: NavCategory[];
  totalProducts: number;
}

export function Navbar({ categories, totalProducts }: NavbarProps) {
  const router = useRouter();
  const { totalItems, totalUnits, openCart, hydrated } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchIndex, setSearchIndex] = useState<ProductSummary[] | null>(() =>
    getCachedCatalogIndex()
  );
  const [searchLoading, setSearchLoading] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const ensureSearchIndex = () => {
    if (searchIndex || searchLoading) return;
    const cached = getCachedCatalogIndex();
    if (cached) {
      setSearchIndex(cached);
      return;
    }
    setSearchLoading(true);
    loadCatalogIndex()
      .then((data) => setSearchIndex(data))
      .catch(() => {
        // Leave null so next open retries
      })
      .finally(() => setSearchLoading(false));
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      ensureSearchIndex();
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const groupedCategories = useMemo(() => {
    const groups = [
      "Enclosures & Cabinets",
      "Power & Controls",
      "Lighting & Parts",
    ] as const;
    return groups.map((group) => ({
      title: group,
      items: categories.filter((c) => c.group === group),
    }));
  }, [categories]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || !searchIndex) return [];
    const terms = q.split(/\s+/).filter(Boolean);
    return searchIndex
      .filter((item) => {
        const hay = `${item.name} ${item.code} ${item.categoryName} ${item.specs.dimensions ?? ""}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .slice(0, 8);
  }, [query, searchIndex]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    if (q) {
      router.push(`/products?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/products");
    }
  };

  return (
    <>
      {/* Top Announcement Strip */}
      <div className="bg-navy-900 text-slate-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <p className="truncate font-medium">
            <span className="text-amber-400">★</span>{" "}
            <strong className="text-white">25+ Years Trusted</strong>{" "}
            <span className="hidden sm:inline">(Est. {siteConfig.foundedYear})</span>{" "}
            — ABS Enclosures, IP65 Boxes &amp; Cabinets in Thrissur
          </p>
          <div className="hidden shrink-0 items-center gap-4 sm:flex">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1 text-slate-300 transition hover:text-white"
            >
              <Phone className="h-3 w-3 text-blue-400" />
              {siteConfig.phoneDisplay}
            </a>
            <span className="text-slate-600">|</span>
            <span className="text-slate-300">{siteConfig.hours.display}</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl"
            : "border-b border-slate-200/60 bg-white/95 backdrop-blur-md"
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-[72px] sm:gap-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="shrink-0 focus:outline-none">
            <Logo variant="light" size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            <Link
              href="/"
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-blue-700"
            >
              Home
            </Link>

            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                megaOpen
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-700 hover:bg-slate-100 hover:text-blue-700"
              }`}
              aria-expanded={megaOpen}
            >
              Categories
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  megaOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <Link
              href="/products"
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-blue-700"
            >
              All Products
            </Link>
            <Link
              href="/about"
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-blue-700"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-blue-700"
            >
              Contact
            </Link>
          </nav>

            {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Desktop Search Trigger */}
            <button
              type="button"
              onMouseEnter={ensureSearchIndex}
              onFocus={ensureSearchIndex}
              onClick={() => setSearchOpen(true)}
              className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500 transition hover:border-blue-300 hover:bg-white hover:text-slate-800 md:inline-flex"
              aria-label="Search products"
            >
              <Search className="h-4 w-4 text-slate-400" />
              <span>Search {totalProducts}+ items...</span>
              <kbd className="hidden rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 ring-1 ring-slate-200 xl:inline">
                ⌘K
              </kbd>
            </button>

            {/* Mobile Search Icon */}
            <button
              type="button"
              onTouchStart={ensureSearchIndex}
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 md:hidden"
              aria-label="Search products"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Quick WhatsApp button on sm+ */}
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-1.5 rounded-xl bg-[#25D366]/12 px-3 text-xs font-bold text-[#128C4A] ring-1 ring-inset ring-[#25D366]/30 transition hover:bg-[#25D366] hover:text-white sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>

            {/* Cart Button */}
            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex h-9 items-center gap-1.5 rounded-xl bg-slate-900 px-2.5 text-xs font-bold text-white transition hover:bg-blue-600 active:scale-[0.97] sm:h-10 sm:gap-2 sm:px-3.5"
              aria-label={`Open cart with ${hydrated ? totalUnits : 0} items`}
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              {hydrated && totalItems > 0 && (
                <span className="inline-flex min-w-[18px] items-center justify-center rounded-full bg-amber-400 px-1 py-0.5 text-[10px] font-extrabold leading-none text-slate-950 sm:min-w-[20px] sm:px-1.5">
                  {totalUnits}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu for All 24 Categories */}
        {megaOpen && (
          <div className="absolute left-0 right-0 top-full hidden border-b border-slate-200 bg-white shadow-2xl shadow-slate-900/10 lg:block">
            <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
              <div className="grid grid-cols-3 gap-8">
                {groupedCategories.map((group) => (
                  <div key={group.title}>
                    <p className="mb-3 border-b border-slate-100 pb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-600">
                      {group.title}
                    </p>
                    <ul className="space-y-1">
                      {group.items.map((cat) => (
                        <li key={cat.slug}>
                          <Link
                            href={`/category/${cat.slug}`}
                            onClick={() => setMegaOpen(false)}
                            className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                          >
                            <span className="flex items-center gap-2.5 truncate">
                              <CategoryIcon
                                iconKey={cat.iconKey}
                                className="h-4 w-4 shrink-0 text-slate-400"
                              />
                              <span className="truncate font-medium">{cat.name}</span>
                            </span>
                            <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                              {cat.productCount}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">
                  Showing all <strong className="text-slate-900">24 categories</strong> — retail &amp; wholesale quantities available in Thrissur.
                </p>
                <Link
                  href="/products"
                  onClick={() => setMegaOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700"
                >
                  Explore all {totalProducts} products
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Instant Live Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search catalog"
        >
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          />
          <div className="animate-fade-in-up relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-3 border-b border-slate-100 px-5 py-4"
            >
              <Search className="h-5 w-5 shrink-0 text-blue-600" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search model code, size, or product (e.g. IP-65-19, J-BOX, Solar, Stabilizer)..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Esc
              </button>
            </form>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              {!query.trim() ? (
                <div className="p-3">
                  <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Popular Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "IP-65",
                      "Solar AC-DC",
                      "J-BOX",
                      "Stabilizer",
                      "Water Level",
                      "PG Gland",
                      "UPS",
                      "LED Driver",
                    ].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-blue-100 hover:text-blue-700"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchLoading && !searchIndex ? (
                <div className="space-y-2 p-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-14 animate-pulse rounded-2xl bg-slate-100" />
                  ))}
                </div>
              ) : searchResults.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm font-semibold text-slate-700">
                    No exact matches for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Try searching by model prefix (like IP-65, GP, SK, EL) or ask us on WhatsApp.
                  </p>
                  <a
                    href={getGeneralWhatsAppUrl(
                      `Hello Premier Electronics! I am looking for: "${query}". Do you have this in stock?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-bold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Ask on WhatsApp
                  </a>
                </div>
              ) : (
                <div className="space-y-1">
                  {searchResults.map((item) => (
                    <Link
                      key={item.id}
                      href={`/product/${item.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-blue-50/70"
                    >
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-1">
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {item.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {item.categoryName}
                          {item.specs.dimensions ? ` • ${item.specs.dimensions}` : ""}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                    </Link>
                  ))}
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-100 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-blue-600 hover:text-white"
                  >
                    View all results for &ldquo;{query}&rdquo;
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[88vw] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
              <Logo variant="light" size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="space-y-1">
                {[
                  { href: "/", label: "Home" },
                  { href: "/products", label: `All Products (${totalProducts})` },
                  { href: "/cart", label: "Inquiry Cart" },
                  { href: "/about", label: "About Us" },
                  { href: "/contact", label: "Contact & Location" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-700"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  All 24 Categories
                </p>
                <div className="space-y-0.5">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <span className="truncate font-medium">{cat.name}</span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {cat.productCount}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 p-4">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-bold text-white shadow-sm"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
