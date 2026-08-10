"use client";

import { buildWhatsAppOrderLink } from "@/lib/whatsapp";

type Props = {
  equipo: string;
  categoriaNombre: string;
  temporada?: string | null;
  talle: string | null;
  quiereDorsal: boolean;
  dorsalTexto: string;
  precio: number;
};

export default function WhatsAppOrderButton({
  equipo,
  categoriaNombre,
  temporada,
  talle,
  quiereDorsal,
  dorsalTexto,
  precio,
}: Props) {
  const disabled = !talle || (quiereDorsal && dorsalTexto.trim() === "");

  const handleClick = () => {
    if (disabled || !talle) return;
    const link = buildWhatsAppOrderLink({
      equipo,
      categoriaNombre,
      temporada,
      talle,
      dorsalTexto: quiereDorsal ? dorsalTexto : "",
      precio,
    });
    window.open(link, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className="w-full font-display uppercase tracking-widest2 text-sm px-6 py-4 bg-brand-black text-brand-white dark:bg-white dark:text-brand-black hover:bg-brand-lime hover:text-brand-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
    >
      Encargar por WhatsApp
    </button>
  );
}
