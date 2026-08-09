import { supabase } from "./client";
import { Categoria, Liga, ProductoConPrecio, ProductoVariante, Talla } from "@/types/database";

export async function getCategoriaBySlug(slug: string) {
  const { data, error } = await supabase
    .from("categorias")
    .select("*")
    .eq("slug", slug)
    .single();
  if (error) throw error;
  return data as Categoria;
}

export async function getTipoBySlug(slug: string) {
  const { data, error } = await supabase.from("tipos").select("*").eq("slug", slug).single();
  if (error) throw error;
  return data;
}

export async function getLigasByTipoSlug(tipoSlug: string) {
  const { data, error } = await supabase
    .from("ligas")
    .select("*, tipos!inner(slug)")
    .eq("tipos.slug", tipoSlug)
    .eq("activo", true)
    .order("orden");
  if (error) throw error;
  return data as Liga[];
}

export async function getProductos(categoriaSlug: string, tipoSlug: string, ligaSlug: string) {
  const { data, error } = await supabase
    .from("productos_con_precio")
    .select("*")
    .eq("categoria_slug", categoriaSlug)
    .eq("tipo_slug", tipoSlug)
    .eq("liga_slug", ligaSlug);
  if (error) throw error;
  return data as ProductoConPrecio[];
}

export async function getProductoById(id: string) {
  const { data, error } = await supabase
    .from("productos_con_precio")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data as ProductoConPrecio;
}

export async function getProductosNuevaTemporada() {
  const { data, error } = await supabase
    .from("productos_con_precio")
    .select("*")
    .eq("es_temporada_actual", true);
  if (error) throw error;
  return data as ProductoConPrecio[];
}

export async function getProductosLiquidacion() {
  const { data, error } = await supabase
    .from("productos_con_precio")
    .select("*")
    .eq("en_liquidacion", true);
  if (error) throw error;
  return data as ProductoConPrecio[];
}

export async function getProductosEntregaInmediata() {
  const { data, error } = await supabase
    .from("productos_con_precio")
    .select("*")
    .eq("entrega_inmediata", true);
  if (error) throw error;
  return data as ProductoConPrecio[];
}

export async function getMasVendidos(limite = 8) {
  const { data, error } = await supabase
    .from("productos_con_precio")
    .select("*")
    .order("ventas_manual", { ascending: false })
    .limit(limite);
  if (error) throw error;
  return data as ProductoConPrecio[];
}

export async function buscarProductos(query: string) {
  const { data, error } = await supabase
    .from("productos_con_precio")
    .select("*")
    .ilike("nombre_equipo", `%${query}%`);
  if (error) throw error;
  return data as ProductoConPrecio[];
}

export async function getVariantesByProductoId(productoId: string) {
  const { data, error } = await supabase
    .from("producto_variantes")
    .select("*, tallas(nombre, orden)")
    .eq("producto_id", productoId)
    .order("tallas(orden)");
  if (error) throw error;
  return data as (ProductoVariante & { tallas: Talla })[];
}

export async function getImagenesByProductoId(productoId: string) {
  const { data, error } = await supabase
    .from("producto_imagenes")
    .select("*")
    .eq("producto_id", productoId)
    .order("orden");
  if (error) throw error;
  return data as ProductoImagen[];
}
