// Wyspy React: komponenty React Bits i sklep osadzone w gotowym HTML-u strony. Jest jeden korzeń, reszta to portale.
// Treść rozdziałów zostaje w index.html, więc bez skryptu i dla wyszukiwarek strona mówi to samo.
import { createRoot } from 'react-dom/client';
import { createPortal, flushSync } from 'react-dom';
import { Component, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { gsap } from 'gsap';
import ClickSpark from './bits/ClickSpark.jsx';
import Counter from './bits/Counter.jsx';
import FocusLens from './bits/FocusLens.jsx';
import Magnet from './bits/Magnet.jsx';
import ShinyText from './bits/ShinyText.jsx';
import SplitText from './bits/SplitText.jsx';
import SpotlightCard from './bits/SpotlightCard.jsx';
import StaggeredMenu from './bits/StaggeredMenu.jsx';
import TrueFocus from './bits/TrueFocus.jsx';
import { Zestaw, Polka, Podglad, Kasa, ileSztuk } from './sklep.jsx';
import { koszyk } from './koszyk.js';
import { WERSJE, zl } from './towary.js';

/* ───────── stan wspólny: zapisuje go main.js, czytają wyspy ───────── */
let stan = { pion: false, akt: 0, widziane: [], runda: 0, czesci: 121, af: 'spokoj', lupa: null, gotowe: false, towar: null, koszyk: false };
const sluchacze = new Set(), subskrybuj = f => { sluchacze.add(f); return () => sluchacze.delete(f); };
export const ustaw = zm => { stan = { ...stan, ...zm }; sluchacze.forEach(f => f()); };
const useStan = wybor => useSyncExternalStore(subskrybuj, () => wybor(stan));

class Zapora extends Component { // gdyby wyspa zawiodła, zostaje zwykły tekst
  state = { zle: false };
  static getDerivedStateFromError() { return { zle: true }; }
  render() { return this.state.zle ? this.props.zamiast ?? null : this.props.children; }
}
const portal = (co, gdzie, klucz, zamiast) => createPortal(<Zapora zamiast={zamiast}>{co}</Zapora>, gdzie, klucz);

/* ───────── nagłówki: pierwsza linia to mechanika (litery wskakują zza krawędzi), druga to optyka (łapie ostrość) ───────── */
function Linia({ i, tekst, optyka }) {
  const widac = useStan(s => s.widziane.includes(i)), runda = useStan(s => (i ? 0 : s.runda)), start = i ? 0 : .35;
  if (!widac) return <span className="czeka">{tekst}</span>;
  return optyka
    ? <SplitText key={runda} text={tekst} tag="span" className="optyka" effect="blur" splitType="lines" from={{ opacity: 0, filter: 'blur(11px)', scale: 1.07, transformOrigin: '0% 70%' }} to={{ opacity: 1, filter: 'blur(0px)', scale: 1 }} duration={1.15} delay={130} ease="power2.out" startDelay={start + .3} trigger="load" textAlign="left" restore />
    : <SplitText key={runda} text={tekst} tag="span" className="mechanika" splitType="words, chars" mask="words" from={{ yPercent: 140 }} to={{ yPercent: 0 }} duration={.85} delay={23} ease="power4.out" startDelay={start} trigger="load" textAlign="left" restore />;
}

/* ───────── rozdział o spuście: ramka ostrości chodzi po nagłówku tak, jak chodzi palec po spuście ───────── */
const KLASY = ['duzy', 'kursywa'];
function TytulAF({ i, tekst, cicho }) {
  const widac = useStan(s => s.widziane.includes(i)), af = useStan(s => s.af), [krok, setKrok] = useState(0);
  useEffect(() => {
    if (!widac) return undefined;
    if (cicho) return void setKrok(3);
    const c = [.12, 1.2, 2.25].map((s, k) => gsap.delayedCall(s, setKrok, [k + 1])); return () => c.forEach(x => x.kill());
  }, [widac, cicho]);
  const reka = af !== 'spokoj', cel = af === 'pierwsza' ? 0 : af === 'druga' ? 1 : krok - 1;
  return <span className={widac ? undefined : 'czeka-blok'}><TrueFocus sentence={tekst} separator="|" wordClassNames={KLASY} current={Math.min(1, cel)} allSharp={!reka && krok === 3} showFrame={reka || krok < 3} blurAmount={5} unfocusedOpacity={.8} animationDuration={.42} cornerSize={13} borderWidth={2} frameGap={6} borderColor={reka ? '#8df4ff' : '#ffffff'} /></span>;
}

/* ───────── liczby jak licznik klatek ───────── */
function Licznik({ i, prefiks, liczba, dokladnosc, koncowka, rozmyj }) {
  const widac = useStan(s => s.widziane.includes(i)), runda = useStan(s => (i ? 0 : s.runda));
  return <Counter key={widac ? runda : 'czeka'} value={liczba} locale="pl-PL" decimals={dokladnosc} prefix={prefiks} suffix={koncowka} intro={widac} duration={1.1} stagger={.09} bounce={.12} fade={.24} fontSize="1em" tabular={false} motionBlur={rozmyj} />;
}
function Liczba({ i, tekst, zCzesci, rozmyj }) {
  const czesci = useStan(s => s.czesci); if (zCzesci) return <Licznik i={i} liczba={czesci} rozmyj={rozmyj} />;
  return tekst.split('–').flatMap((t, k) => { const [, p, c, u, s] = /^(1\/)?(\d+)(?:,(\d+))?(\D*)$/.exec(t); return [k ? '–' : null, <Licznik key={k} i={i} prefiks={p} liczba={+(c + '.' + (u ?? 0))} dokladnosc={u?.length ?? 0} koncowka={s || undefined} rozmyj={rozmyj} />]; });
}

/* ───────── wskaźniki na dole ekranu ───────── */
function Rozdzial({ nazwy, pudlo, cicho }) {
  const akt = useStan(s => s.akt), napis = useRef(null), bylo = useRef({ akt, w: 0 });
  useLayoutEffect(() => {
    const b = bylo.current, w = pudlo.offsetWidth; if (b.akt !== akt && b.w && !cicho) { gsap.fromTo(napis.current, { yPercent: akt > b.akt ? 110 : -110 }, { yPercent: 0, duration: .5, ease: 'power3.out', overwrite: true }); gsap.fromTo(pudlo, { width: b.w }, { width: w, duration: .45, ease: 'power3.inOut', overwrite: true, clearProps: 'width' }); }
    bylo.current = { akt, w };
  }, [akt]);
  return <><b><Counter value={akt + 1} minDigits={2} intro={false} duration={.5} bounce={0} fade={.18} fontSize="1em" motionBlur={false} /> / {nazwy.length}</b> <span className="nazwa"><span ref={napis}>{nazwy[akt]}</span></span></>;
}
const POLYSK = { speed: 2.2, delay: 1.8, shineWidth: 34, angle: 110 }, NA_CIEMNYM = { color: '#ffffff', shineColor: '#8df4ff' }, NA_KREMIE = { color: '#5a1f08', shineColor: '#ff8a1f' };
function Wskazowka({ ost }) {
  const koniec = useStan(s => s.akt === ost), pion = useStan(s => s.pion);
  return <ShinyText key={+koniec} {...POLYSK} {...(koniec ? NA_KREMIE : NA_CIEMNYM)} text={koniec ? 'Złóż swój zestaw' : 'Przewijaj, żeby odkrywać'} disabled={pion && !koniec} />;
}
const OD = Math.min(...WERSJE.map(w => w.cena));
function KupOd() { const polysk = useStan(s => s.akt === 0 && s.widziane.length > 0); return <ShinyText {...POLYSK} {...NA_KREMIE} text={`Kup od ${zl(OD)}`} disabled={!polysk} />; }

/* ───────── koszyk w nagłówku ───────── */
function IleWKoszyku({ guzik }) {
  const n = useSyncExternalStore(koszyk.subskrybuj, ileSztuk); useLayoutEffect(() => { guzik.setAttribute('aria-label', n ? `Koszyk, ${n} ${n === 1 ? 'rzecz' : 'rzeczy'}` : 'Koszyk, pusty'); }, [n]);
  return n ? (n > 99 ? '99+' : n) : null;
}
function WPodgladzie({ most }) { const id = useStan(s => s.towar); return id ? <Podglad id={id} most={most} /> : null; }
function WKoszyku({ most }) { return <Kasa most={most} otwarty={useStan(s => s.koszyk)} />; }

/* ───────── mysz: światło po szkle i guziki, które wychodzą kursorowi naprzeciw ───────── */
const LAMPKA = { className: 'swiatlo', spotlightColor: '#ffe2c4', spotlightSize: 330, intensity: .2, softness: .9, borderGlow: .95, proximity: 70, smoothing: .22 };
function Swiatla({ karty }) {
  const akt = useStan(s => s.akt);
  return karty.map(([i, el], k) => Math.abs(i - akt) < 2 ? portal(<SpotlightCard {...LAMPKA} />, el, 's' + k) : null);
}
function Zastany({ el }) { const r = useRef(null); useLayoutEffect(() => { r.current.append(el); }, [el]); return <span ref={r} className="zastany" />; }

/* ───────── telefon: spis rozdziałów na cały ekran ───────── */
const WARSTWY = ['#f2700f', '#8f3206'], ETYKIETY = ['Menu', 'Zamknij'];
function Spis({ nazwy, idz, dane, caly, naMenu, doPolki }) {
  const pion = useStan(s => s.pion), akt = useStan(s => s.akt), gotowe = useStan(s => s.gotowe); if (!pion) return null;
  return <StaggeredMenu colors={WARSTWY} labels={ETYKIETY} accentColor="#8df4ff" title="Spis rozdziałów" items={nazwy.map((label, i) => ({ label, current: i === akt, onSelect: () => idz(i) }))} actions={[{ label: 'Akcesoria', onSelect: doPolki }, { label: 'Dane', onSelect: dane }, ...(gotowe ? [{ label: 'Cały obraz', onSelect: caly }] : [])]} onMenuOpen={() => naMenu(true)} onMenuClose={() => naMenu(false)} />;
}

function Lupa({ gdzie }) {
  const l = useStan(s => s.lupa); if (!l) return null;
  return portal(<FocusLens src={l.src} tour={l.trasa} onTourEnd={l.koniec} alt="Skalny łuk nad morzem o zachodzie słońca" className="lupa" zoom={3} diameter={124} width="100%" aspectRatio="auto" radius={0} showBadge={false} />, gdzie, 'lupa');
}

const iskra = { mala: null, duza: null }, NAD = { position: 'absolute', inset: 0 };
export const iskry = (x, y, duze) => (duze ? iskra.duza : iskra.mala)?.spark(x, y);

/* ───────── osadzenie ───────── */
export function osadz({ $, $$, sekcje, nazwy, cicho, dotyk, idz, dane, caly, naMenu, doPolki, most }) {
  const portale = [], cofnij = [], wez = el => { const html = el.innerHTML, t = el.textContent.trim(); cofnij.push(() => { el.innerHTML = html; }); el.textContent = ''; return t; };
  const nowy = (klasa, gdzie = document.body, przed = false) => { const e = document.createElement('div'); e.className = klasa; przed ? gdzie.prepend(e) : gdzie.append(e); cofnij.push(() => e.remove()); return e; };
  sekcje.forEach((s, i) => {
    const h = $('h1,h2', s), a = $('.duzy', h), b = $('em', h), m = $('.miara strong', s);
    if (a && b) {
      h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
      if (s.id === 'spust') { const t = `${a.textContent.trim()}|${b.textContent.trim()}`; wez(h); portale.push(portal(<TytulAF i={i} tekst={t} cicho={cicho} />, h, 'h' + i, h.getAttribute('aria-label'))); }
      else { const ta = wez(a), tb = wez(b); portale.push(portal(<Linia i={i} tekst={ta} />, a, 'a' + i, ta), portal(<Linia i={i} tekst={tb} optyka />, b, 'b' + i, tb)); }
    }
    if (m && /^(1\/)?\d/.test(m.textContent)) { const t = wez(m); portale.push(portal(<Liczba i={i} tekst={t} zCzesci={m.id === 'ile-czesci'} rozmyj={!dotyk} />, m, 'm' + i, t)); }
  });
  const srodek = $('#hud-srodek'), lewo = $('#hud-lewo span'), kup = $('#kup-od span'); wez(srodek); wez(lewo); const tk = wez(kup);
  portale.push(portal(<Rozdzial nazwy={nazwy} pudlo={srodek} cicho={cicho} />, srodek, 'hud'), portal(<Wskazowka ost={nazwy.length - 1} />, lewo, 'lewo', 'Przewijaj dalej'), portal(<KupOd />, kup, 'kup', tk));
  portale.push(portal(<Spis {...{ nazwy, idz, dane, caly, naMenu, doPolki }} />, $('#spis'), 'spis'), portal(<IleWKoszyku guzik={$('#otworz-koszyk')} />, $('#koszyk-ile'), 'ile'));
  const mysz = !dotyk && !cicho, kartaZestawu = $('#zestaw .karta');
  if (mysz) {
    portale.push(<Swiatla key="swiatla" karty={sekcje.flatMap((s, i) => $$('.karta,.widget', s).map(k => [i, nowy('swiatlo-tu', k, true)]))} />, portal(<SpotlightCard {...LAMPKA} />, nowy('swiatlo-tu', kartaZestawu, true), 'sz'));
    $$('.karta .guzik').forEach((el, k) => { const tu = document.createElement('span'); tu.className = 'magnes-tu'; el.replaceWith(tu); cofnij.push(() => tu.replaceWith(el)); portale.push(portal(<Magnet padding={46} magnetStrength={4.5} maxOffset={9} wrapperClassName="magnes"><Zastany el={el} /></Magnet>, tu, 'g' + k)); });
  }
  portale.push(portal(<Zestaw most={most} />, kartaZestawu, 'zestaw'), portal(<Polka most={most} swiatlo={mysz} />, $('#akcesoria'), 'polka'), portal(<WKoszyku most={most} />, $('#koszyk'), 'koszyk'), portal(<WPodgladzie most={most} />, $('#caly-towar'), 'towar'));
  if (!cicho) portale.push(portal(<><ClickSpark ref={r => { iskra.mala = r; }} sparkColor={['#fff', '#fff3e4', '#8df4ff']} shape="streak" sparkCount={11} sparkSize={15} sparkRadius={46} sparkWidth={2.4} duration={560} randomness={.35} style={NAD} /><ClickSpark ref={r => { iskra.duza = r; }} sparkColor={['#fff', '#8df4ff', '#ffd9a0', '#38fdf6']} shape="star" sparkCount={22} sparkSize={19} sparkRadius={118} duration={1050} randomness={.6} gravity={.35} ring style={NAD} /></>, nowy('iskry'), 'iskry'));
  portale.push(<Lupa key="lupa" gdzie={$('#w-pamiec .kadr')} />);
  try { const korzen = createRoot(nowy('wyspy')); flushSync(() => korzen.render(portale)); } catch (e) { console.error(e); cofnij.reverse().forEach(f => f()); }
}
