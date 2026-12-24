import{n as e,t}from"./webglStart.H5we4M1J.js";var n=document.querySelector(`[data-hero-flow]`);n&&e(async()=>{let e=n.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`low-power`});if(e){let r=(t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},i=e.createProgram();if(e.attachShader(i,r(e.VERTEX_SHADER,`#version 300 es
in vec2 position;
void main(){ gl_Position = vec4(position, 0.0, 1.0); }`)),e.attachShader(i,r(e.FRAGMENT_SHADER,`#version 300 es
precision highp float;
out vec4 O;
uniform vec2 R;
uniform float T;
uniform float mobile;

const vec3 BG = vec3(0.039, 0.039, 0.059);
const vec3 VIOLET = vec3(0.486, 0.227, 0.929);
const vec3 CYAN = vec3(0.024, 0.714, 0.831);
const float N = 9.0;

// Altura de la línea i en la posición x (0..1)
float lineY(float x, float i) {
float k = i / (N - 1.0);
// orden: líneas paralelas y parejas
float ordered = 0.5 + (k - 0.5) * 0.42;
// caos: ondas distintas por línea que se mueven con el tiempo
float chaos = 0.5
  + 0.30 * sin(x * (5.0 + i * 0.9) + i * 1.7 + T * (0.35 + 0.05 * i))
  + 0.12 * sin(x * 13.0 - i * 2.3 - T * 0.6);
float w = smoothstep(0.12, 0.78, x);
float y = mix(chaos, ordered, w);
// en el celular las líneas van en la franja de abajo, lejos del texto
return mix(y, 0.03 + y * 0.26, mobile);
}

void main() {
vec2 uv = gl_FragCoord.xy / R;
float px = 1.0 / R.y;
vec3 col = BG;
for (float i = 0.0; i < N; i++) {
  float y = lineY(uv.x, i);
  // distancia corregida por la pendiente, para que el grosor sea parejo
  float dy = (lineY(uv.x + 0.002, i) - y) / 0.002 * (R.y / R.x);
  float d = abs(uv.y - y) / sqrt(1.0 + dy * dy);
  float core = exp(-pow(d / (1.4 * px), 2.0));
  float halo = exp(-d / (18.0 * px)) * 0.18;
  // pulso de luz que viaja hacia la derecha por cada línea
  float ph = fract(uv.x * 0.9 - T * 0.09 - i * 0.137) - 0.5;
  float pulse = exp(-ph * ph * 260.0); // campana suave: sin cortes verticales
  float order = smoothstep(0.2, 0.8, uv.x);
  vec3 c = mix(VIOLET, CYAN, clamp(uv.x * 0.9 + 0.12 * sin(i * 1.3), 0.0, 1.0));
  float a = core * (0.35 + 0.4 * order) * (0.6 + 1.6 * pulse) + halo * (0.7 + 0.6 * pulse);
  col += c * a;
}
O = vec4(col, 1.0);
}`)),e.linkProgram(i),await t(e,i)){e.useProgram(i);let t=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,1,-1,-1,1,1,1,-1]),e.STATIC_DRAW);let r=e.getAttribLocation(i,`position`);e.enableVertexAttribArray(r),e.vertexAttribPointer(r,2,e.FLOAT,!1,0,0);let a=e.getUniformLocation(i,`R`),o=e.getUniformLocation(i,`T`),s=e.getUniformLocation(i,`mobile`),c=()=>{let t=n.clientWidth,r=n.clientHeight,i=Math.min(window.devicePixelRatio||1,1.5),o=16e5;t*r*i*i>o&&(i=Math.sqrt(o/(t*r))),n.width=Math.max(1,Math.round(t*i)),n.height=Math.max(1,Math.round(r*i)),e.viewport(0,0,n.width,n.height),e.uniform2f(a,n.width,n.height),e.uniform1f(s,+(t<1024))},l=t=>{e.uniform1f(o,t*.001),e.drawArrays(e.TRIANGLE_STRIP,0,4)},u=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,d=!0,f=null,p=e=>{d?(f=requestAnimationFrame(p),l(e)):f=null};c(),u?(l(12e3),window.addEventListener(`resize`,()=>{c(),l(12e3)})):(window.addEventListener(`resize`,c),new IntersectionObserver(e=>{d=e[0]?.isIntersecting??!0,d&&f===null&&(f=requestAnimationFrame(p))}).observe(n),f=requestAnimationFrame(p)),n.classList.remove(`opacity-0`)}}});