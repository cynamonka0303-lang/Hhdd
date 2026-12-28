# fot 24

Jednoplikowa, przewijana strona o aparacie: 12 rozdziałów, model 3D złożony ze 121 części, intro z wiązką światła i finał, w którym obiektyw staje się literą „o”, a podpis zamienia się w odbitkę do zapisania.

Marka „fot”, model „fot 24” i jego dane są zmyślone. „Zdjęcia” na stronie to własne rendery.

## Uruchomienie

Otwórz `index.html` w przeglądarce. Wszystko (skrypt, kroje, obrazy, model) jest w środku.

Na Netlify wystarczy wrzucić sam `index.html`. Cały folder też się nada: `netlify.toml` każe wystawić tylko ten gotowy plik, bez budowania.

## Zmiany

Po zainstalowaniu zależności z `package.json` stronę składa `node build.mjs`.

- `src/index.html`: teksty
- `src/styl.css`: wygląd
- `src/sceny.js`: ustawienia kamery w kolejnych rozdziałach
- `src/main.js`: przewijanie, kamera, nawigacja
- `src/ruch.js`: animacje GSAP (karty, nagłówki, migawka, finał)
- `src/wyspy.jsx`: miejsca, w których na stronie siedzą komponenty React Bits
- `src/widgety.js`: spust, zoom, matryca, pamięć
- `src/podpis.js`: odbitka z podpisem w finale
- `src/intro.js`: intro

## Biblioteki

| Biblioteka | Wersja | Co robi na stronie |
| --- | --- | --- |
| [GSAP](https://github.com/greensock/GSAP) | 3.15.1 | wejścia kart i liczb, ruch powiązany z przewijaniem (ScrollTrigger), cięcie nagłówków (SplitText), migawka i finał |
| [Lenis](https://github.com/darkroomengineering/lenis) | 1.3.32 | płynne przewijanie na komputerze i płynne skoki do rozdziałów; na telefonie palcem przewija sam system |
| [React Bits](https://github.com/DavidHDev/react-bits) | commit `7b3b7c2` | SplitText, TrueFocus, Counter, SpotlightCard, Magnet, ClickSpark, ShinyText, FocusLens, StaggeredMenu |
| [React](https://github.com/facebook/react) | 19.3.1 | potrzebny komponentom React Bits |
| [three.js](https://github.com/mrdoob/three.js) | 0.188.0 | aparat 3D |

GSAP leży w `vendor/gsap/` jako niezmienione pliki z oficjalnego repozytorium. React w `vendor/react/` jest złożony z oficjalnego kodu źródłowego skryptem `vendor/react/zloz.mjs`. Komponenty React Bits są w `src/bits/`, a zmiany wprowadzone na potrzeby tej strony opisuje komentarz na początku pliku (ze wszystkich usunięta jest też dyrektywa `'use client'`, potrzebna tylko w Next.js).

Licencje: GSAP ma [własną, bezpłatną licencję](https://gsap.com/standard-license), React Bits licencję MIT z Commons Clause (wolno używać komponentów na stronach, także zarobkowych, ale nie wolno sprzedawać ani rozdawać samych komponentów), pozostałe MIT. Noty są w `index.html`, `vendor/` i `src/bits/LICENSE.md`.
