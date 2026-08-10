export type Categoria = {
  id: string;
  nombre: string;
  slug: "fan" | "jugador" | "retro";
  precio_base: number;
  orden: number;
  activo: boolean;
};

export type Tipo = {
  id: string;
  nombre: string;
  slug: "clubes" | "selecciones";
  orden: number;
};

export type Liga = {
  id: string;
  tipo_id: string;
  nombre: string;
  slug: string;
  orden: number;
  activo: boolean;
};

export type Talla = {
  id: string;
  nombre: string;
  orden: number;
};

export type ProductoConPrecio = {
  id: string;
  nombre_equipo: string;
  temporada: string | null;
  imagen_url: string | null;
  permite_dorsal: boolean;
  es_temporada_actual: boolean;
  en_liquidacion: boolean;
  entrega_inmediata: boolean;
  ventas_manual: number;
  precio_final: number;
  precio_base: number;
  categoria_slug: string;
  categoria_nombre: string;
  liga_slug: string;
  liga_nombre: string;
  tipo_slug: string;
  tipo_nombre: string;
};

export type ProductoVariante = {
  id: string;
  producto_id: string;
  talla_id: string;
  stock: number;
  disponible: boolean;
};

export type ProductoImagen = {
  id: string;
  producto_id: string;
  url: string;
  orden: number;
};
