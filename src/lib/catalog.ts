import categoriesData from "@/data/categories.json";
import productsData from "@/data/products.json";
import type {
  Category,
  NavCategory,
  Product,
  ProductCardData,
  ProductSummary,
} from "@/types/catalog";

/**
 * Data Access Layer (Repository Pattern)
 * ------------------------------------------------------------------
 * Today this reads from static JSON files for blazing-fast SSG & SEO.
 * When you add a backend later (Supabase, Postgres, Prisma, REST API),
 * replace the implementations inside this file ONLY — every page and
 * component will keep working with zero breaking changes.
 */

const categories = categoriesData as Category[];
const products = productsData as Product[];

export function toNavCategory(c: Category): NavCategory {
  return {
    slug: c.slug,
    name: c.name,
    shortName: c.shortName,
    iconKey: c.iconKey,
    group: c.group,
    productCount: c.productCount,
  };
}

export function toProductCardData(p: Product): ProductCardData {
  const card: ProductCardData = {
    id: p.id,
    slug: p.slug,
    code: p.code,
    name: p.name,
    categorySlug: p.categorySlug,
    categoryName: p.categoryName,
    image: p.image,
    specs: p.specs.dimensions ? { dimensions: p.specs.dimensions } : {},
  };
  if (p.badge) card.badge = p.badge;
  return card;
}

export function toProductSummary(p: Product): ProductSummary {
  const specs: ProductSummary["specs"] = {};
  if (p.specs.dimensions) specs.dimensions = p.specs.dimensions;
  if (p.specs.material) specs.material = p.specs.material;
  if (p.specs.color) specs.color = p.specs.color;

  const summary: ProductSummary = {
    id: p.id,
    slug: p.slug,
    code: p.code,
    name: p.name,
    categorySlug: p.categorySlug,
    categorySlugs: p.categorySlugs,
    categoryName: p.categoryName,
    image: p.image,
    specs,
  };
  if (p.badge) summary.badge = p.badge;
  return summary;
}

export function getNavCategories(): NavCategory[] {
  return getAllCategories().map(toNavCategory);
}

export function getAllCategories(): Category[] {
  return [...categories].sort((a, b) => a.order - b.order);
}

export function getFeaturedCategories(): Category[] {
  return getAllCategories().filter((c) => c.featured);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getAllProducts(): Product[] {
  return products;
}

export function getFeaturedProducts(limit = 12): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategorySlug(slug: string): Product[] {
  return products.filter((p) => p.categorySlugs.includes(slug));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.categorySlug === product.categorySlug ||
          p.categorySlugs.some((cs) => product.categorySlugs.includes(cs)))
    )
    .slice(0, limit);
}

export function searchProducts(query: string, limit = 20): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);

  return products
    .filter((p) => {
      const haystack = `${p.name} ${p.code} ${p.categoryName} ${p.specs.dimensions ?? ""} ${p.specs.itemCode ?? ""}`.toLowerCase();
      return terms.every((t) => haystack.includes(t));
    })
    .slice(0, limit);
}

export function getCatalogStats() {
  return {
    totalProducts: products.length,
    totalCategories: categories.length,
    ip65Count: products.filter((p) => p.categorySlugs.includes("ip-65-boxs")).length,
  };
}
