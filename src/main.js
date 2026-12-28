import 'lenis/dist/lenis.css'; import Lenis from 'lenis'; import { gsap } from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quaternion, Vector2, Vector3, CanvasTexture, Texture, SRGBColorSpace } from 'three';
import { Aparat } from './aparat.js';
import { Tlo, Slowo, Pyl, Blik } from './tlo.js';
import { rozpakuj, bajty } from './model.js';
import { rozklad, nazwa, grupa } from './czesci.js';
import { sceny } from './sceny.js';
import { chmura, zmiesc, kat } from './kadr.js';
import { rodzaj, pole as prostokat, duzePole, slowoNa, finalNa, DOL } from './uklad.js';
import { Witryna, zsuwany } from './witryna.js';
import { widgety } from './widgety.js';
import { podpis as podpisFinalu } from './podpis.js';
import { Intro, kino } from './intro.js';
import { plotno } from './tekstury.js';
import { osadz, ustaw, iskry } from './wyspy.jsx'; import { Ruch, kop, swiatlo, cel, faza } from './ruch.js';
import MODEL from './assets/aparat.fot'; import DODATKI from './assets/akcesoria.fot'; import LUK from './assets/luk.webp'; import KADR from './assets/luk-kadr.webp'; import JEZIORO from './assets/jezioro.webp'; import SCHODY from './assets/schody.webp'; import KWIAT from './assets/kwiat.webp'; import PLUSK from './assets/plusk.webp'; import PLAKAT from './assets/plakat.webp';

const $ = (s, o = document) => o.querySelector(s), $$ = (s, o = document) => [...o.querySelectorAll(s)], html = document.documentElement;
const zac = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, x) => a + (b - a) * x, gl = (a, b, x) => { x = zac((x - a) / (b - a)); return x * x * (3 - 2 * x); }, wyj = x => 1 - (1 - x) ** 3;
const cicho = matchMedia('(prefers-reduced-motion: reduce)'), dotyk = !matchMedia('(hover: hover) and (pointer: fine)').matches;
const sekcje = $$('.rozdz'), OST = sekcje.length - 1, SKLEP = OST + 1, NAZWY = sekcje.map(s => s.dataset.n), zestaw = $('#zestaw'), polka = $('#akcesoria'); // sklep to trzynaste ujęcie, zaraz za finałem
const FOTO = { luk: LUK, jezioro: JEZIORO, schody: SCHODY, kwiat: KWIAT }, obraz = {};
const wczytaj = src => new Promise((ok, zle) => { const i = new Image(); i.onload = () => ok(i); i.onerror = zle; i.src = src; });
const pauza = () => new Promise(r => setTimeout(r, 0));

let A, tlo, pyl, blik, witryna, slowa = {}, lit = [], uklad = null, os = null, lenis = null, ruch = null, odbitka = null, t = 0, tCel = 0, akt = -1, czas = 0, bezczynny = 0, model, roz, przygotowane = false;
const ui = { zoom: 0, srodek: 0, pod: 0, karta: 1, moz: 0, obrot: 0, press: 0, wolny: 0, rozloz: 0, wyb: -1, jasnosc: 0, mx: 0, my: 0 }, pl = { ...ui }; // cele i wartości płynne
const wej = { v: 1, start: 0 }, skok = { od: null, v: 1 }, wol = { y: -32, p: 10, vy: 0, vp: 0, z: 1, zc: 1, lap: false }, sklep = { zestaw: { szklo: 'zoom', dodatki: [] }, towar: null }, flesz = { v: 0 };

/* ───────── układ strony ───────── */
const probka = document.createElement('i'); probka.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none'; document.body.append(probka);
const gT = e => e.getBoundingClientRect().top + scrollY;
function mierz(sila) {
  const W = html.clientWidth, SH = probka.offsetHeight || innerHeight, H = Math.max(SH, $('#scena').clientHeight), jaki = rodzaj(W, SH), { pion } = jaki;
  if (!sila && uklad && uklad.W === W && Math.abs(uklad.SH - SH) < 2 && Math.abs(uklad.H - H) < 2) return; const bylo = uklad ? t : null, wPolce = uklad ? Math.max(0, scrollY - uklad.E[SKLEP]) : 0;
  ruch.rozbierz(); for (const k in jaki) html.classList.toggle(k, jaki[k]); html.style.setProperty('--sh', SH); const S = [], E = [], KH = [], gora = Math.round(.147 * SH);
  sekcje.forEach((s, i) => {
    const d = +s.dataset.d, L = $('.lewa', s), tk = $('.tk', s), tw = $('.tw', s); if (!L) { s.style.height = (d + 1) * SH + 'px'; return; }
    const k = tk.firstElementChild, w = tw?.firstElementChild; [s, L, tk, tw].forEach(e => e && (e.style.cssText = '')); k.style.removeProperty('--gt'); w?.style.removeProperty('--gt');
    if (pion) { const kh = k.offsetHeight, wh = w ? w.offsetHeight : 0; KH[i] = Math.max(kh, wh); k.style.setProperty('--gt', SH - kh - DOL + 'px'); tk.style.height = kh + d * (w ? .42 : .8) * SH + 'px'; tk.style.marginTop = i ? '18svh' : SH - kh - DOL + 'px'; if (w) { w.style.setProperty('--gt', SH - wh - DOL + 'px'); tw.style.height = wh + d * .55 * SH + 'px'; tw.style.marginTop = '14px'; } }
    else { const h = L.offsetHeight, T = Math.max(8, Math.min(gora, SH - h - 14)); KH[i] = h; L.style.top = T + 'px'; s.style.height = parseFloat(getComputedStyle(s).paddingTop) + h + d * SH + 'px'; }
  });
  sekcje.forEach((s, i) => {
    const L = $('.lewa', s); if (!L) { S[i] = gT(s); E[i] = S[i] + s.offsetHeight - SH; return; }
    if (pion) { const tk = $('.tk', s), tw = $('.tw', s), o = tw || tk, b = o.firstElementChild; S[i] = gT(tk) - (SH - tk.firstElementChild.offsetHeight - DOL); E[i] = gT(o) + o.offsetHeight - b.offsetHeight - (SH - b.offsetHeight - DOL); }
    else { const T = parseFloat(L.style.top); S[i] = gT(s) + parseFloat(getComputedStyle(s).paddingTop) - T; E[i] = S[i] + s.offsetHeight - parseFloat(getComputedStyle(s).paddingTop) - L.offsetHeight; }
  });
  const kz = $('.karta', zestaw), brzeg = kz.getBoundingClientRect(); S[0] = 0; KH[SKLEP] = kz.offsetHeight; S[SKLEP] = gT(zestaw); E[SKLEP] = S[SKLEP] + 1; uklad = { W, SH, H, ...jaki, KL: brzeg.left, KP: brzeg.right, S, E, KH }; html.style.setProperty('--kz', KH[SKLEP]); // KL i KP: lewa i prawa krawędź karty
  if (A) { A.rozmiar(W, H, pion ? 30 : 32); tlo.u.uW.value.set(W, H); if (przygotowane) { napisy(); osCzasu(); witryna.odNowa(); } }
  if (bylo !== null && !sila) { przeskocz(naY(bylo) + wPolce); t = tCel = bylo; } ustaw({ pion }); ruch.przebuduj(uklad);
}
function przeskocz(y) { if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); } else scrollTo({ top: y, behavior: 'instant' }); }
const naT = y => { const { S, E } = uklad; for (let i = SKLEP; i >= 0; i--) { if (y >= E[i]) return i === SKLEP ? i + .6 : i + .6 + .4 * zac((y - E[i]) / (S[i + 1] - E[i])); if (y >= S[i]) return i + .6 * (y - S[i]) / Math.max(1, E[i] - S[i]); } return 0; };
const naY = v => { const { S, E } = uklad, i = Math.min(SKLEP, Math.floor(v)), u = v - i; return u <= .6 ? mix(S[i], E[i], u / .6) : mix(E[i], S[i + 1] ?? E[i], (u - .6) / .4); };
const pole = i => prostokat(uklad, i, SLOWA.some(s => s[0] === i) ? wys : 0, i === SKLEP); // prostokąt, w którym ma się zmieścić aparat

/* ───────── napisy za aparatem i litery finału ───────── */
const SLOWA = [[0, 'fot24', 'FOT 24'], [4, 'tworz', 'TWÓRZ'], [7, 'wnetrze', 'WNĘTRZE'], [10, 'razem', 'RAZEM'], [SKLEP, 'zestaw', 'ZESTAW']];
let fin = null, wys = 60; // wys: wysokość wielkich liter na telefonie
function napisy() {
  const { W, H, pion } = uklad, x = plotno(4, 4).getContext('2d'), dpr = Math.min(A.dpr, 2); x.font = '400 200px Righteous'; wys = 0;
  for (const [, id, txt] of SLOWA) { const m = x.measureText(txt), cap = x.measureText('T').actualBoundingBoxAscent / 200, g = slowoNa(uklad, (m.width + txt.length * 4) / 200, cap, /Ó/.test(txt)), s = slowa[id]; if (pion) wys = Math.max(wys, cap * g.px); s.napis(txt, g.px, dpr, .034); s.x0 = g.x - s.z; s.y0 = g.y - (s.podst - cap * g.px); }
  // finał: soczewka jest literą o
  const o = x.measureText('o'), f = x.measureText('f'), tt = x.measureText('t'), wo = (o.actualBoundingBoxAscent + o.actualBoundingBoxDescent) / 200 + .052, wf = (f.actualBoundingBoxRight + f.actualBoundingBoxLeft) / 200 + .052, wt = (tt.actualBoundingBoxRight + tt.actualBoundingBoxLeft) / 200 + .052, hf = f.actualBoundingBoxAscent / 200 + .03, prz = .05;
  const g = finalNa(uklad), szer = wf + wt + wo * (1 + 2 * prz), F = Math.min(g.w / szer, g.h / hf), d = F * wo, cx = g.x - szer * F / 2 + (wf + wo * prz) * F + d / 2, cy = g.y + (hf * F - d) / 2 * .92;
  lit[0].napis('f', F, dpr, .052); lit[1].napis('t', F, dpr, .052); const baza = cy + d / 2 - (o.actualBoundingBoxDescent / 200 + .026) * F;
  lit[0].x0 = cx - d / 2 - prz * d - (lit[0].sw - lit[0].z) + .026 * F; lit[0].y0 = baza - lit[0].podst; lit[1].x0 = cx + d / 2 + prz * d - lit[1].z + .026 * F; lit[1].y0 = baza - lit[1].podst; for (const l of lit) l.poloz(l.x0, l.y0, W, H);
  fin = { x: cx, y: cy, skala: d / 76.6, d, szer: szer * F };
}
const KAN = ['x', 'y', 's', 'fx', 'fy', 'fz', 'ky', 'kp', 'kr', 'lcd', 'drzwi', 'karta', 'zoom', 'e1', 'e2', 'tarcza', 'litery', 'ekran', 'sm', 'kk'], ZERO = { zoom: 0, srodek: 0, pod: 0, karta: 0, press: 0, obrot: 0, bez: 0 };
/* przyciski na kartach: który rozdział i między jakimi chwilami działa */
const PRZYCISKI = [['pod', 3, .1, .56], ['obrot', 4, .3, .56], ['srodek', 5, .1, .56], ['zoom', 5, .1, .56], ['moz', 8, .1, .56]];
const dokrec = (z, n, w) => { if (n === 'moz') { z.ky = mix(z.ky, -10, w * .8); z.kp = mix(z.kp, 4, w * .8); } else if (n === 'srodek') z.ky = mix(z.ky, -62, w * .85); }; // przy matrycy i przekroju aparat dodatkowo się odwraca
let klucze = null, popr = {};
/* układa części jak w danej pozie i liczy skalę oraz położenie, przy których widać wszystko, co jest widoczne */
function wKadr(z, dod, i, gdzie = pole(i)) { czesci(z, { ...ZERO, karta: z.karta, ...dod }); return zmiesc(A, chmura([{ punkty: witryna.punkty, stan: A.stan, parts: model.parts }]), kat(z.ky, z.kp, z.kr), [z.fx, z.fy, z.fz], gdzie); }
function osCzasu() { // kanały ruchu z monotoniczną interpolacją: bez przestrzeleń i szarpnięć
  const { pion } = uklad, K = klucze.map(k => {
    const q = pion ? k.P : k.L, r = pole(k.i), z = { t: k.t, ...q, fx: q.f[0], fy: q.f[1], fz: q.f[2], ky: q.k[0], kp: q.k[1], kr: q.k[2] };
    if (k.L.fin) return { ...z, x: fin.x, y: fin.y, s: Math.log(fin.skala) }; if ((pion && !q.luzem) || q.sam) { const c = wKadr(z, {}, k.i); return { ...z, x: c.x, y: c.y, s: Math.log(c.s) }; }
    return { ...z, x: r.x + r.w * (.5 + q.o[0]), y: r.y + r.h * (.5 + q.o[1]), s: Math.log(Math.min(r.w / q.w[0], r.h / q.w[1])) };
  });
  const n = K.length, T = K.map(k => k.t); os = { T, V: {}, M: {} };
  for (const c of KAN) { const v = K.map(k => +k[c]), d = [], m = Array(n).fill(0); for (let i = 0; i < n - 1; i++) d[i] = (v[i + 1] - v[i]) / (T[i + 1] - T[i]); for (let i = 1; i < n - 1; i++) if (d[i - 1] * d[i] > 0) { const h0 = T[i] - T[i - 1], h1 = T[i + 1] - T[i], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]); } os.V[c] = v; os.M[c] = m; }
  // po otwarciu obudowy, przecięciu obiektywu albo wysunięciu zoomu aparat robi się większy, więc kadr odjeżdża dokładnie o tyle, ile trzeba. Liczone na początku i na końcu rozdziału, bo aparat w tym czasie się obraca
  popr = {}; for (const [n, i, a, b] of PRZYCISKI) if (pion || n !== 'obrot') popr[n] = { a: i + a, b: i + b, w: [i + a, i + b].map(v => { const p = poza(v), z = poza(v); dokrec(z, n, 1); const c = wKadr(z, n === 'moz' ? {} : { [n]: 1 }, i, n === 'moz' && !pion ? duzePole(uklad) : undefined); return { x: c.x - p.x, y: c.y - p.y, s: Math.log(c.s) - p.s }; }) };
}
function poza(v) { const { T, V, M } = os, n = T.length; v = zac(v, T[0], T[n - 1]); let i = 0; while (i < n - 2 && v > T[i + 1]) i++; const h = T[i + 1] - T[i], u = (v - T[i]) / h, u2 = u * u, u3 = u2 * u, o = {}; for (const c of KAN) o[c] = (2 * u3 - 3 * u2 + 1) * V[c][i] + (u3 - 2 * u2 + u) * h * M[c][i] + (-2 * u3 + 3 * u2) * V[c][i + 1] + (u3 - u2) * h * M[c][i + 1]; return o; }

/* ───────── ekran aparatu ───────── */
const LV = ['luk', 'jezioro', 'kwiat', 'schody'], DANELV = { luk: ['1/500', '8', '100'], jezioro: ['1/60', '11', '200'], kwiat: ['1/125', '2.8', '400'], schody: ['1/1000', '5.6', '100'] }; let lvN = 0, lvTex = {}, foto = {};
function podgladLV(n) {
  const c = plotno(960, 644), x = c.getContext('2d'), [cz, f, iso] = DANELV[n]; x.drawImage(obraz[n], 0, 0, 960, 644); x.strokeStyle = 'rgba(255,255,255,.34)'; x.lineWidth = 2; for (const k of [1, 2]) { x.beginPath(); x.moveTo(320 * k, 0); x.lineTo(320 * k, 560); x.moveTo(0, 190 * k); x.lineTo(960, 190 * k); x.stroke(); }
  const g = x.createLinearGradient(0, 540, 0, 644); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.35, 'rgba(0,0,0,.62)'); g.addColorStop(1, 'rgba(0,0,0,.8)'); x.fillStyle = g; x.fillRect(0, 540, 960, 104); x.fillStyle = '#fff'; x.font = '700 36px Figtree,sans-serif'; x.fillText(cz, 36, 616); x.fillText('f/' + f, 250, 616); x.fillText('ISO ' + iso, 430, 616); x.textAlign = 'right'; x.fillText('[248]', 924, 616); x.textAlign = 'left';
  x.fillStyle = 'rgba(0,0,0,.5)'; x.beginPath(); x.roundRect(28, 26, 92, 50, 12); x.fill(); x.fillStyle = '#ff5a2a'; x.beginPath(); x.arc(54, 51, 9, 0, 7); x.fill(); x.fillStyle = '#fff'; x.font = '700 28px Figtree,sans-serif'; x.fillText('LV', 72, 61);
  const [ax, ay] = { luk: [540, 330], jezioro: [610, 170], kwiat: [410, 130], schody: [290, 380] }[n]; x.strokeStyle = '#8df4ff'; x.lineWidth = 5; const r = 62, k = 22; for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { x.beginPath(); x.moveTo(ax + sx * r, ay + sy * (r - k)); x.lineTo(ax + sx * r, ay + sy * r); x.lineTo(ax + sx * (r - k), ay + sy * r); x.stroke(); }
  const tx = new CanvasTexture(c); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 4; return tx;
}
const lvAnim = { v: 1 }, TRASA = [[.46, .74], [.63, .52, 1.3, .5], [.52, .27, 1.2, .1], [.243, .172, 1.5, .1]]; // droga lupy po zdjęciu: morze, skała, a na szczycie ktoś stoi
function kadr(n) { lvN = (n + LV.length) % LV.length; A.u.uEkA.value = A.u.uEkB.value; A.u.uEkB.value = lvTex[LV[lvN]]; lvAnim.v = 0; const d = DANELV[LV[lvN]]; A.lcd.rysuj({ czas: d[0], f: d[1], iso: d[2] }); budz(); }

/* ───────── ruch części ───────── */
const Q = new Quaternion(), Q1 = new Quaternion(), Q2 = new Quaternion(), V1 = new Vector3(), V2 = new Vector3(), OX = new Vector3(1, 0, 0), OY = new Vector3(0, 1, 0), OZ = new Vector3(0, 0, 1), DN = new Vector3(-.06, .868, .493).normalize();
const POD = { top_cover: 30, top_btn_: 48, top_lcd: 44, main_dial: 58, shutter_ring: 60, shutter_button: 74, shutter_spring: 40, mode_dial: 48, power_lever: 38, hot_shoe: 36, top_board: 12 };
const CIETE = /^(rear_barrel|zoom_ring|mid_barrel|focus_ring|front_barrel|accent_ring|inner_tube|name_ring|cam_barrel|usm_motor|cell_|is_unit)/;
let opis = [];
function przygotujCzesci() {
  roz = rozklad(model.parts); klucze = sceny(Object.fromEntries(['sensor', 'sd_card'].map(n => { const p = model.byName[n], r = roz[p.id]; return [n, p.loc.map((v, k) => v + p.c[k] + r.A[k])]; })));
  opis = model.parts.map((p, i) => ({ p, r: roz[i], loc: new Vector3(...p.loc), A: new Vector3(...roz[i].A), B: new Vector3(...roz[i].B), os: new Vector3(...roz[i].os).normalize(), pod: Object.entries(POD).find(([k]) => p.name.startsWith(k))?.[1] || 0, ciac: CIETE.test(p.name), zsz: zsuwany(p.name), szklo: p.prims.some(q => q[1] >= 2) && !/^lens_g/.test(p.name), gleb: A.gleb.includes(i), wys: /^(inner_tube|name_ring|lens_g1|cell_1)/.test(p.name) ? 34 : p.name === 'lens_g2' ? 26 : 0 }));
  ustaw({ czesci: model.parts.filter(p => nazwa(p.name)).length });
}
function czesci(z, o) { // z: stan sceny, o: dodatki z przycisków
  const { e1, e2 } = z, ro = e1 > .002 || e2 > .002, pod = o.pod, cie = o.srodek, bez = o.bez;
  for (let i = 0; i < opis.length; i++) {
    const c = opis[i], n = c.p.name, s = A.stan[i]; if (c.p.parent >= 0) continue;
    const u = zac(e1 * 1.5 - c.r.op * .5), ek = u * u * (3 - 2 * u); let h = 0; if (n === 'sensor' || n === 'sensor_board') h = z.sm; else if (n === 'sd_card') h = z.kk; const e = e2 * (1 - h), b = e * e;
    s.p.copy(c.loc).addScaledVector(c.A, ek).addScaledVector(c.B, b); s.q.identity(); s.s = e > .7 ? 1 - gl(.7, 1, e) : 1; s.ao = Math.max(ek, cie * (c.ciac || c.gleb ? .75 : 0), pod * (c.pod ? .6 : .3), c.zsz ? zac(bez * 3) : 0); s.blask = c.gleb ? -.9 * (1 - Math.max(ek, cie, bez)) : 0; s.tnij = 0;
    if (b > .001) s.q.setFromAxisAngle(c.os, c.r.kat * b * 2.4);
    if (pod > .001 && c.pod) s.p.y += c.pod * pod;
    if (c.wys) s.p.z += c.wys * o.zoom; if (n === 'zoom_ring') s.q.premultiply(Q1.setFromAxisAngle(OZ, -1.15 * o.zoom));
    if (bez > .001 && c.zsz) { const kt = Q1.setFromAxisAngle(OZ, -1.3 * zac(bez * 2.2)); s.p.applyQuaternion(kt); s.q.premultiply(kt); s.p.z += 620 * bez * bez; s.p.y -= 60 * bez ** 3; if (bez > .985) s.s = 0; } // obiektyw odkręca się i schodzi do przodu
    if (n === 'filler') s.s = ro || pod > .01 ? 0 : 1;
    else if (n === 'lcd_panel' && z.lcd > .001) { Q1.setFromAxisAngle(OY, -Math.PI * z.lcd); Q2.setFromAxisAngle(OX, o.obrot * -.95 * z.lcd); s.q.copy(Q2).multiply(Q1); s.p.z -= Math.sin(z.lcd * Math.PI) * 2; }
    else if (n === 'card_door' && z.drzwi > .001) { Q1.setFromAxisAngle(OY, 2.0 * z.drzwi); V1.set(-81.6 - 1.5 * z.drzwi, c.loc.y, -4.6); V2.copy(c.loc).sub(V1).applyQuaternion(Q1); s.p.copy(V1).add(V2); }
    else if (n === 'sd_card') { s.p.x -= 33 * o.karta; if (z.kk > .001) { Q1.setFromAxisAngle(OZ, Math.PI / 2).premultiply(Q2.setFromAxisAngle(OY, Math.PI)); s.q.slerp(Q1, gl(0, 1, z.kk)); } if (o.karta > 0 && !ro) s.p.y += Math.sin(czas * 1.3) * .5 * o.karta; }
    else if (n === 'shutter_button') s.p.addScaledVector(DN, -1.5 * o.press);
    if (cie > .001 && c.ciac) s.tnij = 1; if (z.tarcza < 115) { s.tnij = 1; if (c.szklo) s.s = 0; }
    if (i === ui.wyb) s.blask = .30 + .16 * Math.sin(czas * 3.2); else if (n === 'sd_card' && swiatlo.v > .001) s.blask = swiatlo.v;
  }
  for (let i = 0; i < opis.length; i++) { const c = opis[i]; if (c.p.parent < 0) continue; const r = A.stan[c.p.parent], s = A.stan[i], pr = opis[c.p.parent]; s.q.copy(r.q); s.p.copy(c.loc).sub(pr.loc).applyQuaternion(r.q).multiplyScalar(r.s).add(r.p); s.s = r.s; s.ao = r.ao; s.blask = r.blask; s.tnij = r.tnij; }
}

/* ───────── wskazanie części ───────── */
function traf(x, y) {
  const k = 2 * A.tan / A.h, wn = A.wew.visible, inv = A.obrot.clone().invert(), o = A.u.uP.value.clone().negate().applyQuaternion(inv), d = new Vector3((x - A.w / 2) * k, (A.h / 2 - y) * k, -1).applyQuaternion(inv), pos = model.verts, ix = model.index; let naj = 1e9, kt = -1;
  for (let i = 0; i < opis.length; i++) {
    const c = opis[i], s = A.stan[i]; if (s.s < .5 || c.p.name === 'filler') continue; const qi = s.q.clone().invert(), lo = o.clone().sub(s.p).applyQuaternion(qi), ld = d.clone().applyQuaternion(qi); V1.set(...c.p.c).sub(lo); const l2 = ld.lengthSq(), tt = V1.dot(ld) / l2; if (tt < 0 || V1.lengthSq() - tt * tt * l2 > (c.p.r + .5) ** 2) continue;
    for (const [, g, a, n] of c.p.prims) { if (g === 1 && !wn) continue; for (let j = a; j < a + n; j += 3) {
      const p = ix[j] * 8, q = ix[j + 1] * 8, r = ix[j + 2] * 8, ax = pos[p] / 64, ay = pos[p + 1] / 64, az = pos[p + 2] / 64, e1x = pos[q] / 64 - ax, e1y = pos[q + 1] / 64 - ay, e1z = pos[q + 2] / 64 - az, e2x = pos[r] / 64 - ax, e2y = pos[r + 1] / 64 - ay, e2z = pos[r + 2] / 64 - az;
      const px = ld.y * e2z - ld.z * e2y, py = ld.z * e2x - ld.x * e2z, pz = ld.x * e2y - ld.y * e2x, det = e1x * px + e1y * py + e1z * pz; if (Math.abs(det) < 1e-9) continue; const f = 1 / det, sx = lo.x - ax, sy = lo.y - ay, sz = lo.z - az, u = f * (sx * px + sy * py + sz * pz); if (u < 0 || u > 1) continue; const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x, v = f * (ld.x * qx + ld.y * qy + ld.z * qz); if (v < 0 || u + v > 1) continue; const w = f * (e2x * qx + e2y * qy + e2z * qz); if (w > 0 && w < naj) { naj = w; kt = i; } } }
  }
  while (kt >= 0 && opis[kt].p.parent >= 0) kt = opis[kt].p.parent; return kt;
}
function wybierz(i) { ui.wyb = i; const e = nazwa(model.parts[i]?.name || ''); if (i >= 0 && e) { $('#etykieta b').textContent = e[0]; $('#etykieta span').textContent = e[1] || ''; ruch.celuj(); } budz(); }

/* ───────── klatka ───────── */
const etyk = $('#etykieta'), E3 = new Vector3(); let etX = 0, etY = 0, etStan = '';
const budz = () => { bezczynny = 0; }, obec = i => zac(1 - Math.max(i - .12 - t, t - i - .66, 0) / .22), wSklepie = () => t > OST + .75;
let ost = 0, sr = 16, licz = 0, pierwsza = true, wstrzymaj = false, przew = 0, yOst = 0;
function klatka() { // jeden zegar dla wszystkiego: GSAP liczy swoje animacje, potem Lenis przewija, a na końcu rysuje kamera
  const teraz = document.timeline?.currentTime ?? performance.now(); if (document.hidden || wstrzymaj) { ost = teraz; return; } const surowy = teraz - ost, dt = Math.min(.05, surowy / 1000); ost = teraz; lenis?.raf(teraz);
  const y = scrollY; tCel = naT(y); const dt2 = Math.abs(tCel - t); if (y !== yOst) budz();
  if (cicho.matches) { const i = Math.min(SKLEP, Math.floor(tCel + .35)); t = i === SKLEP ? SKLEP + .3 : i === OST ? OST + .58 : i + (i === 7 ? .3 : .45); } else t += (tCel - t) * (1 - Math.exp(-dt * (dotyk ? 10.5 : 13))); if (dt2 < 1e-5) t = tCel; else budz();
  przew += ((y - yOst) / uklad.SH - przew) * (1 - Math.exp(-dt * 7)); yOst = y;
  hud(y); if (!A || !przygotowane) return; bezczynny += dt; if (bezczynny > 40 && wej.v >= 1 && !pierwsza) return; pierwsza = false; const zyje = cicho.matches ? 0 : zac((40 - bezczynny) / 6); czas += dt * zyje;
  for (const [k, v] of Object.entries({ zoom: 7, srodek: 4.5, pod: 4.5, karta: 6, moz: 4, obrot: 5, press: 26, wolny: 4.5, rozloz: 7, mx: 3, my: 3 })) pl[k] += (ui[k] - pl[k]) * (cicho.matches ? 1 : 1 - Math.exp(-dt * v)); // wartości dążą do celu
  rysuj(dt, y, zyje); adaptuj(surowy);
}
const LAMPA = [0, 152, 14];
/* wolny widok: sam aparat, także rozłożony na części, albo aparat z jedną rzeczą ze sklepu. Skala pilnuje, żeby całość mieściła się pod każdym kątem */
function wolneUjecie({ W, SH, pion, plasko }, r) {
  if (!sklep.towar) return { x: W * .5, y: SH * .48, fx: 0, fy: mix(3, 12, r), fz: mix(24, -36, r), s: Math.min(W * (pion ? .92 : .84) / mix(225, pion ? 430 : 560, r), SH * .58 / mix(165, 400, r)) };
  const { a, b, srodek: m } = witryna.pud, kolo = Math.hypot(b[0] - a[0], b[2] - a[2]), p = Math.abs(wol.p) * Math.PI / 180; return { x: W * .5, y: SH * (plasko ? .41 : .47), fx: m[0], fy: m[1], fz: m[2], s: Math.min(W * (pion ? .94 : .60) / kolo, SH * (plasko ? .60 : .64) / ((b[1] - a[1]) * Math.cos(p) + kolo * Math.sin(p))) };
}
function rysuj(dt, y, zyje = 0) {
  const { W, H, SH, pion, plasko } = uklad, z = poza(t), w5 = obec(5), w3 = obec(3), w4 = obec(4), w6 = obec(6), w8 = obec(8), ws = gl(OST + .66, OST + .97, t), nad = Math.max(0, y - uklad.E[SKLEP]); // ws: waga sklepu, nad: ile strony przewinięto już poza witrynę
  if (wej.start) { wej.v = zac((performance.now() - wej.start) / 1700); if (wej.v < 1) budz(); }
  const dod = { zoom: Math.max(pl.zoom * w5, 0), srodek: pl.srodek * w5, pod: pl.pod * w3, karta: z.karta * (w6 > 0 ? mix(1, pl.karta, w6) : 1), press: pl.press, obrot: pl.obrot * w4, bez: 0 }, moz = pl.moz * w8;
  z.s += kop.s; z.kp += kop.kp; z.y += kop.y; if (moz > 0) dokrec(z, 'moz', moz); if (dod.srodek > 0) dokrec(z, 'srodek', dod.srodek);
  for (const [n, w] of [['pod', dod.pod], ['obrot', dod.obrot], ['srodek', dod.srodek], ['zoom', dod.zoom * (1 - dod.srodek * .6)], ['moz', moz]]) { const p = popr[n]; if (w > 0 && p) { const u = zac((t - p.a) / (p.b - p.a)), [a, b] = p.w; for (const c in a) z[c] += mix(a[c], b[c], u) * w; } }
  if (ws > 0) { witryna.poza(z, ws, dt, pole(SKLEP)); z.y -= nad; }
  if (skok.v < 1) { skok.v = Math.min(1, skok.v + dt / 1.15); const k = gl(0, 1, wyj(skok.v) * .5 + skok.v * .5); for (const c of KAN) z[c] = mix(skok.od[c], z[c], k); budz(); } skok.teraz = { ...z };
  const wo = pl.wolny, wt = sklep.towar ? 1 : 0; if (wo > .001) { // wolny widok
    if (!wol.lap) { wol.y += wol.vy * dt + (Math.abs(wol.vy) < 2 && !cicho.matches ? (wt ? 14 : 7) * dt : 0); wol.p = zac(wol.p + wol.vp * dt, -70, 80); wol.vy *= Math.exp(-dt * 2.4); wol.vp *= Math.exp(-dt * 3.4); } wol.z += (wol.zc - wol.z) * (1 - Math.exp(-dt * 8)); const k = wo * wo * (3 - 2 * wo), r = pl.rozloz, uj = wolneUjecie(uklad, r);
    const c = { ...uj, s: Math.log(uj.s * wol.z), ky: wol.y, kp: wol.p, kr: 0, lcd: 0, drzwi: 0, karta: 0, zoom: 0, e1: r, e2: 0, tarcza: 200, litery: 0, ekran: 0, sm: 0, kk: 0 }; if (z.ky - c.ky > 180) c.ky += 360; else if (c.ky - z.ky > 180) c.ky -= 360; for (const q of KAN) z[q] = mix(z[q], c[q], q === 'tarcza' && t > 10.6 ? gl(0, .4, k) : k); for (const q in dod) dod[q] *= 1 - k; budz(); }
  const lz = zyje * (z.tarcza < 115 ? .15 : 1), my = pl.my * lz, mx = pl.mx * lz; z.ky += Math.sin(czas * .55) * mix(1.5, 4.5, ws * (1 - wo)) * lz + mx * 3.2; z.kp += Math.sin(czas * .43 + 1) * .8 * lz + my * 2.2; z.y += Math.sin(czas * .8) * SH * .0035 * lz;
  if (kino.w > .0004) { const k = kino.w, c = { x: W * kino.x, y: SH * kino.y, s: Math.log(kino.s * Math.min(W, SH) / (pion && !plasko ? 50 : 58)), fx: 0, fy: 0, fz: 107, ky: kino.ky, kp: kino.kp, kr: kino.kr }; for (const q in c) z[q] = mix(z[q], c[q], k); budz(); } // ujęcie z intro
  // akcesoria i odkręcony obiektyw widać tylko w sklepie i w podglądzie towaru
  const wk = wt ? Math.max(ws, wo) : ws * (1 - wo); dod.bez = witryna.bez * wk; witryna.akc?.uloz(wk);
  czesci(z, dod); kat(z.ky, z.kp, z.kr, Q); const skala = Math.exp(z.s); A.ustaw(Q, [z.fx, z.fy, z.fz], z.x, z.y, skala);
  // tło, cień, drobinki
  const wF = zac((t - 10.6) / .5) * (1 - ws), G = tlo.u, dal = 1 - Math.max(z.e1, z.e2); G.uG.value.set(mix(z.x / W, .62, .25), zac(mix(z.y / H, .36, .35), .12, .9), pion ? .42 : .56, mix(.62, 1, gl(3.2, 5, t)) * mix(1, .85, wF)); G.uC.value = czas; G.uJ.value = kop.j; G.uN.value = kino.noc;
  G.uS.value.set(z.x / W, (z.y + skala * 40) / H, skala * 96 / H, .62 * mix(.2, 1, dal) * (1 - .85 * wF)); pyl.uMy.value.set(pl.mx, pl.my); pyl.uPrz.value = y / SH; pyl.uSila.value = mix(1, .7, wF);
  const stoi = witryna.stoi * wk * mix(1, gl(0, 12, z.kp), wo); if (stoi > .004) { A.rzut(witryna.podloga.p, E3); G.uD.value.set(E3.x / W, E3.y / H, witryna.podloga.r / (2 * A.tan * E3.z), stoi); G.uDs.value = zac(1 / Math.max(.14, Math.abs(Math.sin(z.kp * Math.PI / 180))), 1.6, 7); } else G.uD.value.w = 0; // cień na podłodze pod statywem
  A.u.uExp.value = kino.eks; A.u.uSw.value = kino.sw + (Math.sin(czas * .37) * .13 + mx * .26) * lz + zac(przew * 9, -.5, .5) * lz; // światło ślizga się po korpusie, gdy strona się rusza
  if (kino.blik > 0 && kino.w > .5) blik.ustaw((z.x + kino.bx * 22 * skala) / W, (z.y + kino.by * 22 * skala) / H, kino.blik, 1.15); else if (flesz.v > .003) { A.rzut(LAMPA, E3); blik.ustaw(E3.x / W, E3.y / H, flesz.v * 1.5, 1.1); budz(); } else blik.ustaw(0, 0, 0);
  // słowa i litery
  for (const [i, id] of SLOWA) { const s = slowa[id]; let wx; if (i === 0) wx = wej.v < 1 ? wyj(zac(wej.v * 1.7 - .35)) : 1; else wx = wyj(gl(i - .30, i + .02, t)); const gy = Math.max(0, y - uklad.E[i]), vis = wx > 0 && t < i + 1 && pl.wolny < .98 && gy < SH * .5; s.m.visible = vis; if (vis) { s.u.uA.value = (1 - pl.wolny) * (cicho.matches ? 1 : gl(0, .25, wx)); s.poloz(s.x0 - (1 - wx) * (s.sw + s.x0 * (pion && !plasko ? 1 : .55)), s.y0 - gy, W, H); } }
  const l = z.litery * (1 - pl.wolny); for (let i = 0; i < 2; i++) { const s = lit[i]; s.m.visible = l > .001 && t > 10.9; if (!s.m.visible) continue; const c = fin.x / W * 2 - 1, r = (mix(fin.d * .47, fin.szer * .75, wyj(l))) / W * 2; s.u.uK.value.set(i ? c : c - r, i ? c + r : c, 0, 0); }
  A.u.uWipe.value.x = z.tarcza < 115 ? z.tarcza : 999; A.u.uCut.value.y = dod.srodek * 2.25; A.u.uCut.value.x = -.62; const mz = moz * (1 - pl.wolny); A.u.uMat.value.set(gl(0, .7, mz), gl(.35, 1, zac(faza.moz * mz)), 0, 0);
  // ekran aparatu
  if (lvAnim.v < 1) { lvAnim.v = Math.min(1, lvAnim.v + dt / .45); budz(); } const mat = t > 7.3 && t < 9.4; if (mat !== lvAnim.mat) { lvAnim.mat = mat; A.u.uEkA.value = mat ? foto.schody : lvTex[LV[lvN]]; if (!mat) A.u.uEkB.value = lvTex[LV[lvN]]; } A.u.uEk.value.set(mat ? 0 : lvAnim.v, 1.15 * z.ekran, 0, 0);
  if (ui.wyb >= 0 && !(obec(7) > .2 || ui.wolny)) wybierz(-1);
  A.rysuj({ wnetrze: z.e1 > .002 || z.e2 > .002 || dod.srodek > .002 || dod.pod > .002 || dod.bez > .002, ciecie: dod.srodek > .002 || z.tarcza < 115, widac: wo > .001 || z.y > -SH * .55 }); podpis(dt, z);
}
const ramka = $('#cel');
function podpis(dt, z) { // podpis przy aparacie i ramka ostrości na wybranej części
  const { W, SH, pion, plasko, KH, KP } = uklad, odLewej = plasko && !ui.wolny ? KP + 10 : 10; let co = null, x, yy; if (ui.wyb >= 0) { co = 'c' + ui.wyb; const c = opis[ui.wyb], s = A.stan[ui.wyb]; V1.set(...c.p.c).applyQuaternion(s.q).add(s.p); A.rzut(V1, E3); const r = zac(c.p.r * s.s * A.h / (2 * A.tan * E3.z) * 1.08, 20, .36 * Math.min(W, SH)); x = E3.x; yy = Math.min(E3.y + r + 14, SH - (pion && !ui.wolny ? (plasko ? 64 : (KH[akt] || 0) + 84) : 96)); ramka.style.cssText = `width:${(2 * r).toFixed(1)}px;height:${(2 * r).toFixed(1)}px;opacity:${zac(cel.a).toFixed(3)};transform:translate(${(x - r).toFixed(1)}px,${(E3.y - r).toFixed(1)}px) scale(${cel.k.toFixed(3)})`; } else if (ui.wolny) co = null;
  else if (t < .4 && wej.v > .8 && kino.w < .05 && !pion) { co = 'start'; A.rzut([0, -43, 40], E3); x = z.x; yy = Math.min(SH - 150, E3.y + 74); } else if (obec(7) > .9 && !pion) { co = 'blisko'; x = W * .69; yy = SH * .76; }
  ramka.hidden = ui.wyb < 0; if (co !== etStan) { etStan = co; if (co === 'start') { $('#etykieta b').textContent = 'fot 24'; $('#etykieta span').textContent = '18–135 mm, f/3,5–5,6'; } else if (co === 'blisko') { $('#etykieta b').textContent = 'Przyjrzyj się bliżej'; $('#etykieta span').textContent = 'Dotknij dowolnej części'; } etyk.hidden = !co; if (co) { etX = x; etY = yy; if (!cicho.matches) etyk.animate([{ opacity: 0 }, { opacity: 1 }], 260); } }
  if (co) { const k = 1 - Math.exp(-dt * 14); etX += (x - etX) * k; etY += (yy - etY) * k; const w = etyk.offsetWidth, h = etyk.offsetHeight; etyk.style.transform = `translate(${zac(etX - w / 2, odLewej, W - w - 10).toFixed(1)}px,${zac(etY, 60, SH - h - 8).toFixed(1)}px)`; }
}
function adaptuj(ms) { if (ms > 250 || wej.v < 1 || kino.w > 0) return; sr += (ms - sr) * .06; if (++licz > 50 && sr > 27 && A.dpr > 1) { A.dpr = Math.max(1, A.dpr * .8); A.rozmiar(uklad.W, uklad.H, uklad.pion ? 30 : 32); licz = 0; sr = 18; } }

/* ───────── wskaźniki ───────── */
const pasek = $('.postep i'), lewo = $('#hud-lewo'), podpisz = $('.podpisz'), LEWE = sekcje.map(s => $('.lewa', s)), KARTY = sekcje.map(s => $$('.tk>*,.tw>*', s)), obok = f => { for (let i = akt - 1; i <= akt + 1; i++) if (LEWE[i]) f(i); }; let kropki = [], stany = {};
const stan = (k, v) => { if (stany[k] === v) return false; stany[k] = v; html.classList.toggle(k, v); return true; };
function hud(y) {
  const { SH, pion, plasko, KH } = uklad, n = Math.min(OST, Math.floor(tCel + .32)); pasek.style.transform = `scaleX(${zac(y / Math.max(1, uklad.E[SKLEP])).toFixed(4)})`; stan('wsklepie', tCel > OST + .7); stan('wpolce', y > uklad.E[SKLEP] + 24);
  if (n !== akt) { akt = n; ustaw({ akt: n }); kropki.forEach((k, i) => i === n ? k.setAttribute('aria-current', 'step') : k.removeAttribute('aria-current')); stan('ostatni', n === OST); }
  { const p = tCel > 11.42 && tCel < OST + .82; if (stan('koniec', p)) { podpisz.classList.toggle('tak', p); if (p) ruch.final(); else odbitka?.schowaj(); } }
  let zakryte = false, nadlogo = plasko && stany.wsklepie && !stany.wpolce && SH - KH[SKLEP] - DOL < 64; // logo ustępuje karcie, która pod nie podchodzi
  if (pion) obok(i => { for (const k of KARTY[i]) { const r = k.getBoundingClientRect(), gt = parseFloat(k.style.getPropertyValue('--gt')), o = r.top < gt - 1 ? zac(1 - (gt - r.top - 30) / 130) : 1; if (k._o !== o) { k._o = o; k.style.opacity = o; k.style.visibility = o < .02 ? 'hidden' : ''; } if (plasko && o > .04 && r.top < 64 && r.bottom > 12) nadlogo = true; } });
  else obok(i => { const r = LEWE[i].getBoundingClientRect(); if (r.bottom > SH - 92 && r.top < SH) zakryte = true; if (r.top < SH * .1 && r.bottom > 20) nadlogo = true; }); stan('zakryte', zakryte); stan('nadlogo', nadlogo);
}

/* ───────── nawigacja ───────── */
const PLYNNIE = { duration: 1.5, easing: x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2 };
function idz(i) {
  i = zac(i, 0, SKLEP); const gdzie = i === OST ? mix(uklad.S[i], uklad.E[i], .86) : i === SKLEP ? uklad.E[i] : uklad.S[i] + (i ? 2 : 0), blisko = Math.abs(i - tCel) < 1.35 && scrollY < uklad.E[SKLEP] + uklad.SH * 1.5; budz();
  if (cicho.matches) return przeskocz(gdzie);
  if (blisko) return lenis.scrollTo(gdzie, PLYNNIE);
  skok.od = skok.teraz ? { ...skok.teraz } : null; skok.v = skok.od ? 0 : 1; const m = $('main'); m.classList.remove('ciach'); void m.offsetWidth; m.classList.add('ciach'); przeskocz(gdzie); t = tCel = naT(gdzie); yOst = scrollY;
}
const naPolke = () => gT(polka) - 56;
function doPolki() { const y = naPolke(); budz(); if (!cicho.matches && Math.abs(y - scrollY) < uklad.SH * 2.5) lenis.scrollTo(y, PLYNNIE); else { przeskocz(y); t = tCel = naT(y); } }
const czytaj = s => $(s)?.focus({ preventScroll: true }); // czytnik ekranu i klawiatura ruszają dalej od nagłówka, do którego prowadzi link
const doAdresu = a => { const i = sekcje.findIndex(s => '#' + s.id === a); if (i >= 0) idz(i); else if (a === '#sklep') { idz(SKLEP); czytaj('#sklep-t'); } else if (a === '#akcesoria') { doPolki(); czytaj('#akcesoria-t'); } else return false; return true; };
const zamki = new Set(), zamek = (kto, v) => { v ? zamki.add(kto) : zamki.delete(kto); const z = zamki.size > 0; html.classList.toggle('zamek', z); if (z) lenis?.stop(); else lenis?.start(); }; // otwarty panel zatrzymuje stronę pod spodem
const koszykOkno = $('#koszyk'), panel = d => { if (d.open) return; if (d === koszykOkno) ustaw({ koszyk: true }); d.showModal(); d.scrollTop = 0; zamek(d.id, true); if (d !== koszykOkno) ruch.wiersze(d); }, naMenu = v => { zamek('spis', v); for (const e of ['main', '.szyna', '.hud', '.logo', '.kasa']) $(e).inert = v; };
function zepnij() {
  $('#szyna').append(...NAZWY.map((n, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.id = 'szyna-' + i; b.setAttribute('aria-label', `${i + 1}. ${n}`); b.innerHTML = `<i></i><span aria-hidden="true">${n}</span>`; b.onclick = () => idz(i); li.append(b); kropki.push(b); return li; }));
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && doAdresu(a.getAttribute('href'))) e.preventDefault(); const d = e.target.closest('[data-idz]'); if (d) idz(+d.dataset.idz); if (e.target.closest('[data-zamknij]')) e.target.closest('dialog').close(); });
  $$('dialog').forEach(d => { d.addEventListener('close', () => { zamek(d.id, false); if (d === koszykOkno) ustaw({ koszyk: false }); }); d.addEventListener('click', e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left) d.close(); } }); }); addEventListener('keydown', e => { if (e.key === 'Escape') { if (ui.wolny) calyZamknij(); else if (ui.wyb >= 0) wybierz(-1); } });
  for (const g of $$('[data-dane]')) g.onclick = () => panel($('#dane')); $('#otworz-koszyk').onclick = () => panel(koszykOkno); lewo.onclick = () => idz(akt + 1);
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { ui.mx = e.clientX / innerWidth * 2 - 1; ui.my = e.clientY / innerHeight * 2 - 1; budz(); } }, { passive: true }); for (const z of ['touchstart', 'wheel', 'keydown', 'pointerdown']) addEventListener(z, budz, { passive: true });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => mierz(), 90); }); addEventListener('orientationchange', () => { for (const ms of [250, 700]) setTimeout(() => mierz(), ms); }); // iPhone po obróceniu podaje ostateczny rozmiar dopiero po chwili
}

/* ───────── sklep: most między koszykiem w React a aparatem 3D ───────── */
const mowi = $('#powiedz');
function klik(id) { // rzecz dobiła do mocowania: korpus drgnie, a nowa lampa od razu błyśnie
  if (!wSklepie() && !ui.wolny) return; ruch.strzal(id === 'lampa' ? .34 : 0); if (id === 'lampa') gsap.fromTo(flesz, { v: 1 }, { v: 0, duration: .9, ease: 'power2.out', onUpdate: budz });
}
function lec(img) { // zdjęcie towaru leci łukiem do koszyka
  const k = $('#otworz-koszyk'), b = k.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2; if (cicho.matches || !img || koszykOkno.open || !b.width) return;
  const r = img.getBoundingClientRect(), c = img.cloneNode(); c.className = 'leci'; c.removeAttribute('loading'); c.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; document.body.append(c); const D = .78;
  gsap.timeline({ onComplete: () => { c.remove(); iskry(x, y, false); gsap.fromTo(k, { scale: 1 }, { scale: 1.2, duration: .13, yoyo: true, repeat: 1, ease: 'power2.out', clearProps: 'transform' }); } }).to(c, { x: x - r.left - r.width / 2, duration: D, ease: 'power2.in' }, 0).to(c, { y: y - r.top - r.height / 2, duration: D, ease: 'power2.out' }, 0).to(c, { scale: .13, rotation: 34, duration: D, ease: 'power2.inOut' }, 0).to(c, { opacity: 0, duration: .1 }, D - .1);
}
function swieto() { // przyjęte zamówienie: kwadratowe konfetti jak odbitki z minilabu
  if (cicho.matches) return; const z = $('.gotowe-znak', koszykOkno); if (!z) return; const o = $('.gotowe', koszykOkno), K = ['#fff3e4', '#8df4ff', '#ff7a0c', '#f0a21a'], n = Array.from({ length: 26 }, (_, i) => { const e = document.createElement('i'); e.className = 'konfetti'; e.style.background = K[i % 4]; o.append(e); return e; });
  gsap.set(n, { left: z.offsetLeft + z.offsetWidth / 2, top: z.offsetTop + z.offsetHeight / 2 }); for (const e of n) { const a = -Math.PI * Math.random(), v = 90 + Math.random() * 170; gsap.timeline({ onComplete: () => e.remove() }).to(e, { x: Math.cos(a) * v, duration: 1.5, ease: 'power3.out' }, 0).to(e, { y: Math.sin(a) * v, duration: .55, ease: 'power3.out' }, 0).to(e, { y: 190, duration: .95, ease: 'power1.in' }, .55).to(e, { rotation: 540 * (Math.random() - .5), duration: 1.5, ease: 'none' }, 0).to(e, { opacity: 0, duration: .3 }, 1.2); }
}
const most = {
  cicho: cicho.matches, lec, powiedz: s => { mowi.textContent = ''; setTimeout(() => { mowi.textContent = s; }, 60); },
  zaloz: z => { sklep.zestaw = z; witryna?.zaloz(z); }, pokaz: id => calyOtworz(id), doSklepu: () => idz(SKLEP),
  otworzKoszyk: () => panel(koszykOkno), zamknijKoszyk: () => koszykOkno.close(), swieto: () => requestAnimationFrame(swieto),
};

/* ───────── wolny widok ───────── */
const caly = $('#caly'), tylko = ['main', '.szyna', '.menu', '.hud', '.logo'].map(s => $(s)); let wrocDo = null;
function calyOtworz(co) { // bez towaru: sam aparat, do rozłożenia; z towarem: aparat z tą jedną rzeczą i guzikiem do koszyka
  if (!A) return; const towar = typeof co === 'string' ? co : null; wrocDo = document.activeElement; ui.wolny = 1; ui.rozloz = pl.rozloz = 0; $('#s-rozloz').value = 0; const k = skok.teraz ? skok.teraz.ky : -30; wol.y = ((k + 180) % 360 + 360) % 360 - 180; wol.vy = wol.y < -30 ? 40 : -40; wol.p = 10; wol.zc = wol.z = 1; wybierz(-1);
  sklep.towar = towar; ustaw({ towar }); caly.classList.toggle('z-towarem', !!towar); if (towar) witryna.zaloz({ szklo: towar === 'obiektyw' ? 'jasny' : 'zoom', dodatki: towar === 'obiektyw' ? [] : [towar] }, true);
  caly.hidden = false; html.classList.add('wolny'); zamek('caly', true); tylko.forEach(e => e.inert = true); $('#zamknij-caly').focus({ preventScroll: true }); budz();
}
function calyZamknij() { ui.wolny = 0; wybierz(-1); caly.hidden = true; html.classList.remove('wolny'); zamek('caly', false); tylko.forEach(e => e.inert = false); if (sklep.towar) { sklep.towar = null; ustaw({ towar: null }); witryna.zaloz(sklep.zestaw, true); if (scrollY > uklad.E[SKLEP] + uklad.SH) pl.wolny = 0; } wrocDo?.focus({ preventScroll: true }); budz(); }
function zepnijScene() {
  $('#otworz-caly').onclick = calyOtworz; $('#zamknij-caly').onclick = calyZamknij; $('#s-rozloz').oninput = e => { ui.rozloz = e.target.value / 100; budz(); };
  const pal = new Map(); let droga = 0, roz0 = 0, z0 = 1; const odl = () => { const [a, b] = [...pal.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  caly.addEventListener('pointerdown', e => { if (e.target !== caly && !e.target.classList.contains('caly-opis')) return; pal.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp }); caly.setPointerCapture(e.pointerId); wol.lap = true; wol.vy = wol.vp = 0; droga = pal.size > 1 ? 99 : 0; if (pal.size === 2) { roz0 = odl(); z0 = wol.zc; } });
  caly.addEventListener('pointermove', e => { const p = pal.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y, dt = Math.max(8, e.timeStamp - p.t) / 1000; droga += Math.abs(dx) + Math.abs(dy); pal.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp }); if (pal.size === 2) { wol.zc = zac(z0 * odl() / roz0, .6, 3); return; } wol.y += dx * .38; wol.p = zac(wol.p + dy * .32, -70, 80); wol.vy = mix(wol.vy, dx * .38 / dt, .4); wol.vp = mix(wol.vp, dy * .32 / dt, .4); budz(); });
  const pusc = e => { if (!pal.delete(e.pointerId)) return; if (!pal.size) wol.lap = false; if (e.type === 'pointerup' && droga < 7 && !sklep.towar) wskaz(e.clientX, e.clientY); }; caly.addEventListener('pointerup', pusc); caly.addEventListener('pointercancel', pusc); caly.addEventListener('wheel', e => { e.preventDefault(); wol.zc = zac(wol.zc * Math.exp(-e.deltaY * .0014), .6, 3); }, { passive: false });
  caly.addEventListener('keydown', e => { const k = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -50], ArrowDown: [0, 50] }[e.key]; if (k && e.target.tagName !== 'INPUT') { wol.vy += k[0]; wol.vp += k[1]; e.preventDefault(); } if (e.key === 'Tab') { const f = $$('button,input', caly).filter(b => b.offsetParent), j = f.indexOf(document.activeElement); e.preventDefault(); f[(j + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); } });
  const wskaz = (x, y) => { const i = traf(x, y); wybierz(i >= 0 && nazwa(model.parts[i].name) && i !== ui.wyb ? i : -1); };
  // w sklepie aparat obraca się palcem albo myszą prosto na stronie; ruch w pionie nadal przewija
  const scena = $('#scena'); let chw = null; const mozna = () => wSklepie() && !ui.wolny && scrollY < uklad.E[SKLEP] + uklad.SH * .7;
  scena.addEventListener('click', e => { if (obec(7) > .5) wskaz(e.clientX, e.clientY); });
  scena.addEventListener('pointerdown', e => { if (!mozna() || !e.isPrimary) return; chw = { id: e.pointerId, x: e.clientX, t: e.timeStamp }; witryna.trzyma = true; witryna.v = 0; scena.setPointerCapture(e.pointerId); html.classList.add('obraca'); });
  scena.addEventListener('pointermove', e => { if (chw?.id !== e.pointerId) return; const dx = e.clientX - chw.x, dt = Math.max(8, e.timeStamp - chw.t) / 1000; chw.x = e.clientX; chw.t = e.timeStamp; witryna.obr += dx * .46; witryna.v = mix(witryna.v, dx * .46 / dt, .4); budz(); });
  for (const n of ['pointerup', 'pointercancel']) scena.addEventListener(n, e => { if (chw?.id !== e.pointerId) return; chw = null; witryna.trzyma = false; witryna.v = zac(witryna.v, -420, 420); html.classList.remove('obraca'); });
  // lista części
  const L = $('#lista-tresc'), G = {}; for (const p of model.parts) { const e = nazwa(p.name); if (e) (G[grupa(p.name)] ||= []).push([e[0], p.id]); } for (const g of ['Obiektyw', 'Obudowa i sterowanie', 'Wnętrze']) { const h = document.createElement('h3'), u = document.createElement('ul'); h.textContent = `${g}, ${G[g].length}`; for (const [n, id] of G[g].sort((a, b) => a[0].localeCompare(b[0], 'pl', { numeric: true }))) { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.dataset.id = id; li.append(b); u.append(li); } L.append(h, u); }
  L.onclick = e => { const b = e.target.closest('button'); if (b) { $('#lista').close(); wybierz(+b.dataset.id); } }; $('#b-lista').onclick = () => panel($('#lista'));
}
function przelacz(b, f, on, off) { b.addEventListener('click', () => { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', v); const s = b.querySelector('span'); if (s && on) s.textContent = v ? on : off; f(v); budz(); }); }
function przyciski() {
  przelacz($('#pod-spust'), v => ui.pod = +v, 'Zamknij obudowę', 'Zajrzyj pod spust'); przelacz($('#b-srodek'), v => ui.srodek = +v, 'Zamknij obiektyw', 'Zajrzyj do środka'); przelacz($('#b-karta'), v => ui.karta = +v, 'Wsuń kartę', 'Wysuń kartę'); przelacz($('#b-obrot'), v => ui.obrot = +v);
  przelacz($('#b-mozaika'), v => { ui.moz = +v; ruch.mozaika(v); }, 'Wróć do matrycy', 'Pokaż punkty na matrycy'); $('#b-kadr').onclick = () => { if (A) kadr(lvN + 1); };
}

/* ───────── start ───────── */
async function start() {
  html.classList.add('przed'); osadz({ $, $$, sekcje, nazwy: NAZWY, cicho: cicho.matches, dotyk, idz, doPolki, most, dane: () => panel($('#dane')), caly: calyOtworz, naMenu }); ruch = new Ruch({ $, $$, sekcje, cicho: cicho.matches, dotyk, budz });
  zepnij(); przyciski(); mierz(true); if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const adres = location.hash, hash = sekcje.findIndex(s => '#' + s.id === adres), naSklep = adres === '#sklep' || adres === '#akcesoria', zIntro = !cicho.matches && hash < 0 && !naSklep && scrollY < 40; const naMiejsce = () => { if (hash >= 0) scrollTo(0, uklad.S[hash] + 2); else if (naSklep) scrollTo(0, adres === '#sklep' ? uklad.E[SKLEP] : naPolke()); else return; t = tCel = naT(scrollY); yOst = scrollY; }; naMiejsce();
  const intro = new Intro($('#intro'));
  // komputer: Lenis wygładza kółko i gładzik; ekran dotykowy: przewija system, a Lenis prowadzi tylko skoki między rozdziałami
  lenis = new Lenis(dotyk ? { autoRaf: false, eventsTarget: document.createElement('div') } : { autoRaf: false, lerp: .105, wheelMultiplier: .95 }); lenis.on('scroll', ScrollTrigger.update); if (dotyk) addEventListener('touchstart', () => { if (lenis.isScrolling === 'smooth') lenis.reset(); }, { passive: true });
  $$('[data-foto]').forEach(i => i.src = FOTO[i.dataset.foto]); await pauza();
  await Promise.all([...Object.entries(FOTO).map(async ([n, s]) => { obraz[n] = await wczytaj(s); }), wczytaj(KADR).then(i => obraz.kadr = i), wczytaj(PLUSK).then(i => obraz.plusk = i), document.fonts.load('400 80px Righteous', 'FOT 24 fot'), document.fonts.load('400 80px Righteous', 'ĘÓŁŚ'), document.fonts.load('700 20px Figtree', 'LV 1/500'), document.fonts.load('500 20px Figtree', 'aą'), document.fonts.load('500 20px Newsreader', 'aą'), document.fonts.load('italic 500 20px Newsreader', 'aą')].map(p => Promise.resolve(p).catch(() => 0)));
  widgety({ $, obraz, ui, budz, cicho, gl, zac, mix, blysk: (guzik, wPunkt) => { ui.press = 1; ruch.migawka(guzik, wPunkt); setTimeout(() => ui.press = $('#b-ostrosc').getAttribute('aria-pressed') === 'true' ? .45 : 0, 150); }, karta: v => ruch.karta(v), af: v => ustaw({ af: v }), lupa: koniec => ustaw({ lupa: koniec ? { src: KADR, trasa: cicho.matches ? TRASA.slice(-1) : TRASA, koniec } : null }) }); odbitka = podpisFinalu({ $, obraz, cicho: cicho.matches, dotyk, ruch, srodek: () => fin ? [fin.x, fin.y] : [uklad.W * .5, uklad.SH * .43] });
  mierz(true); naMiejsce(); ost = document.timeline?.currentTime ?? performance.now(); gsap.ticker.add(klatka); wstrzymaj = true;
  try {
    model = rozpakuj(bajty(MODEL)); await pauza(); A = new Aparat($('#scena'), model, { dpr: Math.min(devicePixelRatio || 1, 2) }); if (/podglad/.test(location.search)) window.fot = { A, ui, pl, wol, wej, kino, sklep, most, idz, traf, wybierz, intro, ruch, lenis, gsap, SKLEP, pole, get witryna() { return witryna; }, get tlo() { return tlo; }, get t() { return t; }, get uklad() { return uklad; }, naY, naT, gotowe: () => przygotowane, stoj(v) { wstrzymaj = v; }, klatka(v) { wstrzymaj = true; wej.v = 1; wej.start = 0; Object.assign(pl, ui); if (v !== undefined) { przeskocz(naY(v)); t = tCel = v; } lvAnim.v = 1; faza.moz = ui.moz; hud(scrollY); etStan = '?'; for (let i = 0; i < 4; i++) rysuj(.5, scrollY); return scrollY; } }; await pauza();
    witryna = new Witryna(A, { budz, klik, cicho: cicho.matches }); await pauza(); witryna.dodaj(rozpakuj(bajty(DODATKI))); witryna.zaloz(sklep.zestaw, true); await pauza();
    tlo = new Tlo(A.tlo); pyl = { uW: tlo.u.uW, uN: tlo.u.uN, uC: tlo.u.uC, uMy: { value: new Vector2() }, uPrz: { value: 0 }, uSila: { value: 1 } }; new Pyl(A.tlo, dotyk ? 34 : 54, false, pyl); new Pyl(A.przod, dotyk ? 9 : 14, true, pyl); blik = new Blik(A.przod); blik.u.uW = tlo.u.uW; blik.m.material.uniforms.uW = tlo.u.uW;
    for (const [, id] of SLOWA) slowa[id] = new Slowo(A.tlo); lit = [new Slowo(A.tlo, [[.80, .985, 1], [1, 1, 1]]), new Slowo(A.tlo, [[.30, .72, 1], [.55, .90, 1]])]; przygotujCzesci();
    for (const n of LV) lvTex[n] = podgladLV(n); foto.schody = new Texture(obraz.schody); foto.schody.colorSpace = SRGBColorSpace; foto.schody.needsUpdate = true; A.u.uEkA.value = A.u.uEkB.value = lvTex.luk; A.lcd.rysuj({ czas: '1/500', f: '8', iso: '100' });
    A.rozmiar(uklad.W, uklad.H, uklad.pion ? 30 : 32); tlo.u.uW.value.set(uklad.W, uklad.H); napisy(); osCzasu(); przygotowane = true; ustaw({ gotowe: true }); zepnijScene(); await pauza(); if (zIntro) wej.v = 0; blik.ustaw(.5, .5, .01); witryna.rozgrzej(() => A.rysuj({ wnetrze: true })); await pauza(); rysuj(.016, scrollY); // pierwsze klatki kompilują shadery i wysyłają siatki, zanim ruszy intro
  } catch (e) { console.error(e); A = null; przygotowane = false; html.classList.add('brak-gl'); const p = document.createElement('img'); p.id = 'plakat'; p.alt = 'Aparat fot 24 na pomarańczowym tle'; p.src = PLAKAT; $('#scena').replaceWith(p); }
  const odslon = () => {
    html.classList.remove('przed'); przeskocz(0); t = tCel = 0; yOst = 0; wej.v = 0; wej.start = performance.now(); ruch.strzal(1); ruch.start(true); budz();
    if (A) gsap.delayedCall(.95, () => { if (t > .3 || ui.wolny) return; A.rzut([0, 0, 107], E3); ruch.zlap(E3.x, E3.y, $('#kup-od')); }); // złapane światło kończy lot na guziku „Kup”
  }, zagraj = () => { wej.v = 0; wej.start = 0; intro.graj({ pion: uklad.pion && !uklad.plasko, odslon }); };
  $('#hud-prawo').onclick = () => { if (cicho.matches) return idz(0); html.classList.add('przed'); zagraj(); };
  wstrzymaj = false; ost = document.timeline?.currentTime ?? performance.now(); if (zIntro) zagraj(); else { intro.usun(); html.classList.remove('przed'); wej.v = 1; ruch.start(false); budz(); }
}
start();
