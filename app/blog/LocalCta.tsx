import Link from "next/link";
import WhatsAppLink from "../WhatsAppLink";
import { WhatsAppIcon } from "../ui";
import { servicioFromPath } from "../ga";
import { business, hoursSentence, pickupZonesShort } from "../site";
import { serviceInfo, type ServiceKey } from "./service-info";

// Bloque fijo de todas las guías, antes de las preguntas frecuentes (plan de SEO del 07/11/2026).
// Objetivo: que una guía informativa que lee alguien de cualquier país siga sirviendo para que
// quien está en Mar del Plata llegue a un servicio y a WhatsApp.
// `message` reemplaza el mensaje de WhatsApp del servicio cuando la guía tiene uno propio del tema.
export default function LocalCta({ service, message, children }: { service: ServiceKey; message?: string; children?: React.ReactNode }) {
  const info = serviceInfo[service];
  return <section className="article-local" aria-labelledby="lo-hacemos-mdp">
    <h2 id="lo-hacemos-mdp">¿Estás en Mar del Plata? Lo hacemos por vos</h2>
    <p>{children ?? info.local}</p>
    <p className="article-local__actions">
      <WhatsAppLink className="btn btn--azul" message={message ?? info.message} ubicacion="guia" servicio={servicioFromPath(info.path)}><WhatsAppIcon />Consultar por WhatsApp</WhatsAppLink>
      <Link className="link" href={info.path}>{info.name} en Mar del Plata</Link>
    </p>
    <p className="article-local__zonas">Estamos en {business.street}, {business.corner}, {hoursSentence.charAt(0).toLowerCase() + hoursSentence.slice(1)}, y retiramos en {pickupZonesShort}. <Link className="link" href="/lavanderia-mar-del-plata">Ver todos los barrios donde retiramos</Link>.</p>
  </section>;
}
