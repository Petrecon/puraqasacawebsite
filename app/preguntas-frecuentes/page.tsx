import Image from "next/image";
import AccordionFAQ, { FAQItem } from "@/components/ui/AccordionFAQ";

// TODO: [editar/agregar preguntas y respuestas acá — es una lista simple de objetos]
const FAQS: FAQItem[] = [
  {
    pregunta: "¿De dónde son?",
    respuesta: "Somos de Junín, provincia de Buenos Aires.",
  },
  {
    pregunta: "¿Cómo hago un pedido?",
    respuesta:
      "Elegís el producto en el catálogo, seleccionás talle y dorsal si querés, y el botón 'Encargar' te lleva directo a WhatsApp con el pedido armado.",
  },
  {
    pregunta: "¿Hacen envíos?",
    respuesta: "TODO: [completar respuesta sobre envíos]",
  },
];

export default function QuienesSomosPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16 flex flex-col items-center gap-12">
      <div className="relative w-40 h-40">
        {/* TODO: [reemplazar por <Image src="/logo.png" .../> con el logo real] */}
        <Image
          src="/logo.png"
          alt="Logo PURAQASACA"
          fill
          className="object-contain"
        />
      </div>

      <div className="w-full">
        <h1 className="text-2xl mb-6 text-center">Preguntas frecuentes</h1>
        <AccordionFAQ items={FAQS} />
      </div>
    </section>
  );
}
