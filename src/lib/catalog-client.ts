import type { ProductSummary } from "@/types/catalog";

let cachedPromise: Promise<ProductSummary[]> | null = null;
let cachedData: ProductSummary[] | null = null;

/**
 * Lazily fetches the lightweight catalog index once per browser session
 * so initial HTML/RSC payloads stay tiny across all routes.
 */
export function loadCatalogIndex(): Promise<ProductSummary[]> {
  if (cachedData) {
    return Promise.resolve(cachedData);
  }
  if (!cachedPromise) {
    cachedPromise = fetch("/data/catalog-index.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load catalog index: ${res.status}`);
        }
        return res.json() as Promise<ProductSummary[]>;
      })
      .then((data) => {
        cachedData = data;
        return data;
      })
      .catch((err) => {
        cachedPromise = null;
        throw err;
      });
  }
  return cachedPromise;
}

export function getCachedCatalogIndex(): ProductSummary[] | null {
  return cachedData;
}
