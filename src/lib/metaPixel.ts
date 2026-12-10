// Meta Pixel de VIVE-IA. Solo mide en el dominio real (ni en desarrollo ni en previews).
// Si se cambia algo acá que pida otro origen, actualizar la CSP en public/.htaccess y nginx.conf.
export const META_PIXEL_ID = '1038603285958737';

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: unknown;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window { fbq?: Fbq; _fbq?: Fbq }
}

export function initMetaPixel(): void {
  if (location.hostname !== 'vive-ia.com' || window.fbq) return;

  // Cola estándar de Meta: guarda los eventos hasta que carga fbevents.js
  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = window._fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  // Sin eventos automáticos: Meta no lee botones ni formularios, solo recibe lo que se manda acá
  fbq('set', 'autoConfig', false, META_PIXEL_ID);
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');

  // Clic en cualquier link de WhatsApp
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.('a');
    if (link && /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(link.href)) fbq('track', 'Contact');
  });
}

/** Formulario de contacto enviado con éxito. No manda ningún dato de la persona. */
export function trackLead(): void {
  window.fbq?.('track', 'Lead');
}
