import { notFound } from "next/navigation";
import BackButton from "@/components/ui/BackButton";
import CategoryTile from "@/components/catalogo/CategoryTile";
import { IMG_TIPOS, DEFAULT_BG } from "@/lib/catalogoImagenes";

const VERSIONES_VALIDAS = ["fan", "jugador", "retro"];
const TIPOS = [
  { slug: "clubes", nombre: "Clubes" },
  { slug: "selecciones", nombre: "Selecciones Nacionales" },
];

export default function VersionPage({ params }: { params: { version: string } }) {
  if (!VERSIONES_VALIDAS.includes(params.version)) notFound();

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <BackButton />
      <h1 className="text-3xl mb-10 capitalize">{params.version}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TIPOS.map((t) => (
          <CategoryTile
            key={t.slug}
            href={`/catalogo/${params.version}/${t.slug}`}
            label={t.nombre}
            imageSrc={IMG_TIPOS[t.slug] ?? DEFAULT_BG}
            aspect="aspect-video"
          />
        ))}
      </div>
    </section>
  );
}
