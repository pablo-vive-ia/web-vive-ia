// Aparición de los bloques [data-aos] al llegar a la pantalla. Usa los estilos del paquete
// "aos", pero no su JS: AOS mide la posición de toda la página al cargar, y en el celular
// eso anulaba el content-visibility de global.css y demoraba el primer pintado.

// El corrimiento inicial de cada animación (100px de aos.css) se compensa en el margen,
// así todas se disparan con el bloque 60px adentro de la pantalla, como hacía AOS.
const MARGIN_BY_ANIMATION: Record<string, string> = {
  'fade-up': '40px',
  'fade-down': '-160px',
};
const DEFAULT_MARGIN = '-60px';

// En un carrusel (data-reveal-group) las tarjetas de los costados están fuera de la pantalla:
// aparecen todas juntas cuando llega el carrusel, no recién al deslizarlo.
const GROUP = '[data-reveal-group]';

export function initReveal(): void {
  // Los mismos atributos que ponía AOS.init: aos.css toma de acá la duración y la curva
  document.body.dataset.aosDuration = '700';
  document.body.dataset.aosEasing = 'ease-out-cubic';
  document.body.dataset.aosDelay = '0';

  const observers = new Map<string, IntersectionObserver>();
  document.querySelectorAll<HTMLElement>(`[data-aos], ${GROUP}`).forEach((element) => {
    if (element.dataset.aos) element.classList.add('aos-init');
    if (!element.matches(GROUP) && element.closest(GROUP)) return; // lo muestra su grupo

    const margin = MARGIN_BY_ANIMATION[element.dataset.aos ?? ''] ?? DEFAULT_MARGIN;
    let observer = observers.get(margin);
    if (!observer) {
      observer = new IntersectionObserver((entries, self) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const items = entry.target.matches(GROUP) ? entry.target.querySelectorAll('[data-aos]') : [entry.target];
          items.forEach((item) => item.classList.add('aos-animate'));
          self.unobserve(entry.target);
        }
        // Margen enorme hacia arriba: lo que se pasó de largo con un salto también cuenta como visto
      }, { rootMargin: `100000px 100px ${margin} 100px` });
      observers.set(margin, observer);
    }
    observer.observe(element);
  });
}
