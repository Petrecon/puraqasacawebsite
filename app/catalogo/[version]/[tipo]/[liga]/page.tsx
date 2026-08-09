import { getProductos } from "@/lib/supabase/queries";
import ProductCard from "@/components/catalogo/ProductCard";
import BackButton from "@/components/ui/BackButton";

export const revalidate = 0;

export default async function LigaPage({
  params,
}: {
  params: { version: string; tipo: string; liga: string };
}) {
  const productos = await getProductos(params.version, params.tipo, params.liga);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <BackButton />
      <h1 className="text-3xl mb-10 capitalize">{params.liga.replace(/-/g, " ")}</h1>

      {productos.length === 0 && (
        <p className="text-brand-grayDark dark:text-neutral-400">
          Todavía no hay productos cargados acá. {/* TODO: cargar en tabla "productos" de Supabase */}
        </p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {productos.map((p) => (
          <ProductCard key={p.id} producto={p} />
        ))}
      </div>
    </section>
  );
}
