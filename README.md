# fot 24

Jednoplikowa strona i sklep pokazowy aparatu: krótkie intro, 12 przewijanych rozdziałów, model 3D złożony ze 121 części, zestaw składany na żywo na aparacie, osiem akcesoriów i koszyk z próbnym zamówieniem.

Marka „fot”, model „fot 24”, jego dane i ceny są zmyślone. „Zdjęcia” na stronie to własne rendery.

## Uruchomienie

Otwórz `index.html` w przeglądarce. Wszystko (skrypt, kroje, obrazy, model) jest w środku.

Na Netlify wystarczy wrzucić sam `index.html`. Cały folder też się nada: `netlify.toml` każe wystawić tylko ten gotowy plik, bez budowania.

## Sklep

Klient wybiera wersję aparatu, dokłada akcesoria, które od razu widać na modelu 3D, wybiera dostawę i płatność, a na końcu dostaje numer próbnego zamówienia. Koszyk zostaje w pamięci przeglądarki po odświeżeniu strony.

**Płatności są na próbę.** Strona nie pyta o numer karty ani kod BLIK, nikt nie pobiera pieniędzy i żadne dane nie wychodzą z przeglądarki. Żeby przyjmować prawdziwe pieniądze, trzeba:

1. założyć konto u operatora płatności, na przykład Stripe, i włączyć w nim wybrane metody,
2. dodać funkcję na serwerze (na przykład Netlify Functions), która sama liczy kwotę z cennika i tworzy płatność. Tajny klucz operatora zostaje na serwerze i nigdy nie trafia do `index.html`,
3. w `src/sklep.jsx`, w funkcji `wyslij`, zastąpić próbne zamówienie przejściem do strony operatora,
4. zmienić teksty o sklepie pokazowym i dodać regulamin, politykę prywatności oraz dane sprzedawcy.

Ceny, opisy, akcesoria, sposoby dostawy i płatności są w jednym pliku: `src/towary.js`. Cenę „od” na pierwszym ekranie trzeba zmienić też w `src/index.html`.

## Zmiany

Po zainstalowaniu zależności z `package.json` stronę składa `node build.mjs`.

- `src/index.html`: teksty
- `src/styl.css`: wygląd strony, `src/sklep.css`: wygląd sklepu
- `src/uklad.js`: rozpoznaje komputer, telefon w pionie i w poziomie, i wyznacza miejsce na aparat
- `src/kadr.js`: dopasowuje aparat do tego miejsca, żeby zawsze mieścił się w kadrze
- `src/sceny.js`: ustawienia kamery w kolejnych rozdziałach
- `src/main.js`: przewijanie, kamera, nawigacja
- `src/ruch.js`: animacje GSAP (karty, nagłówki, migawka, finał)
- `src/tlo.js`: tło, promienie i drobinki światła
- `src/wyspy.jsx`: miejsca, w których na stronie siedzą komponenty React Bits
- `src/widgety.js`: spust, zoom, matryca, pamięć
- `src/podpis.js`: odbitka z podpisem w finale
- `src/intro.js`: intro
- `src/towary.js`: cennik i oferta
- `src/koszyk.js`: zawartość koszyka i jej zapamiętywanie
- `src/sklep.jsx`: zestaw, półka z akcesoriami, koszyk i zamówienie
- `src/akcesoria.js`, `src/witryna.js`: akcesoria 3D i zakładanie ich na aparat

## Biblioteki

| Biblioteka | Wersja | Co robi na stronie |
| --- | --- | --- |
| [GSAP](https://github.com/greensock/GSAP) | 3.15.1 | intro, wejścia kart i liczb, ruch powiązany z przewijaniem (ScrollTrigger), cięcie nagłówków (SplitText), migawka, finał, lot rzeczy do koszyka |
| [Lenis](https://github.com/darkroomengineering/lenis) | 1.3.32 | płynne przewijanie na komputerze i płynne skoki do rozdziałów i sklepu; na telefonie palcem przewija sam system |
| [React Bits](https://github.com/DavidHDev/react-bits) | commit `7b3b7c2` | SplitText, TrueFocus, Counter, SpotlightCard, Magnet, ClickSpark, ShinyText, FocusLens, StaggeredMenu |
| [React](https://github.com/facebook/react) | 19.3.1 | sklep i komponenty React Bits |
| [three.js](https://github.com/mrdoob/three.js) | 0.188.0 | aparat i akcesoria 3D |

GSAP leży w `vendor/gsap/` jako niezmienione pliki z oficjalnego repozytorium. React w `vendor/react/` jest złożony z oficjalnego kodu źródłowego skryptem `vendor/react/zloz.mjs`. Komponenty React Bits są w `src/bits/`, a zmiany wprowadzone na potrzeby tej strony opisuje komentarz na początku pliku (ze wszystkich usunięta jest też dyrektywa `'use client'`, potrzebna tylko w Next.js).

Licencje: GSAP ma [własną, bezpłatną licencję](https://gsap.com/standard-license), React Bits licencję MIT z Commons Clause (wolno używać komponentów na stronach, także zarobkowych, ale nie wolno sprzedawać ani rozdawać samych komponentów), pozostałe MIT. Noty są w `index.html`, `vendor/` i `src/bits/LICENSE.md`.
