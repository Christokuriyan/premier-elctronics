export interface Category {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  iconKey: string;
  featured: boolean;
  group: "Enclosures & Cabinets" | "Power & Controls" | "Lighting & Parts";
  productCount: number;
  order: number;
}

export interface NavCategory {
  slug: string;
  name: string;
  shortName: string;
  iconKey: string;
  group: Category["group"];
  productCount: number;
}

export interface ProductSpecs {
  itemCode?: string;
  dimensions?: string;
  color?: string;
  material?: string;
  protection?: string;
  variantNote?: string;
}

export interface ProductSummary {
  id: number;
  slug: string;
  code: string;
  name: string;
  categorySlug: string;
  categorySlugs: string[];
  categoryName: string;
  image: string;
  specs: Pick<ProductSpecs, "dimensions" | "color" | "material">;
  badge?: string;
}

export interface ProductCardData {
  id: number;
  slug: string;
  code: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  image: string;
  specs: Pick<ProductSpecs, "dimensions">;
  badge?: string;
}

export interface Product {
  id: number;
  slug: string;
  code: string;
  name: string;
  rawRefName: string;
  categorySlug: string;
  categorySlugs: string[];
  categoryName: string;
  image: string;
  description: string;
  highlights: string[];
  specs: ProductSpecs;
  featured: boolean;
  inStock: boolean;
  badge?: string;
}

export interface CartItem {
  productId: number;
  slug: string;
  code: string;
  name: string;
  categoryName: string;
  image: string;
  quantity: number;
  selectedNote?: string;
}

export interface CustomerInquiryDetails {
  name?: string;
  business?: string;
  city?: string;
  note?: string;
}
