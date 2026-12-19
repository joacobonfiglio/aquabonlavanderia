"use client";

import { usePathname } from "next/navigation";
import WhatsAppLink from "./WhatsAppLink";
import { WhatsAppIcon } from "./ui";
import { pickupZones } from "./site";

const services: Record<string, string> = {
  "valet-de-ropa": "el valet de ropa", "lavado-de-acolchados": "el lavado de un acolchado", tintoreria: "una prenda de tintorería", "limpieza-de-vestidos-de-fiesta": "la limpieza de un vestido de fiesta", planchado: "el servicio de planchado",
  "lavado-y-planchado-de-camisas": "el lavado y planchado de camisas", "tenido-de-prendas": "el teñido de una prenda", "arreglos-y-costura": "un arreglo de costura",
  "lavado-de-zapatillas": "el lavado de unas zapatillas", "lavado-de-camperas-y-tapados": "la limpieza de una campera o un tapado", "retiro-y-entrega-de-ropa": "retiro y entrega en mi zona",
};

// Las páginas de barrio tienen su propia barra fija (app/MobileCtaBar.tsx), con el retiro del
// barrio y "Cómo llegar". Ahí el flotante sobra y tapa contenido, así que no se muestra.
const barrioPaths = new Set(pickupZones.map(z => "/" + z.slug));

// Botón flotante de WhatsApp: siempre visible, abajo a la derecha, en celular y en compu.
// El mensaje cambia según la página. Los clics se registran en Analytics.tsx.
export default function WhatsAppContact() {
  const pathname = usePathname();
  if (pathname && barrioPaths.has(pathname.replace(/\/$/, "") || "/")) return null;
  const slug = pathname?.split("/").at(-1) || "";
  const service = services[slug];
  const isBusiness = pathname?.startsWith("/empresas");
  const isHome = pathname === "/";
  const message = service ? `Hola Aquabon, quiero consultar por ${service}.`
    : isHome ? "Hola Aquabon, quiero consultar precio y plazo para lavar __. Mi barrio es __."
    : isBusiness ? "Hola Aquabon, quería consultar por un servicio de lavandería para mi negocio."
    : "Hola Aquabon, quería hacer una consulta.";
  return <WhatsAppLink className="wa-fab" message={message} ubicacion="flotante" aria-label={isHome ? "Consultar precio por WhatsApp" : "Escribinos por WhatsApp"}>
    <span className="wa-fab__icon"><WhatsAppIcon /><i aria-hidden="true" /></span>
    <span className="wa-fab__text" aria-hidden="true"><strong>{isHome ? "Consultar precio" : "¿Te ayudamos?"}</strong><small>Escribinos por WhatsApp</small></span>
  </WhatsAppLink>;
}
