// Rozpakowanie modelu .fot (meshopt v1, dekoder w czystym JS, więc bez WebAssembly)
import { MeshoptDecoder } from '../node_modules/meshoptimizer/meshopt_decoder_reference.js';
export function bajty(b64) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(b64);
  const s = atob(b64), n = s.length, a = new Uint8Array(n); for (let i = 0; i < n; i++) a[i] = s.charCodeAt(i); return a;
}
export function rozpakuj(buf) {
  const n = new DataView(buf.buffer, buf.byteOffset, 4).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(buf.subarray(4, 4 + n)));
  let o = 4 + n; const [bv, bi] = h.b, vb = new Uint8Array(h.v * 16), ib = new Uint8Array(h.i * 4);
  MeshoptDecoder.decodeVertexBuffer(vb, h.v, 16, buf.slice(o, o += bv)); MeshoptDecoder.decodeIndexBuffer(ib, h.i, 4, buf.slice(o, o + bi));
  const parts = h.parts.map(([name, loc, prims, s, parent], id) => ({ id, name, loc, prims, c: s.slice(0, 3), r: s[3], parent }));
  return { verts: new Int16Array(vb.buffer), index: new Uint32Array(ib.buffer), count: h.v, pass: h.pass, grupy: h.grupy ?? {}, mats: h.mats, parts, byName: Object.fromEntries(parts.map(p => [p.name, p])) };
}
