# Space Side dla Rive Web

[English](README.md) · **Polski**

![Klasyczny podział Rive i układ Space Side. Widok 2 zajmuje całą lewą kolumnę, a oś czasu znajduje się pod widokiem 1.](docs/layout.svg)

Space Side to eksperymentalne rozszerzenie Chrome, które dodaje nowe układy dwóch
widoków do edytora [Rive](https://rive.app) w przeglądarce (`editor.rive.app`).
Pozwala ustawić oba widoki obok siebie z wybraną szerokością, przenieść Hierarchy
między nie albo odpiąć wybrany widok do osobnego okna, na przykład na drugi monitor.

> Nieoficjalne narzędzie społecznościowe. Nie jest tworzone, wspierane ani
> zatwierdzane przez Rive. Przed użyciem zapisz swoją pracę.

Instalacja: zobacz [INSTRUKCJA.md](INSTRUKCJA.md).

## Możliwości

- **Układ boczny.** Lewy widok zajmuje całą wysokość edytora, a prawy jest nad osią
  czasu. Szerokość lewego widoku ustawisz suwakiem, wpisując liczbę albo
  przeciągając krawędź w Rive.
- **Wybór lewego widoku.** Po lewej może być widok 1 (domyślnie) albo widok 2.
- **Hierarchy między widokami.** Cała kolumna Hierarchy trafia pomiędzy dwa edytory.
- **Odpięcie wybranego widoku.** Panel pamięta wybór „Widok po lewej”. Wybrany widok otwiera się w osobnym oknie. Okno ma własny
  pasek powiększenia oraz przyciski Dopasuj i Zablokuj. Zamknięcie okna przywraca
  poprzedni układ.
- **Pozycja widoku po zmianie układu.** Gdy widok przesuwa się po ekranie, Rive
  zostawia artboard w tym samym miejscu ekranu, więc mógł on wypaść poza widok.
  Wybierz, co ma się dziać zamiast tego:
  - *Zachowaj środek* (domyślnie): scena zostaje na środku swojego widoku.
  - *Dopasuj artboard*: artboard zostaje dopasowany do każdego widoku.
  - *Jak w Rive*: bez korekty.
- **Podpowiedź na start.** Space Side potrzebuje dwóch widoków. Dopóki ich nie ma,
  panel pokazuje, którą ikonę kliknąć w Rive.
- **Zapamiętane ustawienia.** Szerokość, lewy widok, opcja Hierarchy, pozycja widoku
  i język są zapamiętywane na Twoim komputerze.
- **Interfejs po polsku i po angielsku.**
- **Przywróć** w każdej chwili wraca do układu Rive. Po każdym odświeżeniu strony
  edytor też startuje z układem Rive.

## Skróty klawiszowe

W głównym edytorze:

| Skrót | Działanie |
| --- | --- |
| `Ctrl + Shift + F8` | Włącza lub wyłącza układ boczny |
| `Ctrl + Alt + Shift + F8` | Układ boczny z Hierarchy między widokami |
| `Ctrl + Shift + F9` | Odpina wybrany widok albo go dokuje |
| `Ctrl + Alt + Shift + F10` | Przeładowuje rozszerzenie (dla programistów) |

W odpiętym oknie:

| Akcja | Działanie |
| --- | --- |
| `Spacja` | Uruchamia lub zatrzymuje animację |
| `Spacja` + przeciąganie lewym przyciskiem albo przeciąganie środkowym | Przesuwa widok |
| `Ctrl` + rolka myszy | Zmienia powiększenie wokół kursora |
| `F` | Dopasowuje artboard |
| Strzałki (`Shift` dla 10 px) | Przesuwają zaznaczenie o 1 px |
| `Ctrl + Z`, `Ctrl + Shift + Z` / `Ctrl + Y` | Cofa i ponawia |

Inne skróty i menu mogą nadal wymagać użycia głównego okna edytora.

## Zgodność

- Google Chrome lub inna przeglądarka oparta na Chromium z obsługą Manifest V3.
- Kompilacje edytora Rive Web **571** oraz **gh1-2**. Panel pokazuje wykrytą
  kompilację. Gdy Rive opublikuje nową kompilację, rozszerzenie samo się wyłączy
  do czasu aktualizacji.

## Jak działa

Rozszerzenie działa tylko na `editor.rive.app`. Podczas ładowania strony rozpoznaje
klasy widżetów edytora i rozszerza metody, które budują układ. Odpięty widok to
drugi widok Flutter tego samego edytora z własną powierzchnią rysowania.

Nie nagrywa ekranu, nie symuluje myszy, nigdzie nie wysyła danych i nie zawiera
kodu Rive. Używa `storage` do lokalnego zapisu ustawień oraz dostępu do
`https://editor.rive.app/*` do rozpoznania karty edytora przed odświeżeniem.

Rozszerzenie opiera się na wewnętrznym kodzie edytora, a nie na publicznym API.
Każda aktualizacja Rive może je zepsuć.

## Znane ograniczenia

- Przed zmianą projektu, zamykaniem kart Space lub zmianą liczby widoków zadokuj
  odpięte okno i wybierz Przywróć.
- Korekta pozycji widoku działa tylko przy zmianach układu wykonanych przez
  Space Side. Przeciąganie krawędzi, zmiana rozmiaru okna przeglądarki i własne
  polecenia układu Rive działają tak jak w Rive.
- Po aktualizacji lub przeładowaniu rozszerzenia zapisz pracę i odśwież kartę Rive.
  Chrome nie wstrzykuje nowej wersji do kart, które są już otwarte.

## Pliki

| Plik | Przeznaczenie |
| --- | --- |
| `manifest.json` | Manifest rozszerzenia (Manifest V3) |
| `layout.js` | Układy, odpięty widok i pozycja widoku, działa na stronie edytora |
| `bridge.js` | Łączy panel i zapisane ustawienia ze stroną edytora |
| `popup.html`, `popup.js` | Panel rozszerzenia |
| `reload.js` | Przeładowuje rozszerzenie skrótem dla programistów |
| `_locales/` | Opis rozszerzenia po angielsku i po polsku |
| `LICENSE` | Licencja (The Unlicense) |

## Licencja

Domena publiczna na zasadach [The Unlicense](LICENSE). Możesz kopiować,
zmieniać, publikować i używać rozszerzenia w dowolnym celu, bez żadnych warunków.

## Autor

[Design by BetterWEB Patryk Lauf](https://github.com/laufpatryk)
