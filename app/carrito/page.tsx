"use client";

import { useCart } from "@/lib/cart/CartContext";
import { buildWhatsAppCartLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";

export default function CarritoPage() {
  const { items, removeItem, updateCantidad, total, clear } = useCart();

  const handleEncargar = () => {
    const link = buildWhatsAppCartLink(
      items.map((it) => ({
        equipo: it.equipo,
        categoriaNombre: it.categoriaNombre,
        temporada: it.temporada,
        talle: it.talle,
        dorsalTexto: it.dorsalTexto,
        precio: it.precio,
        cantidad: it.cantidad,
      }))
    );
    window.open(link, "_blank");
  };

  if (items.length === 0) {
    return (
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h1 className="text-2xl mb-4">Tu carrito está vacío</h1>
        <Button href="/catalogo">Ir al catálogo</Button>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-2xl mb-10">Carrito</h1>

      <div className="divide-y divide-brand-gray dark:divide-neutral-700 border-t border-b border-brand-gray dark:border-neutral-700">
        {items.map((it, i) => (
          <div key={i} className="py-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm">{it.equipo}{it.temporada ? ` (${it.temporada})` : ""}</p>
              <p className="text-xs text-brand-grayDark dark:text-neutral-400">
                {it.categoriaNombre} · Talle {it.talle} · {it.dorsalTexto ? `Dorsal: ${it.dorsalTexto}` : "Sin dorsal"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={1}
                value={it.cantidad}
                onChange={(e) => updateCantidad(i, Number(e.target.value))}
                className="w-14 border border-brand-gray dark:border-neutral-700 dark:bg-neutral-800 dark:text-white px-2 py-1 text-sm text-center"
              />
              <span className="text-sm w-20 text-right">
                ${(it.precio * it.cantidad).toLocaleString("es-AR")}
              </span>
              <button onClick={() => removeItem(i)} className="text-xs text-brand-grayDark dark:text-neutral-400 hover:text-brand-black dark:hover:text-white">
                Quitar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-6">
        <button onClick={clear} className="text-xs text-brand-grayDark dark:text-neutral-400 hover:text-brand-black dark:hover:text-white">
          Vaciar carrito
        </button>
        <p className="text-lg">Total: ${total.toLocaleString("es-AR")}</p>
      </div>

      <button
        onClick={handleEncargar}
        className="w-full mt-6 font-display uppercase tracking-widest2 text-sm px-6 py-4 bg-brand-black text-brand-white dark:bg-white dark:text-brand-black hover:bg-brand-lime hover:text-brand-black transition-colors"
      >
        Encargar todo por WhatsApp
      </button>
    </section>
  );
}
