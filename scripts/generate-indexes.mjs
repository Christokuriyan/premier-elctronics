import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const productsPath = path.join(root, "src", "data", "products.json");
const outDir = path.join(root, "public", "data");
const outPath = path.join(outDir, "catalog-index.json");

const products = JSON.parse(fs.readFileSync(productsPath, "utf8"));

const catalogIndex = products.map((p) => {
  const specs = {};
  if (p.specs?.dimensions) specs.dimensions = p.specs.dimensions;
  if (p.specs?.material) specs.material = p.specs.material;
  if (p.specs?.color) specs.color = p.specs.color;

  const item = {
    id: p.id,
    slug: p.slug,
    code: p.code,
    name: p.name,
    categoryName: p.categoryName,
    categorySlug: p.categorySlug,
    categorySlugs: p.categorySlugs,
    image: p.image,
    specs,
  };
  if (p.badge) item.badge = p.badge;
  return item;
});

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(catalogIndex));

const rawSize = fs.statSync(outPath).size;
console.log(
  `Generated ${path.relative(root, outPath)} (${catalogIndex.length} products, ${(rawSize / 1024).toFixed(1)} KB)`
);
