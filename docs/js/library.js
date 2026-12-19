// Static exercise index. The ID is the corresponding article slug in StrengthLog's
// exercise directory. A focus label helps people filter, it is not a set credit.
(function () {
  "use strict";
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
    ["leg-press", "Wypychanie ciężaru na suwnicy", "machine", "quads glutes"],
    ["leg-extension", "Prostowanie nóg na maszynie", "machine", "quads"],
    [
      "bulgarian-split-squat",
      "Przysiad bułgarski bez obciążenia",
      "bench",
      "quads glutes",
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
  ].map(([id, name, gear, tags, technique, aliases = "", unit = "powt."]) => ({
    id,
    name,
    gear,
    tags: tags.split(" "),
    technique: technique || id,
    aliases,
    unit,
    en: id.replaceAll("-", " "),
    url: "https://www.strengthlog.com/" + id + "/",
  }));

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

  function search(query, muscle = "", gear = "") {
    const words = normalize(query).split(" ");
    return catalog.filter((ex) => {
      if (gear && ex.gear !== gear) return false;
      if (muscle && !ex.tags.includes(muscle)) return false;
      const text = normalize(
        [
          ex.name,
          ex.en,
          ex.aliases,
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
          `${j + 1}. [${ex.name}](${ex.url}) — ${sets} × ${amount} ${ex.unit}`,
        );
      }
      lines.push("");
    });
    return lines.join("\n");
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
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
          <div class="lib-heading"><h3 id="libCatalogTitle">Baza ćwiczeń</h3><span id="libCount" role="status"></span></div>
          <input type="search" autocomplete="off" id="libQuery" aria-label="Szukaj ćwiczenia po polsku lub angielsku" placeholder="Szukaj po polsku lub angielsku…">
          <div class="lib-filters">
            <select id="libMuscle" aria-label="Partia mięśniowa"><option value="">Wszystkie partie</option>${choices(muscles)}</select>
            <select id="libEquipment" aria-label="Sprzęt główny"><option value="">Cały sprzęt</option>${choices(equipment)}</select>
          </div>
          <div id="libResults"></div>
          <small>Tagi ułatwiają wybór ćwiczeń. Dziennik osobno klasyfikuje pracę mięśni. <a href="${source}" ${outside}>Źródło · StrengthLog ↗</a></small>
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
    );
    get("Count").textContent = `${results.length} / ${catalog.length}`;
    // Only catalog strings appear in HTML. File names, queries and user input never enter it.
    get("Results").innerHTML = results.length
      ? results
          .map(
            (ex) => `
      <article class="lib-option">
        <div>
          <strong>${ex.name}</strong>
          <small>${equipment[ex.gear]} · ${ex.tags.map((t) => muscles[t]).join(" / ")}</small>
          <a href="${ex.url}" title="Opis ćwiczenia w StrengthLog (EN)" ${outside}>${ex.en} ↗</a>
          ${
              window.StriveTechnique?.has?.(ex.technique)
              ? `<button type="button" class="lib-guide" data-guide="${ex.technique}">Technika</button>`
              : ""
          }
        </div>
        <button type="button" class="lib-add" data-lib-add="${ex.id}" aria-label="Dodaj do planu · ${ex.name}">+ Dodaj</button>
      </article>`,
          )
          .join("")
      : `
      <div class="lib-empty">Brak dopasowań. <button type="button" data-action="clear">Wyczyść filtry</button></div>`;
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

  function onClick(event) {
    const btn = event.target.closest("button");
    if (!btn) return;
    const { action, guide, libAdd, libDay, view } = btn.dataset;
    const rows = plan[activeDay];
    get("Status").textContent = "";
    if (view) return show(view);
    if (guide) return window.StriveTechnique?.open(guide);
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
        get("Query").value = get("Muscle").value = get("Equipment").value = "";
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

  function open({ muscle, exercise = "" } = {}) {
    if (!dialog) createDialog();
    get("Query").value =
      catalog.find((x) => x.technique === exercise || x.id === exercise)
        ?.name || exercise;
    get("Muscle").value = Object.hasOwn(muscles, muscle) ? muscle : "";
    get("Equipment").value = "";
    get("Days").innerHTML = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"]
      .map(
        (abbr, i) =>
          `<button type="button" data-lib-day="${i}">${abbr}<span></span></button>`,
      )
      .join("");
    get("Status").textContent = "";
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
