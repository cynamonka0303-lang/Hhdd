// Silnik: cały aparat w jednym wywołaniu rysowania, części poruszane przez teksturę z pozycjami.
import { WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, BufferAttribute, Mesh, ShaderMaterial, DataTexture, RGBAFormat, FloatType, NearestFilter, Matrix3, Quaternion, Vector2, Vector3, Vector4, PMREMGenerator, SphereGeometry, BackSide, FrontSide, DoubleSide, GLSL3, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation, NoToneMapping, LinearSRGBColorSpace } from 'three';
import { SWIATLO, WSPOLNE, TON } from './swiatlo.js';
import { faktura, druk, gorny } from './tekstury.js';

const lin = h => [16, 8, 0].map(s => { const c = ((h >> s) & 255) / 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; });
// kolor, szorstkość, metal, wzór (1 skóra, 2 ziarno, 3 płytka drukowana), siła wzoru, świecenie
const M = {
  plastic: [[.0055, .0065, .0075], .335, 0, 2, .30, 0], gloss: [[.002, .0025, .0035], .13, 0, 0, 0, 0], rubber: [[.011, .0115, .012], .56, 0, 1, .85, 0], ribbed: [[.0075, .008, .0085], .44, 0, 2, .30, 0],
  steel: [[.50, .52, .54], .24, 1, 0, 0, 0], chrome: [[.72, .74, .76], .10, 1, 0, 0, 0], gun: [[.050, .055, .060], .27, .85, 0, 0, 0], alu: [[.30, .32, .34], .38, 1, 2, .25, 0], brass: [[.72, .42, .12], .27, 1, 0, 0, 0],
  copper: [[.78, .27, .09], .30, 1, 0, 0, 0], gold: [[1, .62, .16], .20, 1, 0, 0, 0], pcb: [[.004, .085, .036], .34, 0, 3, 1, 0], chip: [[.010, .010, .011], .42, 0, 0, 0, 0], ink: [[.72, .90, .92], .5, 0, 0, 0, .62],
  accent: [lin(0xff4a08), .30, 0, 0, 0, .10], glass: [[.4, .8, .9], .02, 0, 0, 0, 0], prism: [[.5, .9, 1], .02, 0, 0, 0, 0], mirror: [[.86, .92, .94], .025, 1, 0, 0, 0], kapton: [[.55, .12, .008], .26, 0, 0, 0, 0],
  white: [[.62, .66, .66], .42, 0, 0, 0, 0], grey: [[.075, .08, .085], .45, 0, 0, 0, 0], label: [lin(0x18b4dc), .36, 0, 0, 0, .06], screen: [[.002, .003, .004], .05, 0, 0, 0, 0], lcd: [[.3, .4, .38], .22, 0, 0, 0, 0],
  sensor: [[.01, .01, .02], .06, 0, 0, 0, 0], black: [[.0045, .005, .0055], .46, 0, 0, 0, 0], amber: [[.9, .16, .01], .08, 0, 0, 0, .35], battery: [[.030, .033, .038], .42, 0, 2, .2, 0],
  rubber2: [[.0095, .010, .0105], .54, 0, 2, .30, 0], chrome2: [[.80, .86, .88], .17, 1, 0, 0, .10],
};
// studio można obrócić wokół aparatu: światło przesuwa się wtedy po metalu i szkle
const OBROT = /* glsl */`uniform float uSw; vec3 swo(vec3 d){ float c = cos(uSw), s = sin(uSw); return vec3(c * d.x + s * d.z, d.y, c * d.z - s * d.x); }
`;
const VERT = /* glsl */`
in vec4 aPos; in vec4 aNor; uniform highp sampler2D uParts; uniform mat3 uR; uniform vec3 uP;
out vec3 vP; out vec3 vN; out vec3 vL; out vec3 vLN; out vec3 vB; out vec2 vAO; flat out int vM; flat out vec4 vQ; flat out vec4 vX;
${WSPOLNE}
void main(){
  int id = int(aPos.w + 0.5); vec4 q = texelFetch(uParts, ivec2(0, id), 0), t = texelFetch(uParts, ivec2(1, id), 0); vX = texelFetch(uParts, ivec2(2, id), 0); vQ = q; vM = int(aNor.z + 0.5);
  vL = aPos.xyz / 64.0; vLN = oct(aNor.xy / 2047.0); vB = qrot(q, vL * t.w) + t.xyz; vP = uR * vB + uP; vN = uR * qrot(q, vLN);
  float o = aNor.w + 32768.0, a = floor(o / 256.0); vAO = vec2(a, o - a * 256.0) / 255.0; gl_Position = projectionMatrix * vec4(vP, 1.0);
}`;
const WYTNIJ = /* glsl */`
#ifdef WYTNIJ
  if (vX.w > 0.5) {
    float ang = atan(vB.y, vB.x) - uCut.x; ang = mod(ang, 6.2831853); if (ang < uCut.y && vB.z > uCut.z) discard;
    float kr = uWipe.x; if (kr < 900.0) { float e = length(vB.xy) - kr; if (e > 0.0) discard; krawedz = smoothstep(-2.4, 0.0, e); }
  }
#endif`;
const FRAG = /* glsl */`
precision highp float; precision highp int;
in vec3 vP; in vec3 vN; in vec3 vL; in vec3 vLN; in vec3 vB; in vec2 vAO; flat in int vM; flat in vec4 vQ; flat in vec4 vX; out vec4 kolor;
uniform mat3 uR; uniform samplerCube uEnv; uniform vec4 uA[40]; uniform vec4 uB[40]; uniform sampler2D uFak, uDruk, uLcd, uEkA, uEkB; uniform vec4 uEk; uniform vec4 uMat; uniform float uExp; uniform vec4 uCut, uWipe; uniform float uCzas;
${WSPOLNE}${TON}${OBROT}
float mip(float r){ return 5.0 * r * (2.0 - r); }
vec4 pr(sampler2D s, vec2 uv, vec2 a, vec2 b){ return textureGrad(s, uv, a, b); }
vec3 widmo(float x){ x = fract(x); return clamp(vec3(abs(x * 6.0 - 3.0) - 1.0, 2.0 - abs(x * 6.0 - 2.0), 2.0 - abs(x * 6.0 - 4.0)), 0.0, 1.0); }
void main(){
  float krawedz = 0.0;
  ${WYTNIJ}
  vec4 A = uA[vM], B = uB[vM]; vec3 baza = A.rgb; float r = A.a, met = B.x; int wz = int(B.y + 0.5); vec3 swiec = baza * B.w;
  vec3 V = normalize(-vP), Ng = normalize(vN); bool tyl = !gl_FrontFacing; if (tyl) Ng = -Ng; vec3 N = Ng; float ao = mix(vAO.x, vAO.y, clamp(vX.x, 0.0, 1.0));
  vec3 dx = dFdx(vL), dy = dFdy(vL);
  if (wz == 1 || wz == 2) {
    float sk = wz == 1 ? 1.0 / 15.0 : 1.0 / 21.0; vec3 n = normalize(vLN), w = pow(abs(n), vec3(5.0)); w /= w.x + w.y + w.z; vec3 g = vec3(0.0), l = vL * sk; vec4 s;
    if (w.z > 0.03) { s = pr(uFak, l.xy, dx.xy * sk, dy.xy * sk) * 2.0 - 1.0; g += w.z * vec3(wz == 1 ? s.xy : s.zw, 0.0); }
    if (w.x > 0.03) { s = pr(uFak, l.zy, dx.zy * sk, dy.zy * sk) * 2.0 - 1.0; vec2 a = wz == 1 ? s.xy : s.zw; g += w.x * vec3(0.0, a.y, a.x); }
    if (w.y > 0.03) { s = pr(uFak, l.xz, dx.xz * sk, dy.xz * sk) * 2.0 - 1.0; vec2 a = wz == 1 ? s.xy : s.zw; g += w.y * vec3(a.x, 0.0, a.y); }
    float px = max(length(dx), length(dy)) * sk * 512.0, dal = smoothstep(1.5, wz == 1 ? 26.0 : 9.0, px); g -= n * dot(g, n); N = normalize(N - uR * qrot(vQ, g) * B.z * (tyl ? -1.0 : 1.0)); r = min(0.95, sqrt(r * r + dal * B.z * (wz == 1 ? 0.16 : 0.05)));
  } else if (wz == 3) {
    vec3 n = abs(vLN); vec2 uv, a, b; if (n.z > n.x && n.z > n.y) { uv = vL.xy; a = dx.xy; b = dy.xy; } else if (n.y > n.x) { uv = vL.xz; a = dx.xz; b = dy.xz; } else { uv = vL.yz; a = dx.yz; b = dy.yz; }
    vec3 d = pr(uDruk, uv / 46.0, a / 46.0, b / 46.0).rgb; baza = mix(baza, vec3(0.010, 0.19, 0.075), min(1.0, d.r * 1.35)); baza = mix(baza, vec3(0.95, 0.60, 0.16), d.g); met = mix(met, 1.0, d.g); r = mix(r, 0.26, d.g); baza = mix(baza, vec3(0.62, 0.78, 0.74), d.b * 0.85);
  }
  if (vM == ${'ID_EKRAN'}) {
    vec2 uv = vec2((vL.x + 38.0) / 63.6 + 0.5, vL.y / 42.6 + 0.5); vec3 a = texture(uEkA, uv).rgb, b = texture(uEkB, uv).rgb; swiec = mix(a, b, uEk.x) * uEk.y; ao = 1.0;
  } else if (vM == ${'ID_LCD'}) { baza = texture(uLcd, vec2(0.5 - vL.x / 29.96, vL.z / 17.56 + 0.5)).rgb; swiec = baza * 0.42; baza *= 0.6; r = 0.10;
  } else if (vM == ${'ID_MATRYCA'}) {
    vec2 uv = vec2(vL.x / 32.8 + 0.5, vL.y / 22.8 + 0.5); vec3 H = normalize(V + normalize(vec3(-0.45, 0.62, 0.62))); vec3 T = uR * qrot(vQ, vec3(1.0, 0.0, 0.0)), Bt = uR * qrot(vQ, vec3(0.0, 1.0, 0.0));
    float s1 = dot(H, T), s2 = dot(H, Bt); vec3 tecza = widmo(0.60 + s1 * 1.5 + s2 * 0.55 + (uv.x - 0.5) * 0.30 - (uv.y - 0.5) * 0.18); float moc = exp(-3.0 * dot(vec2(s1, s2), vec2(s1, s2)));
    vec3 b2 = mix(vec3(0.05, 0.12, 0.42), vec3(0.30, 0.10, 0.45), uv.x + uv.y * 0.4 - 0.2); swiec = b2 * (0.32 + 0.5 * uv.y) + tecza * tecza * moc * 0.55;
    if (uMat.x > 0.001) { vec2 sz = vec2(96.0, 64.0), c = floor(uv * sz), f = fract(uv * sz); vec3 o = texture(uEkA, (c + 0.5) / sz).rgb; vec2 p = mod(c, 2.0); vec3 fil = p.x + p.y < 0.5 ? vec3(1.0, 0.05, 0.05) : (p.x + p.y > 1.5 ? vec3(0.08, 0.15, 1.0) : vec3(0.05, 1.0, 0.1)); float kr = smoothstep(0.0, 0.12, min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)));
      vec3 mo = mix(o * fil * 2.2 * kr, texture(uEkA, uv).rgb * 1.1, uMat.y); swiec = mix(swiec, mo, uMat.x); }
  }
  float nv = clamp(dot(N, V), 0.02, 1.0); vec3 F0 = mix(vec3(0.045), baza, met), R = reflect(-V, N); float hor = clamp(1.0 + 1.6 * dot(R, Ng), 0.0, 1.0); R = normalize(mix(R, N, r * r * r * r));
  vec3 irr = textureLod(uEnv, swo(N), 5.0).rgb, rad = textureLod(uEnv, swo(R), mip(r)).rgb; vec2 d = dfg(nv, r); float so = clamp(pow(nv + ao, exp2(-16.0 * r - 1.0)) - 1.0 + ao, 0.0, 1.0) * hor * hor;
  vec3 c = baza * (1.0 - met) * irr * ao + rad * (F0 * d.x + d.y) * so + swiec * mix(0.55, 1.0, ao);
  if (vX.y > 0.0) c += vec3(0.10, 0.75, 0.90) * vX.y * (0.12 + 1.5 * pow(1.0 - nv, 2.5)); else c *= 1.0 + vX.y;
  #ifdef WYTNIJ
  if (tyl && uCut.y > 0.01 && vX.w > 0.5) c = mix(vec3(0.85, 0.13, 0.006), vec3(1.0, 0.30, 0.02), nv) * (0.30 + 0.75 * nv) * mix(0.45, 1.0, ao);
  c += vec3(0.35, 0.95, 1.0) * krawedz * 2.0;
  #endif
  kolor = vec4(srgb(ton(c * uExp)), 1.0);
}`;
const SZKLO = /* glsl */`
precision highp float; precision highp int;
in vec3 vP; in vec3 vN; in vec3 vL; in vec3 vLN; in vec3 vB; in vec2 vAO; flat in int vM; flat in vec4 vQ; flat in vec4 vX; out vec4 kolor; uniform mat3 uR; uniform float uExp; uniform vec4 uCut, uWipe;
${WSPOLNE}${TON}${SWIATLO}${OBROT}
void main(){
  float krawedz = 0.0; if (vX.z > 0.999) discard;
  vec3 V = normalize(-vP), N = normalize(vN); if (!gl_FrontFacing) N = -N; float nv = clamp(dot(N, V), 0.0, 1.0), luz = clamp(vX.x, 0.0, 1.0), F = mix(0.0012, 0.030, luz) + 0.96 * pow(1.0 - nv, 5.0) * mix(0.08, 1.0, luz);
  vec3 p = mix(vec3(0.25, 0.85, 1.0), vec3(0.62, 0.42, 1.0), smoothstep(0.55, 0.98, nv)); vec3 s = studio(swo(reflect(-V, N))) * (F * mix(p, vec3(1.0), 0.45) + p * mix(0.0004, 0.02, luz));
  // rozsunięte soczewki łapią światło studia i świecą chłodnym błękitem
  float br = pow(1.0 - nv, 2.2); vec3 cialo = mix(vec3(0.10, 0.50, 0.66), vec3(0.62, 0.95, 1.0), br) * (0.25 + 0.75 * smoothstep(-0.8, 0.9, N.y * 0.6 - N.x * 0.5));
  float a = mix(0.03 + 0.20 * br, 0.26 + 0.52 * br, luz) * (gl_FrontFacing ? 1.0 : 0.6); vec3 c = srgb(ton((s + cialo * a * mix(0.25, 1.15, luz)) * uExp)); float g = 1.0 - clamp(vX.z, 0.0, 1.0); kolor = vec4(c * g, clamp(a + F * 0.35, 0.0, 1.0) * g);
}`;
// Przednia soczewka: osiem wirtualnych powierzchni, każda z własną powłoką, odbija te same softboksy
const PRZOD = /* glsl */`
precision highp float; precision highp int;
in vec3 vP; in vec3 vN; in vec3 vL; in vec3 vLN; in vec3 vB; in vec2 vAO; flat in int vM; flat in vec4 vQ; flat in vec4 vX; out vec4 kolor; uniform mat3 uR; uniform float uExp; uniform vec4 uPow[8], uPok[8]; uniform float uBlask;
${WSPOLNE}${TON}${SWIATLO}${OBROT}
vec3 doSw(vec3 v){ return swo(uR * qrot(vQ, v)); }
void main(){
  if (vX.z > 0.999) discard;
  vec3 V = normalize(-vP), N = normalize(vN); if (!gl_FrontFacing) N = -N; float nv = clamp(dot(N, V), 0.0, 1.0), F = 0.04 + 0.96 * pow(1.0 - nv, 5.0), luz = clamp(vX.x, 0.0, 1.0);
  vec4 qi = vec4(-vQ.xyz, vQ.w); vec3 rd = qrot(qi, transpose(uR) * -V), n0 = normalize(vLN); vec3 rf = refract(rd, n0, 1.0 / 1.35); if (dot(rf, rf) < 0.1 || rf.z > -0.05) rf = rd;
  vec3 s = studio(doSw(reflect(rd, n0))) * (vec3(0.004, 0.012, 0.014) + (F - 0.032) * 0.85);
  if (gl_FrontFacing) for (int k = 0; k < 8; k++) {
    vec4 q = uPow[k]; float t = (q.x - vL.z) / min(rf.z, -0.05); vec2 h = vL.xy + rf.xy * t; float rr = length(h), m = smoothstep(q.z, q.z * 0.955, rr); if (m <= 0.0) continue;
    vec3 n = normalize(vec3(h * q.y, 1.0)); s += studio(doSw(reflect(rf, n))) * uPok[k].rgb * uPok[k].a * 0.62 * m * (0.55 + 0.45 * smoothstep(0.0, q.z, rr));
  }
  float rl = length(vL.xy) / 27.1; float br = pow(1.0 - nv, 2.0); float pier = smoothstep(0.93, 0.90, rl) * smoothstep(0.66, 0.90, rl) + 0.55 * smoothstep(0.62, 0.60, rl) * smoothstep(0.42, 0.60, rl) + 0.35 * smoothstep(0.40, 0.385, rl) * smoothstep(0.24, 0.385, rl);
  vec3 kop = mix(vec3(0.002, 0.016, 0.024), vec3(0.008, 0.110, 0.140), smoothstep(-24.0, 22.0, -vL.y * 0.9 + vL.x * 0.7)) * (0.18 + 0.82 * pier);
  s += kop * uBlask; float a = mix(0.34 + 0.22 * smoothstep(0.55, 1.0, rl), 0.30 + 0.5 * br, luz); s += vec3(0.35, 0.80, 0.95) * a * 0.55 * luz;
  float g = 1.0 - clamp(vX.z, 0.0, 1.0); kolor = vec4(srgb(ton(s * uExp)) * g, a * g);
}`;
const POW = [ // głębokość, krzywizna, promień apertury, kolor powłoki, siła odbicia
  [-3.5, -1 / 95, 26.4, [.03, .62, .80], .010], [-9, 1 / 36, 25, [.10, .90, .72], .022], [-13, -1 / 29, 23.5, [.08, .50, .95], .020], [-20, 1 / 21, 17, [.62, .34, 1], .026], [-24, -1 / 19, 15, [.12, .95, .55], .022], [-31, 1 / 23, 13.2, [1, .48, .16], .020], [-34, -1 / 16, 12.6, [.14, .55, 1], .034], [-52, 1 / 13, 9.5, [.45, .95, 1], .040],
];
export const KAM = { fov: 30 };
export class Aparat {
  constructor(canvas, model, { dpr = 2 } = {}) {
    this.model = model; const r = this.r = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false }); r.toneMapping = NoToneMapping; r.outputColorSpace = LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = true; this.dpr = dpr;
    this.cam = new PerspectiveCamera(30, 1, 8, 6000); this.tlo = new Scene(); this.scena = new Scene(); this.szklo = new Scene(); this.przod = new Scene();
    const n = model.parts.length; this.dane = new Float32Array(n * 12); const t = this.tex = new DataTexture(this.dane, 3, n, RGBAFormat, FloatType); t.minFilter = t.magFilter = NearestFilter; t.generateMipmaps = false;
    this.stan = model.parts.map(p => ({ p: new Vector3(...p.loc), q: new Quaternion(), s: 1, ao: 0, blask: 0, znik: 0, tnij: 0 }));
    // światło
    const pm = new PMREMGenerator(r), es = new Scene(); es.add(new Mesh(new SphereGeometry(50, 48, 32), new ShaderMaterial({ side: BackSide, depthWrite: false, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: `varying vec3 d; ${SWIATLO} void main(){ gl_FragColor = vec4(studio(normalize(d)), 1.0); }` })));
    this.env = pm.fromScene(es, 0.012, .1, 100, { size: 256 }); pm.dispose();
    const id = k => model.mats.indexOf(k), wst = s => s.replace('ID_EKRAN', id('screen')).replace('ID_LCD', id('lcd')).replace('ID_MATRYCA', id('sensor'));
    const uA = [], uB = []; for (let i = 0; i < 40; i++) { const m = M[model.mats[i]] || M.plastic; uA.push(new Vector4(...m[0], m[1])); uB.push(new Vector4(m[2], m[3], m[4], m[5])); }
    this.lcd = gorny();
    this.u = { uParts: { value: t }, uR: { value: new Matrix3() }, uP: { value: new Vector3(0, 0, -500) }, uEnv: { value: this.env.texture }, uA: { value: uA }, uB: { value: uB }, uFak: { value: faktura() }, uDruk: { value: druk() }, uLcd: { value: this.lcd }, uEkA: { value: null }, uEkB: { value: null }, uEk: { value: new Vector4(0, 1.1, 0, 0) }, uMat: { value: new Vector4() }, uExp: { value: 1.0 }, uSw: { value: 0 }, uCut: { value: new Vector4(0, 0, 17, 0) }, uWipe: { value: new Vector4(999, 0, 0, 0) }, uCzas: { value: 0 }, uBlask: { value: 1 }, uPow: { value: POW.map(p => new Vector4(p[0], p[1], p[2], 0)) }, uPok: { value: POW.map(p => new Vector4(...p[3], p[4])) } };
    const baza = { glslVersion: GLSL3, uniforms: this.u, vertexShader: VERT }, mie = { transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor };
    this.mat = new ShaderMaterial({ ...baza, fragmentShader: wst(FRAG), side: FrontSide }); this.matCut = new ShaderMaterial({ ...baza, fragmentShader: wst(FRAG), side: DoubleSide, defines: { WYTNIJ: 1 } });
    const aP = new BufferAttribute(new Int16Array(model.count * 4), 4), aN = new BufferAttribute(new Int16Array(model.count * 4), 4), v = model.verts; for (let i = 0, j = 0; i < model.count; i++, j += 8) { for (let k = 0; k < 4; k++) { aP.array[i * 4 + k] = v[j + k]; aN.array[i * 4 + k] = v[j + 4 + k]; } } model.pos = aP.array;
    const geo = (a, c) => { const g = new BufferGeometry(); g.setAttribute('aPos', aP); g.setAttribute('aNor', aN); g.setIndex(new BufferAttribute(model.index.subarray(a, a + c), 1)); return g; };
    const [p0, p1, p2, p3] = model.pass, dodaj = (s, g, m, o = 0) => { const q = new Mesh(g, m); q.frustumCulled = false; q.renderOrder = o; s.add(q); return q; };
    this.gZew = geo(p0[0], p0[1]); this.gWew = geo(p1[0], p1[1]); this.zew = dodaj(this.scena, this.gZew, this.mat); this.wew = dodaj(this.scena, this.gWew, this.mat, 1);
    const gS = geo(p2[0], p2[1]), gP = geo(p3[0], p3[1]); this.mSz = dodaj(this.szklo, gS, new ShaderMaterial({ ...baza, ...mie, fragmentShader: SZKLO, side: BackSide }), 2); this.mSz2 = dodaj(this.szklo, gS, new ShaderMaterial({ ...baza, ...mie, fragmentShader: SZKLO, side: FrontSide }), 3); this.mPr = dodaj(this.szklo, gP, new ShaderMaterial({ ...baza, ...mie, fragmentShader: PRZOD, side: FrontSide }), 4);
    this.gleb = model.parts.filter(p => /^(cell_|is_unit|aperture|blade_|cam_barrel|usm|lens_pcb|lens_mount|rear_|mirror|focus_screen)/.test(p.name)).map(p => p.id);
    this.qC = new Quaternion(); this.w = 1; this.h = 1; this.obrot = new Quaternion(); this._v = new Vector3();
  }
  material(k) { // numer materiału we wspólnej tablicy; nieznany jeszcze modelowi dopisujemy na końcu
    const { mats } = this.model; let i = mats.indexOf(k); if (i < 0) { i = mats.push(k) - 1; const m = M[k] || M.plastic; this.u.uA.value[i].set(...m[0], m[1]); this.u.uB.value[i].set(m[2], m[3], m[4], m[5]); } return i;
  }
  rozmiar(w, h, fov) { this.w = w; this.h = h; this.r.setPixelRatio(this.dpr); this.r.setSize(w, h, false); this.cam.fov = fov; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.tan = Math.tan(fov * Math.PI / 360); }
  // punkt f (mm, układ aparatu) ma trafić w piksel (x, y), a skala wynosi `skala` px/mm
  ustaw(q, f, x, y, skala) {
    const D = this.h / skala / (2 * this.tan), k = 2 * this.tan * D / this.h, m = this.u.uR.value, e = this._v.set(f[0], f[1], f[2]).applyQuaternion(q); const { x: a, y: b, z: c, w: d } = q;
    m.set(1 - 2 * (b * b + c * c), 2 * (a * b - c * d), 2 * (a * c + b * d), 2 * (a * b + c * d), 1 - 2 * (a * a + c * c), 2 * (b * c - a * d), 2 * (a * c - b * d), 2 * (b * c + a * d), 1 - 2 * (a * a + b * b));
    this.u.uP.value.set((x - this.w / 2) * k - e.x, (this.h / 2 - y) * k - e.y, -D - e.z); this.obrot.copy(q); this.D = D;
  }
  rzut(b, out = new Vector3()) { out.set(b.x ?? b[0], b.y ?? b[1], b.z ?? b[2]).applyQuaternion(this.obrot).add(this.u.uP.value); const z = -out.z, k = this.h / (2 * this.tan * z); return out.set(this.w / 2 + out.x * k, this.h / 2 - out.y * k, z); }
  rysuj({ wnetrze = false, ciecie = false, widac = true } = {}) {
    const d = this.dane; for (let i = 0, o = 0; i < this.stan.length; i++, o += 12) { const s = this.stan[i]; d[o] = s.q.x; d[o + 1] = s.q.y; d[o + 2] = s.q.z; d[o + 3] = s.q.w; d[o + 4] = s.p.x; d[o + 5] = s.p.y; d[o + 6] = s.p.z; d[o + 7] = s.s; d[o + 8] = s.ao; d[o + 9] = s.blask; d[o + 10] = s.znik; d[o + 11] = s.tnij; } this.tex.needsUpdate = true;
    this.wew.visible = wnetrze; this.zew.material = this.wew.material = ciecie ? this.matCut : this.mat; const r = this.r; r.clear(); r.render(this.tlo, this.cam); if (widac) { r.render(this.scena, this.cam); r.render(this.szklo, this.cam); } r.render(this.przod, this.cam); // aparat przewinięty poza ekran nie kosztuje nic
  }
}
