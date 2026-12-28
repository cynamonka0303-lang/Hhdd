// Układ ekranu: rozpoznaje komputer, telefon w pionie i telefon w poziomie, i mówi, gdzie na ekranie jest miejsce na aparat, na wielkie słowa i na litery finału.
export const DOL = 12, GORA = 66; // telefon: odstęp karty od dołu ekranu i miejsce na nagłówek

/* pion: karty pokazują się pojedynczo, jak na telefonie. plasko: telefon obrócony w poziom, karta z lewej, a aparat z prawej */
export function rodzaj(W, SH) {
  const pion = W < 760 || W / SH < .92 || SH < 480, plasko = pion && W / SH > 1.25;
  return { pion, plasko, niski: pion && SH < 740, maly: pion && SH < 600 };
}

/* prostokąt, w którym ma się zmieścić aparat. slowo: wysokość wielkiego napisu nad nim (0, gdy go nie ma); zapas: ile wyżej wolno sięgnąć wysokiemu zestawowi, na przykład ze statywem */
export function pole({ W, SH, KH, KL, KP, pion, plasko, maly }, i, slowo, sklep) {
  if (!pion) return sklep ? { x: .43 * W, y: .20 * SH, w: .50 * W, h: .67 * SH, zapas: .08 * SH } : { x: .43 * W, y: .13 * SH, w: .50 * W, h: .74 * SH, zapas: 0 };
  if (plasko) { const g = slowo ? 24 : 0; return { x: KP + 20, y: GORA + g, w: W - KL - KP - 20, h: SH - GORA - g - 14, zapas: sklep ? g : 0 }; }
  const podSlowem = slowo ? slowo * (sklep ? .82 : .62) + 8 : 0, y = GORA + podSlowem, podpowiedz = sklep && !maly ? 26 : 0; // pod aparatem w sklepie mieści się jeszcze „Przeciągnij aparat”
  return { x: 12, y, w: W - 24, h: Math.max(150, SH - (KH[i] || 300) - DOL - 14 - podpowiedz - y), zapas: sklep ? podSlowem : 0 };
}

/* na komputerze matryca z punktami dostaje całe miejsce obok karty */
export const duzePole = ({ W, SH }) => ({ x: .39 * W, y: .11 * SH, w: .54 * W, h: .80 * SH, zapas: 0 });

/* wielki napis za aparatem: wielkość kroju oraz położenie lewej krawędzi i górnej krawędzi wersalików. szer i cap liczone są dla kroju 1 px */
export function slowoNa({ W, SH, KL, KP, pion, plasko }, szer, cap, zKreska) {
  const px = plasko ? Math.min((W - KL - KP - 20) / szer, .27 * SH / cap) : Math.min((pion ? W - 56 : .475 * W) / szer, (pion ? .105 : .137) * SH / cap);
  return { px, x: plasko ? KP + 20 : pion ? 14 : .435 * W, y: (plasko ? 64 : pion ? GORA + 8 : .127 * SH) + (zKreska ? (pion ? .27 : .16) * cap * px : 0) }; // kreska nad Ó nie może wchodzić pod guziki nagłówka
}

/* finał „f o t”: ile miejsca mają litery i gdzie jest środek soczewki */
export const finalNa = ({ W, SH, pion, plasko }) => (plasko ? { w: .70 * W, h: .56 * SH, x: .5 * W, y: .47 * SH } : pion ? { w: .93 * W, h: .5 * SH, x: .5 * W, y: .42 * SH } : { w: .80 * W, h: .66 * SH, x: .485 * W, y: .455 * SH });
