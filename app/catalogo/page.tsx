import Link from "next/link";

const VERSIONES = [
  { slug: "fan", nombre: "Versión Fan" },
  { slug: "jugador", nombre: "Versión Jugador" },
  { slug: "retro", nombre: "Camisetas Retro" },
];
// TODO: idealmente traer esto de Supabase (tabla categorias) en vez de hardcodearlo,
// dejar hardcodeado por ahora porque el listado es fijo (3 opciones).

export default function CatalogoPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-3xl mb-10">Catálogo</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {VERSIONES.map((v) => (
          <Link
            key={v.slug}
            href={`/catalogo/${v.slug}`}
            className="group border border-brand-gray p-10 flex items-center justify-center text-center hover:border-brand-lime transition-colors aspect-square"
          >
            {/* TODO: [acá poner imagen representativa de la versión] */}
            <span className="font-display uppercase tracking-widest2 group-hover:text-brand-limeDark">
              {v.nombre}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
