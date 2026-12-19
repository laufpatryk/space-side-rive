# Space Side dla Rive Web

[English](README.md) · **Polski**

![Klasyczny podział Rive i układ Space Side. Widok 1 zajmuje całą lewą kolumnę, a oś czasu znajduje się pod widokiem 2.](docs/layout.svg)

Space Side dodaje boczną kolumnę na całą wysokość i dodatkowe okno edycji do [Rive w przeglądarce](https://editor.rive.app). Przesuwając głowicę na osi czasu, zobaczysz tę samą klatkę na drugim monitorze. Każdy widok ma własne powiększenie i położenie sceny.

**[Instalacja w Chrome](INSTRUKCJA.md)** · [Skróty](#skróty) · [Zgodność](#zgodność)

## Układy

- **Jeden widok** — W trybie Animate wybierz Space Side. Widok zajmie lewą kolumnę, a oś czasu całą wysokość prawej.
- **Kilka widoków** — Lewa kolumna zajmuje całą wysokość edytora. Widoki po prawej dzielą przestrzeń nad osią czasu. Możesz przeciągnąć granicę kolumn i przenieść Hierarchy między nie.
- **Dodatkowe okno** — Otwórz kolejny edytowalny widok. Wszystkie dotychczasowe widoki zostaną w głównym oknie, również po zamknięciu dodatkowego.

![Panel rozszerzenia z wybranym układem Space Side](docs/panel-pl.png)

Trzy ikony na pasku Rive pozwalają przenieść obecny widok na lewo lub utworzyć nowy, przenieść Hierarchy oraz otworzyć lub zamknąć dodatkowe okno. [Instrukcja](INSTRUKCJA.md) opisuje podział widoków, reset i aktualizację.

## Skróty

| Główny edytor | Działanie |
| --- | --- |
| `Ctrl + Shift + F8` | Włącz lub wyłącz układ z Hierarchy po lewej |
| `Ctrl + Alt + Shift + F8` | Włącz lub wyłącz układ z Hierarchy między kolumnami |
| `Ctrl + Shift + F9` | Otwórz lub zamknij dodatkowe okno |
| `Ctrl + Alt + Shift + F10` | Przeładuj rozszerzenie podczas prac programistycznych, następnie odśwież kartę Rive |

| Dodatkowe okno | Działanie |
| --- | --- |
| Spacja | Odtwórz lub wstrzymaj |
| Spacja i przeciągnięcie lub przeciągnięcie wciśniętą rolką | Przesuń scenę |
| `Ctrl` i rolka | Zmień powiększenie wokół kursora |
| `F` | Dopasuj artboard |
| Strzałki lub `Shift` i strzałki | Przesuń zaznaczenie o 1 lub 10 px |
| `Ctrl + Z` / `Ctrl + Shift + Z` lub `Ctrl + Y` | Cofnij / ponów |

## Zgodność

Nieoficjalne, eksperymentalne rozszerzenie Chrome (Manifest V3) dla kompilacji Rive Web **571** i **gh1-2**. Korzysta z wewnętrznych klas Flutter, więc aktualizacja Rive może przerwać jego działanie. Numer w stopce oznacza wersję rozszerzenia. Niektóre polecenia wymagają aktywnego głównego okna. Przed zmianą projektu zamknij dodatkowe okno.

## Prywatność i działanie

Rozszerzenie działa w domenie `editor.rive.app`. Tworzy drugi widok Flutter w tej samej sesji edytora. Nie nagrywa ekranu ani nie przesyła danych projektu do zewnętrznych usług. Chrome przechowuje preferencje lokalnie. Dostęp do witryny umożliwia integrację z edytorem i odświeżenie karty Rive na żądanie.

- `layout.js` zmienia układ i obsługuje dodatkowe okno.
- `bridge.js` łączy pasek narzędzi, ustawienia i edytor. `reload.js` odpowiada za przeładowanie rozszerzenia.
- `popup.html`, `popup.css` i `popup.js` tworzą panel. Chrome wyświetla angielski opis z `manifest.json`.

## Współtwórcy

- [Patryk Lauf · BetterWeb](https://github.com/laufpatryk) — projekt i kierunek rozwoju
- OpenAI Codex — wsparcie przy implementacji, testach i dokumentacji

Projekt udostępniony w domenie publicznej na warunkach [The Unlicense](LICENSE).
