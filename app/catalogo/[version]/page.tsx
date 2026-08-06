import Link from "next/link";
import { notFound } from "next/navigation";

const VERSIONES_VALIDAS = ["fan", "jugador", "retro"];
const TIPOS = [
  { slug: "clubes", nombre: "Clubes" },
  { slug: "selecciones", nombre: "Selecciones Nacionales" },
];

export default function VersionPage({ params }: { params: { version: string } }) {
  if (!VERSIONES_VALIDAS.includes(params.version)) notFound();

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-3xl mb-10 capitalize">{params.version}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TIPOS.map((t) => (
          <Link
            key={t.slug}
            href={`/catalogo/${params.version}/${t.slug}`}
            className="group border border-brand-gray p-10 flex items-center justify-center text-center hover:border-brand-lime transition-colors aspect-video"
          >
            <span className="font-display uppercase tracking-widest2 group-hover:text-brand-limeDark">
              {t.nombre}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
