"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BackButton() {
  const pathname = usePathname();
  const segmentos = pathname.split("/").filter(Boolean);
  segmentos.pop();
  const rutaAnterior = "/" + segmentos.join("/");

  return (
    <Link
      href={rutaAnterior}
      className="inline-flex items-center gap-1 text-xs text-brand-grayDark dark:text-neutral-400 hover:text-brand-black dark:hover:text-white transition-colors mb-6"
    >
      ← Volver
    </Link>
  );
}
