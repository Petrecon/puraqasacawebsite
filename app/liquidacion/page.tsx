import { getProductosLiquidacion } from "@/lib/supabase/queries";
import ProductCard from "@/components/catalogo/ProductCard";

export const revalidate = 0;

export default async function LiquidacionPage() {
  const productos = await getProductosLiquidacion();

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-2xl mb-10">Liquidación</h1>

      {productos.length === 0 && (
        <p className="text-brand-grayDark dark:text-neutral-400">
          Todavía no hay productos en liquidación.
          {/* TODO: en Supabase, tabla "productos", tildar en_liquidacion = true y ajustar precio_override */}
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
