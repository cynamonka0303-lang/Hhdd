// Finał: wpisz nazwisko, a obiektyw odda odbitkę z podpisem, tak jak pod zdjęciem w gazecie.
import { gsap } from 'gsap';
import { iskry } from './wyspy.jsx';
import { plotno } from './tekstury.js';

const KADR = [60, 0, 1200, 800], W = 1280, H = 966; // wycinek zdjęcia z fotografem na szczycie i rozmiar odbitki

export function podpis({ $, obraz, cicho, dotyk, srodek, ruch }) {
  const pole = $('#nazwisko'), stan = $('.podpis-stan'), f = $('#odbitka'), im = $('img', f); let ostatni = '', widac = false;
  const odbitka = n => {
    const c = plotno(W, H), x = c.getContext('2d'); x.fillStyle = '#fffdf9'; x.fillRect(0, 0, W, H); x.drawImage(obraz.kadr, ...KADR, 40, 40, 1200, 800); let px = 62; const t = 'fot. ' + n, kroj = () => { x.font = `italic 500 ${px}px Newsreader,Georgia,serif`; };
    kroj(); while (x.measureText(t).width > 1180 && px > 26) { px -= 2; kroj(); } x.fillStyle = '#4a1c0c'; x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillText(t, 1234, 904, 1190); return c.toDataURL('image/jpeg', .9);
  };
  const schowaj = () => { if (!widac) return; widac = false; stan.textContent = ''; gsap.killTweensOf([f, im]); if (cicho) { f.hidden = true; return; } gsap.to(f, { scale: .1, rotation: 14, opacity: 0, duration: .42, ease: 'power3.in', onComplete: () => { f.hidden = true; } }); };
  const wywolaj = n => {
    im.src = odbitka(n); im.alt = `Odbitka: skalny łuk nad morzem, a pod zdjęciem podpis „fot. ${n}”`; const [x, y] = srodek(); f.style.left = x + 'px'; f.style.top = y + 'px'; f.hidden = false; widac = true;
    stan.textContent = dotyk ? 'Podpisane. Przytrzymaj zdjęcie, żeby je zapisać.' : 'Podpisane. Zdjęcie zapiszesz prawym przyciskiem myszy.';
    gsap.killTweensOf([f, im]); if (cicho) { gsap.set(f, { scale: 1, rotation: -2, opacity: 1 }); return; } ruch.strzal(.5); iskry(x, y, true);
    gsap.fromTo(f, { scale: .14, rotation: -18, opacity: 0 }, { scale: 1, rotation: -2, duration: 1.25, ease: 'elastic.out(1, .68)' }); gsap.to(f, { opacity: 1, duration: .14 });
    gsap.fromTo(im, { filter: 'brightness(2.7) saturate(0)' }, { filter: 'brightness(1) saturate(1)', duration: 1.9, delay: .15, ease: 'power2.inOut', clearProps: 'filter' }); // zdjęcie wywołuje się na oczach
  };
  const podpisz = sila => { const n = pole.value.trim().replace(/\s+/g, ' '); if (!n) { if (sila) stan.textContent = 'Najpierw wpisz nazwisko.'; return; } if (!obraz.kadr || !sila && n === ostatni) return; ostatni = n; wywolaj(n); };
  pole.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); podpisz(true); pole.blur(); } else if (e.key === 'Escape') schowaj(); });
  const miejsce = () => { pole.style.width = ''; if (pole.scrollWidth > pole.clientWidth) pole.style.width = pole.scrollWidth + 8 + 'px'; }; // pole rośnie razem z nazwiskiem
  pole.addEventListener('input', () => { miejsce(); if (!widac) stan.textContent = ''; }); pole.addEventListener('blur', () => podpisz(false)); // „Gotowe” nad klawiaturą telefonu tylko zamyka pole
  f.addEventListener('click', schowaj); addEventListener('keydown', e => { if (e.key === 'Escape') schowaj(); }); return { schowaj };
}
