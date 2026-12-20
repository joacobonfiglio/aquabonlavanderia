import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumbs from "../Breadcrumbs";
import SiteHeader from "../SiteHeader";
import SiteFooter from "../SiteFooter";
import WhatsAppLink from "../WhatsAppLink";
import JsonLd from "../JsonLd";
import { WhatsAppIcon } from "../ui";
import { SITE_URL, business, businessLinks, services } from "../site";
import { servicioFromPath } from "../ga";
import Img from "../Img";
import { Clothesline, GuideCards, Waves } from "../Blocks";
import { guides, pillarsOfGuide, pillarPath } from "../guides";
import { updatedOn } from "../updated";
import { serviceInfo, type ServiceKey } from "./service-info";

type ArticleLayoutProps = {
  title: string;
  description: string;
  slug: string;
  date: string;
  readingTime: string;
  cluster: string;
  image?: string;
  // Respaldo de la fecha de revisión (AAAA-MM-DD) para una guía que no esté en `app/updated.ts`.
  updated?: string;
  service?: ServiceKey;
  children: ReactNode;
};


function sentence(text: string) {
  const t = text.trim().toLowerCase();
  return t.charAt(0).toUpperCase() + t.slice(1);
}

export default function ArticleLayout({ title, description, slug, date, readingTime, cluster, image, updated, service = "acolchados", children }: ArticleLayoutProps) {
  const path = `/blog/${slug}`;
  const info = serviceInfo[service];
  const entry = guides.find(g => g.href === path);
  // Temas de la guía: el principal arma las migas de pan; todos se muestran como etiquetas y van al schema.
  const topics = entry ? pillarsOfGuide(entry) : [];
  const mainTopic = topics[0];
  const fecha = (d: string) => new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${d}T12:00:00Z`));
  const displayDate = fecha(date);
  // Fecha de la última revisión (estrategia SEO local y AEO del 20/12/2026). Fuente única:
  // `app/updated.ts`, el mismo mapa que usa el `lastModified` del sitemap, así que la fecha visible y
  // la del sitemap no pueden divergir. El prop `updated` queda como respaldo para una guía que no esté
  // en el mapa. Se muestra solo si la guía se revisó después de publicarse.
  const revisedIso = updatedOn(path) ?? updated ?? null;
  const revised = revisedIso && revisedIso !== date ? revisedIso : null;
  const schema = {
    "@context": "https://schema.org", "@type": "Article", headline: title, description,
    datePublished: date, dateModified: revisedIso ?? date, inLanguage: "es-AR",
    mainEntityOfPage: SITE_URL + path,
    ...(image ? { image: SITE_URL + image } : {}),
    // Las guías se escriben desde Mar del Plata y para quien vive acá: el schema lo dice.
    spatialCoverage: { "@type": "City", name: "Mar del Plata", containedInPlace: { "@type": "AdministrativeArea", name: "Buenos Aires, Argentina" } },
    about: [{ "@type": "Thing", name: sentence(cluster) }, ...topics.map(t => ({ "@type": "Thing", name: t.name })), { "@type": "Thing", name: "Cuidado de la ropa" }],
    ...(topics.length ? { keywords: topics.map(t => t.name).join(", "), isPartOf: topics.map(t => ({ "@type": "CollectionPage", "@id": SITE_URL + pillarPath(t.id) + "#tema", name: t.h1, url: SITE_URL + pillarPath(t.id) })) } : {}),
    author: { "@type": "Organization", name: business.name, url: SITE_URL + "/" },
    publisher: { "@id": SITE_URL + "/#business" },
  };
  // "Seguí leyendo": primero el mismo cluster, después el resto del tema principal, después cualquier otra.
  const sameTopic = (g: (typeof guides)[number]) => !!mainTopic && pillarsOfGuide(g).some(t => t.id === mainTopic.id);
  const rank = (g: (typeof guides)[number]) => g.cluster.toLowerCase() === cluster.toLowerCase() ? 0 : sameTopic(g) ? 1 : 2;
  const more = guides.filter(g => g.href !== path).map((g, i) => ({ g, i })).sort((a, b) => rank(a.g) - rank(b.g) || a.i - b.i).slice(0, 3).map(x => x.g);
  const heroImage = image ?? entry?.image ?? "/laundry-hero-v2.webp";
  const serviceImage = services.find(x => x.href === info.path)?.image ?? businessLinks.find(x => x.href === info.path)?.image ?? "/laundry-hero-v2.webp";
  return <>
    <SiteHeader overlay />
    <div className="read-progress" aria-hidden="true" />
    <main id="contenido" className="page">
      <section className="p-hero a-hero" aria-labelledby="page-titulo">
        <div className="wrap">
          <div className="p-hero__crumbs"><Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Guías", href: "/blog" }, ...(mainTopic ? [{ label: mainTopic.name, href: pillarPath(mainTopic.id) }] : []), { label: title, href: path }]} /></div>
          <div className="p-hero__grid">
            <div className="p-hero__copy">
              <p className="h-hero__kicker">{mainTopic ? <Link href={pillarPath(mainTopic.id)}>Guía de {mainTopic.label}</Link> : <>Guía de {sentence(cluster).toLowerCase()}</>}</p>
              <h1 id="page-titulo">{title}</h1>
              <p className="p-hero__lead">{description}</p>
              <div className="a-meta"><time dateTime={date}>{displayDate}</time>{revised ? <span>Actualizada el <time dateTime={revised}>{fecha(revised)}</time></span> : null}<span>{sentence(readingTime)}</span><span>Aquabon, Mar del Plata</span></div>
              {topics.length ? <ul className="a-tags" aria-label="Temas de esta guía">{topics.map(t => <li key={t.id}><Link href={pillarPath(t.id)}>{t.name}</Link></li>)}</ul> : null}
            </div>
            <div className="p-hero__media"><div className="p-hero__photo"><Img src={heroImage} alt={entry?.alt ?? title} width={1400} sizes="(max-width: 960px) 92vw, 520px" priority /></div></div>
          </div>
        </div>
        <Waves className="waves--hero" />
      </section>
      <div className="wrap">
        <div className="article-grid">
          <article className="article-body">{children}</article>
          <aside className="article-aside a-aside" aria-labelledby="aside-titulo">
            <div className="a-aside__img"><Img src={serviceImage} alt="" width={480} height={360} sizes="320px" /></div>
            <p>¿Preferís no arriesgar la prenda?</p>
            <h2 id="aside-titulo">{info.name} en Mar del Plata</h2>
            <span>{info.copy}</span>
            <WhatsAppLink className="btn btn--azul" message={info.message} ubicacion="blog_lateral" servicio={servicioFromPath(info.path)}><WhatsAppIcon />Consultar por WhatsApp</WhatsAppLink>
            <Link className="link link--light" href={info.path}>Ver el servicio</Link>
          </aside>
        </div>
      </div>
      <section className="p-sec p-sec--espuma" aria-labelledby="mas-guias">
        <div className="wrap">
          <div className="h-head h-head--split" data-reveal><h2 id="mas-guias">Seguí leyendo</h2><p>{mainTopic ? <><Link className="link" href={pillarPath(mainTopic.id)}>Más guías de {mainTopic.label}</Link> · </> : null}<Link className="link" href="/blog">Ver todas las guías</Link></p></div>
          <GuideCards guides={more} />
        </div>
        <Clothesline title="¿Lo hacemos por vos?" items={services} />
      </section>
    </main>
    <SiteFooter />
    <JsonLd data={schema} />
  </>;
}
