(() => {
  "use strict";
  const guides = [
    {
      id: "plank",
      name: "Deska na przedramionach",
      variant: "Podpór przodem • na czas",
      aliases: ["forearm plank", "deska przodem"],
      labels: ["Oparcie", "Utrzymanie", "Zakończenie"],
      cues: [
        "Uklęknij. Oprzyj przedramiona równolegle, z łokciami pod barkami. Podwiń palce stóp.",
        "Odepchnij podłoże, wyprostuj nogi i unieś kolana. Utrzymuj głowę, tułów i nogi w jednej linii. Oddychaj swobodnie.",
        "Zakończ próbę, gdy tracisz ustawienie. Powoli oprzyj kolana, zanim rozluźnisz brzuch.",
      ],
      back: "Po oparciu kolan cofnij biodra i przejdź do klęku. Czas licz tylko podczas utrzymania pozycji.",
      check:
        "Jeśli lędźwie opadają lub biodra wędrują w górę, skróć próbę. Łatwiejszy wariant to deska z kolanami na macie.",
    },
    {
      id: "side-plank",
      name: "Deska bokiem",
      variant: "Podpór na przedramieniu • na czas",
      aliases: ["side bridge", "deska boczna"],
      labels: ["Ustawienie bokiem", "Utrzymanie", "Opuszczenie"],
      cues: [
        "Połóż się na boku. Ustaw łokieć pod barkiem, przedramię skieruj przed siebie. Wysuń górną stopę nieco przed dolną.",
        "Naciśnij przedramieniem i krawędziami stóp na matę. Unieś biodra do linii barki–stopy. Ustaw barki jeden nad drugim i oddychaj.",
        "Gdy zaczynasz się obracać lub biodra opadają, zakończ próbę. Opuść bok miednicy na matę pod kontrolą.",
      ],
      back: "Zwolnij podporę dopiero po odłożeniu bioder. Zmień stronę i ustaw łokieć na nowo.",
      check:
        "Nie zapadaj się na barku. Jeśli trudno utrzymać tułów bez skręcania, skróć czas albo oprzyj się na ugiętych kolanach.",
    },
    {
      id: "crunch",
      name: "Spięcia brzucha",
      variant: "Leżenie tyłem • stopy na podłodze",
      aliases: ["crunches", "abdominal crunch", "spięcia brzucha w leżeniu"],
      labels: ["Pozycja na macie", "Uniesienie barków", "Krótkie spięcie"],
      cues: [
        "Połóż się na plecach, ugnij kolana i oprzyj stopy na macie. Skrzyżuj ręce na klatce piersiowej.",
        "Z wydechem zbliż dolne żebra do miednicy. Unieś głowę i barki razem z górną częścią tułowia.",
        "Zatrzymaj ruch, kiedy łopatki oderwą się od maty, a dół pleców nadal na niej spoczywa. Pozostaw miejsce między brodą a mostkiem.",
      ],
      back: "Na wdechu spokojnie rozwiń górną część pleców, aż barki i głowa znów spoczną na macie.",
      check:
        "Nie wykonuj pełnego siadu. Jeżeli ruch zaczyna się od szarpnięcia głową, zmniejsz zakres i zwolnij.",
    },
    {
      id: "dead-bugs",
      name: "Martwy robak",
      variant: "Naprzemiennie • przeciwna ręka i noga",
      aliases: ["dead bug", "deadbug", "martwy robak na plecach"],
      labels: ["Kolana nad biodrami", "Ruch po przekątnej", "Granica kontroli"],
      cues: [
        "Połóż się na plecach. Wyciągnij ręce w górę. Ustaw uda pionowo, podudzia równolegle do maty. Utrzymaj kontakt lędźwi z podłożem.",
        "Powoli prostuj prawą nogę i jednocześnie opuszczaj lewą rękę za głowę. Drugą rękę i ugiętą nogę pozostaw w miejscu.",
        "Zatrzymaj kończyny, zanim plecy zaczną się odrywać lub miednica się obróci. Pięta i dłoń nie muszą dotykać maty.",
      ],
      back: "Wróć ręką i nogą razem do środka. Następnie wyprostuj lewą nogę i opuść prawą rękę.",
      check:
        "Oddychaj podczas ruchu. Jeśli tracisz ustawienie lędźwi, skróć dźwignię, pozostawiając kolano bardziej ugięte.",
    },
    {
      id: "cable-crunch",
      name: "Spięcia brzucha na wyciągu",
      variant: "Klęk przodem do wyciągu • lina",
      aliases: ["kneeling cable crunch", "allahy na wyciągu"],
      labels: ["Klęk", "Zgięcie tułowia", "Dolna pozycja"],
      cues: [
        "Zamocuj linę na górnym wyciągu. Uklęknij przodem do niego w takiej odległości, żeby linka była napięta. Trzymaj końce liny obok głowy.",
        "Z wydechem zbliżaj żebra do miednicy. Pozwól plecom stopniowo się zaokrąglić, a łokciom podążać za tułowiem.",
        "Zatrzymaj zgięcie, gdy dalszy ruch wymagałby cofnięcia bioder na pięty lub ściągnięcia liny ramionami.",
      ],
      back: "Powoli rozwiń tułów przeciw oporowi linki. Nie pozwól, aby stos gwałtownie pociągnął Cię w górę.",
      check:
        "Utrzymuj dłonie przy głowie bez naciskania na kark. Jeżeli pracują głównie ramiona, zmniejsz ciężar i ustabilizuj kąt w łokciach.",
    },
    {
      id: "back-extension",
      name: "Prostowanie grzbietu na ławce",
      variant: "Ławka skośna • ruch w biodrach",
      aliases: ["45 degree back extension", "wyprosty na ławce rzymskiej"],
      labels: ["Dopasowanie ławki", "Zgięcie bioder", "Dolny zakres"],
      cues: [
        "Ustaw poduszkę pod górną częścią ud, poniżej zgięcia bioder. Zabezpiecz stopy i oprzyj nogi o wałki. Skrzyżuj ręce na klatce.",
        "Pochyl tułów, zginając biodra nad krawędzią poduszki. Utrzymuj głowę w przedłużeniu pleców i stałe oparcie stóp.",
        "Zatrzymaj się, gdy czujesz rozciąganie tyłu ud lub dalsze opuszczanie wymagałoby zmiany ustawienia pleców.",
      ],
      back: "Wyprostuj biodra i wróć do linii nóg. Zatrzymaj tułów w tej linii, bez odchylania go dalej w tył.",
      check:
        "Jeśli poduszka uciska brzuch albo utrudnia ruch w biodrach, zejdź z ławki i popraw jej ustawienie. Unikaj rozpędu.",
    },
    {
      id: "floor-back-extension",
      name: "Wyprosty grzbietu na podłodze",
      variant: "Leżenie przodem • nogi na macie",
      aliases: ["prone trunk extension", "wyprosty tułowia w leżeniu przodem"],
      labels: ["Leżenie przodem", "Oderwanie klatki", "Krótka pauza"],
      cues: [
        "Połóż się na brzuchu. Rozłóż ramiona na wysokości barków, ugnij łokcie i skieruj wzrok w dół. Nogi pozostaw na macie.",
        "Unieś nieco głowę, barki i górną część klatki jako całość. Utrzymuj miednicę na podłożu i nie odpychaj się rękami.",
        "Zatrzymaj się na chwilę w wygodnym zakresie. Patrz nadal w stronę maty, tak aby szyja pozostawała przedłużeniem tułowia.",
      ],
      back: "Spokojnie opuść klatkę i głowę. Przed kolejnym powtórzeniem zatrzymaj ruch na macie.",
      check:
        "Wysokość uniesienia nie jest celem. Zmniejsz ruch, gdy musisz zadzierać brodę albo odrywać uda.",
    },
  ].map((g) => ({
    ...g,
    source: ["StrengthLog", "https://www.strengthlog.com/" + g.id + "/"],
  }));

  // Side elevations. Fixed support points and a separate far limb for the dead bug.
  const ink = "#19394a",
    green = "#138375",
    skin = "#ca845f",
    orange = "#db562a",
    far = "#749a99";
  const line = (pts, w, c) =>
    `<polyline points="${pts.join(" ")}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot = (p, r, c) =>
    `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}"/>`;
  const joint = (p) => dot(p, 4.7, "white") + dot(p, 3, orange);
  const arm = (s, e, h) =>
    line([s, e, h], 8, skin) +
    line([s, mid(s, e)], 11, "#0b625c") +
    dot(h, 4.7, skin);
  const leg = (p, k, a, f, c = ink) =>
    line([p, k], 16, c) + line([k, a], 10, c) + line([a, f], 7, c);
  const mid = (p, q) => p.map((x, j) => (x + q[j]) / 2);
  function torso(p, s, h, angle, waist = mid(p, s)) {
    return (
      line([s, h], 10, skin) +
      line([p, waist, s], 22, green) +
      dot(s, 12, green) +
      `<g transform="translate(${h}) rotate(${angle})">${dot([0, 0], 10, skin)}${dot([9, 2], 2.7, skin)}<path fill="${ink}" d="M-6 7 Q-18 -9 -4 -12 Q6 -14 10 -7 L2 -6 -3 1 -4 6Z"/></g>`
    );
  }
  function bridge(i, side) {
    const high = i === 1;
    const s = [178, side ? 63 : 78],
      h = [203, high ? s[1] - 7 : s[1] + 4],
      e = [178, 123];
    if (side) {
      const hip = high ? [112, 82] : i === 0 ? [124, 118] : [117, 106];
      const top = high ? [174, 41] : [163, 46];
      return (
        leg(hip, high ? [76, 93] : [77, 115], [32, 108], [40, 119], far) +
        leg(hip, high ? [71, 99] : [78, 119], [23, 119], [30, 124]) +
        arm(s, e, [192, 125]) +
        torso(hip, mid(s, top), h, high ? 75 : 115) +
        line([s, top], 17, green) +
        arm(top, high ? [139, 46] : [134, 67], high ? [114, 71] : [124, 101]) +
        joint(hip) +
        joint(e)
      );
    }
    const hip = high ? [110, 91] : i === 0 ? [128, 76] : [117, 91];
    const knee = high ? [69, 101] : [87, 120];
    return (
      leg(
        hip,
        knee,
        high ? [28, 110] : i === 0 ? [45, 106] : [42, 119],
        high ? [34, 125] : i === 0 ? [50, 125] : [29, 123],
      ) +
      torso(hip, s, h, high ? 79 : 90) +
      arm(s, e, [213, 124]) +
      joint(hip) +
      joint(knee)
    );
  }
  function supine(i, bug) {
    const p = [122, 115],
      s = bug
        ? [59, 115]
        : [
            [59, 115],
            [61, 103],
            [67, 90],
          ][i];
    const h = bug
      ? [34, 117]
      : [
          [34, 117],
          [37, 99],
          [46, 79],
        ][i];
    const base = torso(p, s, h, bug ? -90 : -90 + i * 13, [95, 114]);
    if (!bug)
      return (
        leg(p, [158, 77], [188, 122], [207, 124]) +
        base +
        arm(s, [89, s[1] - 16], [79, s[1] - 12]) +
        joint(s)
      );
    const k = [
        [122, 69],
        [157, 83],
        [168, 105],
      ][i],
      a = [
        [165, 69],
        [198, 96],
        [210, 104],
      ][i];
    return (
      leg(p, [122, 69], [165, 69], [171, 55], far) +
      line([s, [59, 49]], 8, far) +
      leg(p, k, a, [a[0] + 7, a[1] - 12]) +
      base +
      arm(
        s,
        [
          [59, 82],
          [35, 92],
          [27, 108],
        ][i],
        [
          [59, 49],
          [11, 69],
          [-5, 101],
        ][i],
      ) +
      joint(k)
    );
  }
  function cable(i) {
    const p = [91, 72],
      s = [
        [99, 17],
        [128, 29],
        [149, 61],
      ][i],
      h = [
        [109, -6],
        [151, 16],
        [171, 71],
      ][i];
    const hand = [
        [117, -3],
        [156, 23],
        [166, 79],
      ][i],
      elbow = [
        [129, 24],
        [158, 48],
        [140, 88],
      ][i];
    return (
      line(
        [
          [228, 123],
          [228, -43],
          [207, -43],
        ],
        6,
        far,
      ) +
      dot([207, -43], 10, ink) +
      dot([207, -43], 4, orange) +
      line([[202, -49], hand], 2, ink) +
      leg(p, [99, 120], [49, 121], [32, 124]) +
      torso(
        p,
        s,
        h,
        [20, 63, 131][i],
        [
          [91, 43],
          [100, 45],
          [116, 53],
        ][i],
      ) +
      arm(s, elbow, hand) +
      line([hand, [hand[0] + 6, hand[1] + 6]], 6, ink) +
      joint(p)
    );
  }
  function bench(i) {
    const p = [108, 56],
      s = [
        [155, 9],
        [174, 54],
        [149, 108],
      ][i],
      h = [
        [174, -9],
        [200, 54],
        [165, 128],
      ][i];
    return (
      line(
        [
          [15, 152],
          [147, 152],
        ],
        7,
        ink,
      ) +
      line(
        [
          [42, 150],
          [105, 72],
          [120, 150],
        ],
        7,
        far,
      ) +
      line(
        [
          [78, 99],
          [102, 75],
        ],
        19,
        ink,
      ) +
      line(
        [
          [24, 130],
          [48, 150],
        ],
        6,
        ink,
      ) +
      leg(p, [72, 91], [39, 126], [51, 141]) +
      dot([43, 111], 10, far) +
      dot([43, 111], 5, ink) +
      torso(p, s, h, [45, 90, 142][i]) +
      arm(
        s,
        [
          [150, 38],
          [153, 75],
          [122, 102],
        ][i],
        [
          [153, 24],
          [169, 65],
          [137, 100],
        ][i],
      ) +
      joint(p)
    );
  }
  function prone(i) {
    const p = [114, 116],
      s = [
        [177, 116],
        [176, 106],
        [175, 96],
      ][i],
      h = [
        [202, 116],
        [201, 103],
        [199, 88],
      ][i];
    return (
      leg(p, [69, 120], [27, 121], [12, 125]) +
      torso(p, s, h, 90 - i * 9) +
      arm(s, [s[0] - 10, s[1] + 7], [s[0] + 12, s[1] + 8]) +
      joint(s)
    );
  }
  function draw(id, i) {
    let art,
      box = "-14 -5 266 148",
      floor = 129;
    switch (id) {
      case "plank":
      case "side-plank":
        art = bridge(i, id === "side-plank");
        break;
      case "crunch":
      case "dead-bugs":
        art = supine(i, id === "dead-bugs");
        break;
      case "cable-crunch":
        art = cable(i);
        box = "0 -65 250 210";
        break;
      case "back-extension":
        art = bench(i);
        floor = 156;
        box = "0 -32 230 202";
        break;
      case "floor-back-extension":
        art = prone(i);
        break;
    }
    return `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${line(
      [
        [4, floor],
        [225, floor],
      ],
      1.5,
      far,
    )}${art}</svg>`;
  }
  (window.StriveAtlasModules ||= []).push({ guides, draw });
})();
