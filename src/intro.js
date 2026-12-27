// Intro: aparat widziany z góry świeci na papier i odsłania słowo „fot”. Litery narysowane ręcznie: gruby trzon, cienka kreska.
const F = 'M8 0H372V26C300 28 262 40 262 92V452H396V480H262V560C262 662 284 712 338 712C362 712 372 700 372 684C372 664 352 654 352 622C352 586 378 562 414 562C452 562 480 590 480 632C480 694 424 738 342 738C204 738 112 668 112 540V480H12V452H112V92C112 40 80 28 8 26Z';
const O = 'M288 -14C452 -14 556 92 556 240S452 494 288 494S20 388 20 240S124 -14 288 -14ZM288 14C216 14 186 86 186 240S216 466 288 466S390 394 390 240S360 14 288 14Z';
const T = 'M104 452V128C104 34 158 -14 246 -14C338 -14 388 46 394 148H366C362 76 338 36 302 36C268 36 254 62 254 112V452H384V480H254V640H226C206 552 134 490 14 482V452Z';
const zac = x => x < 0 ? 0 : x > 1 ? 1 : x, mix = (a, b, x) => a + (b - a) * x, exp = x => x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2, odb = x => { const c = 1.9; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
const K = [ // [czas, x, y, kąt°, rozwarcie°, skala]
  [0, .5, -.24, -250, 0, 1], [.62, .5, .45, 0, 0, 1], [1.0, .5, .45, 78, 0, 1], [1.28, .5, .43, 90, 30, 1], [1.62, .5, .42, 96, 31, 1], [1.95, .25, .27, 36, 30, 1.04], [2.28, .26, .28, 33, 30, 1.04], [2.62, .77, .24, 143, 31, 1.08], [2.92, .76, .25, 147, 31, 1.08], [3.22, .17, .52, 0, 33, 1.12], [3.5, .18, .52, -2, 33, 1.12], [3.86, 1.5, .5, 0, 26, 1.12],
];
export class Intro {
  constructor(el) { this.el = el; this.c = el.querySelector('canvas'); this.x = this.c.getContext('2d'); this.P = [[new Path2D(F), 500], [new Path2D(O), 576], [new Path2D(T), 440]]; el.querySelector('#pomin').onclick = () => this.stop(); this.klaw = e => { if (e.key === 'Escape') this.stop(); }; }
  usun() { this.el.hidden = true; }
  graj(koniec) {
    this.el.hidden = false; this.el.className = 'gra'; this.kon = koniec; this.gra = true; const b = this.el.querySelector('#pomin'); b.hidden = false; addEventListener('keydown', this.klaw); const d = Math.min(devicePixelRatio || 1, 2), w = innerWidth, h = this.el.clientHeight; this.c.width = w * d; this.c.height = h * d; this.w = w; this.h = h; this.d = d; let s = 0;
    const kl = t => { if (!this.gra) return; if (!s) s = t; const u = (t - s) / 1000; if (u > 3.9) return this.stop(); this.rys(u); requestAnimationFrame(kl); }; requestAnimationFrame(kl);
  }
  stop() { if (!this.gra) return; this.gra = false; removeEventListener('keydown', this.klaw); this.el.classList.add('koniec'); this.kon?.(); setTimeout(() => { if (!this.gra) this.el.hidden = true; }, 720); }
  rys(t) {
    const { x, w, h, d } = this; let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = zac((t - a[0]) / (b[0] - a[0])), hold = Math.hypot(a[1] - b[1], a[2] - b[2]) < .05, e = i === 0 ? odb(Math.min(1, u * 1.02)) : hold ? u : i === K.length - 2 ? u * u : exp(u), v = k => mix(a[k], b[k], e), S = Math.min(w, h * 1.15) / 760 * v(5) * (w < 700 ? 1.25 : 1);
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); const px = v(1) * w, py = v(2) * h, kat = (i === 0 ? mix(a[3], b[3], 1 - (1 - u) ** 2) : v(3)) * Math.PI / 180, roz = v(4) * Math.PI / 180, ob = odb(zac((t - .5) / .34));
    const lx = px + Math.cos(kat) * 74 * S, ly = py + Math.sin(kat) * 74 * S;
    if (roz > .002) { const R = Math.hypot(w, h) * 1.6, p = new Path2D(), s = 26 * S, nx = -Math.sin(kat), ny = Math.cos(kat); p.moveTo(lx + nx * s, ly + ny * s); p.lineTo(lx + nx * s + Math.cos(kat + roz) * R, ly + ny * s + Math.sin(kat + roz) * R); p.lineTo(lx - nx * s + Math.cos(kat - roz) * R, ly - ny * s + Math.sin(kat - roz) * R); p.lineTo(lx - nx * s, ly - ny * s); p.closePath();
      x.save(); x.clip(p); const g = x.createRadialGradient(lx, ly, 0, lx, ly, Math.hypot(w, h) * .95); g.addColorStop(0, '#fff0da'); g.addColorStop(1, '#f1d3b4'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      const wys = Math.max(h * .47, w * .30), k = wys / 740, sz = 1516 * k, od = wys * 1.02; x.fillStyle = '#93350a'; for (let r = -1; r < 3; r++) for (let q = -2; q < 3; q++) { let cx = q * sz + (r & 1 ? -sz * .42 : sz * .06) - t * w * .035 * (r & 1 ? 1 : -1); const y0 = h * .5 + wys * .36 + (r - .5) * od; for (const [pp, ad] of this.P) { x.setTransform(d * k, 0, 0, -d * k, d * cx, d * y0); x.fill(pp, 'evenodd'); cx += ad * k; } } x.restore(); x.setTransform(d, 0, 0, d, 0, 0); }
    // aparat z góry
    x.translate(px, py); x.rotate(kat); x.scale(S, S); x.fillStyle = 'rgba(90,40,10,.14)'; x.beginPath(); x.roundRect(-34 + 7, -72 + 12, 68, 144, 18); x.fill(); x.fillStyle = '#8f3206';
    if (ob > 0) { const n = mix(-190, 0, ob); x.save(); x.beginPath(); x.roundRect(28 + n * -1 * (1 - zac(ob)) * .6, -31, 47, 62, 9); x.fill(); x.fillStyle = '#7b2904'; x.fillRect(48 + -n * (1 - zac(ob)) * .6, -31, 5, 62); x.restore(); } x.fillStyle = '#8f3206'; x.beginPath(); x.roundRect(-34, -72, 68, 144, 18); x.fill(); x.fillStyle = '#a5400f'; x.beginPath(); x.roundRect(-34, -20, 52, 40, 9); x.fill(); x.beginPath(); x.arc(6, -52, 9.5, 0, 7); x.fill();
    x.setTransform(d, 0, 0, d, 0, 0); if (t > 3.6) { x.fillStyle = `rgba(255,255,255,${zac((t - 3.6) / .26)})`; x.fillRect(0, 0, w, h); }
  }
}
