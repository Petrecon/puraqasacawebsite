// Mapeo de imagen de fondo por slug para cada nivel del catálogo.
// TODO: [cargar acá las imágenes reales — poné el archivo en /public/catalogo/ y
// referencialo como "/catalogo/nombre-archivo.jpg". Si un slug no está en el mapa,
// se usa DEFAULT_BG automáticamente (ej: para ligas nuevas que agregues después)]

export const DEFAULT_BG = "/catalogo/default.jpg";

export const IMG_VERSIONES: Record<string, string> = {
  fan: "/catalogo/fan.webp",
  jugador: "/catalogo/jugador.webp",
  retro: "/catalogo/retro.webp",
};

export const IMG_TIPOS: Record<string, string> = {
  clubes: "/catalogo/clubes.jpg",
  selecciones: "/catalogo/selecciones.jpg",
};

export const IMG_LIGAS: Record<string, string> = {
  "brasileirao": "/catalogo/brasileirao.webp",
  "bundesliga": "/catalogo/bundesliga.webp",
  "championship": DEFAULT_BG, // TODO: [falta logo de Championship]
  "conmebol": "/catalogo/conmebol.webp",
  "eredivisie": "/catalogo/eredivisie.webp",
  "futbol-argentino": "/catalogo/futbol-argentino.webp",
  "la-liga": "/catalogo/la-liga.webp",
  "liga-bbva-mx": "/catalogo/liga-bbva-mx.webp",
  "liga-portugal-betclic": "/catalogo/liga-portugal-betclic.webp",
  "ligue-1": "/catalogo/ligue-1.webp",
  "meiji-yasuda-j1-league": "/catalogo/meiji-yasuda-j1-league.webp",
  "mls": "/catalogo/mls.webp",
  "premier-league": "/catalogo/premier-league.webp",
  "rsl": DEFAULT_BG, // TODO: [falta logo de RSL]
  "serie-a": "/catalogo/serie-a.webp",
  "uefa": "/catalogo/uefa.webp",
  "america": DEFAULT_BG, // continente — no lleva logo de liga
};
