"use client";

import React from "react";
import { CheckCircle2, ShoppingCart, X } from "lucide-react";
import { useCart, useToast } from "@/context/CartContext";

export function Toast() {
  const { openCart } = useCart();
  const { toast, dismissToast } = useToast();
  if (!toast) return null;

  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0">
      <div className="animate-fade-in-up flex items-center gap-3 rounded-2xl border border-slate-700/80 bg-slate-900/95 p-3.5 text-white shadow-2xl shadow-slate-950/30 backdrop-blur-md">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight">{toast.message}</p>
          {toast.subtitle && (
            <p className="mt-0.5 truncate text-xs text-slate-300">{toast.subtitle}</p>
          )}
        </div>
        <button
          onClick={() => {
            dismissToast();
            openCart();
          }}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          View
        </button>
        <button
          onClick={dismissToast}
          aria-label="Close notification"
          className="shrink-0 rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
