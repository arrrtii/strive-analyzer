// Lower body. Each drawing uses the same side-view landmarks as its cues.
(() => {
  "use strict";
  const guides = [];
  function add(id, name, variant, aliases, labels, cues, back, check, source) {
    guides.push({
      id,
      name,
      variant,
      aliases,
      labels,
      cues,
      back,
      check,
      source: source || [
        "StrengthLog",
        "https://www.strengthlog.com/" + id + "/",
      ],
    });
  }

  add(
    "air-squat",
    "Przysiad bez obciążenia",
    "Stopy na podłodze • ręce przed sobą",
    ["bodyweight squat", "przysiad z masą ciała"],
    ["Rozstaw stóp", "Zejście", "Własna głębokość"],
    [
      "Stań w wygodnym rozkroku, mniej więcej na szerokość barków. Ustaw palce lekko na zewnątrz i unieś ręce dla równowagi.",
      "Zegnij kolana i biodra razem. Prowadź kolana w kierunku palców. Pozwól tułowiowi lekko pochylić się do przodu.",
      "Zatrzymaj się na głębokości, na której wciąż czujesz oparcie pięty i przodostopia obu stóp.",
    ],
    "Odepchnij podłogę obiema stopami. Prostuj biodra i kolana, aż znów staniesz prosto.",
    "Jeśli na dole tracisz równowagę, skróć zejście. Sprawdź, czy niewielka zmiana szerokości rozkroku pomaga utrzymać całe stopy na podłożu.",
  );

  add(
    "front-squat",
    "Przysiad ze sztangą z przodu",
    "Gryf na barkach • łokcie z przodu",
    ["barbell front squat", "przysiad przedni ze sztangą"],
    ["Oparcie gryfu", "Zejście pod sztangą", "Stabilny dół"],
    [
      "Ustaw zabezpieczenia stojaka. Oprzyj gryf z przodu na barkach, dłońmi podtrzymuj jego pozycję. Skieruj łokcie w przód, zdejmij sztangę i cofnij się.",
      "Nabierz powietrza i napnij tułów. Uginaj biodra i kolana, utrzymując łokcie wysoko, a gryf nad środkową częścią stóp.",
      "Zatrzymaj zejście, zanim łokcie opadną, a sztanga zacznie zsuwać się z barków. Zachowaj kontakt całych stóp z podłożem.",
    ],
    "Wstań, prostując kolana i biodra razem. Utrzymuj wysoko łokcie. Po serii odłóż gryf na oba haki.",
    "Ciężar ma spoczywać na barkach. Jeśli musisz podnosić go nadgarstkami lub gryf utrudnia oddychanie, odłóż go i ponownie ustaw pozycję.",
  );

  add(
    "goblet-squat",
    "Przysiad z hantlem przy klatce",
    "Jeden hantel • chwyt oburącz",
    ["dumbbell goblet squat", "goblet squat z hantlem"],
    ["Chwyt", "Zejście", "Punkt zwrotny"],
    [
      "Podeprzyj obiema dłońmi górną głowicę hantla. Trzymaj go pionowo blisko klatki. Rozstaw stopy na wygodną szerokość.",
      "Zginaj biodra i kolana, prowadząc łokcie blisko żeber. Kolana poruszają się w kierunku palców stóp.",
      "Zejdź do głębokości, przy której pięty pozostają na ziemi, a hantel wciąż jest blisko tułowia.",
    ],
    "Naciśnij stopami na podłoże i wyprostuj nogi. Utrzymuj hantel na tej samej wysokości względem klatki.",
    "Nie wypychaj kolan łokciami na siłę. Jeśli hantel odsuwa się od klatki i ciągnie tułów w przód, zmniejsz ciężar.",
    [
      "American Council on Exercise",
      "https://www.acefitness.org/resources/everyone/exercise-library/362/goblet-squat/",
    ],
  );

  add(
    "leg-press",
    "Wypychanie ciężaru na suwnicy",
    "Suwnica skośna • obie stopy",
    ["45 degree leg press", "suwnica skośna"],
    ["Zabezpieczenia", "Opuszczanie platformy", "Granica zejścia"],
    [
      "Dopasuj oparcie i ograniczniki. Oprzyj całe stopy na platformie mniej więcej na szerokość barków. Podeprzyj ciężar nogami i zwolnij blokadę zgodnie z instrukcją maszyny.",
      "Powoli zginaj biodra i kolana, pozwalając platformie zbliżyć się do tułowia. Kolana prowadź zgodnie z kierunkiem stóp.",
      "Zatrzymaj platformę, zanim miednica zacznie podwijać się lub odrywać od siedziska. Pięty pozostają oparte.",
    ],
    "Odepchnij platformę obiema stopami do kontrolowanego wyprostu nóg. Po serii włącz blokadę, zanim rozluźnisz nogi.",
    "Nie odbijaj ciężaru od dołu i nie wciskaj kolan w przeprost. Sprawdź ustawienie ograniczników z lekkim obciążeniem.",
  );

  add(
    "leg-extension",
    "Prostowanie nóg na maszynie",
    "Siad • wałek z przodu goleni",
    ["seated leg extension", "wyprosty nóg na maszynie"],
    ["Oś kolana", "Unoszenie wałka", "Wyprost"],
    [
      "Dopasuj oparcie, aby kolana znalazły się na wysokości osi obrotu maszyny. Ustaw wałek z przodu goleni, tuż nad stawami skokowymi.",
      "Oprzyj plecy, chwyć uchwyty i zacznij prostować obie nogi. Prowadź wałek płynnie po łuku.",
      "Dopełnij wygodny wyprost kolan, utrzymując uda na siedzisku. Wyhamuj ruch przed końcem zakresu.",
    ],
    "Ugnij kolana powoli. Wróć do pozycji początkowej, zachowując kontrolę nad opadającym wałkiem.",
    "Jeśli do rozpoczęcia ruchu potrzebujesz zamachu tułowiem, zmniejsz obciążenie. Wałek nie powinien uciskać grzbietu stóp.",
  );

  add(
    "bulgarian-split-squat",
    "Przysiad bułgarski bez obciążenia",
    "Tylna stopa na ławce • jedna strona",
    ["bodyweight bulgarian split squat", "przysiad bułgarski z masą ciała"],
    ["Pozycja wykroczna", "Zejście", "Nad podłogą"],
    [
      "Stań tyłem do stabilnej ławki, mniej więcej krok przed nią. Oprzyj grzbiet tylnej stopy na ławce. Rozstaw nogi na szerokość pozwalającą utrzymać równowagę.",
      "Przenieś większość ciężaru na przednią stopę. Zginaj przednie kolano i biodro, opuszczając tylne kolano ku podłodze.",
      "Zatrzymaj się przed kontaktem tylnego kolana z podłożem lub wcześniej, jeśli przednia pięta zaczyna się unosić.",
    ],
    "Odepchnij podłoże przednią stopą i wyprostuj przednią nogę. Po serii powtórz ćwiczenie na drugą stronę.",
    "Tylna stopa pomaga zachować równowagę. Jeśli mocno ciągnie z przodu tylnego biodra, sprawdź niższą podporę lub krótszy zakres.",
  );

  add(
    "seated-leg-curl",
    "Uginanie nóg siedząc",
    "Siad • podparcie ud z góry",
    ["seated hamstring curl", "uginanie nóg na maszynie siedząc"],
    ["Ustawienie wałków", "Zgięcie kolan", "Pięty pod siedziskiem"],
    [
      "Ustaw oś maszyny na wysokości kolan. Oprzyj dolną część łydek na wałku. Dopasuj górną poduszkę do ud, tuż nad kolanami.",
      "Przytrzymaj uchwyty i zginaj kolana, prowadząc pięty w dół i pod siedzisko. Uda pozostają pod poduszką.",
      "Zakończ zgięcie, gdy dalsze przesunięcie wałka wymagałoby uniesienia bioder lub przesunięcia się na siedzeniu.",
    ],
    "Powoli wyprostuj nogi do ustawionej pozycji początkowej. Kontroluj wałek również pod koniec ruchu.",
    "Jeśli wałek zsuwa się na pięty, sprawdź jego odległość od osi kolana i pozycję oparcia.",
  );

  add(
    "lying-leg-curl",
    "Uginanie nóg leżąc",
    "Leżenie przodem • wałek z tyłu goleni",
    ["prone leg curl", "uginanie nóg leżąc na brzuchu"],
    ["Ustawienie na ławce", "Zgięcie kolan", "Górna faza"],
    [
      "Połóż się na brzuchu. Dopasuj pozycję kolan do osi maszyny, a wałek oprzyj na dole łydek, powyżej pięt. Chwyć uchwyty.",
      "Zegnij kolana, prowadząc pięty w stronę pośladków. Utrzymuj biodra i tułów na podparciu.",
      "Zatrzymaj wałek w najdalszym punkcie, który osiągasz bez unoszenia bioder. Pięty nie muszą dotykać pośladków.",
    ],
    "Powoli prostuj kolana. Zatrzymaj ruch w pozycji wyjściowej, zanim odłożysz ciężar na stos.",
    "Jeśli wyginasz dolną część pleców, aby dociągnąć wałek, zakończ zgięcie wcześniej lub zmniejsz ciężar.",
  );

  add(
    "dumbbell-romanian-deadlift",
    "Rumuński martwy ciąg z hantlami",
    "Dwa hantle • start w staniu",
    [
      "dumbbell rdl",
      "romanian deadlift dumbbells",
      "martwy ciąg rumuński z hantlami",
    ],
    ["Hantle przy udach", "Cofnięcie bioder", "Koniec skłonu"],
    [
      "Stań z hantlami przed udami. Lekko ugnij kolana. Napnij tułów i pozwól ramionom swobodnie zwisać.",
      "Cofaj biodra, pochylając tułów wraz z miednicą. Utrzymuj podobne ugięcie kolan i prowadź oba hantle blisko nóg.",
      "Zatrzymaj ruch, kiedy czujesz rozciąganie tyłu ud, a dalszy skłon wymagałby zaokrąglenia pleców. Hantle nie muszą dosięgnąć podłogi.",
    ],
    "Dociśnij stopy do podłoża i wyprostuj biodra. Zakończ w pionie, z hantlami przy udach.",
    "Sprawdź, czy hantle opadają równo. Jeśli jeden schodzi niżej lub tułów się skręca, ogranicz zakres i sprawdź ustawienie z lżejszymi hantlami.",
  );

  add(
    "hip-thrust",
    "Unoszenie bioder ze sztangą w oparciu o ławkę",
    "Sztanga • łopatki na ławce",
    ["barbell hip thrust", "hip thrust ze sztangą"],
    ["Podparcie", "Unoszenie gryfu", "Wyprost bioder"],
    [
      "Zabezpiecz ławkę przed przesuwaniem. Oprzyj górę pleców o jej krawędź. Ustaw gryf z osłoną w zgięciu bioder, przytrzymaj go dłońmi i oprzyj stopy na podłożu.",
      "Naciśnij stopami na podłoże. Unoś biodra wraz z gryfem, obracając tułów wokół podparcia górnej części pleców.",
      "Zakończ, gdy barki, biodra i kolana tworzą zbliżoną do prostej linię. Ustaw stopy tak, aby w tej pozycji golenie były mniej więcej pionowe.",
    ],
    "Opuść biodra pod kontrolą. Utrzymuj gryf w zgięciu bioder i plecy na krawędzi ławki.",
    "Nie próbuj unosić gryfu jeszcze wyżej przez wygięcie lędźwi. Przerwij, jeśli ławka się przesuwa lub gryf zjeżdża na brzuch.",
  );

  add(
    "glute-bridge",
    "Most biodrowy na podłodze",
    "Leżenie tyłem • obie stopy na podłodze",
    ["bodyweight glute bridge", "mostek biodrowy na podłodze"],
    ["Leżenie", "Unoszenie miednicy", "Linia tułowia"],
    [
      "Połóż się na plecach, ugnij kolana i oprzyj całe stopy na podłodze. Ułóż ramiona wzdłuż tułowia.",
      "Lekko podwiń miednicę. Dociśnij stopy i napnij pośladki, unosząc biodra. Utrzymuj barki na podłodze.",
      "Zatrzymaj się, gdy barki, biodra i kolana znajdą się mniej więcej w jednej linii. Obie strony miednicy pozostają na równej wysokości.",
    ],
    "Powoli opuść miednicę, aż pośladki ponownie dotkną podłoża. Zachowaj ustawienie stóp.",
    "Nie odpychaj się tyłem głowy. Jeśli unoszenie bioder kończy się głównie wygięciem pleców, skróć ruch.",
  );

  add(
    "hip-thrust-machine",
    "Unoszenie bioder na maszynie",
    "Wariant z poduszką na biodrach",
    ["machine hip thrust", "hip thrust na maszynie"],
    ["Dopasowanie maszyny", "Nacisk na platformę", "Wyprost"],
    [
      "Dopasuj podparcie pleców i oparcie stóp. Ustaw poduszkę w zgięciu bioder, zgodnie z instrukcją maszyny. Podeprzyj ciężar i zwolnij blokadę.",
      "Dociśnij obie stopy do platformy i unieś poduszkę, prostując biodra. Prowadź kolana w kierunku palców stóp.",
      "Zakończ ruch w wyproście bioder, bez odchylania tułowia ponad linię ud. Zachowaj stabilny kontakt z oparciem.",
    ],
    "Zegnij biodra, powoli sprowadzając poduszkę w dół. Po serii zabezpiecz mechanizm przed wstaniem.",
    "Konstrukcje maszyn różnią się. Jeśli poduszka naciska na brzuch albo stopy tracą oparcie, przerwij i zmień ustawienie.",
  );

  add(
    "step-up",
    "Wejście na podwyższenie",
    "Stabilny stopień • bez obciążenia",
    ["bodyweight step up", "wejście na stopień bez obciążenia"],
    ["Cała stopa", "Wejście", "Równowaga"],
    [
      "Stań przed stabilnym, nieśliskim stopniem. Postaw na nim całą stopę nogi pracującej. Wybierz wysokość umożliwiającą płynne wejście.",
      "Przenieś ciężar nad stopę na stopniu i odepchnij się nią. Prostuj biodro i kolano, prowadząc je w kierunku palców stopy.",
      "Stań wysoko na nodze pracującej. Ustabilizuj miednicę i zatrzymaj na moment drugą stopę nad stopniem.",
    ],
    "Ugnij nogę podporową i sięgnij drugą stopą w tył do podłogi. Po serii zmień nogę prowadzącą.",
    "Jeśli musisz podskoczyć z tylnej nogi albo opadasz bez kontroli przy zejściu, zacznij od niższego stopnia.",
  );

  add(
    "barbell-standing-calf-raise",
    "Wspięcia na palce ze sztangą",
    "Stojąc • stabilny niski stopień",
    ["standing barbell calf raise", "wspięcia na palce stojąc ze sztangą"],
    ["Podparcie przodostopia", "Opuszczenie pięt", "Wspięcie"],
    [
      "Ustaw zabezpieczenia stojaka. Oprzyj gryf na mięśniach górnej części pleców. Ustaw przodostopia na stabilnym stopniu tak, by pięty mogły się poruszać.",
      "Powoli opuść pięty do wygodnego rozciągnięcia łydek. Utrzymuj tułów w pionie i podobny kąt w kolanach.",
      "Naciśnij przodostopiami na stopień, unosząc pięty i całe ciało. Zatrzymaj się, gdy osiągniesz stabilną górną pozycję.",
    ],
    "Powoli opuść pięty przez pozycję wyjściową. Przed odłożeniem sztangi ustabilizuj obie stopy.",
    "Nie odbijaj się na dole. Najpierw sprawdź równowagę bez ciężaru. Jeśli trudno ją utrzymać, wybierz wariant z podparciem.",
  );

  add(
    "seated-calf-raise",
    "Wspięcia na palce siedząc",
    "Maszyna • poduszka nad kolanami",
    ["seated machine calf raise", "wspięcia siedząc na maszynie"],
    ["Siad", "Rozciągnięcie", "Wspięcie"],
    [
      "Oprzyj przodostopia na stopniu, zostawiając pięty poza jego krawędzią. Dopasuj poduszkę do ud nad kolanami. Podeprzyj ciężar i zwolnij blokadę.",
      "Opuść pięty pod kontrolą, aż poczujesz wygodne rozciąganie łydek. Utrzymuj biodra na siedzisku.",
      "Dociśnij przodostopia, unosząc pięty. Pozwól kolanom i poduszce unieść się razem z nimi.",
    ],
    "Opuść pięty powoli, bez uderzania ciężarem o ogranicznik. Po serii włącz blokadę zgodnie z instrukcją.",
    "Nie przesuwaj poduszki na rzepki. Jeśli odrywasz biodra od siedziska lub pomaga Ci zamach tułowiem, zmniejsz ciężar.",
  );

  add(
    "calf-raise-in-leg-press",
    "Wspięcia na palce na suwnicy",
    "Dolna krawędź platformy • niemal proste nogi",
    ["leg press calf raise", "calf press on leg press", "wspięcia na suwnicy"],
    ["Ustawienie stóp", "Zgięcie w kostkach", "Odepchnięcie"],
    [
      "Sprawdź, czy maszyna pozwala na wspięcia, i ustaw ograniczniki. Oprzyj przodostopia na dolnej części platformy, pozostawiając pięty wolne. Ustaw nogi blisko wyprostu.",
      "Pozwól platformie powoli zbliżyć się do siebie. Zginaj stawy skokowe do lekkiego rozciągnięcia łydek, utrzymując stałe ustawienie kolan.",
      "Odepchnij platformę przodostopiami. Zatrzymaj się, zanim stopy zaczną zsuwać się z krawędzi.",
    ],
    "Przyjmij ciężar, stopniowo zginając stawy skokowe. Po serii zabezpiecz platformę przed zmianą ustawienia stóp.",
    "Unikaj przeprostu kolan. Jeśli krawędź nie daje pewnego podparcia całej szerokości przodostopia, wybierz inną maszynę.",
  );

  // Rounded segments, shoes and machine hardware. Positive angles turn clockwise.
  const ink = "#19394a",
    skin = "#ca845f",
    shirt = "#138375",
    sleeve = "#095e54";
  const metal = "#92aaa9",
    pad = "#456270",
    orange = "#d75429";
  const move = ([x, y], dx, dy) => [x + dx, y + dy];
  const blend = ([x, y], [u, v], k) => [x + (u - x) * k, y + (v - y) * k];
  const bar = (a, b, r, c = metal) =>
    `<path d="M${a}L${b}" stroke="${c}" stroke-width="${r}" stroke-linecap="round"/>`;
  const disk = ([x, y], r, c) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const rect = (x, y, w, h, c = metal) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/>`;
  const pivot = (a) => disk(a, 4.5, "white") + disk(a, 2.7, orange);
  const rotate = (a, angle, art) =>
    `<g transform="translate(${a.join(" ")}) rotate(${angle})">${art}</g>`;
  const plate = (a, r = 11) =>
    disk(a, r, orange) +
    disk(a, r - 2, "#f17b46") +
    disk(a, 4, ink) +
    disk(a, 1.8, "white");
  const shoe = (a, angle = 0, c = ink) =>
    rotate(a, angle, `<path fill="${c}" d="M-5 -2L4 -2Q7 3 16 4L17 8H-6Z"/>`);
  const leg = (h, k, a, angle = 0, c = ink) =>
    bar(h, k, 14, c) +
    bar(k, a, 9, c) +
    bar(k, blend(k, a, 0.36), 11, c) +
    disk(h, 9, c) +
    shoe(a, angle, c);
  const arm = (s, e, w) =>
    bar(s, e, 9, skin) +
    bar(e, w, 7, skin) +
    disk(w, 4.5, skin) +
    bar(s, blend(s, e, 0.42), 12, sleeve);
  const torso = (h, s, angle) =>
    bar(h, s, 18, shirt) +
    bar(blend(h, s, 0.55), s, 21, shirt) +
    rotate(
      s,
      angle,
      bar([0, -3], [0, -17], 9, skin) +
        disk([1, -19], 9, skin) +
        '<path fill="#ca845f" d="M8 -21L13 -16H7Z"/><path fill="#19394a" d="M-7 -12Q-15 -32 5 -29Q11 -28 10 -23L0 -22L-4 -14Z"/>',
    );
  const svg = (view, body, floor = 192) =>
    `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="${view}">${bar([7, floor], [195, floor], 1.3)}${body}</svg>`;

  function squat(id, i) {
    const front = id === "front-squat",
      goblet = id === "goblet-squat";
    const a = [98, 184],
      k = [
        [99, 141],
        [116, 145],
        [124, 150],
      ][i];
    const h = [
      [97, 98],
      [77, 125],
      [81, 154],
    ][i];
    const s = [
      [98, 48],
      [94, 78],
      [97, 107],
    ][i];
    let art = leg(h, k, a) + torso(h, s, i ? 14 : 0);
    if (front) {
      const w = move(s, 9, -7);
      art += arm(s, move(s, 26, 2), w) + plate(w, 10);
    } else if (goblet) {
      const w = move(s, 18, 3);
      art +=
        arm(s, move(s, 10, 24), w) +
        rotate(
          w,
          0,
          rect(-2, -3, 4, 22, ink) +
            rect(-9, -7, 18, 7, orange) +
            rect(-9, 15, 18, 7, orange),
        );
    } else art += arm(s, move(s, 26, 2), move(s, 51, 2));
    return svg("28 5 147 195", art + pivot(h));
  }

  function hinge(i) {
    const a = [94, 184],
      k = [100, 142],
      h = [
        [93, 99],
        [73, 108],
        [60, 125],
      ][i];
    const s = [
        [96, 49],
        [105, 70],
        [106, 105],
      ][i],
      w = move(s, 3, 52);
    return svg(
      "23 5 145 195",
      leg(h, k, a) +
        torso(h, s, [0, 32, 63][i]) +
        arm(s, move(s, 1, 26), w) +
        plate(w, 9) +
        pivot(h),
    );
  }

  function split(i) {
    const a = [143, 184],
      k = [
        [139, 141],
        [146, 141],
        [154, 143],
      ][i];
    const h = [
        [123, 101],
        [109, 118],
        [111, 147],
      ][i],
      s = [
        [126, 51],
        [117, 69],
        [124, 99],
      ][i];
    const rear = [
      [87, 123],
      [82, 151],
      [84, 181],
    ][i];
    const art =
      rect(9, 148, 49, 10, pad) +
      rect(18, 158, 8, 34) +
      rect(42, 158, 8, 34) +
      leg(h, rear, [53, 145], 165, pad) +
      leg(h, k, a) +
      torso(h, s, 9) +
      arm(s, move(s, 9, 23), move(s, 21, 4)) +
      pivot(k);
    return svg("2 5 181 195", art);
  }

  function step(i) {
    const a = [130, 151],
      k = [
        [132, 108],
        [141, 109],
        [132, 108],
      ][i];
    const h = [
        [89, 111],
        [106, 83],
        [131, 65],
      ][i],
      s = [
        [101, 63],
        [117, 34],
        [131, 15],
      ][i];
    const rear = [
        [63, 184],
        [70, 159],
        [113, 141],
      ][i],
      rk = [
        [87, 154],
        [100, 126],
        [120, 106],
      ][i];
    const art =
      rect(99, 159, 86, 33, pad) +
      rect(97, 159, 90, 5, metal) +
      leg(h, rk, rear, [0, 24, 10][i], pad) +
      leg(h, k, a) +
      torso(h, s, i === 2 ? 0 : 12) +
      arm(s, move(s, 4, 25), move(s, 23, 9)) +
      pivot(k);
    return svg("27 -23 174 224", art);
  }

  function seated(id, i) {
    const curl = id === "seated-leg-curl";
    const h = [61, 135],
      s = [54, 85],
      k = [104, 135];
    const theta = (curl ? [6, 56, 112] : [90, 47, 3])[i];
    const t = (theta * Math.PI) / 180;
    const a = move(k, 43 * Math.cos(t), 43 * Math.sin(t));
    const roller = move(
      k,
      33 * Math.cos(t) - 11 * Math.sin(t) * (curl ? 1 : -1),
      33 * Math.sin(t) + 11 * Math.cos(t) * (curl ? 1 : -1),
    );
    let art =
      rect(30, 186, 127, 6) +
      rect(51, 146, 9, 42) +
      bar([43, 94], [50, 141], 10, pad) +
      bar([49, 149], [97, 149], 10, pad) +
      bar(k, roller, 6) +
      leg(h, k, a, theta - 90) +
      torso(h, s, -7);
    if (curl) art += bar([82, 123], [96, 123], 10, pad);
    art +=
      disk(roller, 9, pad) +
      disk(roller, 4, orange) +
      pivot(k) +
      bar([38, 134], [74, 134], 5, metal) +
      arm(s, [44, 110], [63, 132]);
    return svg("9 43 171 157", art);
  }

  function prone(i) {
    const h = [103, 134],
      s = [153, 134],
      k = [60, 134];
    const angle = [0, 48, 107][i],
      t = (angle * Math.PI) / 180;
    const a = move(k, -43 * Math.cos(t), -43 * Math.sin(t));
    const roller = move(
      k,
      -33 * Math.cos(t) + 11 * Math.sin(t),
      -33 * Math.sin(t) - 11 * Math.cos(t),
    );
    const art =
      bar([58, 147], [159, 147], 9, pad) +
      rect(82, 151, 8, 41) +
      rect(143, 151, 8, 41) +
      bar([50, 188], [181, 188], 6) +
      bar(k, roller, 6) +
      leg(h, k, a, angle + 90) +
      torso(h, s, 90) +
      bar([167, 187], [176, 154], 6) +
      arm(s, [142, 159], [173, 158]) +
      pivot(k) +
      disk(roller, 9, pad) +
      disk(roller, 4, orange);
    return svg("-4 63 210 137", art);
  }

  function bridge(id, i) {
    const flat = id === "glute-bridge",
      machine = id === "hip-thrust-machine";
    const s = flat ? [41, 181] : [45, 141];
    const h = flat
      ? [
          [91, 182],
          [89, 170],
          [86, 159],
        ][i]
      : [
          [76, 179],
          [90, 162],
          [95, 141],
        ][i];
    const k = flat
      ? [
          [117, 148],
          [123, 144],
          [125, 141],
        ][i]
      : [
          [108, 150],
          [125, 138],
          [138, 141],
        ][i];
    const a = flat ? [132, 184] : [138, 184];
    let art = flat
      ? ""
      : bar([11, 155], [53, 155], 10, pad) + rect(19, 160, 9, 32);
    if (machine)
      art +=
        rect(8, 187, 172, 5) +
        bar([30, 179], [60, 153], 8) +
        rect(122, 190, 50, 5, pad);
    art += leg(h, k, a) + torso(h, s, flat ? -90 : -72);
    if (flat) art += arm(s, [64, 187], [90, 187]) + pivot(h);
    else {
      const w = move(h, 3, -10);
      if (machine)
        art +=
          bar([25, 153], w, 6, metal) +
          disk([25, 153], 6, pad) +
          disk(w, 10, pad) +
          disk(w, 4, orange);
      art += arm(s, move(blend(s, w, 0.47), -5, 13), w);
      if (!machine) art += plate(w, 14);
    }
    return svg("2 96 177 105", art);
  }

  // Keep the forefoot planted as the heel moves around it.
  function calf(id, i) {
    const seated = id === "seated-calf-raise";
    const angle = [0, -26, 45][i],
      t = (angle * Math.PI) / 180;
    const a = [
      113 - 12 * Math.cos(t) + 8 * Math.sin(t),
      174 - 12 * Math.sin(t) - 8 * Math.cos(t),
    ];
    const k = move(a, 0, -43),
      h = seated ? [58, 123] : move(k, -2, -43);
    const s = move(h, seated ? -4 : 1, -50);
    let art = rect(108, 174, 42, 18, pad);
    if (seated)
      art +=
        rect(25, 135, 55, 9, pad) +
        rect(43, 144, 8, 48) +
        bar([25, 188], [152, 188], 6);
    art += leg(h, k, a, angle) + torso(h, s, 0) + pivot(a);
    if (seated) {
      const w = move(k, -8, -16);
      art +=
        bar([22, 140], w, 6) +
        rect(w[0] - 10, w[1] - 2, 24, 10, pad) +
        arm(s, move(s, 15, 19), w);
    } else {
      const w = move(s, -6, -5);
      art += arm(s, move(s, -20, 18), w) + plate(w);
    }
    return svg(seated ? "15 32 156 168" : "45 -14 116 214", art);
  }

  function sled(id, i) {
    const calf = id === "calf-raise-in-leg-press";
    const h = [68, 169],
      s = [33, 133];
    const k = calf
      ? [97, 139]
      : [
          [95, 136],
          [74, 126],
          [54, 128],
        ][i];
    const a = calf
      ? [129, 111]
      : [
          [129, 111],
          [114, 126],
          [97, 143],
        ][i];
    const angle = calf ? [-45, -69, -10][i] : -45;
    const t = (angle * Math.PI) / 180;
    const contact = move(
      a,
      10 * Math.cos(t) - 8 * Math.sin(t) + 3,
      10 * Math.sin(t) + 8 * Math.cos(t) - 3,
    );
    const bottom = move(contact, calf ? 5 : 21, calf ? 5 : 21);
    const top = move(bottom, -41, -41);
    const art =
      bar([22, 139], [65, 182], 10, pad) +
      bar([65, 182], [94, 182], 10, pad) +
      bar([13, 188], [130, 188], 7) +
      bar([89, 181], [183, 87], 5) +
      bar([100, 192], [192, 100], 4) +
      bar(bottom, move(bottom, calf ? 21 : 6, calf ? 21 : 6), 7) +
      bar(bottom, top, 9, pad) +
      leg(h, k, a, angle) +
      torso(h, s, -45) +
      arm(s, [33, 158], [55, 171]) +
      pivot(calf ? a : k);
    return svg("0 61 203 139", art);
  }

  function draw(id, i) {
    switch (id) {
      case "air-squat":
      case "front-squat":
      case "goblet-squat":
        return squat(id, i);
      case "dumbbell-romanian-deadlift":
        return hinge(i);
      case "bulgarian-split-squat":
        return split(i);
      case "step-up":
        return step(i);
      case "seated-leg-curl":
      case "leg-extension":
        return seated(id, i);
      case "lying-leg-curl":
        return prone(i);
      case "glute-bridge":
      case "hip-thrust-machine":
      case "hip-thrust":
        return bridge(id, i);
      case "seated-calf-raise":
      case "barbell-standing-calf-raise":
        return calf(id, i);
      case "leg-press":
      case "calf-raise-in-leg-press":
        return sled(id, i);
    }
  }

  (window.StriveAtlasModules ||= []).push({ guides, draw });
})();
