// Sklep: zestaw składany na żywo na aparacie 3D, półka z akcesoriami, koszyk oraz dostawa i płatność.
// To sklep pokazowy: zamówienie nie wychodzi z przeglądarki, nie ma pól na dane karty i nikt nie pobiera pieniędzy.
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { gsap } from 'gsap';
import Counter from './bits/Counter.jsx';
import SpotlightCard from './bits/SpotlightCard.jsx';
import { WERSJE, AKCESORIA, TOWARY, DOSTAWY, PLATNOSCI, DARMOWA_OD, zl, kosztDostawy, dopasuj } from './towary.js';
import { koszyk, sztuk, suma, NAJWIECEJ } from './koszyk.js';
import { FOTKI } from './fotki.js';
import './sklep.css';

const useKoszyk = () => useSyncExternalStore(koszyk.subskrybuj, koszyk.lista);
const Ik = ({ n }) => <svg className="ik" aria-hidden="true"><use href={'#i-' + n} /></svg>;
const IKONY = { blik: 'telefon', karta: 'karta', apple: 'zblizeniowa', google: 'zblizeniowa', przelew: 'bank', paypal: 'portfel', pobranie: 'dlon', automat: 'automat', kurier: 'dom', odbior: 'pinezka' };
const GRUPY = { useGrouping: 'always' };
const Cena = ({ n }) => <Counter value={n} locale="pl-PL" format={GRUPY} suffix={'\u00a0zł'} intro={false} duration={.6} stagger={.03} bounce={0} fade={.22} fontSize="1em" tabular={false} motionBlur={false} />;
const Foto = ({ id, ...reszta }) => <img src={FOTKI[id]} alt="" width="480" height="480" draggable="false" {...reszta} />;

/* przycisk, który po kliknięciu przez chwilę potwierdza, że rzecz jest w koszyku */
function Dodaj({ ids, nazwa, tekst = 'Do koszyka', klasa = '', skad, most, poDodaniu }) {
  const [jest, setJest] = useState(0);
  useEffect(() => { if (!jest) return undefined; const z = setTimeout(() => setJest(0), 1700); return () => clearTimeout(z); }, [jest]);
  return <button type="button" className={'guzik ' + klasa} data-dodane={jest ? '' : undefined} aria-label={nazwa ? `Dodaj do koszyka: ${nazwa}` : undefined} onClick={e => { koszyk.dodaj(ids); setJest(n => n + 1); most.lec(skad?.(e)); most.powiedz(`${nazwa ?? 'Zestaw'}: w koszyku.`); poDodaniu?.(); }}>
    <span className="d-tekst">{tekst}</span><span className="d-jest" aria-hidden="true"><Ik n="ok" />Dodane</span>
  </button>;
}

/* ───────── zestaw: wybór wersji i akcesoriów widać od razu na aparacie ───────── */
const JEDNO = { stopka: 'Stopka mieści jedną rzecz: lampę albo mikrofon.', spod: 'Pod spodem mieści się jedna rzecz: statyw albo uchwyt.', zoom: 'Filtr i osłona pasują do obiektywu 18–135 mm.' };
const DOKLADANE = AKCESORIA.filter(a => a.miejsce !== 'bagnet');
export function Zestaw({ most }) {
  const [wersja, setWersja] = useState(WERSJE[0]), [dodatki, setDodatki] = useState([]), [mowi, setMowi] = useState('');
  const razem = dodatki.reduce((s, id) => s + TOWARY[id].cena, wersja.cena);
  const ustaw = (w, lista, tekst) => { setWersja(w); setDodatki(lista); setMowi(tekst); most.zaloz({ szklo: w.szklo, dodatki: lista }); };
  const zmienWersje = w => { const { zostaja, ustapily } = dopasuj(dodatki, w.szklo); ustaw(w, zostaja, ustapily.length ? JEDNO.zoom : ''); };
  const przelacz = a => {
    if (dodatki.includes(a.id)) return ustaw(wersja, dodatki.filter(x => x !== a.id), '');
    if (a.zoom && wersja.szklo !== 'zoom') return setMowi(JEDNO.zoom);
    const { zostaja, ustapily } = dopasuj(dodatki, wersja.szklo, a.id); ustaw(wersja, zostaja, ustapily.length ? JEDNO[a.miejsce] : a.opis);
  };
  return <>
    <h2 id="sklep-t" tabIndex={-1}><span className="duzy">Złóż</span> <em>swój zestaw.</em></h2><a className="na-polke" href="#akcesoria">Akcesoria <Ik n="dol" /></a>
    <fieldset className="wersje"><legend className="ukryte">Wersja aparatu</legend>
      {WERSJE.map(w => <label key={w.id} className="wersja"><input type="radio" name="wersja" value={w.id} checked={w === wersja} onChange={() => zmienWersje(w)} /><span className="wersja-pole"><b>{w.krotko}</b><span>{zl(w.cena)}</span></span></label>)}
    </fieldset>
    <Foto id={wersja.id} className="zestaw-foto" />
    <div className="dobierz" role="group" aria-label="Dołóż akcesoria do zestawu" data-lenis-prevent-touch="">
      {DOKLADANE.map(a => <button key={a.id} type="button" className="dodatek" aria-pressed={dodatki.includes(a.id)} aria-label={`${a.nazwa}, ${zl(a.cena)}`} data-nie={a.zoom && wersja.szklo !== 'zoom' ? '' : undefined} onClick={() => przelacz(a)}><Foto id={a.id} /><span>{a.krotko}</span><i><Ik n="plus" /></i></button>)}
    </div>
    <p className="mowi" role="status">{mowi || wersja.opis}</p>
    <div className="do-kasy"><p className="cena"><span className="ukryte">Razem </span><Cena n={razem} /></p><Dodaj ids={[wersja.id, ...dodatki]} klasa="pelny" most={most} skad={() => null} poDodaniu={() => most.otworzKoszyk()} /></div>
  </>;
}

/* ───────── półka z akcesoriami, a pod nią płatność i dostawa, żeby nikt nie musiał ich szukać w koszyku ───────── */
export function Polka({ most, swiatlo }) {
  return <>
    <h2 id="akcesoria-t" tabIndex={-1}><span className="duzy">Akcesoria.</span> <em>Każde osobno.</em></h2>
    <ul className="towary">{AKCESORIA.map(a => <li key={a.id} className={'towar t-' + a.id}>
      {swiatlo && <div className="swiatlo-tu"><SpotlightCard className="swiatlo" spotlightColor="#ffd9a8" spotlightSize={300} intensity={.16} softness={.9} borderGlow={.95} proximity={60} smoothing={.22} /></div>}
      <button type="button" className="towar-foto" aria-label={`Obejrzyj na aparacie: ${a.nazwa}`} onClick={() => most.pokaz(a.id)}><Foto id={a.id} loading="lazy" /><span className="towar-3d"><Ik n="obroc" /><span>Obejrzyj na aparacie</span></span></button>
      <div className="towar-opis"><h3>{a.nazwa}</h3><p>{a.opis}</p></div>
      <div className="towar-dol"><strong>{zl(a.cena)}</strong><Dodaj ids={a.id} nazwa={a.nazwa} klasa="maly" most={most} skad={e => e.currentTarget.closest('.towar').querySelector('img')} /></div>
    </li>)}</ul>
    <div className="zasady">
      <section><h3>Płatność</h3><ul className="z-platnosc">{PLATNOSCI.map(p => <li key={p.id}><Ik n={IKONY[p.id]} />{p.nazwa}</li>)}</ul></section>
      <section><h3>Dostawa</h3><ul>{DOSTAWY.map(d => <li key={d.id}><Ik n={IKONY[d.id]} /><span>{d.nazwa}</span><b>{d.cena ? zl(d.cena) : 'za darmo'}</b></li>)}</ul><p>Od {zl(DARMOWA_OD)} dowozimy za darmo.</p></section>
    </div>
  </>;
}

/* ───────── pasek produktu w dużym podglądzie 3D ───────── */
export function Podglad({ id, most }) {
  const a = TOWARY[id]; return <><div><b>{a.nazwa}</b><span>{zl(a.cena)}</span></div><Dodaj key={id} ids={id} nazwa={a.nazwa} klasa="pelny" most={most} skad={() => null} /></>;
}

/* ───────── koszyk i zamówienie ───────── */
const KOLEJNOSC = ['pasek', 'statyw', 'filtr', 'lampa', 'obiektyw', 'mikrofon', 'oslona', 'uchwyt'];
function Pozycja({ p }) {
  const t = TOWARY[p.id]; return <li className="poz">
    <Foto id={p.id} /><div className="poz-tekst"><h3>{t.nazwa}</h3><p>{zl(t.cena * p.n)}</p></div>
    <div className="ile" role="group" aria-label={`Liczba sztuk: ${t.nazwa}`}><button type="button" aria-label={p.n > 1 ? 'Jedna mniej' : 'Usuń z koszyka'} onClick={() => koszyk.ustaw(p.id, p.n - 1)}><Ik n={p.n > 1 ? 'minus' : 'kosz'} /></button><output>{p.n}</output><button type="button" aria-label="Jedna więcej" disabled={p.n >= NAJWIECEJ} onClick={() => koszyk.ustaw(p.id, p.n + 1)}><Ik n="plus" /></button></div>
  </li>;
}
function Darmowa({ s }) {
  const brak = DARMOWA_OD - s; return <div className="darmowa"><p>{brak > 0 ? <>Do darmowej dostawy brakuje <b>{zl(brak)}</b>.</> : <>Dostawa <b>za darmo</b>.</>}</p><i><b style={{ transform: `scaleX(${Math.min(1, s / DARMOWA_OD)})` }} /></i></div>;
}
const pusty = v => !v || !v.trim();
function sprawdz(d, dostawa) {
  const b = {}; if (pusty(d.imie)) b.imie = 'Wpisz imię i nazwisko.'; if (!/^\S+@\S+\.\S{2,}$/.test(d.email ?? '')) b.email = 'Wpisz adres e-mail, na przykład anna@poczta.pl.';
  if (dostawa.pole === 'automat' && pusty(d.automat)) b.automat = 'Wpisz kod automatu, na przykład WAW123.'; if (dostawa.pole === 'adres' && pusty(d.adres)) b.adres = 'Wpisz ulicę z numerem, kod i miasto.'; return b;
}
function Pole({ nazwa, etykieta, blad, ...reszta }) {
  return <div className="pole"><label htmlFor={'z-' + nazwa}>{etykieta}</label><input id={'z-' + nazwa} name={nazwa} aria-invalid={blad ? true : undefined} aria-describedby={blad ? 'b-' + nazwa : undefined} {...reszta} />{blad && <p className="blad" id={'b-' + nazwa}>{blad}</p>}</div>;
}
const POKAZ = <p className="pokaz"><b>To sklep pokazowy.</b> Zamówienie zostaje w tej przeglądarce. Nikt nie pobierze pieniędzy i niczego nie wyślemy.</p>;
function Wybor({ nazwa, lista, wart, zmien, cena }) {
  return <div className={'wybor w-' + nazwa}>{lista.map(o => <label key={o.id} className="opcja"><input type="radio" name={nazwa} value={o.id} checked={o.id === wart} onChange={() => zmien(o.id)} /><span className="opcja-pole"><Ik n={IKONY[o.id]} /><span><b>{o.nazwa}</b><small>{o.opis}</small></span>{cena && <strong>{cena(o)}</strong>}</span></label>)}</div>;
}

const KROKI = ['koszyk', 'dostawa', 'placi', 'gotowe'], TYTULY = { koszyk: 'Koszyk', dostawa: 'Dostawa i płatność', placi: 'Płatność', gotowe: 'Gotowe' };
export function Kasa({ most, otwarty }) {
  const l = useKoszyk(), s = suma(l), [krok, setKrok] = useState('koszyk'), [dost, setDost] = useState('automat'), [plat, setPlat] = useState('blik'), [bledy, setBledy] = useState({}), [zam, setZam] = useState(null), pudlo = useRef(null), tytul = useRef(null), bylo = useRef('koszyk');
  const dostawa = DOSTAWY.find(d => d.id === dost), koszt = kosztDostawy(dostawa, s), platnosci = PLATNOSCI.filter(p => !p.przy || p.przy.includes(dost)), platnosc = platnosci.find(p => p.id === plat) ?? platnosci[0];
  useEffect(() => { if (otwarty) return undefined; const z = setTimeout(() => { setKrok('koszyk'); setBledy({}); }, 300); return () => clearTimeout(z); }, [otwarty]);
  useEffect(() => { if (krok === 'dostawa' && !l.length) setKrok('koszyk'); }, [krok, l.length]);
  useLayoutEffect(() => { // zmiana kroku: treść wjeżdża z tej strony, w którą idziesz, a czytnik i klawiatura zaczynają od tytułu
    if (bylo.current === krok) return; const z = bylo.current, wprzod = KROKI.indexOf(krok) > KROKI.indexOf(z); bylo.current = krok; if (!otwarty) return;
    const okno = pudlo.current.closest('dialog'); okno.scrollTop = 0; pudlo.current.scrollTop = 0; tytul.current?.focus({ preventScroll: true }); if (z === 'placi') return; // znak płatności na oczach zmienia się w potwierdzenie, więc nic nie wjeżdża
    if (!most.cicho) gsap.fromTo(pudlo.current, { x: wprzod ? 46 : -46, opacity: 0 }, { x: 0, opacity: 1, duration: .5, ease: 'power3.out', clearProps: 'transform,opacity' });
  }, [krok]);
  const gotowe = () => { koszyk.oproznij(); setKrok('gotowe'); most.swieto(); };
  useEffect(() => { if (krok !== 'placi') return undefined; const z = setTimeout(gotowe, 1900); return () => clearTimeout(z); }, [krok]); // zamknięcie koszyka w trakcie przerywa próbną płatność, a rzeczy zostają
  const wyslij = e => {
    e.preventDefault(); const f = e.currentTarget, b = sprawdz(Object.fromEntries(new FormData(f)), dostawa); setBledy(b); const zle = f.elements[Object.keys(b)[0]];
    if (zle) { // pole z błędem wychodzi spod paska z sumą, a nie tylko dostaje kursor
      const o = pudlo.current, y = zle.closest('.pole').getBoundingClientRect().top - o.getBoundingClientRect().top; zle.focus({ preventScroll: true }); o.scrollTo({ top: o.scrollTop + y - 18, behavior: most.cicho ? 'auto' : 'smooth' }); return;
    }
    setZam({ nr: 'P-' + String(Math.floor(1e4 + Math.random() * 9e4)), l, koszt, razem: s + koszt, dostawa: dostawa.nazwa, platnosc }); if (most.cicho || platnosc.id === 'pobranie') gotowe(); else setKrok('placi');
  };
  const popraw = e => { const n = e.target.name; if (n in bledy) setBledy(({ [n]: _, ...reszta }) => reszta); };
  const maja = new Set(l.map(p => p.id)), jasnyBezZoomu = !maja.has('fot24-zoom') && l.some(p => p.id.startsWith('fot24-')), prop = l.length ? KOLEJNOSC.find(id => !maja.has(id) && !(TOWARY[id].zoom && jasnyBezZoomu) && !(id === 'obiektyw' && maja.has('fot24-jasny'))) : null;
  return <>
    <div className="panel-gora">{krok === 'dostawa' && <button type="button" className="okragly wroc" aria-label="Wróć do koszyka" onClick={() => setKrok('koszyk')}><Ik n="lewo" /></button>}<h2 id="koszyk-t" className="duzy" ref={tytul} tabIndex={-1}>{TYTULY[krok]}</h2><button type="button" className="okragly" data-zamknij="" aria-label="Zamknij koszyk"><Ik n="x" /></button></div>
    <div className="kasa-pudlo" ref={pudlo}>
      {krok === 'koszyk' && (l.length ? <>
        <Darmowa s={s} /><ul className="pozycje">{l.map(p => <Pozycja key={p.id} p={p} />)}</ul>
        {prop && <div className="propozycja"><Foto id={prop} /><p>Do tego przyda się <b>{TOWARY[prop].nazwa.toLowerCase().replace('uv', 'UV')}</b>, {zl(TOWARY[prop].cena)}</p><button type="button" className="guzik maly" onClick={() => koszyk.dodaj(prop)}>Dodaj</button></div>}
        <div className="podsumowanie"><p className="razem"><span>Razem</span><strong><Cena n={s} /></strong></p><button type="button" className="guzik pelny szeroki" onClick={() => setKrok('dostawa')}>Dostawa i płatność</button></div>
      </> : <div className="pusto"><Foto id="fot24-zoom" /><p>Koszyk jest pusty.</p><button type="button" className="guzik pelny" onClick={() => { most.zamknijKoszyk(); most.doSklepu(); }}>Wybierz aparat</button></div>)}
      {krok === 'dostawa' && <form noValidate onSubmit={wyslij} onInput={popraw}>
        {POKAZ}
        <fieldset><legend>Dostawa</legend><Wybor nazwa="dostawa" lista={DOSTAWY} wart={dost} zmien={setDost} cena={o => { const k = kosztDostawy(o, s); return k ? zl(k) : 'za darmo'; }} /></fieldset>
        <fieldset><legend>Dane do zamówienia</legend>
          <Pole nazwa="imie" etykieta="Imię i nazwisko" autoComplete="name" blad={bledy.imie} />
          <Pole nazwa="email" etykieta="E-mail" type="email" inputMode="email" autoComplete="email" blad={bledy.email} />
          {dostawa.pole === 'automat' && <Pole nazwa="automat" etykieta="Kod automatu" autoCapitalize="characters" autoComplete="off" blad={bledy.automat} />}
          {dostawa.pole === 'adres' && <Pole nazwa="adres" etykieta="Ulica, kod i miasto" autoComplete="street-address" blad={bledy.adres} />}
        </fieldset>
        <fieldset><legend>Płatność</legend><Wybor nazwa="platnosc" lista={platnosci} wart={platnosc.id} zmien={setPlat} /></fieldset>
        <div className="podsumowanie"><div className="skladniki"><p><span>Produkty</span><span>{zl(s)}</span></p><p><span>Dostawa</span><span>{koszt ? zl(koszt) : 'za darmo'}</span></p></div><p className="razem"><span>Do zapłaty</span><strong><Cena n={s + koszt} /></strong></p><button type="submit" className="guzik pelny szeroki">Złóż próbne zamówienie</button></div>
      </form>}
      {krok === 'placi' && zam && <div className="gotowe placi"><i className="gotowe-znak"><svg className="obrecz" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="40" pathLength="1" /></svg><Ik n={IKONY[zam.platnosc.id]} /></i><p className="gotowe-duze" role="status">Próbna płatność: {zam.platnosc.nazwa}</p><p className="placi-kwota">{zl(zam.razem)}</p></div>}
      {krok === 'gotowe' && zam && <><div className="gotowe"><i className="gotowe-znak"><Ik n="ok" /></i><p className="gotowe-duze">Próbne zamówienie {zam.nr} przyjęte.</p>
        <ul>{zam.l.map(p => <li key={p.id}><span>{p.n > 1 && `${p.n} × `}{TOWARY[p.id].nazwa}</span><span>{zl(TOWARY[p.id].cena * p.n)}</span></li>)}<li><span>{zam.dostawa}</span><span>{zam.koszt ? zl(zam.koszt) : 'za darmo'}</span></li><li><b>{zam.platnosc.nazwa}, razem</b><b>{zl(zam.razem)}</b></li></ul>
        {POKAZ}</div><div className="podsumowanie"><button type="button" className="guzik pelny szeroki" onClick={() => most.zamknijKoszyk()}>Wróć do sklepu</button></div></>}
    </div>
  </>;
}
export const ileSztuk = () => sztuk(koszyk.lista());
