import{A as e,B as t,C as n,D as r,E as i,F as a,H as o,I as s,L as c,M as l,N as u,O as d,P as f,R as p,S as m,T as h,V as g,_,a as ee,b as v,c as te,d as ne,f as y,g as re,h as b,i as x,j as ie,k as ae,l as oe,m as se,n as ce,o as S,p as C,r as le,s as w,t as ue,u as T,v as de,w as E,x as D,y as fe,z as pe}from"./world-BogUAT7Y.js";var O=(e,t,n)=>new o(e,t,n),me=new e,he=new C;function k(e,t,r,i=[0,0,0],a=1,o=`YXZ`){return me.setFromEuler(he.set(i[0],i[1],i[2],o)),new n().compose(O(e,t,r),me,typeof a==`number`?O(a,a,a):O(...a))}var A=e=>typeof e==`string`?new T(e):e,ge=class{p=[];n=[];c=[];k=[];l=[];add(e,t,r,i=new n,a){let s=e.index?e.toNonIndexed():e;s.attributes.normal||s.computeVertexNormals();let c=s.attributes.position,l=s.attributes.normal,u=c.count,d=new Uint8Array(u);if(a)for(let e of s.groups)(e.materialIndex??0)>0&&d.fill(1,e.start,Math.min(u,e.start+e.count));let f=0;if(t===2||t===14){s.computeBoundingBox();let e=s.boundingBox.getSize(new o);f=e.x>=e.y&&e.x>=e.z?0:e.y>=e.z?1:2}let p=new m().getNormalMatrix(i),h=new o,g=new o,_=A(r),ee=a?A(a[1]):_;for(let e=0;e<u;e++){h.fromBufferAttribute(c,e);let n=[h.x,h.y,h.z];this.l.push(n[f],n[(f+1)%3],n[(f+2)%3]),h.applyMatrix4(i),this.p.push(h.x,h.y,h.z),g.fromBufferAttribute(l,e).applyMatrix3(p).normalize(),this.n.push(g.x,g.y,g.z);let r=d[e]?ee:_;this.c.push(r.r,r.g,r.b),this.k.push(d[e]?a[0]:t)}return this}box(e,t,n,r,i,a,o,s,c=[0,0,0]){return this.add(new ee(r,i,a),o,s,k(e,t,n,c))}rod(t,r,i,a,o,s=8){let c=r.clone().sub(t),l=c.length(),u=new n().compose(t.clone().add(r).multiplyScalar(.5),new e().setFromUnitVectors(O(0,1,0),c.normalize()),O(1,1,1));return this.add(new y(i,i,l,s,1,!0),a,o,u)}geometry(){let e=new S;return e.setAttribute(`position`,new b(this.p,3)),e.setAttribute(`normal`,new b(this.n,3)),e.setAttribute(`color`,new b(this.c,3)),e.setAttribute(`aKind`,new b(this.k,1)),e.setAttribute(`aLoc`,new b(this.l,3)),e.computeBoundingSphere(),e}},j=(e,t=1,n=1,r=20)=>new D(e.map(([e,r])=>new g(e*t,r*n)),r),M={lonac:[[0,0],[.62,0],[.86,.18],[1,.45],[.92,.7],[.7,.84],[.68,.92],[.78,1],[.72,1.02],[.62,.95]],cup:[[0,0],[.55,0],[.82,.22],[1,.52],[.9,.8],[.6,.93],[.62,1],[.54,1.01],[.5,.95]],bokal:[[0,0],[.62,0],[.92,.2],[1,.42],[.74,.7],[.46,.86],[.5,1],[.44,1.01],[.4,.92]],cinija:[[0,0],[.55,0],[.82,.25],[1,.85],[.98,1],[.9,.98],[.75,.4],[0,.32]],pogaca:[[0,0],[.96,0],[1,.08],[.98,.2],[.9,.3],[.72,.38],[.42,.415],[0,.42]]};function _e(e){let t=new i({vertexColors:!0,roughness:.85,metalness:0,side:2});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aKind; attribute vec3 aLoc; varying float vKind; varying vec3 vLoc; varying vec3 vWP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vKind = aKind; vLoc = aLoc;
vWP = (modelMatrix * vec4(position, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime; uniform float uCoal; uniform vec3 uMouth; uniform vec3 uFire; uniform float uFireI;
varying float vKind; varying vec3 vLoc; varying vec3 vWP;
${ue}
// flagstones: distance to the nearest joint and a per-stone random value
vec2 flags(vec2 p){
  vec2 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0; float id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)), o = vec2(h12(i + g), h12(i + g + 19.7)) * 0.8 + 0.1;
    float d = length(g + o - f);
    if (d < d1) { d2 = d1; d1 = d; id = h12(i + g + 7.3); } else if (d < d2) d2 = d;
  }
  return vec2(d2 - d1, id);
}`).replace(`#include <color_fragment>`,`#include <color_fragment>
  int kd = int(vKind + 0.5);
  vec3 c = diffuseColor.rgb;
  float kRough = 0.85, kMetal = 0.0; vec3 kEmis = vec3(0.0);
  vec3 dm = vWP - uMouth;
  if (kd == 0) {            // lime wash over a rough wall; smoke-browned up high and above the oven mouth
    float f = fbm3(vec2(vWP.x + vWP.z, vWP.y) * 2.3);
    c *= 0.84 + 0.22 * f;
    c *= 1.0 - 0.07 * smoothstep(0.55, 0.8, vnoise(vec2(vWP.x - vWP.z, vWP.y) * 13.0));
    float soot = smoothstep(2.0, 3.1, vWP.y) * 0.4;
    soot += exp(-(dm.x * dm.x * 5.5 + dm.z * dm.z * 2.5)) * smoothstep(-0.05, 0.3, dm.y) * smoothstep(2.4, 0.4, dm.y) * 0.9;
    c *= 1.0 - clamp(soot * (0.7 + 0.5 * f), 0.0, 0.92);
    kRough = 0.95;
  } else if (kd == 1) {     // flagstones
    vec2 s = flags(vWP.xz * 1.45);
    c *= 0.74 + 0.42 * s.y;
    c *= 0.82 + 0.3 * fbm3(vWP.xz * 7.0);
    float j = smoothstep(0.025, 0.075, s.x);
    c *= mix(0.32, 1.0, j);
    kRough = mix(0.95, 0.68, j * s.y);
  } else if (kd == 2 || kd == 14) {   // oak and bark: grain along the piece
    float g = vnoise(vec2(vLoc.x * 3.0, (vLoc.y + vLoc.z) * 36.0));
    float g2 = vnoise(vec2(vLoc.x * 0.7, (vLoc.y - vLoc.z) * 8.0));
    c *= 0.7 + 0.36 * g * (0.65 + 0.7 * g2);
    kRough = 0.78;
    if (kd == 14) { c *= 0.55 + 0.55 * vnoise(vec2(vLoc.x * 7.0, atan(vLoc.z, vLoc.y) * 5.0)); kRough = 0.96; }
  } else if (kd == 17) {    // end grain
    float r = length(vLoc.yz);
    c *= 0.84 + 0.16 * sin(r * 250.0 + vnoise(vLoc.yz * 50.0) * 5.0);
    c *= 0.9 + 0.2 * vnoise(vLoc.yz * 90.0);
    kRough = 0.9;
  } else if (kd == 3) {     // brick, sooted over the mouth
    c *= 0.8 + 0.32 * vnoise(vWP.xy * 34.0 + vWP.z * 11.0);
    c *= 1.0 - 0.75 * exp(-dot(dm.xy, dm.xy) * 5.0) * smoothstep(0.1, 0.45, dm.y);
    kRough = 0.92;
  } else if (kd == 4 || kd == 13) {   // fired clay, glazed clay
    c *= 0.84 + 0.26 * fbm3(vLoc.xz * 11.0 + vLoc.y * 8.0);
    c *= mix(0.72, 1.0, smoothstep(0.0, 0.12, vLoc.y));
    kRough = kd == 13 ? 0.3 : 0.88;
  } else if (kd == 5) {     // iron, with ash and a little rust
    c *= 0.65 + 0.55 * vnoise(vWP.xz * 22.0 + vWP.y * 13.0);
    kRough = 0.6; kMetal = 0.55;
  } else if (kd == 6) {     // pogača: a deep golden crust, the scored diamonds opened pale, a dusting of flour
    float r = length(vLoc.xz), top = smoothstep(0.16, 0.38, vLoc.y);
    vec3 base = mix(vec3(0.72, 0.44, 0.17), vec3(0.47, 0.23, 0.07), top * smoothstep(0.95, 0.15, r));
    vec2 q = vLoc.xz * 3.4;
    float cut = min(abs(fract(q.x + q.y) - 0.5), abs(fract(q.x - q.y) - 0.5));
    float sc = (1.0 - smoothstep(0.035, 0.1, cut)) * top * smoothstep(0.92, 0.7, r);
    c = mix(base, vec3(0.86, 0.66, 0.38), sc);
    c *= 0.88 + 0.2 * vnoise(vLoc.xz * 36.0);
    c = mix(c, vec3(0.92, 0.88, 0.8), smoothstep(0.7, 0.92, vnoise(vLoc.xz * 22.0 + 3.0)) * 0.4 * top);
    kRough = 0.62;
  } else if (kd == 7) {     // linen
    c *= 0.9 + 0.12 * vnoise(vLoc.xz * vec2(380.0, 30.0)) * vnoise(vLoc.xz * vec2(30.0, 380.0));
    kRough = 0.96;
  } else if (kd == 8) {     // the reed ceiling, smoke-browned
    c *= 0.6 + 0.42 * vnoise(vec2(vWP.x * 150.0, vWP.z * 2.0));
    c *= 0.5 + 0.5 * fbm3(vWP.xz * 1.3);
    kRough = 0.92;
  } else if (kd == 9) {     // live coals: black crust cracked over a heat that breathes (r = seed, g = heat)
    float sd = c.r * 41.0, hs = c.g;
    float hn = vnoise(vLoc.xz * 30.0 + vLoc.y * 21.0 + sd + vec2(uTime * 0.5, -uTime * 0.37));
    float hn2 = vnoise(vLoc.xy * 11.0 + sd * 1.7 - uTime * 0.21);
    float heat = smoothstep(0.6, 0.98, hn * 0.65 + hn2 * 0.5) * uCoal * hs;
    c = mix(vec3(0.05, 0.045, 0.04), vec3(0.3, 0.11, 0.04), heat) * (0.75 + 0.5 * vnoise(vLoc.xz * 60.0 + sd));
    kEmis = vec3(1.0, 0.26, 0.04) * pow(heat, 1.6) * 3.2;
    kRough = 0.95;
  } else if (kd == 10) {    // the oven's sooted inside, lit by its own fire
    c = vec3(0.07, 0.05, 0.04) * (0.7 + 0.6 * vnoise(vWP.xz * 16.0 + vWP.y * 9.0));
    float d = length(vWP - uFire);
    kEmis = vec3(1.0, 0.36, 0.09) * uFireI * 0.55 / (1.0 + d * d * 7.0);
    kRough = 0.96;
  } else if (kd == 11) {    // roasted meat and potatoes, glistening, browned at the edges
    c *= 0.75 + 0.4 * vnoise(vLoc.xz * 55.0 + vLoc.y * 37.0);
    c = mix(c, c * 0.42, smoothstep(0.6, 0.86, vnoise(vLoc.xy * 17.0 + vLoc.z * 9.0 + 7.0)) * 0.75);
    kRough = 0.38;
  } else if (kd == 12) {    // ash
    c *= 0.72 + 0.38 * vnoise(vWP.xz * 24.0 + vWP.y * 7.0);
    kRough = 1.0;
  } else if (kd == 15) {    // dried paprika
    c *= 0.72 + 0.38 * vnoise(vLoc.xy * vec2(26.0, 70.0) + vWP.x * 13.0 + vWP.z * 7.0);
    kRough = 0.36;
  } else if (kd == 16) {    // leaves and herbs
    c *= 0.78 + 0.32 * vnoise(vWP.xy * 40.0 + vWP.z * 9.0);
    kRough = 0.75;
  }
  diffuseColor.rgb = c;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
  roughnessFactor = kRough;`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
  metalnessFactor = kMetal;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance += kEmis;`)},t.customProgramCacheKey=()=>`oranica-kitchen`,t}var ve={vertex:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragment:`
    uniform float uTime; uniform float uSeed; uniform float uI; varying vec2 vUv;
    ${ue}
    void main(){
      vec2 uv = vUv; float t = uTime * 1.6 + uSeed * 10.0;
      float n = fbm3(vec2(uv.x * 4.0 + uSeed * 3.0, uv.y * 3.0 - t));
      float n2 = vnoise(vec2(uv.x * 9.0 + uSeed, uv.y * 7.0 - t * 1.9));
      float x = (uv.x - 0.5) + (n - 0.5) * 0.55 * uv.y;
      float w = mix(0.44, 0.05, pow(uv.y, 0.85));
      float body = smoothstep(w, w * 0.2, abs(x)) * smoothstep(0.0, 0.14, uv.y);
      float f = body * smoothstep(1.0, 0.3, uv.y + (n2 - 0.5) * 0.6);
      vec3 col = mix(vec3(0.85, 0.16, 0.03), vec3(1.0, 0.58, 0.16), smoothstep(0.12, 0.5, f));
      col = mix(col, vec3(1.0, 0.9, 0.66), smoothstep(0.55, 0.95, f));
      gl_FragColor = vec4(col * f * uI, 1.0);
    }`};function N(e,t){let n=new d(1,1),r=new v;r.index=n.index,r.setAttribute(`position`,n.attributes.position),r.setAttribute(`uv`,n.attributes.uv);let i=le(e*977+Math.round(t.at[0]*100)),a=new Float32Array(e*4);for(let t=0;t<e*4;t++)a[t]=i();r.setAttribute(`aSeed`,new fe(a,4)),r.instanceCount=e;let o={uTime:{value:0},uAmount:{value:1},uLife:{value:t.life},uRise:{value:t.rise},uDrift:{value:t.drift},uSize:{value:new g(...t.size)},uSpread:{value:O(...t.spread)},uColor:{value:new T(t.color)},uAlpha:{value:t.alpha}},s=new f({uniforms:o,transparent:!0,depthWrite:!1,blending:t.add?2:1,vertexShader:`
      attribute vec4 aSeed;
      uniform float uTime, uLife, uRise, uDrift, uAmount; uniform vec2 uSize; uniform vec3 uSpread;
      varying float vA; varying vec2 vUv; varying float vS;
      void main(){
        float age = fract(uTime / uLife + aSeed.x);
        vec3 c = vec3((aSeed.y - 0.5) * uSpread.x, aSeed.w * uSpread.y, (aSeed.z - 0.5) * uSpread.z);
        c.y += age * uRise * (0.7 + 0.6 * aSeed.w);
        c.x += sin(age * 4.5 + aSeed.y * 23.0) * uDrift * age + uDrift * 0.4 * age * age;
        c.z += cos(age * 3.7 + aSeed.z * 19.0) * uDrift * age;
        float s = mix(uSize.x, uSize.y, age) * (0.7 + 0.6 * aSeed.z);
        vec4 mv = modelViewMatrix * vec4(c, 1.0);
        vec2 corner = position.xy;
        ${t.streak?`corner.y *= 3.0;`:``}
        mv.xy += corner * s;
        vA = smoothstep(0.0, 0.18, age) * (1.0 - smoothstep(0.5, 1.0, age)) * uAmount;
        vUv = uv; vS = aSeed.y * 13.0 + aSeed.x * 7.0;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uAlpha; varying float vA; varying vec2 vUv; varying float vS;
      ${ue}
      void main(){
        float d = length(vUv - 0.5) * 2.0;
        float a = (1.0 - smoothstep(0.1, 1.0, d)) * vA * uAlpha;
        ${t.add?``:`a *= 0.45 + 0.75 * vnoise(vUv * 3.5 + vS);`}
        if (a < 0.002) discard;
        ${t.add?`gl_FragColor = vec4(uColor * a, 1.0);`:`gl_FragColor = vec4(uColor, a);`}
      }`}),c=new E(r,s);return c.position.set(...t.at),c.frustumCulled=!1,{mesh:c,u:o}}function ye(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`),r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,e),r.addColorStop(.35,e.replace(/[\d.]+\)$/,`0.35)`)),r.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=r,n.fillRect(0,0,128,128);let i=new w(t);return i.colorSpace=l,i}function be(e,t,n,r){let i=new p(new pe({map:ye(`rgba(255,255,255,1)`),color:e,transparent:!0,opacity:r,blending:2,depthWrite:!1,fog:!1}));return i.position.set(...t),i.scale.setScalar(n),i}function xe(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,`#dfe9ea`),n.addColorStop(.45,`#f4ead2`),n.addColorStop(.62,`#c9cf98`),n.addColorStop(1,`#9fae6a`),t.fillStyle=n,t.fillRect(0,0,256,256),t.filter=`blur(14px)`;let r=le(9);for(let e=0;e<26;e++)t.fillStyle=[`#7f9a5a`,`#91a96a`,`#6d8a4f`,`#a9b877`][e%4],t.beginPath(),t.ellipse(r()*256,70+r()*90,30+r()*40,24+r()*30,0,0,6.3),t.fill();t.fillStyle=`rgba(255,246,220,0.55)`,t.beginPath(),t.ellipse(170,60,70,50,0,0,6.3),t.fill();let i=new w(e);return i.colorSpace=l,i}var P=[{pos:[-2.4,1.2,.2],look:[-2.4,1.13,-2.6],fov:40,ppos:[-2.4,1.2,.55],pfov:64},{pos:[-1.2,1.55,2.9],look:[-3.3,1.05,-.8],fov:40,ppos:[-1.55,1.45,2.3],plook:[-2.4,.9,-1.2],pfov:66},{pos:[-1.35,1.48,2.55],look:[-3.38,1.04,-.88],fov:39,ppos:[-1.7,1.38,2],plook:[-2.42,.9,-1.25],pfov:65},{pos:[-.35,1.22,1.62],look:[.82,.62,-1.45],fov:42,ppos:[.2,1.4,1.9],plook:[1.55,.55,-1.1],pfov:66},{pos:[-.1,1.12,1.32],look:[.95,.6,-1.5],fov:41,ppos:[.35,1.3,1.55],plook:[1.55,.55,-1.15],pfov:65},{pos:[3.35,2.1,2.45],look:[-.9,.85,-1.55],fov:46,ppos:[3.1,2.2,2.9],plook:[-.6,.6,-1.2],pfov:72},{pos:[3.15,2,2.2],look:[-1,.85,-1.6],fov:45,ppos:[2.95,2.1,2.65],plook:[-.7,.62,-1.25],pfov:71},{pos:[1.8,1.62,-2.5],look:[1.8,1.6,-4.2],fov:46,pfov:68}];function F(i){let l=new u;l.background=new T(`#140b07`),l.fog=new re(`#2a1a10`,.05);let p=new r(42,16/9,.04,40),m={uTime:{value:0},uCoal:{value:1},uFireI:{value:1},uMouth:{value:O(-2.4,.97,-.95)},uFire:{value:O(-2.4,1.15,-2.45)}},g=_e(m),v=new ge,b=le(4242),S=e=>e[Math.floor(b()*e.length)],C=`#e4d9c6`,w=`#5c4029`,D=`#3d2b1d`,fe=()=>S([`#9a4a2e`,`#8a3f27`,`#a6573a`,`#7d3a24`,`#b0623f`]),pe=()=>S([`#4a3a2c`,`#3d3126`,`#56443a`,`#5e4b3a`]),me=()=>S([`#c9a477`,`#bf9a6a`,`#d3b084`,`#b88f5f`]);v.add(new d(9.2,7.6).rotateX(-Math.PI/2),1,`#8f8371`,k(0,0,.2));let he=1.25,A=2.35,ye=(e,t,n,r)=>v.box((e+t)/2,(n+r)/2,-3.4000000000000004,t-e,r-n,.4,0,C);ye(-4.6,he,0,3.25),ye(A,4.6,0,3.25),ye(he,A,0,1.05),ye(he,A,2.15,3.25),v.box(-4.4,1.62,.2,.4,3.25,7.6,0,C),v.box(4.4,1.62,.2,.4,3.25,7.6,0,C);for(let[e,t,n,r]of[[0,-3.1900000000000004,8.4,.02],[-4.19,.2,.02,7.6],[4.19,.2,.02,7.6]])v.box(e,.09,t,n,.18,r,0,`#9c907c`);v.add(new d(9.2,7.6).rotateX(Math.PI/2),8,`#b29a6a`,k(0,3.15,.2));for(let e=-3.9;e<=3.95;e+=.78)v.box(e,3.05,.2,.15,.2,7.6,2,S([w,D,`#4e3624`]));for(let e of[1,-1.55])v.box(0,2.84,e,8.8,.24,.26,2,D);let F=-2.4,Se=-2.05,I=.95;v.box(-3.35,I/2,-2.025,.5,I,2.35,0,C),v.box(-1.45,I/2,-2.025,.5,I,2.35,0,C),v.box(F,.75,-2.025,1.4,.4,2.35,0,C),v.box(F,.275,-2.6,1.4,.55,1.2,0,`#b9ad98`),v.box(F,.962,-.95,2.5,.06,.34,1,`#a09482`);let Ce=.4;v.add(new s(1.05,40,14,Math.PI/2+Ce,Math.PI*2-2*Ce,0,Math.PI/2),0,C,k(F,I,Se,[0,0,0],[1,.8,1]));let we=.31,Te=.13,L=new a;L.moveTo(-.62,0),L.lineTo(-.31,0),L.lineTo(-.31,Te),L.absarc(0,Te,we,Math.PI,0,!0),L.lineTo(we,0),L.lineTo(.62,0),L.lineTo(.62,.74),L.quadraticCurveTo(.6,.98,.3,1),L.lineTo(-.3,1),L.quadraticCurveTo(-.6,.98,-.62,.74),L.closePath(),v.add(new se(L,{depth:1.15,bevelEnabled:!1,curveSegments:20}),0,C,k(F,I,-2.1)),v.add(new y(.298,.298,1.15,18,1,!0,Math.PI/2,Math.PI),10,`#111`,k(F,1.08,-1.53,[Math.PI/2,0,0]));for(let e of[-1,1])v.box(F+e*.298,1.015,-1.53,.005,Te,1.15,10,`#111`);v.add(new s(.96,28,10,Math.PI/2+.42,Math.PI*2-.84,0,Math.PI/2),10,`#111`,k(F,.955,Se,[0,0,0],[1,.76,1])),v.add(new oe(.96,24).rotateX(-Math.PI/2),12,`#3b3530`,k(F,.958,Se)),v.box(F,.959,-1.53,we*2-.03,.004,1.15,12,`#4a433d`),v.add(new ie(we,.45999999999999996,24,1,0,Math.PI),0,`#5a4b40`,k(F,1.08,-.947));for(let e=0;e<=14;e++){let t=Math.PI*(1-e/14),n=.382,r=e===7;v.box(F+Math.cos(t)*n,1.08+Math.sin(t)*n,-.93,r?.17:.135,r?.085:.074,.06,3,fe(),[0,0,t])}for(let e of[-1,1])for(let t=0;t<2;t++)v.box(F+e*.382,.983+t*.066,-.93,.135,.06,.06,3,fe());v.box(F,2.6,-1.62,.56,1.3,.5,0,C),v.box(F,1.95,-1.62,.66,.06,.6,0,C),v.add(j(M.lonac,.09,.15),4,`#8f4a2a`,k(-2.6,1.95,-1.15)),v.add(j(M.bokal,.06,.18),4,`#a25a33`,k(-2.2199999999999998,1.95,-1.12));for(let e=0;e<3;e++){let t=new T().setRGB(b(),.75+b()*.25,0);v.add(new y(.045,.05,.62,7),9,t,k(F+(e-1)*.16,1+(e===1?.07:0),-2.55+(e-1)*.04,[Math.PI/2,.3*(e-1),.5*(e-1)],1,`XYZ`))}for(let e=0;e<70;e++){let e=b()*6.28,t=Math.sqrt(b())*.42,n=new T().setRGB(b(),.5+b()*.5,0);v.add(new de(.025+b()*.03,0),9,n,k(F+Math.cos(e)*t,.965,-2.45+Math.sin(e)*t*.6,[b()*3,b()*3,0],[1,.6,1]))}for(let[e,t,n]of[[-.12,-1.42,.125],[.13,-1.62,.115],[-.05,-1.9,.12]])v.add(j(M.pogaca,1,1,26),6,`#fff`,k(F+e,.962,t,[0,b()*6,0],n));for(let e=0;e<4;e++)for(let t=0;t<9;t++){let n=.054+b()*.018,r=-3.04+t*.148+e%2*.074+(b()-.5)*.02;if(r>-1.78)continue;let i=.85+b()*.25;v.add(new y(n,n*1.05,i,7),14,pe(),k(r,.06+e*.122,-1-i/2+b()*.06,[Math.PI/2,b()*6,0],1,`XYZ`),[17,me()])}for(let e=0;e<16;e++){let t=Math.floor(e/5),n=e%5,r=.06+b()*.02;v.add(new y(r,r,.5+b()*.12,6),14,pe(),k(-3.95+t*.03,.06+t*.115,-.35+n*.135+t%2*.06,[0,b()*6,Math.PI/2],1,`ZYX`),[17,me()])}{let t=O(-1.02,0,-.5),r=O(-1.62,1.72,-.98);v.rod(t,r,.017,2,`#8a6844`);let i=r.clone().sub(t).normalize(),a=new n().compose(r.clone().addScaledVector(i,.2),new e().setFromUnitVectors(O(0,1,0),i),O(1,1,1));v.add(new ee(.3,.4,.014),2,`#9a774f`,a)}let R=1.55,z=-1.05;v.box(R,.16,z,1.62,.32,1.46,0,`#cbbfa9`),v.box(R,.33,z,1.7,.03,1.54,1,`#9b8f7d`),v.add(new y(.74,.78,.04,36),12,`#5f5852`,k(R,.34,z));for(let e=0;e<90;e++){let e=b()*6.28,t=.5+b()*.26,n=new T().setRGB(b(),.35+b()*.6,0);v.add(new de(.022+b()*.03,0),9,n,k(R+Math.cos(e)*t,.37,z+Math.sin(e)*t,[b()*3,b()*3,0],[1,.6,1]))}v.add(j([[0,0],[.34,0],[.37,.02],[.385,.08],[.4,.085],[.4,.09]],1,1,32),5,`#2c2825`,k(R,.36000000000000004,z)),v.add(new oe(.36,30).rotateX(-Math.PI/2),11,`#5c2c10`,k(R,.41500000000000004,z));let Ee=(e,t,n)=>{let r=new de(e,1),i=r.attributes.position,a=new o;for(let e=0;e<i.count;e++){a.fromBufferAttribute(i,e);let r=1+Math.sin(a.x*61+n)*Math.cos(a.y*47+n*2)*Math.sin(a.z*53)*.16;i.setXYZ(e,a.x*r*t[0],a.y*r*t[1],a.z*r*t[2])}return r.computeVertexNormals(),r};for(let e=0;e<10;e++){let t=e/10*6.28+b()*.4,n=e===0?0:.12+b()*.13;v.add(Ee(.075,[1.25,.62,.9],e),11,S([`#7a4a2a`,`#6b3f22`,`#875432`,`#5e361d`]),k(R+Math.cos(t)*n,.46,z+Math.sin(t)*n,[0,b()*6,(b()-.5)*.4]))}for(let e=0;e<14;e++){let t=b()*6.28,n=.08+b()*.22;v.add(Ee(.042,[1.15,.8,.95],20+e),11,S([`#d9a84e`,`#cf9a41`,`#e3b65f`,`#c48a38`]),k(R+Math.cos(t)*n,.45,z+Math.sin(t)*n,[b()*.6,b()*6,0]))}{let e=3.35,t=.75;v.add(new y(.2,.2,.05,18),2,w,k(e,.42,t));for(let n=0;n<3;n++){let r=n/3*6.28;v.rod(O(e+Math.cos(r)*.1,.4,t+Math.sin(r)*.1),O(e+Math.cos(r)*.2,0,t+Math.sin(r)*.2),.022,2,D)}v.rod(O(2.5,0,-.2),O(2.32,.62,-.38),.008,5,`#2a2622`);for(let e=0;e<3;e++)v.add(new y(.06,.06,.48,6),14,pe(),k(3.6+e*.03,.06+(e===2?.1:0),-2.2+e%2*.13+(e===2?.065:0),[0,1.3,Math.PI/2],1,`XYZ`),[17,me()])}let B=1.8,V=1.6;v.box(B,1.075,-3.12,1.26,.05,.3,2,w);for(let[e,t,n,r]of[[1.28,V,.06,1.0999999999999999],[2.3200000000000003,V,.06,1.0999999999999999],[B,2.12,1.1,.06],[B,1.12,1.1,.06],[B,V,.04,1.0999999999999999],[B,1.6400000000000001,1.1,.04]])v.box(e,t,-3.5,n,r,.05,2,`#6b4c33`);v.add(j(M.lonac,.07,.12),4,`#a0532e`,k(1.45,1.1,-3.1));for(let e=0;e<18;e++)v.add(new de(.03,0),16,S([`#4f7a35`,`#5e8a3c`,`#3f6a2c`]),k(1.45+(b()-.5)*.12,1.24+b()*.1,-3.1+(b()-.5)*.12,[b()*3,b()*3,0],[1,.4,.7]));for(let e of[1.5,2.02]){v.box(-.05,e,-3.0500000000000003,2,.045,.3,2,w);for(let t of[-.85,.75])v.box(t,e-.1,-3.12,.05,.16,.14,2,D)}let H=(e,t,n,r,i,a,o,s=4)=>v.add(j(M[r],i,a),s,o,k(e,t,n,[0,b()*6,0]));H(-.78,1.522,-3.0500000000000003,`lonac`,.13,.22,`#9c5230`),H(-.45,1.522,-3.0500000000000003,`cup`,.1,.3,`#5a6b3a`,13),H(-.16,1.522,-3.06,`bokal`,.09,.26,`#a55b33`),H(.15,1.522,-3.0500000000000003,`lonac`,.15,.24,`#8b4527`),H(.5,1.522,-3.0500000000000003,`cinija`,.12,.08,`#6e3f1e`,13),H(.5,1.603,-3.0500000000000003,`cinija`,.1,.07,`#7a4a24`,13),H(.78,1.522,-3.0500000000000003,`cup`,.08,.22,`#a0603a`);for(let e=0;e<4;e++)v.add(new y(.13,.13,.02,24),13,S([`#e6dcc6`,`#5f7a43`,`#a2552d`,`#3e5a6e`]),k(-.7+e*.3,2.17,-3.14,[-1.35,0,0]));H(-.2,2.042,-3.0500000000000003,`lonac`,.11,.18,`#8f4a2a`),H(.55,2.042,-3.0500000000000003,`bokal`,.08,.24,`#b56a3c`),v.box(-.05,.3,-2.8800000000000003,1.15,.6,.55,2,`#6a4a30`);for(let e of[-.5,.4])v.box(e,.3,-2.6,.05,.61,.012,5,`#2b2724`);v.add(j(M.cinija,.22,.15,24),2,`#a8834f`,k(-.25,.6,-2.8800000000000003));for(let e=0;e<7;e++)v.add(new s(.045,10,8),4,S([`#b4733a`,`#a6602c`,`#c08048`]),k(-.25+(b()-.5)*.22,.68+b()*.04,-2.8800000000000003+(b()-.5)*.2,[0,0,0],[1,.85,1]));for(let e=0;e<5;e++)v.add(j([[0,0],[.5,.1],[.75,.4],[.7,.75],[.45,.95],[.1,1]],.045,.16,10),15,S([`#b32416`,`#9c1d12`,`#3f7a2a`]),k(.25+(b()-.5)*.25,.64,-2.8800000000000003+(b()-.5)*.25,[Math.PI/2+(b()-.5),b()*6,0]));let U=-.55,W=.85;for(let e=0;e<4;e++)v.box(U,.745,.505+e*.23,1.92,.07,.224,2,S([`#6b4a30`,`#614329`,`#74513a`]));for(let e of[-1,1])for(let t of[-1,1])v.box(U+e*.84,.355,W+t*.36,.08,.71,.08,2,D);for(let e of[-1,1])v.box(U,.16,W+e*.36,1.6,.05,.04,2,D);v.box(U,.783,W,2.02,.005,.42,7,`#efe7d8`);for(let e of[-1,1]){v.box(U+e*1.01,.68,W,.005,.2,.42,7,`#efe7d8`),v.box(U+e*1.013,.63,W,.004,.035,.42,7,`#9e2426`);for(let e of[-.17,.17])v.box(U,.7865,W+e,2,.002,.028,7,`#9e2426`)}v.add(new y(.28,.28,.03,32),2,`#8a6440`,k(-.15000000000000002,.801,.87)),v.add(j(M.pogaca,1,1,36),6,`#fff`,k(-.15000000000000002,.8160000000000001,.87,[0,.4,0],.22)),v.add(j(M.cinija,.075,.055,20),4,`#9a5532`,k(.18999999999999995,.786,.6499999999999999)),v.add(new oe(.06,16).rotateX(-Math.PI/2),12,`#f1efe8`,k(.18999999999999995,.8250000000000001,.6499999999999999)),v.add(j(M.bokal,.1,.3),4,`#a65d34`,k(-.65,.786,.55)),v.add(new t(.075,.012,6,12,Math.PI*1.2),4,`#a65d34`,k(-.74,.98,.55,[0,0,1.75]));for(let[e,t]of[[-.25,.12],[-.05,-.12]])v.add(j(M.cup,.04,.09),4,`#b0673c`,k(U+e,.786,W+t));v.box(U,.45,.16999999999999993,1.7,.05,.28,2,`#6b4a30`);for(let e of[-1,1])v.box(U+e*.7,.21,.16999999999999993,.06,.42,.24,2,D);let G=(e,t,n,r)=>{let i=le(r),a=2.72,o=Math.round(n/.032);v.rod(O(e,a,t),O(e,a-n-.05,t),.004,2,`#7a6a50`,4);for(let n=0;n<o;n++){let r=2.68-n*.032,a=n*2.39+i()*.3,o=.45+i()*.35,s=.11+i()*.05,c=k(e+Math.cos(a)*.015,r,t+Math.sin(a)*.015,[o,-a+Math.PI/2,0]);v.add(j([[0,0],[.75,.06],[1,.3],[.8,.7],[.3,1]],.028,-s,7),15,S([`#b4261a`,`#c33221`,`#a01f14`,`#b82c1c`]),c)}};G(-2.95,1,1.05,1),G(-1.85,1,.85,2),G(3.45,1,.9,5),G(-.5,-1.55,.9,6),G(.6,-1.55,.75,7),G(2.75,-1.55,.7,8),v.rod(O(-4.16,2.4,.6),O(-4.16,1.45,.6),.012,16,`#b9a77a`,5);for(let e=0;e<12;e++){let t=2.3-e*.07,n=.6+(e%2?.045:-.045),r=S([`#ece4d2`,`#e6dccb`,`#e2d0cc`]);v.add(new s(.042,10,8),7,r,k(-4.13,t,n,[0,0,0],[1,.85,1])),v.add(new ne(.02,.06,6),7,r,k(-4.14,t+.05,n*.98+.012,[e%2?-.5:.5,0,0]))}for(let e=0;e<6;e++)v.add(new ne(.05,.3,6),16,S([`#6b7a3e`,`#7c8648`,`#5d6b35`]),k(-4.12,2.2,1.4+e*.12,[Math.PI,0,(b()-.5)*.3]));let De=new E(v.geometry(),g);De.castShadow=De.receiveShadow=!0,l.add(De);let Oe=new ge;Oe.add(j([[.5,0],[.505,.015],[.47,.07],[.37,.17],[.23,.25],[.09,.29],[0,.3]],1,1,36),5,`#1e1b19`),Oe.add(j([[.42,.11],[.36,.17],[.23,.255],[.1,.3],[0,.315]],1,1,30),12,`#6c655d`);let K=le(31);for(let e=0;e<60;e++){let e=Math.sqrt(K())*.4,t=K()*6.28,n=.31-e*e*1.15+.01,r=new T().setRGB(K(),.45+K()*.55,0);Oe.add(new de(.024+K()*.026,0),9,r,k(Math.cos(t)*e,n,Math.sin(t)*e,[K()*3,K()*3,0],[1,.6,1]))}Oe.add(new t(.06,.012,6,16),5,`#2a2623`,k(0,.37,0));let q=new E(Oe.geometry(),g);q.castShadow=!0,l.add(q);let ke=new ge;ke.rod(O(0,.05,0),O(0,2.2,0),.011,5,`#2a2623`),ke.add(new t(.045,.011,6,12,Math.PI*1.3),5,`#2a2623`,k(0,.04,0,[0,Math.PI/2,-.4]));let Ae=new E(ke.geometry(),g);l.add(Ae);let je=Array.from({length:4},(e,t)=>{let n={uTime:m.uTime,uSeed:{value:t*.37+.1},uI:{value:1}},r=new E(new d(.34+t%2*.08,.5+(t===1?.12:0)),new f({uniforms:n,vertexShader:ve.vertex,fragmentShader:ve.fragment,transparent:!0,depthWrite:!1,blending:2}));return r.position.set(F+(t-1.5)*.13,1.21,-2.5+t*.05),l.add(r),n}),Me=be(`#ff8a3c`,[F,1.15,-.86],1.5,.32),Ne=be(`#ffb060`,[F,1.13,-2.3],.9,.55),Pe=be(`#ff6a2a`,[R,.5900000000000001,z],1.7,.2),Fe=be(`#fff2d6`,[B,V,-3.3000000000000003],2.4,.22);l.add(Me,Ne,Pe,Fe);let Ie=new E(new d(1.6,1.6),new h({map:xe(),toneMapped:!1,fog:!1}));Ie.position.set(B,1.6500000000000001,-3.68),l.add(Ie);let Le={uTime:m.uTime,uI:{value:.16}},Re=O(-1.55,-1.6,2.9).normalize(),ze=4.2,Be=new E(new y(.62,1.05,ze,4,1,!0,Math.PI/4),new f({uniforms:Le,transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0);
      vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uTime; uniform float uI; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      ${ue}
      void main(){ float along = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
        float face = pow(abs(dot(vN, vV)), 1.4);
        float n = 0.55 + 0.6 * fbm3(vec2(vUv.x * 6.0 + uTime * 0.03, vUv.y * 3.0 - uTime * 0.05));
        float a = along * face * n * uI; gl_FragColor = vec4(vec3(1.0, 0.9, 0.7) * a, 1.0); }`}));Be.position.copy(O(B,V,-3.3000000000000003).addScaledVector(Re,ze/2)),Be.quaternion.setFromUnitVectors(O(0,-1,0),Re),l.add(Be);let Ve=N(i>=2?34:22,{at:[R,.46,z],spread:[.6,.06,.6],rise:1.35,life:3.4,size:[.14,.75],drift:.22,color:`#fff4e4`,alpha:.26}),He=N(14,{at:[R,.66,z],spread:[.5,.05,.5],rise:1.6,life:4.5,size:[.12,.55],drift:.25,color:`#a39588`,alpha:.08}),Ue=N(12,{at:[F,1.3699999999999999,-.98],spread:[.36,.02,.05],rise:.85,life:3.6,size:[.1,.42],drift:.06,color:`#8e8174`,alpha:.1}),We=N(i>=2?40:24,{at:[F,1,-1.05],spread:[.5,.1,.25],rise:1.5,life:2.3,size:[.012,.006],drift:.18,color:`#ffb15a`,alpha:1,add:!0,streak:!0}),Ge=N(16,{at:[R,.39,z],spread:[1.3,.05,1.3],rise:1.1,life:2.8,size:[.01,.005],drift:.15,color:`#ff9a48`,alpha:1,add:!0,streak:!0}),Ke=N(i>=2?70:40,{at:[.7,.2,-1.2],spread:[2,2.2,2.2],rise:.25,life:14,size:[.007,.007],drift:.3,color:`#ffe2b0`,alpha:.75,add:!0}),qe=[Ve,He,Ue,We,Ge,Ke];for(let e of qe)l.add(e.mesh);let Je=new _(`#d2bd9f`,`#3d2817`,.75),Ye=new ae(`#ff9a5a`,1.2,3.2,2);Ye.position.set(-2.1,.35,.4);let Xe=new c(`#ff9448`,20,9,1.1,1,2);Xe.position.set(F,1.15,-1.2),Xe.target.position.set(F,.3,2.5);let Ze=new ae(`#ff7a30`,1.6,1.7,2);Ze.position.set(F,1.25,-2);let Qe=new ae(`#ff6428`,1.2,2.4,2);Qe.position.set(R,.44000000000000006,-.25);let J=new c(`#fff0d8`,110,14,.55,.85,1.6);J.position.set(B,1.8,-3.8000000000000003),J.target.position.copy(O(B,V,-3.2).addScaledVector(Re,4)),i>=2&&(J.castShadow=!0,J.shadow.mapSize.set(1024,1024),J.shadow.bias=-6e-4,J.shadow.normalBias=.02,J.shadow.radius=3),l.add(Je,Ye,Xe,Xe.target,Ze,Qe,J,J.target);let Y={pos:new te,look:new te,ppos:new te,plook:new te};Y.pos.points=P.map(e=>O(...e.pos)),Y.look.points=P.map(e=>O(...e.look)),Y.ppos.points=P.map(e=>O(...e.ppos??e.pos)),Y.plook.points=P.map(e=>O(...e.plook??e.look));for(let e of Object.values(Y))e.curveType=`centripetal`;let X=new o,Z=new o,$e=new o,et=(e,t)=>{let n=ce(e)*(P.length-1),r=Math.min(P.length-2,Math.floor(n)),i=x(0,1,n-r),a=P[r],o=P[r+1];return t?(a.pfov??a.fov)*(1-i)+(o.pfov??o.fov)*i:a.fov*(1-i)+o.fov*i},Q={x:0,y:0},$=null;return{scene:l,camera:p,setOverride(e){$=e},liftAt:e=>x(.46,.56,e),update(e,t,n,r,i,a,o){let s=i/a<.85,c=ce(n);(s?Y.ppos:Y.pos).getPoint(c,X),(s?Y.plook:Y.look).getPoint(c,Z),$&&(X.set(...$.pos),Z.set(...$.look));let l=r?1-Math.exp(-t*2.5):1;Q.x+=((r?o.x:0)-Q.x)*l,Q.y+=((r?o.y:0)-Q.y)*l,$e.subVectors(Z,X).cross(p.up).normalize();let u=x(0,.1,c);X.addScaledVector($e,Q.x*.09*u).y+=Q.y*.05*u,r&&(X.y+=Math.sin(e*.4)*.008,X.x+=Math.sin(e*.27)*.012),p.position.copy(X),p.lookAt(Z),p.fov=$?$.fov:et(c,s),p.aspect=i/a,!s&&p.aspect<16/9&&(p.fov=2*Math.atan(Math.tan(p.fov*Math.PI/360)*(16/9)/p.aspect)*180/Math.PI),s?p.setViewOffset(i,a,0,-a*.1,i,a):p.clearViewOffset(),p.updateProjectionMatrix(),m.uTime.value=e;let d=.86+.1*Math.sin(e*9.1)*Math.sin(e*4.3+1.3)+.06*Math.sin(e*15.7+Math.sin(e*2.1)*3),f=r?d:.95;m.uFireI.value=f,Xe.intensity=20*f,Ze.intensity=1.6*f,Qe.intensity=1.2*(.9+.1*Math.sin(e*1.3)),Ye.intensity=1.2*f;for(let e of je)e.uI.value=f*1.05;Me.material.opacity=.3*f,Ne.material.opacity=.5*f;let h=x(.4,.47,c),g=x(.46,.56,c),_=x(.58,.7,c),ee=x(.7,.76,c);q.position.set(R+_*1.42,.36000000000000004+g*.72*(1-_)-_*.36000000000000004+Math.sin(_*Math.PI)*.25,z+_*.3),q.rotation.set(0,_*.6,-g*.2*(1-_)),q.updateMatrixWorld(),Z.set(0,.37,0).applyMatrix4(q.matrixWorld),Ae.position.set(Z.x,Z.y+(1-h)*1.4+ee*1.6,Z.z),Ae.visible=h>.001&&ee<.999,Ve.u.uAmount.value=x(.48,.62,c),Ve.u.uTime.value=r?e:1.7,He.u.uAmount.value=1-g,Pe.material.opacity=.2+.05*Math.sin(e*1.3);for(let t of[He,Ue,We,Ge,Ke])t.u.uTime.value=r?e:3.1},async warm(e){let t=e.shadowMap.enabled;e.shadowMap.enabled=!0,Ae.visible=!0,await e.compileAsync(l,p),e.setScissorTest(!0),e.setScissor(0,0,1,1),e.render(l,p),e.setScissorTest(!1),e.shadowMap.enabled=t},render(e){let t=e.shadowMap.enabled,n=e.toneMappingExposure;e.shadowMap.enabled=!0,e.toneMappingExposure=1,e.render(l,p),e.shadowMap.enabled=t,e.toneMappingExposure=n},dispose(){l.traverse(e=>{let t=e;t.geometry?.dispose();let n=t.material;(Array.isArray(n)?n:n?[n]:[]).forEach(e=>{e.map?.dispose(),e.dispose()})})}}}export{F as createKitchen};