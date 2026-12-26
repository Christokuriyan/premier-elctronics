import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { getCatalogStats, getNavCategories } from "@/lib/catalog";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawerHost } from "@/components/CartDrawerHost";
import { Toast } from "@/components/Toast";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B1220",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: siteConfig.name,
  },
  title: {
    default: `${siteConfig.name}, Thrissur | 25+ Years • ABS Enclosures & Electrical Cabinets`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name}, Thrissur | Electrical Boxes, ABS Enclosures & Plastic Cabinets`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-enclosures.jpg",
        width: 1200,
        height: 675,
        alt: "Premier Electronics Thrissur — ABS & IP65 Electrical Enclosures",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Electrical Enclosures & Cabinets in Thrissur`,
    description: siteConfig.description,
    images: ["/images/hero-enclosures.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/images/favicon-64.png", sizes: "64x64", type: "image/png" },
    ],
    apple: [
      { url: "/images/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = getNavCategories();
  const { totalProducts } = getCatalogStats();

  // LocalBusiness Schema for strong Thrissur / Kerala local SEO
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ElectronicsStore",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/premier-electronics-logo.jpg`,
    image: `${siteConfig.url}/images/hero-enclosures.jpg`,
    telephone: siteConfig.phoneDisplay,
    foundingDate: String(siteConfig.foundedYear),
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    openingHours: siteConfig.hours.schema,
    areaServed: [
      { "@type": "City", name: "Thrissur" },
      { "@type": "State", name: "Kerala" },
      { "@type": "Country", name: "India" },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link
          rel="preconnect"
          href="https://imagesm.plexussquare.in"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://imagesm.plexussquare.in" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        <CartProvider>
          <Navbar categories={categories} totalProducts={totalProducts} />
          <main className="flex-1">{children}</main>
          <Footer categories={categories} />
          <CartDrawerHost />
          <Toast />
          <WhatsAppFloat />
        </CartProvider>
      </body>
    </html>
  );
}
