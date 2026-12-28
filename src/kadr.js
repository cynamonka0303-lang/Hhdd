// Kadr: liczy, ile miejsca na ekranie naprawdę zajmuje aparat w danej pozie, i tak dobiera skalę oraz środek, żeby zmieścił się cały.
import { Quaternion, Vector3 } from 'three';

const OX = new Vector3(1, 0, 0), OY = new Vector3(0, 1, 0), OZ = new Vector3(0, 0, 1), RAD = Math.PI / 180, V = new Vector3();
export const kat = (ky, kp, kr, q = new Quaternion()) => q.setFromAxisAngle(OZ, kr * RAD).multiply(new Quaternion().setFromAxisAngle(OX, kp * RAD)).multiply(new Quaternion().setFromAxisAngle(OY, ky * RAD));

/* najdalej wysunięte punkty każdej części w 26 kierunkach: tyle wystarcza, żeby znać jej obrys pod dowolnym kątem */
const K = []; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) if (x || y || z) K.push([x, y, z]);
export function skrajne(model) {
  const { verts: v, count, parts } = model, n = K.length, naj = new Float32Array(parts.length * n).fill(-1e9), kto = new Int32Array(parts.length * n).fill(-1);
  for (let i = 0; i < count; i += 2) { const j = i * 8, x = v[j], y = v[j + 1], z = v[j + 2], o = v[j + 3] * n; for (let k = 0; k < n; k++) { const d = K[k][0] * x + K[k][1] * y + K[k][2] * z; if (d > naj[o + k]) { naj[o + k] = d; kto[o + k] = j; } } }
  return parts.map((_, p) => [...new Set(kto.subarray(p * n, p * n + n))].filter(j => j >= 0).map(j => [v[j] / 64, v[j + 1] / 64, v[j + 2] / 64]));
}

/* zbiera punkty wszystkich widocznych części w układzie aparatu */
export function chmura(zestawy) {
  const w = [];
  for (const { punkty, stan, parts } of zestawy) for (let i = 0; i < parts.length; i++) {
    const s = stan[i]; if (s.s < .5 || parts[i].name === 'filler') continue;
    for (const p of punkty[i]) { V.set(p[0], p[1], p[2]).multiplyScalar(s.s).applyQuaternion(s.q).add(s.p); w.push(V.x, V.y, V.z); }
  }
  return w;
}
export function pudelko(punkty) { const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let i = 0; i < punkty.length; i++) { const k = i % 3; if (punkty[i] < a[k]) a[k] = punkty[i]; if (punkty[i] > b[k]) b[k] = punkty[i]; } return { a, b, srodek: a.map((v, k) => (v + b[k]) / 2), promien: Math.hypot(...a.map((v, k) => b[k] - v)) / 2 }; }

/* q: obrót, f: punkt zaczepienia (mm), pole: prostokąt na ekranie. Zwraca położenie punktu f i skalę, przy których obrys wypełnia pole, oraz szerokość tego obrysu */
export function zmiesc({ w, h, tan }, punkty, q, f, pole) {
  const n = punkty.length / 3, P = new Float32Array(n * 3), e = new Vector3(...f).applyQuaternion(q); for (let i = 0; i < n; i++) { V.set(punkty[i * 3], punkty[i * 3 + 1], punkty[i * 3 + 2]).applyQuaternion(q).sub(e); P[i * 3] = V.x; P[i * 3 + 1] = V.y; P[i * 3 + 2] = V.z; }
  let x = pole.x + pole.w / 2, y = pole.y + pole.h / 2, s = 1, szer = 0; const m = h / (2 * tan);
  for (let krok = 0; krok < 7; krok++) {
    const D = m / s, ux = (x - w / 2) / s, uy = (h / 2 - y) / s; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < n; i++) { const z = Math.max(20, D - P[i * 3 + 2]), a = w / 2 + (P[i * 3] + ux) * m / z, b = h / 2 - (P[i * 3 + 1] + uy) * m / z; if (a < x0) x0 = a; if (a > x1) x1 = a; if (b < y0) y0 = b; if (b > y1) y1 = b; }
    const k = Math.min(pole.w / (x1 - x0), pole.h / (y1 - y0)); s *= k; szer = (x1 - x0) * k; x = pole.x + pole.w / 2 + (x - (x0 + x1) / 2) * k; y = pole.y + pole.h / 2 + (y - (y0 + y1) / 2) * k;
  }
  return { x, y, s, szer };
}
