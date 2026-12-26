# Premier Electronics — Thrissur E-Commerce Storefront

Modern, fast, SEO-friendly online catalog & WhatsApp cart storefront for **Premier Electronics** (Ground Floor, IPH Tower, Post Office Rd, Chettiyangadi, Veliyannur, Thrissur, Kerala 680001).

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** — designed so you can effortlessly connect a database/backend later (Supabase, Postgres, Prisma, or REST API) without rewriting your UI.

## What's Included
- **24 complete product categories** & **482 unique products** mirrored from your reference catalog (`reicabinets.com`) with cleaned names (no prices displayed anywhere).
- **Custom modern PE + lightning bolt logo** (SVG vector + high-res JPG).
- **Cart-to-WhatsApp checkout**: users add products with quantities and optional notes, then tap **Buy Now on WhatsApp** to send a neatly formatted itemized order directly to your dad's WhatsApp.
- **Instant live search** (`⌘K` / `Ctrl+K`) across all 482 products by model code, name, category, or dimensions.
- **Full SEO setup**: static-generated pages for every category and product, `sitemap.xml`, `robots.txt`, OpenGraph metadata, and JSON-LD structured data (`ElectronicsStore`, `Product`, `BreadcrumbList`, `FAQPage`).

## Running in VS Code
Open this folder in VS Code, open the terminal (`Ctrl+\``), and run:

```bash
npm run dev
```

Then visit `http://localhost:3000`.

For a production build:

```bash
npm run build
npm start
```

## Updating Shop & WhatsApp Details
Edit **one file**: [`src/config/site.ts`](src/config/site.ts)
- `whatsappNumber`: international format without `+` or spaces (e.g., `"919847946107"`).
- `phoneDisplay`, `address`, `hours`, `email`, `url` (update `url` once you purchase your custom domain!).

## Future Backend Upgrade Path
All data reads go through [`src/lib/catalog.ts`](src/lib/catalog.ts), using TypeScript types in [`src/types/catalog.ts`](src/types/catalog.ts).
When you're ready to add:
- **Live inventory / prices / admin panel**: Create tables in **Supabase** or **PostgreSQL (Prisma)** matching `Category` and `Product` in `src/types/catalog.ts`, then swap the functions inside `src/lib/catalog.ts` (and optionally add `/api/orders` to log orders before opening WhatsApp).
- **Online payments (Razorpay/UPI)**: Add a server route `/api/checkout` alongside the existing WhatsApp checkout flow in `CartDrawer.tsx` and `src/app/cart/page.tsx`.
