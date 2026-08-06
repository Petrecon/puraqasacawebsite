import { getProductoById, getVariantesByProductoId } from "@/lib/supabase/queries";
import ProductoDetalle from "./ProductoDetalle";

export default async function ProductoPage({
  params,
}: {
  params: { productoId: string };
}) {
  const producto = await getProductoById(params.productoId);
  const variantes = await getVariantesByProductoId(params.productoId);

  return <ProductoDetalle producto={producto} variantes={variantes} />;
}
