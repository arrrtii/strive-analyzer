// Static exercise index (100 exercises). Each ID is the corresponding article slug
// in StrengthLog's exercise directory. Categories and muscle tags aid browsing.
(function () {
  "use strict";
  const categories = {
    chest: "Klatka piersiowa",
    back: "Plecy",
    shoulders: "Barki",
    arms: "Ramiona",
    legs: "Nogi i pośladki",
    core: "Brzuch i grzbiet",
  };
  const muscles = {
    chest: "Klatka piersiowa",
    lats_upper_back: "Plecy",
    front_delts: "Barki · przód",
    side_delts: "Barki · bok",
    rear_delts: "Barki · tył",
    traps_upper: "Kaptury",
    biceps: "Biceps i ramienny",
    triceps: "Triceps",
    forearms: "Przedramiona i chwyt",
    quads: "Przód uda",
    hamstrings: "Tył uda",
    glutes: "Pośladki",
    calves: "Łydki",
    abs_core: "Brzuch i tułów",
    erector_spinae: "Prostowniki grzbietu",
  };
  const equipment = {
    bar: "Sztanga",
    db: "Hantle",
    bw: "Masa ciała",
    cable: "Wyciąg",
    machine: "Maszyna",
    band: "Guma",
    pull: "Drążek",
    bench: "Ławka",
  };
  const categoryByTag = {
    chest: "chest",
    lats_upper_back: "back",
    traps_upper: "back",
    front_delts: "shoulders",
    side_delts: "shoulders",
    rear_delts: "shoulders",
    biceps: "arms",
    triceps: "arms",
    forearms: "arms",
    quads: "legs",
    hamstrings: "legs",
    glutes: "legs",
    calves: "legs",
    abs_core: "core",
    erector_spinae: "core",
  };

  const catalog = [
    [
      "bench-press",
      "Wyciskanie sztangi na ławce poziomej",
      "bar",
      "chest",
      "bench",
    ],
    [
      "squat",
      "Przysiad ze sztangą wysoko na plecach",
      "bar",
      "quads glutes",
      "squat",
      "high bar back squat",
    ],
    [
      "deadlift",
      "Martwy ciąg klasyczny",
      "bar",
      "glutes erector_spinae",
      "deadlift",
      "conventional deadlift",
    ],
    [
      "pull-up",
      "Podciąganie nachwytem",
      "pull",
      "lats_upper_back",
      "pullup",
      "pullup",
    ],
    [
      "overhead-press",
      "Wyciskanie sztangi nad głowę stojąc",
      "bar",
      "front_delts",
      "press",
      "ohp military press",
    ],
    [
      "romanian-deadlift",
      "Rumuński martwy ciąg ze sztangą",
      "bar",
      "hamstrings glutes",
      "rdl",
      "rdl",
    ],
    [
      "barbell-row",
      "Wiosłowanie sztangą w opadzie nachwytem",
      "bar",
      "lats_upper_back",
      "row",
      "bent over row",
    ],
    ["push-up", "Pompka klasyczna", "bw", "chest", "pushup", "pushup pompki"],
    [
      "dumbbell-chest-press",
      "Wyciskanie hantli na ławce poziomej",
      "db",
      "chest",
      null,
      "dumbbell bench press",
    ],
    [
      "dumbbell-incline-press",
      "Wyciskanie hantli na skosie dodatnim",
      "db",
      "chest",
      null,
      "incline dumbbell press",
    ],
    [
      "incline-bench-press",
      "Wyciskanie sztangi na skosie dodatnim",
      "bar",
      "chest",
      null,
      "barbell incline bench press",
    ],
    [
      "decline-bench-press",
      "Wyciskanie sztangi na skosie ujemnym",
      "bar",
      "chest",
      null,
      "barbell decline bench press",
    ],
    [
      "bar-dip",
      "Pompki na poręczach",
      "bw",
      "chest triceps",
      null,
      "dips chest dip dipy",
    ],
    [
      "standing-cable-chest-fly",
      "Rozpiętki na bramie wyciągu stojąc",
      "cable",
      "chest",
      null,
      "cable fly cable crossover brama",
    ],
    [
      "incline-push-up",
      "Pompka na podwyższeniu",
      "bench",
      "chest",
      null,
      "elevated push up pompki na lawce",
    ],
    [
      "machine-chest-fly",
      "Rozpiętki na maszynie",
      "machine",
      "chest",
      null,
      "pec deck",
    ],
    ["dumbbell-chest-fly", "Rozpiętki z hantlami", "db", "chest"],
    [
      "machine-chest-press",
      "Wyciskanie na maszynie na klatkę",
      "machine",
      "chest",
    ],
    ["resistance-band-chest-fly", "Rozpiętki z gumą", "band", "chest"],
    [
      "chin-up",
      "Podciąganie podchwytem",
      "pull",
      "lats_upper_back biceps",
      null,
      "chinup underhand pull up",
    ],
    [
      "pendlay-row",
      "Wiosłowanie Pendlay ze sztangą",
      "bar",
      "lats_upper_back",
      null,
      "barbell pendlay row",
    ],
    [
      "t-bar-row",
      "Wiosłowanie półsztangą (T-bar)",
      "bar",
      "lats_upper_back",
      null,
      "landmine row t bar row",
    ],
    [
      "straight-arm-lat-pulldown",
      "Ściąganie drążka na prostych ramionach",
      "cable",
      "lats_upper_back",
      null,
      "straight arm pulldown narciarz",
    ],
    [
      "lat-pulldown-with-supinated-grip",
      "Ściąganie drążka wyciągu podchwytem",
      "cable",
      "lats_upper_back biceps",
      null,
      "underhand lat pulldown",
    ],
    [
      "seal-row",
      "Wiosłowanie leżąc na ławce (Seal Row)",
      "bar",
      "lats_upper_back",
      null,
      "prone bench row wioslowanie focze",
    ],
    [
      "cable-close-grip-seated-row",
      "Wiosłowanie na wyciągu siedząc wąsko",
      "cable",
      "lats_upper_back",
      null,
      "seated cable row",
    ],
    [
      "lat-pulldown-with-pronated-grip",
      "Ściąganie drążka wyciągu nachwytem",
      "cable",
      "lats_upper_back",
    ],
    ["dumbbell-row", "Wiosłowanie hantlem jednorącz", "db", "lats_upper_back"],
    [
      "seated-machine-row",
      "Wiosłowanie na maszynie siedząc",
      "machine",
      "lats_upper_back",
    ],
    ["inverted-row", "Podciąganie australijskie", "pull", "lats_upper_back"],
    [
      "arnold-press",
      "Wyciskanie Arnolda z hantlami",
      "db",
      "front_delts side_delts",
      null,
      "arnoldki",
    ],
    [
      "seated-dumbbell-shoulder-press",
      "Wyciskanie hantli nad głowę siedząc",
      "db",
      "front_delts",
      null,
      "seated dumbbell press",
    ],
    [
      "machine-shoulder-press",
      "Wyciskanie na maszynie na barki",
      "machine",
      "front_delts",
      null,
      "shoulder press machine",
    ],
    ["dumbbell-front-raise", "Unoszenie hantli w przód", "db", "front_delts"],
    [
      "cable-front-raise",
      "Unoszenie ramion w przód na wyciągu",
      "cable",
      "front_delts",
    ],
    [
      "dumbbell-shoulder-press",
      "Wyciskanie hantli nad głowę",
      "db",
      "front_delts",
    ],
    ["dumbbell-lateral-raise", "Unoszenie hantli bokiem", "db", "side_delts"],
    [
      "cable-lateral-raise",
      "Unoszenie ramienia bokiem na wyciągu",
      "cable",
      "side_delts",
    ],
    [
      "resistance-band-lateral-raise",
      "Unoszenie ramion bokiem z gumą",
      "band",
      "side_delts",
    ],
    [
      "machine-lateral-raise",
      "Unoszenie ramion bokiem na maszynie",
      "machine",
      "side_delts",
    ],
    ["face-pull", "Przyciąganie liny do twarzy", "cable", "rear_delts"],
    [
      "reverse-cable-fly",
      "Odwrotne rozpiętki na wyciągu",
      "cable",
      "rear_delts",
      null,
      "cable rear delt fly brama",
    ],
    [
      "reverse-dumbbell-flyes",
      "Odwrotne rozpiętki z hantlami",
      "db",
      "rear_delts",
    ],
    [
      "reverse-machine-fly",
      "Odwrotne rozpiętki na maszynie",
      "machine",
      "rear_delts",
    ],
    ["band-pull-apart", "Rozciąganie gumy przed klatką", "band", "rear_delts"],
    ["barbell-shrug", "Szrugsy ze sztangą", "bar", "traps_upper"],
    ["dumbbell-shrug", "Szrugsy z hantlami", "db", "traps_upper"],
    ["barbell-curl", "Uginanie ramion ze sztangą", "bar", "biceps"],
    ["dumbbell-curl", "Uginanie ramion z hantlami", "db", "biceps"],
    ["hammer-curl", "Uginanie młotkowe z hantlami", "db", "biceps forearms"],
    [
      "barbell-preacher-curl",
      "Uginanie ramion na modlitewniku ze sztangą",
      "bar",
      "biceps",
      null,
      "preacher curl modlitewnik",
    ],
    [
      "incline-dumbbell-curl",
      "Uginanie ramion z hantlami na ławce skośnej",
      "db",
      "biceps",
      null,
      "incline bicep curl",
    ],
    [
      "cable-curl-with-bar",
      "Uginanie ramion z drążkiem wyciągu dolnego",
      "cable",
      "biceps",
      null,
      "cable bicep curl cable curl",
    ],
    [
      "concentration-curl",
      "Uginanie ramienia w oparciu o udo",
      "db",
      "biceps",
      null,
      "dumbbell concentration curl uginanie koncentryczne",
    ],
    ["resistance-band-curl", "Uginanie ramion z gumą", "band", "biceps"],
    ["machine-bicep-curl", "Uginanie ramion na maszynie", "machine", "biceps"],
    [
      "tricep-pushdown-with-bar",
      "Prostowanie ramion z drążkiem wyciągu",
      "cable",
      "triceps",
      null,
      "triceps pushdown",
    ],
    [
      "overhead-cable-triceps-extension",
      "Prostowanie ramion nad głową na wyciągu",
      "cable",
      "triceps",
      null,
      "cable overhead triceps extension francuskie",
    ],
    [
      "dumbbell-standing-triceps-extension",
      "Prostowanie ramion z hantlem nad głową",
      "db",
      "triceps",
    ],
    [
      "barbell-lying-triceps-extension",
      "Wyciskanie francuskie sztangi leżąc",
      "bar",
      "triceps",
      null,
      "skull crusher",
    ],
    [
      "close-grip-bench-press",
      "Wyciskanie sztangi wąskim chwytem",
      "bar",
      "triceps chest",
      null,
      "narrow grip bench press wyciskanie wasko",
    ],
    [
      "close-grip-push-up",
      "Pompka z wąskim ustawieniem dłoni",
      "bw",
      "triceps",
    ],
    [
      "barbell-wrist-curl",
      "Zginanie nadgarstków ze sztangą",
      "bar",
      "forearms",
    ],
    [
      "dumbbell-wrist-curl",
      "Zginanie nadgarstków z hantlami",
      "db",
      "forearms",
    ],
    [
      "farmers-walk",
      "Spacer farmera z hantlami",
      "db",
      "forearms",
      null,
      "farmer carry",
      "s",
    ],
    [
      "air-squat",
      "Przysiad bez obciążenia",
      "bw",
      "quads glutes",
      null,
      "bodyweight squat",
    ],
    ["front-squat", "Przysiad ze sztangą z przodu", "bar", "quads glutes"],
    ["goblet-squat", "Przysiad z hantlem przy klatce", "db", "quads glutes"],
    [
      "hack-squat-machine",
      "Przysiad na maszynie Hack Squat",
      "machine",
      "quads glutes",
      null,
      "hack squat",
    ],
    ["leg-press", "Wypychanie ciężaru na suwnicy", "machine", "quads glutes"],
    ["leg-extension", "Prostowanie nóg na maszynie", "machine", "quads"],
    [
      "bulgarian-split-squat",
      "Przysiad bułgarski bez obciążenia",
      "bench",
      "quads glutes",
    ],
    [
      "dumbbell-lunge",
      "Wykroki z hantlami",
      "db",
      "quads glutes",
      null,
      "dumbbell lunges wykrok",
    ],
    [
      "sumo-deadlift",
      "Martwy ciąg sumo",
      "bar",
      "glutes hamstrings quads",
      null,
      "barbell sumo deadlift",
    ],
    [
      "good-morning",
      "Dzień dobry ze sztangą",
      "bar",
      "hamstrings glutes erector_spinae",
      null,
      "barbell good morning sklony",
    ],
    [
      "cable-pull-through",
      "Wyprost bioder na wyciągu (Pull-Through)",
      "cable",
      "glutes hamstrings",
      null,
      "pull through",
    ],
    ["seated-leg-curl", "Uginanie nóg siedząc", "machine", "hamstrings"],
    ["lying-leg-curl", "Uginanie nóg leżąc", "machine", "hamstrings"],
    [
      "dumbbell-romanian-deadlift",
      "Rumuński martwy ciąg z hantlami",
      "db",
      "hamstrings glutes",
      null,
      "rdl",
    ],
    [
      "hip-thrust",
      "Unoszenie bioder ze sztangą w oparciu o ławkę",
      "bar",
      "glutes",
    ],
    ["glute-bridge", "Most biodrowy na podłodze", "bw", "glutes"],
    ["hip-thrust-machine", "Unoszenie bioder na maszynie", "machine", "glutes"],
    [
      "hip-abduction-machine",
      "Odwodzenie nóg na maszynie",
      "machine",
      "glutes",
      null,
      "seated hip abduction odwodzenie ud",
    ],
    [
      "hip-adduction-machine",
      "Przywodzenie nóg na maszynie",
      "machine",
      "quads glutes",
      null,
      "seated hip adduction przywodzenie ud przywodziciele",
    ],
    ["step-up", "Wejście na podwyższenie", "bench", "glutes quads"],
    [
      "barbell-standing-calf-raise",
      "Wspięcia na palce ze sztangą",
      "bar",
      "calves",
    ],
    ["seated-calf-raise", "Wspięcia na palce siedząc", "machine", "calves"],
    [
      "calf-raise-in-leg-press",
      "Wspięcia na palce na suwnicy",
      "machine",
      "calves",
    ],
    ["plank", "Deska na przedramionach", "bw", "abs_core", null, "", "s"],
    ["side-plank", "Deska bokiem", "bw", "abs_core", null, "", "s"],
    [
      "hollow-hold",
      "Sylwetka gimnastyczna (Hollow Hold)",
      "bw",
      "abs_core",
      null,
      "hollow body hold lodeczka",
      "s",
    ],
    [
      "kneeling-ab-wheel-roll-out",
      "Kółko do brzucha z klęku (Ab Wheel)",
      "bw",
      "abs_core",
      null,
      "ab wheel rollout ab roller kolko",
    ],
    [
      "pallof-press",
      "Pallof press na wyciągu",
      "cable",
      "abs_core",
      null,
      "cable pallof press antyrotacja",
    ],
    ["crunch", "Spięcia brzucha", "bw", "abs_core"],
    ["dead-bugs", "Martwy robak", "bw", "abs_core"],
    [
      "cable-crunch",
      "Spięcia brzucha na wyciągu",
      "cable",
      "abs_core",
      null,
      "allahy",
    ],
    [
      "hanging-leg-raise",
      "Unoszenie nóg w zwisie na drążku",
      "pull",
      "abs_core",
      null,
      "hanging straight leg raise wznosy nog",
    ],
    [
      "lying-leg-raise",
      "Unoszenie nóg w leżeniu na plecach",
      "bw",
      "abs_core",
      null,
      "lying leg raises wznosy nog na macie",
    ],
    [
      "back-extension",
      "Prostowanie grzbietu na ławce",
      "bench",
      "erector_spinae",
    ],
    [
      "floor-back-extension",
      "Wyprosty grzbietu na podłodze",
      "bw",
      "erector_spinae",
    ],
  ].map(([id, name, gear, tags, technique, aliases = "", unit = "powt."]) => {
    const tagList = tags.split(" ");
    const category = categoryByTag[tagList[0]] || "core";
    return {
      id,
      name,
      gear,
      category,
      categoryName: categories[category],
      tags: tagList,
      technique: technique || id,
      aliases,
      unit,
      en: id.replaceAll("-", " "),
      url: "https://www.strengthlog.com/" + id + "/",
    };
  });

  const categoryOrder = Object.keys(categories);
  const days = [
    "Poniedziałek",
    "Wtorek",
    "Środa",
    "Czwartek",
    "Piątek",
    "Sobota",
    "Niedziela",
  ];
  const normalize = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replaceAll("ł", "l")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  function search(query = "", muscle = "", gear = "", category = "") {
    const words = normalize(query).split(" ").filter(Boolean);
    return catalog.filter((ex) => {
      if (gear && ex.gear !== gear) return false;
      if (muscle && !ex.tags.includes(muscle)) return false;
      if (category && ex.category !== category) return false;
      const text = normalize(
        [
          ex.name,
          ex.en,
          ex.aliases,
          ex.categoryName,
          equipment[ex.gear],
          ...ex.tags.map((t) => muscles[t]),
        ].join(" "),
      );
      return words.every((w) => text.includes(w));
    });
  }

  const createWeek = () => days.map(() => []);
  const entry = (ex) => ({
    ex,
    sets: "3",
    amount: ex.unit === "s" ? "30" : "8",
  });
  const valid = (value) =>
    /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value));
  const validRow = (item) => valid(item.sets) && valid(item.amount);
  const dayTotal = (rows) => rows.reduce((n, item) => n + Number(item.sets), 0);
  const source = "https://www.strengthlog.com/exercise-directory/";

  function markdown(plan) {
    if (
      !plan.some((day) => day.length) ||
      !plan.every((day) => day.every(validRow))
    )
      return "";
    const lines = [
      "# Mój tydzień treningowy",
      "",
      "Serie × powtórzenia lub sekundy. W ćwiczeniach jednostronnych podano cel na stronę.",
      "",
    ];
    plan.forEach((rows, i) => {
      if (!rows.length) return;
      lines.push("## " + days[i], "");
      for (const [j, { ex, sets, amount }] of rows.entries()) {
        lines.push(
          `${j + 1}. [${ex.name}](${ex.url}) (${ex.categoryName}) — ${sets} × ${amount} ${ex.unit}`,
        );
      }
      lines.push("");
    });
    return lines.join("\n");
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      categories,
      muscles,
      equipment,
      catalog,
      search,
      entry,
      createWeek,
      markdown,
    };
    return;
  }

  let dialog;
  let plan = createWeek();
  let activeDay = 0;
  let bodyPickerOpen = false;
  const get = (id) => dialog.querySelector("#lib" + id);
  const choices = (options) =>
    Object.entries(options)
      .map(([id, name]) => `<option value="${id}">${name}</option>`)
      .join("");
  const outside =
    'target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"';

  function createDialog() {
    dialog = document.createElement("dialog");
    dialog.id = "libraryDialog";
    dialog.setAttribute("aria-labelledby", "libTitle");
    dialog.innerHTML = `
      <header class="lib-header">
        <h2 id="libTitle">Zaplanuj tydzień</h2>
        <button type="button" class="lib-square" data-action="close" aria-label="Zamknij planer" autofocus>×</button>
      </header>
      <div id="libDays" role="group" aria-label="Dzień treningu"></div>
      <div class="lib-switch" role="group" aria-label="Widok planera">
        <button type="button" data-view="catalog">Ćwiczenia</button>
        <button type="button" data-view="plan">Mój plan <span id="libBadge"></span></button>
      </div>
      <div class="lib-columns">
        <section class="lib-search" aria-labelledby="libCatalogTitle">
          <div class="lib-heading">
            <h3 id="libCatalogTitle">Baza ćwiczeń</h3>
            <div class="lib-heading-right">
              ${
                window.StriveMuscles
                  ? `<button type="button" id="libBodyToggle" class="lib-body-toggle" data-action="toggle-body" aria-pressed="false">Sylwetka mięśni</button>`
                  : ""
              }
              <span id="libCount" role="status"></span>
            </div>
          </div>
          <div id="libBodyPanel" class="lib-body-panel" hidden></div>
          <input type="search" autocomplete="off" id="libQuery" aria-label="Szukaj ćwiczenia po polsku lub angielsku" placeholder="Szukaj po nazwie, kategorii lub partii…">
          <div class="lib-filters">
            <select id="libCategory" aria-label="Kategoria ćwiczeń"><option value="">Kategorie</option>${choices(categories)}</select>
            <select id="libMuscle" aria-label="Partia mięśniowa"><option value="">Partie mięśni</option>${choices(muscles)}</select>
            <select id="libEquipment" aria-label="Sprzęt główny"><option value="">Sprzęt</option>${choices(equipment)}</select>
          </div>
          <div id="libResults"></div>
          <small>Kategorie i tagi ułatwiają wybór ćwiczeń. Dziennik osobno klasyfikuje pracę mięśni. <a href="${source}" ${outside}>Źródło · StrengthLog ↗</a></small>
        </section>
        <section class="lib-editor" aria-labelledby="libDayTitle">
          <div class="lib-heading"><h3 id="libDayTitle"></h3><span id="libTotal"></span></div>
          <small>Wpisz własne cele zamiast przykładowych liczb. Przy ruchu jednostronnym podaj cel na stronę.</small>
          <div id="libRows"></div>
          <div class="lib-export">
            <small id="libSummary"></small>
            <button type="button" id="libExport" data-action="download">Pobierz tydzień .md ↓</button>
          </div>
        </section>
      </div>
      <footer><span id="libStatus" role="status"></span><small>Plan pozostaje w tej karcie do odświeżenia strony lub zmiany pliku.</small></footer>`;
    document.body.append(dialog);
    dialog.addEventListener("click", onClick);
    dialog.addEventListener("input", onInput);
    dialog.addEventListener("keydown", onKeydown);
  }

  function renderBodyPanel() {
    const panel = get("BodyPanel");
    const toggle = get("BodyToggle");
    if (!panel || !window.StriveMuscles) return;
    panel.hidden = !bodyPickerOpen;
    if (toggle) toggle.setAttribute("aria-pressed", String(bodyPickerOpen));
    if (!bodyPickerOpen) return;
    const selected = get("Muscle").value || "";
    panel.innerHTML = `<div class="lib-body-note">${
      selected && muscles[selected]
        ? `Filtr sylwetki: <strong>${muscles[selected]}</strong> · <button type="button" class="lib-guide" data-action="clear-muscle">Pokaż wszystkie</button>`
        : "Kliknij mięsień na sylwetce, aby przefiltrować bazę ćwiczeń:"
    }</div>${window.StriveMuscles.svg(null, {
      interactive: true,
      selected,
      className: "muscle-svg lib-body-svg",
    })}`;
  }

  function show(view) {
    dialog.dataset.view = view;
    dialog
      .querySelectorAll("button[data-view]")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.view === view)),
      );
  }

  function renderCatalog() {
    const results = search(
      get("Query").value,
      get("Muscle").value,
      get("Equipment").value,
      get("Category").value,
    );
    get("Count").textContent = `${results.length} / ${catalog.length}`;
    if (bodyPickerOpen) renderBodyPanel();
    if (!results.length) {
      get("Results").innerHTML =
        `<div class="lib-empty">Brak dopasowań. <button type="button" data-action="clear">Wyczyść filtry</button></div>`;
      get("Results").scrollTop = 0;
      return;
    }
    // Group visible results cleanly by category. Only catalog strings enter HTML.
    const sections = categoryOrder
      .map((cat) => ({
        cat,
        name: categories[cat],
        items: results.filter((ex) => ex.category === cat),
      }))
      .filter((gr) => gr.items.length);

    get("Results").innerHTML = sections
      .map(
        (gr) => `<div class="lib-cat-group">
          <div class="lib-cat-heading"><span>${gr.name}</span><b>${gr.items.length}</b></div>
          ${gr.items
            .map(
              (ex) => `
      <article class="lib-option">
        <div>
          <strong>${ex.name}</strong>
          <small>${equipment[ex.gear]} · ${ex.tags.map((t) => muscles[t]).join(" / ")}</small>
          <a href="${ex.url}" title="Opis ćwiczenia w StrengthLog (EN)" ${outside}>${ex.en} ↗</a>
          ${
            window.StriveTechnique?.has?.(ex.technique)
              ? `<button type="button" class="lib-guide" data-guide="${ex.technique}">Technika i mięśnie</button>`
              : ""
          }
        </div>
        <button type="button" class="lib-add" data-lib-add="${ex.id}" aria-label="Dodaj do planu · ${ex.name}">+ Dodaj</button>
      </article>`,
            )
            .join("")}
        </div>`,
      )
      .join("");
    get("Results").scrollTop = 0;
  }

  function renderCounts() {
    let count = 0,
      sets = 0;
    const invalid = [];
    plan.forEach((rows, i) => {
      const bad = !rows.every(validRow);
      if (bad) invalid.push(days[i]);
      else sets += dayTotal(rows);
      if (rows.length) count++;
      const button = get("Days").children[i];
      button.querySelector("span").textContent = rows.length || "·";
      button.setAttribute(
        "aria-label",
        days[i] +
          ", liczba ćwiczeń " +
          rows.length +
          (bad ? ", popraw cele" : ""),
      );
      button.setAttribute("aria-pressed", String(activeDay === i));
    });
    const rows = plan[activeDay];
    get("Badge").textContent = rows.length;
    get("DayTitle").textContent = days[activeDay];
    get("Total").textContent = rows.every(validRow)
      ? "Serie · " + dayTotal(rows)
      : "Uzupełnij cele";
    get("Summary").textContent = invalid.length
      ? "Wpisz dodatnie liczby całkowite. " + invalid.join(", ")
      : `Dni z treningiem · ${count} / 7\nSerie w tygodniu · ${sets}`;
    get("Export").disabled = !count || !!invalid.length;
  }

  function renderRows() {
    const rows = plan[activeDay];
    get("Rows").innerHTML = rows.length
      ? rows
          .map(
            ({ ex }, i) => `
      <article class="lib-item" data-row="${i}">
        <div class="lib-line"><strong>${i + 1}. ${ex.name}</strong>
          <button type="button" class="lib-square" data-action="remove" aria-label="Usuń · ${ex.name}">×</button>
        </div>
        <div class="lib-line">
          <div class="lib-target">${["sets", "amount"]
            .map(
              (key) => `
            <label>${key === "sets" ? "Serie" : ex.unit === "s" ? "Sekundy" : "Powt."}
              <input inputmode="numeric" autocomplete="off" type="text" maxlength="5" data-key="${key}" aria-label="${ex.name} · ${key === "sets" ? "serie" : ex.unit}">
            </label>`,
            )
            .join("")}
          </div>
          <div class="lib-order">
            <button type="button" class="lib-square" data-action="up" aria-label="Przesuń wyżej · ${ex.name}" ${i === 0 ? "disabled" : ""}>↑</button>
            <button type="button" class="lib-square" data-action="down" aria-label="Przesuń niżej · ${ex.name}" ${i === rows.length - 1 ? "disabled" : ""}>↓</button>
          </div>
        </div>
      </article>`,
          )
          .join("")
      : `
      <div class="lib-empty">
        <strong>Wybierz pierwsze ćwiczenie</strong>
        <p>Dodaj ruch z bazy, potem ustaw liczbę serii i powtórzeń lub czas.</p>
        <button type="button" data-action="browse">Przeglądaj ćwiczenia</button>
      </div>`;
    get("Rows")
      .querySelectorAll("[data-key]")
      .forEach((el) => {
        el.value = rows[el.closest("[data-row]").dataset.row][el.dataset.key];
        el.setAttribute("aria-invalid", String(!valid(el.value)));
      });
    renderCounts();
  }

  function onInput({ target }) {
    if (target.dataset.key) {
      plan[activeDay][target.closest("[data-row]").dataset.row][
        target.dataset.key
      ] = target.value.trim();
      target.setAttribute("aria-invalid", String(!valid(target.value.trim())));
      renderCounts();
    } else renderCatalog();
  }

  function pickBodyMuscle(zoneId) {
    const mapped = window.StriveMuscles?.muscles?.[zoneId]?.libraryKey || zoneId;
    if (!Object.hasOwn(muscles, mapped)) return;
    get("Muscle").value = mapped;
    get("Category").value = "";
    renderCatalog();
  }

  function onKeydown(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    const zone = event.target.closest("#libBodyPanel [data-muscle]");
    if (zone) {
      event.preventDefault();
      pickBodyMuscle(zone.dataset.muscle);
    }
  }

  function onClick(event) {
    const zone = event.target.closest("#libBodyPanel [data-muscle]");
    if (zone) {
      pickBodyMuscle(zone.dataset.muscle);
      return;
    }
    const btn = event.target.closest("button");
    if (!btn) return;
    const { action, guide, libAdd, libDay, view } = btn.dataset;
    const rows = plan[activeDay];
    get("Status").textContent = "";
    if (view) return show(view);
    if (guide) return window.StriveTechnique?.open(guide);
    if (action === "toggle-body") {
      bodyPickerOpen = !bodyPickerOpen;
      renderBodyPanel();
      return;
    }
    if (action === "clear-muscle") {
      get("Muscle").value = "";
      renderCatalog();
      return;
    }
    if (libDay !== undefined) {
      activeDay = Number(libDay);
      renderRows();
      get("Rows").scrollTop = 0;
      return;
    }
    if (libAdd) {
      const ex = catalog.find((item) => item.id === libAdd);
      rows.push(entry(ex));
      renderRows();
      get("Rows").scrollTop = get("Rows").scrollHeight;
      get("Status").textContent =
        days[activeDay] + " · Dodano „" + ex.name + "”";
      return;
    }
    if (action === "close") return dialog.close();
    if (action === "download") {
      const md = markdown(plan);
      if (!md) return;
      const anchor = document.createElement("a");
      anchor.href = URL.createObjectURL(
        new Blob([md], { type: "text/markdown;charset=utf-8" }),
      );
      anchor.download = "plan-tygodnia.md";
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
      return;
    }
    if (action === "browse" || action === "clear") {
      show("catalog");
      if (action === "clear") {
        get("Query").value =
          get("Category").value =
          get("Muscle").value =
          get("Equipment").value =
            "";
        renderCatalog();
      }
      get("Query").focus();
      return;
    }
    const i = Number(btn.closest("[data-row]").dataset.row);
    let next = i;
    if (action === "remove") {
      rows.splice(i, 1);
      next = Math.min(i, rows.length - 1);
    } else {
      next = action === "up" ? i - 1 : i + 1;
      [rows[i], rows[next]] = [rows[next], rows[i]];
    }
    renderRows();
    const item = get("Rows").children[next];
    const same = item?.querySelector(`[data-action="${action}"]:enabled`);
    (
      same ||
      item?.querySelector("input") ||
      get("Rows").querySelector("button")
    ).focus();
  }

  function open({ muscle, category = "", exercise = "" } = {}) {
    if (!dialog) createDialog();
    get("Query").value =
      catalog.find((x) => x.technique === exercise || x.id === exercise)
        ?.name || exercise;
    get("Category").value = Object.hasOwn(categories, category) ? category : "";
    get("Muscle").value = Object.hasOwn(muscles, muscle) ? muscle : "";
    get("Equipment").value = "";
    get("Days").innerHTML = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"]
      .map(
        (abbr, i) =>
          `<button type="button" data-lib-day="${i}">${abbr}<span></span></button>`,
      )
      .join("");
    get("Status").textContent = "";
    bodyPickerOpen = false;
    renderBodyPanel();
    renderCatalog();
    renderRows();
    show("catalog");
    if (!dialog.open) dialog.showModal();
  }
  function reset() {
    if (dialog?.open) dialog.close();
    dialog?.remove();
    dialog = undefined;
    plan = createWeek();
    activeDay = 0;
    bodyPickerOpen = false;
  }
  window.StriveLibrary = { open, reset };
  for (const selector of [
    "#emptyStateView .welcome-actions",
    "#tab-overview",
  ]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-ghost lib-open";
    button.setAttribute("aria-haspopup", "dialog");
    button.textContent = "Baza ćwiczeń i plan tygodnia ↗";
    button.addEventListener("click", () => open());
    if (selector === "#tab-overview")
      document.querySelector(selector)?.prepend(button);
    else document.querySelector(selector)?.append(button);
  }
})();
