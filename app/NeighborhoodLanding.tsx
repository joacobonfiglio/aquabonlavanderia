import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { GuideCards, PageHero, Process, Ribbon } from "./Blocks";
import Img from "./Img";
import Faq from "./Faq";
import JsonLd from "./JsonLd";
import WhatsAppLink from "./WhatsAppLink";
import TrackedLink from "./TrackedLink";
import MobileCtaBar from "./MobileCtaBar";
import { WhatsAppIcon } from "./ui";
import { SOUTH_ZONE_PATH, business, hoursSentence, isSouthZone, mapsDirections, SITE_URL } from "./site";
import { guide } from "./guides";
import { localData } from "./LocalLanding";
import { featuredServices, moreServices, neighborhoods, pickupMessage, type NeighborhoodSlug } from "./neighborhoods";

// Plantilla única de los once barrios (ticket del 19/12/2026). El orden de las secciones es el del
// ticket: hero con el CTA de retiro arriba de todo, los cuatro servicios de la zona con un CTA por
// tarjeta, los otros diez enlazados, retiro con calles reales, por qué nos piden eso, cómo
// funciona, preguntas del barrio, el local, barrios vecinos y guías.
export default function NeighborhoodLanding({ slug }: { slug: NeighborhoodSlug }) {
  const n = neighborhoods[slug];
  const data = localData(slug);
  const pickup = pickupMessage(n);
  const featured = featuredServices(n);
  const more = moreServices(n);
  const neighbours = n.nearby.map(s => ({ slug: s, name: neighborhoods[s]?.name })).filter(x => x.name);
  // Plan SEO del 12/12/2026: los barrios del sur enlazan además a la landing que los agrupa.
  // La de zona norte todavía no existe: hasta que Joaco la apruebe, no se enlaza (ticket 4d).
  const isSouth = isSouthZone(slug);
  const [heroPhoto, whyPhoto, localPhoto] = n.photos;
  const faqs = [
    ...n.faqs,
    { question: "¿El valet incluye planchado?", answer: "No. Incluye lavado, secado y doblado; el planchado se pide aparte." },
    { question: "¿Qué horario tienen?", answer: `${hoursSentence}, sin turno.` },
  ];
  // Service del barrio: areaServed con el barrio y catálogo con los cuatro servicios de la zona.
  // El DryCleaningOrLaundry global (app/layout.tsx) lleva el catálogo de los 14 servicios.
  const schema = {
    "@context": "https://schema.org", "@type": "Service", "@id": SITE_URL + data.path + "#service",
    name: data.h1, description: n.description, url: SITE_URL + data.path,
    serviceType: "Lavandería",
    provider: { "@id": SITE_URL + "/#business" },
    areaServed: [
      { "@type": "Place", name: `${n.name}, Mar del Plata` },
      { "@type": "City", name: "Mar del Plata" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog", name: `Lo que más se lava en ${n.name}`,
      itemListElement: featured.map(s => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: SITE_URL + s.href, areaServed: { "@type": "Place", name: `${n.name}, Mar del Plata` } },
      })),
    },
    availableChannel: { "@type": "ServiceChannel", serviceLocation: { "@id": SITE_URL + "/#business" }, servicePhone: business.phoneE164 },
  };
  return <>
    <SiteHeader overlay />
    <main id="contenido" className="page">
      <PageHero compact facts={false} crumbs={data.crumbs} kicker={`Aquabon · ${business.street}, ${business.corner}`} title={data.h1}
        lead={n.lead}
        image={{ src: heroPhoto.src, alt: heroPhoto.alt }}
        chip={{ symbol: "wash", text: "Te ahorrás el lavado" }}
        actions={<>
          <WhatsAppLink className="btn btn--azul btn--xl" message={pickup} ubicacion="hero" data-primary-cta=""><WhatsAppIcon />Pedir retiro en {n.name}</WhatsAppLink>
          <a className="btn btn--outline-light btn--xl" href="#servicios">Ver servicios</a>
        </>} />
      <Ribbon words={["Ropa de la semana", "Acolchados", n.noDryCleaning ? "Zapatillas" : "Tintorería", n.name]} />

      <section className="p-sec" id="servicios" aria-labelledby="zona-servicios">
        <div className="wrap">
          <div className="h-head h-head--split" data-reveal>
            <h2 id="zona-servicios">Qué lavamos en {n.name}</h2>
            <p>Lo que más nos piden desde la zona. Elegí el servicio y escribinos: te confirmamos importe y plazo antes de empezar.</p>
          </div>
          <ul className="svc-grid">
            {featured.map(s => <li key={s.href} data-reveal>
              <Link className="svc-grid__img" href={s.href}><Img src={s.image} alt={s.alt} width={700} height={467} sizes="(max-width: 760px) 100vw, 360px" /></Link>
              <h3><Link href={s.href}>{s.name}</Link></h3>
              <p>{s.copy}</p>
              <WhatsAppLink className="btn btn--azul" message={s.ctaMessage} ubicacion="tarjeta_servicio"><WhatsAppIcon />{s.ctaLabel}</WhatsAppLink>
            </li>)}
          </ul>

          <div className="more-svc" data-reveal>
            <h3 id="zona-mas-servicios">Más servicios en {n.name}</h3>
            <ul aria-labelledby="zona-mas-servicios">
              {more.map(s => <li key={s.href}><Link href={s.href}>{s.name}</Link><span>{s.short}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="p-sec p-sec--espuma" id="retiro" aria-labelledby="zona-retiro-titulo">
        <div className="wrap">
          <div className="h-head h-head--split" data-reveal><h2 id="zona-retiro-titulo">Retiro y entrega en {n.name}</h2><p>{n.pickup}</p></div>
          <ul className="feature-grid">
            <li><h3>Coordinamos por WhatsApp</h3><p>Nos mandás la dirección y qué tenés para lavar. Te confirmamos el costo del retiro y la franja horaria antes de salir.</p></li>
            <li><h3>O la dejás en el local</h3><p>{business.street}, {business.corner}, {business.landmark}. Sin turno, en el horario del local.</p></li>
          </ul>
          <p className="note"><Link className="link" href="/servicios/retiro-y-entrega-de-ropa">Cómo funciona el retiro a domicilio</Link></p>
        </div>
      </section>

      <div className="cta-band">
        <div className="wrap cta-band__inner">
          <p>Ya sabés que llegamos a {n.name}. Mandanos tu dirección y coordinamos el retiro.</p>
          <WhatsAppLink className="btn btn--light btn--xl" message={pickup} ubicacion="franja_retiro"><WhatsAppIcon />Coordinar retiro en {n.name}</WhatsAppLink>
        </div>
      </div>

      <section className="p-sec" aria-labelledby="zona-por-que">
        <div className="wrap split-media">
          <div className="split-media__img" data-reveal><Img src={whyPhoto.src} alt={whyPhoto.alt} width={1000} height={1250} sizes="(max-width: 960px) 100vw, 460px" /></div>
          <div>
            <div className="h-head" data-reveal><h2 id="zona-por-que">Por qué en {n.name} nos piden esto</h2><p>{n.why}</p></div>
          </div>
        </div>
      </section>

      <Process title="Cómo funciona" steps={[
        { title: "Contanos qué necesitás", copy: "Escribinos por WhatsApp con lo que tenés para lavar. Si hay una mancha o una prenda delicada, mandanos una foto de la prenda y de la etiqueta.", image: "/blog/leer-simbolos-etiqueta-ropa.webp", alt: "Manos revisando los símbolos de lavado en la etiqueta de una prenda azul" },
        { title: "Retiramos o la traés", copy: `La pasamos a buscar por ${n.name} o la dejás en ${business.street}, ${business.corner}. Revisamos las prendas y te confirmamos importe y plazo antes de empezar.`, image: "/blog/elegir-lavanderia-o-tintoreria.webp", alt: "Clasificación para lavandería o tintorería: ropa cotidiana en una canasta y prendas con estructura en perchas" },
        { title: "Te avisamos cuando está", copy: "Te escribimos por WhatsApp cuando el pedido está listo. Si pediste entrega, la llevamos el día que acordamos.", image: "/laundry-hero-v2.webp", alt: "Ropa limpia doblada en tonos blancos y azules" },
      ]} cta={<WhatsAppLink className="btn btn--light btn--xl" message={pickup} ubicacion="proceso"><WhatsAppIcon />Pedir retiro en {n.name}</WhatsAppLink>} />

      <section className="p-sec" aria-labelledby="zona-faq">
        <div className="wrap">
          <div className="h-head" data-reveal><h2 id="zona-faq">Preguntas frecuentes de {n.name}</h2></div>
          <Faq items={faqs} />
        </div>
      </section>

      <section className="p-sec p-sec--espuma" id="venir-al-local" aria-labelledby="zona-direccion">
        <div className="wrap split-media">
          <div className="split-media__img" data-reveal><Img src={localPhoto.src} alt={localPhoto.alt} width={1000} height={1250} sizes="(max-width: 960px) 100vw, 460px" /></div>
          <div>
            <div className="h-head" data-reveal>
              <p className="pick-step">{n.name.toUpperCase()} · MAR DEL PLATA</p>
              <h2 id="zona-direccion">Nos encontrás en {business.street}, {business.corner}</h2>
              <p>El local está {business.landmark}. {hoursSentence}, sin turno: dejás la bolsa cuando te queda cómodo y te avisamos por WhatsApp cuando está lista.</p>
            </div>
            <div className="local-actions" data-reveal>
              <TrackedLink className="btn btn--ghost" gaEvent="click_como_llegar" ubicacion="zona_direccion" href={mapsDirections} target="_blank" rel="noreferrer">Cómo llegar</TrackedLink>
              <WhatsAppLink className="btn btn--azul" message={pickup} ubicacion="zona_direccion"><WhatsAppIcon />Pedir retiro en {n.name}</WhatsAppLink>
            </div>
          </div>
        </div>
      </section>

      <section className="p-sec" aria-labelledby="zona-cerca">
        <div className="wrap">
          <div className="h-head h-head--split" data-reveal><h2 id="zona-cerca">Barrios cercanos</h2><p>También retiramos y entregamos acá al lado de {n.name}.</p></div>
          <ul className="near-list">
            {neighbours.map(b => <li key={b.slug}><Link href={"/" + b.slug}>Lavandería en {b.name}</Link></li>)}
            {isSouth ? <li><Link href={SOUTH_ZONE_PATH}>Lavandería en la zona sur</Link></li> : null}
            <li><Link href="/lavanderia-mar-del-plata">Todos los barrios de Mar del Plata</Link></li>
          </ul>
        </div>
      </section>

      <section className="p-sec p-sec--espuma" aria-labelledby="zona-guias">
        <div className="wrap"><div className="h-head h-head--split"><h2 id="zona-guias">Una ayuda antes de lavar</h2><Link className="link" href="/blog">Ver todas las guías</Link></div><GuideCards compact guides={n.guides.map(slug => guide(slug))} /></div>
      </section>
    </main>
    <SiteFooter />
    <MobileCtaBar area={n.name} message={pickup} />
    <JsonLd data={schema} />
  </>;
}
