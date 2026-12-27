# fot 24

Jednoplikowa, przewijana strona o aparacie: 12 rozdziałów, model 3D złożony ze 121 części, intro z wiązką światła i finał, w którym obiektyw staje się literą „o”.

Marka „fot”, model „fot 24” i jego dane są zmyślone. „Zdjęcia” na stronie to własne rendery.

## Uruchomienie

Otwórz `index.html` w przeglądarce. Wszystko (skrypt, kroje, obrazy, model) jest w środku.

## Zmiany

Po zainstalowaniu zależności z `package.json` stronę składa `node build.mjs`.

- `src/index.html`: teksty
- `src/styl.css`: wygląd
- `src/sceny.js`: ustawienia kamery w kolejnych rozdziałach
- `src/main.js`: przewijanie, ruch, nawigacja
- `src/widgety.js`: spust, zoom, matryca, pamięć
- `src/intro.js`: intro
- `model/`: skrypty, którymi powstał model w Blenderze (do wglądu, używają ścieżek roboczych)
