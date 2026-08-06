# PURAQASACA — e-commerce de camisetas

## Cómo correrlo en local (VSCode)

1. Instalar dependencias:
   ```
   npm install
   ```

2. Crear el proyecto en [supabase.com](https://supabase.com), y en el **SQL Editor**
   pegar y ejecutar el contenido de `supabase/schema.sql`.

3. Copiar `.env.local.example` a `.env.local` y completar:
   - `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Project Settings > API en Supabase)
   - El resto de las variables (WhatsApp, Instagram) ya vienen con tus datos reales.

4. Correr en modo desarrollo:
   ```
   npm run dev
   ```
   Abrir [http://localhost:3000](http://localhost:3000)

## Cargar productos

Por ahora la carga es manual desde el **Table Editor** de Supabase:
1. Agregar filas en `ligas` (las subcarpetas dentro de Clubes/Selecciones).
2. Agregar filas en `productos`, con `imagen_url` apuntando a un archivo
   subido a **Supabase Storage** (bucket público) — no se sube el binario
   a la base de datos, solo la URL.
3. Agregar filas en `producto_variantes` por cada talle disponible de ese producto.

## Assets pendientes de subir (marcados con TODO en el código)

- `public/logo.png` — logo para el header y "Preguntas frecuentes"
- `public/slides/nueva-temporada.jpg` y `public/slides/liquidacion.jpg` — imágenes del slider del home (`components/home/HeroSlider.tsx`)
- `public/tallas/tabla-fan.png` — tabla de talles versión Fan
- `public/tallas/tabla-jugador.png` — tabla de talles versión Jugador
- Tipografías definitivas (actualmente Arial de sistema) en `app/globals.css`
- Texto del banner verde lima en `components/layout/Header.tsx`

## Cómo marcar productos para el home

Desde el Table Editor de Supabase, tabla `productos`:
- `es_temporada_actual = true` → aparece en "Nueva Temporada" y en el slide 1
- `en_liquidacion = true` (+ opcional `precio_override` con el precio rebajado) → aparece en "Liquidación" y en el slide 2
- `entrega_inmediata = true` → aparece en "Entrega Inmediata" y en el slide 3
- `ventas_manual` (número) → controla el orden del carrusel "Más Vendidos" (mayor número = aparece primero). Por ahora se carga a mano; queda pendiente evaluar conectarlo a LoyVerse vía API o importación de un Excel de ventas.

## Carrito

Se guarda en el navegador (localStorage), no en Supabase. "Agregar al carrito" desde la vista de producto, y desde `/carrito` se arma un solo mensaje de WhatsApp con todos los productos.

## Estructura

Ver el árbol de carpetas en `app/`, `components/`, `lib/` y `supabase/schema.sql`
para el modelo de datos completo.
