// Tło: pomarańczowy gradient z ziarnem (bez schodków), smugi światła, cień pod aparatem i wielkie słowa za nim. Do tego drobinki w powietrzu i błysk obiektywu.
import { Mesh, PlaneGeometry, ShaderMaterial, GLSL3, CanvasTexture, LinearFilter, NoColorSpace, Vector2, Vector4, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation, InstancedBufferGeometry, InstancedBufferAttribute } from 'three';
import { plotno } from './tekstury.js';
const SWIEC = { transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneFactor };
export class Tlo {
  constructor(scena) {
    this.u = { uW: { value: new Vector2(1, 1) }, uG: { value: new Vector4(.66, .42, .5, 1) }, uC: { value: 0 }, uJ: { value: 0 }, uN: { value: 0 }, uS: { value: new Vector4(.5, .5, .3, 0) }, uD: { value: new Vector4(.5, .9, .1, 0) }, uDs: { value: 5 } };
    const m = this.m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ glslVersion: GLSL3, uniforms: this.u, depthTest: false, depthWrite: false, vertexShader: 'out vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: /* glsl */`
      precision highp float; in vec2 v; out vec4 k; uniform vec2 uW; uniform vec4 uG, uS, uD; uniform float uC, uJ, uN, uDs;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){
        vec2 p = vec2(v.x, 1.0 - v.y); float as = uW.x / uW.y; vec3 rdz = vec3(0.985, 0.335, 0.008), zar = vec3(0.870, 0.215, 0.012), bur = vec3(0.945, 0.560, 0.045), zlo = vec3(1.0, 0.735, 0.160), cien = vec3(0.735, 0.375, 0.018);
        float bok = smoothstep(0.0, 0.62, p.x * (as > 1.0 ? 1.0 : 0.75) + (as > 1.0 ? 0.0 : 0.12)); vec3 c = mix(rdz, bur, bok * (1.0 - 0.55 * smoothstep(0.35, 1.0, p.y)));
        c = mix(c, zar, smoothstep(0.35, 1.15, p.y) * (0.85 - 0.45 * bok)); c = mix(c, cien, smoothstep(0.72, 1.12, p.x) * 0.72 * (as > 1.0 ? 1.0 : 0.4)); c = mix(c, vec3(0.62, 0.30, 0.02), smoothstep(0.62, 1.2, p.x * 0.8 + p.y * 0.55) * 0.42 * (as > 1.0 ? 1.0 : 0.3));
        vec2 d = (p - uG.xy) * vec2(as, 1.0); float r2 = dot(d, d), g = exp(-r2 / (uG.z * uG.z)); c = mix(c, zlo, g * 0.62 * uG.w); g = exp(-r2 / (uG.z * uG.z * 0.16)); c = mix(c, vec3(1.0, 0.86, 0.36), g * 0.34 * uG.w);
        // smugi światła wpadają z lewej góry i powoli się przesuwają
        vec2 s = (p - vec2(-0.12, -0.30)) * vec2(as, 1.0); float kt = atan(s.y, s.x), sm = sin(kt * 23.0 + uC * 0.050) * sin(kt * 11.0 - uC * 0.031) + 0.45 * sin(kt * 41.0 - uC * 0.043); float smuga = smoothstep(0.05, 1.1, sm) * smoothstep(1.75, 0.25, length(s)); c += vec3(0.060, 0.075, 0.040) * smuga;
        // cień: aparat zasłania światło, więc tło pod nim gaśnie
        vec2 e = (p - uS.xy) * vec2(as, 1.75) / max(uS.z, 0.001); c = mix(c, c * vec3(0.66, 0.42, 0.30), exp(-dot(e, e)) * uS.w);
        // cień na podłodze pod nogami statywu: szeroki i miękki, a w środku ciemniejszy
        vec2 f = (p - uD.xy) * vec2(as, uDs) / max(uD.z, 0.001); float f2 = dot(f, f); c = mix(c, c * vec3(0.52, 0.28, 0.18), (0.62 * exp(-f2 * 0.62) + 0.38 * exp(-f2 * 3.2)) * uD.w);
        // noc przed otwarciem migawki
        vec3 noc = vec3(0.016, 0.007, 0.007) + vec3(0.330, 0.070, 0.006) * exp(-r2 / 0.105) * uG.w * 0.55 + vec3(0.10, 0.035, 0.010) * smuga * 0.5; c = mix(c, noc, uN);
        c = mix(c, vec3(1.0), uJ); k = vec4(c + (h(gl_FragCoord.xy + fract(uC) * 61.0) - 0.5) / 160.0, 1.0);
      }` })); m.frustumCulled = false; m.renderOrder = -10; scena.add(m);
  }
}
/* drobinki w powietrzu: małe są ostre, a te blisko obiektywu rozmywają się w krążki, jak na zdjęciu z otwartą przysłoną */
export class Pyl {
  constructor(scena, ile, blisko, u) {
    let s = 90210 + ile; const l = () => (s = (s * 16807) % 2147483647) / 2147483647, D = new Float32Array(ile * 4); for (let i = 0; i < ile; i++) D.set([l(), l(), blisko ? .72 + .28 * l() : l() * .78, l()], i * 4);
    const g = new InstancedBufferGeometry(), b = new PlaneGeometry(2, 2); g.setIndex(b.index); g.setAttribute('position', b.attributes.position); g.setAttribute('aI', new InstancedBufferAttribute(D, 4)); g.instanceCount = ile;
    this.m = new Mesh(g, new ShaderMaterial({ glslVersion: GLSL3, uniforms: u, ...SWIEC, vertexShader: /* glsl */`
      in vec4 aI; uniform vec2 uW, uMy; uniform float uC, uPrz; out vec2 v; flat out vec4 b;
      void main(){
        float z = aI.z, o = aI.w; vec2 p = vec2(aI.x + sin(uC * (0.07 + 0.10 * o) + o * 40.0) * 0.035 + uMy.x * 0.030 * z, fract(aI.y - uC * (0.004 + 0.010 * z) - uPrz * (0.05 + 0.42 * z * z) + uMy.y * 0.02 * z)) * 1.36 - 0.18;
        float roz = pow(abs(z - 0.30) / 0.70, 1.6), r = mix(1.6, 0.058 * min(uW.x, uW.y) + 12.0, roz) * (0.65 + 0.7 * o); v = position.xy; b = vec4(roz, o, 0.55 + 0.45 * sin(uC * (0.5 + o) + o * 63.0), r);
        gl_Position = vec4(vec2(p.x, 1.0 - p.y) * 2.0 - 1.0 + position.xy * (r + 1.0) / uW * 2.0, 0.0, 1.0);
      }`, fragmentShader: /* glsl */`
      precision highp float; in vec2 v; flat in vec4 b; out vec4 k; uniform float uSila, uN;
      void main(){
        float d = length(v) * (b.w + 1.0) / b.w; if (d > 1.0 + 1.0 / b.w) discard; float brzeg = smoothstep(1.0 + 1.0 / b.w, 1.0 - 1.6 / b.w - 0.05 * b.x, d), krag = 0.55 + 0.45 * smoothstep(0.55, 0.96, d);
        // światło dodaje się do pomarańczu, więc w dzień drobinki mają mniej zieleni: inaczej wychodzą cytrynowe zamiast kremowych
        vec3 cieple = mix(vec3(1.0, 0.45, 0.50), vec3(1.0, 0.72, 0.26), uN), c = mix(cieple, vec3(0.35, 0.95, 1.0), step(0.80, b.y)); float sila = mix(0.85, 0.105, sqrt(b.x)) * b.z * brzeg * mix(1.0, krag, b.x); k = vec4(c * sila * uSila * mix(1.0, 0.75, uN), 0.0);
      }` })); this.m.frustumCulled = false; this.m.renderOrder = blisko ? 20 : -8; scena.add(this.m);
  }
}
/* błysk: poświata i pozioma smuga w miejscu, w którym światło trafia w szkło */
export class Blik {
  constructor(scena) {
    this.u = { uW: { value: new Vector2(1, 1) }, uF: { value: new Vector4(.5, .5, 0, 1) } };
    const m = this.m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ glslVersion: GLSL3, uniforms: this.u, ...SWIEC, vertexShader: 'out vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: /* glsl */`
      precision highp float; in vec2 v; out vec4 k; uniform vec2 uW; uniform vec4 uF;
      void main(){
        vec2 d = (vec2(v.x, 1.0 - v.y) - uF.xy) * uW / (uF.w * min(uW.x, uW.y)); float r = length(d); float sm = exp(-abs(d.y) * 95.0) * exp(-abs(d.x) * 2.1) + 0.35 * exp(-abs(d.y) * 26.0) * exp(-abs(d.x) * 4.5);
        float hal = exp(-r * r * 26.0) + 0.16 * exp(-r * 4.2), ob = exp(-pow((r - 0.40) * 30.0, 2.0)) * 0.05; vec3 c = vec3(0.30, 0.90, 1.0) * sm + vec3(1.0, 0.93, 0.80) * hal + vec3(0.5, 0.8, 1.0) * ob; k = vec4(c * uF.z, 0.0);
      }` })); m.frustumCulled = false; m.renderOrder = 30; m.visible = false; scena.add(m);
  }
  ustaw(x, y, moc, rozmiar = 1) { this.m.visible = moc > .003; this.u.uF.value.set(x, y, moc, rozmiar); }
}
export class Slowo { // napis jako tekstura w rozdzielczości ekranu
  constructor(scena, kol = [[.27, .93, .97], [.60, 1, .98]], o = -5) {
    this.u = { uT: { value: null }, uQ: { value: new Vector4() }, uA: { value: 1 }, uK: { value: new Vector4(-9, 9, 0, 0) }, u1: { value: kol[0] }, u2: { value: kol[1] } };
    this.m = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({ glslVersion: GLSL3, uniforms: this.u, transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
      vertexShader: 'uniform vec4 uQ; out vec2 v; out float x; void main(){ v = position.xy + 0.5; vec2 p = uQ.xy + v * uQ.zw; x = p.x; gl_Position = vec4(p, 0.0, 1.0); }',
      fragmentShader: 'precision highp float; in vec2 v; in float x; out vec4 k; uniform sampler2D uT; uniform float uA; uniform vec4 uK; uniform vec3 u1, u2; void main(){ float a = texture(uT, v).a * uA * smoothstep(uK.x, uK.x + 0.004, x) * smoothstep(uK.y, uK.y - 0.004, x); k = vec4(mix(mix(u1, u2, v.y), vec3(1.0), uK.z * (1.0 - v.x)) * a, a); }' }));
    this.m.frustumCulled = false; this.m.renderOrder = o; this.m.visible = false; scena.add(this.m);
  }
  napis(txt, px, dpr, obrys = .035) { // px: wielkość kroju w px CSS
    const c = plotno(4, 4), x = c.getContext('2d'), f = `400 ${px * dpr}px Righteous`; x.font = f; x.letterSpacing = `${px * dpr * .02}px`; const m = x.measureText(txt), z = Math.ceil(px * dpr * .06) + 2; const w = Math.ceil(m.actualBoundingBoxRight + m.actualBoundingBoxLeft) + 2 * z, h = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) + 2 * z; c.width = w; c.height = h;
    x.font = f; x.letterSpacing = `${px * dpr * .02}px`; x.fillStyle = x.strokeStyle = '#fff'; x.lineJoin = 'round'; x.lineWidth = px * dpr * obrys; const ax = z + m.actualBoundingBoxLeft, ay = z + m.actualBoundingBoxAscent; x.fillText(txt, ax, ay); if (obrys) x.strokeText(txt, ax, ay);
    this.u.uT.value?.dispose(); const t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.generateMipmaps = false; t.minFilter = LinearFilter; this.u.uT.value = t; this.sw = w / dpr; this.sh = h / dpr; this.z = z / dpr; this.podst = ay / dpr;
  }
  poloz(x, y, W, H) { this.u.uQ.value.set(x / W * 2 - 1, 1 - (y + this.sh) / H * 2, this.sw / W * 2, this.sh / H * 2); }
}
