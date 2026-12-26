import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCatalogStats } from "@/lib/catalog";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Premier Electronics, Thrissur",
  description:
    "Learn about Premier Electronics in Chettiyangadi, Veliyannur, Thrissur — your reliable supplier of electrical boxes, ABS enclosures, IP65 waterproof cabinets, and electronic accessories in Kerala.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const stats = getCatalogStats();

  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section className="bg-navy-900 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/15 px-4 py-1.5 text-xs font-bold text-amber-300">
            <Award className="h-4 w-4 text-amber-400" />
            {siteConfig.yearsExperience} Years of Trusted Experience • Est. {siteConfig.foundedYear}
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Premier Electronics, Thrissur
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Founded 25 years ago, we are Thrissur&rsquo;s trusted supplier of high-impact ABS enclosures, outdoor waterproof IP65 boxes, plastic cabinets, and essential electrical housings across Kerala.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Main story */}
        <div className="grid gap-10 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <picture>
              <source
                media="(max-width: 640px)"
                srcSet="/images/hero-enclosures-mobile.webp"
                type="image/webp"
              />
              <source srcSet="/images/hero-enclosures.webp" type="image/webp" />
              <img
                src="/images/hero-enclosures.jpg"
                alt="ABS & IP65 enclosures supplied by Premier Electronics Thrissur"
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full rounded-2xl object-cover shadow-lg"
              />
            </picture>
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Reliable Enclosures for Every Electronic Build
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Based at IPH Tower on Post Office Road, Chettiyangadi, Veliyannur, Premier Electronics serves technicians, solar EPC installers, stabilizer &amp; inverter assemblers, electrical contractors, and engineering students across Thrissur and Kerala.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              We stock over <strong className="text-slate-900">{stats.totalProducts} products</strong> across <strong className="text-slate-900">{stats.totalCategories} categories</strong> — from compact LED driver cases and PG cable glands to heavy-duty IP65 transparent-top boxes and Solar AC-DC enclosures.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {[
                "Wide ready stock of standard & waterproof enclosure sizes",
                "Both retail single-piece and wholesale bulk requirements welcome",
                "Quick, transparent quotations directly on WhatsApp",
                "Convenient central location in Thrissur (Near Madhyamam Newspapers)",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Award,
              title: `${siteConfig.yearsExperience} Years Trusted`,
              desc: `Serving Thrissur & Kerala reliably since ${siteConfig.foundedYear} with genuine enclosure products.`,
            },
            {
              icon: PackageCheck,
              title: `${stats.totalProducts}+ Products`,
              desc: "Comprehensive selection spanning enclosures, stabilizer bodies, junction boxes, lighting housings, and spares.",
            },
            {
              icon: ShieldCheck,
              title: "Built to Protect",
              desc: "Precision-molded ABS, polycarbonate, and nylon components engineered for electrical safety and durability.",
            },
            {
              icon: Users,
              title: "Personal Service",
              desc: "Talk directly with our experienced Thrissur store team via WhatsApp or phone for sizing help.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <card.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                {card.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Store CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-blue-600" />
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Visit Premier Electronics
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {siteConfig.address.full}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {siteConfig.hours.display} • {siteConfig.phoneDisplay}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#1FB858]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-white transition hover:bg-blue-600"
            >
              Explore Catalog
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
