import Link from "next/link";
import Image from "next/image";
import { ProductoConPrecio } from "@/types/database";

export default function ProductCard({ producto }: { producto: ProductoConPrecio }) {
  const href = `/catalogo/${producto.categoria_slug}/${producto.tipo_slug}/${producto.liga_slug}/${producto.id}`;
  const tienePromo = producto.precio_final < producto.precio_base;

  return (
    <Link href={href} className="group border border-brand-gray dark:border-neutral-700 hover:border-brand-lime transition-colors block">
      <div className="relative aspect-square bg-brand-gray dark:bg-neutral-800">
        {producto.imagen_url ? (
          <Image src={producto.imagen_url} alt={producto.nombre_equipo} fill className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-brand-grayDark dark:text-neutral-400 text-xs">
            {/* TODO: [acá va la imagen del producto vía Supabase Storage] */}
            Sin imagen
          </div>
        )}
        {producto.en_liquidacion && (
          <span className="absolute top-2 left-2 bg-brand-lime text-brand-black text-[10px] font-display uppercase tracking-widest2 px-2 py-1">
            Liquidación
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-sm">{producto.nombre_equipo}</p>
        <p className="text-xs text-brand-grayDark dark:text-neutral-400">{producto.temporada}</p>
        <p className="text-xs text-brand-grayDark dark:text-neutral-400">{producto.categoria_nombre}</p>
        <p className="text-sm mt-1 flex items-center gap-2">
          {tienePromo && (
            <span className="line-through text-brand-grayDark dark:text-neutral-500 text-xs">
              ${producto.precio_base.toLocaleString("es-AR")}
            </span>
          )}
          <span className="group-hover:text-brand-limeDark">
            ${producto.precio_final.toLocaleString("es-AR")}
          </span>
        </p>
      </div>
    </Link>
  );
}
