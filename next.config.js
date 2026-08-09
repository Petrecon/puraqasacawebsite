/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        // TODO: reemplazar por tu dominio real de Supabase Storage, ej: xxxxx.supabase.co
        hostname: "**.supabase.co",
      },
      {
        protocol: "https",
        // Imágenes linkeadas directo desde Yupoo (proveedor)
        hostname: "photo.yupoo.com",
      },
    ],
  },
};

module.exports = nextConfig;
