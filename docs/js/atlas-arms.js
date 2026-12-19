// Polish cues and three independent poses per movement. Each source link
// describes the selected variation. Angles in these diagrams are illustrative.
(() => {
  "use strict";
  function guide(id, name, variant, aliases, labels, cues, back, check) {
    return {
      id,
      name,
      variant,
      aliases,
      labels,
      cues,
      back,
      check,
      source: ["StrengthLog", "https://www.strengthlog.com/" + id + "/"],
    };
  }
  const guides = [
    guide(
      "reverse-dumbbell-flyes",
      "Odwrotne rozpiętki z hantlami",
      "W opadzie tułowia",
      ["bent over dumbbell reverse fly", "reverse dumbbell fly"],
      ["Opad", "Rozłożenie ramion", "Zatrzymanie"],
      [
        "Ugnij lekko kolana i cofnij biodra. Pochyl tułów, utrzymując go stabilnie. Pozwól hantlom zwisać pod barkami.",
        "Rozłóż ręce szerokim łukiem. Prowadź łokcie na boki, utrzymując ich niewielkie ugięcie.",
        "Zatrzymaj ruch, gdy ramiona zbliżą się do linii tułowia lub wcześniej, jeśli dalej musisz unieść klatkę.",
      ],
      "Zbliż hantle pod barkami po tym samym łuku. Utrzymaj opad do końca serii.",
      "Jeśli uginasz łokcie coraz mocniej i przyciągasz ciężar do żeber, ruch zaczyna przypominać wiosłowanie. Spróbuj lżejszych hantli.",
    ),
    guide(
      "reverse-machine-fly",
      "Odwrotne rozpiętki na maszynie",
      "Klatka na oparciu • widok z góry",
      ["reverse pec deck", "reverse machine flyes"],
      ["Regulacja", "Otwieranie", "Szeroko"],
      [
        "Usiądź przodem do oparcia. Ustaw siedzisko tak, aby uchwyty były mniej więcej na wysokości barków. Oprzyj klatkę i postaw stopy na podłożu.",
        "Z lekko ugiętymi łokciami rozsuń uchwyty, prowadząc ręce po łuku na boki.",
        "Zakończ, kiedy ramiona są mniej więcej w linii barków i wciąż możesz utrzymać klatkę na poduszce.",
      ],
      "Powoli pozwól uchwytom wrócić przed klatkę. Wyhamuj ruch przed zetknięciem płytek stosu.",
      "Nie nadrabiaj zakresu odchylaniem tułowia. Jeżeli uchwyty są poza wygodnym zasięgiem, zmień ich pozycję początkową.",
    ),
    guide(
      "band-pull-apart",
      "Rozciąganie gumy przed klatką",
      "W staniu • widok z góry",
      ["band pull aparts", "resistance band pull apart"],
      ["Chwyt", "Rozciągnięcie", "Przed klatką"],
      [
        "Sprawdź, czy guma jest cała. Chwyć ją oburącz przed sobą na wysokości klatki, z rękami prawie prostymi.",
        "Rozsuwaj dłonie na boki, zbliżając środek gumy do klatki. Utrzymaj podobne ugięcie obu łokci.",
        "Zatrzymaj, gdy ręce znajdą się po bokach lub gdy dalsze rozciąganie wymagałoby odchylenia tułowia.",
      ],
      "Zbliżaj dłonie przed sobą, stopniowo zmniejszając napięcie gumy. Zachowaj pewny chwyt.",
      "Jeśli musisz wysuwać głowę lub unosić barki do uszu, zwiększ odległość między punktami chwytu na gumie albo wybierz słabszą gumę.",
    ),
    guide(
      "barbell-shrug",
      "Szrugsy ze sztangą",
      "Stojąc • sztanga z przodu",
      ["barbell shrugs", "wznosy barków ze sztangą"],
      ["Gryf przy udach", "Barki w górę", "Szczyt"],
      [
        "Stań stabilnie. Obejmij gryf nachwytem nieco szerzej niż biodra. Trzymaj sztangę przed udami na wyprostowanych rękach.",
        "Unieś oba barki pionowo w stronę uszu. Pozwól, by sztanga przesunęła się w górę blisko ciała.",
        "Zatrzymaj barki w najwyższej wygodnej pozycji. Głowę utrzymaj nad tułowiem, a łokcie proste.",
      ],
      "Opuść barki pod kontrolą. Zatrzymaj sztangę przed udami i zacznij kolejny ruch bez odbicia.",
      "Nie zataczaj kół barkami. Jeśli sztanga rusza dzięki wybiciu z kolan, zmniejsz ciężar.",
    ),
    guide(
      "dumbbell-shrug",
      "Szrugsy z hantlami",
      "Stojąc • ciężar po bokach",
      ["dumbbell shrugs", "wznosy barków z hantlami"],
      ["Hantle po bokach", "Uniesienie", "Oba barki wysoko"],
      [
        "Trzymaj hantle przy udach z dłońmi skierowanymi do środka. Stań równo na obu stopach i rozluźnij łokcie.",
        "Unieś barki jednocześnie, pozwalając hantlom przesunąć się wzdłuż boków tułowia. Zachowaj długość ramion.",
        "Zatrzymaj się na moment u góry. Sprawdź, czy wciąż patrzysz przed siebie i nie pochylasz się na jedną stronę.",
      ],
      "Opuść oba hantle w tym samym tempie, aż barki wrócą do pozycji wyjściowej.",
      "Nie unoś hantli przez zginanie łokci. Dobierz ciężar, przy którym dłonie utrzymują pewny chwyt od początku do końca.",
    ),
    guide(
      "barbell-curl",
      "Uginanie ramion ze sztangą",
      "Stojąc • podchwyt",
      ["barbell biceps curl", "standing barbell curl"],
      ["Podchwyt", "Gryf po łuku", "Ugięte łokcie"],
      [
        "Chwyć sztangę podchwytem mniej więcej na szerokość barków. Stań prosto z gryfem przed udami i łokciami przy bokach.",
        "Zginaj łokcie, unosząc sztangę po łuku przed tułowiem. Prowadź nadgarstki w linii przedramion.",
        "Zatrzymaj gryf w pobliżu górnej części klatki, gdy dalsze unoszenie wymagałoby kołysania ciałem.",
      ],
      "Stopniowo prostuj łokcie. Opuść gryf do pozycji przed udami i wyhamuj go przed następnym powtórzeniem.",
      "Nie cofaj łokci, żeby rozpędzić ciężar. Niewielki ruch łokci w przód przy końcu ugięcia jest dopuszczalny.",
    ),
    guide(
      "dumbbell-curl",
      "Uginanie ramion z hantlami",
      "Oburącz • stały podchwyt",
      ["dumbbell biceps curl", "standing dumbbell curl"],
      ["Dłonie w przód", "Zgięcie łokci", "Przy barkach"],
      [
        "Stań z hantlami po bokach. Ustaw wnętrza dłoni do przodu, a łokcie blisko tułowia.",
        "Unoś oba hantle jednocześnie. W połowie ruchu dłonie są skierowane ku górze. Utrzymaj nadgarstki w linii przedramion.",
        "Zbliż hantle do barków w zakresie, w którym łokcie pozostają blisko boków i nie musisz odchylać tułowia.",
      ],
      "Opuść hantle wspólnie aż do wygodnego wyprostu łokci. Wnętrza dłoni ponownie skieruj w przód.",
      "Obserwuj, czy jedna ręka nie wyprzedza drugiej. Jeśli ciężary kołyszą się przy udach, zwolnij opuszczanie.",
    ),
    guide(
      "hammer-curl",
      "Uginanie młotkowe z hantlami",
      "Stojąc • chwyt neutralny",
      ["dumbbell hammer curl", "hammer curls"],
      ["Dłonie do środka", "Kciuki prowadzą", "Przy barkach"],
      [
        "Stań prosto z hantlami po bokach. Wnętrza dłoni skieruj ku udom, a kciuki do przodu.",
        "Zginaj łokcie, prowadząc hantle w stronę barków. Gdy przedramiona osiągną poziom, kciuki wskazują w górę.",
        "Zatrzymaj ciężary blisko barków. Utrzymaj ten sam chwyt i nie cofaj łokci.",
      ],
      "Powoli rozprostuj ręce, aż hantle wrócą obok ud. Przez cały ruch zachowaj neutralny chwyt.",
      "Unikaj skręcania dłoni w podchwyt i odchylania nadgarstków w stronę kciuków. Zmniejsz ciężar, jeśli tracisz chwyt.",
    ),
    guide(
      "resistance-band-curl",
      "Uginanie ramion z gumą",
      "Guma pod stopami",
      ["band biceps curl", "resistance band bicep curl"],
      ["Mocowanie", "Napięcie gumy", "Góra ruchu"],
      [
        "Stań obiema stopami na środku nieuszkodzonej gumy. Złap końce na równej długości, podchwytem. Ustaw łokcie przy bokach.",
        "Zginaj łokcie i unoś dłonie w kierunku barków. Utrzymaj całe stopy na gumie oraz nieruchomy tułów.",
        "Wyhamuj dłonie przy barkach w zakresie, w którym rosnący opór nie zmusza do odchylania się.",
      ],
      "Stopniowo prostuj łokcie, hamując gumę aż do pozycji początkowej. Dopiero po rozluźnieniu gumy wyjdź z niej.",
      "Przed serią sprawdź, czy guma nie wyślizguje się spod butów. Nie puszczaj napiętych końców.",
    ),
    guide(
      "machine-bicep-curl",
      "Uginanie ramion na maszynie",
      "Siedząc • ramiona na poduszce",
      ["machine biceps curl", "machine preacher curl"],
      ["Oś łokcia", "Przyciąganie", "Ugięcie"],
      [
        "Dopasuj siedzisko, aby ramiona opierały się o poduszkę, a łokcie wypadały na wysokości osi obrotu maszyny. Złap uchwyty podchwytem.",
        "Ugnij łokcie i prowadź uchwyty po torze maszyny. Zachowaj kontakt tyłu ramion z poduszką.",
        "Zbliż uchwyty do barków w wygodnym zakresie. Stopy i tułów pozostają na miejscu.",
      ],
      "Powoli prostuj łokcie. Zatrzymaj ruch przed odłożeniem stosu między powtórzeniami.",
      "Jeśli łokcie zsuwają się z poduszki, sprawdź ustawienie siedziska. Unikaj szarpnięcia z dolnej pozycji.",
    ),
    guide(
      "tricep-pushdown-with-bar",
      "Prostowanie ramion z drążkiem wyciągu",
      "Wyciąg górny • nachwyt",
      ["triceps pushdown with bar", "straight bar triceps pushdown"],
      ["Drążek przy klatce", "Nacisk w dół", "Przy udach"],
      [
        "Stań przodem do górnego wyciągu. Chwyć drążek nachwytem i ustaw go przed klatką. Zbliż ugięte łokcie do tułowia.",
        "Prostuj łokcie, prowadząc drążek w dół po łuku. Utrzymuj ramiona przy bokach i stabilny tułów.",
        "Doprowadź drążek w okolice ud do wygodnego wyprostu łokci. Zachowaj proste nadgarstki.",
      ],
      "Pozwól lince unosić drążek, stopniowo zginając łokcie. Wyhamuj przed klatką, zanim ramiona zaczną się przesuwać.",
      "Nie dociskaj drążka ciężarem całego ciała. Jeśli barki opadają z każdym powtórzeniem, zmniejsz obciążenie.",
    ),
    guide(
      "dumbbell-standing-triceps-extension",
      "Prostowanie ramion z hantlem nad głową",
      "Stojąc • jednorącz",
      ["standing single arm dumbbell triceps extension"],
      ["Nad barkiem", "Za głowę", "Dół ruchu"],
      [
        "Stań stabilnie. Unieś lekki hantel jedną ręką nad bark. Ustaw ramię blisko głowy, bez wymuszania kontaktu z uchem.",
        "Zginaj łokieć, opuszczając hantel za głowę. Staraj się zachować ustawienie ramienia i nie przesuwać głowy.",
        "Zakończ opuszczanie, gdy dalszy ruch wymagałby wygięcia tułowia lub zmiany położenia ramienia.",
      ],
      "Wyprostuj łokieć, prowadząc ciężar nad bark. Po serii bezpiecznie opuść hantel, w razie potrzeby pomagając drugą ręką. Zmień stronę.",
      "Sprawdź, czy hantel omija głowę. Jeśli trudno utrzymać ramię w górze, wybierz lżejszy ciężar lub wariant na wyciągu.",
    ),
    guide(
      "barbell-lying-triceps-extension",
      "Wyciskanie francuskie sztangi leżąc",
      "Ławka pozioma • gryf za głowę",
      ["lying barbell triceps extension", "barbell skull crusher"],
      ["Nad barkami", "Zgięcie łokci", "Za głową"],
      [
        "Połóż się na plecach z głową podpartą przy końcu ławki. Oprzyj stopy o podłoże. Chwyć gryf na szerokość barków i unieś go nad sobą.",
        "Zginaj łokcie, prowadząc gryf po łuku ponad czołem w kierunku za głowę. Zachowaj podobny rozstaw łokci.",
        "Zatrzymaj ciężar za głową w wygodnym zakresie. Głowa i plecy pozostają na ławce.",
      ],
      "Prostuj łokcie i wróć po tym samym torze nad barki. Wyhamuj gryf w górnej pozycji.",
      "Zacznij lekkim gryfem, sprawdź wolne miejsce za ławką i zaplanuj odłożenie sztangi. Przy odbieraniu ciężaru poproś o pomoc.",
    ),
    guide(
      "close-grip-push-up",
      "Pompka z wąskim ustawieniem dłoni",
      "Dłonie na szerokość barków",
      ["close grip pushup", "close grip push ups"],
      ["Podpór", "Łokcie w tył", "Tuż nad podłożem"],
      [
        "Oprzyj dłonie pod barkami na ich szerokość. Wyprostuj nogi, oprzyj palce stóp i utrzymaj głowę, tułów oraz biodra w jednej linii.",
        "Uginaj łokcie, prowadząc je w tył blisko tułowia. Klatka i biodra zbliżają się do podłoża razem.",
        "Opuść klatkę tak nisko, jak pozwala kontrola ustawienia ciała. Zatrzymaj się, zanim biodra lub głowa zaczną opadać osobno.",
      ],
      "Odepchnij podłoże dłońmi do wyprostu łokci. Unieś klatkę i biodra w tym samym tempie.",
      "Nie musisz łączyć dłoni. Jeśli nie utrzymujesz linii tułowia, spróbuj oprzeć dłonie na stabilnym podwyższeniu.",
    ),
    guide(
      "barbell-wrist-curl",
      "Zginanie nadgarstków ze sztangą",
      "Podchwyt • oparcie przedramion",
      ["barbell wrist curls", "seated barbell wrist curl"],
      ["Opuszczone dłonie", "Poziom", "Zgięcie nadgarstków"],
      [
        "Chwyć lekki gryf podchwytem. Oprzyj oba przedramiona na ławce, a dłonie wysuń poza krawędź. Pozwól nadgarstkom wygodnie odchylić się w dół.",
        "Utrzymując pewny chwyt, unieś dłonie do linii przedramion. Sprawdź, czy obie strony gryfu poruszają się razem.",
        "Zegnij nadgarstki dalej ku sobie do wygodnej wysokości. Przedramiona nadal leżą na ławce.",
      ],
      "Powoli opuść gryf do wygodnego wyprostu nadgarstków. Zachowaj kontrolę nad gryfem także w dolnej pozycji.",
      "Jeżeli do uniesienia sztangi musisz oderwać łokcie, zmniejsz obciążenie. Nie wymuszaj końca zakresu ciężarem gryfu.",
    ),
    guide(
      "dumbbell-wrist-curl",
      "Zginanie nadgarstków z hantlami",
      "Podchwyt • jednorącz na ławce",
      ["seated dumbbell wrist curl", "dumbbell wrist curls"],
      ["Oparcie", "Dłoń w linii", "Zgięcie dłoni"],
      [
        "Oprzyj przedramię na ławce, z wnętrzem dłoni do góry. Chwyć lekki hantel. Opuść dłoń poza krawędzią ławki do wygodnej pozycji.",
        "Unieś hantel ruchem nadgarstka do poziomu przedramienia. Utrzymuj nieruchomy łokieć.",
        "Zbliż wnętrze dłoni do przedramienia bez obracania całej ręki. Wyhamuj hantel, gdy kończy się wygodny zakres.",
      ],
      "Opuść dłoń powoli poza krawędź. Zakończ serię, odłóż hantel i powtórz ćwiczenie drugą ręką.",
      "Sprawdź, czy hantel nie uderza o ławkę. Jeśli ciężar przechyla się na bok lub wysuwa z palców, użyj lżejszego.",
    ),
    guide(
      "farmers-walk",
      "Spacer farmera z hantlami",
      "Dwa hantle • marsz na czas",
      ["dumbbell farmer carry", "dumbbell farmers walk"],
      ["Podejście", "Podniesienie", "Marsz"],
      [
        "Przygotuj wolną trasę i stań między hantlami. Ugnij kolana, cofnij biodra i pewnie obejmij uchwyty.",
        "Wyprostuj biodra i kolana, unosząc oba hantle razem. Stań prosto z ciężarami po bokach, ręce pozostaw długie.",
        "Patrz przed siebie, oddychaj i rusz krótkimi krokami. Utrzymuj równy rytm, ograniczając kołysanie hantli.",
      ],
      "Zatrzymaj się na stabilnym podłożu. Cofnij biodra, ugnij kolana i odstaw oba hantle pod kontrolą.",
      "Zakończ marsz, zanim stracisz chwyt. Jeżeli ciężary uderzają o nogi lub tułów przechyla się na bok, skróć odcinek albo zmniejsz obciążenie.",
    ),
  ];

  const ink = "#19394a",
    green = "#138375",
    shade = "#095e54",
    skin = "#ca845f",
    orange = "#d75429",
    grey = "#73958c";
  const line = (a, b, w, c) =>
    `<path d="M${a}L${b}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  const circle = ([x, y], r, c) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const dot = (p) => circle(p, 4.4, "#fff") + circle(p, 2.7, orange);
  const rotate = (p, a, body) =>
    `<g transform="translate(${p}) rotate(${a})">${body}</g>`;
  const svg = (view, body) =>
    `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="${view}">${body}</svg>`;
  const floor = (y) => line([16, y], [183, y], 1.6, "#a4bbb2");
  function plate(p, r = 10) {
    return (
      circle(p, r, orange) +
      circle(p, r - 2, "#f38149") +
      circle(p, 4, ink) +
      circle(p, 1.9, "white")
    );
  }
  function db(p, angle = 0) {
    return rotate(
      p,
      angle,
      line([-10, 0], [10, 0], 4, ink) +
        line([-10, -6], [-10, 6], 6, orange) +
        line([10, -6], [10, 6], 6, orange),
    );
  }
  function head(p, a = 0) {
    return rotate(
      p,
      a,
      `<path d="M-9 0Q-10 -12 1 -11Q9 -11 9 -3L12 2L9 3L8 9Q1 12 -6 6Z" fill="${skin}"/><path d="M-7 6Q-15 -11 -2 -12Q7 -14 10 -7L2 -5L-2 0L-5 -1Z" fill="${ink}"/>`,
    );
  }
  function torso(h, s, hp, a = 0) {
    return (
      line(s, hp, 10, skin) +
      head(hp, a) +
      line(h, s, 23, green) +
      circle(s, 13, green) +
      circle(h, 11, ink)
    );
  }
  function arm(s, e, p, joint = true) {
    const mid = [(s[0] + e[0]) / 2, (s[1] + e[1]) / 2];
    return (
      line(s, e, 11, skin) +
      line(e, p, 8, skin) +
      line(s, mid, 14, shade) +
      circle(p, 5, skin) +
      (joint ? dot(e) : "")
    );
  }
  function leg(h, k, a, shoe = true) {
    return (
      line(h, k, 17, ink) +
      line(k, a, 10, ink) +
      (shoe ? line([a[0] - 1, a[1] + 3], [a[0] + 14, a[1] + 4], 7, ink) : "")
    );
  }
  const both = (fn) => [-1, 1].map(fn).join("");

  // Horizontal abduction. Show the machine levers and band from overhead,
  // but face the viewer in the hinged dumbbell variation.
  function fly(id, i) {
    const hinged = id === "reverse-dumbbell-flyes",
      machine = id === "reverse-machine-fly";
    const [ex, ey, hx, hy] = [
      [15, 33, 12, 65],
      [41, 26, 57, 54],
      [53, 0, 84, hinged ? 7 : 16],
    ][i];
    const y = hinged ? 69 : 44;
    const hand = (d) => [100 + hx * d, y + hy];
    let art = "";
    if (hinged) {
      art +=
        floor(170) +
        both(
          (d) =>
            line([100 + 10 * d, 55], [100 + 17 * d, 113], 16, ink) +
            line([100 + 17 * d, 113], [100 + 18 * d, 164], 9, ink) +
            line([100 + 18 * d, 166], [100 + 25 * d, 166], 7, ink),
        );
      art += line([100, 50], [100, 69], 31, green);
    } else if (machine) {
      art +=
        line([100, 128], [100, 65], 7, grey) +
        line([85, 65], [115, 65], 9, ink);
      art += both(
        (d) =>
          line([100 + d * 13, 130], hand(d), 5, grey) +
          circle([100 + d * 13, 130], 7, ink),
      );
    }
    art += line([80, y], [120, y], 24, green);
    art += both((d) =>
      arm([100 + d * 20, y], [100 + d * ex, y + ey], hand(d), false),
    );
    art += circle([100, y + 2], 13, skin) + circle([100, y - 1], 12, ink);
    if (!hinged && !machine) art += line(hand(-1), hand(1), 4, orange);
    art += both(
      (d) =>
        dot([100 + d * 20, y]) +
        (hinged
          ? db(hand(d), i === 0 ? 90 : 0)
          : machine
            ? plate(hand(d), 7)
            : circle(hand(d), 5.4, skin)),
    );
    return svg(hinged ? "-4 23 208 156" : "0 17 200 126", art);
  }
  function shrug(id, i) {
    const y = 54 - 6 * i,
      dumbbells = id === "dumbbell-shrug";
    let art =
      both((d) => line([100 + 10 * d, 104], [100 + 13 * d, 154], 19, ink)) +
      line([100, 52], [100, 104], 37, green);
    art +=
      line([100, 48], [100, 29], 13, skin) +
      circle([100, 24], 12, skin) +
      line([91, 16], [109, 16], 9, ink);
    art += both(
      (d) =>
        line([100, 52], [100 + 23 * d, y], 18, green) +
        arm(
          [100 + 23 * d, y],
          [100 + 29 * d, y + 34],
          [100 + 30 * d, y + 68],
          false,
        ) +
        dot([100 + 23 * d, y]),
    );
    if (dumbbells) art += both((d) => plate([100 + 30 * d, y + 68]));
    else
      art +=
        line([34, y + 68], [166, y + 68], 5, ink) +
        both(
          (d) =>
            line([100 + 57 * d, y + 55], [100 + 57 * d, y + 81], 9, orange) +
            circle([100 + 30 * d, y + 68], 5, skin),
        );
    return svg("18 0 164 148", art);
  }
  function standing(id, i) {
    const cable = id === "tricep-pushdown-with-bar",
      overhead = id === "dumbbell-standing-triceps-extension",
      band = id === "resistance-band-curl";
    const hip = [84, 125],
      s = cable ? [95, 70] : [84, 70];
    const e = overhead ? [85, 37] : cable ? [98, 103] : [87, 103];
    const p = (
      overhead
        ? [
            [85, 4],
            [53, 25],
            [57, 54],
          ]
        : cable
          ? [
              [114, 75],
              [131, 103],
              [107, 135],
            ]
          : [
              [94, 135],
              [120, 103],
              [103, 74],
            ]
    )[i];
    let art =
      floor(216) +
      leg(hip, [86, 167], [83, 208]) +
      torso(hip, s, [s[0] + 3, 47]);
    if (cable)
      art +=
        line([161, 211], [161, 19], 7, grey) +
        line([161, 19], [141, 19], 7, grey) +
        line([141, 19], p, 2.4, ink) +
        plate([141, 19], 9);
    if (band) art += line([91, 215], p, 3.8, orange);
    art += arm(s, e, p);
    if (band) art += circle(p, 5, skin);
    else if (cable) art += plate(p, 7);
    else if (id === "hammer-curl") art += db(p, [-12, -90, -145][i]);
    else if (overhead) art += db(p, [90, 20, -28][i]);
    else art += plate(p, id === "barbell-curl" ? 13 : 9);
    const view = overhead
      ? "22 -17 118 160"
      : band
        ? "25 21 148 206"
        : cable
          ? "47 0 131 166"
          : "32 20 126 147";
    return svg(view, art);
  }
  function machineCurl(i) {
    const hip = [58, 134],
      s = [70, 80],
      e = [93, 104],
      p = [
        [119, 126],
        [115, 80],
        [90, 71],
      ][i];
    let art =
      floor(187) +
      line([48, 147], [76, 147], 8, ink) +
      line([61, 147], [61, 184], 5, grey);
    art += leg(hip, [102, 139], [104, 179]) + torso(hip, s, [76, 57]);
    art +=
      line([134, 184], [94, 115], 7, grey) +
      line([73, 94], [97, 119], 11, ink) +
      line(e, p, 13, grey);
    return svg("29 34 134 165", art + arm(s, e, p) + plate(p, 7));
  }
  function lying(i) {
    const hip = [137, 115],
      s = [84, 115],
      e = [
        [84, 82],
        [73, 84],
        [62, 90],
      ][i],
      p = [
        [84, 48],
        [46, 64],
        [32, 104],
      ][i];
    let art =
      floor(173) +
      line([45, 130], [148, 130], 7, ink) +
      line([55, 133], [55, 170], 6, grey) +
      line([136, 133], [136, 170], 6, grey);
    art +=
      leg(hip, [175, 120], [167, 165]) +
      torso(hip, s, [61, 115], -90) +
      arm(s, e, p) +
      plate(p, 12);
    return svg("6 25 193 159", art);
  }
  function push(i) {
    const hip = [
        [98, 90],
        [101, 105],
        [104, 121],
      ][i],
      s = [
        [146, 75],
        [151, 97],
        [156, 119],
      ][i],
      e = [
        [146, 103],
        [124, 105],
        [132, 102],
      ][i],
      p = [146, 131];
    const hp = [s[0] + 22, s[1] - [6, 4, 1][i]];
    let art =
      floor(135) +
      line([19, 116], hip, 13, ink) +
      line([19, 116], [25, 131], 8, ink) +
      torso(hip, s, hp, 90) +
      arm(s, e, p) +
      line(p, [157, 132], 6, skin);
    return svg("3 51 194 104", art);
  }
  function wrist(id, i) {
    const bar = id === "barbell-wrist-curl",
      wrist = [112, 83],
      p = [
        [139, 105],
        [147, 83],
        [139, 61],
      ][i];
    let art =
      line([29, 99], [105, 99], 10, ink) + line([48, 100], [48, 136], 6, grey);
    art +=
      line([29, 32], [44, 81], 23, skin) +
      line([29, 32], [35, 52], 27, green) +
      line([44, 81], [74, 82], 23, skin) +
      line([72, 82], wrist, 18, skin) +
      line(wrist, p, 15, skin) +
      dot(wrist);
    art += plate(p, bar ? 18 : 12);
    return svg("5 9 174 130", art);
  }
  function carry(i) {
    const h = [
        [57, 153],
        [93, 103],
        [111, 106],
      ][i],
      s = [
        [111, 139],
        [93, 48],
        [114, 51],
      ][i],
      p = [
        [103, 203],
        [97, 112],
        [115, 115],
      ][i];
    const knee = [
        [105, 163],
        [94, 155],
        [133, 153],
      ][i],
      a = [
        [94, 205],
        [93, 205],
        [148, 205],
      ][i];
    const hp = [
      [134, 133],
      [95, 25],
      [118, 28],
    ][i];
    let art = floor(213);
    const backKnee = i === 2 ? [93, 155] : knee;
    const backAnkle = i === 2 ? [69, 196] : a;
    const backToe = i === 2 ? [81, 209] : [a[0] + 15, a[1] + 5];
    art +=
      leg(h, backKnee, backAnkle, false) +
      line(backAnkle, backToe, 7, ink);
    art +=
      leg(h, knee, a) +
      torso(h, s, hp, i === 0 ? 68 : 0) +
      arm(s, [(s[0] + p[0]) / 2, (s[1] + p[1]) / 2], p, false) +
      db(p);
    return svg("28 5 152 215", art);
  }
  function draw(id, i) {
    switch (id) {
      case "reverse-dumbbell-flyes":
      case "reverse-machine-fly":
      case "band-pull-apart":
        return fly(id, i);
      case "barbell-shrug":
      case "dumbbell-shrug":
        return shrug(id, i);
      case "machine-bicep-curl":
        return machineCurl(i);
      case "barbell-lying-triceps-extension":
        return lying(i);
      case "close-grip-push-up":
        return push(i);
      case "barbell-wrist-curl":
      case "dumbbell-wrist-curl":
        return wrist(id, i);
      case "farmers-walk":
        return carry(i);
      default:
        return standing(id, i);
    }
  }
  (window.StriveAtlasModules ||= []).push({ guides, draw });
})();
