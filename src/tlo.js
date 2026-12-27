// Tło: pomarańczowy gradient z ziarnem (bez schodków) i wielkie słowa za aparatem
import { Mesh, PlaneGeometry, ShaderMaterial, GLSL3, CanvasTexture, LinearFilter, NoColorSpace, Vector2, Vector4, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation } from 'three';
import { plotno } from './tekstury.js';
export class Tlo {
  constructor(scena) {
    this.u = { uW: { value: new Vector2(1, 1) }, uG: { value: new Vector4(.66, .42, .5, 1) }, uC: { value: 0 }, uJ: { value: 0 } };
    const m = this.m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ glslVersion: GLSL3, uniforms: this.u, depthTest: false, depthWrite: false, vertexShader: 'out vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: /* glsl */`
      precision highp float; in vec2 v; out vec4 k; uniform vec2 uW; uniform vec4 uG; uniform float uC, uJ;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){
        vec2 p = vec2(v.x, 1.0 - v.y); float as = uW.x / uW.y; vec3 rdz = vec3(0.985, 0.335, 0.008), zar = vec3(0.870, 0.215, 0.012), bur = vec3(0.945, 0.560, 0.045), zlo = vec3(1.0, 0.735, 0.160), cien = vec3(0.735, 0.375, 0.018);
        float bok = smoothstep(0.0, 0.62, p.x * (as > 1.0 ? 1.0 : 0.75) + (as > 1.0 ? 0.0 : 0.12)); vec3 c = mix(rdz, bur, bok * (1.0 - 0.55 * smoothstep(0.35, 1.0, p.y)));
        c = mix(c, zar, smoothstep(0.35, 1.15, p.y) * (0.85 - 0.45 * bok)); c = mix(c, cien, smoothstep(0.72, 1.12, p.x) * 0.72 * (as > 1.0 ? 1.0 : 0.4)); c = mix(c, vec3(0.62, 0.30, 0.02), smoothstep(0.62, 1.2, p.x * 0.8 + p.y * 0.55) * 0.42 * (as > 1.0 ? 1.0 : 0.3));
        vec2 d = (p - uG.xy) * vec2(as, 1.0); float g = exp(-dot(d, d) / (uG.z * uG.z)); c = mix(c, zlo, g * 0.62 * uG.w); g = exp(-dot(d, d) / (uG.z * uG.z * 0.16)); c = mix(c, vec3(1.0, 0.86, 0.36), g * 0.34 * uG.w);
        c = mix(c, vec3(1.0), uJ); k = vec4(c + (h(gl_FragCoord.xy + fract(uC) * 61.0) - 0.5) / 160.0, 1.0);
      }` })); m.frustumCulled = false; m.renderOrder = -10; scena.add(m);
  }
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
