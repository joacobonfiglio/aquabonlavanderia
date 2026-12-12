import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../SiteHeader";
import SiteFooter from "../SiteFooter";
import { GuideCards, PageHero, Process, Ribbon } from "../Blocks";
import Faq, { type FaqItem } from "../Faq";
import JsonLd from "../JsonLd";
import WhatsAppLink from "../WhatsAppLink";
import ChatPreview from "../ChatPreview";
import { WhatsAppIcon } from "../ui";
import { guide } from "../guides";
import { seoDescriptions } from "../seo-descriptions";
import { SITE_URL, SOUTH_ZONE_PATH, business, hoursSentence, southZones, southZonesSentence } from "../site";

// Landing de zona sur (plan SEO del 12/12/2026). Agrupa los barrios del sur y apunta a
// "lavandería zona sur mar del plata", "lavadero zona sur" y "tintorería zona sur".
// NO va por "lavandería mar del plata": esa búsqueda la trabaja /lavanderia-mar-del-plata.
// Texto propio: no se copia nada de /lavanderia-mar-del-plata ni de las páginas de barrio.
// TODO(joaco): confirmar si se suma algún barrio más del sur. Hasta entonces, la página lista
// los cuatro de `pickupZones` con area "sur" y dice que para otras zonas se consulta.

const path = SOUTH_ZONE_PATH;
const title = "Lavandería en zona sur de Mar del Plata | Aquabon";
const h1 = "Lavandería con retiro en la zona sur de Mar del Plata";
const description = seoDescriptions[path];
const lead = `Si vivís en la zona sur, no hace falta que vengas hasta el local: retiramos la ropa en tu casa, la lavamos en Aquabon y te la devolvemos lista. Valet de todos los días, acolchados, zapatillas y prendas de tintorería, con ${business.experience.toLowerCase()}.`;
const message = "Hola Aquabon, estoy en la zona sur de Mar del Plata. Mi barrio es __ y mi dirección es __. Quiero pedir retiro para lavar __.";

const crumbs = [
  { label: "Inicio", href: "/" },
  { label: "Lavandería en Mar del Plata", href: "/lavanderia-mar-del-plata" },
  { label: "Zona sur", href: path },
];

const needs = [
  { title: "Ropa de casa y valet", copy: "La bolsa de la semana, lavada, secada y doblada.", href: "/servicios/valet-de-ropa", label: "Valet de ropa" },
  { title: "Acolchados", copy: "Antes de guardarlos para el verano o cuando cambia la temporada.", href: "/servicios/lavado-de-acolchados", label: "Lavado de acolchados" },
  { title: "Ropa blanca de alquileres temporarios", copy: "Sábanas y toallas para departamentos cerca de la playa.", href: "/empresas/lavanderia-airbnb", label: "Lavandería para Airbnb" },
  { title: "Zapatillas", copy: "Con arena, sal y barro de la playa.", href: "/servicios/lavado-de-zapatillas", label: "Lavado de zapatillas" },
  { title: "Tintorería", copy: "Sacos, vestidos y tapados que no conviene meter al lavarropas.", href: "/servicios/tintoreria", label: "Tintorería" },
];

const faqs: FaqItem[] = [
  { question: "¿Retiran en toda la zona sur?", answer: `En los barrios de arriba: ${southZonesSentence}. Si estás en otro, escribinos y vemos si llegamos.` },
  { question: "¿Cuánto cuesta el retiro?", answer: "Depende de la zona y del pedido. Te lo confirmamos por WhatsApp antes de retirar." },
  { question: "¿Trabajan con alquileres temporarios y hoteles?", answer: "Sí, con volumen y frecuencia acordados.", link: { href: "/empresas", label: "Ver los servicios para empresas" } },
];

export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { title, description, type: "website", locale: "es_AR", url: path, images: [{ url: "/blog/ropa-de-playa-sal-arena.webp", alt: "Ropa de playa con arena: remera blanca y malla azul sobre una toalla" }] },
};

const schema = {
  "@context": "https://schema.org", "@type": "Service", "@id": SITE_URL + path + "#service",
  name: h1, serviceType: "Lavandería", description, url: SITE_URL + path,
  provider: { "@id": SITE_URL + "/#business" },
  areaServed: [
    ...southZones.map(z => ({ "@type": "Place", name: `${z.name}, Mar del Plata` })),
    { "@type": "City", name: "Mar del Plata" },
  ],
  availableChannel: { "@type": "ServiceChannel", serviceLocation: { "@id": SITE_URL + "/#business" }, servicePhone: business.phoneE164 },
};

export default function Page() {
  return <>
    <SiteHeader overlay />
    <main id="contenido" className="page">
      <PageHero crumbs={crumbs} kicker="Retiro y entrega · Zona sur" title={h1} lead={lead}
        image={{ src: "/blog/ropa-de-playa-sal-arena.webp", alt: "Ropa de playa con arena y sal, de las que más se lavan en la zona sur de Mar del Plata" }}
        chip={{ symbol: "wash", text: "Sin moverte de casa" }}
        actions={<>
          <WhatsAppLink className="btn btn--azul btn--xl" message={message} ubicacion="hero" servicio="retiro_y_entrega" data-primary-cta=""><WhatsAppIcon />Pedir retiro</WhatsAppLink>
          <a className="btn btn--outline-light btn--xl" href="#barrios-sur">Ver los barrios</a>
        </>} />
      <Ribbon words={southZones.map(z => z.name)} />

      <section className="p-sec" id="barrios-sur" aria-labelledby="sur-barrios">
        <div className="wrap">
          <div className="h-head h-head--split" data-reveal>
            <h2 id="sur-barrios">Barrios de la zona sur donde retiramos</h2>
            <p>Entrá en tu barrio para ver cómo coordinamos ahí. Si estás en otra zona, consultanos igual y te decimos si llegamos.</p>
          </div>
          <ul className="feature-grid feature-grid--zonas">
            {southZones.map(z => <li key={z.slug} data-reveal>
              <h3>{z.name}</h3>
              <p>Retiro y entrega coordinados por WhatsApp, con el costo confirmado antes de pasar.</p>
              <Link className="link" href={"/" + z.slug}>Lavandería en {z.name}</Link>
            </li>)}
          </ul>
          <p className="note">¿Tu barrio no está en la lista? <WhatsAppLink className="link" message="Hola Aquabon, estoy en __ (zona sur de Mar del Plata) y necesito lavar __. ¿Llegan a mi dirección?" ubicacion="otras_zonas" servicio="retiro_y_entrega">Mandanos tu dirección</WhatsAppLink> y vemos si llegamos.</p>
        </div>
      </section>

      <section className="p-sec p-sec--espuma" aria-labelledby="sur-que-lavamos">
        <div className="wrap">
          <div className="h-head h-head--split" data-reveal>
            <h2 id="sur-que-lavamos">Lo que más se lava en la zona sur</h2>
            <p>Departamentos cerca de la playa, casas con familia y unidades que se alquilan por temporada: eso define los pedidos que salen del sur.</p>
          </div>
          <ul className="feature-grid">
            {needs.map(n => <li key={n.href} data-reveal>
              <h3>{n.title}</h3>
              <p>{n.copy}</p>
              <Link className="link" href={n.href}>{n.label}</Link>
            </li>)}
          </ul>
        </div>
      </section>

      <section className="p-sec" aria-labelledby="sur-playa">
        <div className="wrap">
          <div className="h-head" data-reveal><h2 id="sur-playa">Después de la playa</h2></div>
          <div className="prose" data-reveal>
            <p>La arena y la sal gastan la tela y los elásticos más rápido de lo que parece, y el olor a humedad se instala si la ropa queda mojada en la bolsa. Si volvés de la playa con una pila de toallas y mallas, mirá qué conviene hacer antes de lavarlas.</p>
          </div>
          <div style={{ marginTop: 28 }}><GuideCards compact guides={[guide("como-lavar-la-ropa-despues-de-la-playa"), guide("como-lavar-zapatillas-blancas"), guide("como-guardar-acolchados-en-verano")]} /></div>
        </div>
      </section>

      <Process title="Cómo funciona el retiro" steps={[
        { title: "Nos escribís por WhatsApp", copy: `Al ${business.phoneDisplay}. Contanos tu barrio, tu dirección y qué tenés para lavar.`, image: "/services/retiro-v3.webp", alt: "Entrega de una bolsa de ropa en la puerta de una casa" },
        { title: "Confirmamos tu barrio y coordinamos el día", copy: "Te decimos si llegamos a tu dirección y te confirmamos el costo y la franja horaria antes de pasar.", image: "/blog/leer-simbolos-etiqueta-ropa.webp", alt: "Revisión de la etiqueta de una prenda antes de lavarla" },
        { title: "Te avisamos cuando está lista y te la llevamos", copy: "Recibís el aviso por WhatsApp y coordinamos la entrega en tu casa.", image: "/laundry-hero-v2.webp", alt: "Pila de ropa lavada y doblada en tonos blancos y azules" },
      ]} cta={<>
        <WhatsAppLink className="btn btn--light btn--xl" message={message} ubicacion="proceso" servicio="retiro_y_entrega"><WhatsAppIcon />Pedir retiro</WhatsAppLink>
        <Link className="link link--light" href="/servicios/retiro-y-entrega-de-ropa">Más detalles del retiro y entrega</Link>
      </>} />

      <section className="p-sec" aria-labelledby="sur-faq">
        <div className="wrap h-pick__grid">
          <div>
            <div className="h-head" data-reveal><h2 id="sur-faq">Preguntas frecuentes</h2></div>
            <Faq items={faqs} />
            <p className="note">¿Preferís traerla? Estamos en {business.address}, {hoursSentence.toLowerCase()}, sin turno. <Link className="link" href="/lavanderia-mar-del-plata">Ver el local y todos los barrios</Link>.</p>
          </div>
          <div className="h-pick__ticket" data-reveal>
            <p className="pick-step"><b>✓</b>Tu pedido, listo para enviar</p>
            <ChatPreview data={{ service: "retiro en la zona sur", message, next: "te confirmamos el barrio, el costo y el día del retiro" }} />
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
    <JsonLd data={schema} />
  </>;
}
