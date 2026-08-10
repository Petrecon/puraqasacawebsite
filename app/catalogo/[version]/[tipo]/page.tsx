import { getLigasByTipoSlug } from "@/lib/supabase/queries";
import CategoryTile from "@/components/catalogo/CategoryTile";
import BackButton from "@/components/ui/BackButton";
import { IMG_LIGAS, DEFAULT_BG } from "@/lib/catalogoImagenes";

export const revalidate = 0;

export default async function TipoPage({
  params,
}: {
  params: { version: string; tipo: string };
}) {
  const ligas = await getLigasByTipoSlug(params.tipo);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <BackButton />
      <h1 className="text-3xl mb-10 capitalize">
        {params.version} / {params.tipo}
      </h1>

      {ligas.length === 0 && (
        <p className="text-brand-grayDark dark:text-neutral-400">
          Todavía no hay ligas cargadas acá. {/* TODO: cargar en tabla "ligas" de Supabase */}
        </p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {ligas.map((liga) => (
          <CategoryTile
            key={liga.id}
            href={`/catalogo/${params.version}/${params.tipo}/${liga.slug}`}
            label={liga.nombre}
            imageSrc={IMG_LIGAS[liga.slug] ?? DEFAULT_BG}
            aspect="aspect-[4/3]"
          />
        ))}
      </div>
    </section>
  );
}
