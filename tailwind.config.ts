import type { Config } from "tailwindcss";

// Paleta de marca PURAQASACA
// TODO: [ajustar tono exacto del verde lima si tenés un pantone de referencia]
const config: Config = {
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
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
    },
  },
  plugins: [],
};

export default config;
