import type { MetadataRoute } from "next";
import { SITE_URL, SOUTH_ZONE_PATH, services, businessLinks } from "./site";
import { guides, guidePillars, pillarPath } from "./guides";
import { REDESIGN, lastModified } from "./updated";
import { areas } from "./LocalLanding";

// Se arma solo desde los registros de contenido: un servicio, guía, rubro o barrio nuevo entra sin tocar
// este archivo. tests/sitemap-coverage.test.mjs falla si alguna página de app/ queda afuera.
// (Las legales tienen noindex y no van.)
export const sitemapPaths = [
  "/", "/servicios", "/empresas", "/blog", "/nosotros", "/lavanderia-mar-del-plata", SOUTH_ZONE_PATH,
  ...Object.keys(areas).map(slug => "/" + slug),
  ...services.map(s => s.href),
  ...businessLinks.map(b => b.href),
  ...guides.map(g => g.href),
  ...guidePillars.map(p => pillarPath(p.id)),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...new Set(sitemapPaths)]
    .sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)))
    .map(p => ({
      url: SITE_URL + (p === "/" ? "/" : p),
      lastModified: new Date(lastModified[p] ?? REDESIGN),
      changeFrequency: p === "/" || p === "/blog" ? "weekly" : "monthly",
      priority: p === "/" ? 1 : p.startsWith("/servicios/") ? 0.9 : p.startsWith("/blog/") ? 0.6 : 0.7,
    }));
}
