import { SITE_URL, SOUTH_ZONE_PATH, business, hours, services, businessLinks, pickupZones, pickupZonesSentence, southZonesSentence } from "../site";
import { guides, guidePillars, pillarOf, pillarPath } from "../guides";

// /llms.txt: resumen en texto plano para asistentes de IA. Mismos datos que el resto de la web.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${business.name}`,
    "",
    `> Lavandería y tintorería en ${business.address}, Argentina. ${business.experience}. Consultas y pedidos por WhatsApp; no publicamos precios en la web: se confirman según la prenda antes de dejarla.`,
    "",
    "## Datos del local",
    `- Dirección: ${business.street}, ${business.city}, provincia de ${business.region}, Argentina (centro de Mar del Plata)`,
    ...hours.map(h => `- Horario ${h.label.toLowerCase()}: ${h.text}`),
    "- Domingos: cerrado",
    `- WhatsApp y teléfono: ${business.phoneDisplay}`,
    `- Instagram: ${business.instagram}`,
    `- Perfil en Google: ${business.googleBusiness}`,
    `- Zona: Mar del Plata. Retiro y entrega a domicilio en ${pickupZonesSentence}; costo y disponibilidad se confirman por WhatsApp.`,
    "",
    "## Barrios con retiro y entrega",
    ...pickupZones.map(z => `- [Lavandería en ${z.name}](${SITE_URL}/${z.slug})`),
    `- [Lavandería con retiro en la zona sur](${SITE_URL}${SOUTH_ZONE_PATH}): agrupa ${southZonesSentence}.`,
    "",
    "## Servicios",
    ...services.map(s => `- [${s.name}](${SITE_URL}${s.href}): ${s.short}`),
    "",
    "## Para empresas",
    `- [Servicios para empresas](${SITE_URL}/empresas): alojamientos, gastronomía, centros de estética, uniformes y ropa deportiva, con volumen y frecuencia acordados.`,
    ...businessLinks.map(b => `- [${b.name}](${SITE_URL}${b.href})`),
    "",
    "## Cómo trabajamos",
    "- Revisamos etiqueta, tejido y estado de cada prenda antes de confirmar el servicio, el precio y el plazo.",
    "- El valet de ropa incluye lavado, secado y doblado; el planchado se pide aparte.",
    "- Para tintorería, Aquabon es el punto de recepción y seguimiento; los tratamientos especializados se coordinan fuera del local.",
    "- Avisamos por WhatsApp cuando el pedido está listo.",
    "",
    "## Guías para cuidar la ropa",
    `Índice por tema: ${SITE_URL}/blog`,
    ...guidePillars.flatMap(t => {
      const list = guides.filter(g => pillarOf(g)?.id === t.id);
      return list.length ? ["", `### [${t.name}](${SITE_URL}${pillarPath(t.id)})`, ...list.map(g => `- [${g.title}](${SITE_URL}${g.href}): ${g.description}`)] : [];
    }),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
