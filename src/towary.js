// Wszystko, co jest w sklepie: wersje aparatu, akcesoria, dostawa i sposoby płatności. Ceny są w złotych i służą do pokazu.
// Żeby zmienić cenę albo opis, wystarczy poprawić ten plik i zbudować stronę od nowa.

/* wersje aparatu: `szklo` mówi, który obiektyw siedzi na modelu 3D */
export const WERSJE = [
  { id: 'fot24-zoom', szklo: 'zoom', nazwa: 'fot 24 z obiektywem 18–135 mm', krotko: '18–135 mm', opis: 'Od szerokiego krajobrazu po zbliżenie, bez zmiany obiektywu.', cena: 4299 },
  { id: 'fot24-jasny', szklo: 'jasny', nazwa: 'fot 24 z obiektywem 50 mm', krotko: '50 mm f/1,8', opis: 'Miękkie tło i zdjęcia bez lampy po zmroku.', cena: 3899 },
  { id: 'fot24-korpus', szklo: 'brak', nazwa: 'fot 24, sam korpus', krotko: 'Sam korpus', opis: 'Dla tych, którzy mają już swoje szkła.', cena: 3299 },
];

/* akcesoria: `miejsce` to punkt mocowania, a w jednym miejscu mieści się jedna rzecz; `zoom` znaczy, że pasuje tylko na obiektyw 18–135 */
export const AKCESORIA = [
  { id: 'obiektyw', nazwa: 'Obiektyw 50 mm f/1,8', krotko: '50 mm', opis: 'Jasny i lekki. Do portretów i wieczornego światła.', cena: 749, miejsce: 'bagnet' },
  { id: 'lampa', nazwa: 'Lampa błyskowa', krotko: 'Lampa', opis: 'Głowica się obraca, więc błysk odbijesz od sufitu.', cena: 549, miejsce: 'stopka' },
  { id: 'mikrofon', nazwa: 'Mikrofon kierunkowy', krotko: 'Mikrofon', opis: 'Nagrywa to, na co patrzy obiektyw.', cena: 429, miejsce: 'stopka' },
  { id: 'statyw', nazwa: 'Statyw z głowicą kulową', krotko: 'Statyw', opis: 'Trzy sekcje nóg i płytka, która zostaje w aparacie.', cena: 399, miejsce: 'spod' },
  { id: 'uchwyt', nazwa: 'Uchwyt pionowy', krotko: 'Uchwyt', opis: 'Drugi akumulator i spust pod palcem przy pionowych kadrach.', cena: 329, miejsce: 'spod' },
  { id: 'pasek', nazwa: 'Skórzany pasek', krotko: 'Pasek', opis: 'Szeroki na karku, wąski przy samym aparacie.', cena: 149, miejsce: 'ucha' },
  { id: 'filtr', nazwa: 'Filtr UV 67 mm', krotko: 'Filtr', opis: 'Palce i piasek zostają na nim, a nie na soczewce.', cena: 119, miejsce: 'gwint', zoom: true },
  { id: 'oslona', nazwa: 'Osłona przeciwsłoneczna', krotko: 'Osłona', opis: 'Zatrzymuje boczne słońce, zanim zrobi blik na zdjęciu.', cena: 99, miejsce: 'kolnierz', zoom: true },
];

export const TOWARY = Object.fromEntries([...WERSJE, ...AKCESORIA].map(t => [t.id, t]));

export const DARMOWA_OD = 500;
export const DOSTAWY = [
  { id: 'automat', nazwa: 'Automat paczkowy', opis: '1–2 dni robocze', cena: 13, pole: 'automat' },
  { id: 'kurier', nazwa: 'Kurier pod drzwi', opis: '1 dzień roboczy', cena: 19, pole: 'adres' },
  { id: 'odbior', nazwa: 'Odbiór własny', opis: 'gotowe tego samego dnia', cena: 0 },
];
/* `przy`: przy jakiej dostawie ta płatność ma sens (brak = przy każdej) */
export const PLATNOSCI = [
  { id: 'blik', nazwa: 'BLIK', opis: 'kod z aplikacji banku' },
  { id: 'karta', nazwa: 'Karta', opis: 'Visa, Mastercard' },
  { id: 'apple', nazwa: 'Apple Pay', opis: 'Face ID lub Touch ID' },
  { id: 'google', nazwa: 'Google Pay', opis: 'karta z telefonu' },
  { id: 'przelew', nazwa: 'Szybki przelew', opis: 'wybierasz swój bank' },
  { id: 'paypal', nazwa: 'PayPal', opis: 'z konta PayPal' },
  { id: 'pobranie', nazwa: 'Przy odbiorze', opis: 'gotówką lub kartą', przy: ['kurier', 'odbior'] },
];

const LICZBA = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0, useGrouping: 'always' });
export const zl = n => LICZBA.format(n).replace(/\s/g, '\u00a0') + '\u00a0zł'; // twarde odstępy, żeby cena nigdy nie łamała się w pół
export const kosztDostawy = (dostawa, suma) => (suma >= DARMOWA_OD ? 0 : dostawa.cena);

/* co wolno założyć na raz: zwraca nową listę akcesoriów i te, które musiały ustąpić miejsca */
export function dopasuj(wybrane, szklo, nowe) {
  const ustapily = [], zostaja = [];
  for (const id of wybrane) {
    const t = TOWARY[id], zajete = nowe && nowe !== id && TOWARY[nowe].miejsce === t.miejsce;
    (zajete || (t.zoom && szklo !== 'zoom') ? ustapily : zostaja).push(id);
  }
  if (nowe && !zostaja.includes(nowe) && !(TOWARY[nowe].zoom && szklo !== 'zoom')) zostaja.push(nowe);
  return { zostaja, ustapily };
}
