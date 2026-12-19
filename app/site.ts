// Datos del negocio: única fuente para el texto visible, el JSON-LD y /llms.txt.
// Cambiá un dato acá y se actualiza en toda la web.

export const SITE_URL = "https://www.aquabonlavanderia.com";

export const business = {
  name: "Aquabon Lavandería y Tintorería",
  shortName: "Aquabon",
  street: "Gascón 2189",
  city: "Mar del Plata",
  region: "Buenos Aires",
  country: "AR",
  address: "Gascón 2189, Mar del Plata",
  // Referencias del local para el texto visible (ticket de barrios del 19/12/2026). No van en el
  // JSON-LD: `streetAddress` tiene que coincidir letra por letra con la ficha de Google (NAP).
  corner: "casi Entre Ríos",
  landmark: "a tres cuadras de Av. Colón",
  phoneDisplay: "+54 9 223 560-7738",
  phoneE164: "+5492235607738",
  whatsappNumber: "5492235607738",
  instagram: "https://www.instagram.com/aquabon.lavanderia/",
  instagramHandle: "@aquabon.lavanderia",
  // Ficha de Google Maps por CID (link directo y estable, sin acortador).
  googleBusiness: "https://maps.google.com/?cid=16265134030335527067",
  experience: "Más de 10 años en el rubro",
  postalCode: "B7600FMQ",
  // Pin de la ficha de Google Maps.
  geo: { latitude: -38.0081341, longitude: -57.5480847 } as null | { latitude: number; longitude: number },
};

// TODO(joaco): datos del titular para las páginas legales (Ley 25.326 pide identificar al responsable).
// Mientras estén vacíos no se muestran. Razón social o nombre del titular, y CUIT.
export const legal = {
  holder: "",
  cuit: "",
  updated: "16 de octubre de 2026",
};

export const hours = [
  { label: "Lunes a viernes", short: "Lun a vie", opens: "08:30", closes: "20:00", text: "8:30 a 20:00", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
  { label: "Sábados", short: "Sáb", opens: "09:00", closes: "14:00", text: "9:00 a 14:00", days: ["Saturday"] },
];
export const hoursSentence = "Lunes a viernes de 8:30 a 20:00 y sábados de 9:00 a 14:00";

// Barrios con retiro y entrega. Centro, Güemes, Chauvín y La Perla los confirmó Joaco el 24/10/2026;
// los otros siete, con el plan de SEO del 07/11/2026. Costo y disponibilidad se coordinan en cada pedido.
// Orden (plan SEO del 12/12/2026): primero el centro, después la zona sur y al final el resto. Es el
// orden con el que se listan los barrios en la home, en /lavanderia-mar-del-plata y en el retiro.
// `area` agrupa los barrios: "centro" y "sur" son las zonas que refuerza esta tanda; "norte" se
// mantiene como está (Constitución y Parque Luro conservan sus URLs y sus páginas).
export type PickupArea = "centro" | "sur" | "norte";
export const pickupZones: { name: string; slug: string; area: PickupArea }[] = [
  { name: "Centro", slug: "lavanderia-centro-mar-del-plata", area: "centro" },
  { name: "Plaza Mitre", slug: "lavanderia-plaza-mitre-mar-del-plata", area: "centro" },
  { name: "Güemes", slug: "lavanderia-guemes-mar-del-plata", area: "centro" },
  { name: "La Perla", slug: "lavanderia-la-perla-mar-del-plata", area: "centro" },
  { name: "Chauvín", slug: "lavanderia-chauvin-mar-del-plata", area: "centro" },
  { name: "Playa Grande", slug: "lavanderia-playa-grande-mar-del-plata", area: "sur" },
  { name: "Stella Maris", slug: "lavanderia-stella-maris-mar-del-plata", area: "sur" },
  { name: "Los Troncos", slug: "lavanderia-los-troncos-mar-del-plata", area: "sur" },
  { name: "Punta Mogotes", slug: "lavanderia-punta-mogotes-mar-del-plata", area: "sur" },
  { name: "Constitución", slug: "lavanderia-constitucion-mar-del-plata", area: "norte" },
  { name: "Parque Luro", slug: "lavanderia-parque-luro-mar-del-plata", area: "norte" },
];

// Landing que agrupa los barrios del sur (plan SEO del 12/12/2026). Fuente única de su ruta.
export const SOUTH_ZONE_PATH = "/lavanderia-zona-sur-mar-del-plata";
export const southZones = pickupZones.filter(z => z.area === "sur");
// "A, B, C y D" con los barrios del sur, para el texto visible y las metas.
export const southZonesSentence = southZones.map(z => z.name).join(", ").replace(/, ([^,]*)$/, " y $1");
export const isSouthZone = (slug: string) => southZones.some(z => z.slug === slug);

// "A, B y C" con los once barrios, para el texto visible.
export const pickupZonesSentence = pickupZones.map(z => z.name).reduce((acc, name, i, all) => i === 0 ? name : i === all.length - 1 ? `${acc} y ${name}` : `${acc}, ${name}`, "");
// Versión corta para metas y frases donde no entran los once.
export const pickupZonesShort = "Centro, Güemes, La Perla, Playa Grande, Los Troncos y más barrios";

export const mapsDirections = "https://www.google.com/maps/dir/?api=1&destination=Gasc%C3%B3n+2189%2C+Mar+del+Plata%2C+Argentina";
export const mapsEmbed = "https://www.google.com/maps?q=Gasc%C3%B3n+2189%2C+Mar+del+Plata%2C+Argentina&output=embed";

export function whatsappHref(message: string) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type CareSymbolName = "wash" | "tumble" | "dryclean" | "iron" | "handwash" | "line";

export const services: { name: string; href: string; short: string; symbol?: CareSymbolName; image: string; alt: string }[] = [
  { name: "Valet de ropa", href: "/servicios/valet-de-ropa", short: "Lavado, secado y doblado de la ropa de todos los días.", symbol: "wash", image: "/service-still-v2.webp", alt: "Ropa de todos los días lavada y doblada" },
  { name: "Lavado de acolchados", href: "/servicios/lavado-de-acolchados", short: "Acolchados, cubrecamas y frazadas, según su relleno.", symbol: "tumble", image: "/blog/revisar-cuando-lavar-acolchado.webp", alt: "Acolchado blanco revisado antes del lavado" },
  { name: "Tintorería", href: "/servicios/tintoreria", short: "Sacos, trajes, vestidos y prendas especiales.", symbol: "dryclean", image: "/blog/revisar-prendas-tintoreria.webp", alt: "Saco y vestido revisados antes de tintorería" },
  { name: "Limpieza de vestidos de fiesta", href: "/servicios/limpieza-de-vestidos-de-fiesta", short: "Tejido, forro, adornos y manchas, revisados antes.", image: "/blog/revisar-mancha-saco-estructurado.webp", alt: "Prenda de vestir revisada en detalle antes de su limpieza" },
  { name: "Camperas y tapados", href: "/servicios/lavado-de-camperas-y-tapados", short: "Cada abrigo, por fuera y por dentro.", image: "/blog/revisar-tapado-etiqueta-forro.webp", alt: "Tapado azul con la etiqueta del forro a la vista" },
  { name: "Planchado", href: "/servicios/planchado", short: "Prendas listas para usar.", symbol: "iron", image: "/services/planchado-v3.webp", alt: "Plancha de vapor sobre una camisa celeste" },
  { name: "Lavado y planchado de camisas", href: "/servicios/lavado-y-planchado-de-camisas", short: "Lavado y terminación en un mismo pedido.", image: "/blog/preparar-camisa-antes-lavar.webp", alt: "Camisa celeste preparada antes del lavado" },
  { name: "Lavado de zapatillas", href: "/servicios/lavado-de-zapatillas", short: "Limpieza según el material de tu par.", image: "/blog/revisar-zapatillas-antes-lavar.webp", alt: "Zapatillas blancas revisadas antes de lavarlas" },
  { name: "Teñido de prendas", href: "/servicios/tenido-de-prendas", short: "Recuperar o cambiar el color, si la prenda lo permite.", image: "/services/tenido-v3.webp", alt: "Prenda en un baño de tinte azul" },
  { name: "Arreglos y costura", href: "/servicios/arreglos-y-costura", short: "Ajustes y reparaciones para seguir usándola.", image: "/services/costura-v3.webp", alt: "Máquina de coser sobre el dobladillo de un jean" },
  { name: "Retiro y entrega", href: "/servicios/retiro-y-entrega-de-ropa", short: "En once barrios de Mar del Plata.", image: "/services/retiro-v3.webp", alt: "Entrega de una bolsa de ropa en la puerta de una casa" },
];

export const businessLinks = [
  { name: "Airbnb y alquiler temporario", href: "/empresas/lavanderia-airbnb", short: "Sábanas, fundas y toallas entre huésped y huésped.", image: "/blog/revisar-cuando-lavar-acolchado.webp", alt: "Cama con ropa blanca lista para el próximo huésped" },
  { name: "Hoteles y alojamientos", href: "/empresas/lavanderia-hoteles", short: "Ropa blanca con frecuencia y volumen acordados.", image: "/blog/secar-ropa-adentro-ventilacion.webp", alt: "Toallas tendidas junto a una ventana con vista al mar" },
  { name: "Restaurantes", href: "/empresas/lavanderia-restaurantes", short: "Manteles, servilletas, delantales y uniformes.", image: "/blog/tratar-mancha-vino-ropa.webp", alt: "Mantel blanco con una mancha de vino tratada" },
  { name: "Centros de estética", href: "/empresas/lavanderia-centros-de-estetica", short: "Toallas, batas, capas y textiles de trabajo.", image: "/blog/preparar-ropa-delicada.webp", alt: "Textiles claros preparados para un lavado delicado" },
  { name: "Uniformes", href: "/empresas/lavado-de-uniformes", short: "Prendas laborales lavables de uso general.", image: "/blog/preparar-camisa-antes-lavar.webp", alt: "Camisa de trabajo celeste preparada para el lavado" },
  { name: "Ropa deportiva", href: "/empresas/lavado-ropa-deportiva", short: "Camisetas, shorts y equipos de entrenamiento.", image: "/blog/evitar-encogimiento-ropa.webp", alt: "Prendas de algodón revisadas antes del lavado" },
];

// Web de Traka (crédito del footer). Si se vacía, el crédito se muestra sin link.
export const TRAKA_URL = "https://trakadigital.com";
