// Additional 33 core gym movements (expanding the atlas from 67 to 100 cards).
// All 3 phases of every movement share an identical SVG node structure so the
// full-ROM kinematic animator interpolates every joint smoothly.
(() => {
  "use strict";

  const guide = (
    id,
    name,
    variant,
    aliases,
    labels,
    cues,
    back,
    check,
    video,
  ) => ({
    id,
    name,
    variant,
    aliases,
    labels,
    cues,
    back,
    check,
    ...(video ? { video } : {}),
    source: ["StrengthLog", "https://www.strengthlog.com/" + id + "/"],
  });

  const guides = [
    // --- KLATKA PIERSIOWA (+5) ---
    guide(
      "incline-bench-press",
      "Wyciskanie sztangi na skosie dodatnim",
      "Ławka skośna 30–45° • sztanga",
      [
        "incline bench press",
        "barbell incline bench press",
        "incline barbell press",
        "wyciskanie sztangi na skosie",
        "wyciskanie na skosie dodatnim",
      ],
      ["Nad barkami", "Opuszczanie", "Góra klatki"],
      [
        "Ustaw oparcie pod kątem około 30–45°. Oprzyj stopy, pośladki i łopatki. Zdejmij sztangę i ustabilizuj ją pionowo nad barkami.",
        "Opuszczaj gryf płynnie w stronę górnej części klatki piersiowej. Prowadź łokcie nieco przed linią barków, z nadgarstkami nad łokciami.",
        "Lekko dotknij górnej części klatki w komfortowym zakresie, utrzymując stałe oparcie pleców i stóp.",
      ],
      "Wyciskaj sztangę w górę do wyprostu łokci nad barkami. Przed odłożeniem sprawdź, czy gryf opiera się równo na hakach.",
      "Nie odbijaj gryfu od klatki ani nie odrywaj pośladków od siedziska. Zbyt strome oparcie mocniej przenosi pracę na przód barków.",
      ["Renaissance Periodization", "lJ2o89kcnxY"],
    ),
    guide(
      "decline-bench-press",
      "Wyciskanie sztangi na skosie ujemnym",
      "Ławka skośna w dół • blokada nóg",
      [
        "decline bench press",
        "barbell decline bench press",
        "wyciskanie sztangi na skosie ujemnym",
        "wyciskanie głową w dół",
      ],
      ["Nad klatką", "Kontrolowane zejście", "Dolna część klatki"],
      [
        "Zablokuj nogi pod wałkami i połóż się stabilnie na ławce. Poproś o asekurację lub ustaw zabezpieczenia. Zdejmij gryf nad dolną część klatki.",
        "Uginaj łokcie pod kontrolą, prowadząc przedramiona pionowo i opuszczając gryf w kierunku dolnej krawędzi klatki.",
        "Zatrzymaj ruch przy delikatnym kontakcie z dolną częścią klatki, zachowując napięcie łopatek i tułowia.",
      ],
      "Wyciśnij gryf równomiernie w górę do pełnego, kontrolowanego wyprostu łokci.",
      "Zawsze ćwicz z zabezpieczeniami lub asekuracją. Unikaj schodzenia gryfem zbyt wysoko w stronę szyi.",
    ),
    guide(
      "bar-dip",
      "Pompki na poręczach",
      "Poręcze równoległe • lekkie pochylenie",
      [
        "bar dip",
        "dips",
        "chest dip",
        "parallel bar dip",
        "dipy",
        "pompki na poręczach",
      ],
      ["Podpór", "Zejście", "Głębokość barków"],
      [
        "Chwyć poręcze neutralnie, wejdź do podporu na wyprostowanych ramionach, obniż barki od uszu i lekko pochyl tułów w przód.",
        "Zginaj łokcie w tył i nieznacznie na zewnątrz, płynnie opuszczając tułów bez kołysania nogami.",
        "Zejdź do momentu, gdy barki znajdą się mniej więcej na wysokości łokci lub nieco niżej — tylko w bezbolesnym, kontrolowanym zakresie.",
      ],
      "Odepchnij się mocno od poręczy do pełnego wyprostu łokci, utrzymując opuszczone barki.",
      "Nie zapadaj się bezwładnie w barkach na dole. Jeśli brakuje siły na pełny zakres, skorzystaj z gumy lub maszyny ze wspomaganiem.",
      ["Jeff Nippard", "yN6Q1UI_xkE"],
    ),
    guide(
      "standing-cable-chest-fly",
      "Rozpiętki na bramie wyciągu stojąc",
      "Brama wyciągowa • wykrok stabilizujący",
      [
        "standing cable chest fly",
        "cable chest fly",
        "cable fly",
        "cable crossover",
        "rozpiętki na bramie",
        "krzyżowanie linek wyciągu",
      ],
      ["Otwarcie klatki", "Łuk do przodu", "Zbliżenie dłoni"],
      [
        "Ustaw bloczki mniej więcej na wysokości barków lub klatki. Chwyć uchwyty, zrób krok do przodu do stabilnego wykroku i lekko ugnij łokcie.",
        "Prowadź dłonie szerokim łukiem przed siebie, utrzymując stały, niewielki kąt w łokciach i nieruchomy tułów.",
        "Zbliż dłonie na wysokości mostka, mocno napinając klatkę piersiową przez ułamek sekundy.",
      ],
      "Powoli otwórz ramiona po tym samym łuku, aż poczujesz komfortowe rozciągnięcie klatki bez wypychania barków do przodu.",
      "Nie zamieniaj rozpiętek w wyciskanie przez mocne zginanie łokci ani nie rzucaj tułowiem do przodu.",
      ["Renaissance Periodization", "4mfLHnFL0Uw"],
    ),
    guide(
      "incline-push-up",
      "Pompka na podwyższeniu",
      "Dłonie na ławce • ciało w jednej linii",
      [
        "incline push up",
        "elevated push up",
        "hands elevated push up",
        "pompki na ławce",
        "pompka na podwyższeniu",
      ],
      ["Podpór skośny", "Opuszczanie", "Klatka przy ławce"],
      [
        "Oprzyj dłonie stabilnie na krawędzi ławki nieco szerzej niż barki. Cofnij stopy, napnij brzuch i pośladki, tworząc prostą linię ciała.",
        "Uginaj łokcie skośnie w tył (około 45° od tułowia), opuszczając klatkę piersiową w stronę krawędzi ławki.",
        "Zbliż dolną część klatki do ławki w pełnym, komfortowym zakresie bez opadania bioder.",
      ],
      "Odepchnij się równomiernie do wyprostu łokci, pozwalając łopatkom lekko rozejść się w górze.",
      "Upewnij się, że ławka lub skrzynia nie przesunie się pod ciężarem. Im niższe podwyższenie, tym większe obciążenie.",
    ),

    // --- PLECY (+6) ---
    guide(
      "chin-up",
      "Podciąganie podchwytem",
      "Drążek • podchwyt na szerokość barków",
      [
        "chin up",
        "chin ups",
        "chinup",
        "supinated pull up",
        "underhand pull up",
        "podciąganie podchwytem",
      ],
      ["Pełny zwis", "Podciąganie", "Broda nad drążkiem"],
      [
        "Złap drążek podchwytem na szerokość barków. Rozpocznij z kontrolowanego zwisu przy wyprostowanych łokciach i aktywnym tułowiu.",
        "Ciągnij łokcie w dół i lekko do przodu, prowadząc klatkę w stronę drążka bez wymachu nogami.",
        "Unieś brodę ponad drążek, utrzymując szyję w neutralnym położeniu i krótką kontrolę u góry.",
      ],
      "Opuszczaj się powoli aż do pełnego, kontrolowanego wyprostu ramion przed kolejnym powtórzeniem.",
      "Unikaj skracania dolnej fazy i podrywania kolan. W razie potrzeby użyj wspomagania, aby ćwiczyć pełny zakres ruchu.",
      ["Renaissance Periodization", "9JC1EwqezGY"],
    ),
    guide(
      "pendlay-row",
      "Wiosłowanie Pendlay ze sztangą",
      "Sztanga z podłogi • tułów poziomo",
      [
        "pendlay row",
        "barbell pendlay row",
        "strict barbell row",
        "wiosłowanie pendlay",
      ],
      ["Start z podłogi", "Dynamiczne przyciągnięcie", "Kontakt z tułowiem"],
      [
        "Ustaw środek stóp pod sztangą. Pochyl tułów niemal równolegle do podłogi z prostymi plecami i chwyć gryf nachwytem nieco szerzej niż barki.",
        "Bez podnoszenia tułowia przyciągnij gryf zdecydowanie pionowo w stronę dolnej części klatki lub górnej części brzucha.",
        "Dotknij gryfem tułowia, zbliżając łopatki, przy niezmiennym kącie pleców.",
      ],
      "Opuść sztangę pod kontrolą z powrotem na podłogę. Zatrzymaj ciężar na ziemi i ustabilizuj plecy przed kolejnym powtórzeniem.",
      "Nie zamieniaj ruchu w martwy ciąg — biodra i barki powinny pozostać na tej samej wysokości w każdej fazie.",
    ),
    guide(
      "t-bar-row",
      "Wiosłowanie półsztangą (T-bar)",
      "Półsztanga • wąski uchwyt neutralny",
      [
        "t bar row",
        "t-bar row",
        "landmine row",
        "wiosłowanie półsztangą",
        "wiosłowanie t-bar",
      ],
      ["Rozciągnięcie", "Przyciąganie", "Przy brzuchu"],
      [
        "Stań okrakiem nad gryfem z założonym uchwytem V. Ugnij kolana, cofnij biodra do około 45° i pozwól łopatkom swobodnie się wysunąć.",
        "Prowadź łokcie w tył blisko tułowia, ciągnąc uchwyt w stronę dolnej części klatki i górnej części brzucha.",
        "Ściągnij łopatki na końcu ruchu, zatrzymując ciężar blisko tułowia bez prostowania pleców.",
      ],
      "Powoli wyprostuj ramiona, wracając do pełnego rozciągnięcia mięśni grzbietu bez utraty napięcia tułowia.",
      "Używaj mniejszych talerzy, jeśli duże krążki uderzają o klatkę i skracają zakres ruchu.",
      ["Renaissance Periodization", "yPis7nlbqdY"],
    ),
    guide(
      "straight-arm-lat-pulldown",
      "Ściąganie drążka na prostych ramionach",
      "Wyciąg górny • ruch po łuku",
      [
        "straight arm lat pulldown",
        "straight arm pulldown",
        "lat prayer",
        "narciarz na wyciągu",
        "ściąganie na prostych rękach",
      ],
      ["Rozciągnięcie u góry", "Łuk w dół", "Przy udach"],
      [
        "Chwyć drążek wyciągu górnego na szerokość barków, cofnij się o krok i lekko pochyl tułów w biodrach. Pozwól ramionom unieść się wysoko w przód.",
        "Utrzymując minimalne, stałe ugięcie w łokciach, prowadź drążek szerokim łukiem w dół siłą mięśni najszerszych grzbietu.",
        "Doprowadź drążek do przedniej części ud, odciągając barki od uszu i napinając plecy.",
      ],
      "Pozwól drążkowi wrócić płynnie po tym samym łuku ponad linię głowy do pełnego rozciągnięcia najszerszego grzbietu.",
      "Nie zginaj łokci jak przy prostowaniu tricepsa i nie kołysz tułowiem, by dociągnąć ciężar.",
      ["Renaissance Periodization", "G9uNaXGTJ4w"],
    ),
    guide(
      "lat-pulldown-with-supinated-grip",
      "Ściąganie drążka wyciągu podchwytem",
      "Wyciąg górny • podchwyt na szerokość barków",
      [
        "lat pulldown with supinated grip",
        "underhand lat pulldown",
        "reverse grip lat pulldown",
        "ściąganie drążka podchwytem",
      ],
      ["Pełny wyprost", "Ściąganie łokci", "Przy klatce"],
      [
        "Zablokuj uda pod wałkiem. Chwyć drążek podchwytem mniej więcej na szerokość barków i wyciągnij ramiona w górę do pełnego rozciągnięcia.",
        "Prowadź łokcie pionowo w dół blisko żeber, lekko odchylając górną część tułowia.",
        "Ściągnij drążek do górnej części klatki piersiowej i zatrzymaj na moment z opuszczonymi barkami.",
      ],
      "Kontroluj powrót drążka w górę aż do pełnego wyprostu łokci i uniesienia łopatek.",
      "Nie odchylaj tułowia daleko w tył, aby szarpnąć ciężarem. Wybierz ciężar pozwalający utrzymać stabilną pozycję siedzącą.",
      ["Renaissance Periodization", "VprlTxpB1rk"],
    ),
    guide(
      "seal-row",
      "Wiosłowanie leżąc na ławce (Seal Row)",
      "Leżenie przodem na wysokiej ławce • sztanga",
      [
        "seal row",
        "barbell seal row",
        "prone bench row",
        "wiosłowanie leżąc na ławce",
        "wiosłowanie focze",
      ],
      ["Zwis pod ławką", "Przyciąganie", "Kontakt z ławką"],
      [
        "Połóż się przodem na podwyższonej ławce tak, aby ramiona ze sztangą mogły swobodnie wyprostować się pod spodem.",
        "Przyciągaj sztangę pionowo w górę, prowadząc łokcie w tył i utrzymując klatkę oraz biodra przyciśnięte do ławki.",
        "Doprowadź gryf do dolnej strony ławki i zbliż łopatki w szczytowym punkcie ruchu.",
      ],
      "Powoli opuść sztangę do pełnego wyprostu ramion i lekkiego rozsunięcia łopatek.",
      "Nie unosź klatki piersiowej z ławki, by ułatwić start. To ćwiczenie całkowicie eliminuje wspomaganie z dolnego odcinka pleców.",
      ["Renaissance Periodization", "4H2ItXwUTp8"],
    ),

    // --- BARKI (+4) ---
    guide(
      "arnold-press",
      "Wyciskanie Arnolda z hantlami",
      "Siedząc • rotacja dłoni w trakcie wyciskania",
      [
        "arnold press",
        "dumbbell arnold press",
        "wyciskanie arnolda",
        "arnoldki",
      ],
      ["Przed twarzą", "Rotacja i otwarcie", "Nad głową"],
      [
        "Usiądź stabilnie z oparciem pleców. Trzymaj hantle przed barkami wnętrzami dłoni skierowanymi do siebie i łokciami z przodu.",
        "Rozsuwaj łokcie na boki, płynnie obracając dłonie na zewnątrz i jednocześnie rozpoczynając wyciskanie w górę.",
        "Wyprostuj ramiona nad głową z dłońmi skierowanymi w przód, bez przeprostowywania dolnego odcinka pleców.",
      ],
      "Opuszczaj hantle po odwrotnej ścieżce, płynnie obracając dłonie z powrotem w swoją stronę przed klatką.",
      "Unikaj szarpania ciężaru i unoszenia barków do uszu. Ruch rotacji powinien być płynny, bez gwałtownego skrętu w stawie.",
    ),
    guide(
      "seated-dumbbell-shoulder-press",
      "Wyciskanie hantli nad głowę siedząc",
      "Ławka pionowa • hantle",
      [
        "seated dumbbell shoulder press",
        "seated dumbbell press",
        "wyciskanie hantli siedząc",
        "wyciskanie hantli nad głowę siedząc",
      ],
      ["Przy barkach", "Wyciskanie", "Wyprost nad głową"],
      [
        "Usiądź na ławce z wysokim oparciem (około 80–85°), oprzyj stopy i plecy. Ustaw hantle po bokach barków z łokciami lekko z przodu tułowia.",
        "Wypychaj oba hantle płynnie w górę po lekkim łuku do środka, utrzymując przedramiona blisko pionu.",
        "Wyprostuj łokcie nad barkami, zatrzymując hantle bez głośnego zderzania ich nad głową.",
      ],
      "Opuszczaj hantle powoli aż do wysokości uszu lub barków, korzystając z pełnego komfortowego zakresu ruchu.",
      "Nie odrywaj pleców od oparcia w wygięciu lędźwi. Jeśli ciężar wymusza odchylanie tułowia, zmniejsz obciążenie.",
      ["Renaissance Periodization", "HzIiNhHhhtA"],
    ),
    guide(
      "machine-shoulder-press",
      "Wyciskanie na maszynie na barki",
      "Siedząc • prowadzony tor ruchu",
      [
        "machine shoulder press",
        "shoulder press machine",
        "seated machine shoulder press",
        "wyciskanie na maszynie na barki",
      ],
      ["Ustawienie siedziska", "Wyciskanie", "Górny zakres"],
      [
        "Ustaw siedzisko tak, by uchwyty na starcie znajdowały się na wysokości barków lub uszu. Oprzyj stopy i całą linię pleców.",
        "Wyciskaj uchwyty płynnie w górę wzdłuż toru maszyny, utrzymując nadgarstki w linii przedramion.",
        "Doprowadź ramiona do kontrolowanego wyprostu nad głową, bez uderzania o ograniczniki maszyny.",
      ],
      "Opuszczaj uchwyty powoli aż do pełnego komfortowego rozciągnięcia barków, zatrzymując stos przed uderzeniem o podstawę.",
      "Sprawdź ustawienie siedziska na konkretnej maszynie — zbyt wysokie siedzenie skraca zakres ruchu w dole.",
      ["Renaissance Periodization", "WvLMauqrnK8"],
    ),
    guide(
      "reverse-cable-fly",
      "Odwrotne rozpiętki na wyciągu",
      "Brama • krzyżowanie linek na wysokości barków",
      [
        "reverse cable fly",
        "cable reverse fly",
        "cable rear delt fly",
        "odwrotne rozpiętki na wyciągu",
        "tył barku na bramie",
      ],
      ["Skrzyżowanie z przodu", "Odwiedzenie ramion", "Rozłożenie w bok"],
      [
        "Ustaw bloczki na wysokości barków i chwyć linki na krzyż (lewa dłoń prawy bloczek, prawa lewy). Stań stabilnie z lekko ugiętymi łokciami.",
        "Rozprowadzaj ramiona na boki i lekko w tył szerokim łukiem, prowadząc ruch tylnym aktonem barków.",
        "Zatrzymaj dłonie w linii tułowia lub nieco za nią, unikając unoszenia barków w stronę uszu.",
      ],
      "Powoli pozwól dłoniom wrócić przed klatkę do skrzyżowania, utrzymując stałe napięcie linek.",
      "Nie prostuj łokci na końcu ruchu (to przenosi pracę na triceps) i nie odchylaj tułowia w tył.",
    ),

    // --- RAMIONA (+6) ---
    guide(
      "barbell-preacher-curl",
      "Uginanie ramion na modlitewniku ze sztangą",
      "Modlitewnik • sztanga prosta lub łamana",
      [
        "barbell preacher curl",
        "preacher curl",
        "ez bar preacher curl",
        "modlitewnik ze sztangą",
        "uginanie na modlitewniku",
      ],
      ["Pełny wyprost na oparciu", "Uginanie", "Szczyt spięcia"],
      [
        "Dopasuj wysokość siedziska tak, by tył ramion i pachy stabilnie przylegały do skośnej poduszki. Chwyć sztangę podchwytem.",
        "Uginaj łokcie płynnie w górę, utrzymując ramiona dociśnięte do poduszki i nadgarstki w neutralnej pozycji.",
        "Zatrzymaj sztangę na wysokości barków, zanim przedramiona ustawią się zupełnie pionowo i napięcie zniknie.",
      ],
      "Opuszczaj gryf wolno i pod pełną kontrolą niemal do pełnego wyprostu łokci, bez szarpania w dolnym punkcie.",
      "Nie odrywaj łokci ani pośladków podczas podnoszenia ciężaru. Zejdź ostrożnie w dolnym zakresie przy dużym obciążeniu.",
      ["Renaissance Periodization", "sxA__DoLsgo"],
    ),
    guide(
      "incline-dumbbell-curl",
      "Uginanie ramion z hantlami na ławce skośnej",
      "Ławka skośna 45° • ramiona za linią tułowia",
      [
        "incline dumbbell curl",
        "incline bicep curl",
        "uginanie hantli na skosie",
        "biceps na ławce skośnej",
      ],
      ["Rozciągnięcie w dole", "Uginanie łokci", "Górne spięcie"],
      [
        "Usiądź na ławce z oparciem pod kątem około 45°. Oprzyj plecy i głowę, pozwalając ramionom swobodnie zwisać za linią tułowia.",
        "Uginaj łokcie, unosząc hantle podchwytem, starając się utrzymać łokcie cofnięte przy bokach ciała.",
        "Doprowadź hantle do pełnego zgięcia łokcia, utrzymując kontakt pleców z oparciem.",
      ],
      "Opuść hantle powoli do pełnego wyprostu łokci w dole, wykorzystując głębokie rozciągnięcie głowy długiej bicepsa.",
      "Jeśli łokcie mocno uciekają do przodu już na początku ruchu, zmniejsz ciężar hantli.",
      ["Renaissance Periodization", "aTYlqC_JacQ"],
    ),
    guide(
      "cable-curl-with-bar",
      "Uginanie ramion z drążkiem wyciągu dolnego",
      "Wyciąg dolny • podchwyt",
      [
        "cable curl with bar",
        "cable bicep curl",
        "cable curl",
        "uginanie na wyciągu dolnym",
        "biceps z drążkiem wyciągu",
      ],
      ["Wyprost przy udach", "Uginanie", "Przy barkach"],
      [
        "Przypnij krótki drążek do dolnego wyciągu. Stań przodem, chwyć go podchwytem na szerokość barków i ustaw łokcie przy bokach tułowia.",
        "Uginaj łokcie płynnie w górę, prowadząc drążek w stronę barków bez odchylania tułowia w tył.",
        "Napnij bicepsy u góry przez krótką chwilę, utrzymując stałe napięcie linki wyciągu.",
      ],
      "Powoli opuść drążek aż do pełnego wyprostu łokci przed udami, nie pozwalając stosowi opaść bez kontroli.",
      "Nie kołysz biodrami ani nie cofaj barków, by ruszyć ciężar z martwego punktu.",
      ["Renaissance Periodization", "opFVuRi_3b8"],
    ),
    guide(
      "concentration-curl",
      "Uginanie ramienia w oparciu o udo",
      "Siedząc • łokieć oparty o wewnętrzną stronę uda",
      [
        "concentration curl",
        "dumbbell concentration curl",
        "uginanie koncentryczne",
        "uginanie z łokciem o udo",
      ],
      ["Oparcie o udo", "Uginanie jednorącz", "Szczytowe spięcie"],
      [
        "Usiądź na ławce z szeroko rozstawionymi stopami. Oprzyj tył ramienia stabilnie o wewnętrzną stronę uda nad kolanem, ręka wyprostowana w dół.",
        "Uginaj wyłącznie staw łokciowy, podnosząc hantel w stronę barku bez poruszania barkiem ani tułowiem.",
        "Zatrzymaj hantel u góry na moment, utrzymując nadgarstek prosto lub lekko w supinacji.",
      ],
      "Opuść hantel powoli aż do pełnego, kontrolowanego wyprostu łokcia, nie opierając ciężaru na podłodze.",
      "Udo służy do unieruchomienia ramienia — nie odpychaj się tułowiem do tyłu podczas trudniejszych powtórzeń.",
    ),
    guide(
      "close-grip-bench-press",
      "Wyciskanie sztangi wąskim chwytem",
      "Ławka pozioma • chwyt na szerokość barków",
      [
        "close grip bench press",
        "narrow grip bench press",
        "wyciskanie wąskim chwytem",
        "wyciskanie sztangi wąsko",
      ],
      ["Nad barkami", "Łokcie przy tułowiu", "Dolna część mostka"],
      [
        "Połóż się na płaskiej ławce, ustaw stopy i łopatki. Chwyć gryf mniej więcej na szerokość barków, tak by nadgarstki pozostały wygodne i proste.",
        "Opuszczaj gryf pod kontrolą, prowadząc łokcie blisko żeber w kierunku dolnej części mostka.",
        "Lekko dotknij dolnej części klatki w komfortowym zakresie, utrzymując przedramiona pionowo.",
      ],
      "Wyciśnij sztangę mocno w górę do pełnego wyprostu łokci, akcentując pracę tricepsów.",
      "Zbyt wąski chwyt (dłonie tuż obok siebie) obciąża nadgarstki bez dodatkowych korzyści — szerokość barków zwykle wystarcza.",
      ["Renaissance Periodization", "FiQUzPtS90E"],
    ),
    guide(
      "overhead-cable-triceps-extension",
      "Prostowanie ramion nad głową na wyciągu",
      "Stojąc tyłem do wyciągu • głowa długa tricepsa",
      [
        "overhead cable triceps extension",
        "cable overhead triceps extension",
        "francuskie na wyciągu nad głową",
        "prostowanie ramion nad głową na wyciągu",
      ],
      ["Głębokie zgięcie za głową", "Prostowanie łokci", "Pełny wyprost"],
      [
        "Ustaw linkę na wysokości bioder lub niżej. Chwyć uchwyt, obróć się tyłem do wyciągu w lekkim wykroku i unieś łokcie obok głowy.",
        "Utrzymując ramiona stabilnie i blisko głowy, prostuj łokcie płynnie w górę i w przód.",
        "Zakończ ruch pełnym wyprostem łokci, czując mocną pracę tricepsów bez wyginania dolnego odcinka pleców.",
      ],
      "Zegnij łokcie powoli tak daleko za głowę, jak pozwala komfort barków i łokci, aby w pełni rozciągnąć głowę długą tricepsa.",
      "Napnij brzuch, aby ciężar linki nie ciągnął odcinka lędźwiowego w przeprost. Trzymaj łokcie w stałej pozycji.",
      ["Renaissance Periodization", "1u18yJELsh0"],
    ),

    // --- NOGI I POŚLADKI (+7) ---
    guide(
      "sumo-deadlift",
      "Martwy ciąg sumo",
      "Szeroki rozstaw stóp • dłonie wewnątrz kolan",
      [
        "sumo deadlift",
        "barbell sumo deadlift",
        "martwy ciąg sumo",
      ],
      ["Szeroki start", "Odepchnięcie podłoża", "Pełny wyprost"],
      [
        "Ustaw stopy szeroko z palcami skierowanymi na zewnątrz, golenie blisko gryfu. Złap sztangę między kolanami, ustaw klatkę wyżej i napnij tułów.",
        "Rozpychaj podłoże stopami i prowadź kolana na zewnątrz, utrzymując gryf blisko piszczeli i ud.",
        "Wyprostuj równocześnie kolana i biodra, stojąc prosto z długimi ramionami bez odchylania pleców w tył.",
      ],
      "Cofnij biodra i opuść sztangę pionowo wzdłuż nóg z powrotem na podłogę, zatrzymując ciężar przed kolejnym powtórzeniem.",
      "Nie pozwól, aby kolana zapadały się do środka przy starcie. Dopasuj szerokość rozstawu stóp do budowy swoich bioder.",
      ["Renaissance Periodization", "pfSMst14EFk"],
    ),
    guide(
      "hack-squat-machine",
      "Przysiad na maszynie Hack Squat",
      "Suwnica skośna • plecy dociśnięte do oparcia",
      [
        "hack squat",
        "hack squat machine",
        "machine hack squat",
        "przysiad na maszynie hack",
        "hack squat maszyna",
      ],
      ["Stopy na platformie", "Kontrolowane zejście", "Głęboki dół"],
      [
        "Oprzyj plecy i głowę płasko o oparcie, a barki pod poduszkami. Ustaw stopy stabilnie na platformie, zwolnij blokady i napnij tułów.",
        "Zginaj kolana i biodra płynnie w dół, pozwalając kolanom swobodnie przejść w kierunku palców przy całych stopach na platformie.",
        "Zejdź tak głęboko, jak pozwala kontakt dolnej części pleców z oparciem i pięt z platformą.",
      ],
      "Wypchnij platformę równomiernie całymi stopami aż do niemal pełnego wyprostu nóg, bez gwałtownego blokowania kolan.",
      "Nie odrywaj pięt ani miednicy od oparcia w dolnym punkcie. Po serii upewnij się, że obie blokady są zatrzaśnięte.",
      ["Renaissance Periodization", "rYgNArpwE7E"],
    ),
    guide(
      "dumbbell-lunge",
      "Wykroki z hantlami",
      "Dwa hantle • krok w przód i powrót",
      [
        "dumbbell lunge",
        "dumbbell lunges",
        "forward dumbbell lunge",
        "wykroki z hantlami",
        "wykrok z hantlami",
      ],
      ["Pozycja stojąca", "Krok i zejście", "Dolny wykrok"],
      [
        "Stań prosto ze stopami na szerokość bioder, trzymając hantle swobodnie po bokach ciała. Napnij tułów.",
        "Zrób stabilny krok do przodu (na szerokość bioder, nie po jednej linii) i ugnij oba kolana płynnie w dół.",
        "Zbliż tylne kolano tuż nad podłoże, utrzymując przednią stopę całą na ziemi i tułów lekko pochylony lub pionowy.",
      ],
      "Odepchnij się mocno z przedniej stopy, wracając płynnie do pozycji wyjściowej. Powtórz na drugą stronę lub wykonuj serię na jedną nogę.",
      "Unikaj stawiania stóp w jednej wąskiej linii — utrudnia to równowagę. Nie uderzaj tylnym kolanem o podłogę.",
    ),
    guide(
      "good-morning",
      "Dzień dobry ze sztangą",
      "Sztanga na plecach • zawias biodrowy",
      [
        "good morning",
        "barbell good morning",
        "dzień dobry ze sztangą",
        "skłony ze sztangą",
      ],
      ["Start w staniu", "Cofanie bioder", "Poziomy skłon"],
      [
        "Zdejmij sztangę ze stojaków jak do przysiadu, ustaw stopy na szerokość bioder, lekko ugnij kolana i mocno napnij tułów.",
        "Cofaj biodra daleko w tył, pozwalając tułowiowi pochylić się w przód z utrzymaniem naturalnej linii pleców.",
        "Zatrzymaj skłon w momencie silnego rozciągnięcia tyłu ud (zwykle zanim tułów zejdzie poniżej poziomu) przy pełnej kontroli grzbietu.",
      ],
      "Wypchnij biodra do przodu, prostując tułów z powrotem do pionu.",
      "Zacznij od bardzo małego ciężaru i używaj zabezpieczeń w stojaku. Nie zamieniaj zawiasu biodrowego w przysiad.",
      ["Renaissance Periodization", "dEJ0FTm-CEk"],
    ),
    guide(
      "hip-abduction-machine",
      "Odwodzenie nóg na maszynie",
      "Siedząc • opór po zewnętrznej stronie ud",
      [
        "hip abduction machine",
        "seated hip abduction",
        "odwodzenie nóg na maszynie",
        "odwodzenie ud",
      ],
      ["Pozycja zwarta", "Odwodzenie ud", "Pełne otwarcie"],
      [
        "Usiądź stabilnie z plecami na oparciu lub w lekkim kontrolowanym pochyleniu i oprzyj zewnętrzną stronę kolan o poduszki.",
        "Rozsuwaj uda na zewnątrz płynnym ruchem, pracując pośladkami bez szarpania tułowiem.",
        "Zatrzymaj nogi w pełnym, komfortowym otwarciu na krótką sekundę.",
      ],
      "Powoli pozwól poduszkom wrócić do pozycji startowej pod pełną kontrolą, zanim stos uderzy o podstawę.",
      "Ustaw szerokość początkową tak, by wejście i zejście z maszyny było wygodne. Unikaj odbijania ciężaru na końcu zakresu.",
    ),
    guide(
      "hip-adduction-machine",
      "Przywodzenie nóg na maszynie",
      "Siedząc • opór po wewnętrznej stronie ud",
      [
        "hip adduction machine",
        "seated hip adduction",
        "przywodzenie nóg na maszynie",
        "przywodzenie ud",
      ],
      ["Komfortowe otwarcie", "Zbliżanie kolan", "Złączenie poduszek"],
      [
        "Ustaw kąt startowy poduszek tak, by czuć łagodne rozciągnięcie wewnętrznej strony ud bez dyskomfortu w pachwinach.",
        "Ściągaj uda do siebie równomiernie, utrzymując biodra i plecy nieruchomo na siedzisku.",
        "Zbliż poduszki do siebie w pełnym zakresie i zatrzymaj ruch na krótką pauzę.",
      ],
      "Powoli rozprowadź nogi z powrotem do pozycji startowej, hamując ciężar przez całą fazę powrotu.",
      "Nie zaczynaj od maksymalnego rozstawu maszyny przy zimnych mięśniach. Zwiększaj zakres i ciężar stopniowo.",
    ),
    guide(
      "cable-pull-through",
      "Wyprost bioder na wyciągu (Pull-Through)",
      "Wyciąg dolny • lina między nogami",
      [
        "cable pull through",
        "pull through",
        "wyprost bioder na wyciągu",
        "przeciąganie liny między nogami",
      ],
      ["Start w pionie", "Głęboki zawias", "Wyprost i spięcie"],
      [
        "Przypnij linę do dolnego bloczka, stań tyłem do wyciągu z linką między stopami i odejdź o krok, aż poczujesz napięcie. Ręce wyprostowane.",
        "Cofaj biodra daleko w tył przy lekko ugiętych kolanach, pozwalając dłoniom zejść między uda w głębokim zawiasie biodrowym.",
        "Wypchnij biodra zdecydowanie w przód, stając prosto z mocno napiętymi pośladkami i luźnymi, długimi ramionami.",
      ],
      "Zacznij kolejne powtórzenie od ponownego cofnięcia bioder w tył, nie ciągnąc liny ramionami.",
      "Jeśli wyciąg ciągnie Cię do tyłu, stań w stabilnym rozkroku lub lekko zmniejsz ciężar. Nie przeprostowuj lędźwi w górze.",
      ["Renaissance Periodization", "pv8e6OSyETE"],
    ),

    // --- BRZUCH I GRZBIET (+5) ---
    guide(
      "hanging-leg-raise",
      "Unoszenie nóg w zwisie na drążku",
      "Zwis na drążku • podwinięcie miednicy",
      [
        "hanging leg raise",
        "hanging straight leg raise",
        "unoszenie nóg w zwisie",
        "wznosy nóg na drążku",
      ],
      ["Spokojny zwis", "Uniesienie nóg", "Podwinięcie miednicy"],
      [
        "Złap drążek nachwytem na szerokość barków i ustabilizuj ciało w spokojnym zwisie bez huśtania.",
        "Unoś wyprostowane (lub lekko ugięte) nogi w przód i w górę, jednocześnie zbliżając żebra i miednicę.",
        "Gdy uda miną poziom, podwiń miednicę w górę — to właśnie zgięcie kręgosłupa lędźwiowego w pełni angażuje mięsień prosty brzucha.",
      ],
      "Opuszczaj nogi wolno aż do pionu, wyhamowując ruch u dołu tak, by tułów nie zaczął się kołysać.",
      "Samo machanie nogami do kąta 90° bez podwinięcia miednicy obciąża głównie zginacze bioder. Ułatwienie: ugięte kolana.",
      ["Renaissance Periodization", "7FwGZ8qY5OU"],
    ),
    guide(
      "kneeling-ab-wheel-roll-out",
      "Kółko do brzucha z klęku (Ab Wheel)",
      "Klęk na macie • kontrola miednicy",
      [
        "kneeling ab wheel roll out",
        "ab wheel rollout",
        "ab wheel",
        "kółko do brzucha",
        "ab roller",
      ],
      ["Klęk z napięciem", "Wyjazd w przód", "Pełny zasięg kontroli"],
      [
        "Uklęknij na miękkiej podkładce, złap kółko na prostych ramionach, napnij pośladki i delikatnie podwiń miednicę.",
        "Prowadź biodra i kółko jednocześnie do przodu, utrzymując zaokrąglony lub neutralny odcinek lędźwiowy oraz wyprostowane łokcie.",
        "Zatrzymaj wyjazd tam, gdzie nadal w pełni kontrolujesz napięcie brzucha i lędźwie nie zapadają się w dół.",
      ],
      "Wciągnij kółko z powrotem do klęku, napinając brzuch i najszerszy grzbietu bez wycofywania samych bioder przed ramionami.",
      "Nie schodź od razu nosem do podłogi kosztem bólu lub przeprostu w lędźwiach — skróć zasięg lub zatrzymuj kółko o ścianę.",
      ["E3 Rehab", "KK8M2nVM0Gs"],
    ),
    guide(
      "pallof-press",
      "Pallof press na wyciągu",
      "Bokiem do wyciągu • antyrotacja tułowia",
      [
        "pallof press",
        "cable pallof press",
        "wyciskanie pallofa",
        "pallof press na wyciągu",
      ],
      ["Przy mostku", "Wypychanie w przód", "Wyprost i opór"],
      [
        "Ustaw bloczek na wysokości klatki, stań bokiem w lekkim rozkroku i przytrzymaj uchwyt oburącz przy środku mostka.",
        "Wypychaj dłonie prosto przed klatkę, aktywnie przeciwstawiając się bocznej sile linki, która próbuje skręcić Twój tułów.",
        "Wyprostuj całkowicie łokcie przed sobą i utrzymaj nieruchome barki, biodra oraz linię dłoni przez 1–2 sekundy.",
      ],
      "Powoli przyciągnij uchwyt z powrotem do mostka, zachowując napięcie brzucha i swobodny oddech. Wykonaj serię na obie strony.",
      "Jeśli linka przekrzywia Twoje barki lub dłonie uciekają w stronę bloczka, stań bliżej lub zmniejsz obciążenie.",
      ["E3 Rehab", "LkYtiDAgUUM"],
    ),
    guide(
      "hollow-hold",
      "Sylwetka gimnastyczna (Hollow Hold)",
      "Leżenie tyłem • napięcie izometryczne na czas",
      [
        "hollow hold",
        "hollow body hold",
        "sylwetka gimnastyczna",
        "łódeczka na brzuch",
      ],
      ["Dociśnięcie lędźwi", "Utrzymanie pozycji", "Kontrolowane wyjście"],
      [
        "Połóż się na plecach, przyciągnij dolne żebra w dół i mocno dociśnij odcinek lędźwiowy do maty.",
        "Unieś łopatki, wyciągnij ramiona za głowę oraz wyprostuj i unieś nogi nisko nad podłożem — utrzymuj ciągły kontakt lędźwi z matą i spokojnie oddychaj.",
        "Zakończ próbę, zanim dolne plecy zaczną się odrywać od maty; najpierw ugnij kolana, potem opuść głowę i stopy.",
      ],
      "Po oparciu stóp i pleców rozluźnij brzuch. Czas mierz wyłącznie wtedy, gdy lędźwie przylegają do podłoża.",
      "Łatwiejszy wariant: ugnij kolana lub trzymaj ręce wzdłuż boków. Odrywanie pleców od maty oznacza zbyt dużą dźwignię.",
    ),
    guide(
      "lying-leg-raise",
      "Unoszenie nóg w leżeniu na plecach",
      "Leżenie tyłem • pełna kontrola lędźwi",
      [
        "lying leg raise",
        "lying leg raises",
        "unoszenie nóg w leżeniu",
        "wznosy nóg na macie",
      ],
      ["Pozycja leżąca", "Unoszenie nóg", "Pion i podwinięcie"],
      [
        "Połóż się na plecach, ramiona ułóż stabilnie wzdłuż tułowia. Napnij brzuch i dociśnij dolny odcinek pleców do maty.",
        "Unoś złączone, wyprostowane lub lekko ugięte nogi płynnym ruchem w górę.",
        "Gdy nogi osiągną pion, lekko podwiń miednicę z maty, kierując pięty ku sufitowi bez szarpnięcia.",
      ],
      "Opuszczaj nogi wolno w dół tylko do tej wysokości, na której dolne plecy nadal nie odrywają się od podłoża.",
      "Jeśli w dolnym punkcie plecy wyginają się w łuk, zatrzymuj nogi wyżej lub wykonuj ruch z lekko ugiętymi kolanami.",
    ),
  ];

  // --- Shared clean SVG drawing primitives (matching Strive atlas palette) ---
  const ink = "#19394a",
    shirt = "#138375",
    sleeve = "#095e54",
    skin = "#ca845f",
    plate = "#d75429",
    plateIn = "#f17b46",
    metal = "#8ea39d",
    floorCol = "#a4bbb2",
    far = "#749a99",
    cableCol = "#5a7275";

  const svg = (view, art) =>
    `<svg aria-hidden="true" focusable="false" viewBox="${view}" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
  const line = (a, b, w, c = ink) =>
    `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const circle = (p, r, c) =>
    `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}"/>`;
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const dot = (p) => circle(p, 4.6, "#fff") + circle(p, 2.9, "#f47630");
  const floor = (y, x1 = 16, x2 = 184) => line([x1, y], [x2, y], 1.6, floorCol);

  function limb(a, b, r, s, color) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      len = Math.hypot(dx, dy) || 1;
    const e = (p, t) => [
      +(p[0] + (t * dy) / len).toFixed(1),
      +(p[1] - (t * dx) / len).toFixed(1),
    ];
    const p1 = e(a, r),
      p2 = e(b, s),
      p3 = e(b, -s),
      p4 = e(a, -r);
    return (
      `<path d="M${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}L${p3[0]} ${p3[1]}L${p4[0]} ${p4[1]}Z" fill="${color}"/>` +
      circle(a, r, color) +
      circle(b, s, color)
    );
  }

  function head(p, angle = 0) {
    return `<g transform="translate(${p[0]} ${p[1]}) rotate(${angle})">
      <path d="M-6 2Q-10 -9 -5 -13Q2 -17 7 -10L8 -5L10 -2L8 -1L7 4Q4 6 0 5Z" fill="${skin}"/>
      <path d="M-5 2Q-12 -6 -7 -12Q-2 -18 7 -14L9 -10L2 -8L0 -3L-3 -4Z" fill="${ink}"/>
    </g>`;
  }

  function sideTorso(hip, sh, headPos, headAngle = 0) {
    return (
      line(sh, headPos, 8.5, skin) +
      head(headPos, headAngle) +
      limb(hip, sh, 9.5, 11.5, shirt) +
      circle(hip, 10, ink)
    );
  }

  function arm(s, e, h, showJoint = true) {
    return (
      limb(s, e, 6.2, 4.4, skin) +
      limb(e, h, 4.4, 3.5, skin) +
      limb(s, mid(s, e), 7.5, 5.8, sleeve) +
      (showJoint ? dot(e) : "")
    );
  }

  function leg(hip, knee, ankle, toe, col = ink) {
    return (
      limb(hip, knee, 9.5, 5.8, col) +
      limb(knee, ankle, 5.8, 3.8, col) +
      line(ankle, toe, 6.5, col)
    );
  }

  function barbell(p, r = 11) {
    return (
      circle(p, r, plate) +
      circle(p, r - 3, plateIn) +
      circle(p, 4.2, ink) +
      circle(p, 1.8, "#fff")
    );
  }

  function db(p, r = 7.5) {
    return circle(p, r, plate) + circle(p, 3.3, ink);
  }

  function grip(p) {
    return circle(p, 5.5, ink) + circle(p, 2.4, "#fff");
  }

  // --- Exercise-specific drawing functions (every function outputs an
  //     identical SVG DOM skeleton for i = 0, 1, 2) ---

  function inclineBench(i) {
    const h = [
        [75, 42],
        [81, 66],
        [87, 88],
      ][i],
      e = [
        [75, 68],
        [86, 89],
        [94, 111],
      ][i];
    const art =
      floor(172) +
      line([48, 86], [48, 168], 6, metal) +
      line([118, 130], [118, 168], 6, metal) +
      line([34, 72], [108, 126], 8, ink) +
      line([108, 126], [132, 126], 8, ink) +
      leg([112, 115], [150, 121], [152, 164], [166, 168]) +
      sideTorso([112, 115], [70, 82], [53, 69], -52) +
      arm([70, 82], e, h) +
      barbell(h, 11);
    return svg("14 14 170 168", art);
  }

  function declineBench(i) {
    const h = [
        [68, 66],
        [74, 92],
        [79, 117],
      ][i],
      e = [
        [68, 94],
        [82, 118],
        [86, 141],
      ][i];
    const art =
      floor(176) +
      line([48, 148], [48, 172], 6, metal) +
      line([124, 126], [124, 172], 6, metal) +
      line([34, 145], [134, 118], 8, ink) +
      circle([149, 140], 6, metal) +
      leg([122, 112], [148, 121], [140, 152], [152, 156]) +
      sideTorso([122, 112], [68, 128], [50, 134], -106) +
      arm([68, 128], e, h) +
      barbell(h, 11);
    return svg("14 40 164 146", art);
  }

  function barDip(i) {
    const dy = [0, 18, 36][i];
    const sh = [106 + i * 5, 58 + dy],
      hip = [90 - i * 3, 102 + dy],
      e = [100 - i * 11, 86 + dy * 0.52],
      h = [104, 112];
    const art =
      floor(194) +
      line([60, 112], [148, 112], 6, metal) +
      line([72, 112], [72, 190], 6, metal) +
      line([136, 112], [136, 190], 6, metal) +
      leg(hip, [96 - i * 3, 140 + dy * 0.65], [74, 164 + dy * 0.55], [68, 171 + dy * 0.55]) +
      sideTorso(hip, sh, [sh[0] + 10, sh[1] - 15], 16 + i * 6) +
      arm(sh, e, h) +
      grip(h);
    return svg("38 22 128 180", art);
  }

  function cableFly(i) {
    // Overhead view looking down at shoulders/arms closing in front of chest
    const e = [
        [136, 98],
        [132, 76],
        [119, 64],
      ][i],
      h = [
        [162, 104],
        [146, 56],
        [106, 42],
      ][i];
    const leftE = [200 - e[0], e[1]],
      leftH = [200 - h[0], h[1]];
    const art =
      line([12, 118], leftH, 2.2, cableCol) +
      line([188, 118], h, 2.2, cableCol) +
      circle([12, 118], 6, metal) +
      circle([188, 118], 6, metal) +
      line([76, 98], [124, 98], 22, shirt) +
      arm([76, 98], leftE, leftH, false) +
      arm([124, 98], e, h, true) +
      grip(leftH) +
      grip(h) +
      circle([100, 96], 11, skin) +
      circle([100, 99], 9.5, ink) +
      circle([100, 86], 2.8, skin);
    return svg("0 22 200 118", art);
  }

  function inclinePushup(i) {
    const sh = [
        [130, 84],
        [136, 101],
        [141, 117],
      ][i],
      hip = [
        [82, 110],
        [86, 121],
        [90, 132],
      ][i],
      e = [
        [136, 104],
        [119, 111],
        [114, 113],
      ][i],
      h = [142, 124];
    const art =
      floor(168) +
      line([128, 128], [176, 128], 8, ink) +
      line([138, 132], [138, 165], 5, metal) +
      line([168, 132], [168, 165], 5, metal) +
      leg(hip, [53, 134 + i * 5], [26, 158], [32, 164]) +
      sideTorso(hip, sh, [sh[0] + 13, sh[1] - 9], 58) +
      arm(sh, e, h) +
      dot(hip);
    return svg("8 54 180 124", art);
  }

  function chinup(i) {
    const y = [94, 69, 44][i];
    const ex = [21, 31, 22][i],
      ey = [-26, -11, 22][i];
    let art =
      line([24, 38], [156, 38], 5, ink) +
      limb([83, y + 42], [84, y + 78], 8, 5.5, ink) +
      limb([84, y + 78], [86, y + 114], 5.8, 3.8, ink) +
      limb([97, y + 42], [96, y + 78], 8, 5.5, ink) +
      limb([96, y + 78], [94, y + 114], 5.8, 3.8, ink) +
      line([90, y], [90, y - 12], 8, skin) +
      circle([90, y - 16], 9, skin) +
      `<path d="M80 ${y - 18}q0 -13 14 -9q7 2 5 10l-6 -4Z" fill="${ink}"/>` +
      limb([90, y + 38], [90, y + 4], 12, 16.5, shirt) +
      line([77, y], [103, y], 15, shirt) +
      arm([74, y], [90 - ex, y + ey], [68, 38], false) +
      arm([106, y], [90 + ex, y + ey], [112, 38], true) +
      circle([68, 38], 5.5, plate) +
      circle([112, 38], 5.5, plate);
    return svg("8 0 164 218", art);
  }

  function pendlayRow(i) {
    const hip = [58, 114],
      sh = [110, 108],
      e = [
        [108, 137],
        [88, 120],
        [81, 96],
      ][i],
      h = [
        [108, 165],
        [100, 145],
        [94, 124],
      ][i];
    const art =
      floor(190) +
      leg(hip, [92, 144], [88, 182], [104, 186]) +
      sideTorso(hip, sh, [126, 106], 82) +
      arm(sh, e, h) +
      `<circle cx="${h[0]}" cy="${h[1]}" r="24" fill="#ed752718" stroke="${plate}" stroke-width="2"/>` +
      barbell(h, 13);
    return svg("20 62 156 138", art);
  }

  function tBarRow(i) {
    const hip = [58, 116],
      sh = [104, 86],
      e = [
        [104, 115],
        [84, 106],
        [75, 86],
      ][i],
      h = [
        [104, 144],
        [95, 130],
        [86, 113],
      ][i];
    const art =
      floor(190) +
      line([162, 186], [h[0], h[1] + 6], 5, metal) +
      circle([162, 186], 5, ink) +
      barbell([h[0] + 10, h[1] + 14], 14) +
      leg(hip, [96, 144], [91, 182], [107, 186]) +
      sideTorso(hip, sh, [119, 77], 54) +
      arm(sh, e, h) +
      grip(h);
    return svg("22 46 164 152", art);
  }

  function straightArmPulldown(i) {
    const hip = [72, 110],
      sh = [95, 65],
      e = [
        [116, 46],
        [121, 74],
        [107, 94],
      ][i],
      h = [
        [136, 30],
        [145, 80],
        [110, 121],
      ][i];
    const art =
      floor(192) +
      line([162, 16], [162, 188], 6, metal) +
      line([158, 22], h, 2.2, cableCol) +
      circle([158, 22], 5, ink) +
      leg(hip, [92, 146], [89, 184], [105, 188]) +
      sideTorso(hip, sh, [105, 51], 28) +
      arm(sh, e, h) +
      grip(h);
    return svg("32 8 152 194", art);
  }

  function supinatedPulldown(i) {
    const hy = [26, 56, 86][i],
      ex = [22, 34, 24][i],
      ey = [53, 74, 108][i];
    const art =
      floor(192) +
      line([90, 12], [90, hy], 2.2, cableCol) +
      line([58, hy], [122, hy], 4.5, ink) +
      line([68, 134], [112, 134], 7, metal) +
      line([90, 136], [90, 188], 6, metal) +
      limb([82, 132], [80, 166], 7.5, 5.2, ink) +
      limb([80, 166], [82, 186], 5.2, 4, ink) +
      limb([98, 132], [100, 166], 7.5, 5.2, ink) +
      limb([100, 166], [98, 186], 5.2, 4, ink) +
      line([90, 82], [90, 70], 8, skin) +
      circle([90, 65], 9, skin) +
      `<path d="M80 63q0 -13 14 -9q7 2 5 10l-6 -4Z" fill="${ink}"/>` +
      limb([90, 126], [90, 86], 12, 17, shirt) +
      line([76, 84], [104, 84], 14, shirt) +
      arm([75, 84], [90 - ex, ey], [68, hy], false) +
      arm([105, 84], [90 + ex, ey], [112, hy], true) +
      circle([68, hy], 4.5, plate) +
      circle([112, hy], 4.5, plate);
    return svg("18 6 144 194", art);
  }

  function sealRow(i) {
    const sh = [122, 92],
      hip = [66, 94],
      e = [
        [122, 122],
        [112, 108],
        [104, 82],
      ][i],
      h = [
        [122, 152],
        [118, 134],
        [116, 109],
      ][i];
    const art =
      floor(178) +
      line([38, 104], [144, 104], 8, ink) +
      line([48, 108], [48, 174], 6, metal) +
      line([134, 108], [134, 174], 6, metal) +
      leg(hip, [36, 98], [18, 102], [18, 112]) +
      sideTorso(hip, sh, [139, 91], 88) +
      arm(sh, e, h) +
      barbell(h, 11);
    return svg("6 58 164 130", art);
  }

  function seatedPress(i, mode) {
    // Front view for Arnold press (rotates out) & seated DB / machine shoulder press
    const arnold = mode === "arnold",
      mach = mode === "machine";
    const ex = (arnold ? [15, 34, 24] : [30, 32, 22])[i],
      ey = (arnold ? [94, 78, 52] : [90, 68, 48])[i],
      hx = (arnold ? [14, 34, 22] : [34, 30, 22])[i],
      hy = (arnold ? [70, 50, 22] : [64, 42, 20])[i];
    const art =
      floor(194) +
      line([68, 72], [112, 72], 8, metal) +
      line([72, 134], [108, 134], 8, ink) +
      line([90, 138], [90, 190], 6, metal) +
      (mach
        ? line([42, 60], [42, 190], 5, metal) +
          line([138, 60], [138, 190], 5, metal)
        : line([52, 190], [128, 190], 3, metal) +
          line([90, 74], [90, 134], 5, metal)) +
      limb([82, 132], [74, 162], 8, 5.5, ink) +
      limb([74, 162], [75, 188], 5.5, 4, ink) +
      limb([98, 132], [106, 162], 8, 5.5, ink) +
      limb([106, 162], [105, 188], 5.5, 4, ink) +
      line([90, 82], [90, 70], 8, skin) +
      circle([90, 64], 9, skin) +
      `<path d="M80 62q0 -13 14 -9q7 2 5 10l-6 -4Z" fill="${ink}"/>` +
      limb([90, 128], [90, 86], 12, 17, shirt) +
      line([76, 84], [104, 84], 14, shirt) +
      arm([75, 84], [90 - ex, ey], [90 - hx, hy], false) +
      arm([105, 84], [90 + ex, ey], [90 + hx, hy], true) +
      (mach
        ? grip([90 - hx, hy]) + grip([90 + hx, hy])
        : db([90 - hx, hy]) + db([90 + hx, hy]));
    return svg("20 6 140 196", art);
  }

  function reverseCableFly(i) {
    // Overhead view, crossed cables pulling arms open to sides
    const e = [
        [114, 60],
        [132, 74],
        [136, 98],
      ][i],
      h = [
        [90, 42],
        [144, 58],
        [164, 102],
      ][i];
    const leftE = [200 - e[0], e[1]],
      leftH = [200 - h[0], h[1]];
    const art =
      line([18, 22], h, 2.2, cableCol) +
      line([182, 22], leftH, 2.2, cableCol) +
      circle([18, 22], 6, metal) +
      circle([182, 22], 6, metal) +
      line([76, 98], [124, 98], 22, shirt) +
      arm([76, 98], leftE, leftH, false) +
      arm([124, 98], e, h, true) +
      grip(leftH) +
      grip(h) +
      circle([100, 96], 11, skin) +
      circle([100, 99], 9.5, ink) +
      circle([100, 86], 2.8, skin);
    return svg("0 12 200 118", art);
  }

  function preacherCurl(i) {
    const sh = [74, 86],
      e = [104, 107],
      h = [
        [131, 121],
        [124, 91],
        [102, 79],
      ][i];
    const art =
      floor(182) +
      line([52, 134], [84, 134], 7, ink) +
      line([68, 136], [68, 178], 6, metal) +
      line([112, 118], [112, 178], 6, metal) +
      line([92, 92], [122, 122], 10, ink) +
      leg([66, 128], [94, 134], [90, 174], [104, 178]) +
      sideTorso([66, 128], sh, [84, 68], 18) +
      arm(sh, e, h) +
      barbell(h, 10);
    return svg("24 44 138 148", art);
  }

  function inclineCurl(i) {
    const sh = [74, 82],
      e = [68, 112],
      h = [
        [68, 141],
        [93, 120],
        [90, 89],
      ][i];
    const art =
      floor(178) +
      line([48, 86], [48, 174], 6, metal) +
      line([116, 132], [116, 174], 6, metal) +
      line([38, 72], [108, 128], 8, ink) +
      line([108, 128], [130, 128], 8, ink) +
      leg([112, 118], [148, 124], [148, 170], [163, 174]) +
      sideTorso([112, 118], sh, [58, 68], -48) +
      arm(sh, e, h) +
      db(h);
    return svg("18 42 162 146", art);
  }

  function cableCurl(i) {
    const sh = [82, 54],
      e = [84, 84],
      h = [
        [102, 106],
        [111, 84],
        [101, 58],
      ][i];
    const art =
      floor(194) +
      line([156, 28], [156, 190], 6, metal) +
      circle([152, 184], 5, ink) +
      line([152, 184], h, 2.2, cableCol) +
      leg([82, 102], [85, 146], [83, 186], [99, 190]) +
      sideTorso([82, 102], sh, [85, 36], 0) +
      arm(sh, e, h) +
      grip(h);
    return svg("40 16 136 186", art);
  }

  function concentrationCurl(i) {
    const sh = [86, 84],
      e = [108, 115],
      h = [
        [112, 145],
        [124, 124],
        [108, 94],
      ][i];
    const art =
      floor(182) +
      line([42, 132], [96, 132], 8, ink) +
      line([52, 136], [52, 178], 6, metal) +
      line([88, 136], [88, 178], 6, metal) +
      leg([72, 122], [116, 122], [120, 174], [136, 178]) +
      sideTorso([72, 122], sh, [99, 68], 26) +
      arm(sh, e, h) +
      db(h);
    return svg("20 44 142 148", art);
  }

  function closeGripBench(i) {
    const h = [
        [62, 74],
        [68, 98],
        [74, 120],
      ][i],
      e = [
        [62, 102],
        [72, 124],
        [80, 144],
      ][i];
    const art =
      floor(186) +
      line([26, 145], [124, 145], 7, ink) +
      line([38, 150], [38, 182], 5, metal) +
      line([108, 150], [108, 182], 5, metal) +
      leg([105, 133], [148, 136], [147, 178], [163, 182]) +
      sideTorso([105, 133], [58, 132], [41, 132], -90) +
      arm([58, 132], e, h) +
      barbell(h, 11);
    return svg("10 48 176 146", art);
  }

  function overheadCableTri(i) {
    const sh = [100, 64],
      e = [
        [108, 38],
        [111, 39],
        [114, 41],
      ][i],
      h = [
        [80, 52],
        [104, 16],
        [140, 26],
      ][i];
    const art =
      floor(194) +
      line([28, 30], [28, 190], 6, metal) +
      circle([32, 126], 5, ink) +
      line([32, 126], h, 2.2, cableCol) +
      leg([82, 106], [74, 148], [62, 186], [78, 190], far) +
      leg([82, 106], [104, 148], [108, 186], [124, 190]) +
      sideTorso([82, 106], sh, [108, 49], 22) +
      arm(sh, e, h) +
      grip(h);
    return svg("10 2 154 200", art);
  }

  function sumoDeadlift(i) {
    // Front view showing wide sumo stance + hands inside knees
    const hipY = [126, 111, 98][i],
      shY = [88, 66, 48][i],
      barY = [156, 128, 104][i],
      kneeX = [36, 30, 22][i];
    const art =
      floor(194) +
      line([28, barY], [152, barY], 4.5, ink) +
      `<rect x="20" y="${barY - 26}" width="11" height="52" rx="3" fill="${plate}"/>` +
      `<rect x="149" y="${barY - 26}" width="11" height="52" rx="3" fill="${plate}"/>` +
      limb([82, hipY], [90 - kneeX, 144], 9.5, 6, ink) +
      limb([90 - kneeX, 144], [46, 186], 6, 4.2, ink) +
      line([46, 186], [34, 190], 6, ink) +
      limb([98, hipY], [90 + kneeX, 144], 9.5, 6, ink) +
      limb([90 + kneeX, 144], [134, 186], 6, 4.2, ink) +
      line([134, 186], [146, 190], 6, ink) +
      line([90, shY], [90, shY - 12], 8, skin) +
      circle([90, shY - 18], 9, skin) +
      `<path d="M80 ${shY - 20}q0 -13 14 -9q7 2 5 10l-6 -4Z" fill="${ink}"/>` +
      limb([90, hipY], [90, shY + 2], 13, 16, shirt) +
      line([76, shY], [104, shY], 14, shirt) +
      arm([76, shY], [75, (shY + barY) / 2], [75, barY], false) +
      arm([104, shY], [105, (shY + barY) / 2], [105, barY], true) +
      dot([90, hipY]);
    return svg("8 14 164 190", art);
  }

  function hackSquat(i) {
    // 45-degree angled sled with constant thigh/shin lengths in deep knee flexion
    const hip = [
        [96, 108],
        [81, 127],
        [66, 146],
      ][i],
      sh = [
        [68, 70],
        [53, 89],
        [38, 108],
      ][i],
      knee = [
        [124, 134],
        [116, 132],
        [108, 136],
      ][i],
      ankle = [142, 170];
    const art =
      floor(194) +
      line([22, 178], [122, 54], 6, metal) +
      line([132, 190], [164, 152], 7, ink) +
      line([sh[0] - 10, sh[1] - 6], [hip[0] - 8, hip[1] + 6], 9, metal) +
      leg(hip, knee, ankle, [153, 161]) +
      sideTorso(hip, sh, [sh[0] - 11, sh[1] - 13], -38) +
      arm(sh, [sh[0] + 18, sh[1] + 8], [sh[0] + 12, sh[1] - 12], false) +
      barbell([sh[0] - 18, sh[1] + 10], 11) +
      dot(knee);
    return svg("10 34 166 168", art);
  }

  function dbLunge(i) {
    const hip = [
        [86, 102],
        [94, 116],
        [98, 132],
      ][i],
      sh = [
        [88, 52],
        [98, 68],
        [103, 84],
      ][i],
      fk = [
        [92, 146],
        [124, 140],
        [136, 144],
      ][i],
      fa = [
        [92, 186],
        [130, 186],
        [136, 186],
      ][i],
      bk = [
        [84, 146],
        [74, 160],
        [72, 178],
      ][i],
      ba = [
        [84, 186],
        [46, 182],
        [36, 182],
      ][i],
      hand = [sh[0] + 4, sh[1] + 54];
    const art =
      floor(194) +
      leg(hip, bk, ba, [ba[0] + 10, 188], far) +
      leg(hip, fk, fa, [fa[0] + 15, 190]) +
      sideTorso(hip, sh, [sh[0] + 3, sh[1] - 17], 4) +
      arm(sh, [sh[0] + 2, sh[1] + 27], hand, false) +
      db(hand) +
      dot(fk);
    return svg("18 22 152 180", art);
  }

  function goodMorning(i) {
    const hip = [
        [90, 100],
        [74, 106],
        [60, 112],
      ][i],
      sh = [
        [93, 50],
        [104, 68],
        [112, 100],
      ][i],
      e = [
        [78, 72],
        [86, 86],
        [92, 114],
      ][i],
      h = [sh[0] - 4, sh[1] - 5],
      headPos = [
        [95, 34],
        [114, 57],
        [128, 96],
      ][i],
      headAng = [0, 36, 76][i];
    const art =
      floor(194) +
      leg(hip, [96, 144], [91, 186], [107, 190]) +
      sideTorso(hip, sh, headPos, headAng) +
      arm(sh, e, h, false) +
      barbell(h, 11) +
      dot(hip);
    return svg("22 16 146 186", art);
  }

  function hipMachine(i, abduct) {
    // Overhead/front-angled seated view showing knees opening (abduct) or closing (adduct)
    const spread = (abduct ? [16, 36, 54] : [54, 34, 16])[i];
    const art =
      line([58, 126], [142, 126], 10, metal) +
      line([72, 114], [128, 114], 16, shirt) +
      limb([86, 110], [100 - spread, 62], 10.5, 6.5, ink) +
      limb([114, 110], [100 + spread, 62], 10.5, 6.5, ink) +
      circle([100 - spread, 56], 7, ink) +
      circle([100 + spread, 56], 7, ink) +
      line(
        [100 - spread + (abduct ? -9 : 9), 52],
        [100 - spread + (abduct ? -9 : 9), 74],
        7,
        plate,
      ) +
      line(
        [100 + spread + (abduct ? 9 : -9), 52],
        [100 + spread + (abduct ? 9 : -9), 74],
        7,
        plate,
      ) +
      circle([100, 116], 11, skin) +
      circle([100, 119], 9.5, ink) +
      dot([100 + spread, 62]);
    return svg("24 30 152 118", art);
  }

  function pullThrough(i) {
    const hip = [
        [98, 102],
        [76, 112],
        [104, 100],
      ][i],
      sh = [
        [102, 52],
        [114, 80],
        [102, 50],
      ][i],
      h = [
        [102, 106],
        [80, 128],
        [106, 102],
      ][i],
      headPos = [
        [104, 35],
        [127, 72],
        [104, 33],
      ][i],
      headAng = [0, 48, 0][i];
    const art =
      floor(194) +
      line([24, 46], [24, 190], 6, metal) +
      circle([28, 180], 5, ink) +
      line([28, 180], h, 2.2, cableCol) +
      leg(hip, [104, 144], [98, 186], [114, 190]) +
      sideTorso(hip, sh, headPos, headAng) +
      arm(sh, mid(sh, h), h, false) +
      grip(h) +
      dot(hip);
    return svg("10 16 156 186", art);
  }

  function hangingLegRaise(i) {
    const sh = [90, 58],
      hip = [90 + i * 2, 104 - i * 4],
      knee = [
        [92, 144],
        [128, 102],
        [122, 68],
      ][i],
      ankle = [
        [92, 182],
        [164, 96],
        [146, 38],
      ][i];
    const art =
      line([60, 14], [120, 14], 5, ink) +
      leg(hip, knee, ankle, [ankle[0] + 8, ankle[1] - 6]) +
      sideTorso(hip, sh, [93, 44], -4) +
      arm(sh, [90, 36], [90, 14], false) +
      grip([90, 14]) +
      dot(hip);
    return svg("40 2 146 194", art);
  }

  function abWheel(i) {
    const knee = [42, 144],
      hip = [
        [52, 102],
        [86, 110],
        [102, 128],
      ][i],
      sh = [
        [96, 86],
        [128, 98],
        [148, 124],
      ][i],
      h = [
        [102, 138],
        [146, 138],
        [176, 138],
      ][i],
      headPos = [
        [110, 74],
        [142, 88],
        [162, 116],
      ][i];
    const art =
      floor(152, 12, 196) +
      leg(hip, knee, [18, 146], [16, 136]) +
      sideTorso(hip, sh, headPos, [42, 58, 76][i]) +
      arm(sh, mid(sh, h), h, false) +
      circle(h, 11, plate) +
      circle(h, 5, ink) +
      dot(hip);
    return svg("6 56 196 106", art);
  }

  function pallofPress(i) {
    // Overhead view showing side cable tension while hands press straight out
    const h = [
        [100, 82],
        [100, 62],
        [100, 42],
      ][i],
      e = [
        [124, 96],
        [119, 78],
        [112, 68],
      ][i];
    const leftE = [200 - e[0], e[1]];
    const art =
      line([14, 82], [14, 114], 6, metal) +
      circle([16, 82], 5, ink) +
      line([16, 82], h, 2.2, cableCol) +
      line([76, 98], [124, 98], 22, shirt) +
      arm([76, 98], leftE, h, false) +
      arm([124, 98], e, h, true) +
      grip(h) +
      circle([100, 96], 11, skin) +
      circle([100, 99], 9.5, ink) +
      circle([100, 86], 2.8, skin);
    return svg("0 24 190 106", art);
  }

  function hollowHold(i) {
    const hip = [104, 126],
      sh = [
        [62, 126],
        [66, 114],
        [64, 121],
      ][i],
      headPos = [
        [44, 124],
        [52, 102],
        [47, 114],
      ][i],
      knee = [
        [136, 102],
        [144, 116],
        [124, 92],
      ][i],
      ankle = [
        [162, 126],
        [182, 104],
        [156, 108],
      ][i],
      e = [
        [82, 128],
        [44, 102],
        [84, 110],
      ][i],
      h = [
        [102, 129],
        [20, 92],
        [106, 98],
      ][i];
    const art =
      floor(136, 8, 194) +
      leg(hip, knee, ankle, [ankle[0] + 8, ankle[1] - 4]) +
      sideTorso(hip, sh, headPos, [-88, -68, -78][i]) +
      arm(sh, e, h, false) +
      dot(hip);
    return svg("8 74 190 74", art);
  }

  function lyingLegRaise(i) {
    const hip = [110, 126],
      sh = [62, 126],
      knee = [
        [146, 122],
        [136, 96],
        [110, 84],
      ][i],
      ankle = [
        [182, 118],
        [160, 66],
        [108, 44],
      ][i];
    const art =
      floor(136, 8, 194) +
      leg(hip, knee, ankle, [ankle[0] + 6, ankle[1] - 8]) +
      sideTorso(hip, sh, [44, 124], -88) +
      arm(sh, [84, 129], [104, 130], false) +
      dot(hip);
    return svg("14 26 184 120", art);
  }

  function draw(id, i) {
    switch (id) {
      case "incline-bench-press":
        return inclineBench(i);
      case "decline-bench-press":
        return declineBench(i);
      case "bar-dip":
        return barDip(i);
      case "standing-cable-chest-fly":
        return cableFly(i);
      case "incline-push-up":
        return inclinePushup(i);
      case "chin-up":
        return chinup(i);
      case "pendlay-row":
        return pendlayRow(i);
      case "t-bar-row":
        return tBarRow(i);
      case "straight-arm-lat-pulldown":
        return straightArmPulldown(i);
      case "lat-pulldown-with-supinated-grip":
        return supinatedPulldown(i);
      case "seal-row":
        return sealRow(i);
      case "arnold-press":
        return seatedPress(i, "arnold");
      case "seated-dumbbell-shoulder-press":
        return seatedPress(i, "db");
      case "machine-shoulder-press":
        return seatedPress(i, "machine");
      case "reverse-cable-fly":
        return reverseCableFly(i);
      case "barbell-preacher-curl":
        return preacherCurl(i);
      case "incline-dumbbell-curl":
        return inclineCurl(i);
      case "cable-curl-with-bar":
        return cableCurl(i);
      case "concentration-curl":
        return concentrationCurl(i);
      case "close-grip-bench-press":
        return closeGripBench(i);
      case "overhead-cable-triceps-extension":
        return overheadCableTri(i);
      case "sumo-deadlift":
        return sumoDeadlift(i);
      case "hack-squat-machine":
        return hackSquat(i);
      case "dumbbell-lunge":
        return dbLunge(i);
      case "good-morning":
        return goodMorning(i);
      case "hip-abduction-machine":
        return hipMachine(i, true);
      case "hip-adduction-machine":
        return hipMachine(i, false);
      case "cable-pull-through":
        return pullThrough(i);
      case "hanging-leg-raise":
        return hangingLegRaise(i);
      case "kneeling-ab-wheel-roll-out":
        return abWheel(i);
      case "pallof-press":
        return pallofPress(i);
      case "hollow-hold":
        return hollowHold(i);
      case "lying-leg-raise":
        return lyingLegRaise(i);
    }
  }

  (window.StriveAtlasModules ||= []).push({ guides, draw });
})();
