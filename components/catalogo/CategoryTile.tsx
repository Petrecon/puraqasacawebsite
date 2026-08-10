import Link from "next/link";
import Image from "next/image";

// TODO: [editar acá la tipografía y el color del texto de las categorías del catálogo]
const TEXTO_COLOR = "text-white";
const TEXTO_FUENTE = "font-adineue"; // usa la fuente "display" definida en globals.css / tailwind.config.ts
const OVERLAY_COLOR = "bg-gray-500/40"; // gris suave sobre la imagen, para que el texto resalte
const OVERLAY_COLOR_HOVER = "group-hover:bg-gray-500/50";

export default function CategoryTile({
  href,
  label,
  imageSrc,
  aspect = "aspect-square",
}: {
  href: string;
  label: string;
  imageSrc: string;
  aspect?: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden ${aspect} border border-brand-gray dark:border-neutral-700 hover:border-brand-lime transition-colors`}
    >
      <Image
        src={imageSrc}
        alt={label}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-300"
      />
      {/* Overlay gris suave para legibilidad del texto sobre la imagen */}
      <div className={`absolute inset-0 ${OVERLAY_COLOR} ${OVERLAY_COLOR_HOVER} transition-colors`} />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`${TEXTO_COLOR} ${TEXTO_FUENTE} uppercase tracking-widest2 text-center px-4`}>
          {label}
        </span>
      </div>
    </Link>
  );
}
