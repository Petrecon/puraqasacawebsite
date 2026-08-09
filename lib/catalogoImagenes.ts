// Mapeo de imagen de fondo por slug para cada nivel del catálogo.
// TODO: [cargar acá las imágenes reales — poné el archivo en /public/catalogo/ y
// referencialo como "/catalogo/nombre-archivo.jpg". Si un slug no está en el mapa,
// se usa DEFAULT_BG automáticamente (ej: para ligas nuevas que agregues después)]

export const IMG_VERSIONES: Record<string, string> = {
  fan: "/catalogo/fan.jpg",
  jugador: "/catalogo/jugador.jpg",
  retro: "/catalogo/retro.jpg",
};

export const IMG_TIPOS: Record<string, string> = {
  clubes: "/catalogo/clubes.jpg",
  selecciones: "/catalogo/selecciones.jpg",
};

export const IMG_LIGAS: Record<string, string> = {
  "futbol-argentino": "/catalogo/futbol-argentino.jpg",
  america: "/catalogo/america.jpg",
};

export const DEFAULT_BG = "/catalogo/default.jpg";
