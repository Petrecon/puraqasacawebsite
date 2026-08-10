import { getProductoById, getVariantesByProductoId, getImagenesByProductoId } from "@/lib/supabase/queries";
import ProductoDetalle from "./ProductoDetalle";

export const revalidate = 0;

export default async function ProductoPage({
  params,
}: {
  params: { productoId: string };
}) {
  const producto = await getProductoById(params.productoId);
  const variantes = await getVariantesByProductoId(params.productoId);
  const imagenes = await getImagenesByProductoId(params.productoId);

  return <ProductoDetalle producto={producto} variantes={variantes} imagenes={imagenes} />;
}
