import Link from "next/link";
import WhatsAppLink from "./WhatsAppLink";
import TrackedLink from "./TrackedLink";
import { WhatsAppIcon } from "./ui";
import { servicioFromPath } from "./ga";
import { business, hoursSentence, mapsDirections, pickupZones, pickupZonesSentence } from "./site";
import { updatedLabel, updatedOn } from "./updated";

// Respuesta citable + datos fijos de cada página de servicio (estrategia SEO local y AEO del
// 20/12/2026). Va justo después del hero: es el primer bloque de contenido que lee una persona y el
// que un asistente de IA puede citar sin tener que recorrer la página entera.
//
// Qué entra acá: solo datos que ya están en `app/site.ts` (dirección, esquina, referencia, horario,
// barrios con retiro, WhatsApp) y la fecha de `app/updated.ts`.
// TODO(joaco): dos datos que la gente y los asistentes preguntan y que todavía no podemos publicar
// porque no están confirmados:
//   - Plazo habitual por servicio ("listo en X días hábiles"). Mientras tanto decimos que lo
//     confirmamos antes de aceptar el trabajo, que es lo que realmente pasa.
//   - Medios de pago aceptados. No figuran en ningún registro del repo: hasta que Joaco los
//     confirme, la fila no se muestra (no se inventa "efectivo y transferencia").

export type ServiceFactsData = {
  path: string;
  heading: string;
  // Primera oración, propia de cada servicio: qué hacemos y para qué prendas.
  answer: string;
  // Mensaje de WhatsApp del servicio, el mismo del hero.
  message: string;
};

export default function ServiceFacts({ data }: { data: ServiceFactsData }) {
  const updated = updatedLabel(data.path);
  const updatedIso = updatedOn(data.path);
  const servicio = servicioFromPath(data.path);
  return <section className="p-sec svc-facts" id="datos" aria-labelledby="datos-titulo">
    <div className="wrap">
      <div className="h-head" data-reveal><h2 id="datos-titulo">{data.heading}</h2></div>
      <p className="svc-facts__answer" data-reveal>
        {data.answer} Estamos en {business.street}, {business.corner}, {business.landmark}, de {hoursSentence.charAt(0).toLowerCase() + hoursSentence.slice(1)}, sin turno. Retiramos y entregamos en {pickupZones.length === 11 ? "once" : pickupZones.length} barrios de {business.city}: mandanos una foto de la prenda y de la etiqueta por WhatsApp y te pasamos importe y plazo antes de que dejes la ropa.
      </p>
      <dl className="svc-facts__list" data-reveal>
        <div>
          <dt>Dónde</dt>
          <dd>{business.street}, {business.corner}, {business.city}. {business.landmark.charAt(0).toUpperCase() + business.landmark.slice(1)}. <TrackedLink className="link" gaEvent="click_como_llegar" ubicacion="datos_servicio" servicio={servicio} href={mapsDirections} target="_blank" rel="noreferrer">Cómo llegar</TrackedLink></dd>
        </div>
        <div>
          <dt>Horario</dt>
          <dd>{hoursSentence}. Sin turno: se entra directo desde la calle.</dd>
        </div>
        <div>
          <dt>Retiro y entrega</dt>
          <dd>{pickupZonesSentence}. Costo y disponibilidad se confirman antes de pasar. <Link className="link" href="/servicios/retiro-y-entrega-de-ropa">Ver cómo funciona el retiro</Link></dd>
        </div>
        <div>
          <dt>Importe y plazo</dt>
          <dd>Te los pasamos por WhatsApp antes de que dejes la ropa, después de revisar la prenda. Mandá una foto de la prenda y de la etiqueta y te orientamos.</dd>
        </div>
        <div>
          <dt>WhatsApp</dt>
          <dd><WhatsAppLink message={data.message} ubicacion="datos_servicio" servicio={servicio}>{business.phoneDisplay}</WhatsAppLink></dd>
        </div>
        {updated && updatedIso ? <div>
          <dt>Actualizado</dt>
          <dd><time dateTime={updatedIso}>{updated}</time></dd>
        </div> : null}
      </dl>
      <p className="svc-facts__cta" data-reveal>
        <WhatsAppLink className="btn btn--azul" message={data.message} ubicacion="datos_servicio" servicio={servicio}><WhatsAppIcon />Consultar por WhatsApp</WhatsAppLink>
      </p>
    </div>
  </section>;
}
