"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme } from "@/lib/theme/ThemeContext";

export default function SettingsMenu() {
  const [abierto, setAbierto] = useState(false);
  const { theme, setTheme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickFuera = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setAbierto(false);
    };
    document.addEventListener("mousedown", handleClickFuera);
    return () => document.removeEventListener("mousedown", handleClickFuera);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setAbierto((v) => !v)}
        aria-label="Configuración"
        className="px-2 text-lg leading-none text-white hover:text-brand-lime transition-colors"
      >
        ⋮
      </button>

      {abierto && (
        <div className="absolute right-0 mt-2 w-40 bg-brand-white dark:bg-brand-darkBg border border-brand-gray dark:border-neutral-700 shadow-md z-50">
          <button
            onClick={() => { setTheme("light"); setAbierto(false); }}
            className={`w-full text-left px-4 py-2 text-sm hover:bg-brand-gray dark:hover:bg-neutral-800 ${theme === "light" ? "text-brand-limeDark" : ""}`}
          >
            Tema Claro
          </button>
          <button
            onClick={() => { setTheme("dark"); setAbierto(false); }}
            className={`w-full text-left px-4 py-2 text-sm hover:bg-brand-gray dark:hover:bg-neutral-800 ${theme === "dark" ? "text-brand-limeDark" : ""}`}
          >
            Tema Oscuro
          </button>
        </div>
      )}
    </div>
  );
}
