import{n as e,t}from"./webglStart.H5we4M1J.js";var n=document.getElementById(`shader-bg`);n&&e(async()=>{let e=n.getContext(`webgl2`);if(e){function r(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}let i=e.createProgram();if(e.attachShader(i,r(e,e.VERTEX_SHADER,`#version 300 es
precision highp float;
in vec4 position;
void main(){ gl_Position = position; }`)),e.attachShader(i,r(e,e.FRAGMENT_SHADER,`#version 300 es
precision highp float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
#define FC gl_FragCoord.xy
#define T time
#define R resolution
#define MN min(R.x,R.y)

float rnd(vec2 p) {
  p = fract(p * vec2(12.9898, 78.233));
  p += dot(p, p + 34.56);
  return fract(p.x * p.y);
}

float noise(in vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f*f*(3.-2.*f);
  float a=rnd(i), b=rnd(i+vec2(1,0)), c=rnd(i+vec2(0,1)), d=rnd(i+1.);
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}

float fbm(vec2 p) {
  float t=.0, a=1.;
  mat2 m = mat2(1.,-.5,.2,1.2);
  for(int i=0; i<5; i++) { t+=a*noise(p); p*=2.*m; a*=.5; }
  return t;
}

float clouds(vec2 p) {
  float d=1., t=.0;
  for(float i=.0; i<3.; i++) {
    float a = d*fbm(i*10.+p.x*.2+.2*(1.+i)*p.y+d+i*i+p);
    t = mix(t,d,a); d=a; p*=2./(i+1.);
  }
  return t;
}
void main(void) {
  vec2 uv=(FC-.5*R)/MN, st=uv*vec2(2,1);
  vec3 col=vec3(0);
  float bg=clouds(vec2(st.x+T*.3,-st.y));
  uv*=1.-.3*(sin(T*.2)*.5+.5);
  for(float i=1.; i<12.; i++) {
    uv+=.1*cos(i*vec2(.1+.01*i,.8)+i*i+T*.4+.1*uv.x);
    vec2 p=uv;
    float d=length(p);
    col+=.00125/d*(cos(sin(i)*vec3(2,1,3))+1.);
    float b=noise(i+p+bg*1.731);
    col+=.002*b/length(max(p,vec2(b*p.x*.02,p.y)));
    col=mix(col,vec3(bg*.05,bg*.03,bg*.15),d);
  }
  col *= 0.6;
  O=vec4(col,1);
}`)),e.linkProgram(i),!await t(e,i))return;e.useProgram(i);let a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,1,-1,-1,1,1,1,-1]),e.STATIC_DRAW);let o=e.getAttribLocation(i,`position`);e.enableVertexAttribArray(o),e.vertexAttribPointer(o,2,e.FLOAT,!1,0,0);let s=e.getUniformLocation(i,`resolution`),c=e.getUniformLocation(i,`time`),l=e;function u(){n.width=n.offsetWidth,n.height=n.offsetHeight,l.viewport(0,0,n.width,n.height)}u(),window.addEventListener(`resize`,u);function d(e){l.uniform2f(s,n.width,n.height),l.uniform1f(c,e*.001),l.drawArrays(l.TRIANGLE_STRIP,0,4)}let f=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,p=!0,m=null;function h(e){p?(m=requestAnimationFrame(h),d(e)):m=null}f?d(performance.now()):(new IntersectionObserver(e=>{p=e[0]?.isIntersecting??!0,p&&m===null&&(m=requestAnimationFrame(h))},{threshold:0}).observe(n),m=requestAnimationFrame(h)),n.classList.remove(`opacity-0`)}});