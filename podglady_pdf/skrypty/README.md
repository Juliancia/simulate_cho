# Podglądy PDF aplikacji (wersja angielska)

Skrypty, które przechodzą przez symulator CHO i HistoPuzzle w przeglądarce Chrome
(tryb bez okna, z tymczasowym profilem), robią zrzut każdego widoku i składają z nich
dwa pliki PDF z opisami po angielsku:

- `../CHO_Simulator_walkthrough_EN.pdf`
- `../HistoPuzzle_walkthrough_EN.pdf`

## Wymagania

- Google Chrome w `/Applications` (macOS),
- Python 3 z pakietami `websocket-client` i `Pillow`,
- obie aplikacje uruchomione lokalnie przez serwer HTTP
  (konfiguracje `symulate-cho` i `histo-puzzle` w `.claude/launch.json`):

```bash
python3 -m http.server 8766 --directory symulate_cho
```

```bash
python3 -m http.server 8765 --directory histo_puzzle
```

## Uruchomienie (z folderu `podglady_pdf/skrypty`)

```bash
python3 shoot_cho.py _robocze/shots_cho
```

```bash
python3 shoot_histo.py _robocze/shots_histo
```

```bash
python3 build_pdf.py _robocze ..
```

Folder `_robocze/` (zrzuty PNG, pośrednie pliki HTML i JPG) można potem usunąć.
Opisy pod zrzutami i kolejność kroków są w `build_pdf.py` (słowniki `CHO` i `HISTO`).

## Pliki

- `cdp.py` – sterowanie Chrome przez DevTools Protocol (kliknięcia, zrzuty, druk do PDF),
- `shoot_cho.py`, `shoot_histo.py` – scenariusze przejścia przez aplikacje,
- `build_pdf.py` – składanie stron z opisami i druk do PDF (A4 poziomo).
