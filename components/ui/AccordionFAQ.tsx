"use client";

import { useState } from "react";

export type FAQItem = { pregunta: string; respuesta: string };

export default function AccordionFAQ({ items }: { items: FAQItem[] }) {
  const [abierto, setAbierto] = useState<number | null>(null);

  return (
    <div className="divide-y divide-brand-gray dark:divide-neutral-700 border-t border-b border-brand-gray dark:border-neutral-700">
      {items.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setAbierto(abierto === i ? null : i)}
            className="w-full flex justify-between items-center py-4 text-left"
          >
            <span className="text-sm">{item.pregunta}</span>
            <span className="text-brand-lime">{abierto === i ? "−" : "+"}</span>
          </button>
          {abierto === i && (
            <p className="pb-4 text-sm text-brand-grayDark dark:text-neutral-400">{item.respuesta}</p>
          )}
        </div>
      ))}
    </div>
  );
}
