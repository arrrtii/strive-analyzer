// Upper-body movements. The equipment and plane of view follow the variant shown.
(() => {
  "use strict";
  const guides = [
    {
      id: "dumbbell-chest-press",
      name: "Wyciskanie hantli na ławce poziomej",
      variant: "Na plecach • widok od głowy",
      aliases: [
        "Wyciskanie hantli na ławce poziomej",
        "dumbbell chest press",
        "flat dumbbell bench press",
        "dumbbell bench press",
        "bench press dumbbell",
      ],
      labels: ["Przy klatce", "Wyciskanie", "Nad barkami"],
      cues: [
        "Połóż się na płaskiej ławce. Oprzyj stopy, biodra i górę pleców. Ustaw hantle po bokach klatki, z nadgarstkami nad łokciami.",
        "Wypychaj oba hantle w górę. Prowadź łokcie nieco w stronę tułowia, tak aby przedramiona pozostawały blisko pionu.",
        "Wyprostuj ręce nad barkami. Zatrzymaj hantle w niewielkiej odległości od siebie.",
      ],
      back: "Opuszczaj oba ciężary równo. Zakończ zejście, zanim barki zaczną odrywać się od ławki.",
      check:
        "Jeśli jeden hantel wyprzedza drugi lub nadgarstek odgina się pod ciężarem, zmniejsz obciążenie i ustabilizuj chwyt.",
    },
    {
      id: "dumbbell-incline-press",
      name: "Wyciskanie hantli na skosie dodatnim",
      variant: "Oparcie uniesione • widok z boku",
      aliases: [
        "Wyciskanie hantli na skosie dodatnim",
        "dumbbell incline press",
        "incline dumbbell press",
        "incline dumbbell bench press",
        "incline bench press dumbbell",
      ],
      labels: ["Skos ławki", "W górę", "Stabilizacja"],
      cues: [
        "Ustaw oparcie pod kątem około 30–45° do poziomu. Oprzyj stopy i plecy. Ustaw hantle po bokach górnej części klatki.",
        "Wyciskaj hantle pionowo w górę. Utrzymuj nadgarstki nad łokciami, a pośladki na siedzisku.",
        "Zatrzymaj hantle nad barkami przy wyprostowanych rękach. Zachowaj kontakt górnej części pleców z oparciem.",
      ],
      back: "Uginając łokcie, opuść hantle po obu stronach górnej części klatki do wygodnej głębokości.",
      check:
        "Jeśli ciężar ucieka w stronę kolan lub odrywasz biodra, odłóż hantle i sprawdź ustawienie ławki oraz dobór ciężaru.",
    },
    {
      id: "machine-chest-fly",
      name: "Rozpiętki na maszynie",
      variant: "Siedząc • uchwyty w dłoniach • widok z góry",
      aliases: [
        "Rozpiętki na maszynie",
        "machine chest fly",
        "pec deck fly",
        "pec deck machine fly",
        "chest fly machine",
      ],
      labels: ["Rozstaw uchwytów", "Łuk do przodu", "Zbliżenie dłoni"],
      cues: [
        "Dopasuj siedzisko tak, by uchwyty były na wysokości barków. Ustaw ich początkowy rozstaw tak, by móc po nie sięgnąć z plecami na oparciu.",
        "Zbliżaj dłonie szerokim łukiem. Zachowaj podobne, niewielkie ugięcie łokci po obu stronach.",
        "Doprowadź uchwyty przed klatkę. Wyhamuj ruch, zanim ramiona maszyny uderzą o siebie.",
      ],
      back: "Pozwól uchwytom rozejść się na boki pod kontrolą. Cofnij je tylko do ustawienia, w którym utrzymujesz wygodną pozycję barków.",
      check:
        "Wariant z przedramionami opartymi o poduszki wymaga innego ułożenia rąk. Sprawdź instrukcję na maszynie.",
    },
    {
      id: "dumbbell-chest-fly",
      name: "Rozpiętki z hantlami",
      variant: "Na płaskiej ławce • widok od głowy",
      aliases: [
        "Rozpiętki z hantlami",
        "dumbbell chest fly",
        "dumbbell fly flat bench",
        "flat dumbbell fly",
        "dumbbell chest flyes",
      ],
      labels: ["Nad klatką", "Rozłożenie ramion", "Dół łuku"],
      cues: [
        "Połóż się na płaskiej ławce. Ustaw hantle nad klatką, wnętrzami dłoni do siebie. Lekko ugnij łokcie i oprzyj stopy.",
        "Opuszczaj hantle szerokim łukiem na boki. Zachowaj niemal stałe ugięcie łokci i spokojny tułów.",
        "Zatrzymaj ruch, kiedy poczujesz rozciąganie klatki i wciąż możesz zmienić kierunek bez szarpnięcia.",
      ],
      back: "Zbliżaj ramiona tym samym łukiem, jak przy obejmowaniu dużej piłki. Zatrzymaj hantle nad klatką.",
      check:
        "Nie wymuszaj opuszczania hantli poniżej poziomu ławki. Jeśli w dole musisz mocno zginać łokcie, spróbuj lżejszych hantli.",
    },
    {
      id: "machine-chest-press",
      name: "Wyciskanie na maszynie na klatkę",
      variant: "Siedząc • uchwyty na wysokości klatki",
      aliases: [
        "Wyciskanie na maszynie na klatkę",
        "machine chest press",
        "chest press machine",
        "seated machine chest press",
      ],
      labels: ["Siedzisko", "Nacisk", "Wyprost"],
      cues: [
        "Dopasuj siedzisko, aby uchwyty znalazły się na wysokości klatki. Oprzyj stopy i plecy, obejmij uchwyty całymi dłońmi.",
        "Pchaj równomiernie obiema rękami wzdłuż prowadnic. Prowadź nadgarstki w linii przedramion.",
        "Wyprostuj łokcie płynnie. Zakończ ruch z plecami na oparciu, bez gwałtownego dociskania ograniczników.",
      ],
      back: "Cofaj uchwyty, uginając łokcie. Zatrzymaj się na kontrolowanej głębokości, zanim stos uderzy o podstawę.",
      check:
        "Jeśli musisz wysuwać barki, aby dosięgnąć uchwytów na starcie, zmniejsz zakres początkowy zgodnie z instrukcją maszyny.",
    },
    {
      id: "resistance-band-chest-fly",
      name: "Rozpiętki z gumą",
      variant: "Jednorącz • guma na wysokości klatki • widok z góry",
      aliases: [
        "Rozpiętki z gumą",
        "resistance band chest fly",
        "single arm resistance band chest fly",
      ],
      labels: ["Mocowanie", "Łuk ramienia", "Przed mostkiem"],
      cues: [
        "Sprawdź gumę i zamocuj ją do stabilnego punktu na wysokości klatki. Stań lekko przed mocowaniem i z boku, z gumą w bliższej dłoni.",
        "Ugnij lekko łokieć. Przywiedź ramię szerokim łukiem przed siebie, utrzymując mostek i biodra skierowane do przodu.",
        "Zatrzymaj dłoń przed środkiem klatki. Utrzymaj pozycję bez skręcania tułowia za dłonią.",
      ],
      back: "Kontroluj naciąg, gdy ramię wraca na bok. Po serii obróć się drugim bokiem do mocowania i zmień rękę.",
      check:
        "Przed naprężeniem gumy sprawdź, czy nie ma pęknięć i czy zaczep nie może się zsunąć. Przy zbyt dużym oporze stań bliżej mocowania.",
    },
    {
      id: "cable-close-grip-seated-row",
      name: "Wiosłowanie na wyciągu siedząc wąsko",
      variant: "Siedząc • wąski uchwyt neutralny",
      aliases: [
        "Wiosłowanie na wyciągu siedząc wąsko",
        "cable close grip seated row",
        "close grip seated cable row",
        "seated cable row close grip",
      ],
      labels: ["Podparcie stóp", "Łokcie w tył", "Uchwyt przy brzuchu"],
      cues: [
        "Przypnij wąski uchwyt. Oprzyj stopy na podestach, zostaw kolana lekko ugięte. Wyciągnij ręce i pozwól łopatkom przesunąć się do przodu.",
        "Prowadź łokcie w tył blisko tułowia. Wraz z przyciąganiem uchwytu zbliżaj łopatki do siebie.",
        "Zatrzymaj uchwyt przy brzuchu, o ile zachowujesz stabilny tułów i swobodne ustawienie barków.",
      ],
      back: "Powoli prostuj ręce, pozwalając łopatkom przesunąć się do przodu. Utrzymaj oparcie stóp.",
      check:
        "Jeśli każde pociągnięcie zaczyna się mocnym odchyleniem do tyłu, zmniejsz obciążenie i spróbuj wykonać ruch spokojniej.",
    },
    {
      id: "lat-pulldown-with-pronated-grip",
      name: "Ściąganie drążka wyciągu nachwytem",
      variant: "Siedząc • nachwyt • drążek przed głową",
      aliases: [
        "Ściąganie drążka wyciągu nachwytem",
        "lat pulldown with pronated grip",
        "pronated lat pulldown",
        "overhand lat pulldown",
        "lat pulldown pronated grip",
      ],
      labels: ["Blokada ud", "Łokcie w dół", "Przed klatką"],
      cues: [
        "Ustaw wałki na udach. Chwyć drążek nachwytem nieco szerzej niż barki. Usiądź, oprzyj stopy i wyciągnij ręce w górę.",
        "Prowadź łokcie w dół po bokach tułowia. Odsuń lekko tułów od pionu, aby drążek swobodnie minął twarz.",
        "Zbliż drążek do górnej części klatki. Zakończ ruch tam, gdzie nadal możesz utrzymać pozycję głowy i tułowia.",
      ],
      back: "Stopniowo wyprostuj łokcie. Pozwól łopatkom unieść się razem z ramionami, kontrolując prędkość powrotu.",
      check:
        "Prowadź drążek przed twarzą. Jeśli kończysz każde powtórzenie silnym odchyleniem tułowia, zmniejsz ciężar.",
    },
    {
      id: "dumbbell-row",
      name: "Wiosłowanie hantlem jednorącz",
      variant: "Jednorącz • dłoń i kolano na ławce",
      aliases: [
        "Wiosłowanie hantlem jednorącz",
        "dumbbell row",
        "one arm dumbbell row",
        "single arm dumbbell row",
        "one arm dumbbell bench row",
      ],
      labels: ["Trzy punkty podparcia", "Przyciąganie", "Przy żebrach"],
      cues: [
        "Oprzyj na ławce dłoń i kolano tej samej strony. Drugą stopę postaw na podłodze. Ustaw tułów blisko poziomu, a hantel pod barkiem.",
        "Pociągnij łokieć w górę i lekko w stronę biodra. Prowadź ciężar przy boku, z przedramieniem pod łokciem.",
        "Zatrzymaj hantel przy dolnych żebrach lub nieco niżej, zanim klatka zacznie obracać się w stronę sufitu.",
      ],
      back: "Wyprostuj rękę i pozwól łopatce łagodnie przesunąć się w dół w stronę podłogi. Po serii zamień strony.",
      check:
        "Sprawdź, czy ławka stoi stabilnie. Jeśli przenosisz ruch na skręt miednicy, skróć przyciągnięcie lub zmniejsz ciężar.",
    },
    {
      id: "seated-machine-row",
      name: "Wiosłowanie na maszynie siedząc",
      variant: "Siedząc • klatka na podporze",
      aliases: [
        "Wiosłowanie na maszynie siedząc",
        "seated machine row",
        "chest supported seated machine row",
        "machine row seated",
      ],
      labels: ["Podpora", "Ruch do siebie", "Zatrzymanie"],
      cues: [
        "Dopasuj siedzisko i podporę klatki. Oprzyj stopy i sięgnij po uchwyty tak, aby ręce były wyciągnięte, a mostek dotykał podpory.",
        "Przyciągnij uchwyty po torze maszyny. Prowadź łokcie w tył, pozwalając łopatkom zbliżyć się do siebie.",
        "Zatrzymaj ruch, gdy uchwyty zbliżą się do tułowia i wciąż utrzymujesz kontakt z podporą.",
      ],
      back: "Powoli oddaj uchwyty, prostując łokcie i pozwalając barkom przesunąć się do przodu.",
      check:
        "Jeśli głowa wysuwa się do przodu lub klatka odrywa się od podpory, sprawdź jej odległość i zmniejsz obciążenie.",
    },
    {
      id: "inverted-row",
      name: "Podciąganie australijskie",
      variant: "Pod niskim drążkiem • pięty na podłodze",
      aliases: [
        "Podciąganie australijskie",
        "inverted row",
        "bodyweight inverted row",
        "australian pull up",
        "inverted bodyweight row",
      ],
      labels: ["Pod drążkiem", "Tułów w górę", "Klatka przy drążku"],
      cues: [
        "Sprawdź stabilność drążka. Chwyć go nachwytem nieco szerzej niż barki. Oprzyj pięty, wyprostuj ręce i ustaw tułów oraz nogi w jednej linii.",
        "Ugnij łokcie i przyciągaj klatkę do drążka. Unoś barki i biodra razem, utrzymując nacisk pięt.",
        "Zbliż klatkę do drążka tak daleko, jak pozwala utrzymanie linii ciała. Zatrzymaj ruch bez wysuwania brody.",
      ],
      back: "Prostuj ręce i opuszczaj tułów wraz z biodrami. Zakończ zejście z ciałem nadal nad podłogą.",
      check:
        "Jeżeli biodra opadają, ustaw drążek wyżej, aby ciało było bardziej pionowo. Sprawdź mocowanie po każdej zmianie wysokości.",
    },
    {
      id: "dumbbell-front-raise",
      name: "Unoszenie hantli w przód",
      variant: "Stojąc • obie ręce równocześnie",
      aliases: [
        "Unoszenie hantli w przód",
        "dumbbell front raise",
        "dumbbell front raises",
        "front raise dumbbell",
      ],
      labels: ["Przed udami", "Łuk w przód", "Poziom barków"],
      cues: [
        "Stań stabilnie. Trzymaj hantle przed udami, wnętrzami dłoni do siebie lub w stronę ud. Utrzymaj nadgarstki w linii przedramion.",
        "Unoś oba ciężary przed siebie z niemal wyprostowanymi rękami. Zostaw tułów w pozycji wyjściowej.",
        "Wyhamuj w okolicy wysokości barków lub niżej, jeśli wyżej tracisz kontrolę. Zachowaj swobodną pozycję szyi.",
      ],
      back: "Opuszczaj oba hantle tym samym łukiem. Wyhamuj je przed udami, zanim zaczniesz kolejny ruch.",
      check:
        "Jeśli musisz wybijać ciężary z nóg albo odchylać plecy, wykonaj serię lżejszymi hantlami.",
    },
    {
      id: "cable-front-raise",
      name: "Unoszenie ramion w przód na wyciągu",
      variant: "Stojąc tyłem do dolnego wyciągu • krótki drążek",
      aliases: [
        "Unoszenie ramion w przód na wyciągu",
        "cable front raise",
        "cable bar front raise",
        "front raise cable",
      ],
      labels: ["Dolny bloczek", "Przed siebie", "Zatrzymanie"],
      cues: [
        "Przypnij krótki drążek do dolnego wyciągu. Stań tyłem do stosu, z linką między nogami. Chwyć drążek nachwytem przed udami.",
        "Unieś drążek przed siebie po łuku, utrzymując niewielkie ugięcie łokci. Pozwól łopatkom poruszać się z ramionami.",
        "Zatrzymaj drążek na wysokości barków lub nieco niżej, zanim napięta linka zacznie zmieniać ustawienie tułowia.",
      ],
      back: "Opuszczaj drążek do ud. Zachowaj kontrolę zwłaszcza w dole, gdy wyciąg ciągnie dłonie do tyłu.",
      check:
        "Sprawdź na małym obciążeniu, czy linka ma wolny tor między nogami. Przerwij ruch, jeśli ociera lub zaczepia o ubranie.",
    },
    {
      id: "dumbbell-shoulder-press",
      name: "Wyciskanie hantli nad głowę",
      variant: "Stojąc • bez wybicia z nóg",
      aliases: [
        "Wyciskanie hantli nad głowę",
        "dumbbell shoulder press",
        "standing dumbbell shoulder press",
        "standing dumbbell overhead press",
      ],
      labels: ["Hantle przy barkach", "Nad głowę", "Wyprost"],
      cues: [
        "Stań na obu stopach i ustaw hantle na wysokości barków. Ustaw łokcie nieco przed linią barków, z nadgarstkami nad łokciami.",
        "Napnij tułów. Wyciskaj oba hantle w górę, pozwalając łopatkom obracać się wraz z unoszeniem ramion.",
        "Zakończ ruch z rękami wyprostowanymi nad barkami, jeśli możesz utrzymać stabilne ustawienie żeber nad miednicą.",
      ],
      back: "Uginaj łokcie, kontrolując opuszczanie obu hantli do barków. Zatrzymaj je przed następnym powtórzeniem.",
      check:
        "Jeżeli pod koniec wypychasz brzuch w przód lub uginasz kolana do wybicia, zmniejsz obciążenie i sprawdź wygodny zakres.",
    },
    {
      id: "dumbbell-lateral-raise",
      name: "Unoszenie hantli bokiem",
      variant: "Stojąc • oba ramiona",
      aliases: [
        "Unoszenie hantli bokiem",
        "dumbbell lateral raise",
        "dumbbell lateral raises",
        "lateral raise dumbbell",
        "dumbbell side raise",
      ],
      labels: ["Przy bokach", "Na boki", "Ramiona w poziomie"],
      cues: [
        "Stań z hantlami po bokach ud. Zostaw łokcie lekko ugięte, a nadgarstki w przedłużeniu przedramion.",
        "Unoś ramiona na boki i odrobinę przed linię tułowia. Prowadź dłonie i łokcie razem, bez rozpędzania ciężarów biodrami.",
        "Zakończ ruch, gdy ramiona znajdą się mniej więcej w poziomie lub wcześniej, jeśli wyżej trudno utrzymać kontrolę.",
      ],
      back: "Powoli opuszczaj hantle po tym samym łuku. Zatrzymaj ruch przy udach, zanim ciężary zaczną się huśtać.",
      check:
        "Nie wymuszaj obracania kciuków w dół. Jeśli ruch zaczyna się od zamachu, wybierz lżejsze hantle.",
    },
    {
      id: "cable-lateral-raise",
      name: "Unoszenie ramienia bokiem na wyciągu",
      variant: "Jednorącz • dolny bloczek",
      aliases: [
        "Unoszenie ramienia bokiem na wyciągu",
        "cable lateral raise",
        "single arm cable lateral raise",
        "one arm cable lateral raise",
        "lateral raise cable",
      ],
      labels: ["Bokiem do wyciągu", "Od wyciągu", "Do poziomu"],
      cues: [
        "Przypnij uchwyt do dolnego bloczka. Stań bokiem do wyciągu i chwyć uchwyt dalszą ręką, prowadząc linkę przed sobą.",
        "Z niewielkim ugięciem łokcia unieś ramię na bok, oddalając dłoń od stosu. Utrzymaj równomierne oparcie stóp.",
        "Wyhamuj ruch w okolicy wysokości barku lub niżej. Sprawdź, czy tułów pozostaje pionowo.",
      ],
      back: "Powoli sprowadź dłoń przed udo, kontrolując napięcie linki. Po serii obróć się drugim bokiem do wyciągu.",
      check:
        "Jeśli linka trze o nogę, popraw ustawienie względem bloczka. Dobierz ciężar, przy którym nie musisz przechylać tułowia.",
    },
    {
      id: "resistance-band-lateral-raise",
      name: "Unoszenie ramion bokiem z gumą",
      variant: "Jednorącz • guma zamocowana nisko",
      aliases: [
        "Unoszenie ramion bokiem z gumą",
        "resistance band lateral raise",
        "single arm band lateral raise",
        "band lateral raise",
      ],
      labels: ["Niski zaczep", "Naciąganie", "Szczyt ruchu"],
      cues: [
        "Zaczep nieuszkodzoną gumę nisko przy stabilnej podporze. Stań bokiem do niej i chwyć gumę dalszą ręką przed udem.",
        "Utrzymując łokieć lekko ugięty, unoś ramię na bok. Prowadź je spokojnie, w miarę jak zwiększa się opór gumy.",
        "Zakończ unoszenie w okolicy wysokości barku, o ile utrzymujesz równowagę i nie musisz szarpać gumy.",
      ],
      back: "Powoli opuść rękę, przeciwdziałając ściąganiu gumy. Powtórz serię na drugą stronę po zmianie ustawienia.",
      check:
        "Jeśli opór pod koniec ruchu wymusza przechylenie tułowia, zmniejsz wstępne napięcie albo użyj lżejszej gumy.",
    },
    {
      id: "machine-lateral-raise",
      name: "Unoszenie ramion bokiem na maszynie",
      variant: "Siedząc • ramiona na poduszkach",
      aliases: [
        "Unoszenie ramion bokiem na maszynie",
        "machine lateral raise",
        "seated machine lateral raise",
        "lateral raise machine",
      ],
      labels: ["Dopasowanie podpór", "Nacisk na poduszki", "Ramiona na boki"],
      cues: [
        "Dopasuj siedzisko tak, aby poduszki przylegały do zewnętrznej strony ramion przy łokciach. Oprzyj stopy, chwyć uchwyty.",
        "Naciskaj na poduszki obiema rękami, prowadząc łokcie na boki. Trzymaj tułów nieruchomo na siedzisku.",
        "Zatrzymaj ruch, gdy ramiona będą blisko poziomu lub wcześniej, jeśli kończy się wygodny zakres maszyny.",
      ],
      back: "Stopniowo opuść ramiona do boków. Utrzymaj kontakt z poduszkami i wyhamuj przed opadnięciem stosu.",
      check:
        "Jeśli poduszki zsuwają się w trakcie ruchu lub uciskają staw, przerwij serię i sprawdź wysokość siedziska.",
    },
    {
      id: "face-pull",
      name: "Przyciąganie liny do twarzy",
      variant: "Stojąc • lina górnego wyciągu • widok z góry",
      aliases: [
        "Przyciąganie liny do twarzy",
        "face pull",
        "cable face pull",
        "rope face pull",
        "face pull cable",
      ],
      labels: ["Napięta lina", "Rozdzielenie końców", "Dłonie obok twarzy"],
      cues: [
        "Przypnij linę wysoko i obejmij jej końce nachwytem. Cofnij się do lekkiego napięcia linki. Ustaw stabilnie stopy i wyciągnij ręce.",
        "Przyciągaj linę w stronę twarzy. Rozprowadzaj łokcie na boki i stopniowo obracaj przedramiona ku górze.",
        "Zatrzymaj dłonie po bokach twarzy w wygodnym zakresie. Zachowaj odstęp liny od nosa i spokojną pozycję głowy.",
      ],
      back: "Prostuj łokcie, stopniowo zbliżając dłonie przed sobą. Kontroluj wyciąg do pełnego sięgnięcia w przód.",
      check:
        "Sprawdź mocowanie liny i karabińczyka. Jeśli musisz odchylać tułów lub wysuwać głowę, zmniejsz ciężar i przećwicz tor ruchu.",
    },
  ].map((guide) => ({
    ...guide,
    source: ["StrengthLog", "https://www.strengthlog.com/" + guide.id + "/"],
  }));

  const ink = "#19394a",
    metal = "#66878a",
    shirt = "#138375",
    skin = "#ca845f",
    plate = "#d75429",
    band = "#954379";
  const line = (a, b, w = 4, c = ink) =>
    `<path d="M${a}L${b}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const circle = ([x, y], r, c) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const joint = (p) => circle(p, 3.8, "white") + circle(p, 2.4, plate);
  const floor = (y) => line([8, y], [192, y], 1.6, "#a4bbb2");
  const mirror = (art) =>
    art + `<g transform="translate(200 0) scale(-1 1)">${art}</g>`;
  const point = ([x, y], dx, dy) => [x + dx, y + dy];
  function dumbbell([x, y], angle = 0) {
    return `<g transform="translate(${x} ${y}) rotate(${angle})">${line([-11, 0], [11, 0], 4)}${line([-9, -6], [-9, 6], 6, plate)}${line([9, -6], [9, 6], 6, plate)}${circle([0, 0], 4.6, skin)}</g>`;
  }
  const handle = (p) => circle(p, 6, plate) + circle(p, 3, ink);
  const pulley = (p) =>
    circle(p, 7, metal) + circle(p, 4, ink) + circle(p, 1.5, "white");
  // Taper arms and legs, keeping the joints visible at small phone sizes.
  function limb(a, b, r, s, color) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      len = Math.hypot(dx, dy);
    const edge = (p, offset) =>
      point(p, (dy * offset) / len, (-dx * offset) / len);
    return (
      `<path d="M${edge(a, r)}L${edge(b, s)}L${edge(b, -s)}L${edge(a, -r)}Z" fill="${color}"/>` +
      circle(a, r, color) +
      circle(b, s, color)
    );
  }
  function arm(shoulder, elbow, hand) {
    return (
      limb(shoulder, elbow, 6.6, 4.7, skin) +
      limb(elbow, hand, 4.8, 3.5, skin) +
      circle(hand, 4.5, skin) +
      joint(elbow) +
      circle(shoulder, 7.5, "#0c695e")
    );
  }
  function leg(hip, knee, ankle, foot) {
    return (
      limb(hip, knee, 8.5, 6, ink) +
      limb(knee, ankle, 6, 4, ink) +
      limb(ankle, foot, 5, 3, ink)
    );
  }
  function sideBody(hip, shoulder, head, rotation = 0) {
    return (
      line(shoulder, head, 9, skin) +
      limb(hip, shoulder, 11, 14, shirt) +
      `<g transform="translate(${head}) rotate(${rotation})"><path d="M-6 7Q-16 -9 -2 -10Q9 -12 9 -3L12 1L9 2L8 9Q1 11 -6 7Z" fill="${skin}"/><path d="M-6 7Q-18 -9 -4 -13Q7 -16 10 -7L2 -6L-2 0L-4 0Z" fill="${ink}"/></g>`
    );
  }
  function frontBody(y, seated = false) {
    const hip = y + 52,
      foot = hip + (seated ? 44 : 80);
    let art = floor(foot + 8);
    if (seated)
      art +=
        line([100, hip], [100, foot + 5], 7, metal) +
        line([76, hip + 8], [124, hip + 8], 8);
    art += mirror(
      leg(
        [108, hip],
        [114, hip + (seated ? 6 : 38)],
        [115, foot],
        [124, foot + 5],
      ),
    );
    return (
      art +
      limb([100, hip - 3], [100, y + 3], 13, 17, shirt) +
      line([84, y], [116, y], 14, shirt) +
      line([100, y], [100, y - 14], 10, skin) +
      circle([100, y - 18], 10, skin) +
      `<path d="M90 ${y - 17}q-2 -15 12 -13q11 0 8 13l-4 -6l-12 1Z" fill="${ink}"/>`
    );
  }
  // Looking along the bench shows the wider elbow path of the fly.
  function flatBench(i, fly) {
    const [elbow, hand] = (
      fly
        ? [
            [
              [120, 72],
              [108, 45],
            ],
            [
              [139, 81],
              [151, 55],
            ],
            [
              [145, 102],
              [173, 96],
            ],
          ]
        : [
            [
              [142, 112],
              [142, 84],
            ],
            [
              [140, 86],
              [137, 59],
            ],
            [
              [118, 72],
              [117, 44],
            ],
          ]
    )[i];
    return (
      line([100, 120], [100, 159], 8, metal) +
      line([72, 160], [128, 160], 6) +
      floor(164) +
      line([74, 115], [126, 115], 10) +
      line([82, 101], [118, 101], 21, shirt) +
      mirror(
        arm([118, 101], elbow, hand) + dumbbell(hand, fly ? [87, 48, 8][i] : 0),
      ) +
      circle([100, 102], 11, skin) +
      circle([100, 105], 10, ink) +
      circle([100, 92], 2.7, skin)
    );
  }
  function inclined(i) {
    const h = [
        [91, 71],
        [81, 49],
        [68, 25],
      ][i],
      e = [
        [91, 99],
        [81, 77],
        [68, 52],
      ][i];
    return (
      floor(169) +
      line([51, 89], [51, 165], 6, metal) +
      line([119, 129], [119, 165], 6, metal) +
      line([34, 73], [110, 127], 8) +
      line([110, 127], [128, 127], 8) +
      leg([111, 113], [151, 118], [153, 161], [167, 165]) +
      sideBody([111, 113], [68, 81], [49, 67], -54) +
      arm([68, 81], e, h) +
      handle(h)
    );
  }
  // Overhead view. The nose points toward the top of the diagram.
  function overhead(i, kind) {
    const face = kind === "face",
      fly = kind === "fly";
    const [e, h] = (
      face
        ? [
            [
              [123, 83],
              [110, 58],
            ],
            [
              [141, 96],
              [130, 72],
            ],
            [
              [149, 111],
              [125, 96],
            ],
          ]
        : [
            [
              [150, 106],
              [178, 100],
            ],
            [
              [138, 90],
              [153, 65],
            ],
            [
              [116, 82],
              [106, 55],
            ],
          ]
    )[i];
    let art = "";
    if (face) {
      const join = [100, [39, 57, 79][i]];
      art +=
        pulley([100, 14]) +
        line([100, 20], join, 2, metal) +
        mirror(line(join, h, 4) + circle(h, 6, plate));
    } else if (fly) {
      art +=
        line([68, 131], [132, 131], 8) +
        mirror(line([123, 139], h, 5, metal) + pulley([123, 139]));
    } else {
      art +=
        line([185, 165], [185, 135], 6, metal) +
        line([185, 149], h, 3.3, band) +
        handle([185, 149]);
    }
    art += line([78, 111], [122, 111], 27, shirt);
    const working =
      arm([121, 111], e, h) + (face ? circle(h, 4, skin) : handle(h));
    art +=
      kind === "band"
        ? working + arm([79, 111], [65, 94], [82, 86])
        : mirror(working);
    return (
      art +
      circle([100, 98], 4, skin) +
      circle([100, 111], 13, skin) +
      circle([100, 113], 12, ink)
    );
  }
  function seat() {
    return (
      line([65, 123], [65, 164], 7, metal) +
      line([41, 122], [90, 122], 8) +
      leg([68, 109], [110, 119], [111, 161], [126, 165])
    );
  }
  function machine(i, press) {
    const [e, h] = (
      press
        ? [
            [
              [49, 83],
              [77, 78],
            ],
            [
              [75, 85],
              [101, 73],
            ],
            [
              [94, 66],
              [121, 70],
            ],
          ]
        : [
            [
              [94, 67],
              [121, 75],
            ],
            [
              [73, 86],
              [100, 80],
            ],
            [
              [55, 85],
              [82, 83],
            ],
          ]
    )[i];
    const base = [press ? 139 : 163, 156];
    const support = press
      ? line([47, 122], [47, 34], 8)
      : line([91, 81], [110, 151], 6, metal) + line([86, 60], [88, 86], 7);
    return (
      floor(169) +
      support +
      line([59, 160], [175, 160], 6, metal) +
      line(base, h, 6, metal) +
      pulley(base) +
      seat() +
      sideBody([68, 109], [66, 60], [65, 37]) +
      arm([66, 60], e, h) +
      handle(h)
    );
  }
  function seatedCable(i) {
    const s = [
        [66, 61],
        [60, 61],
        [54, 61],
      ][i],
      e = [
        [92, 73],
        [71, 87],
        [50, 88],
      ][i],
      h = [
        [118, 85],
        [99, 90],
        [78, 92],
      ][i];
    return (
      floor(164) +
      line([28, 126], [115, 126], 8) +
      line([55, 126], [55, 160], 6, metal) +
      line([146, 132], [159, 102], 6) +
      line([185, 44], [185, 160], 7, metal) +
      leg([60, 112], [102, 102], [142, 118], [152, 104]) +
      sideBody([60, 112], s, [s[0], 38]) +
      line([185, 88], h, 2, ink) +
      pulley([185, 88]) +
      arm(s, e, h) +
      handle(h)
    );
  }
  function pulldown(i) {
    const e = [
        [133, 62],
        [146, 86],
        [131, 113],
      ][i],
      h = [
        [145, 36],
        [145, 58],
        [145, 89],
      ][i];
    return (
      line([164, 10], [164, 190], 6, metal) +
      line([100, 10], [164, 10], 6, metal) +
      pulley([100, 10]) +
      frontBody(86, true) +
      line([77, 134], [123, 134], 11) +
      mirror(arm([117, 86], e, h)) +
      line([100, 10], [100, h[1]], 2, metal) +
      line([49, h[1]], [151, h[1]], 5, ink) +
      mirror(circle(h, 5, skin))
    );
  }
  function benchRow(i) {
    const e = [
        [122, 78],
        [101, 68],
        [95, 43],
      ][i],
      h = [
        [122, 105],
        [102, 95],
        [95, 71],
      ][i];
    return (
      floor(156) +
      line([26, 107], [168, 107], 8) +
      line([35, 107], [35, 152], 6, metal) +
      line([146, 107], [146, 152], 6, metal) +
      leg([69, 55], [81, 97], [40, 99], [29, 92]) +
      arm([124, 49], [137, 76], [147, 101]) +
      leg([69, 55], [59, 99], [51, 149], [68, 152]) +
      sideBody([69, 55], [122, 50], [144, 53], 85) +
      arm([122, 50], e, h) +
      dumbbell(h)
    );
  }
  function inverted(i) {
    // The bar and heels stay fixed while the trunk rises.
    const [knee, hip, s, e, head] = [
        [
          [55, 129],
          [95, 120],
          [145, 109],
          [126, 87],
          [166, 104],
        ],
        [
          [52, 122],
          [90, 106],
          [137, 86],
          [109, 87],
          [157, 77],
        ],
        [
          [47, 116],
          [80, 94],
          [122, 63],
          [97, 83],
          [141, 50],
        ],
      ][i],
      h = [111, 60];
    return (
      floor(144) +
      line([111, 20], [111, 141], 7, metal) +
      line([92, 141], [130, 141], 6, metal) +
      leg(hip, knee, [17, 138], [15, 124]) +
      sideBody(hip, s, head, [-102, -113, -125][i]) +
      arm(s, e, h) +
      handle(h)
    );
  }
  function frontRaise(i, cable) {
    const e = [
        [92, 77],
        [103, 68],
        [111, 51],
      ][i],
      h = [
        [97, 104],
        [125, 86],
        [139, 56],
      ][i];
    return (
      floor(189) +
      (cable
        ? line([20, 62], [20, 186], 6, metal) +
          pulley([20, 166]) +
          line([20, 166], h, 2, ink)
        : "") +
      leg([83, 101], [86, 141], [81, 182], [95, 186]) +
      sideBody([83, 101], [83, 51], [83, 28]) +
      arm([83, 51], e, h) +
      (cable ? handle(h) : dumbbell(h, 75))
    );
  }
  function shoulderPress(i) {
    const e = [
        [140, 98],
        [141, 71],
        [123, 48],
      ][i],
      h = [
        [140, 70],
        [136, 43],
        [127, 20],
      ][i];
    return frontBody(75) + mirror(arm([118, 75], e, h) + dumbbell(h));
  }
  function lateral(i, kind) {
    const machine = kind === "machine",
      one = kind === "band" || kind === "cable";
    const e = [
      [125, 78],
      [139, 68],
      [146, 52],
    ][i];
    const h = (
      machine
        ? [
            [129, 64],
            [141, 54],
            [146, 38],
          ]
        : one
          ? [
              [116, 104],
              [157, 89],
              [173, 58],
            ]
          : [
              [131, 105],
              [157, 89],
              [173, 58],
            ]
    )[i];
    let art = frontBody(51, machine);
    if (one) {
      const support = kind === "band" ? handle([21, 172]) : pulley([21, 172]);
      art +=
        arm([82, 51], [75, 78], [76, 104]) +
        line([21, kind === "band" ? 145 : 65], [21, 186], 6, metal) +
        line(
          [21, 172],
          h,
          kind === "band" ? 3.4 : 2,
          kind === "band" ? band : ink,
        ) +
        support;
    }
    const pad = machine
      ? line([117, 51], point(e, 5, 5), 10, metal) +
        circle(point(e, 5, 5), 7, plate)
      : "";
    const moving =
      pad +
      arm([118, 51], e, h) +
      (kind === "dumbbell" ? handle(h) : circle(h, 4, ink));
    return art + (one ? moving : mirror(moving));
  }
  const views = {
    "dumbbell-chest-press": ["9 25 182 147", (i) => flatBench(i, false)],
    "dumbbell-incline-press": ["15 8 170 170", inclined],
    "machine-chest-fly": ["7 35 186 121", (i) => overhead(i, "fly")],
    "dumbbell-chest-fly": ["9 25 182 147", (i) => flatBench(i, true)],
    "machine-chest-press": ["22 12 156 165", (i) => machine(i, true)],
    "resistance-band-chest-fly": ["46 30 157 150", (i) => overhead(i, "band")],
    "cable-close-grip-seated-row": ["12 12 187 160", seatedCable],
    "lat-pulldown-with-pronated-grip": ["22 0 155 201", pulldown],
    "dumbbell-row": ["5 19 190 147", benchRow],
    "seated-machine-row": ["22 12 162 169", (i) => machine(i, false)],
    "inverted-row": ["0 8 200 149", inverted],
    "dumbbell-front-raise": ["18 0 157 200", (i) => frontRaise(i, false)],
    "cable-front-raise": ["0 0 160 200", (i) => frontRaise(i, true)],
    "dumbbell-shoulder-press": ["20 0 160 225", shoulderPress],
    "dumbbell-lateral-raise": ["0 0 200 200", (i) => lateral(i, "dumbbell")],
    "cable-lateral-raise": ["0 0 190 200", (i) => lateral(i, "cable")],
    "resistance-band-lateral-raise": ["0 0 190 200", (i) => lateral(i, "band")],
    "machine-lateral-raise": ["9 0 182 168", (i) => lateral(i, "machine")],
    "face-pull": ["23 0 154 148", (i) => overhead(i, "face")],
  };
  function draw(id, i) {
    const [view, render] = views[id];
    return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="${view}">${render(i)}</svg>`;
  }
  (window.StriveAtlasModules ||= []).push({ guides, draw });
})();
