import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Sun,
  Zap,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  getAllCategories,
  getAllProducts,
  getCatalogStats,
  getFeaturedCategories,
  toProductCardData,
} from "@/lib/catalog";
import type { ProductCardData } from "@/types/catalog";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ProductImage } from "@/components/ProductImage";
import { HomeFeaturedTabs } from "@/components/HomeFeaturedTabs";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I order products and get pricing from Premier Electronics?",
    answer:
      "Simply browse our catalog, select the electrical boxes or ABS enclosures you need, add them to your Inquiry Cart (with your required quantities), and tap 'Buy Now on WhatsApp'. Your complete product list opens directly in our WhatsApp chat so we can confirm live stock and give you the best retail or wholesale quote immediately.",
  },
  {
    question: "Where is Premier Electronics located in Thrissur?",
    answer:
      "We have been serving customers for over 25 years (since 2001) at Ground Floor, IPH Tower, Post Office Rd, Chettiyangadi, Veliyannur, Thrissur, Kerala 680001 (near Madhyamam Newspapers). Open Monday to Saturday from 9:30 AM to 7:00 PM.",
  },
  {
    question: "Do you supply IP65 waterproof enclosures and outdoor solar boxes?",
    answer:
      "Yes! We stock the full range of IP65 weatherproof ABS enclosures in both opaque grey/black lids and transparent polycarbonate (TR) tops, as well as dedicated Solar AC-DC IP boxes and watertight PG cable glands (PG-07 to PG-13.5).",
  },
  {
    question: "Do you handle bulk or wholesale orders for OEMs and panel builders?",
    answer:
      "Absolutely. Whether you need 1 sample cabinet for a prototype or hundreds of stabilizer, LED driver, water level controller, or junction boxes for production, message your list on WhatsApp for wholesale pricing.",
  },
  {
    question: "Why aren't prices displayed directly on the website?",
    answer:
      "Prices for molded ABS enclosures and electrical boxes vary by quantity (single piece vs carton/bulk), color option, and current material rates. Quoting directly on WhatsApp ensures you always get the most accurate and competitive price.",
  },
];

export default function HomePage() {
  const categories = getAllCategories();
  const featuredCategories = getFeaturedCategories();
  const products = getAllProducts();
  const stats = getCatalogStats();

  // Only serialize the 8 products per tab needed by HomeFeaturedTabs (instead of all 482 full objects)
  const tabProducts: Record<string, ProductCardData[]> = {
    featured: products.filter((p) => p.featured).slice(0, 8).map(toProductCardData),
    ip65: products.filter((p) => p.categorySlugs.includes("ip-65-boxs")).slice(0, 8).map(toProductCardData),
    solar: products.filter((p) => p.categorySlugs.includes("solar-series")).slice(0, 8).map(toProductCardData),
    junction: products.filter((p) => p.categorySlugs.includes("junction-box")).slice(0, 8).map(toProductCardData),
    stabilizer: products.filter((p) => p.categorySlugs.includes("stabilizer")).slice(0, 8).map(toProductCardData),
    gp: products.filter((p) => p.categorySlugs.includes("general-purpose-cabinets")).slice(0, 8).map(toProductCardData),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ========== HERO SECTION ========== */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        {/* Background gradient & subtle engineering grid */}
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/12 px-3.5 py-1.5 text-[11px] font-bold text-amber-300 backdrop-blur-sm sm:text-xs">
                <Award className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                Trusted for {siteConfig.yearsExperience} Years in Thrissur • Est. {siteConfig.foundedYear}
              </div>

              <h1 className="mt-4 font-display text-[34px] font-bold leading-[1.08] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-[54px]">
                Precision{" "}
                <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                  ABS Enclosures
                </span>{" "}
                &amp; Electrical Cabinets.
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
                Serving Thrissur and Kerala for over{" "}
                <strong className="font-semibold text-white">
                  {siteConfig.yearsExperience} years
                </strong>{" "}
                with{" "}
                <strong className="font-semibold text-white">
                  {stats.totalProducts}+ molded enclosures
                </strong>{" "}
                across {stats.totalCategories} categories — IP65 waterproof boxes, outdoor solar cabinets, stabilizer bodies &amp; spares. Add to cart and get instant quotes on WhatsApp.
              </p>

              {/* Hero CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 active:scale-[0.98]"
                >
                  Browse Full Catalog
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-[#1FB858] active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Order on WhatsApp
                </a>
              </div>

              {/* Hero Metrics */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:mt-10 sm:grid-cols-4 sm:pt-7">
                <div>
                  <p className="font-display text-2xl font-bold text-amber-400 sm:text-3xl">
                    {siteConfig.yearsExperience}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-300 sm:text-xs">Years Experience</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {stats.totalProducts}+
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">Products Listed</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-blue-400 sm:text-3xl">
                    {stats.totalCategories}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">Categories</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-sky-300 sm:text-3xl">
                    {stats.ip65Count}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">IP65 Models</p>
                </div>
              </div>
            </div>

            {/* Hero Studio Visual */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-950 shadow-2xl shadow-black/50">
                <picture>
                  <source
                    media="(max-width: 640px)"
                    srcSet="/images/hero-enclosures-mobile.webp"
                    type="image/webp"
                  />
                  <source
                    srcSet="/images/hero-enclosures.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/hero-enclosures.jpg"
                    alt="Premier Electronics Thrissur — IP65 waterproof enclosures, ABS junction boxes, and solar AC-DC cabinets"
                    width={1200}
                    height={675}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </picture>
                {/* Floating info chip */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-navy-900/80 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400 ring-1 ring-blue-400/30">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-white">
                        IP65 • Solar • ABS Molded
                      </p>
                      <p className="text-[11px] text-slate-300">
                        Transparent &amp; opaque lid options
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/category/ip-65-boxs"
                    className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-slate-900 transition hover:bg-amber-400"
                  >
                    IP65 Range
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== TRUST BAR ========== */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            {
              icon: Award,
              title: "25+ Years of Trust",
              desc: "Serving Thrissur since 2001",
            },
            {
              icon: PackageCheck,
              title: "Complete Enclosure Range",
              desc: "482+ products across 24 categories",
            },
            {
              icon: ShieldCheck,
              title: "High-Impact ABS & IP65",
              desc: "Dust-tight & outdoor weatherproof",
            },
            {
              icon: MessageCircle,
              title: "Fast WhatsApp Checkout",
              desc: "Cart sends directly to our desk",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 sm:text-sm">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 sm:text-xs">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== FEATURED CATEGORIES GRID ========== */}
      <section className="bg-grid-slate py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                Shop by Category
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Featured Enclosure Collections
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-600">
                Every standard plastic cabinet, outdoor waterproof box, and electronic housing category ready to order in Thrissur.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-900 transition hover:border-blue-500 hover:text-blue-700"
            >
              View all {stats.totalCategories} categories
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
            {featuredCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-200/80"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-b from-slate-50 to-white p-3 sm:p-5">
                  <span className="absolute right-2 top-2 z-10 rounded-full bg-slate-900/90 px-2 py-0.5 text-[9px] font-bold text-white sm:right-3 sm:top-3 sm:px-2.5 sm:text-[10px]">
                    {cat.productCount} items
                  </span>
                  <ProductImage
                    src={cat.image}
                    alt={`${cat.name} — Premier Electronics Thrissur`}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t border-slate-100 p-3 sm:p-4">
                  <div className="flex items-center justify-between gap-1.5">
                    <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-blue-700 sm:text-base">
                      {cat.shortName}
                    </h3>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600 sm:h-4 sm:w-4" />
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500 line-clamp-2 sm:text-xs">
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== POPULAR PRODUCTS WITH INTERACTIVE TABS ========== */}
      <section className="border-y border-slate-200/70 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Fast-Moving Stock
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Explore Popular Products
            </h2>
          </div>

          <HomeFeaturedTabs tabProducts={tabProducts} totalProducts={stats.totalProducts} />
        </div>
      </section>

      {/* ========== ALL 24 CATEGORIES DIRECTORY ========== */}
      <section className="section-cv bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Complete Catalog Index
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              All {categories.length} Product Categories
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Jump directly to any enclosure line, lighting body, or electrical accessory group.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 transition hover:border-blue-400 hover:bg-blue-50/40 hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <CategoryIcon iconKey={cat.iconKey} className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-slate-900 group-hover:text-blue-700">
                    {cat.shortName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {cat.productCount} product{cat.productCount === 1 ? "" : "s"}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HOW WHATSAPP ORDERING WORKS ========== */}
      <section className="section-cv relative overflow-hidden bg-navy-900 py-16 text-white sm:py-20">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-emerald-400 ring-1 ring-emerald-500/30">
              Simple 3-Step Order
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Quick Cart-to-WhatsApp Ordering
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              No account signup or online checkout friction — get personalized pricing directly from our Thrissur shop.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                icon: ShoppingCart,
                title: "Pick Your Enclosures",
                desc: "Browse 482+ products by category or size and tap Add to Cart with the exact quantities you need.",
              },
              {
                step: "02",
                icon: MessageCircle,
                title: "Send Cart to WhatsApp",
                desc: "Tap 'Buy Now on WhatsApp' inside the cart. Your full itemized list is pre-filled automatically.",
              },
              {
                step: "03",
                icon: CheckCircle2,
                title: "Get Quote & Pickup",
                desc: "We reply quickly with best pricing, stock confirmation, and Thrissur store pickup or dispatch details.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <span className="font-display text-4xl font-bold text-white/10">
                  {item.step}
                </span>
                <div className="mt-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400 ring-1 ring-blue-400/30">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== INDUSTRIES SERVED + STORE SPOTLIGHT ========== */}
      <section className="section-cv bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                25+ Years of Trusted Experience • Since {siteConfig.foundedYear}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Serving Thrissur &amp; Kerala&rsquo;s Electronics Trade for 25 Years
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Established 25 years ago and located on Post Office Road, Chettiyangadi, Premier Electronics has earned the trust of electricians, solar installers, panel builders, electronics hobbyists, and OEM manufacturers across Thrissur and Kerala.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3.5">
                {[
                  { icon: Sun, label: "Solar Installers" },
                  { icon: Zap, label: "Stabilizer & UPS Makers" },
                  { icon: Building2, label: "Control Panel Builders" },
                  { icon: ShieldCheck, label: "Industrial Maintenance" },
                ].map((ind) => (
                  <div
                    key={ind.label}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5"
                  >
                    <ind.icon className="h-5 w-5 shrink-0 text-blue-600" />
                    <span className="text-xs font-bold text-slate-800 sm:text-sm">
                      {ind.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold text-slate-950">
                    <Award className="h-3.5 w-3.5" />
                    25+ Years • Est. {siteConfig.foundedYear}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Walk-ins Welcome
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                  {siteConfig.name}
                </h3>

                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span>
                      {siteConfig.address.full}
                      <span className="block text-xs text-slate-500">
                        Landmark: {siteConfig.address.landmark}
                      </span>
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-blue-600" />
                    <a
                      href={siteConfig.phoneHref}
                      className="font-bold text-slate-900 hover:text-blue-600"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-amber-500" />
                    <span>
                      {siteConfig.hours.display} ({siteConfig.hours.note})
                    </span>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={siteConfig.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-white transition hover:bg-blue-600"
                  >
                    Get Directions
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-bold text-slate-900 transition hover:border-blue-500 hover:text-blue-700"
                  >
                    Contact &amp; Map
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FAQ SECTION ========== */}
      <section className="section-cv border-t border-slate-200/80 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
              Ordering &amp; Product FAQs
            </h2>
          </div>
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* ========== BOTTOM CTA BANNER ========== */}
      <section className="section-cv bg-slate-50 pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-navy-900 px-6 py-12 text-center text-white shadow-2xl shadow-blue-900/20 sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-amber-400/20 blur-3xl" />
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Need an enclosure size or bulk quote?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-blue-100 sm:text-base">
              Share your list of ABS boxes, IP65 models, or cabinet quantities directly with Premier Electronics on WhatsApp for quick assistance.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#1FB858]"
              >
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp Now
              </a>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/25 backdrop-blur-sm transition hover:bg-white/20"
              >
                Browse All Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
