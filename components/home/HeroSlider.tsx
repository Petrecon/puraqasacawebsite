"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

type Slide = {
  titulo: string;
  imagen: string;
  href: string;
};

// TODO: [editar textos, imágenes y links de cada slide acá]
const SLIDES: Slide[] = [
  { titulo: "Nueva Temporada 26/27", imagen: "/slides/nueva-temporada.jpg", href: "/nueva-temporada" },
  { titulo: "Liquidación", imagen: "/slides/liquidacion.jpg", href: "/liquidacion" },
  { titulo: "Entrega Inmediata", imagen: "/slides/entrega-inmediata.jpg", href: "/entrega-inmediata" },
];

const INTERVALO_MS = 4000;

export default function HeroSlider() {
  const [activo, setActivo] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActivo((prev) => (prev + 1) % SLIDES.length), INTERVALO_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full aspect-[16/7] bg-brand-gray overflow-hidden">
      {SLIDES.map((slide, i) => (
        <Link
          key={slide.href}
          href={slide.href}
          className={`absolute inset-0 transition-opacity duration-700 ${i === activo ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        >
          <Image src={slide.imagen} alt={slide.titulo} fill className="object-cover" />
          <div className="absolute bottom-6 left-6">
            <span className="bg-brand-lime text-brand-black font-display uppercase tracking-widest2 text-sm px-4 py-2">
              {slide.titulo}
            </span>
          </div>
        </Link>
      ))}

      <div className="absolute bottom-4 right-6 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setActivo(i)}
            aria-label={`Ir al slide ${i + 1}`}
            className={`w-2 h-2 rounded-full ${i === activo ? "bg-brand-lime" : "bg-white/70"}`}
          />
        ))}
      </div>
    </div>
  );
}
