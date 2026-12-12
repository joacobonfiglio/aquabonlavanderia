import type { NextConfig } from "next";

// Dominio canónico: https://www.aquabonlavanderia.com (con www).
const WWW = "https://www.aquabonlavanderia.com";

// Redirecciones permanentes. Regla del proyecto: una URL publicada no se borra sin 301.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      // 12/12/2026: todo lo que llegue al dominio sin www va al canónico con www.
      // Vercel ya suele hacerlo en el borde cuando www es el dominio principal; esto lo garantiza
      // desde la app, por si el apex se sirve directo. Solo matchea ese host exacto.
      { source: "/:path*", has: [{ type: "host", value: "aquabonlavanderia.com" }], destination: `${WWW}/:path*`, permanent: true },
      { source: "/servicios/acolchados", destination: "/servicios/lavado-de-acolchados", permanent: true },
      // 19/11/2026: /blog/tema no tiene página propia; los temas viven en /blog/tema/<id> y el índice es /blog.
      { source: "/blog/tema", destination: "/blog", permanent: true },
      // 07/11/2026: competía con /servicios/tintoreria por "tintorería mar del plata centro" y no tuvo
      // impresiones en 3 meses. Una sola página por servicio: el Centro se cubre con un H2 ahí.
      { source: "/tintoreria-centro-mar-del-plata", destination: "/servicios/tintoreria", permanent: true },
      // 07/11/2026: las tres guías de manchas se fusionaron en una sola, con intención de contratar.
      { source: "/blog/como-sacar-manchas-de-sangre-de-la-ropa", destination: "/blog/como-sacar-manchas-dificiles-de-la-ropa", permanent: true },
      { source: "/blog/como-sacar-manchas-de-vino-de-la-ropa", destination: "/blog/como-sacar-manchas-dificiles-de-la-ropa", permanent: true },
      { source: "/blog/como-sacar-manchas-de-aceite-de-la-ropa", destination: "/blog/como-sacar-manchas-dificiles-de-la-ropa", permanent: true },
      // 12/12/2026: estas cuatro quedaron planificadas en docs/seo-2026-10.md y nunca se publicaron.
      // Se redirigen igual para que ninguna variante de "manchas de X" termine en un 404.
      { source: "/blog/como-sacar-manchas-de-cafe", destination: "/blog/como-sacar-manchas-dificiles-de-la-ropa", permanent: true },
      { source: "/blog/como-sacar-manchas-de-chocolate", destination: "/blog/como-sacar-manchas-dificiles-de-la-ropa", permanent: true },
      { source: "/blog/como-sacar-manchas-de-desodorante", destination: "/blog/como-sacar-manchas-dificiles-de-la-ropa", permanent: true },
      { source: "/blog/como-sacar-manchas-de-barro", destination: "/blog/como-sacar-manchas-dificiles-de-la-ropa", permanent: true },
    ];
  },
};

export default nextConfig;
