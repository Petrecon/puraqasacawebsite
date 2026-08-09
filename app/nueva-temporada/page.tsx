import { getProductosNuevaTemporada } from "@/lib/supabase/queries";
import ProductCard from "@/components/catalogo/ProductCard";

export const revalidate = 0;

export default async function NuevaTemporadaPage() {
  const productos = await getProductosNuevaTemporada();

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-2xl mb-10">Nueva Temporada 26/27</h1>

      {productos.length === 0 && (
        <p className="text-brand-grayDark dark:text-neutral-400">
          Todavía no hay productos marcados como temporada actual.
          {/* TODO: en Supabase, tabla "productos", tildar es_temporada_actual = true */}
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
