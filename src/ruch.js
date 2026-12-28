// Ruch w warstwie strony: GSAP i ScrollTrigger. Kamera 3D ma własny silnik w main.js, a tu dzieje się cała reszta.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ustaw, iskry } from './wyspy.jsx';

gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ autoRefreshEvents: 'none', ignoreMobileResize: true }); // układ liczy main.js, więc odświeżanie też jest po jego stronie

/* wartości, które main.js dokłada do pozy z przewijania */
export const kop = { s: 0, kp: 0, y: 0, j: 0 }; // drgnięcie korpusu i błysk tła
export const swiatlo = { v: 0 };                // żar karty pamięci w czasie zapisu
export const cel = { k: 1, a: 0 };              // ramka ostrości na wybranej części
export const faza = { moz: 0 };                 // punkty na matrycy

const ZASLONA = 'inset(0% 0% 100% 0% round 16px)', OTWARTA = 'inset(0% 0% 0% 0% round 16px)', BEBEN = { transformPerspective: 1300, transformOrigin: '50% 50% -200px' };

export class Ruch {
  constructor({ $, $$, sekcje, cicho, dotyk, budz }) {
    Object.assign(this, { $, $$, sekcje, cicho, dotyk, budz, wid: new Set(), trig: [], wolno: false, runda: 0, byl: false });
    if (cicho) ustaw({ widziane: sekcje.map((_, i) => i) }); else { gsap.set($$('.miara'), { '--k': 0, '--g': 0 }); gsap.set($$('.widget .kadr'), { clipPath: ZASLONA }); }
  }

  /* karty wjeżdżają i odjeżdżają jak na bębnie obiektywu; na ekranach dotykowych przewija je sam palec, bez poprawiania w skrypcie */
  rozbierz() { this.ctx?.revert(); this.ctx = null; this.trig = []; }
  przebuduj({ S, E, KH, SH, pion }) {
    this.rozbierz(); if (this.cicho) return;
    this.ctx = gsap.context(() => this.sekcje.forEach((s, i) => {
      const L = this.$('.lewa', s); if (!L) return;
      this.trig[i] = ScrollTrigger.create({ start: S[i] - (pion ? KH[i] * .6 : SH * .5), end: E[i] + SH * .5, onToggle: t => t.isActive && this.pokaz(i) }); if (pion || this.dotyk) return;
      if (i) gsap.fromTo(L, { ...BEBEN, rotationX: -36, z: -110 }, { rotationX: 0, z: 0, ease: 'power1.out', scrollTrigger: { start: S[i] - SH * .86, end: S[i], scrub: true } });
      gsap.fromTo(L, { ...BEBEN, rotationX: 0, z: 0 }, { rotationX: 36, z: -110, ease: 'power1.in', immediateRender: false, scrollTrigger: { start: E[i], end: E[i] + KH[i] + SH * .15, scrub: true } });
    }));
  }

  /* rozdział pokazuje się raz: nagłówek i liczba w wyspach, tutaj kreska i gwiazdka */
  pokaz(i) { if (!this.wolno || this.wid.has(i)) return; this.wid.add(i); ustaw({ widziane: [...this.wid] }); this.miara(i); }
  miara(i) { const m = this.$('.miara', this.sekcje[i]); if (m && !this.cicho) gsap.timeline({ delay: i ? .1 : .7 }).fromTo(m, { '--k': 0 }, { '--k': 1, duration: 1, ease: 'power3.inOut' }).fromTo(m, { '--g': 0 }, { '--g': 1, duration: .8, ease: 'back.out(2)' }, .5); }

  /* start po intro, a przy „Jeszcze raz” jeszcze raz */
  start(poIntro) {
    this.wolno = true; if (this.cicho) return; this.byl = false; ustaw({ runda: ++this.runda }); if (this.wid.has(0)) this.miara(0); this.trig.forEach((t, i) => t?.isActive && this.pokaz(i));
    if (!this.io) { this.io = new IntersectionObserver(z => z.forEach(e => { if (!e.isIntersecting) return; this.io.unobserve(e.target); gsap.fromTo(this.$('.kadr', e.target), { clipPath: ZASLONA }, { clipPath: OTWARTA, duration: .85, delay: .1, ease: 'power3.inOut', clearProps: 'clipPath' }); }), { threshold: .3 }); this.$$('.widget').forEach(w => this.io.observe(w)); }
    if (!poIntro) return; const s = this.sekcje[0], L = this.$('.lewa', s), e = getComputedStyle(L).display === 'contents' ? this.$('.karta', s) : L;
    gsap.fromTo(e, { ...BEBEN, rotationX: this.dotyk ? 0 : -44, y: this.dotyk ? 120 : 90, z: this.dotyk ? 0 : -160 }, { rotationX: 0, y: 0, z: 0, duration: 1.3, ease: 'power4.out', clearProps: 'transform' });
  }

  /* zdjęcie: iskry spod palca, drgnięcie korpusu, błysk */
  migawka(guzik, wPunkt) {
    if (this.cicho) return; const r = guzik.getBoundingClientRect(); iskry(r.left + r.width / 2, r.top + r.height / 2, wPunkt); this.strzal(wPunkt ? .5 : .26);
  }
  strzal(moc) {
    if (this.cicho) return; gsap.killTweensOf(kop); gsap.timeline({ onUpdate: this.budz }).to(kop, { s: .028, kp: 1.7, y: 5, duration: .05, ease: 'power3.out' }, 0).to(kop, { s: 0, kp: 0, y: 0, duration: 1.05, ease: 'elastic.out(1, .38)' }).fromTo(kop, { j: moc }, { j: 0, duration: .15 + moc * 1.5, ease: 'power2.out' }, 0);
  }
  karta(v) { gsap.killTweensOf(swiatlo); if (v && !this.cicho) gsap.to(swiatlo, { v: .6, duration: .4, ease: 'sine.inOut', repeat: -1, yoyo: true, onUpdate: this.budz }); else gsap.to(swiatlo, { v: 0, duration: .8, onUpdate: this.budz }); }
  mozaika(v) { gsap.killTweensOf(faza); faza.moz = 0; if (v) gsap.to(faza, { moz: 1, duration: this.cicho ? 0 : 2.6, delay: this.cicho ? 0 : 2.6, ease: 'none', onUpdate: this.budz }); }
  celuj() { gsap.killTweensOf(cel); if (this.cicho) { cel.k = cel.a = 1; return; } gsap.fromTo(cel, { k: 1.8, a: 0 }, { k: 1, a: 1, duration: .5, ease: 'back.out(1.7)', onUpdate: this.budz }); }

  /* finał: ostatni błysk, a potem kreska na podpis */
  final() {
    if (this.cicho) return; const p = this.$('.podpisz'); if (!this.byl) { this.byl = true; gsap.killTweensOf(kop, 'j'); gsap.fromTo(kop, { j: .42 }, { j: 0, duration: 1.2, ease: 'power2.out', onUpdate: this.budz }); }
    gsap.fromTo(p, { '--k': 0 }, { '--k': 1, duration: .95, delay: .15, ease: 'power3.inOut', overwrite: true }); gsap.fromTo(this.$('label', p), { filter: 'blur(9px)', opacity: 0 }, { filter: 'blur(0px)', opacity: 1, duration: .8, delay: .1, ease: 'power2.out', overwrite: true, clearProps: 'filter,opacity' });
  }

  /* panele: wiersze wsuwają się za panelem */
  wiersze(d) { if (!this.cicho) gsap.fromTo(this.$$('dl>div,h3,li', d).slice(0, 34), { x: 34, opacity: 0 }, { x: 0, opacity: 1, duration: .55, delay: .06, stagger: { amount: .38 }, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity' }); }
}
