"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart/CartContext";

export default function CartIcon() {
  const { count } = useCart();

  return (
    <Link href="/carrito" className="relative flex items-center gap-1 text-sm text-white hover:text-brand-lime transition-colors">
      {/* TODO: [reemplazar por ícono de carrito, ej. lucide-react ShoppingCart] */}
      <span>Carrito</span>
      {count > 0 && (
        <span className="absolute -top-2 -right-4 bg-brand-black text-brand-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  );
}
