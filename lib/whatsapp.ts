type PedidoInput = {
  equipo: string;
  categoriaNombre: string; // "Versión Fan" | "Versión Jugador" | "Camisetas Retro"
  temporada?: string | null;
  talle: string;
  dorsalTexto?: string; // texto libre si el usuario pidió dorsal, vacío si no
  precio: number;
};

export function buildWhatsAppOrderLink(pedido: PedidoInput): string {
  const numero = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  const lineas = [
    "¡Hola! Quiero encargar:",
    `• Producto: ${pedido.equipo}${pedido.temporada ? ` (${pedido.temporada})` : ""}`,
    `• Versión: ${pedido.categoriaNombre}`,
    `• Talle: ${pedido.talle}`,
    `• Dorsal: ${pedido.dorsalTexto ? pedido.dorsalTexto : "Sin dorsal"}`,
    `• Precio: $${pedido.precio.toLocaleString("es-AR")}`,
  ];

  const mensaje = encodeURIComponent(lineas.join("\n"));
  return `https://wa.me/${numero}?text=${mensaje}`;
}

type ItemCarrito = PedidoInput & { cantidad: number };

export function buildWhatsAppCartLink(items: ItemCarrito[]): string {
  const numero = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  const lineas = ["¡Hola! Quiero encargar estos productos:", ""];

  items.forEach((it, i) => {
    lineas.push(
      `${i + 1}) ${it.equipo}${it.temporada ? ` (${it.temporada})` : ""} — ${it.categoriaNombre}`,
      `   Talle: ${it.talle} | Dorsal: ${it.dorsalTexto ? it.dorsalTexto : "Sin dorsal"} | Cant: ${it.cantidad}`,
      ""
    );
  });

  const totalGeneral = items.reduce((acc, it) => acc + it.precio * it.cantidad, 0);
  lineas.push(`Total: $${totalGeneral.toLocaleString("es-AR")}`);

  const mensaje = encodeURIComponent(lineas.join("\n"));
  return `https://wa.me/${numero}?text=${mensaje}`;
}
