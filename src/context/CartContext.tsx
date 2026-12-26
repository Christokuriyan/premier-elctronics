"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, Product } from "@/types/catalog";

const STORAGE_KEY = "premier_electronics_cart_v1";

interface ToastState {
  id: number;
  message: string;
  subtitle?: string;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  totalUnits: number;
  isOpen: boolean;
  hydrated: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (
    product: Pick<Product, "id" | "slug" | "code" | "name" | "categoryName" | "image">,
    quantity?: number,
    selectedNote?: string,
    openDrawer?: boolean
  ) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
  getItemQuantity: (productId: number) => number;
}

interface ToastContextValue {
  toast: ToastState | null;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);
const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Load persisted cart from localStorage on client mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore corrupt storage
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist cart changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items, hydrated]);

  // Lock body scroll when cart drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const dismissToast = useCallback(() => setToast(null), []);

  const addToCart = useCallback(
    (
      product: Pick<Product, "id" | "slug" | "code" | "name" | "categoryName" | "image">,
      quantity = 1,
      selectedNote?: string,
      openDrawer = false
    ) => {
      const qty = Math.max(1, Math.floor(quantity));
      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.productId === product.id);
        if (existingIndex >= 0) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + qty,
            selectedNote: selectedNote ?? next[existingIndex].selectedNote,
          };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            code: product.code,
            name: product.name,
            categoryName: product.categoryName,
            image: product.image,
            quantity: qty,
            selectedNote,
          },
        ];
      });

      if (openDrawer) {
        setIsOpen(true);
      } else {
        setToast({
          id: Date.now(),
          message: `Added ${qty}× to cart`,
          subtitle: product.name,
        });
      }
    },
    []
  );

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    const qty = Math.floor(quantity);
    if (qty <= 0) {
      setItems((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: qty } : item
      )
    );
  }, []);

  const removeItem = useCallback((productId: number) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const qtyMap = useMemo(() => {
    const map = new Map<number, number>();
    for (const item of items) {
      map.set(item.productId, item.quantity);
    }
    return map;
  }, [items]);

  const getItemQuantity = useCallback(
    (productId: number) => qtyMap.get(productId) ?? 0,
    [qtyMap]
  );

  const totalItems = items.length;
  const totalUnits = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const cartValue = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      totalUnits,
      isOpen,
      hydrated,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      getItemQuantity,
    }),
    [
      items,
      totalItems,
      totalUnits,
      isOpen,
      hydrated,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      getItemQuantity,
    ]
  );

  const toastValue = useMemo<ToastContextValue>(
    () => ({ toast, dismissToast }),
    [toast, dismissToast]
  );

  return (
    <CartContext.Provider value={cartValue}>
      <ToastContext.Provider value={toastValue}>
        {children}
      </ToastContext.Provider>
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a CartProvider");
  return ctx;
}
