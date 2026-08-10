import Link from "next/link";
import Image from "next/image";
import SearchBar from "./SearchBar";
import CartIcon from "@/components/cart/CartIcon";
import SettingsMenu from "./SettingsMenu";

export default function Header() {
  return (
    <header className="w-full sticky top-0 bg-brand-grass text-white z-50 border-b border-black/10">
      {/* Banner superior verde lima */}
      <div className="bg-brand-lime text-brand-black text-center text-xs font-display uppercase tracking-widest2 py-2">
        {/* TODO: [cambiar texto del banner, ej. promo o envíos] */}
        PuraQasaca - Tienda de Camisetas de Fútbol Importadas | Envíos a todo el país
      </div>

      {/* Logo / buscador / carrito / configuración */}
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-8 px-6 py-2">
        <Link href="/" className="flex items-center shrink-0">
          {/* TODO: [reemplazar /public/logo.png por otro archivo si cambiás el logo — el tamaño se ajusta solo, alto fijo en h-16] */}
          <Image src="/logo.png" alt="PURAQASACA" width={480} height={472} className="h-16 w-auto" priority />
        </Link>

        <SearchBar />

        <CartIcon />

        <SettingsMenu />
      </div>

      {/* Navegación principal */}
      <nav className="border-t border-white/20">
        <div className="max-w-6xl mx-auto flex justify-center gap-10 px-6 py-3 text-sm font-display uppercase tracking-widest2">
          <Link href="/catalogo" className="hover:text-brand-lime transition-colors">
            Catálogo
          </Link>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-lime transition-colors"
          >
            Contacto
          </a>
          <Link href="/preguntas-frecuentes" className="hover:text-brand-lime transition-colors">
            Preguntas Frecuentes
          </Link>
        </div>
      </nav>
    </header>
  );
}
