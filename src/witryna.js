// Witryna: aparat na sklepowej ladzie. Zakłada i zdejmuje akcesoria, odkręca obiektyw, daje się obracać palcem i pilnuje, żeby cały zestaw mieścił się w kadrze.
import { gsap } from 'gsap';
import { Quaternion, Vector3 } from 'three';
import { Akcesoria, ZOOM } from './akcesoria.js';
import { skrajne, chmura, pudelko, zmiesc, kat } from './kadr.js';

const F = [0, 4, 26], PROSTO = new Quaternion();
export const zsuwany = n => ZOOM.test(n); // część obiektywu 18–135, która schodzi razem z nim

export class Witryna {
  constructor(A, { budz, klik, cicho }) {
    Object.assign(this, { A, budz, klik, cicho }); this.zestaw = { szklo: 'zoom', dodatki: [] }; this.bez = 0; this.akc = null; this.podloga = null;
    this.punkty = skrajne(A.model); this.p = null; this.obr = 0; this.v = 0; this.trzyma = false; this.q = new Quaternion(); this.policz();
  }
  dodaj(model) {
    this.akc = new Akcesoria(this.A, model); this.punktyA = skrajne(model); const n = new Set(this.akc.rzeczy.statyw?.czesci), pa = model.parts;
    if (n.size) { const { a, b, srodek } = pudelko(chmura([{ punkty: this.punktyA, parts: pa, stan: pa.map((q, i) => ({ p: new Vector3(...q.loc), q: PROSTO, s: n.has(i) ? 1 : 0 })) }])); this.podloga = { p: [srodek[0], a[1], srodek[2]], r: (b[0] - a[0]) / 2 }; } // gdzie statyw dotyka ziemi i jak szeroko stoi
    this.zaloz(this.zestaw, true);
  }
  na(zestaw = this.zestaw) { return new Set(zestaw.szklo === 'jasny' ? [...zestaw.dodatki, 'obiektyw'] : zestaw.dodatki); }

  /* obrys zestawu w spoczynku: z niego liczy się kadr */
  policz() {
    const { parts } = this.A.model, bezZoomu = this.zestaw.szklo !== 'zoom', stoi = (q, jest) => ({ p: new Vector3(...q.loc), q: PROSTO, s: jest ? 1 : 0 });
    const z = [{ punkty: this.punkty, parts, stan: parts.map(q => stoi(q, !(bezZoomu && ZOOM.test(q.name)))) }];
    if (this.akc) { const w = new Set([...this.na()].flatMap(id => this.akc.rzeczy[id]?.czesci ?? [])), pa = this.akc.model.parts; z.push({ punkty: this.punktyA, parts: pa, stan: pa.map((q, i) => stoi(q, w.has(i))) }); }
    this.P = chmura(z); this.pud = pudelko(this.P); this.brudne = true;
  }

  /* zmiana zestawu: rzecz nadlatuje, dobija do mocowania i klika */
  zaloz(zestaw, odRazu = false) {
    this.zestaw = zestaw; this.policz(); const ma = this.na(), bez = zestaw.szklo === 'zoom' ? 0 : 1, szybko = odRazu || this.cicho; gsap.killTweensOf(this, 'bez');
    if (szybko) this.bez = bez; else if (this.bez !== bez) gsap.to(this, { bez, duration: bez ? .62 : .8, delay: bez ? 0 : .28, ease: bez ? 'power2.in' : 'power3.out', onUpdate: this.budz, onComplete: () => !bez && this.klik('zoom') });
    for (const [id, r] of Object.entries(this.akc?.rzeczy ?? {})) {
      const v = ma.has(id) ? 1 : 0; gsap.killTweensOf(r); if (szybko) { r.v = v; continue; } if (r.v === v) continue;
      gsap.to(r, { v, duration: v ? .72 : .46, delay: v && id === 'obiektyw' ? .4 : 0, ease: v ? 'power3.inOut' : 'power2.in', onUpdate: this.budz, onComplete: () => v && this.klik(id) });
    }
    this.budz();
  }
  get stoi() { return this.podloga ? this.akc.rzeczy.statyw.v : 0; } // na ile statyw jest już rozstawiony
  /* pierwsze narysowanie wszystkich akcesoriów naraz, jeszcze pod ekranem ładowania: potem żadne nie zacina się przy pojawieniu */
  rozgrzej(rysuj) { if (!this.akc) return; const r = Object.values(this.akc.rzeczy), v = r.map(x => x.v); r.forEach(x => x.v = 1); this.akc.uloz(1); rysuj(); r.forEach((x, i) => x.v = v[i]); this.akc.uloz(0); }

  /* wysoki i wąski zestaw nie zasłania całego napisu, więc może sięgnąć wyżej i być większy */
  kadruj(z, ky, pole) {
    const q = kat(ky, z.kp, z.kr, this.q), c = zmiesc(this.A, this.P, q, F, pole), luz = Math.min(1, Math.max(0, (.78 - c.szer / pole.w) / .26)) * (pole.zapas || 0);
    return luz < 1 ? c : zmiesc(this.A, this.P, q, F, { x: pole.x, w: pole.w, y: pole.y - luz, h: pole.h + luz });
  }
  /* poza w sklepie: do ujęcia z osi czasu dochodzi obrót palcem i dopasowanie do tego, co jest założone */
  poza(z, w, dt, pole) {
    if (!this.trzyma) { this.obr += this.v * dt; this.v *= Math.exp(-dt * 2.4); if (Math.abs(this.v) > 1) this.budz(); }
    const ky = z.ky + this.obr; if (this.brudne || Math.abs(ky - this.ky) > 1.5) { const c = this.kadruj(z, ky, pole); this.cel = { x: c.x, y: c.y, s: Math.log(c.s) }; this.ky = ky; this.brudne = false; }
    this.p ??= { ...this.cel }; const k = w < .02 ? 1 : 1 - Math.exp(-dt * 6.5); let ruch = 0; for (const n in this.cel) { const d = this.cel[n] - this.p[n]; this.p[n] += d * k; ruch += Math.abs(d) * (n === 's' ? 200 : 1); } if (ruch > .4) this.budz();
    z.ky += this.obr * w; z.x += (this.p.x - z.x) * w; z.y += (this.p.y - z.y) * w; z.s += (this.p.s - z.s) * w;
  }
  odNowa() { this.brudne = true; this.p = null; } // nowy rozmiar okna
}
