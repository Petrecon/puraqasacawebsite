"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductoConPrecio, ProductoVariante, Talla } from "@/types/database";
import TallaSelector from "@/components/catalogo/TallaSelector";
import DorsalInput from "@/components/catalogo/DorsalInput";
import TablaTalles from "@/components/catalogo/TablaTalles";
import WhatsAppOrderButton from "@/components/whatsapp/WhatsAppOrderButton";
import { useCart } from "@/lib/cart/CartContext";

type VarianteConTalla = ProductoVariante & { tallas: Talla };

export default function ProductoDetalle({
  producto,
  variantes,
}: {
  producto: ProductoConPrecio;
  variantes: VarianteConTalla[];
}) {
  const [talle, setTalle] = useState<string | null>(null);
  const [quiereDorsal, setQuiereDorsal] = useState(false);
  const [dorsalTexto, setDorsalTexto] = useState("");
  const { addItem } = useCart();

  const handleAgregarAlCarrito = () => {
    if (!talle) return;
    addItem({
      productoId: producto.id,
      equipo: producto.nombre_equipo,
      categoriaNombre: producto.categoria_nombre,
      temporada: producto.temporada,
      talle,
      dorsalTexto: quiereDorsal ? dorsalTexto : "",
      precio: producto.precio_final,
    });
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
      <div className="relative aspect-square bg-brand-gray">
        {producto.imagen_url ? (
          <Image src={producto.imagen_url} alt={producto.nombre_equipo} fill className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-brand-grayDark text-xs">
            {/* TODO: [acá poner imagen del producto vía Supabase Storage] */}
            Sin imagen
          </div>
        )}
      </div>

      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl">{producto.nombre_equipo}</h1>
          <p className="text-brand-grayDark text-sm">{producto.temporada}</p>
          <p className="text-xl mt-2">${producto.precio_final.toLocaleString("es-AR")}</p>
        </div>

        <TallaSelector variantes={variantes} talleSeleccionado={talle} onSelect={setTalle} />

        {producto.permite_dorsal && (
          <DorsalInput
            quiereDorsal={quiereDorsal}
            setQuiereDorsal={setQuiereDorsal}
            texto={dorsalTexto}
            setTexto={setDorsalTexto}
          />
        )}

        <WhatsAppOrderButton
          equipo={producto.nombre_equipo}
          categoriaNombre={producto.categoria_nombre}
          temporada={producto.temporada}
          talle={talle}
          quiereDorsal={quiereDorsal}
          dorsalTexto={dorsalTexto}
          precio={producto.precio_final}
        />

        <button
          onClick={handleAgregarAlCarrito}
          disabled={!talle}
          className="w-full font-display uppercase tracking-widest2 text-sm px-6 py-3 border border-brand-black hover:bg-brand-lime hover:border-brand-lime transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Agregar al carrito
        </button>

        <TablaTalles version={producto.categoria_slug} />
      </div>
    </section>
  );
}
