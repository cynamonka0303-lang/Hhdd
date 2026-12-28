// Koszyk: lista { id, n } trzymana w pamięci przeglądarki. Nic stąd nie wychodzi do sieci.
import { TOWARY } from './towary.js';

export const KLUCZ = 'fot24-koszyk', NAJWIECEJ = 9;
const ile = n => Math.max(0, Math.min(NAJWIECEJ, Math.floor(Number(n)) || 0));

/* zapis mógł powstać przy starszej ofercie albo zostać popsuty, dlatego wpuszczamy tylko znane towary i rozsądne ilości */
export function odczytaj(tekst) {
  let l; try { l = JSON.parse(tekst); } catch { return []; }
  if (!Array.isArray(l)) return [];
  const w = new Map();
  for (const p of l) if (p && Object.hasOwn(TOWARY, p.id) && ile(p.n)) w.set(p.id, ile((w.get(p.id) || 0) + ile(p.n)));
  return [...w].map(([id, n]) => ({ id, n }));
}

let pamiec = null; try { pamiec = globalThis.localStorage ?? null; } catch { /* tryb prywatny albo zablokowana pamięć: koszyk żyje do zamknięcia strony */ }
let pozycje = []; try { pozycje = odczytaj(pamiec?.getItem(KLUCZ) ?? '[]'); } catch { pozycje = []; }
const sluchacze = new Set();
function zapisz(nowe) { pozycje = nowe; try { pamiec?.setItem(KLUCZ, JSON.stringify(nowe)); } catch { /* brak miejsca lub zgody: nie szkodzi */ } sluchacze.forEach(f => f()); }
globalThis.addEventListener?.('storage', e => { if (e.key === KLUCZ) { pozycje = odczytaj(e.newValue ?? '[]'); sluchacze.forEach(f => f()); } }); // druga karta z tą samą stroną

export const koszyk = {
  subskrybuj: f => { sluchacze.add(f); return () => sluchacze.delete(f); },
  lista: () => pozycje,
  dodaj(ids) { const w = new Map(pozycje.map(p => [p.id, p.n])); for (const id of [ids].flat()) if (Object.hasOwn(TOWARY, id)) w.set(id, ile((w.get(id) || 0) + 1)); zapisz([...w].map(([id, n]) => ({ id, n }))); },
  ustaw(id, n) { zapisz(pozycje.map(p => (p.id === id ? { id, n: ile(n) } : p)).filter(p => p.n)); },
  usun(id) { zapisz(pozycje.filter(p => p.id !== id)); },
  oproznij() { zapisz([]); },
};
export const sztuk = l => l.reduce((s, p) => s + p.n, 0);
export const suma = l => l.reduce((s, p) => s + p.n * TOWARY[p.id].cena, 0);
