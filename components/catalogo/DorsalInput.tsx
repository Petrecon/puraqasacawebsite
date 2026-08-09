"use client";

export default function DorsalInput({
  quiereDorsal,
  setQuiereDorsal,
  texto,
  setTexto,
}: {
  quiereDorsal: boolean;
  setQuiereDorsal: (v: boolean) => void;
  texto: string;
  setTexto: (v: string) => void;
}) {
  return (
    <div>
      <p className="text-sm mb-2">Dorsal personalizado</p>
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => setQuiereDorsal(false)}
          className={`px-4 py-2 border text-sm ${!quiereDorsal ? "border-brand-lime bg-brand-lime text-brand-black" : "border-brand-gray dark:border-neutral-700 hover:border-brand-lime"}`}
        >
          No
        </button>
        <button
          onClick={() => setQuiereDorsal(true)}
          className={`px-4 py-2 border text-sm ${quiereDorsal ? "border-brand-lime bg-brand-lime text-brand-black" : "border-brand-gray dark:border-neutral-700 hover:border-brand-lime"}`}
        >
          Sí
        </button>
      </div>

      {quiereDorsal && (
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Nombre y número, ej: MESSI 10"
          className="w-full border border-brand-gray dark:border-neutral-700 dark:bg-neutral-800 dark:text-white px-3 py-2 text-sm focus:outline-none focus:border-brand-lime"
        />
      )}
    </div>
  );
}
