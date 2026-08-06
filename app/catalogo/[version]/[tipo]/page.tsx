import Link from "next/link";
import { getLigasByTipoSlug } from "@/lib/supabase/queries";

export default async function TipoPage({
  params,
}: {
  params: { version: string; tipo: string };
}) {
  const ligas = await getLigasByTipoSlug(params.tipo);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-3xl mb-10 capitalize">
        {params.version} / {params.tipo}
      </h1>

      {ligas.length === 0 && (
        <p className="text-brand-grayDark">
          Todavía no hay ligas cargadas acá. {/* TODO: cargar en tabla "ligas" de Supabase */}
        </p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {ligas.map((liga) => (
          <Link
            key={liga.id}
            href={`/catalogo/${params.version}/${params.tipo}/${liga.slug}`}
            className="border border-brand-gray p-6 text-center hover:border-brand-lime transition-colors"
          >
            {liga.nombre}
          </Link>
        ))}
      </div>
    </section>
  );
}
