import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Статический экспорт (SPA): `next build` собирает готовый сайт в папку `out/`,
  // которую можно залить на любой обычный хостинг (Apache/Nginx) без Node.js.
  output: "export",
  images: {
    // Оптимизация картинок требует сервер — в статике отдаём файлы как есть
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "i1.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "i2.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "i3.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "i4.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "static-cdn.jtvnw.net",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
