"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function SearchBar() {
  const [q, setQ] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  // Vacía la barra cada vez que se navega a otra página (incluye click en logo)
  useEffect(() => {
    setQ("");
  }, [pathname]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) router.push(`/buscar?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex-1 max-w-md">
      <input
        type="text"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar equipo... ej: Boca, Argentina"
        className="w-full border border-transparent bg-white text-brand-black placeholder:text-brand-grayDark px-3 py-2 text-sm focus:outline-none focus:border-brand-lime"
      />
    </form>
  );
}
