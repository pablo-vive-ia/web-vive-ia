// Arranque de los fondos WebGL sin frenar la página: primero se pinta el contenido,
// después se prepara la animación.

/** Corre `start` cuando la página ya cargó y el navegador está libre. */
export function whenPageReady(start: () => void): void {
  const run = () => {
    if ('requestIdleCallback' in window) requestIdleCallback(() => start(), { timeout: 2000 });
    else setTimeout(start, 200); // Safari
  };
  if (document.readyState === 'complete') run();
  else window.addEventListener('load', run, { once: true });
}

/**
 * Espera a que la placa de video termine de compilar sin bloquear el hilo principal
 * (consultar LINK_STATUS antes de tiempo lo congela). Devuelve si el programa quedó bien.
 */
export async function programReady(gl: WebGL2RenderingContext, program: WebGLProgram): Promise<boolean> {
  const ext = gl.getExtension('KHR_parallel_shader_compile');
  if (ext) {
    while (!gl.isContextLost() && !gl.getProgramParameter(program, ext.COMPLETION_STATUS_KHR)) {
      await new Promise(requestAnimationFrame);
    }
  }
  return Boolean(gl.getProgramParameter(program, gl.LINK_STATUS));
}
