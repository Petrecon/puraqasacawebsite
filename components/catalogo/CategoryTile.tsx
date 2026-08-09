import Link from "next/link";
import Image from "next/image";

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
      {/* Overlay oscuro para legibilidad del texto sobre la imagen */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white font-display uppercase tracking-widest2 text-center px-4">
          {label}
        </span>
      </div>
    </Link>
  );
}
