import React from "react";
import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import type { NavCategory } from "@/types/catalog";
import { siteConfig } from "@/config/site";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/Logo";

export function Footer({ categories }: { categories: NavCategory[] }) {
  const topCategories = categories.slice(0, 8);
  const moreCategories = categories.slice(8, 16);

  return (
    <footer className="bg-navy-900 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 pb-28 pt-14 sm:px-6 sm:pb-24 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Logo variant="dark" size="lg" />
            </Link>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-bold text-amber-300">
              <span>★</span>
              {siteConfig.yearsExperience} Years of Trusted Service • Est. {siteConfig.foundedYear}
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Serving Thrissur and Kerala for over {siteConfig.yearsExperience} years with electrical boxes, ABS enclosures, IP65 waterproof boxes, outdoor solar cabinets, stabilizer bodies, and industrial electronic accessories.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1FB858]"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp
              </a>
              <a
                href={siteConfig.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-blue-500 hover:bg-slate-800"
              >
                Directions
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Categories 1 */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
              Enclosures
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {topCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-slate-400 transition hover:text-blue-400"
                  >
                    {cat.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories 2 */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
              More Categories
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {moreCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-slate-400 transition hover:text-blue-400"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="font-semibold text-amber-400 transition hover:text-amber-300"
                >
                  View all 24 categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
              Visit Our Shop
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span className="leading-relaxed text-slate-300">
                  {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
                  {siteConfig.address.city}, {siteConfig.address.state}{" "}
                  {siteConfig.address.postalCode}
                  <span className="mt-0.5 block text-xs text-slate-500">
                    ({siteConfig.address.landmark})
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-blue-400" />
                <a
                  href={siteConfig.phoneHref}
                  className="font-medium text-white transition hover:text-blue-400"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span className="text-slate-300">
                  {siteConfig.hours.display}
                  <span className="block text-xs text-slate-500">
                    {siteConfig.hours.note}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}, Thrissur. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/products" className="hover:text-slate-300">
              Products
            </Link>
            <Link href="/cart" className="hover:text-slate-300">
              Inquiry Cart
            </Link>
            <Link href="/about" className="hover:text-slate-300">
              About
            </Link>
            <Link href="/contact" className="hover:text-slate-300">
              Contact
            </Link>
            <Link href="/sitemap.xml" className="hover:text-slate-300">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
