import { businessLinks, services } from "./site";

// Contenido de las once páginas de barrio (/lavanderia-<barrio>-mar-del-plata).
// Ticket de barrios del 19/12/2026 (Joaco): una sola estructura para los once, con cuatro
// servicios destacados, los otros diez enlazados, retiro con calles reales y CTA por tarjeta.
// Nada de precios ni plazos: no están confirmados.
//
// TODO(joaco): franjas y días de recorrido por barrio. Hasta tenerlos, cada página dice que el
// día y la franja se coordinan por WhatsApp, y ninguna promete un recorrido fijo.
// TODO(joaco): las tres fotos propias de cada barrio (el alt deseado está en `pendingAlt` de
// cada slot). Mientras tanto cada slot usa una imagen del banco con su alt real.
// El 20/12/2026 se quitó la restricción `noDryCleaning`, que sacaba "tintorería" de la página de
// Constitución. Ya no hay barrios con servicios restringidos: los once ofrecen los 14 servicios.

// ---------------------------------------------------------------------------
// Catálogo de los 14 servicios que se enlazan desde cada barrio: los 11 de `services`
// más los tres de empresas que se piden por barrio. `ask` arma el mensaje de WhatsApp
// ("Quiero consultar por …") y `order` fija el orden de la lista "Más servicios".
// ---------------------------------------------------------------------------
type CatalogEntry = { name: string; short: string; ask: string };

const catalog: Record<string, CatalogEntry> = {
  "/servicios/valet-de-ropa": { name: "Valet de ropa", short: "Lavado, secado y doblado de la ropa de todos los días.", ask: "el valet de ropa" },
  "/servicios/lavado-de-acolchados": { name: "Lavado de acolchados", short: "Acolchados, cubrecamas y frazadas, según su relleno.", ask: "el lavado de acolchados" },
  "/servicios/tintoreria": { name: "Tintorería", short: "Sacos, trajes, vestidos y prendas especiales.", ask: "tintorería" },
  "/servicios/lavado-de-zapatillas": { name: "Lavado de zapatillas", short: "Limpieza según el material de cada par.", ask: "el lavado de zapatillas" },
  "/servicios/lavado-de-camperas-y-tapados": { name: "Camperas y tapados", short: "Cada abrigo, por fuera y por dentro.", ask: "el lavado de camperas y tapados" },
  "/servicios/lavado-y-planchado-de-camisas": { name: "Lavado y planchado de camisas", short: "Lavado y terminación en un mismo pedido.", ask: "lavado y planchado de camisas" },
  "/servicios/limpieza-de-vestidos-de-fiesta": { name: "Vestidos de fiesta", short: "Tejido, forro, adornos y manchas, revisados antes.", ask: "la limpieza de un vestido de fiesta" },
  "/servicios/planchado": { name: "Planchado", short: "Prendas listas para usar.", ask: "el servicio de planchado" },
  "/servicios/tenido-de-prendas": { name: "Teñido de prendas", short: "Recuperar o cambiar el color, si la prenda lo permite.", ask: "el teñido de una prenda" },
  "/servicios/arreglos-y-costura": { name: "Arreglos y costura", short: "Ajustes y reparaciones para seguir usándola.", ask: "un arreglo de costura" },
  "/empresas/lavanderia-airbnb": { name: "Ropa blanca para alquileres", short: "Sábanas, fundas y toallas en kits para alquileres temporarios.", ask: "ropa blanca de un alquiler temporario" },
  "/empresas/lavado-de-uniformes": { name: "Uniformes y ropa de trabajo", short: "Delantales, ambos y uniformes lavables, con frecuencia acordada.", ask: "uniformes y ropa de trabajo" },
  "/empresas/lavado-ropa-deportiva": { name: "Ropa deportiva y de equipos", short: "Camisetas y equipos de clubes y ligas amateurs.", ask: "ropa deportiva de un equipo" },
  "/servicios/retiro-y-entrega-de-ropa": { name: "Retiro y entrega a domicilio", short: "Pasamos a buscar la ropa y te la llevamos cuando está lista.", ask: "retiro y entrega en mi zona" },
};

// Orden en el que se listan los servicios que no son tarjeta destacada ("Más servicios en …").
const catalogOrder: readonly string[] = [
  "/servicios/tintoreria",
  "/servicios/lavado-de-zapatillas",
  "/servicios/lavado-de-camperas-y-tapados",
  "/servicios/lavado-y-planchado-de-camisas",
  "/servicios/limpieza-de-vestidos-de-fiesta",
  "/servicios/planchado",
  "/servicios/tenido-de-prendas",
  "/servicios/arreglos-y-costura",
  "/empresas/lavanderia-airbnb",
  "/empresas/lavado-de-uniformes",
  "/empresas/lavado-ropa-deportiva",
  "/servicios/retiro-y-entrega-de-ropa",
];

const imageByHref: Record<string, { image: string; alt: string }> = Object.fromEntries(
  [...services, ...businessLinks].map(s => [s.href, { image: s.image, alt: s.alt }]),
);

export type NeighborhoodService = { href: string; name: string; short: string; copy: string; ctaLabel: string; ctaMessage: string; image: string; alt: string };
export type NeighborhoodPhoto = { src: string; alt: string; pendingAlt: string };

export type Neighborhood = {
  name: string;          // "Centro"
  inName: string;        // cómo se nombra dentro de una frase: "el Centro", "Plaza Mitre"
  title: string;
  description: string;
  h1: string;
  lead: string;          // bajada del hero
  cards: readonly { href: string; copy: string }[];   // los cuatro servicios destacados
  moreOrder?: readonly string[];                      // orden propio de "Más servicios"
  pickup: string;        // texto de "Retiro y entrega en {barrio}"
  why: string;           // párrafo de "Por qué en {barrio} nos piden esto"
  faqs: readonly { question: string; answer: string }[];
  photos: readonly [NeighborhoodPhoto, NeighborhoodPhoto, NeighborhoodPhoto]; // hero · por qué · local
  nearby: readonly string[];
  zonePath?: string;     // landing de zona que agrupa al barrio (null mientras no exista)
  guides: readonly string[];
};

const local = (pendingAlt: string): NeighborhoodPhoto => ({ src: "/service-still-v2.webp", alt: "Ropa cotidiana doblada y preparada para retirar", pendingAlt });

// Orden de las claves = orden de `pickupZones` (centro → sur → resto).
export const neighborhoods: Record<string, Neighborhood> = {
  // ---------------------------------------------------------------- Centro
  "lavanderia-centro-mar-del-plata": {
    name: "Centro", inName: "el Centro",
    title: "Lavandería en el centro de Mar del Plata | Aquabon",
    description: "Lavandería en el centro: valet, camisas, acolchados y tintorería en Gascón 2189, casi Entre Ríos. Dejala de camino o pedí el retiro por WhatsApp.",
    h1: "Lavandería en el centro de Mar del Plata",
    lead: "Entre la peatonal San Martín, la Catedral y la Rambla, el lavado se resuelve de camino: dejás la bolsa en Gascón 2189, casi Entre Ríos, antes del trabajo, o la pasamos a buscar por tu edificio y te la devolvemos doblada.",
    cards: [
      { href: "/servicios/valet-de-ropa", copy: "La ropa de la semana de departamentos sin lavarropas ni lugar para tender: la juntás, la dejás y la retirás lista." },
      { href: "/servicios/lavado-y-planchado-de-camisas", copy: "Para quienes trabajan en oficinas, bancos y comercios del centro: camisas lavadas y planchadas en el mismo pedido." },
      { href: "/servicios/tintoreria", copy: "Sacos, trajes y vestidos para una función en el Teatro Colón o una entrevista: los revisamos antes de cualquier proceso." },
      { href: "/servicios/lavado-de-acolchados", copy: "El acolchado no entra en el lavarropas de un monoambiente: lo lavamos y secamos según su relleno." },
    ],
    pickup: "Retiramos en edificios y oficinas de la zona de la peatonal San Martín, Plaza San Martín, Plaza Colón, Diagonal Pueyrredon y alrededores del shopping Los Gallegos. Si preferís venir, el local está en Gascón casi Entre Ríos, a tres cuadras de Colón.",
    why: "El Centro es oficinas, comercios y edificios de departamentos, con mucho alquiler y poco espacio para tender. Gran parte de la gente que nos escribe desde acá trabaja en la zona: deja la ropa a la mañana y la retira otro día al salir.",
    faqs: [
      { question: "Trabajo en el centro, ¿puedo dejar la ropa a la mañana y retirarla otro día?", answer: "Sí. Nos dejás la bolsa en Gascón 2189 en el horario del local y te avisamos por WhatsApp cuando está lista." },
      { question: "¿Lavan y planchan camisas de trabajo por cantidad?", answer: "Sí. Contanos cuántas camisas son y cada cuánto las necesitás, y te confirmamos plazo e importe antes de empezar." },
      { question: "¿Retiran en edificios con portería?", answer: "Sí. Coordinamos día y franja por WhatsApp; si no vas a estar, podés dejar la bolsa en portería con tu nombre." },
      { question: "Vivo en un monoambiente sin lavarropas, ¿qué me conviene?", answer: "El valet: lavado, secado y doblado de la ropa de todos los días. El acolchado se pide aparte porque lleva otro proceso." },
    ],
    photos: [
      { src: "/services/retiro-v3.webp", alt: "Entrega de una bolsa de ropa en la puerta de una casa", pendingAlt: "Bolsa Aquabon lista para entregar en el hall de un edificio del centro" },
      { src: "/blog/preparar-camisa-antes-lavar.webp", alt: "Preparación de una camisa celeste antes del lavado con cuello y puños abiertos", pendingAlt: "Camisas planchadas en percha, con la etiqueta del pedido" },
      local("Fachada del local de Gascón 2189 con la puerta abierta"),
    ],
    nearby: ["lavanderia-plaza-mitre-mar-del-plata", "lavanderia-la-perla-mar-del-plata", "lavanderia-guemes-mar-del-plata"],
    guides: ["diferencia-entre-lavanderia-y-tintoreria", "como-secar-un-acolchado", "simbolos-de-lavado-de-la-ropa"],
  },

  // ----------------------------------------------------------- Plaza Mitre
  "lavanderia-plaza-mitre-mar-del-plata": {
    name: "Plaza Mitre", inName: "Plaza Mitre",
    title: "Lavandería en Plaza Mitre con retiro a domicilio | Aquabon",
    description: "Lavandería cerca de Plaza Mitre: valet, camisas, tintorería y acolchados. Retiramos en la zona o la traés a Gascón 2189. Escribinos por WhatsApp.",
    h1: "Lavandería en Plaza Mitre",
    lead: "Plaza Mitre es departamentos, oficinas y el movimiento del Hospital Español alrededor de la plaza, a pocas cuadras de nuestro local de Gascón casi Entre Ríos. Retiramos en tu edificio o la dejás de pasada.",
    cards: [
      { href: "/servicios/valet-de-ropa", copy: "Ropa de la semana de departamentos sin patio: la lavamos, secamos y doblamos lista para guardar." },
      { href: "/servicios/lavado-y-planchado-de-camisas", copy: "Camisas y ropa de oficina de quienes trabajan en el macrocentro, lavadas y planchadas en un mismo pedido." },
      { href: "/servicios/tintoreria", copy: "Sacos, trajes y tapados: revisamos tejido, forro y manchas antes de elegir el proceso." },
      { href: "/servicios/lavado-de-acolchados", copy: "Acolchados, cubrecamas y frazadas, con secado completo para que no vuelvan húmedos." },
    ],
    pickup: "Llegamos a toda la zona de la plaza: Santa Fe, Catamarca, Independencia, Alvarado, Bolívar y las calles alrededor del Hospital Español. Muchos vecinos directamente la traen al local de Gascón casi Entre Ríos.",
    why: "Alrededor de la plaza (las 72 manzanas que van de Santa Fe a Independencia y de Alvarado a Bolívar) conviven edificios de departamentos, consultorios y oficinas. Acá el valet y las camisas son lo que más se mueve: ropa de todos los días y ropa de trabajo.",
    faqs: [
      { question: "¿Puedo dejar la ropa de camino al trabajo?", answer: "Sí, sin turno. Nos la dejás en Gascón 2189 y te avisamos por WhatsApp cuando está lista." },
      { question: "¿Reciben uniformes y ambos de consultorio?", answer: "Sí, textiles de uso general como ambos, delantales y uniformes lavables. Contanos cantidad y frecuencia." },
      { question: "¿Retiran en departamentos de la zona de la plaza?", answer: "Sí. Mandanos la dirección por WhatsApp y te confirmamos costo del retiro y franja horaria antes de pasar." },
    ],
    photos: [
      { src: "/laundry-hero-v2.webp", alt: "Ropa limpia doblada en tonos blancos y azules", pendingAlt: "Entrega de una bolsa Aquabon frente a un edificio de la zona de Plaza Mitre" },
      { src: "/blog/preparar-camisa-antes-lavar.webp", alt: "Preparación de una camisa celeste antes del lavado con cuello y puños abiertos", pendingAlt: "Ambos y uniformes doblados y separados por cliente" },
      local("Detalle de un saco revisado antes de tintorería"),
    ],
    nearby: ["lavanderia-centro-mar-del-plata", "lavanderia-chauvin-mar-del-plata", "lavanderia-guemes-mar-del-plata"],
    guides: ["como-lavar-camisas-sin-arruinarlas", "que-prendas-conviene-llevar-a-la-tintoreria", "como-sacar-manchas-dificiles-de-la-ropa"],
  },

  // ---------------------------------------------------------------- Güemes
  "lavanderia-guemes-mar-del-plata": {
    name: "Güemes", inName: "Güemes",
    title: "Lavandería en Güemes con retiro a domicilio | Aquabon",
    description: "Lavandería en Güemes: valet, acolchados, zapatillas y ropa de trabajo de locales, con retiro y entrega. Local en Gascón 2189. Escribinos.",
    h1: "Lavandería en Güemes",
    lead: "Güemes es el paseo de compras de la ciudad y, alrededor, casas bajas y edificios de pocos pisos. Si vivís o tenés un local en la zona, pasamos a buscar la ropa; y si preferís traerla, estamos en Gascón 2189, casi Entre Ríos.",
    cards: [
      { href: "/servicios/valet-de-ropa", copy: "Ropa de la semana de departamentos sin lavarropas grande, lavada, seca y doblada." },
      { href: "/servicios/lavado-de-zapatillas", copy: "Zapatillas blancas, urbanas y de tela: las limpiamos según el material de cada par." },
      { href: "/empresas/lavado-de-uniformes", copy: "Delantales, uniformes, repasadores y manteles de bares, cafés y locales del paseo, con frecuencia acordada." },
      { href: "/servicios/lavado-de-acolchados", copy: "Acolchados y frazadas en cada cambio de estación, secados por dentro." },
    ],
    pickup: "Retiramos sobre la calle Güemes y alrededores: Alvear, Rodríguez Peña, Olavarría, Gascón, la zona del Paseo Aldrey y las cuadras que bajan hacia la Torre Tanque. Para locales, armamos un día fijo de retiro.",
    why: "Hace cuarenta años la calle Güemes era una arteria más del barrio; hoy es el paseo comercial más conocido de la ciudad, con marcas, gastronomía y locales de diseño. Por eso, además de la ropa de los vecinos, nos llega mucha ropa de trabajo: delantales de cafés, uniformes de locales y textiles de bares.",
    faqs: [
      { question: "Tengo un local en Güemes, ¿retiran la ropa de trabajo todas las semanas?", answer: "Sí. Contanos rubro, cantidad aproximada y frecuencia, y armamos un día fijo de retiro y entrega." },
      { question: "¿Lavan zapatillas blancas?", answer: "Sí. Revisamos el material antes de limpiarlas: no se trata igual un cuero que una lona o un tejido de running." },
      { question: "Vivo en un departamento chico de Güemes, ¿me sirve el valet?", answer: "Es lo que más nos piden en la zona: juntás la ropa de la semana y te la devolvemos lista para guardar." },
      { question: "¿Puedo mandar ropa y acolchados en el mismo retiro?", answer: "Sí. Son procesos distintos, pero los coordinamos en un solo pedido." },
    ],
    photos: [
      { src: "/blog/zapatillas-blancas-limpieza.webp", alt: "Zapatillas blancas de lona con suciedad en las punteras, cordones y plantilla separados para la limpieza", pendingAlt: "Delantales y repasadores doblados en pila, listos para un local" },
      { src: "/blog/preparar-camisa-antes-lavar.webp", alt: "Preparación de una camisa celeste antes del lavado con cuello y puños abiertos", pendingAlt: "Par de zapatillas blancas antes y después (fotos propias, mismo par)" },
      local("Bolsa Aquabon en una vereda de la calle Güemes"),
    ],
    nearby: ["lavanderia-stella-maris-mar-del-plata", "lavanderia-los-troncos-mar-del-plata", "lavanderia-chauvin-mar-del-plata"],
    guides: ["diferencia-entre-lavanderia-y-tintoreria", "simbolos-de-lavado-de-un-acolchado", "como-secar-un-acolchado"],
  },

  // -------------------------------------------------------------- La Perla
  "lavanderia-la-perla-mar-del-plata": {
    name: "La Perla", inName: "La Perla",
    title: "Lavandería en La Perla con retiro a domicilio | Aquabon",
    description: "Lavandería en La Perla: valet, acolchados y ropa blanca de alquileres temporarios, con retiro y entrega. Aquabon, Gascón 2189. Consultá.",
    h1: "Lavandería en La Perla",
    lead: "La Perla es el barrio fundacional de la ciudad: balnearios, Plaza España y edificios frente al mar, con mucho alquiler temporario y poco lugar para tender. Retiramos y entregamos en la zona, y coordinamos el recambio de ropa blanca entre huéspedes.",
    cards: [
      { href: "/empresas/lavanderia-airbnb", copy: "Sábanas, fundas y toallas de departamentos que se alquilan, en kits listos para el próximo huésped." },
      { href: "/servicios/valet-de-ropa", copy: "Ropa de la semana de quienes viven frente al mar, sin humedad ni olor a encierro." },
      { href: "/servicios/lavado-de-acolchados", copy: "Acolchados y cubrecamas al cerrar la temporada, para guardarlos limpios y secos." },
      { href: "/servicios/lavado-de-camperas-y-tapados", copy: "Camperas y tapados castigados por el viento y el salitre de la costa." },
    ],
    // El ticket lista zapatillas antes que tintorería en este barrio.
    moreOrder: [
      "/servicios/lavado-de-zapatillas", "/servicios/tintoreria", "/servicios/lavado-y-planchado-de-camisas",
      "/servicios/limpieza-de-vestidos-de-fiesta", "/servicios/planchado", "/servicios/tenido-de-prendas",
      "/servicios/arreglos-y-costura", "/empresas/lavado-de-uniformes", "/empresas/lavado-ropa-deportiva",
      "/servicios/retiro-y-entrega-de-ropa",
    ],
    pickup: "Llegamos a toda La Perla: la costanera, Plaza España, la zona del Museo Scaglia y del monumento a Alfonsina Storni, el Espacio Unzué y las cuadras hacia la calle 20 de Septiembre, donde empieza Nueva Pompeya.",
    why: "Desde fines del siglo XIX funcionan balnearios en La Perla, y hoy es una de las zonas con más departamentos de alquiler de la ciudad. El aire de la costa trae humedad y salitre: la ropa tarda en secarse adentro y los acolchados se apelmazan si no se secan por completo.",
    faqs: [
      { question: "Tengo un departamento en alquiler temporario en La Perla, ¿trabajan con kits?", answer: "Sí. Armamos kits de sábanas, fundas y toallas y coordinamos retiro y entrega según tus check-in y check-out." },
      { question: "La ropa me queda con olor a humedad, ¿se puede recuperar?", answer: "Muchas veces sí. Revisamos la prenda y te decimos antes qué se puede lograr; lavarla mal en casa puede fijar el olor." },
      { question: "¿Pasan a buscar por edificios frente al mar?", answer: "Sí. Coordinamos día y franja por WhatsApp, y si no estás podés dejar la bolsa en portería." },
      { question: "¿Lavan acolchados de plumas?", answer: "Sí, con un proceso según el relleno y secado completo para que la pluma no se apelmace." },
    ],
    photos: [
      { src: "/blog/recambio-ropa-blanca-alquiler.webp", alt: "Recambio de ropa blanca: sábanas, fundas y toallas organizadas sobre una cama", pendingAlt: "Kit de sábanas y toallas doblado y etiquetado para un departamento" },
      { src: "/blog/secar-ropa-adentro-ventilacion.webp", alt: "Ropa secándose dentro de casa en un tendedero junto a una ventana, un ventilador y un deshumidificador", pendingAlt: "Bolsa Aquabon con Plaza España o la costa de fondo" },
      local("Acolchado esponjoso después del secado"),
    ],
    nearby: ["lavanderia-centro-mar-del-plata", "lavanderia-parque-luro-mar-del-plata", "lavanderia-plaza-mitre-mar-del-plata"],
    guides: ["como-preparar-la-ropa-blanca-de-un-alquiler-temporario", "checklist-recambio-ropa-blanca-airbnb", "como-secar-un-acolchado"],
  },

  // --------------------------------------------------------------- Chauvín
  "lavanderia-chauvin-mar-del-plata": {
    name: "Chauvín", inName: "Chauvín",
    title: "Lavandería en Chauvín con retiro a domicilio | Aquabon",
    description: "Lavandería en Chauvín: valet, acolchados, tapados y tintorería, con retiro y entrega. Estamos en Gascón 2189, muy cerca. Escribinos por WhatsApp.",
    h1: "Lavandería en Chauvín",
    lead: "Chauvín es barrio de chalets de piedra, calles arboladas y familias, alrededor de la Plaza Martín de Güemes. Pasamos a buscar la ropa de la semana y los acolchados, y si pasás por el centro la dejás en Gascón 2189, casi Entre Ríos.",
    cards: [
      { href: "/servicios/valet-de-ropa", copy: "La ropa de toda la familia, lavada, seca y doblada sin ocupar el lavarropas todo el fin de semana." },
      { href: "/servicios/lavado-de-acolchados", copy: "Acolchados, cubrecamas y frazadas de varias camas, en un mismo retiro." },
      { href: "/servicios/lavado-de-camperas-y-tapados", copy: "Tapados y camperas al final del invierno, para guardarlos limpios hasta el año que viene." },
      { href: "/servicios/tintoreria", copy: "Sacos, trajes y vestidos que necesitan revisión antes de cualquier proceso." },
    ],
    pickup: "Retiramos en toda la zona entre Colón, Independencia y Juan B. Justo, alrededor de la Plaza Martín de Güemes y del Centro de Creación Chauvín (San Luis 2849).",
    why: "El barrio lleva el nombre de Francisco Chauvín, un florista que a principios del siglo XX tuvo acá sus viveros y jardines; después se loteó y se llenó de chalets de piedra Mar del Plata y teja. Son casas grandes, con varias camas y mucha ropa de guardar: lo que más nos llega de acá son acolchados y abrigos.",
    faqs: [
      { question: "Tengo varios acolchados, ¿qué datos necesitan?", answer: "Cuántos son, el tamaño y, si podés, una foto de la etiqueta. Con eso te confirmamos plazo e importe." },
      { question: "¿Conviene lavar el acolchado antes de guardarlo?", answer: "Sí: guardarlo con humedad o restos de uso es lo que más lo daña. Te lo devolvemos seco por dentro." },
      { question: "¿Puedo dejar la ropa de paso y retirarla otro día?", answer: "Sí, sin turno. Te avisamos por WhatsApp cuando está lista." },
      { question: "¿Retiran en casas de Chauvín?", answer: "Sí. Mandanos la dirección y te confirmamos costo del retiro y franja horaria." },
    ],
    photos: [
      { src: "/blog/revisar-cuando-lavar-acolchado.webp", alt: "Revisión de una mancha y el relleno de un acolchado", pendingAlt: "Pila de acolchados doblados listos para entregar" },
      { src: "/blog/revisar-tapado-etiqueta-forro.webp", alt: "Revisión del forro y etiqueta de un tapado azul con cepillo y percha a mano", pendingAlt: "Tapado en percha con funda, después de tintorería" },
      local("Bolsa Aquabon en la puerta de un chalet de piedra"),
    ],
    nearby: ["lavanderia-plaza-mitre-mar-del-plata", "lavanderia-guemes-mar-del-plata", "lavanderia-los-troncos-mar-del-plata"],
    guides: ["como-guardar-la-ropa-de-invierno", "cada-cuanto-lavar-un-acolchado", "como-secar-un-acolchado"],
  },

  // ---------------------------------------------------------- Playa Grande
  "lavanderia-playa-grande-mar-del-plata": {
    name: "Playa Grande", inName: "Playa Grande",
    title: "Lavandería en Playa Grande con retiro a domicilio | Aquabon",
    description: "Lavandería en Playa Grande: ropa blanca de alquileres, acolchados, valet y tintorería, con retiro y entrega. Aquabon, Gascón 2189. Escribinos.",
    h1: "Lavandería en Playa Grande",
    lead: "Playa Grande es costa, el Golf Club, el Parque San Martín y la calle Alem: torres con vista al mar y departamentos que cambian de huésped cada fin de semana. Retiramos y entregamos en la zona, con la ropa blanca lista para el próximo recambio.",
    cards: [
      { href: "/empresas/lavanderia-airbnb", copy: "Sábanas, fundas y toallas entre huéspedes, en kits y con fecha de entrega acordada." },
      { href: "/servicios/lavado-de-acolchados", copy: "Acolchados y cubrecamas de departamentos que se alquilan, secos por dentro antes de volver a la cama." },
      { href: "/servicios/tintoreria", copy: "Ropa de salir para las noches de la calle Alem: vestidos, sacos y prendas delicadas." },
      { href: "/servicios/valet-de-ropa", copy: "Ropa de la semana de quienes viven en la zona todo el año." },
    ],
    pickup: "Llegamos a Playa Grande y alrededores: el bulevar marítimo, la calle Alem, la zona del Golf Club y del Parque San Martín, y las cuadras que suben hacia Los Troncos.",
    why: "Entre Cabo Corrientes y el puerto, Playa Grande junta balnearios, torres frente al mar y la movida de bares y restaurantes de la calle Alem. En temporada la ropa blanca rota sin parar; el resto del año llegan arena, protector solar y salitre pegados en toallas y ropa.",
    faqs: [
      { question: "Alquilo un departamento en Playa Grande, ¿llegan a tiempo para el recambio?", answer: "Coordinamos retiro y entrega según tus fechas de check-in y check-out. Avisanos con anticipación en temporada alta." },
      { question: "¿Las toallas con protector solar y arena se recuperan?", answer: "En general sí. Las revisamos antes; el protector mal lavado deja manchas amarillas difíciles de sacar después." },
      { question: "¿Lavan vestidos de fiesta y ropa delicada?", answer: "Sí. Revisamos tejido, forro, adornos y manchas antes de elegir el proceso, y si hay riesgo te lo decimos antes." },
      { question: "¿Trabajan con inmobiliarias o gestores de varios departamentos?", answer: "Sí. Contanos cuántas unidades manejás y armamos la frecuencia de retiro." },
    ],
    photos: [
      { src: "/blog/recambio-ropa-blanca-alquiler.webp", alt: "Recambio de ropa blanca: sábanas, fundas y toallas organizadas sobre una cama", pendingAlt: "Kits de ropa blanca apilados y etiquetados por departamento" },
      { src: "/blog/ropa-de-playa-sal-arena.webp", alt: "Ropa de playa con arena sobre una toalla, para las guías de cuidado de ropa en Mar del Plata", pendingAlt: "Toalla de playa limpia junto a una bolsa Aquabon" },
      local("Entrega en un edificio con vista al mar"),
    ],
    nearby: ["lavanderia-los-troncos-mar-del-plata", "lavanderia-stella-maris-mar-del-plata", "lavanderia-punta-mogotes-mar-del-plata"],
    guides: ["como-preparar-la-ropa-blanca-de-un-alquiler-temporario", "checklist-recambio-ropa-blanca-airbnb", "como-sacar-manchas-dificiles-de-la-ropa"],
  },

  // ---------------------------------------------------------- Stella Maris
  "lavanderia-stella-maris-mar-del-plata": {
    name: "Stella Maris", inName: "Stella Maris",
    title: "Lavandería en Stella Maris con retiro a domicilio | Aquabon",
    description: "Lavandería en Stella Maris: tintorería, tapados, acolchados de plumas y valet, con retiro y entrega. Aquabon, Gascón 2189. Escribinos.",
    h1: "Lavandería en Stella Maris",
    lead: "Stella Maris es la loma que baja hacia Playa Varese: la iglesia, el Museo Castagnino, la Torre Tanque y casonas antiguas entre torres con vista. Viento y salitre todo el año. Retiramos y entregamos en la zona, o la traés al local.",
    cards: [
      { href: "/servicios/tintoreria", copy: "Sacos, trajes y prendas de paño: revisamos tejido y forro antes de elegir el proceso." },
      { href: "/servicios/lavado-de-camperas-y-tapados", copy: "Tapados y camperas que sufren el viento y el salitre de la loma." },
      { href: "/servicios/lavado-de-acolchados", copy: "Acolchados de plumas al final del invierno, con secado completo para que no se apelmacen." },
      { href: "/servicios/valet-de-ropa", copy: "Ropa de la semana de departamentos donde el viento no deja tender afuera." },
    ],
    pickup: "Retiramos en toda la loma: Colón, Almirante Brown, Viamonte, Alvear y Rawson, la zona de la iglesia Stella Maris y del Castagnino, y las cuadras que bajan hacia el Torreón del Monje y Playa Varese.",
    why: "La loma de Stella Maris fue el barrio de las villas de veraneo de principios del siglo XX, como la Villa Ortiz Basualdo, hoy Museo Castagnino. Desde lo alto se ve el mar, pero eso también significa viento, humedad y salitre: los abrigos se castigan y mucha gente directamente no cuelga la ropa afuera.",
    faqs: [
      { question: "Vivo en una torre y no tengo dónde tender, ¿el valet me sirve?", answer: "Sí: te devolvemos la ropa lavada, seca y doblada, sin depender del viento ni del balcón." },
      { question: "La humedad deja la ropa con olor, ¿se puede tratar?", answer: "En muchos casos sí. Revisamos cada prenda y te decimos antes qué se puede lograr." },
      { question: "¿Reciben acolchados de pluma de ganso?", answer: "Sí, con un proceso según el relleno y secado completo para que la pluma recupere volumen." },
      { question: "¿Retiran tapados para tintorería?", answer: "Sí. Mandanos una foto de la prenda y de su etiqueta, y coordinamos el retiro." },
    ],
    photos: [
      { src: "/blog/revisar-tapado-etiqueta-forro.webp", alt: "Revisión del forro y etiqueta de un tapado azul con cepillo y percha a mano", pendingAlt: "Tapado de paño en percha con funda, listo para entregar" },
      { src: "/blog/revisar-etiqueta-acolchado-plumas.webp", alt: "Revisión de un acolchado de plumas antes del lavado", pendingAlt: "Acolchado de plumas esponjoso después del secado" },
      local("Bolsa Aquabon con la Torre Tanque o la loma de fondo"),
    ],
    nearby: ["lavanderia-guemes-mar-del-plata", "lavanderia-los-troncos-mar-del-plata", "lavanderia-playa-grande-mar-del-plata"],
    guides: ["como-lavar-un-acolchado-de-plumas", "como-limpiar-un-tapado-sin-danarlo", "como-sacar-olor-a-humedad-de-un-acolchado"],
  },

  // ----------------------------------------------------------- Los Troncos
  "lavanderia-los-troncos-mar-del-plata": {
    name: "Los Troncos", inName: "Los Troncos",
    title: "Lavandería en Los Troncos con retiro a domicilio | Aquabon",
    description: "Lavandería en Los Troncos: tintorería, tapados, acolchados de plumas y ropa blanca de casas grandes, con retiro y entrega. Aquabon, Gascón 2189.",
    h1: "Lavandería en Los Troncos",
    lead: "Los Troncos es el barrio de los chalets, las veredas de laja y las calles arboladas, en la parte más alta de la ciudad. Casas grandes, varias camas y mucha prenda para guardar: retiramos y entregamos en la zona.",
    cards: [
      { href: "/servicios/tintoreria", copy: "Sacos, trajes y prendas delicadas, revisadas una por una antes del proceso." },
      { href: "/servicios/lavado-de-acolchados", copy: "Acolchados de plumas, cubrecamas y frazadas de casas con varias habitaciones, en un solo retiro." },
      { href: "/servicios/lavado-de-camperas-y-tapados", copy: "Tapados de paño guardados desde el invierno pasado, que vuelven del placard con olor a encierro." },
      { href: "/servicios/valet-de-ropa", copy: "La ropa de la semana de toda la casa, lavada, seca y doblada." },
    ],
    pickup: "Retiramos en todo Los Troncos, entre Alvear, Rodríguez Peña, Juan José Paso y la costa: la zona de Primera Junta, la Plaza del Agua (Güemes y Roca) y las cuadras que bajan hacia Playa Grande.",
    why: "El barrio toma su nombre de la Casa de los Troncos, un chalet de 1928 hecho con troncos de quebracho y lapacho en Primera Junta y Carlos Pellegrini. Hoy sigue siendo zona de casas amplias con jardín: mucha ropa de cama, abrigos de calidad y prendas que se guardan de una temporada a otra.",
    faqs: [
      { question: "Tengo varias piezas de cama, ¿las lavan todas juntas?", answer: "Las separamos según el relleno y el tejido; no todo admite el mismo proceso. Se coordinan en un solo retiro." },
      { question: "¿Qué hacen con un tapado guardado desde el invierno pasado?", answer: "Lo revisamos antes: manchas, forro y olor a encierro. Te decimos qué se puede lograr antes de empezar." },
      { question: "¿Tiñen prendas para recuperar el color?", answer: "Sí, si el tejido lo permite. Mandanos una foto y la etiqueta y te decimos si conviene." },
      { question: "¿Retiran en casas de Los Troncos?", answer: "Sí. Mandanos la dirección por WhatsApp y te confirmamos costo y franja horaria." },
    ],
    photos: [
      { src: "/blog/revisar-prendas-tintoreria.webp", alt: "Revisión de etiqueta y forro de un saco antes de enviarlo a tintorería", pendingAlt: "Juego de acolchado y cubrecamas doblados, con etiqueta del pedido" },
      { src: "/blog/guardar-ropa-invierno.webp", alt: "Ropa de invierno guardada en un placard: sweaters doblados y un tapado en una percha ancha", pendingAlt: "Tapado revisado sobre la mesa, mostrando el forro" },
      local("Bolsa Aquabon en una vereda de laja arbolada"),
    ],
    nearby: ["lavanderia-playa-grande-mar-del-plata", "lavanderia-stella-maris-mar-del-plata", "lavanderia-guemes-mar-del-plata"],
    guides: ["como-guardar-la-ropa-de-invierno", "como-limpiar-un-saco", "como-sacar-olor-a-humedad-de-un-acolchado"],
  },

  // --------------------------------------------------------- Punta Mogotes
  "lavanderia-punta-mogotes-mar-del-plata": {
    name: "Punta Mogotes", inName: "Punta Mogotes",
    title: "Lavandería en Punta Mogotes con retiro a domicilio | Aquabon",
    description: "Lavandería en Punta Mogotes: ropa blanca de complejos y alquileres, acolchados y valet, con retiro y entrega. Aquabon, Gascón 2189. Consultá.",
    h1: "Lavandería en Punta Mogotes",
    lead: "Punta Mogotes es el complejo de balnearios del sur, entre el puerto y el Faro, con complejos y departamentos de temporada y barrios residenciales detrás. Retiramos y entregamos en la zona: la ropa blanca vuelve lista para el próximo huésped.",
    cards: [
      { href: "/empresas/lavanderia-airbnb", copy: "Sábanas, fundas y toallas de complejos y departamentos de temporada, con frecuencia acordada." },
      { href: "/servicios/lavado-de-acolchados", copy: "Acolchados y cubrecamas al cerrar la temporada, limpios y secos para guardar." },
      { href: "/servicios/valet-de-ropa", copy: "Ropa de la semana de quienes viven en la zona todo el año." },
      { href: "/servicios/lavado-de-zapatillas", copy: "Zapatillas con arena y salitre después del verano, limpias según su material." },
    ],
    pickup: "Llegamos a Punta Mogotes: la zona de los balnearios y la playa pública, la avenida costera hacia el Faro y los barrios de atrás, como Jardín y Colinas de Peralta Ramos. Es la zona más alejada del local, así que te confirmamos costo y franja antes de pasar.",
    why: "El complejo de Punta Mogotes, inaugurado a principios de los 80, es uno de los frentes de balnearios más extensos de la ciudad. En verano la ropa blanca de complejos y departamentos rota sin parar; fuera de temporada queda lavar y guardar todo limpio hasta el año siguiente.",
    faqs: [
      { question: "¿Llegan a Punta Mogotes para retirar?", answer: "Sí. Como es la zona más lejana del local, te confirmamos costo del retiro y franja horaria antes de pasar." },
      { question: "¿Lavan la ropa blanca de un complejo de varias unidades?", answer: "Sí. Contanos cuántas unidades son y cada cuánto rotás, y armamos la frecuencia de retiro." },
      { question: "¿Qué hago con las toallas con arena y protector solar?", answer: "Sacudí la arena y mandalas así. El protector mal lavado deja manchas que después cuestan mucho más." },
      { question: "¿Conviene lavar los acolchados al terminar la temporada?", answer: "Sí: guardarlos con humedad y salitre es lo que más los daña. Te los devolvemos secos por dentro." },
    ],
    photos: [
      { src: "/blog/recambio-ropa-blanca-alquiler.webp", alt: "Recambio de ropa blanca: sábanas, fundas y toallas organizadas sobre una cama", pendingAlt: "Kits de ropa blanca etiquetados para un complejo" },
      { src: "/blog/guardar-acolchado-bolsa-transpirable.webp", alt: "Acolchado doblado en una bolsa transpirable abierta para guardarlo en verano", pendingAlt: "Acolchados doblados listos para guardar fuera de temporada" },
      local("Entrega con el Faro o la costa sur de fondo"),
    ],
    nearby: ["lavanderia-playa-grande-mar-del-plata", "lavanderia-los-troncos-mar-del-plata", "lavanderia-stella-maris-mar-del-plata"],
    guides: ["checklist-recambio-ropa-blanca-airbnb", "como-preparar-la-ropa-blanca-de-un-alquiler-temporario", "como-guardar-la-ropa-de-invierno"],
  },

  // ---------------------------------------------------------- Constitución
  "lavanderia-constitucion-mar-del-plata": {
    name: "Constitución", inName: "Constitución",
    title: "Lavandería en Constitución con retiro a domicilio | Aquabon",
    description: "Lavandería y tintorería en Constitución, zona norte: valet, acolchados y prendas especiales, con retiro y entrega. Aquabon, Gascón 2189.",
    h1: "Lavandería en Constitución",
    lead: "Constitución es la avenida comercial de la zona norte y, a los costados, calles tranquilas de casas con jardín a pocas cuadras del mar. No hace falta que cruces la ciudad con la bolsa: retiramos y entregamos en la zona.",
    cards: [
      { href: "/servicios/valet-de-ropa", copy: "La ropa de la semana de la familia, lavada, seca y doblada sin moverte de casa." },
      { href: "/servicios/lavado-de-acolchados", copy: "Acolchados y frazadas en cada cambio de estación, con retiro a domicilio." },
      { href: "/servicios/lavado-de-zapatillas", copy: "Zapatillas blancas, de tela y de running, limpias según su material." },
      { href: "/servicios/tintoreria", copy: "Sacos, vestidos y tapados: los revisamos y, si necesitan limpieza en seco, la coordinamos nosotros." },
    ],
    pickup: "Retiramos en la zona de la avenida Constitución y sus calles laterales, alrededor de la Plaza Urquiza y hacia la costa. Coordinamos un día de la semana para la zona norte.",
    why: "Sobre la avenida se arma el polo comercial de la zona norte, con el Paseo de Compras Alto Constitución, y alrededor hay barrio residencial de casas con jardín, a unas siete cuadras del mar. Muchas familias de acá no tienen tiempo de ir al centro: por eso el retiro a domicilio es lo que más nos piden.",
    faqs: [
      { question: "¿Retiran en la zona de Constitución?", answer: "Sí. Mandanos la dirección por WhatsApp y te confirmamos costo del retiro y franja horaria antes de pasar." },
      { question: "¿Lavan zapatillas de running?", answer: "Sí. Revisamos el material de cada par: los tejidos técnicos no se tratan igual que el cuero o la lona." },
      { question: "Tengo poca ropa por semana, ¿me conviene el retiro?", answer: "Si juntás la ropa de una o dos semanas con algún acolchado, el retiro te rinde más. Te ayudamos a armar el pedido." },
      { question: "¿Puedo mandar ropa, acolchados y zapatillas juntos?", answer: "Sí, se coordinan en un mismo retiro aunque cada cosa lleve su proceso." },
      { question: "¿Reciben prendas de tintorería en la zona?", answer: "Sí. Un saco, un vestido o un tapado se suman al mismo retiro que el resto de la ropa. Los revisamos y, si necesitan limpieza en seco, coordinamos el tratamiento y te avisamos cuando vuelve." },
    ],
    photos: [
      { src: "/blog/revisar-zapatillas-antes-lavar.webp", alt: "Revisión de materiales y uniones de dos zapatillas antes de limpiarlas", pendingAlt: "Par de zapatillas de running limpias junto a su caja o bolsa" },
      { src: "/services/retiro-v3.webp", alt: "Entrega de una bolsa de ropa en la puerta de una casa", pendingAlt: "Bolsa Aquabon en la puerta de una casa con jardín" },
      local("Acolchados doblados en el interior del local"),
    ],
    nearby: ["lavanderia-parque-luro-mar-del-plata", "lavanderia-la-perla-mar-del-plata", "lavanderia-centro-mar-del-plata"],
    guides: ["se-pueden-lavar-zapatillas-en-el-lavarropas", "como-secar-ropa-dentro-de-casa", "que-prendas-conviene-llevar-a-la-tintoreria"],
  },

  // ------------------------------------------------------------ Parque Luro
  "lavanderia-parque-luro-mar-del-plata": {
    name: "Parque Luro", inName: "Parque Luro",
    title: "Lavandería en Parque Luro con retiro a domicilio | Aquabon",
    description: "Lavandería en Parque Luro, zona norte: valet de ropa, acolchados y zapatillas, con retiro y entrega. Aquabon, Gascón 2189. Escribinos.",
    h1: "Lavandería en Parque Luro",
    lead: "Parque Luro es zona norte arbolada, de chalets y familias, entre la costa y la avenida Constitución, con el Museo MAR a pocas cuadras. Retiramos la ropa de toda la semana y los acolchados, y te los devolvemos listos.",
    cards: [
      { href: "/servicios/valet-de-ropa", copy: "Ropa de familia por volumen, en un solo retiro y lista para guardar." },
      { href: "/servicios/lavado-de-acolchados", copy: "Acolchados, cubrecamas y frazadas de todas las camas de la casa." },
      { href: "/servicios/lavado-de-zapatillas", copy: "Las zapatillas del colegio y del club, limpias según su material." },
      { href: "/empresas/lavado-ropa-deportiva", copy: "Ropa deportiva y camisetas de equipos y clubes del barrio, con retiro coordinado." },
    ],
    pickup: "Retiramos en todo Parque Luro: la zona del Museo MAR y la costa sobre Félix U. Camet, alrededor del Club Once Unidos y de la Plaza de los Bomberos, y hasta Marcos Sastre y Río Negro.",
    why: "El barrio va de la calle Río Negro a la avenida Constitución y de la costa a Marcos Sastre, con chalets, mucha arboleda y clubes como Once Unidos. Son casas de familia que juntan mucha ropa en la semana y equipos que lavan camisetas después de cada partido.",
    faqs: [
      { question: "Estoy lejos del local, ¿igual retiran?", answer: "Sí. Parque Luro está dentro de nuestras zonas de retiro: te confirmamos costo y franja antes de pasar." },
      { question: "Junto mucha ropa en la semana, ¿cómo me conviene mandarla?", answer: "En un solo retiro, separando la ropa de todos los días de las piezas de cama. Contanos más o menos cuántas prendas son." },
      { question: "¿Lavan camisetas de un equipo?", answer: "Sí. Contanos cuántas son y cada cuánto juegan, y armamos un retiro fijo." },
    ],
    photos: [
      { src: "/blog/evitar-encogimiento-ropa.webp", alt: "Revisión de la etiqueta de una remera y secado plano de un sweater para evitar que la ropa se encoja", pendingAlt: "Juego de camisetas de equipo dobladas y contadas" },
      { src: "/services/retiro-v3.webp", alt: "Entrega de una bolsa de ropa en la puerta de una casa", pendingAlt: "Bolsa Aquabon en una vereda arbolada de zona norte" },
      local("Ropa de familia doblada por tipo, lista para entregar"),
    ],
    nearby: ["lavanderia-constitucion-mar-del-plata", "lavanderia-la-perla-mar-del-plata", "lavanderia-centro-mar-del-plata"],
    guides: ["cuanto-detergente-usar", "cada-cuanto-lavar-un-acolchado", "como-secar-ropa-dentro-de-casa"],
  },
};

export type NeighborhoodSlug = keyof typeof neighborhoods;

// Mensajes de WhatsApp: cortos, cerrados y sin "__" (ticket del 19/12/2026).
export const pickupMessage = (n: Neighborhood) => `Hola Aquabon, estoy en ${n.inName}. Quiero coordinar un retiro de ropa. Mi dirección es: `;
export const askMessage = (n: Neighborhood, href: string) => `Hola Aquabon, estoy en ${n.inName}. Quiero consultar por ${catalog[href].ask}.`;

// Los cuatro servicios destacados, con su tarjeta, su imagen y su CTA propio.
export function featuredServices(n: Neighborhood): NeighborhoodService[] {
  return n.cards.map(c => {
    const entry = catalog[c.href];
    const img = imageByHref[c.href];
    return {
      href: c.href, name: entry.name, short: entry.short, copy: c.copy,
      ctaLabel: `Consultar por ${entry.name.toLowerCase()}`,
      ctaMessage: askMessage(n, c.href),
      image: img.image, alt: img.alt,
    };
  });
}

// Los otros diez servicios, enlazados con descripción corta (interlinkeado completo).
export function moreServices(n: Neighborhood): { href: string; name: string; short: string }[] {
  const featured = new Set(n.cards.map(c => c.href));
  const order = n.moreOrder ?? catalogOrder;
  return order.filter(href => !featured.has(href)).map(href => ({ href, name: catalog[href].name, short: catalog[href].short }));
}
