import Image from "next/image";
import AccordionFAQ, { FAQItem } from "@/components/ui/AccordionFAQ";

// TODO: [editar/agregar preguntas y respuestas acá — es una lista simple de objetos]
const FAQS: FAQItem[] = [
  {
    pregunta: "¿Quiénes somos?",
    respuesta:
      "Somos PuraQasaca, una tienda de camisetas de fútbol importadas que empezó en septiembre de 2024. Somos apasionados de las camisetas de fútbol de todo tipo, color, club y país. Nada más lindo que este deporte.",
  },
  {
    pregunta: "¿De dónde son?",
    respuesta: "Somos de Junín, provincia de Buenos Aires.",
  },
  {
    pregunta: "¿Hacen envíos?",
    respuesta:
      "¡Sí! Hacemos envíos a todo el país por Correo Argentino, servicios privados o comisionistas. El envío está siempre a cargo del comprador.",
  },
  {
    pregunta: "¿Cómo funcionan los encargos?",
    respuesta:
      "Para encargar una camiseta trabajamos con una seña del 50% del valor que se abona al momento de encargarla y el 50% restante se abona al momento de retirar. Los envíos tienen una demora de 25/35 días ya que las traemos del exterior y dependemos de los tiempos de la Aduana Argentina. Al tener una demora aproximada de un mes, encargar una camiseta puede funcionar como \"pagar en 2 cuotas sin interés y sin tarjeta\".",
  },
  {
    pregunta: "¿Tienen stock para entrega inmediata?",
    respuesta:
      "¡Sí! Contamos con stock para entrega inmediata. Para consultarnos podés usar la pestaña de Contacto y enviarnos un mensaje por WhatsApp, o clickear el enlace a nuestro Instagram que está al final de la página y consultarnos por ese medio. Tenemos muchas promociones en stock físico, ¡aprovechá!",
  },
  {
    pregunta: "¿Tienen local o showroom?",
    respuesta:
      "Tenemos un showroom en Junín para que puedas probarte nuestros productos y conocer nuestra calidad en vivo, que es donde más destaca. Es con cita previa, por lo que si querés venir a conocer nuestras camisetas envianos un mensaje por el medio que más prefieras para coordinar.",
  },
  {
    pregunta: "¿Cómo sé cuál es mi talle?",
    respuesta:
      "En nuestro Instagram tenemos en Historias Destacadas una tabla de talles para que puedas medir y comparar las medidas de cada talle con una remera/camiseta que tengas y te quede bien, para no errarle. Las camisetas versión jugador son muy entalladas, por lo que recomendamos pedir uno o dos talles más de lo habitual, pero siempre revisá la tabla de talles primero para sacarte toda duda. También vas a encontrar una tabla de talles debajo de cada producto que visites, para asegurarte de que esa camiseta te quede pintada.",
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
