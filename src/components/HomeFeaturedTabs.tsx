"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductCardData } from "@/types/catalog";
import { ProductCard } from "@/components/ProductCard";

interface TabDef {
  id: string;
  label: string;
  slug?: string;
}

const TABS: TabDef[] = [
  { id: "featured", label: "Popular Picks" },
  { id: "ip65", label: "IP65 Waterproof", slug: "ip-65-boxs" },
  { id: "solar", label: "Solar Series", slug: "solar-series" },
  { id: "junction", label: "Junction Boxes", slug: "junction-box" },
  { id: "stabilizer", label: "Stabilizer", slug: "stabilizer" },
  { id: "gp", label: "General Purpose", slug: "general-purpose-cabinets" },
];

export function HomeFeaturedTabs({
  tabProducts,
  totalProducts,
}: {
  tabProducts: Record<string, ProductCardData[]>;
  totalProducts: number;
}) {
  const [active, setActive] = useState("featured");

  const activeTab = TABS.find((t) => t.id === active) ?? TABS[0];
  const items = tabProducts[activeTab.id] ?? tabProducts.featured ?? [];

  return (
    <div>
      {/* Tab Bar */}
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
        <div className="-mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:px-0">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                active === tab.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Link
          href={activeTab.slug ? `/category/${activeTab.slug}` : "/products"}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 transition hover:text-blue-700"
        >
          View all {activeTab.slug ? activeTab.label : `${totalProducts} products`}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
