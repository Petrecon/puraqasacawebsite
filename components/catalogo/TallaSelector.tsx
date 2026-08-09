"use client";

type Variante = { talla_id: string; disponible: boolean; tallas: { nombre: string } };

export default function TallaSelector({
  variantes,
  talleSeleccionado,
  onSelect,
}: {
  variantes: Variante[];
  talleSeleccionado: string | null;
  onSelect: (nombre: string) => void;
}) {
  return (
    <div>
      <p className="text-sm mb-2">Talle</p>
      <div className="flex gap-2 flex-wrap">
        {variantes.map((v) => (
          <button
            key={v.talla_id}
            disabled={!v.disponible}
            onClick={() => onSelect(v.tallas.nombre)}
            className={`px-4 py-2 border text-sm transition-colors
              ${talleSeleccionado === v.tallas.nombre ? "border-brand-lime bg-brand-lime text-brand-black" : "border-brand-gray dark:border-neutral-700"}
              ${!v.disponible ? "opacity-30 cursor-not-allowed line-through" : "hover:border-brand-lime"}
            `}
          >
            {v.tallas.nombre}
          </button>
        ))}
      </div>
    </div>
  );
}
