import { getMasVendidos } from "@/lib/supabase/queries";
import ProductCard from "@/components/catalogo/ProductCard";

// Ranking cargado a mano en Supabase (tabla productos, columna ventas_manual).
// TODO: [futuro] conectar con LoyVerse vía API o importación de un Excel de ventas
// para que este ranking se actualice solo en vez de cargarlo manualmente.
export default async function MasVendidosCarousel() {
  const productos = await getMasVendidos(8);

  if (productos.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h2 className="text-2xl mb-8">Más Vendidos</h2>
      <div className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6">
        {productos.map((p) => (
          <div key={p.id} className="min-w-[220px] max-w-[220px]">
            <ProductCard producto={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
