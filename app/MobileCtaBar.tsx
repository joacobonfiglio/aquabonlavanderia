import WhatsAppLink from "./WhatsAppLink";
import TrackedLink from "./TrackedLink";
import { WhatsAppIcon, PinIcon } from "./ui";
import { mapsDirections } from "./site";

// Barra fija inferior de las páginas de barrio (ticket del 19/12/2026). Reemplaza al botón
// flotante "¿Te ayudamos?": dice qué hace cada acción y no tapa el contenido, porque el footer
// reserva el alto de la barra. Solo se ve en el celular; en escritorio los CTA ya están a la vista.
// El botón flotante se oculta en estas rutas desde app/WhatsAppContact.tsx.
export default function MobileCtaBar({ area, message }: { area: string; message: string }) {
  return <div className="cta-bar" role="group" aria-label={`Acciones rápidas en ${area}`}>
    <WhatsAppLink className="cta-bar__wa" message={message} ubicacion="barra_fija" aria-label={`Pedir retiro en ${area} por WhatsApp`}>
      <WhatsAppIcon />Pedir retiro
    </WhatsAppLink>
    <TrackedLink className="cta-bar__map" gaEvent="click_como_llegar" ubicacion="barra_fija" href={mapsDirections} target="_blank" rel="noreferrer">
      <PinIcon />Cómo llegar
    </TrackedLink>
  </div>;
}
