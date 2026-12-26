import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
  toProductCardData,
} from "@/lib/catalog";
import { ProductImage } from "@/components/ProductImage";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const title = `${product.name} — ${product.categoryName}`;
  const description = product.description;

  return {
    title,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}/product/${product.slug}`,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4).map(toProductCardData);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.code,
    image: [product.image],
    description: product.description,
    category: product.categoryName,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    seller: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: product.categoryName,
        item: `${siteConfig.url}/category/${product.categorySlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${siteConfig.url}/product/${product.slug}`,
      },
    ],
  };

  const specRows: { label: string; value: string }[] = [
    { label: "Model / Item Code", value: product.specs.itemCode || product.code },
    { label: "Category", value: product.categoryName },
  ];
  if (product.specs.dimensions) {
    specRows.push({ label: "Dimensions", value: product.specs.dimensions });
  }
  if (product.specs.protection) {
    specRows.push({ label: "Protection Rating", value: product.specs.protection });
  }
  if (product.specs.material) {
    specRows.push({ label: "Material", value: product.specs.material });
  }
  if (product.specs.color) {
    specRows.push({ label: "Color / Finish", value: product.specs.color });
  }
  if (product.specs.variantNote) {
    specRows.push({ label: "Options", value: product.specs.variantNote });
  }

  return (
    <div className="bg-slate-50 pb-24 pt-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
        >
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <Link
            href={`/category/${product.categorySlug}`}
            className="hover:text-blue-600"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="truncate font-semibold text-slate-900">
            {product.name}
          </span>
        </nav>

        {/* Main Product Panel */}
        <div className="grid gap-8 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Product Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-b from-slate-50 to-white p-6 sm:p-10">
              {product.badge && (
                <span className="absolute left-4 top-4 z-10 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
                  {product.badge}
                </span>
              )}
              <ProductImage
                src={product.image}
                alt={`${product.name} — ${product.categoryName} | Premier Electronics Thrissur`}
                priority
                className="h-full w-full object-contain"
              />
            </div>
            <Link
              href={`/category/${product.categorySlug}`}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to {product.categoryName}
            </Link>
          </div>

          {/* Right: Info & Actions */}
          <div className="flex flex-col lg:col-span-6">
            <Link
              href={`/category/${product.categorySlug}`}
              className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600 hover:underline"
            >
              {product.categoryName}
            </Link>

            <h1 className="mt-2 font-display text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
              {product.name}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {product.description}
            </p>

            {/* Interactive Cart + WhatsApp CTA */}
            <div className="mt-6">
              <ProductDetailClient product={product} />
            </div>

            {/* Highlights */}
            <div className="mt-7 border-t border-slate-100 pt-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Key Highlights
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {product.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications Table */}
            <div className="mt-7 border-t border-slate-100 pt-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Product Specifications
              </h2>
              <dl className="mt-3 overflow-hidden rounded-2xl border border-slate-200/80 divide-y divide-slate-100">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-3 gap-3 bg-slate-50/50 px-4 py-2.5 text-xs"
                  >
                    <dt className="font-semibold text-slate-500">{row.label}</dt>
                    <dd className="col-span-2 font-semibold text-slate-900">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-14">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
                  More in this range
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                  Related Products
                </h2>
              </div>
              <Link
                href={`/category/${product.categorySlug}`}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
