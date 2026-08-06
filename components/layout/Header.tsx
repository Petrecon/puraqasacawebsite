import Link from "next/link";
import SearchBar from "./SearchBar";
import CartIcon from "@/components/cart/CartIcon";

export default function Header() {
  return (
    <header className="w-full sticky top-0 bg-brand-white z-50 border-b border-brand-gray">
      {/* Banner superior verde lima */}
      <div className="bg-brand-lime text-brand-black text-center text-xs font-display uppercase tracking-widest2 py-2">
        {/* TODO: [cambiar texto del banner, ej. promo o envíos] */}
        Envíos a todo el país
      </div>

      {/* Logo / buscador / carrito */}
      <div className="max-w-6xl mx-auto flex items-center gap-6 px-6 py-4">
        <Link href="/" className="font-display text-xl tracking-widest2 uppercase shrink-0">
          PURAQASACA
          {/* TODO: [reemplazar por <Image> con el isologo cuando esté el asset] */}
        </Link>

        <SearchBar />

        <CartIcon />
      </div>

      {/* Navegación principal */}
      <nav className="border-t border-brand-gray">
        <div className="max-w-6xl mx-auto flex justify-center gap-10 px-6 py-3 text-sm font-display uppercase tracking-widest2">
          <Link href="/catalogo" className="hover:text-brand-limeDark transition-colors">
            Catálogo
          </Link>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-limeDark transition-colors"
          >
            Contacto
          </a>
          <Link href="/preguntas-frecuentes" className="hover:text-brand-limeDark transition-colors">
            Preguntas Frecuentes
          </Link>
        </div>
      </nav>
    </header>
  );
}
