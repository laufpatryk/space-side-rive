# Instalacja Space Side w Chrome

[English](INSTRUCTION.md) · **Polski**

## Instalacja

1. Pobierz to repozytorium: **Code → Download ZIP**. Rozpakuj je do folderu, który
   zostanie na stałe. Chrome wczytuje rozszerzenie z tego folderu, więc nie usuwaj
   go i nie przenoś.
2. W Chrome otwórz `chrome://extensions`.
3. Włącz **Tryb dewelopera** (prawy górny róg).
4. Kliknij **Załaduj rozpakowane** i wskaż folder z plikiem `manifest.json`.
5. Opcjonalnie przypnij Space Side ikoną puzzla na pasku narzędzi.
6. Otwórz [editor.rive.app](https://editor.rive.app) albo odśwież kartę, jeśli jest już otwarta.

## Pierwsze użycie

1. Otwórz projekt w trybie **Animate** i kliknij ikonę rozszerzenia w Chrome.
2. Wybierz **Układ Space Side**. Zmiana nastąpi od razu. Przy jednym widoku oś czasu wypełni prawą kolumnę. Przy kilku kolumnach znajdzie się pod widokami po prawej.
3. Przy dwóch kolumnach widoków przeciągnij granicę, aby ustawić szerokość. Przy jednym widoku możesz włączyć **Hierarchy między widokiem a osią czasu**.
4. Wybierz **Otwórz dodatkowe okno**, aby pracować na drugim monitorze. Jeśli Chrome zablokuje okno, kliknij w edytorze i naciśnij `Ctrl + Shift + F9`. Przycisk **Dopasuj** lub klawisz `F` pokaże cały artboard.
5. Wybierz **Klasyczny układ Rive**, aby wrócić do standardowego rozmieszczenia. **Reset** dodatkowo zamyka osobne okno, przywraca pasek ikon i resetuje ustawienia kolumn. Język, kontrast i rozmiar tekstu pozostają bez zmian.

## Pasek Rive

Ikony pojawiają się po załadowaniu edytora. Możesz je ukryć, wyłączając **Widget na pasku Rive** w panelu.

- **Lewy widok (+)** — Wybierz **Użyj obecnego**, aby przenieść pierwszy widok na lewo bez dodawania nowego. Kolejne kliknięcie przywróci klasyczny układ. Domyślna opcja **Utwórz nowy** dodaje lewy widok i zachowuje dotychczasowe podziały po prawej. Kliknij −, aby usunąć dodany widok. Jeżeli lewa kolumna zawiera grupę lub dodatkowe karty, przycisk może przywrócić klasyczny układ z zachowaniem tych widoków.
- **Hierarchy** — Przenieś kolumnę między widoki. Po zamknięciu ostatniego widoku nad osią czasu Hierarchy pozostanie między lewym widokiem a osią czasu na pełną wysokość.
- **Dodatkowe okno** — Otwórz lub zamknij dodatkowy widok tego samego projektu.

Użyj ikony podziału w wybranym widoku Rive albo przeciągnij zakładkę Space do dolnej krawędzi, aby ułożyć widoki jeden pod drugim. Trzy przyciski A ustawiają tekst na 14, 16 lub 18 px. **Wysoki kontrast** dotyczy tylko panelu rozszerzenia.

## Aktualizacja i rozwiązywanie problemów

1. Zastąp pliki w dotychczasowym folderze rozszerzenia. Pamiętaj o `popup.css`.
2. Otwórz `chrome://extensions` i kliknij ikonę przeładowania na kafelku Space Side.
3. Odśwież każdą otwartą kartę Rive. Jeśli panel zgłasza brak połączenia, użyj przycisku **Odśwież stronę** na karcie edytora lub naciśnij F5.

Przy nieobsługiwanej kompilacji edytora sprawdź dostępność aktualizacji rozszerzenia. Aby odinstalować rozszerzenie, wybierz **Usuń** na stronie `chrome://extensions` i odśwież kartę Rive.

[Skróty i zgodność](PRZECZYTAJ.md#skróty)
