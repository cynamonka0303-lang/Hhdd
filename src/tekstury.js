// Tekstury proceduralne: skóra gripu i ziarno plastiku (nachylenia), druk na płytkach, wyświetlacze
import { DataTexture, CanvasTexture, RGBAFormat, UnsignedByteType, RepeatWrapping, LinearMipmapLinearFilter, LinearFilter, SRGBColorSpace, NoColorSpace } from 'three';
const los = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export function faktura(N = 512) {
  const r = los(77), H = new Float32Array(N * N), G = new Float32Array(N * N);
  // skóra: komórki Voronoia, rowek tam, gdzie dwie najbliższe są równie daleko
  const C = 13, pts = []; for (let y = 0; y < C; y++) for (let x = 0; x < C; x++) pts.push([(x + .5 + (r() - .5) * .92) / C, (y + .5 + (r() - .5) * .92) / C, .75 + r() * .5]);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const u = (i + .5) / N, v = (j + .5) / N, cx = Math.floor(u * C), cy = Math.floor(v * C); let a = 9, b = 9, h = 1;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const p = pts[((cy + dy + C) % C) * C + (cx + dx + C) % C]; let ex = Math.abs(p[0] - u), ey = Math.abs(p[1] - v); if (ex > .5) ex = 1 - ex; if (ey > .5) ey = 1 - ey;
      const d = Math.hypot(ex, ey) * C; if (d < a) { b = a; a = d; h = p[2]; } else if (d < b) b = d;
    }
    let e = Math.min(1, (b - a) / .42); e = e * e * (3 - 2 * e); H[j * N + i] = e * h * (1 - .35 * a * a);
  }
  // ziarno: rozmyty szum
  let W = new Float32Array(N * N); for (let i = 0; i < N * N; i++) W[i] = r();
  const K = [.06, .24, .4, .24, .06]; for (let pass = 0; pass < 2; pass++) { const T = new Float32Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0; for (let k = -2; k <= 2; k++) s += K[k + 2] * (pass ? W[((j + k + N) % N) * N + i] : W[j * N + (i + k + N) % N]); T[j * N + i] = s; } W = T; } G.set(W);
  const D = new Uint8Array(N * N * 4), sl = (A, i, j, k) => [(A[j * N + (i + 1) % N] - A[j * N + (i - 1 + N) % N]) * k, (A[((j + 1) % N) * N + i] - A[((j - 1 + N) % N) * N + i]) * k];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = (j * N + i) * 4, [a, b] = sl(H, i, j, 2.6), [c, d] = sl(G, i, j, 2.2); D[o] = 127.5 + 127.5 * Math.max(-1, Math.min(1, a)); D[o + 1] = 127.5 + 127.5 * Math.max(-1, Math.min(1, b)); D[o + 2] = 127.5 + 127.5 * Math.max(-1, Math.min(1, c)); D[o + 3] = 127.5 + 127.5 * Math.max(-1, Math.min(1, d)); }
  const t = new DataTexture(D, N, N, RGBAFormat, UnsignedByteType); t.wrapS = t.wrapT = RepeatWrapping; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.colorSpace = NoColorSpace; t.needsUpdate = true; return t;
}
export function plotno(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
export function druk(N = 1024) { // ścieżki (R), pola lutownicze (G), opis (B)
  const c = plotno(N, N), x = c.getContext('2d'), r = los(4242); x.fillStyle = '#000'; x.fillRect(0, 0, N, N); x.globalCompositeOperation = 'lighter'; x.lineCap = x.lineJoin = 'round';
  const wrap = f => { for (const a of [-N, 0, N]) for (const b of [-N, 0, N]) { x.save(); x.translate(a, b); f(); x.restore(); } };
  for (let k = 0; k < 60; k++) { // wiązki ścieżek pod kątem 45 stopni
    let px = r() * N, py = r() * N; const n = 2 + (r() * 6 | 0), gap = 7 + r() * 4, w = 2 + r() * 1.6; let a = (r() * 8 | 0) * Math.PI / 4; const P = [[px, py]];
    for (let s = 0; s < 4; s++) { const L = 40 + r() * 190; px += Math.cos(a) * L; py += Math.sin(a) * L; P.push([px, py]); a += (r() < .5 ? -1 : 1) * Math.PI / 4; }
    x.strokeStyle = '#a00'; x.lineWidth = w; for (let i = 0; i < n; i++) wrap(() => { x.beginPath(); P.forEach((p, q) => { const s = i * gap; const o = [p[0] + s, p[1] + s * .55]; q ? x.lineTo(...o) : x.moveTo(...o); }); x.stroke(); });
  }
  x.fillStyle = '#0f0'; for (let k = 0; k < 210; k++) { const px = r() * N, py = r() * N, R = 3 + r() * 3.5; wrap(() => { x.beginPath(); x.arc(px, py, R, 0, 7); x.arc(px, py, R * .42, 0, 7, true); x.fill(); }); }
  for (let k = 0; k < 26; k++) { const px = r() * N, py = r() * N, n = 4 + (r() * 9 | 0), v = r() < .5; wrap(() => { for (let i = 0; i < n; i++) x.fillRect(px + (v ? i * 11 : 0), py + (v ? 0 : i * 11), v ? 6 : 15, v ? 15 : 6); }); }
  x.fillStyle = '#00f'; x.font = '600 17px Figtree,sans-serif'; for (let k = 0; k < 46; k++) { const px = r() * N, py = r() * N, s = 'RCULQ'[r() * 5 | 0] + (10 + r() * 480 | 0); wrap(() => x.fillText(s, px, py)); }
  const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 4; t.colorSpace = NoColorSpace; return t;
}
export function gorny() { // górny wyświetlacz
  const c = plotno(512, 272), x = c.getContext('2d'), t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  t.rysuj = ({ czas = '1/500', f = '5.6', iso = 100, ile = 248, ev = 0 } = {}) => {
    const g = x.createLinearGradient(0, 0, 512, 272); g.addColorStop(0, '#a9c6c2'); g.addColorStop(1, '#7fa6a6'); x.fillStyle = g; x.fillRect(0, 0, 512, 272); x.fillStyle = '#0c1a1c'; x.textBaseline = 'alphabetic';
    x.font = '700 78px Figtree,sans-serif'; x.fillText(czas, 26, 92); x.textAlign = 'right'; x.fillText('f' + f, 486, 92); x.font = '700 50px Figtree,sans-serif'; x.fillText('[' + ile + ']', 486, 238); x.textAlign = 'left'; x.fillText('ISO ' + iso, 26, 238);
    x.fillRect(26, 146, 460, 3); for (let i = -6; i <= 6; i++) x.fillRect(255 + i * 34, i % 2 ? 136 : 126, 3, i % 2 ? 12 : 22); x.beginPath(); const q = 256.5 + ev * 68; x.moveTo(q, 156); x.lineTo(q - 11, 176); x.lineTo(q + 11, 176); x.fill(); t.needsUpdate = true;
  }; t.rysuj(); return t;
}
