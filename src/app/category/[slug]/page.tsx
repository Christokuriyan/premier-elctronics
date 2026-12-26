import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  getAllCategories,
  getCategoryBySlug,
  getNavCategories,
  getProductsByCategorySlug,
  toProductSummary,
} from "@/lib/catalog";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { CategoryIcon } from "@/components/CategoryIcon";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export function generateStaticParams() {
  return getAllCategories().map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: category.seoTitle,
    description: category.seoDescription,
    alternates: { canonical: `/category/${category.slug}` },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      url: `${siteConfig.url}/category/${category.slug}`,
      images: [{ url: category.image, alt: category.name }],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const products = getProductsByCategorySlug(slug).map(toProductSummary);
  const allCategories = getNavCategories();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${siteConfig.url}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category.name,
        item: `${siteConfig.url}/category/${category.slug}`,
      },
    ],
  };

  return (
    <div className="bg-slate-50 py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
        >
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <Link href="/products" className="hover:text-blue-600">
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-semibold text-slate-900">{category.name}</span>
        </nav>

        {/* Category Hero Header */}
        <div className="mb-8 flex flex-col justify-between gap-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              <CategoryIcon iconKey={category.iconKey} className="h-3.5 w-3.5" />
              {category.group} • {products.length} item{products.length === 1 ? "" : "s"}
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {category.name}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {category.description}
            </p>
          </div>
          <a
            href={getGeneralWhatsAppUrl(
              `Hello Premier Electronics! I'm interested in *${category.name}* enclosures. Please share availability and pricing.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-500/20 transition hover:bg-[#1FB858]"
          >
            <MessageCircle className="h-4 w-4" />
            Ask Category Quote
          </a>
        </div>

        {/* Quick switch to other categories */}
        <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          <Link
            href="/products"
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-700"
          >
            All Categories
          </Link>
          {allCategories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                c.slug === category.slug
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
              }`}
            >
              {c.shortName}
            </Link>
          ))}
        </div>

        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-80 animate-pulse rounded-2xl bg-slate-200/70" />
              ))}
            </div>
          }
        >
          <CatalogBrowser
            products={products}
            categories={allCategories}
            activeCategorySlug={category.slug}
          />
        </Suspense>
      </div>
    </div>
  );
}
