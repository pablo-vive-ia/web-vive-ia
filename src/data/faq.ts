// Preguntas frecuentes de cada página. Única fuente: de acá salen la sección visible
// (Faq.astro) y el JSON-LD para buscadores, así nunca dicen cosas distintas.
// Sin cifras ni promesas que no se puedan respaldar.
export type FaqItem = { q: string; a: string };

const PLAZO: FaqItem = {
  q: '¿Cuánto tarda implementar un agente de IA?',
  a: 'Entre 7 y 15 días hábiles, según la complejidad de tu negocio y las integraciones que necesites.',
};

export const faqHome: FaqItem[] = [
  {
    q: '¿Con qué tipo de negocios trabajan?',
    a: 'Principalmente con tiendas de e-commerce, mentores y marcas personales, e inmobiliarias, en toda Latinoamérica. Las reuniones son virtuales.',
  },
  {
    q: '¿Necesito conocimientos técnicos?',
    a: 'No. Nos ocupamos de toda la parte técnica: diagnóstico, diseño, implementación y seguimiento. Vos participás en las reuniones de diagnóstico y aprobación.',
  },
  {
    q: '¿Con qué herramientas se integran?',
    a: 'WhatsApp Business, Instagram, Facebook Messenger, Tienda Nube, WooCommerce, Shopify, MercadoPago, Google Sheets, Notion y otras, según lo que ya uses.',
  },
  PLAZO,
];

export const faqContacto: FaqItem[] = [
  {
    q: '¿Qué incluye el diagnóstico gratuito?',
    a: 'Una reunión virtual de 30 minutos donde analizamos tu negocio, vemos dónde se traba y qué conviene automatizar, y te proponemos un plan de acción. Sin compromiso.',
  },
  {
    q: '¿Cuánto tardan en responder?',
    a: 'Te respondemos en menos de 24 horas. Si es urgente, escribinos por WhatsApp.',
  },
  {
    q: '¿Trabajan con empresas de toda Latinoamérica?',
    a: 'Sí. Trabajamos con empresas de Argentina, Chile, Colombia, México, Uruguay, Perú y el resto de la región. Todas las reuniones son virtuales.',
  },
];

export const faqEcommerce: FaqItem[] = [
  {
    q: '¿Cómo ayuda el agente a recuperar carritos abandonados?',
    a: 'Detecta cuando alguien deja el carrito sin comprar y le escribe por WhatsApp o Instagram con un recordatorio y ayuda para terminar la compra.',
  },
  {
    q: '¿Con qué plataformas se integra?',
    a: 'Con Tienda Nube, WooCommerce, Shopify y MercadoShops, entre otras. También con MercadoPago y WhatsApp Business.',
  },
  {
    q: '¿Puede responder sobre stock y estado de pedidos?',
    a: 'Sí. Se conecta con tu tienda para responder consultas de stock, estado de pedidos y tiempos de entrega.',
  },
  {
    q: '¿Qué pasa si el agente no sabe responder?',
    a: 'Deriva la conversación a una persona de tu equipo, con todo el contexto de lo que ya se habló.',
  },
  PLAZO,
];

export const faqMentores: FaqItem[] = [
  {
    q: '¿Cómo ayuda el agente a captar interesados?',
    a: 'Responde los mensajes de Instagram y WhatsApp, identifica qué necesita cada persona y agenda reuniones con vos.',
  },
  {
    q: '¿Mantiene mi voz y mi tono?',
    a: 'Sí. Lo entrenamos con tu lenguaje, tus valores y tu forma de comunicar, y lo ajustamos con vos.',
  },
  {
    q: '¿Con qué plataformas de cursos se integra?',
    a: 'Con Hotmart, Teachable, Kajabi y Systeme.io, entre otras.',
  },
  {
    q: '¿Funciona en Instagram y WhatsApp al mismo tiempo?',
    a: 'Sí. El mismo agente atiende en WhatsApp Business, Instagram y otros canales.',
  },
  PLAZO,
];

/** JSON-LD FAQPage con las mismas preguntas que se ven en la página. */
export function faqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
