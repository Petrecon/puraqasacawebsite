"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type CartItem = {
  productoId: string;
  equipo: string;
  categoriaNombre: string;
  temporada: string | null;
  talle: string;
  dorsalTexto: string;
  precio: number;
  cantidad: number;
};

type CartContextType = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "cantidad">) => void;
  removeItem: (index: number) => void;
  updateCantidad: (index: number, cantidad: number) => void;
  clear: () => void;
  total: number;
  count: number;
};

const CartContext = createContext<CartContextType | null>(null);
const STORAGE_KEY = "puraqasaca_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setItems(JSON.parse(raw));
    setCargado(true);
  }, []);

  useEffect(() => {
    if (cargado) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, cargado]);

  const addItem: CartContextType["addItem"] = (item) => {
    setItems((prev) => [...prev, { ...item, cantidad: 1 }]);
  };

  const removeItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const updateCantidad = (index: number, cantidad: number) => {
    setItems((prev) => prev.map((it, i) => (i === index ? { ...it, cantidad: Math.max(1, cantidad) } : it)));
  };

  const clear = () => setItems([]);

  const total = items.reduce((acc, it) => acc + it.precio * it.cantidad, 0);
  const count = items.reduce((acc, it) => acc + it.cantidad, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateCantidad, clear, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
