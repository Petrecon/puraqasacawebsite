"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductoImagen } from "@/types/database";

export default function ProductGallery({
  imagenes,
  alt,
}: {
  imagenes: ProductoImagen[];
  alt: string;
}) {
  const [indice, setIndice] = useState(0);

  if (imagenes.length === 0) {
    return (
      <div className="relative aspect-square bg-brand-gray dark:bg-neutral-800 flex items-center justify-center text-brand-grayDark dark:text-neutral-400 text-xs">
        {/* TODO: [acá va la imagen del producto vía Supabase Storage] */}
        Sin imagen
      </div>
    );
  }

  const anterior = () => setIndice((i) => (i - 1 + imagenes.length) % imagenes.length);
  const siguiente = () => setIndice((i) => (i + 1) % imagenes.length);

  return (
    <div>
      <div className="relative aspect-square bg-brand-gray dark:bg-neutral-800">
        <Image src={imagenes[indice].url} alt={alt} fill className="object-cover" />

        {imagenes.length > 1 && (
          <>
            <button
              onClick={anterior}
              aria-label="Foto anterior"
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/80 dark:bg-black/60 hover:bg-brand-lime transition-colors"
            >
              ‹
            </button>
            <button
              onClick={siguiente}
              aria-label="Foto siguiente"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/80 dark:bg-black/60 hover:bg-brand-lime transition-colors"
            >
              ›
            </button>
          </>
        )}
      </div>

      {imagenes.length > 1 && (
        <div className="flex gap-2 mt-3 justify-center">
          {imagenes.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setIndice(i)}
              aria-label={`Ir a la foto ${i + 1}`}
              className={`w-2 h-2 rounded-full ${i === indice ? "bg-brand-lime" : "bg-brand-gray dark:bg-neutral-600"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
