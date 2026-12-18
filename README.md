# Strive Analyzer

**Strive Analyzer** to aplikacja webowa (działająca w pełni po stronie przeglądarki lub przez lekki lokalny serwer w Pythonie) do dogłębnego audytu planów treningowych oraz historii sesji eksportowanych z aplikacji **Strive**.

Łączy szybki, deterministyczny silnik ekspercki oparty na fizjologii wysiłku i biomechanice (**Evidence-Based Training**) z przejrzystą wizualizacją progresji siłowej, objętości frakcyjnej, porównywarką bloków oraz generatorem skompresowanego raportu pod zewnętrzne modele AI (`strive_llm.md`).

> **Prywatność i działanie lokalne:** Twoje pliki `.db` i `.json` nie są wysyłane na żaden zewnętrzny serwer. Parsowanie bazy, obliczenia statystyczne, ewaluacja reguł i pamięć podręczna (`IndexedDB`) działają w 100% lokalnie w przeglądarce (lub na `127.0.0.1` przy uruchomieniu lokalnym).

---

## Spis treści

- [Najważniejsze możliwości](#najważniejsze-możliwości)
- [Obsługiwane formaty danych](#obsługiwane-formaty-danych)
- [Dwa tryby analizy: historia vs szablony](#dwa-tryby-analizy-historia-vs-szablony)
- [Przegląd zakładek i funkcji UI](#przegląd-zakładek-i-funkcji-ui)
- [Jak działa silnik analityczny pod maską](#jak-działa-silnik-analityczny-pod-maską)
- [Uruchomienie i hosting](#uruchomienie-i-hosting)
- [Struktura projektu](#struktura-projektu)

---

## Najważniejsze możliwości

- **Bezpośredni odczyt plików `.db` ze Strive** w przeglądarce (przez `sql.js` WebAssembly lub lokalny fallback w Pythonie) oraz plików `.json` — przez przycisk wyboru pliku, metodę *Drag & Drop* na okno aplikacji lub automatyczne wykrywanie backupów z OneDrive.
- **Automatyczne rozpoznawanie systemu treningowego** (8 wzorcowych systemów z bazy wiedzy + wykrywanie niezgodności częstotliwości treningów względem wymagań danego splitu).
- **Objętość frakcyjna (`1.0` bezpośrednia + `0.5` synergistyczna)** dla **15 grup mięśniowych** względem fizjologicznych widełek **MV / MEV / MAV / MRV**, kalibrowanych automatycznie do realnej częstotliwości planu (**2 dni**, **3 dni** lub **4–6 dni** w tygodniu).
- **Audyt 10 wzorców ruchowych** (6 podstawowych wielostawowych + 4 uzupełniające: core/antyrotacja, ruchy jednostronne L/P, izolacje ochronne stawów oraz izolacje hipertroficzne o wysokim SFR).
- **Deterministyczny silnik 58 reguł eksperckich** z hierarchią wyciszania konfliktów (`suppresses_rules`) i uzasadnieniem fizjologicznym przy każdej fladze.
- **Analityka siły i regresja trendów OLS** (okna 4-tygodniowe i 8-tygodniowe dla `e1RM` Epleya, trend tonażu, trend RPE, wykrywanie stagnacji i regresu).
- **Automatyczna higiena danych**: wykrywanie ukrytych serii rozgrzewkowych nieoznaczonych jako `Warmup`, odfiltrowywanie oczywistych literówek (outlierów ciężaru/powtórzeń), ochrona przed fałszywym alarmem regresu po długich przerwach (>10–14 dni) oraz osobne traktowanie kalisteniki i wahań masy ciała.
- **Porównywarka planów i bloków czasowych (Blok A vs Blok B)** — porównanie dawnych i aktualnych planów, połówek historii, okien 4/8-tygodniowych oraz zapisanych szablonów *na sucho*.
- **Eksport `strive_llm.md` + gotowy prompt audytowy** — paczka z telemetrią, tabelami objętości, wzorców, wynikami reguł i trajektorią ćwiczeń gotowa do wklejenia do wybranego LLM.
- **Responsywny interfejs desktop + mobile** z dolną nawigacją mobilną, podpowiedziami narzędziowymi i przełącznikiem motywu **Ciemny / Jasny**.

---

## Obsługiwane formaty danych

Aplikacja odczytuje eksporty ze Strive w dwóch formatach:

1. **Baza SQLite (`.db`)** — standardowy plik backupu aplikacji Strive:
   - Na hostingu statycznym (np. GitHub Pages) baza jest dekodowana bezpośrednio w pamięci przeglądarki za pomocą `sql.js` (`v1.10.3` ładowany z CDN `jsdelivr`).
   - Przy uruchomieniu przez lokalny serwer `app.py`, w razie braku dostępu do CDN, przeglądarka automatycznie przełącza się na lokalny endpoint `POST /api/parse-db` (parsowanie natywnym modułem `sqlite3` w Pythonie).
2. **Eksport JSON (`.json`)** — plik zawierający zrzut tabel Strive (`exercises`, `routines`, `routine_logs`, `routine_exercise_logs`, `routine_exercise_set_logs` itd.).

### Kompakcja i pamięć lokalna (`IndexedDB`)

Po wczytaniu pliku funkcja `compactStriveData` (`docs/js/parser.js`) zachowuje **100% logów treningowych, rutyn, ćwiczeń w szablonach, timerów, reguł progresji, notatek, rekordów PR oraz pomiarów masy ciała**, usuwając jedynie nieużywane definicje ze słownika ćwiczeń oraz zbędne pola wielojęzyczne. Tak odchudzony zestaw trafia do lokalnej bazy przeglądarki `IndexedDB` (`StriveAnalyzerDB`), dzięki czemu przy kolejnym otwarciu aplikacji ostatnio używana baza ładuje się automatycznie.

---

## Dwa tryby analizy: historia vs szablony

Nad głównym widokiem znajduje się globalny pasek filtrów umożliwiający przełączanie między dwoma źródłami analizy:

### 1. Przebyte treningi (`logs`)
Analizuje faktycznie wykonane jednostki treningowe zapisane w historii:
- **Presety rutyn**: automatycznie generowane na podstawie nazw rutyn w Twojej bazie (m.in. `Wszystko`, `FBW A + B`, `Wszystkie FBW (z Redu)`, `FBW (Redu)`, `D1–D3`, `Upper / Lower`, `Push / Pull / Legs` lub `Push / Pull`, `Wg partii (Split)`, `Aktualne rutyny (60 dni)`, `Stałe rutyny (≥3 sesje)` oraz `Własne` z listą checkboxów w rozwijanej szufladzie **Rutyny**).
- **Zakres czasu**: szybkie filtry (`Cały`, `4 tyg.`, `8 tyg.`, `12 tyg.`) oraz ręczny wybór przedziału dat (**Daty ▾**).

### 2. Szablony planów (`templates` — audyt „na sucho”)
Pozwala przetestować architekturę planów zapisanych w Strive (`routines`, `routine_exercises`, `routine_exercise_sets`) jeszcze zanim zbierzesz z nich wielotygodniową historię:
- Wybierasz zestaw szablonów (automatyczne presety lub `Własne szablony` + opcjonalne włączenie zarchiwizowanych szablonów checkboxem `Arch.`) oraz planowaną liczbę treningów w tygodniu (`2×` – `6×`).
- Silnik generuje **4-tygodniową symulację rotacji tygodniowej** (np. dla 2 dni i `FBW A + B`: `Pon: FBW A → Czw: FBW B`), szacuje czas trwania sesji na podstawie zapisanych serii i timerów ze Strive i ocenia objętość frakcyjną, pokrycie wzorców, balans `Push:Pull`, koszt osiowy oraz kolejność ćwiczeń.
- Reguły wymagające historii logów (trend e1RM, stagnacja, RPE, luki czasowe, deload) są w tym trybie automatycznie wyciszane.

---

## Przegląd zakładek i funkcji UI

Aplikacja składa się z pięciu głównych zakładek dostępnych z górnego paska na desktopie oraz dolnego paska na urządzeniach mobilnych:

### 1. Audyt planu (`overview`)
Główny kokpit diagnostyczny wybranego zakresu lub szablonu:
- **Paski KPI**: liczba sesji (lub rutyn w rotacji), częstotliwość tygodniowa i liczba serii roboczych, mediana czasu trwania sesji wraz ze średnią liczbą ćwiczeń/serii oraz podsumowanie trendu siły (`Progres ↑ · Stagnacja → · Regres ↓`).
- **System i balans**:
  - Rozpoznany system treningowy wraz z ewentualnym ostrzeżeniem o niezgodności częstotliwości.
  - Proporcje **Push : Pull** (oraz w samych bojach złożonych), **Przód : Tył uda (Quads : Hams)**, udział objętości **nóg** i **ćwiczeń złożonych**, a także gęstość treningu (`serie/h`).
  - Zwięzłe podsumowanie głównego plusa oraz priorytetu do poprawy.
- **Alerty i wnioski**:
  - Wyniki silnika reguł podzielone na zakładki: `Alerty`, `Plusy`, `Info`, `Wszystkie` oraz `Wyciszone`.
  - Każda karta pokazuje wagę (`KRYTYCZNE`, `BŁĄD`, `UWAGA`, `PLUS`, `INFO`), kategorię, opis z konkretnymi liczbami i ćwiczeniami z Twojej bazy, konkretny krok naprawczy (`Ruch`) oraz rozwijane uzasadnienie fizjologiczne (`Dlaczego?`).
  - Zakładka `Wyciszone` pokazuje reguły celowo stłumione przez mechanizm `suppresses_rules` (np. wyciszenie alarmu niskiej objętości, gdy dana partia wyraźnie rośnie siłowo, lub wyciszenie alarmu regresu po przerwie >10 dni).
- **Objętość na partie (/tydz.)**:
  - Wizualizacja 15 grup mięśniowych względem indywidualnych progów **MV** (utrzymanie), **MEV** (minimum wzrostu — pionowa kreska), **MAV** (optymalna strefa wzrostu — zielone tło) i **MRV** (limit regeneracji — koniec paska).
  - Kolorowe oznaczenia stref: `< MV`, `Podtrzym.`, `MEV`, `MAV`, `Górne MAV`, `> MRV`.
  - Najechanie na wiersz (lub atrybut `title`) wyświetla rozbicie na serie bezpośrednie (`1.0`) i synergistyczne (`0.5`).
- **Wzorce ruchowe**:
  - Tabela 6 obowiązkowych wzorców podstawowych oraz rozwijana sekcja 4 wzorców uzupełniających.
  - Kliknięcie dowolnego wiersza rozwija dokładny wzór wyliczenia (`serie ÷ tygodnie`), liczbę dni występowania oraz rozkład użytych ćwiczeń (w tym liczbę odfiltrowanych rozgrzewek).
  - Rozwijana sekcja `Podpowiedzi do wzorców` generuje zalecenia oparte na ćwiczeniach, które faktycznie występują w Twojej bazie Strive.
- **Postęp ćwiczeń / Rozkład tygodnia**:
  - W trybie historii: lista ćwiczeń od ostatnio wykonywanych z porównaniem `Start → Teraz` i zmianą `%` (kliknięcie przenosi bezpośrednio do wykresu danego ćwiczenia w zakładce *Ćwiczenia i siła*).
  - W trybie szablonów: tabela planowanego rozkładu sesji na dni tygodnia z liczbą ćwiczeń, serii roboczych i szacowanym czasem.
- **Częstotliwość miesięczna**:
  - Interaktywny wykres słupkowy SVG liczby sesji w kolejnych miesiącach (miesiące z `<= 9` treningami są wyróżnione kolorem ostrzegawczym) oraz rozwijana tabela szczegółów (`Sesje`, `/tydz.`, `Med. min`, `Serie`).

### 2. Ćwiczenia i siła (`exercises`)
Szczegółowa analityka progresji dla pojedynczych ćwiczeń:
- **Filtrowanie**: wyszukiwarka po nazwie ćwiczenia lub partii mięśniowej oraz filtr statusu (`PROGRES`, `STAGNACJA`, `REGRES`, `MAŁO DANYCH`).
- **Wykres SVG i punkty sesji**: krzywa **e1RM (kg)** (lub powtórzeń dla ćwiczeń czysto bezciężarowych) zestawiona z linią **najwyższego ciężaru dnia**, z osobnym oznaczeniem sesji powrotowych po przerwie oraz treningów z notatką o innej siłowni / sprzęcie (`OneGym`, `duża brama`, `Interfit`, `inna siłownia`).
- **Metryki i wskazówki**:
  - `Start → Teraz`, najlepszy wynik w zakresie (`Peak`), skonfigurowany **Timer Strive** oraz średni spadek powtórzeń między 1. a ostatnią serią (`S1→ost`).
  - Nachylenie regresji liniowej OLS w oknie **4 tygodni (`%/t`)**, **8 tygodni (`%/t`)** oraz trend tonażu (`volume_load_slope_4w`).
  - Automatyczna wskazówka dobrana pod status ćwiczenia, strefę MEV/MRV partii, zakres powtórzeń i długość timera przerwy.
- **Historia serii**: pełna tabela sesji dla danego ćwiczenia z tagami `DELOAD`, `PO PRZERWIE` oraz notatkami.

### 3. Porównaj plany (`compare`)
Zestawienie dwóch dowolnych bloków treningowych (**Blok A** vs **Blok B**):
- Wybór spośród wykrytych presetów rutyn, wbudowanych okien czasowych (`Pierwsza` vs `Druga połowa historii`, `Poprzednie` vs `Ostatnie 8 tyg.`, `Poprzednie` vs `Ostatnie 4 tyg.`), własnej kombinacji checkboxów rutyn oraz symulowanych szablonów (`[Szablon] ...`).
- Porównanie 4 wskaźników zbiorczych (`System`, `Częstotliwość /tydz.`, `Mediana czasu sesji`, `Push:Pull` i `Serie/sesję`).
- Tabela **Różnica objętości (/tydz.)** pokazująca dokładnie, ile serii frakcyjnych przybyło lub ubyło na każdej z 15 partii mięśniowych.
- Tabela **Wspólne ćwiczenia (e1RM)** zestawiająca średni i szczytowy wynik między blokiem A i B.

### 4. Dziennik sesji (`sessions`)
Chronologiczna lista wykonanych sesji (lub zaplanowanych jednostek w trybie szablonów):
- Wyszukiwarka pełnotekstowa po nazwie rutyny, dacie, nazwach ćwiczeń i notatkach.
- Rozwijane szczegóły każdej sesji pokazują serię po serii z oznaczeniami:
  - `W` — seria oznaczona jako rozgrzewkowa w Strive,
  - `~W` — ukryta rozgrzewka wykryta przez silnik,
  - `OUT` — odfiltrowany outlier/literówka,
  - `SS→...` — powiązanie w superserii,
  - `DELOAD` — flaga deloadu oraz notatki do ćwiczeń/sesji.

### 5. Eksport AI i baza (`data`)
- **Eksport pod AI (`strive_llm.md`)**: generuje znormalizowany dokument Markdown zawierający podsumowanie metryk, aktywne i wyciszone reguły silnika, tabelę 10 wzorców, tabelę 15 partii z progami MV–MRV, oś czasu miesięczną oraz pełną trajektorię OLS wszystkich ćwiczeń. Pozwala wybrać eksport całej bazy albo wyłącznie aktywnego filtra rutyn/dat/szablonów, pobrać `.md`, skopiować raport lub skopiować gotowy **prompt audytowy** (`Kopiuj prompt`).
- **Baza systemów (8 planów)**: interaktywny podgląd specyfikacji 8 wzorcowych systemów z pliku `docs/data/systems_kb.json` oraz możliwość pobrania go jako JSON.
- **Pamięć lokalna przeglądarki**: podgląd ostatnio zapisanej bazy w `IndexedDB` i przycisk czyszczenia pamięci (`Wyczyść pamięć`).

---

## Jak działa silnik analityczny pod maską

### 1. Klasyfikacja ćwiczeń i taksonomia biomechaniczna (`docs/data/engine_taxonomy.json`)
- Ćwiczenia są mapowane na **22 kategorie** łączące polskie i angielskie nazwy ćwiczeń, pole `movement_pattern`, `body_parts` oraz typ sprzętu (`category` ze Strive).
- Każda kategoria określa:
  - główny i uzupełniający wzorzec ruchowy,
  - partię główną (`1.0` serii) i partie synergistyczne (`0.5` serii),
  - **indeks zmęczenia osiowego (1–5)** oraz **SFR (1–5, Stimulus-to-Fatigue Ratio)**,
  - rodzinę profilu oporu (wykorzystywaną do wykrywania dublowania identycznych wzorców na jednej sesji, np. dwóch płaskich wyciskań).
- Aktywności niesiłowe (np. cardio, wioślarz/ergometr, bieganie, joga, stretching, ćwiczenia szyi) są odfiltrowywane z liczników serii roboczych, objętości siłowej i częstotliwości treningów siłowych, ale pozostają widoczne w dzienniku sesji.

### 2. Kalibracja objętości do częstotliwości (`calibrateMusclesForFrequency`)
Progi MV / MEV / MAV / MRV w bazie taksonomii odpowiadają standardowemu treningowi 4–6 razy w tygodniu. Gdy analizowany plan lub filtr ma niższą częstotliwość, silnik skaluje widełki automatycznie:
- **Plany 2-dniowe (`≤ 2.5×/tydz.`)** — próg niższy (realistyczne MEV i MAV do osiągnięcia na 2 sesjach bez 30-seryjnych maratonów),
- **Plany 3-dniowe (`2.6–3.4×/tydz.`)** — próg pośredni,
- **Plany 4–6-dniowe (`≥ 3.5×/tydz.`)** — pełne bazowe widełki z `engine_taxonomy.json`.

### 3. Higiena danych i przypadki brzegowe
- **Ukryte rozgrzewki**: pierwsze 1–2 serie o ciężarze `≤ 60%` ciężaru maksymalnego w ćwiczeniu (gdy w ćwiczeniu są co najmniej 3 serie nieoznaczone jako `Warmup`) lub z `RPE < 5.0` przed cięższymi seriami są automatycznie oznaczane jako `~W` i wykluczane ze statystyk objętości.
- **Outliery i literówki**: serie odbiegające od mediany ćwiczenia (ciężar `> 2.3×` mediany przy `> 15 kg`, ciężar `> 450 kg`, powtórzenia `> 3.0×` mediany przy `> 35` powt., nagły skok powtórzeń z obciążeniem lub skok `e1RM > 1.9×` mediany przy min. 4 seriach referencyjnych) są wykluczane z rekordów i regresji jako `OUT`.
- **Ćwiczenia z masą ciała (bodyweight)**: w kalkulacji tonażu i przejść między seriami bez ciężaru a z ciężarem dodatkowym silnik estymuje masę ciała użytkownika kaskadowo: z tabeli `measurements` → z `personal_records.bodyweight_kg` → z mediany wpisów w ćwiczeniach `bodyweight` (`40–220 kg`) → domyślnie `75 kg`. Przy przewadze serii bez obciążenia (`≥ 65%`) aktywuje tryb kalisteniczny (progres mierzony powtórzeniami).
- **Luki treningowe**: przerwy `≥ 10–12 dni` wykluczają pierwszą sesję powrotową z okien regresji i wyciszają fałszywe alarmy spadku siły.
- **Podwójny zapis L/P**: wykrywanie parzystych serii `≥ 6` w ćwiczeniach jednorącz/jednonóż w jednej sesji (z pominięciem flagi `count_double_volume` używanej przez Strive dla hantli).

### 4. Matryca 58 reguł (`docs/data/rules_matrix.json`)
Reguły są ewaluowane fazowo w 8 kategoriach:
1. `DATA_HYGIENE_AND_EDGE_CASES` (8 reguł) — braki ciężarów/RPE, krótki okres (`< 21 dni` lub `< 4 sesje`), ukryte rozgrzewki, outliery, przerwy, kalistenika, podwójny zapis L/P.
2. `SPLIT_MISMATCH` (7 reguł) — niedopasowanie systemu do liczby dni/tydz., zbyt długie lub mało gęste sesje.
3. `PROGRESSION_AND_RESULTS` (7 reguł) — progres e1RM, progres tonażowy przy stałym ciężarze, plateau/stagnacja, regres, `program hopping`, rosnące RPE przy płaskim wyniku oraz wyciszanie alarmu niskiej objętości przy aktywnym progresie.
4. `VOLUME_DISTRIBUTION` (7 reguł) — objętość `< MV`, podtrzymanie `MV–MEV`, strefa wzrostu `MAV`, sesyjne `junk volume`, przekroczenie `MRV`, kompensacja synergistami, przeładowanie przedniego aktonu barków.
5. `BIOMECHANICS_AND_BALANCE` (8 reguł) — braki głównych wzorców lub izolacji ochronnych, dysproporcje `Push:Pull`, ukryta przewaga wyciskania w złożonych bojach, `Quads:Hams`, zaniedbanie nóg (`< 20%`), zła kolejność ćwiczeń, dublowanie profilu oporu.
6. `FATIGUE_AND_RECOVERY` (7 reguł) — nadmierne obciążenie osiowe na sesji, brak regeneracji `<36h` i `<48h`, brak deloadu przy regresie w ≥ 2 bojach, ciągłe trenowanie bojów złożonych do upadku, przeciążenie prostowników grzbietu, zbyt duży spadek powtórzeń przez krótkie przerwy.
7. `INTENSITY_AND_REP_RANGES` (7 reguł) — zbyt niskie RPE, nadmiar skrajnie niskich (`1–5`) lub wysokich (`20+`) powtórzeń, brak polaryzacji w PHUL/PHAT, ucinanie końcówek planu, potrzeba dociążenia ćwiczeń z masą ciała.
8. `POSITIVE_SIGNALS` (7 reguł) — komplet wzorców i ochrony stawów, wzorowe proporcje, większość partii w MAV bez junk volume, dobre dopasowanie splitu, regularność, czysty koszt osiowy i wysoka higiena logów.

### 5. Rozpoznawane systemy treningowe (`docs/data/systems_kb.json`)
Silnik rozpoznaje 8 systemów w ustalonej kolejności priorytetów (plus klasyfikację awaryjną `Plan mieszany / Hybryda`):
- **PHUL / PHAT** (Hybryda Siła + Hipertrofia)
- **Hybryda Siłowa** (5/3/1, Texas Method, GZCLP Siłowy)
- **Arnold Split** (Klatka+Plecy / Barki+Ramiona / Nogi)
- **Push / Pull / Legs (PPL)**
- **Push / Pull** (z wplecionymi nogami)
- **Upper / Lower** (Góra / Dół)
- **Full Body Workout (FBW)**
- **Bro Split** (1 partia / dzień)

---

## Uruchomienie i hosting

> **Ważne:** Nie otwieraj pliku `docs/index.html` bezpośrednio z dysku przez protokół `file:///`. Przeglądarki blokują wtedy pobieranie plików konfiguracyjnych `./data/*.json` przez politykę CORS. Użyj jednego z dwóch poniższych sposobów:

### Opcja A: Hosting statyczny / GitHub Pages (Desktop i Mobile)
Folder `docs/` jest w pełni statyczną aplikacją SPA gotową do wdrożenia np. na **GitHub Pages** (*Settings → Pages → Deploy from a branch → `main` / `/docs`*).
- W tym trybie wczytujesz wyeksportowany ze Strive plik `.db` lub `.json` ręcznie z dysku albo pamięci telefonu.
- Do odczytu binarnego pliku `.db` w trybie statycznym wymagane jest połączenie z internetem przy pierwszym wczytaniu biblioteki `sql.js` z CDN (`jsdelivr`).

### Opcja B: Lokalny serwer testowy na Windows (Python + integracja z OneDrive)
1. Upewnij się, że masz zainstalowanego **Pythona 3** (nie są wymagane żadne zewnętrzne pakiety — wykorzystywana jest wyłącznie biblioteka standardowa).
2. Uruchom dwuklikiem `Uruchom_Strive_Analyzer.bat` lub wykonaj w terminalu:
   ```powershell
   python app.py
   ```
3. Serwer wystartuje na `http://127.0.0.1:8765/` (lub kolejnym wolnym porcie do `8780`) i otworzy przeglądarkę.
4. Funkcje dodatkowe dostępne tylko w trybie lokalnym (`app.py`):
   - **Automatyczne wykrywanie backupów**: w górnym pasku pojawia się lista znalezionych plików `.db` i `strive_export.json` ze ścieżek:
     - `~/OneDrive/Backup/Strive/*.db`
     - `./Dane z aplikacji do sledzenia treningow/*.db`
     - katalog główny projektu (`*.db` i `strive_export.json`)
   - Najnowszy backup wczytuje się automatycznie przy starcie serwera.
   - **Lokalny parser `.db` offline** (`POST /api/parse-db`) oraz przycisk **„Zamknij serwer”** w nagłówku aplikacji (`POST /api/shutdown`).

---

## Struktura projektu

```text
.
├── app.py                          # Lokalny serwer HTTP/API (port 8765) i auto-launcher
├── strive_core.py                  # Moduł ładowania .db/.json, wykrywania backupów i eksportu Python
├── Uruchom_Strive_Analyzer.bat     # Skrypt szybkiego startu dla Windows
├── .gitignore                      # Chroni prywatne pliki .db i eksporty przed publikacją
└── docs/                           # Aplikacja statyczna (GitHub Pages root)
    ├── index.html                  # Struktura 5 zakładek, filtrów i nawigacji desktop/mobile
    ├── styles.css                  # Stylowanie (motyw ciemny/jasny + układ responsywny)
    ├── data/
    │   ├── engine_taxonomy.json    # 10 wzorców, 15 partii (MV-MRV), 22 kategorie, stałe higieny
    │   ├── systems_kb.json         # Baza wiedzy 8 systemów treningowych i sygnatur detekcji
    │   └── rules_matrix.json       # Matryca 58 deterministycznych reguł i wyciszeń
    └── js/
        ├── parser.js               # Dekoder SQLite (sql.js WASM + fallback API) i kompakcja danych
        ├── storage.js              # IndexedDB cache, komunikacja z app.py i ładowanie JSON
        ├── analytics.js            # Silnik analizy, klasyfikacji, OLS, porównań i strive_llm.md
        └── app.js                  # Warstwa UI, obsługa filtrów, wykresy SVG i eksport
```
