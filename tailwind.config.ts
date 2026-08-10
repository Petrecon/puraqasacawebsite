import type { Config } from "tailwindcss";

// Paleta de marca PURAQASACA
// TODO: [ajustar tono exacto del verde lima si tenés un pantone de referencia]
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          white: "#FFFFFF",
          black: "#111111",
          gray: "#F5F5F5",
          grayDark: "#8A8A8A",
          lime: "#C6FF00", // acento principal, estilo Adidas
          limeDark: "#A6D900",
          darkBg: "#1E1E1E", // fondo del tema oscuro (gris oscuro, no negro puro)
          grass: "#2F6E44", // verde césped del header — TODO: [ajustar tono si querés otro verde]
        },
      },
      fontFamily: {
        // En tailwind.config.ts (línea 26)
        display: ["'Adineue Pro'", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        adineue: ["'Adineue Pro'", "sans-serif"], // <--- Agregas esta nueva    
      },
      letterSpacing: {
        widest2: "0.25em",
      },
    },
  },
  plugins: [],
};

export default config;
