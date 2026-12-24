import{t as e}from"./preload-helper.DygEbaNj.js";var t=document.getElementById(`canvas-no-caos`);if(t){let n=async()=>{let n=await e(()=>import(`./three.BuR_DHQJ.js`),[]),r=new n.WebGLRenderer({canvas:t,antialias:!0,alpha:!0});r.setPixelRatio(Math.min(window.devicePixelRatio,2)),r.setClearColor(0,0);let i=t.parentElement;r.setSize(i.offsetWidth,i.offsetHeight);let a=new n.Scene,o=new n.PerspectiveCamera(60,i.offsetWidth/i.offsetHeight,.1,100);o.position.z=6;let s=[],c=[],l=new Float32Array(50),u=new Float32Array(50);for(let e=0;e<50;e++)l[e]=Math.random()*Math.PI*2,u[e]=.6+Math.random()*1.4,s.push(new n.Vector3((Math.random()-.5)*10,(Math.random()-.5)*6,(Math.random()-.5)*4)),c.push(new n.Vector3((Math.random()-.5)*.004,(Math.random()-.5)*.004,(Math.random()-.5)*.004));let d=new n.BufferAttribute(new Float32Array(50),1),f=new n.BufferGeometry,p=new Float32Array(150);s.forEach((e,t)=>{p[t*3]=e.x,p[t*3+1]=e.y,p[t*3+2]=e.z}),f.setAttribute(`position`,new n.BufferAttribute(p,3)),f.setAttribute(`flash`,d);let m=new n.ShaderMaterial({transparent:!0,uniforms:{pointSize:{value:6*window.devicePixelRatio}},vertexShader:`
          attribute float flash;
          varying float vFlash;
          uniform float pointSize;
          void main() {
            vFlash = flash;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = pointSize * (1.0 + 0.6 * flash);
            gl_Position = projectionMatrix * mv;
          }
        `,fragmentShader:`
          varying float vFlash;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float alpha = (0.55 + 0.4 * vFlash) * (1.0 - smoothstep(0.3, 0.5, d));
            gl_FragColor = vec4(0.486, 0.227, 0.929, alpha);
          }
        `}),h=new n.Points(f,m);a.add(h);let g=new n.LineBasicMaterial({color:8141549,transparent:!0,opacity:.22}),_=new n.BufferGeometry,v=new Float32Array(15e3);_.setAttribute(`position`,new n.BufferAttribute(v,3));let y=new n.LineSegments(_,g);a.add(y);function b(){let e=_.attributes.position.array,t=0;for(let n=0;n<50;n++)for(let r=n+1;r<50;r++)s[n].distanceTo(s[r])<2&&(e[t++]=s[n].x,e[t++]=s[n].y,e[t++]=s[n].z,e[t++]=s[r].x,e[t++]=s[r].y,e[t++]=s[r].z);for(;t<e.length;)e[t++]=0;_.attributes.position.needsUpdate=!0,_.setDrawRange(0,t/3)}await r.compileAsync(a,o);let x=performance.now(),S=0,C=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,w=!0,T=null;function E(){if(!w){T=null;return}T=requestAnimationFrame(E);let e=(performance.now()-x)/1e3,t=Math.min((e-S)*60,3);S=e;let n=d.array;for(let t=0;t<50;t++)n[t]=Math.max(0,Math.sin(e*u[t]+l[t]));d.needsUpdate=!0;for(let e=0;e<50;e++)s[e].addScaledVector(c[e],t),Math.abs(s[e].x)>5&&(c[e].x=-Math.sign(s[e].x)*Math.abs(c[e].x)),Math.abs(s[e].y)>3&&(c[e].y=-Math.sign(s[e].y)*Math.abs(c[e].y)),Math.abs(s[e].z)>2&&(c[e].z=-Math.sign(s[e].z)*Math.abs(c[e].z));let i=f.attributes.position.array;s.forEach((e,t)=>{i[t*3]=e.x,i[t*3+1]=e.y,i[t*3+2]=e.z}),f.attributes.position.needsUpdate=!0,b(),a.rotation.y+=.002*t,r.render(a,o)}C?r.render(a,o):(new IntersectionObserver(e=>{w=e[0]?.isIntersecting??!0,w&&T===null&&(T=requestAnimationFrame(E))},{threshold:0}).observe(t),T=requestAnimationFrame(E)),new ResizeObserver(()=>{let e=i.offsetWidth,t=i.offsetHeight;r.setSize(e,t),o.aspect=e/t,o.updateProjectionMatrix(),r.render(a,o)}).observe(i)},r=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(r.disconnect(),n())},{rootMargin:`800px 0px`});r.observe(t)}