import Image from "next/image";

// La tabla de talles es una IMAGEN que vos subís como asset, distinta para
// "fan" y para "jugador" (retro reutiliza la de fan, ajustar si hace falta).
// TODO: [subir las imágenes reales a /public/tallas/ con estos nombres exactos]
const TABLAS: Record<string, string> = {
  fan: "/tallas/tabla-fan.png",
  jugador: "/tallas/tabla-jugador.png",
  retro: "/tallas/tabla-fan.png", // TODO: [cambiar si retro tiene su propia tabla]
};

export default function TablaTalles({ version }: { version: string }) {
  const src = TABLAS[version] ?? TABLAS.fan;

  return (
    <div className="mt-10 border-t border-brand-gray dark:border-neutral-700 pt-6">
      <h3 className="text-sm mb-4">Tabla de talles</h3>
      <div className="relative w-full max-w-md aspect-[4/3]">
        <Image src={src} alt={`Tabla de talles ${version}`} fill className="object-contain" />
      </div>
    </div>
  );
}
