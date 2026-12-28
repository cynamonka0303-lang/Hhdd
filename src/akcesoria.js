// Akcesoria 3D: osobny plik z modelami, ale ten sam silnik i to samo światło co aparat. Każda rzecz dolatuje na swoje mocowanie.
import { BufferGeometry, BufferAttribute, Mesh, ShaderMaterial, DataTexture, RGBAFormat, FloatType, NearestFilter, Quaternion, Vector3, GLSL3, BackSide, FrontSide } from 'three';

// skąd rzecz nadlatuje (mm, układ aparatu) i o jaki kąt dokręca się na miejscu
const WJAZD = {
  obiektyw: [0, 0, 210, -1.15], lampa: [0, 150, 0, 0], mikrofon: [0, 140, 0, 0], statyw: [0, -230, 0, 0], uchwyt: [0, -140, 0, 0], pasek: [0, 170, -30, 0], filtr: [0, 0, 150, -5.2], oslona: [0, 0, 170, -1.4],
};
// części obiektywu 18–135, które schodzą z aparatu, gdy wybrany jest sam korpus albo 50 mm; bagnet, lustro i matówka zostają
export const ZOOM = /^(rear_barrel|zoom_ring|mid_barrel|focus_ring|front_barrel|accent_ring|inner_tube|name_ring|lens_g\d|lens_pcb|cell_|is_unit|aperture|blade_|cam_barrel|usm_motor|contacts)/;
const OZ = new Vector3(0, 0, 1);

export class Akcesoria {
  constructor(A, model) {
    this.A = A; this.model = model; const { parts, verts: v, count, index, grupy } = model, n = parts.length, mapa = model.mats.map(k => A.material(k));
    this.dane = new Float32Array(n * 12); const t = this.tex = new DataTexture(this.dane, 3, n, RGBAFormat, FloatType); t.minFilter = t.magFilter = NearestFilter; t.generateMipmaps = false;
    this.stan = parts.map(p => ({ p: new Vector3(...p.loc), q: new Quaternion(), s: 0, ao: 0, blask: 0, znik: 0, tnij: 0 }));
    const aP = new BufferAttribute(new Int16Array(count * 4), 4), aN = new BufferAttribute(new Int16Array(count * 4), 4);
    for (let i = 0, j = 0; i < count; i++, j += 8) { for (let k = 0; k < 4; k++) { aP.array[i * 4 + k] = v[j + k]; aN.array[i * 4 + k] = v[j + 4 + k]; } aN.array[i * 4 + 2] = mapa[v[j + 6]]; }
    const uniforms = { ...A.u, uParts: { value: t } }, material = (wz, side) => new ShaderMaterial({ glslVersion: GLSL3, uniforms, vertexShader: wz.vertexShader, fragmentShader: wz.fragmentShader, side, transparent: wz.transparent, depthWrite: wz.depthWrite, blending: wz.blending, blendEquation: wz.blendEquation, blendSrc: wz.blendSrc, blendDst: wz.blendDst });
    const pelne = material(A.mat, FrontSide), tyl = material(A.mSz.material, BackSide), przod = material(A.mSz2.material, FrontSide);
    const siatka = (scena, [a, c], m, o) => { const g = new BufferGeometry(); g.setAttribute('aPos', aP); g.setAttribute('aNor', aN); g.setIndex(new BufferAttribute(index.subarray(a, a + c), 1)); const s = new Mesh(g, m); s.frustumCulled = false; s.renderOrder = o; s.visible = false; scena.add(s); return s; };
    this.rzeczy = {}; for (const [id, P] of Object.entries(grupy)) {
      const siatki = [P[0], P[1]].filter(p => p[1]).map(p => siatka(A.scena, p, pelne, 0)); if (P[2][1]) siatki.push(siatka(A.szklo, P[2], tyl, 6), siatka(A.szklo, P[2], przod, 7));
      const wlasne = new Set(); for (const [a, c] of P) for (let j = a; j < a + c; j += 3) wlasne.add(v[index[j] * 8 + 3]);
      this.rzeczy[id] = { siatki, czesci: [...wlasne], v: 0, wjazd: WJAZD[id] ?? [0, 120, 0, 0] };
    }
    this.szklane = parts.map(p => /_szklo/.test(p.name));
  }
  /* waga: 0 poza sklepem, 1 w sklepie; każda rzecz ma własny postęp v, od 0 (daleko) do 1 (zamocowana) */
  uloz(waga) {
    let cos = false;
    for (const r of Object.values(this.rzeczy)) {
      const v = Math.min(r.v, 1.2) * waga, jest = v > .004; for (const s of r.siatki) s.visible = jest; if (!jest) continue; cos = true;
      const d = 1 - v, [x, y, z, kat] = r.wjazd; // postęp może na chwilę przekroczyć 1: rzecz dobija do mocowania i wraca
      for (const i of r.czesci) { const s = this.stan[i], loc = this.model.parts[i].loc; s.s = 1; s.ao = this.szklane[i] ? 0 : Math.min(1, Math.max(0, d * 3)); s.q.setFromAxisAngle(OZ, kat * d); s.p.set(loc[0], loc[1], loc[2]).applyQuaternion(s.q); s.p.x += x * d; s.p.y += y * d; s.p.z += z * d; }
    }
    if (cos) { const d = this.dane; this.stan.forEach((s, i) => d.set([s.q.x, s.q.y, s.q.z, s.q.w, s.p.x, s.p.y, s.p.z, s.s, s.ao, s.blask, s.znik, s.tnij], i * 12)); this.tex.needsUpdate = true; }
    return cos;
  }
}
