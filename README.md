# Strive Analyzer

Polski analizator treningu siłowego z kopii zapasowej Strive. Otwórz stronę, wybierz **Otwórz kopię Strive** i wskaż plik `.db`. Możesz też przeciągnąć plik na stronę. Analiza odbywa się w przeglądarce. Nie potrzebujesz konta ani połączenia z aplikacją Strive.

## Dane i prywatność

- GitHub Pages dostarcza stronę, czcionki, konfigurację reguł i czytnik SQLite. Kod aplikacji nie wysyła zawartości ani nazwy pliku do hosta. Awaria odczytu kończy się komunikatem w przeglądarce.
- Aplikacja używa danych tylko w pamięci otwartej strony. Przycisk **×** zamyka raport i odświeża stronę. Po odświeżeniu trzeba ponownie wybrać plik. Błędna próba zmiany pliku pozostawia otwarty poprzedni raport wraz z jego nazwą.
- Starsza wersja mogła zachować kopię w IndexedDB. Przy starcie strona próbuje usunąć wyłącznie bazę `StriveAnalyzerDB` w bieżącym profilu i pod bieżącym adresem witryny. Jeśli usunięcie jest zablokowane, zamknij pozostałe karty tej strony i otwórz ją ponownie. Inne profile, domeny i porty mają osobne magazyny.
- Raporty zapisane na dysku i zawartość schowka pozostają pod kontrolą użytkownika. Przejrzyj daty, nazwy i wyniki przed udostępnieniem. Przycisk **Kopiuj prompt** kopiuje sam tekst instrukcji. Aplikacja nie łączy się z usługami AI.
- Nigdy nie umieszczaj prywatnego eksportu w repozytorium ani w katalogu `docs/`. Pliki dodane do GitHub Pages mogą być publiczne.

## Planowanie i technika

**Baza ćwiczeń i plan tygodnia** działa również bez kopii Strive. Wybierz dzień, wyszukaj ćwiczenie po polsku lub angielsku, dodaj je i ustaw własne cele. Zmień kolejność strzałkami. **Pobierz tydzień** zapisuje plan w Markdown. Nie służy on do importu do Strive. Zamknięcie okna planera zachowuje szkic w karcie. Odświeżenie strony, zamknięcie raportu lub zastąpienie otwartego pliku usuwa szkic.

**Atlas techniki** obejmuje wszystkie 67 ćwiczeń z planera. Wyszukaj nazwę po polsku lub angielsku i wybierz sprzęt. Karty zawierają po trzy ilustracje, opis faz, powrotu i uwagi o wykonaniu. Osiem kart ma też odnośniki do filmów. Możesz wejść z ekranu startowego, bazy lub szczegółów ćwiczenia. [Opis doboru źródeł](TECHNIQUE.md) zawiera też znaczniki czasu. Filmy i strony autorów otwierają się w osobnej karcie dopiero na życzenie.

**Rozkład serii** obejmuje cały dziennik bez filtrów, do ostatniego datowanego wpisu. Rozwiń partię, żeby sprawdzić uwzględnione ćwiczenia i przejść do planera. Panel pokazuje osobno serie bezpośrednie i pomocnicze. Nie sumuj liczb z różnych wierszy, ponieważ jedno ćwiczenie może obejmować kilka partii. Luki w zapisie i nietypowe zmiany względem własnej historii to powody do sprawdzenia danych i celu planu. Nie da się wyznaczyć zdrowych proporcji sylwetki z liczby serii. Metoda, progi i źródła znajdują się pod tabelą.

## Dwa źródła wskazówek

**Treningi** obejmują zapisane sesje. Wybierz rutyny i daty. Skróty 4, 8 i 12 tygodni liczą się do najnowszego wpisu w wybranych rutynach, według lokalnej daty. W dzienniku mogą być także wpisy bez roboczych serii siłowych. Raport rozróżnia te liczby.

Wskazówki sprawdzają m.in. powtarzające się wpisy, zmiany ćwiczeń, czas podobnych sesji i rozkład wzorców ruchowych. W obrębie jednej rutyny można porównać pierwszą serię roboczą tego samego ćwiczenia przy takim samym ciężarze lub takiej samej liczbie powtórzeń. **Porównaj serie** otwiera pełną historię danego ćwiczenia w aktualnym zakresie.

**Szablony** symulują cztery tygodnie rotacji. W filtrach wybierz zestaw lub własne szablony, w tym archiwalne, oraz 1–6 dni w tygodniu. Zobacz, jak często wypada każda rutyna, które dni mają więcej serii i jaki byłby skutek zmiany o jedną serię. Aplikacja wykrywa też niepełne cele powtórzeń i luki we wzorcach ruchowych. Wszystkie zmiany wykonujesz w Strive. Analizator nie modyfikuje pliku.

Symulacja używa zaplanowanych powtórzeń, wartości oszacowanej z zakresu lub domyślnie 8 przy braku celu. Czasy są szacunkowe. Dzisiejszy szablon nie pozwala ustalić, jaki plan obowiązywał w dniu dawnego treningu. Z tego powodu aplikacja nie przypisuje brakujących treningów ani procentu realizacji do dawnych sesji na tej podstawie.

## Jak odczytać raport

| Zakładka | Co można sprawdzić |
| --- | --- |
| Raport | Wskazówki, ich uzasadnienie i następny krok. Dalej znajdziesz rozpoznany system, bilans ruchów, objętość, alerty, wyciszone reguły i zestawienie miesięcy lub rozkład tygodnia. |
| Ćwiczenia i siła | Wyszukiwanie i filtrowanie, serie z poszczególnych sesji, przerwy, wykres w czasie oraz trendy. e1RM to oszacowanie ciężaru na jedno powtórzenie. Wynik w powtórzeniach jest osobną miarą. |
| Porównaj plany | Bloki A i B mają niezależne filtry. Można zestawić dwa okresy, dwie rotacje lub szablon i historię. Przy symulacji wspólne ćwiczenia porównuje się w seriach na tydzień. Zmiana siły wymaga dwóch zgodnych pomiarów. |
| Dziennik sesji | Rozwiń wpis, aby obejrzeć serie, notatki i oznaczenia. W oznacza rozgrzewkę z pliku, ~W rozgrzewkę rozpoznaną przez algorytm, OUT wartość pominiętą jako odstająca. Przeszukuj także notatki. |
| Eksport i baza | Domyślnie eksportujesz zakres raportu. Wyłączenie ograniczenia wybiera całą historię treningów. Podgląd, kopia i plik Markdown mają tę samą treść. Zmiana zakresu usuwa stary podgląd. Baza wiedzy o ośmiu systemach jest dostępna również przed otwarciem pliku. |

W objętości frakcyjnej seria bezpośrednia ma wagę 1, a praca mięśnia pomocniczego zwykle 0,5. Serie bez rozpoznanej partii są wykazane osobno. MV, MEV, MAV i MRV to orientacyjne progi dla utrzymania, minimalnej skutecznej pracy, zakresu adaptacji i regeneracji. Progi i 58 reguł są heurystykami zależnymi od jakości wpisów. Nie stanowią indywidualnej oceny zdrowia. Przy niepełnym dzienniku najpierw sprawdź filtry, mapowanie ćwiczeń i oznaczenia serii.

## Format pliku

Podstawowym wejściem jest kompletna kopia SQLite `.db` ze Strive. Zachowano odczyt zgodnego eksportu JSON z tablicami nazwanymi według tabel. Sam słownik ćwiczeń nie wystarcza. Potrzebne są powiązane dane ćwiczeń i serii wykonanych lub zaplanowanych. Listę obsługiwanych kolumn zawiera [parser.js](docs/js/parser.js). Import działa w osobnym wątku przeglądarki. Duże pliki mogą przekroczyć dostępną pamięć urządzenia.

## Uruchomienie

**GitHub Pages** — opublikuj katalog `/docs` wybranej gałęzi w ustawieniach Pages. Zachowaj strukturę podkatalogów, `.nojekyll` i komplet plików `vendor/`. Nie ma procesu budowania ani endpointów API.

**Lokalnie** — uruchom `Uruchom_Strive_Analyzer.bat` w Windows lub `python -I -B app.py` z Pythonem 3. Serwer nasłuchuje na `127.0.0.1`, otwiera stronę i udostępnia wyłącznie wskazane zasoby statyczne. Zatrzymasz go przez Ctrl+C. Bezpośrednie otwarcie HTML przez `file://` może blokować wątek importu i wczytanie reguł.

Dawny lokalny odczyt katalogów i OneDrive, obsługę plików przez API oraz osobny analizator Pythona usunięto. W obu wariantach uruchomienia działa ten sam kod JavaScript.

## Rozwój i testy

- [analytics.js](docs/js/analytics.js) przygotowuje indeks, zakresy, rotacje, wyniki reguł, porównania i Markdown. [recommendations.js](docs/js/recommendations.js) buduje wskazówki dla wybranego źródła.
- [app.js](docs/js/app.js) obsługuje interfejs. [storage.js](docs/js/storage.js) ładuje konfigurację z [data](docs/data) i sprząta stary magazyn. [import-worker.js](docs/js/import-worker.js) odczytuje SQLite lub JSON.
- Licencje i pliki sql.js oraz Manrope znajdują się w [vendor](docs/vendor). Aktualizuj czytnik JavaScript i WASM razem.

Do testów użyj Node.js 22+ i Pythona 3. Dane testowe są syntetyczne. Testy jednostkowe nie potrzebują instalacji pakietów. Testy interfejsu używają Playwright Core i domyślnie lokalnego Microsoft Edge.

```sh
npm test
python -B -m unittest discover -s tests -p imports_launcher.py
npm ci --ignore-scripts
npm run test:browser
```

W systemie bez Edge zainstaluj Chromium przez `npx playwright-core install chromium` i ustaw zmienną środowiskową `CHANNEL` na `chromium`. Test przeglądarkowy podstawia lokalne pliki pod adres testowy z podkatalogiem projektu, sprawdza żądania, odczyt SQLite, przełączanie widoków, eksport, błędy zasobów i zmianę kopii w trakcie importu. Opcjonalna zmienna `SHOTS` wskazuje istniejący katalog poza stroną, do którego trafią zrzuty i syntetyczny plik `training.db`.

Przed publikacją nowej wersji sprawdź zgodność z bieżącym eksportem Strive na własnym urządzeniu. Pliki testowe nie obejmują każdej historycznej wersji schematu.
