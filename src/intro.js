// Intro: noc, w obiektywie została resztka światła, migawka i jest dzień. Kamera 3D jest ta sama co na stronie, więc między intro a stroną nie ma szwu.
import { gsap } from 'gsap';

/* ujęcie z intro: main.js miesza je z pozą strony w proporcji `w` */
export const kino = { w: 0, noc: 0, eks: 1, sw: 0, blik: 0, bx: 0, by: 0, ky: 0, kp: 0, kr: 0, s: 1, x: .5, y: .5 };

const N = 7, TAU = Math.PI * 2, KLIK = 2.3; // siedem listków jak w prawdziwej przysłonie; KLIK to sekunda, w której zamyka się migawka

/* r: promień otworu w pikselach. Każdy listek zaczyna się na krawędzi otworu i ciągnie poza ekran */
function listki(x, w, h, cx, cy, r, obrot) {
  const daleko = Math.hypot(w, h) * 1.25, P = [], K = []; x.clearRect(0, 0, w, h);
  for (let k = 0; k < N; k++) { const a = obrot + k / N * TAU, b = a + Math.PI / 2 + Math.PI / N; P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); K.push([Math.cos(b), Math.sin(b)]); }
  for (let k = 0; k < N; k++) {
    const A = P[k], B = P[(k + 1) % N], da = K[(k + N - 1) % N], db = K[k], fa = [A[0] + da[0] * daleko, A[1] + da[1] * daleko], fb = [B[0] + db[0] * daleko, B[1] + db[1] * daleko], n = [db[1], -db[0]];
    const g = x.createLinearGradient(A[0], A[1], A[0] + n[0] * daleko * .55, A[1] + n[1] * daleko * .55); g.addColorStop(0, '#2c1208'); g.addColorStop(.12, '#1a0a05'); g.addColorStop(1, '#070302');
    x.beginPath(); x.moveTo(...A); x.lineTo(...B); x.lineTo(...fb); x.lineTo(...fa); x.closePath(); x.fillStyle = x.strokeStyle = g; x.lineWidth = 1.5; x.fill(); x.stroke();
    x.beginPath(); x.moveTo(...A); x.lineTo(...fb); x.strokeStyle = 'rgba(255,170,96,.42)'; x.lineWidth = 1.25; x.stroke();
  }
}

export class Intro {
  constructor(el) {
    this.el = el; this.c = el.querySelector('canvas'); this.x = this.c.getContext('2d'); this.otwor = { r: 0 };
    el.querySelector('#pomin').onclick = () => this.stop(); this.klaw = e => { if (e.key === 'Escape') this.stop(); };
  }
  usun() { this.tl?.kill(); this.el.hidden = true; }

  /* odslon: wywołane przy zamkniętej migawce, wtedy strona pod spodem wchodzi na swoje miejsce */
  graj({ pion, odslon }) {
    const { el, otwor } = this, d = Math.min(devicePixelRatio || 1, 1.5), w = el.clientWidth || innerWidth, h = (el.hidden = false, el.clientHeight), [l1, l2] = el.querySelectorAll('.i-linia'), slowa = [...l1.querySelectorAll('i')], cel = el.querySelector('.i-cel'), pomin = el.querySelector('#pomin');
    el.className = 'gra'; pomin.hidden = false; addEventListener('keydown', this.klaw); this.gra = true; this.c.width = w * d; this.c.height = h * d; this.x.setTransform(d, 0, 0, d, 0, 0);
    const X = pion ? .5 : .665, Y = pion ? .40 : .5, max = Math.hypot(Math.max(X, 1 - X) * w, Math.max(Y, 1 - Y) * h) / Math.cos(Math.PI / N) * 1.02, bok = Math.min(w, h) * (pion ? .5 : .42);
    cel.style.cssText = `left:${X * w - bok / 2}px;top:${Y * h - bok / 2}px;width:${bok}px;height:${bok}px`; let byl = -1; const rys = () => { if (otwor.r === byl) return; byl = otwor.r; if (byl >= 1) return this.x.clearRect(0, 0, w, h); listki(this.x, w, h, X * w, Y * h, byl * max, .35 + (1 - byl) * 1.15); };
    otwor.r = 0; rys(); Object.assign(kino, { w: 1, noc: 1, eks: .1, sw: -2.5, blik: 0, bx: -.75, by: .55, ky: -47, kp: 15, kr: -7, s: 1, x: X, y: Y }); gsap.killTweensOf(kino); this.tl?.kill(); gsap.set([l1, l2, cel], { autoAlpha: 1, x: 0, filter: 'none' });
    this.tl = gsap.timeline({ onUpdate: rys })
      .to(otwor, { r: 1, duration: 1.05, ease: 'power3.inOut' }, .05)
      .to(kino, { eks: .92, duration: 1.15, ease: 'power2.out' }, .15).to(kino, { sw: .1, duration: KLIK, ease: 'sine.inOut' }, 0).to(kino, { ky: -17, kp: 5, kr: 0, s: 1.14, duration: KLIK, ease: 'sine.inOut' }, 0)
      .to(kino, { blik: 1, duration: .4, ease: 'sine.out' }, .55).to(kino, { bx: .55, by: -.5, duration: 1.35, ease: 'sine.inOut' }, .4).to(kino, { blik: .22, duration: .7, ease: 'sine.inOut' }, 1.05)
      .fromTo(slowa, { yPercent: 125 }, { yPercent: 0, duration: .7, stagger: .11, ease: 'power4.out' }, .42).fromTo(l2, { autoAlpha: 0, scale: 1.18, filter: 'blur(14px)' }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: .34, ease: 'power3.out' }, 1.58)
      .to(l1, { autoAlpha: 0, filter: 'blur(12px)', duration: .26, ease: 'power2.in' }, 1.36).fromTo(cel, { autoAlpha: 0, scale: 1.7 }, { autoAlpha: 1, scale: 1, duration: .42, ease: 'back.out(1.8)' }, 1.52).set(cel, { className: 'i-cel ostro' }, 1.95)
      .to(otwor, { r: 0, duration: .13, ease: 'power2.in' }, KLIK).set([l2, cel], { autoAlpha: 0 }, KLIK + .13)
      .call(() => { kino.noc = 0; kino.eks = 1; kino.blik = 0; el.className = 'koniec'; pomin.hidden = true; odslon(); }, null, KLIK + .15)
      .to(otwor, { r: 1, duration: .62, ease: 'power3.out' }, KLIK + .19).to(kino, { w: 0, duration: 1.9, ease: 'expo.out' }, KLIK + .19).to(kino, { sw: 0, duration: 1.4, ease: 'power2.out' }, KLIK + .19).to(kino, { ky: -58, duration: 1.9, ease: 'expo.out' }, KLIK + .19)
      .call(() => { this.gra = false; removeEventListener('keydown', this.klaw); cel.className = 'i-cel'; el.hidden = true; }, null, KLIK + .84);
  }
  stop() { if (this.gra && this.tl.time() < KLIK - .02) this.tl.time(KLIK - .02); } // „Pomiń” od razu naciska spust
}
