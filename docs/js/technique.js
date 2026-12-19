(() => {
  "use strict";
  // Editorial content only. Names from backups are used for matching, never in the markup.
  const guides = [
    {
      id: "squat",
      name: "Przysiad ze sztangą",
      variant: "Z tyłu • high bar",
      aliases: [
        "high bar squat",
        "high bar back squat",
        "barbell high bar squat",
        "przysiad high bar",
        "przysiad ze sztangą high bar",
        "przysiad ze sztangą wysoko na plecach",
      ],
      labels: ["Ustawienie", "Zejście", "Dół"],
      cues: [
        "Ustaw zabezpieczenia w stojaku. Oprzyj gryf na mięśniach górnej części pleców, poniżej karku. Po zdjęciu sztangi ustabilizuj stopy i napnij tułów.",
        "Uginaj biodra i kolana razem. Prowadź kolana w kierunku palców. Utrzymuj kontakt pięty i obu stron przodostopia z podłożem.",
        "Zatrzymaj zejście tam, gdzie nadal kontrolujesz tułów i równowagę. Kolana mogą wychodzić przed palce.",
      ],
      back: "Odepchnij podłoże. Prowadź biodra i barki w górę razem, aż wyprostujesz nogi.",
      check:
        "Jeśli odrywają się pięty lub tracisz równowagę, skróć zejście. Z mniejszym ciężarem sprawdź wygodny rozstaw stóp.",
      video: ["Jeff Nippard", "bEv6CCg2BC8", 186],
      source: [
        "Squat University",
        "https://squatuniversity.com/2016/03/18/how-to-perfect-the-high-bar-back-squat-2/",
      ],
    },
    {
      id: "bench",
      name: "Wyciskanie sztangi",
      variant: "Ławka pozioma",
      aliases: [
        "bench press",
        "barbell bench press",
        "bench press barbell",
        "flat bench press",
        "barbell flat bench press",
        "flat barbell bench press",
        "wyciskanie sztangi leżąc",
        "wyciskanie sztangi na ławce poziomej",
        "wyciskanie sztangi na ławce płaskiej",
      ],
      labels: ["Nad barkami", "Opuszczanie", "Przy klatce"],
      cues: [
        "Ustaw ramiona asekuracyjne lub poproś o asekurację. Oprzyj stopy, pośladki i górę pleców. Zbliż łopatki, obejmij gryf kciukami i ustaw go nad barkami.",
        "Opuszczaj gryf płynnie w kierunku dolnej części mostka. Patrząc od strony stóp, sprawdź, czy nadgarstki są nad łokciami.",
        "Lekko dotknij klatki, jeśli pozwala na to komfortowy zakres. Utrzymaj napięcie i stabilne oparcie stóp.",
      ],
      back: "Wyciskaj w górę i lekko w stronę barków do wyprostu łokci. Po ostatnim powtórzeniu upewnij się, że obie strony gryfu są nad hakami.",
      check:
        "Nie odbijaj sztangi od klatki. Jeśli odrywasz pośladki lub tracisz kontrolę nad gryfem, zakończ serię i zmniejsz obciążenie.",
      video: ["Jeff Nippard", "vcBig73ojpE", 181],
      source: [
        "StrengthLog",
        "https://www.strengthlog.com/bench-press-for-beginners/",
      ],
    },
    {
      id: "deadlift",
      name: "Martwy ciąg klasyczny",
      variant: "Sztanga • z podłoża",
      aliases: [
        "deadlift",
        "conventional deadlift",
        "barbell deadlift",
        "deadlift barbell",
        "martwy ciąg klasyczny",
        "klasyczny martwy ciąg",
        "martwy ciąg ze sztangą",
      ],
      labels: ["Przy gryfie", "Przy kolanach", "Wyprost"],
      cues: [
        "Ustaw środek stóp pod gryfem. Cofnij biodra, ugnij kolana i chwyć gryf tuż za nogami. Napnij tułów, zanim oderwiesz sztangę od podłoża.",
        "Naciskaj stopami na podłoże. Prostuj kolana i biodra, utrzymując gryf blisko nóg. Nie szarp przy starcie.",
        "Stań prosto z wyprostowanymi biodrami i kolanami. Ręce pozostają długie, a barki nad biodrami.",
      ],
      back: "Cofnij biodra i prowadź gryf w dół przy udach. Gdy minie kolana, zegnij je bardziej i odstaw ciężar. Ustaw się ponownie.",
      check:
        "Unikaj odchylania tułowia w tył na końcu. Jeżeli nie możesz wygodnie dosięgnąć gryfu, przećwicz start ze stabilnych podwyższeń.",
      video: ["Alan Thrall", "MBbyAqvTNkU", 197],
      source: [
        "American Council on Exercise",
        "https://www.acefitness.org/resources/everyone/exercise-library/6/deadlift/",
      ],
    },
    {
      id: "rdl",
      name: "Rumuński martwy ciąg",
      variant: "Sztanga • start w staniu",
      aliases: [
        "romanian deadlift",
        "barbell romanian deadlift",
        "romanian deadlift barbell",
        "rdl",
        "barbell rdl",
        "rumuński martwy ciąg",
        "martwy ciąg rumuński",
        "rumuński martwy ciąg ze sztangą",
      ],
      labels: ["Start u góry", "Biodra w tył", "Koniec skłonu"],
      cues: [
        "Zacznij w staniu z gryfem przy udach. Ustaw stopy mniej więcej na szerokość bioder. Lekko ugnij kolana i napnij tułów.",
        "Cofaj biodra. Pozwól tułowiowi pochylić się razem z miednicą. Trzymaj sztangę blisko nóg, ramiona swobodnie wyprostowane.",
        "Zakończ skłon, kiedy czujesz rozciąganie tyłu ud i dalsze zejście wymagałoby zmiany ustawienia pleców. Wysokość gryfu będzie indywidualna.",
      ],
      back: "Naciśnij stopami na podłoże i wyprostuj biodra. Zakończ w pionie z gryfem przy udach.",
      check:
        "Nie sięgaj sztangą do podłogi na siłę. Jeżeli biodra przestają się cofać, a kolana coraz bardziej się uginają, spróbuj płytszego skłonu.",
      video: ["Jeff Nippard", "_oyxCn2iSjU", 164],
      source: [
        "E3 Rehab",
        "https://e3rehab.com/how-to-perform-romanian-deadlifts-rdls/",
      ],
    },
    {
      id: "row",
      name: "Wiosłowanie sztangą",
      variant: "Nachwyt • stały opad tułowia",
      aliases: [
        "barbell bent over row",
        "bent over barbell row",
        "bent over row barbell",
        "barbell row",
        "wiosłowanie sztangą nachwytem",
        "wiosłowanie sztangą w opadzie tułowia",
        "wiosłowanie sztangą w opadzie nachwytem",
      ],
      labels: ["Opad", "Przyciąganie", "Przy brzuchu"],
      cues: [
        "Chwyć sztangę nachwytem. Lekko ugnij kolana, cofnij biodra i pochyl stabilny tułów. Pozwól ramionom wyprostować się pod barkami.",
        "Kieruj łokcie w tył. Prowadź gryf ku brzuchowi, utrzymując podobny kąt tułowia przez całe powtórzenie.",
        "Zbliż gryf do brzucha w kontrolowanym zakresie. Pozwól łopatkom zbliżyć się do siebie. Zachowaj szyję w linii tułowia.",
      ],
      back: "Powoli prostuj łokcie, pozwalając łopatkom rozsunąć się. Przed kolejnym powtórzeniem zatrzymaj kołysanie.",
      check:
        "Gdy do każdego przyciągnięcia potrzebujesz wyprostu bioder, zmniejsz ciężar. Ten wariant zaczyna się ze zwisu sztangi.",
      video: ["Alan Thrall", "G8l_8chR5BE"],
      source: [
        "American Council on Exercise",
        "https://www.acefitness.org/resources/everyone/exercise-library/12/bent-over-row/",
      ],
    },
    {
      id: "press",
      name: "Wyciskanie nad głowę",
      variant: "Stojąc • sztanga bez wybicia",
      aliases: [
        "standing barbell shoulder press",
        "barbell overhead press",
        "overhead press barbell",
        "standing barbell overhead press",
        "strict press",
        "military press",
        "ohp",
        "wyciskanie żołnierskie",
        "wyciskanie sztangi nad głowę stojąc",
      ],
      labels: ["Przy barkach", "Mijanie twarzy", "Nad głową"],
      cues: [
        "Zdejmij gryf ze stojaków na wysokości górnej części klatki. Złap go nieco szerzej niż barki. Napnij brzuch i pośladki.",
        "Cofnij lekko głowę, by zrobić miejsce dla gryfu. Wyciskaj blisko twarzy bez wybicia z nóg.",
        "Gdy gryf minie czoło, ustaw głowę między ramionami. Wyprostuj łokcie i utrzymaj sztangę w równowadze nad środkiem stóp.",
      ],
      back: "Lekko cofnij głowę i opuść gryf do górnej części klatki. Zatrzymaj ruch przed następnym powtórzeniem.",
      check:
        "Jeśli dla uzyskania wyprostu musisz mocno odchylić tułów, zmniejsz ciężar. Pozwól łopatkom poruszać się wraz z ramionami.",
      video: ["Jeff Nippard", "_RlRDWO2jfg", 128],
      source: ["StrengthLog", "https://www.strengthlog.com/overhead-press/"],
    },
    {
      id: "pullup",
      name: "Podciąganie nachwytem",
      variant: "Drążek • bez zamachu",
      aliases: [
        "pull up",
        "pull ups",
        "pullup",
        "pullups",
        "overhand pull up",
        "pronated pull up",
        "podciąganie nachwytem",
        "podciąganie na drążku nachwytem",
      ],
      labels: ["Zwis", "Podciągnięcie", "Nad drążkiem"],
      cues: [
        "Złap stabilny drążek nachwytem nieco szerzej niż barki. Zacznij w kontrolowanym zwisie z wyprostowanymi łokciami, jeśli to komfortowe.",
        "Prowadź łokcie w dół w kierunku tułowia. Trzymaj nogi spokojnie i pozwól łopatkom poruszać się w trakcie ruchu.",
        "Unieś brodę nad drążek, jeśli możesz to zrobić bez wyciągania szyi. Zatrzymaj się na moment.",
      ],
      back: "Opuść się płynnie do kontrolowanego zwisu. Poczekaj, aż ciało przestanie się kołysać.",
      check:
        "Jeśli musisz wybijać się nogami lub spadasz bez kontroli, użyj maszyny ze wspomaganiem, aby przećwiczyć cały ruch.",
      video: ["Jeff Nippard", "Hdc7Mw6BIEE", 168],
      source: ["StrengthLog", "https://www.strengthlog.com/pull-up/"],
    },
    {
      id: "pushup",
      name: "Pompka klasyczna",
      variant: "Podpór na dłoniach i palcach stóp",
      aliases: [
        "push up",
        "push ups",
        "pushup",
        "pushups",
        "pompki",
        "pompka",
        "pompki klasyczne",
        "pompka klasyczna",
      ],
      labels: ["Podpór", "Zejście", "Tuż nad podłożem"],
      cues: [
        "Ustaw dłonie nieco szerzej niż barki. Rozłóż palce. Oprzyj się na palcach stóp, napnij tułów i pośladki.",
        "Uginaj łokcie skośnie w tył. Opuszczaj klatkę i biodra razem, pozwalając łopatkom zbliżać się do siebie.",
        "Zbliż klatkę do podłoża w wygodnym zakresie. Zachowaj linię tułowia, bez wysuwania głowy do przodu.",
      ],
      back: "Odepchnij podłoże do wyprostu łokci. Pozwól łopatkom rozsunąć się u góry.",
      check:
        "Jeśli biodra opadają szybciej niż klatka, oprzyj dłonie na stabilnym podwyższeniu i powtórz ruch z mniejszym oporem.",
      video: ["E3 Rehab", "GX87fbBd78A", 31],
      source: [
        "E3 Rehab",
        "https://e3rehab.com/how-to-perform-perfect-push-ups/",
      ],
    },
  ];
  const normalize = (s) =>
    String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ł/g, "l")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  // The atlas also works independently of the optional weekly planner.
  const equipment = {
    bar: "Sztanga",
    db: "Hantle",
    machine: "Maszyna",
    cable: "Wyciąg",
    band: "Guma",
    bw: "Masa ciała",
    pull: "Drążek",
    bench: "Ławka / stopień",
  };
  const gearIds = {
    bar: [
      "bench",
      "squat",
      "deadlift",
      "press",
      "rdl",
      "row",
      "barbell-shrug",
      "barbell-curl",
      "barbell-lying-triceps-extension",
      "barbell-wrist-curl",
      "front-squat",
      "hip-thrust",
      "barbell-standing-calf-raise",
      "incline-bench-press",
      "decline-bench-press",
      "pendlay-row",
      "t-bar-row",
      "seal-row",
      "barbell-preacher-curl",
      "close-grip-bench-press",
      "sumo-deadlift",
      "good-morning",
    ],
    pull: ["pullup", "inverted-row", "chin-up", "hanging-leg-raise"],
    bw: [
      "pushup",
      "close-grip-push-up",
      "air-squat",
      "glute-bridge",
      "plank",
      "side-plank",
      "crunch",
      "dead-bugs",
      "floor-back-extension",
      "bar-dip",
      "kneeling-ab-wheel-roll-out",
      "hollow-hold",
      "lying-leg-raise",
    ],
    db: [
      "dumbbell-chest-press",
      "dumbbell-incline-press",
      "dumbbell-chest-fly",
      "dumbbell-row",
      "dumbbell-front-raise",
      "dumbbell-shoulder-press",
      "dumbbell-lateral-raise",
      "reverse-dumbbell-flyes",
      "dumbbell-shrug",
      "dumbbell-curl",
      "hammer-curl",
      "dumbbell-standing-triceps-extension",
      "dumbbell-wrist-curl",
      "farmers-walk",
      "goblet-squat",
      "dumbbell-romanian-deadlift",
      "arnold-press",
      "seated-dumbbell-shoulder-press",
      "incline-dumbbell-curl",
      "concentration-curl",
      "dumbbell-lunge",
    ],
    machine: [
      "machine-chest-fly",
      "machine-chest-press",
      "seated-machine-row",
      "machine-lateral-raise",
      "reverse-machine-fly",
      "machine-bicep-curl",
      "leg-press",
      "leg-extension",
      "seated-leg-curl",
      "lying-leg-curl",
      "hip-thrust-machine",
      "seated-calf-raise",
      "calf-raise-in-leg-press",
      "machine-shoulder-press",
      "hack-squat-machine",
      "hip-abduction-machine",
      "hip-adduction-machine",
    ],
    band: [
      "resistance-band-chest-fly",
      "resistance-band-lateral-raise",
      "band-pull-apart",
      "resistance-band-curl",
    ],
    cable: [
      "cable-close-grip-seated-row",
      "lat-pulldown-with-pronated-grip",
      "cable-front-raise",
      "cable-lateral-raise",
      "face-pull",
      "tricep-pushdown-with-bar",
      "cable-crunch",
      "standing-cable-chest-fly",
      "straight-arm-lat-pulldown",
      "lat-pulldown-with-supinated-grip",
      "reverse-cable-fly",
      "cable-curl-with-bar",
      "overhead-cable-triceps-extension",
      "cable-pull-through",
      "pallof-press",
    ],
    bench: [
      "bulgarian-split-squat",
      "step-up",
      "back-extension",
      "incline-push-up",
    ],
  };
  const gearById = new Map(
    Object.entries(gearIds).flatMap(([gear, ids]) =>
      ids.map((id) => [id, gear]),
    ),
  );

  const drawings = new Map();
  for (const group of window.StriveAtlasModules || []) {
    for (const g of group.guides) {
      guides.push({ ...g, aliases: [g.id, g.name, ...g.aliases] });
      drawings.set(g.id, group.draw);
    }
  }
  const originalDrawing = window.StriveMovement;
  window.StriveMovement = (id, phase) =>
    (drawings.get(id) || originalDrawing)(id, phase);

  const musclesApi = window.StriveMuscles || null;
  const categories = musclesApi?.categories || {
    chest: "Klatka piersiowa",
    back: "Plecy",
    shoulders: "Barki",
    arms: "Ramiona",
    legs: "Nogi i pośladki",
    core: "Brzuch i grzbiet",
  };
  const categoryOrder = Object.keys(categories);

  const byId = new Map(guides.map((g) => [g.id, g]));
  const byAlias = new Map();
  for (const guide of guides) {
    guide.gear = gearById.get(guide.id);
    const prof = musclesApi?.profile(guide.id);
    if (prof) {
      guide.category = prof.category;
      guide.categoryName = prof.categoryName;
      guide.pattern = prof.pattern;
      guide.patternName = prof.patternName;
      guide.patternShort = prof.patternShort;
      guide.muscles = prof.muscles;
    }
    for (const alias of guide.aliases) {
      const key = normalize(alias);
      // A shared name does not identify a unique variant.
      byAlias.set(
        key,
        byAlias.has(key) && byAlias.get(key) !== guide ? undefined : guide,
      );
    }
  }

  const keywords = new Map(
    guides.map((g) => {
      const worked = musclesApi
        ? musclesApi
            .ranked(g.id)
            .filter((m) => m.level >= 3)
            .map((m) => m.name)
        : [];
      return [
        g,
        normalize(
          [
            g.name,
            g.variant,
            g.id,
            ...g.aliases,
            equipment[g.gear],
            g.categoryName || "",
            g.patternName || "",
            ...worked,
          ].join(" "),
        ),
      ];
    }),
  );

  function search(query = "", gear = "", category = "") {
    const terms = normalize(query).split(" ").filter(Boolean);
    return guides.filter(
      (g) =>
        (!gear || g.gear === gear) &&
        (!category || g.category === category) &&
        terms.every((term) => keywords.get(g).includes(term)),
    );
  }

  function match(name) {
    return byAlias.get(normalize(name));
  }

  function categoryMatches(guide, value) {
    const category = normalize(value);
    if (/smith|kettlebell|smita/.test(category)) return false;
    const known = [
      ["db", /dumbbell|hant/],
      ["bar", /barbell|sztang/],
      ["cable", /cable|wyciag/],
      ["band", /band|gum|tasm/],
      ["machine", /machine|maszyn/],
    ].find(([, pattern]) => pattern.test(category));
    if (/body ?weight|masa ciala/.test(category))
      return ["bw", "pull", "bench"].includes(guide.gear);
    return !known || known[0] === guide.gear;
  }

  function trigger(ex, definition) {
    const found = match(ex.name);
    const guide =
      found && categoryMatches(found, definition?.category) ? found : undefined;
    const label = guide
      ? `Technika, animacja i mięśnie · ${guide.name} · ${guide.categoryName || guide.variant}`
      : "Wybierz technikę z atlasu";
    return `<button type="button" class="tech-open" data-tech="${guide?.id || ""}" aria-haspopup="dialog">${label} <span aria-hidden="true">↗</span></button>`;
  }

  window.StriveTechnique = {
    open,
    openBody,
    match,
    trigger,
    guides,
    categories,
    equipment,
    search,
    has: (id) => byId.has(id),
  };

  if (typeof document === "undefined") return;

  const modal = document.createElement("dialog");
  modal.id = "techDialog";
  modal.setAttribute("aria-labelledby", "techHeading");
  document.body.append(modal);
  modal.addEventListener("close", () => window.StriveAnimator?.stop());

  const escapeLink = (url, name) =>
    `<a href="${url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${name} ↗</a>`;

  let saved;
  let currentTab = "catalog";
  let selectedMuscle = "chest";
  let bodyMinLevel = 1;

  function thumbPhase(id) {
    return ["plank", "side-plank", "hollow-hold", "cable-pull-through"].includes(
      id,
    )
      ? 1
      : 2;
  }

  function openBody(muscleId) {
    currentTab = "body";
    if (muscleId && musclesApi?.muscles?.[muscleId]) selectedMuscle = muscleId;
    saved = undefined;
    open("");
  }

  function open(id) {
    window.StriveAnimator?.stop();
    const guide = byId.get(id);
    if (!modal.open) {
      saved = undefined;
    } else if (guide) {
      if (modal.querySelector("#techQuery")) {
        saved = {
          tab: "catalog",
          query: modal.querySelector("#techQuery").value,
          gear: modal.querySelector("#techGear").value,
          category:
            modal.querySelector(".tech-cat-chips [aria-pressed='true']")
              ?.dataset.techCat || "",
          top: modal.scrollTop,
          id,
        };
      } else if (modal.querySelector(".tech-body-layout")) {
        saved = {
          tab: "body",
          muscle: selectedMuscle,
          minLevel: bodyMinLevel,
          top: modal.scrollTop,
          id,
        };
      }
    }

    if (!guide && saved?.tab) {
      currentTab = saved.tab;
      if (saved.muscle) selectedMuscle = saved.muscle;
      if (saved.minLevel) bodyMinLevel = saved.minLevel;
    }

    const header = guide
      ? `<header><button type="button" class="tech-home" data-tech="">← Wróć do atlasu</button>
        <button type="button" class="tech-close" aria-label="Zamknij atlas">×</button></header>`
      : `<header>
        <div class="tech-header-brand">
          <strong>Strive / Atlas ruchu</strong>
          ${
            musclesApi
              ? `<div class="tech-mode-tabs" role="group" aria-label="Widok atlasu">
            <button type="button" data-tech-tab="catalog" aria-pressed="${currentTab === "catalog"}">Katalog (${guides.length})</button>
            <button type="button" data-tech-tab="body" aria-pressed="${currentTab === "body"}">Mapa mięśni</button>
          </div>`
              : ""
          }
        </div>
        <button type="button" class="tech-close" aria-label="Zamknij atlas">×</button></header>`;

    modal.innerHTML =
      header +
      (guide
        ? detail(guide)
        : currentTab === "body" && musclesApi
          ? bodyView()
          : directory());

    if (!modal.open) modal.showModal();

    if (guide) {
      window.StriveAnimator?.mount(modal, guide.id, guide.labels);
      modal.scrollTop = 0;
      modal.querySelector("h2")?.focus({ preventScroll: true });
      return;
    }

    if (currentTab === "body" && musclesApi) {
      wireBodyView();
      if (saved?.tab === "body") {
        modal.scrollTop = saved.top;
        modal
          .querySelector(`[data-tech="${saved.id}"]`)
          ?.focus({ preventScroll: true });
        return;
      }
      modal.scrollTop = 0;
      modal.querySelector("h2")?.focus({ preventScroll: true });
      return;
    }

    wireDirectory();
    if (saved?.tab === "catalog") {
      modal.scrollTop = saved.top;
      modal
        .querySelector(`[data-tech="${saved.id}"]`)
        ?.focus({ preventScroll: true });
      return;
    }
    modal.scrollTop = 0;
    modal.querySelector("h2")?.focus({ preventScroll: true });
  }

  function wireDirectory() {
    const input = modal.querySelector("#techQuery");
    const gear = modal.querySelector("#techGear");
    const chips = [...modal.querySelectorAll("[data-tech-cat]")];
    let activeCat = saved?.category || "";
    input.value = saved?.query || "";
    gear.value = saved?.gear || "";

    const syncChips = () => {
      for (const chip of chips) {
        chip.setAttribute("aria-pressed", String(chip.dataset.techCat === activeCat));
      }
    };

    const filter = () => {
      const found = new Set(
        search(input.value, gear.value, activeCat).map((g) => g.id),
      );
      let visibleGroups = 0;
      for (const section of modal.querySelectorAll(".tech-group")) {
        let count = 0;
        for (const button of section.querySelectorAll(".tech-directory button")) {
          const ok = found.has(button.dataset.tech);
          button.hidden = !ok;
          if (ok) count++;
        }
        section.hidden = count === 0;
        const badge = section.querySelector(".tech-group-count");
        if (badge) badge.textContent = String(count);
        if (count > 0) visibleGroups++;
      }
      modal.querySelector("#techCount").textContent = found.size
        ? `Wyniki · ${found.size} / ${guides.length}` +
          (activeCat ? ` · ${categories[activeCat]}` : ` · ${visibleGroups} kat.`)
        : "Brak wyników. Zmień nazwę, kategorię lub sprzęt.";
    };

    input.addEventListener("input", filter);
    gear.addEventListener("change", filter);
    for (const chip of chips) {
      chip.addEventListener("click", () => {
        activeCat = chip.dataset.techCat;
        syncChips();
        filter();
      });
    }
    syncChips();
    filter();
  }

  function directory() {
    const grouped = categoryOrder.map((key) => ({
      key,
      name: categories[key],
      items: guides.filter((g) => g.category === key),
    }));
    const uncategorized = guides.filter((g) => !g.category);
    if (uncategorized.length) {
      grouped.push({ key: "other", name: "Pozostałe", items: uncategorized });
    }
    return `<div class="tech-content">
      <h2 id="techHeading" tabindex="-1">Jak wykonać ćwiczenie?</h2>
      <div class="tech-filters">
        <input id="techQuery" type="search" autocomplete="off" placeholder="Szukaj po nazwie, kategorii lub mięśniu…" aria-label="Nazwa ćwiczenia">
        <select id="techGear" aria-label="Sprzęt"><option value="">Cały sprzęt</option>
        ${Object.entries(equipment)
          .map(([id, label]) => `<option value="${id}">${label}</option>`)
          .join("")}</select>
      </div>
      <div class="tech-cat-chips" role="group" aria-label="Kategorie ćwiczeń">
        <button type="button" data-tech-cat="" aria-pressed="true">Wszystkie <span>${guides.length}</span></button>
        ${grouped
          .map(
            (gr) =>
              `<button type="button" data-tech-cat="${gr.key}" aria-pressed="false">${gr.name} <span>${gr.items.length}</span></button>`,
          )
          .join("")}
      </div>
      <p id="techCount" role="status"></p>
      <div class="tech-groups">${grouped
        .map(
          (gr) => `<section class="tech-group" data-group-cat="${gr.key}">
          <div class="tech-group-head"><h3>${gr.name}</h3><span class="tech-group-count">${gr.items.length}</span></div>
          <div class="tech-directory">${gr.items
            .map((g) => {
              const top = musclesApi
                ? musclesApi
                    .ranked(g.id)
                    .filter((m) => m.level === 4)
                    .slice(0, 2)
                    .map((m) => m.short)
                    .join(" · ")
                : "";
              return `<button type="button" data-tech="${g.id}">
                ${window.StriveMovement(g.id, thumbPhase(g.id))}
                <div class="tech-card-tags">
                  ${g.patternShort ? `<em>${g.patternShort}</em>` : ""}
                  ${top ? `<i class="tech-card-muscle">${top}</i>` : ""}
                </div>
                <strong>${g.name}</strong>
                <span>${g.variant}</span>
              </button>`;
            })
            .join("")}</div>
        </section>`,
        )
        .join("")}</div>
    </div>`;
  }

  function bodyResultsMarkup(muscleId, minLvl) {
    const meta = musclesApi.muscles[muscleId];
    const allHits = musclesApi.forMuscle(muscleId, 1);
    const hits = allHits.filter((h) => h.level >= minLvl && byId.has(h.id));
    const strongCount = allHits.filter((h) => h.level >= 3 && byId.has(h.id)).length;
    return `
      <div class="tech-body-res-head">
        <div>
          <span class="tech-badge tech-badge-cat">${meta.side}</span>
          <h3>${meta.name}</h3>
          <p class="tech-body-sub">Ćwiczenia angażujące ten mięsień: <strong>${hits.length}</strong>${minLvl > 1 ? ` z ${allHits.length}` : ""}</p>
        </div>
        <div class="tech-body-levels" role="group" aria-label="Stopień zaangażowania">
          <button type="button" data-body-min="1" aria-pressed="${minLvl === 1}">Wszystkie (${allHits.length})</button>
          <button type="button" data-body-min="3" aria-pressed="${minLvl === 3}">Główne i silne (${strongCount})</button>
        </div>
      </div>
      ${musclesApi.legend()}
      <div class="tech-body-list">${
        hits.length
          ? hits
              .map((h) => {
                const g = byId.get(h.id);
                const textCol = h.level >= 3 ? "#ffffff" : "#5a1315";
                return `<button type="button" class="tech-body-item" data-tech="${g.id}">
                  <span class="tech-body-thumb">${window.StriveMovement(g.id, thumbPhase(g.id))}</span>
                  <span class="tech-body-info">
                    <strong>${g.name}</strong>
                    <small>${g.categoryName} · ${equipment[g.gear]} · ${g.patternShort}</small>
                  </span>
                  <span class="tech-body-deg" style="background:${h.color};color:${textCol}">${h.shortLabel} · ${h.level}/4</span>
                </button>`;
              })
              .join("")
          : `<p class="tech-body-empty">Brak ćwiczeń przy tym progu — wybierz „Wszystkie”.</p>`
      }</div>`;
  }

  function bodyView() {
    const meta = musclesApi.muscles[selectedMuscle];
    return `<div class="tech-content">
      <h2 id="techHeading" tabindex="-1">Wybierz mięsień na sylwetce</h2>
      <p class="tech-body-lead">Kliknij wybrany mięsień z przodu lub z tyłu ciała, aby wyświetlić ćwiczenia uporządkowane od największego zaangażowania.</p>
      <div class="tech-body-layout">
        <div class="tech-body-stage">
          <div class="tech-body-hover" id="techBodyHover" role="status">Wybrany mięsień: <strong>${meta.name}</strong> (${meta.side})</div>
          <div class="tech-body-svg-wrap" id="techBodySvgWrap">
            ${musclesApi.svg(null, { interactive: true, selected: selectedMuscle, className: "muscle-svg muscle-picker-svg" })}
          </div>
          <div class="tech-muscle-chips" role="group" aria-label="Szybki wybór mięśnia">
            ${Object.entries(musclesApi.muscles)
              .map(
                ([id, info]) =>
                  `<button type="button" data-pick-zone="${id}" aria-pressed="${id === selectedMuscle}">${info.short}</button>`,
              )
              .join("")}
          </div>
        </div>
        <div class="tech-body-results" id="techBodyResults">
          ${bodyResultsMarkup(selectedMuscle, bodyMinLevel)}
        </div>
      </div>
    </div>`;
  }

  function wireBodyView() {
    const svgWrap = modal.querySelector("#techBodySvgWrap");
    const resultsEl = modal.querySelector("#techBodyResults");
    const hoverEl = modal.querySelector("#techBodyHover");
    const chips = [...modal.querySelectorAll("[data-pick-zone]")];

    function updateSelection(muscleId) {
      if (!musclesApi.muscles[muscleId]) return;
      selectedMuscle = muscleId;
      const meta = musclesApi.muscles[selectedMuscle];
      hoverEl.innerHTML = `Wybrany mięsień: <strong>${meta.name}</strong> (${meta.side})`;
      svgWrap.innerHTML = musclesApi.svg(null, {
        interactive: true,
        selected: selectedMuscle,
        className: "muscle-svg muscle-picker-svg",
      });
      for (const chip of chips) {
        chip.setAttribute(
          "aria-pressed",
          String(chip.dataset.pickZone === selectedMuscle),
        );
      }
      resultsEl.innerHTML = bodyResultsMarkup(selectedMuscle, bodyMinLevel);
    }

    svgWrap.addEventListener("click", (e) => {
      const zone = e.target.closest("[data-muscle]");
      if (zone) updateSelection(zone.dataset.muscle);
    });

    svgWrap.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const zone = e.target.closest("[data-muscle]");
      if (zone) {
        e.preventDefault();
        updateSelection(zone.dataset.muscle);
      }
    });

    svgWrap.addEventListener("pointerover", (e) => {
      const zone = e.target.closest("[data-muscle]");
      if (!zone) return;
      const id = zone.dataset.muscle;
      const meta = musclesApi.muscles[id];
      if (meta) {
        hoverEl.innerHTML = `${id === selectedMuscle ? "Wybrany" : "Podgląd"}: <strong>${meta.name}</strong> (${meta.side})`;
      }
      for (const z of svgWrap.querySelectorAll(`[data-muscle="${id}"]`)) {
        z.classList.add("is-hovered");
      }
    });

    svgWrap.addEventListener("pointerout", (e) => {
      const zone = e.target.closest("[data-muscle]");
      if (!zone) return;
      for (const z of svgWrap.querySelectorAll(".is-hovered")) {
        z.classList.remove("is-hovered");
      }
      const meta = musclesApi.muscles[selectedMuscle];
      hoverEl.innerHTML = `Wybrany mięsień: <strong>${meta.name}</strong> (${meta.side})`;
    });

    for (const chip of chips) {
      chip.addEventListener("click", () => updateSelection(chip.dataset.pickZone));
    }

    resultsEl.addEventListener("click", (e) => {
      const lvlBtn = e.target.closest("[data-body-min]");
      if (lvlBtn) {
        bodyMinLevel = Number(lvlBtn.dataset.bodyMin) || 1;
        resultsEl.innerHTML = bodyResultsMarkup(selectedMuscle, bodyMinLevel);
      }
    });
  }

  function detail(g) {
    const [author, videoId, seconds] = g.video || [];
    const time = seconds
      ? Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0")
      : "";
    const videoUrl =
      "https://www.youtube.com/watch?v=" +
      videoId +
      (seconds ? "&amp;t=" + seconds + "s" : "");
    const animHtml = window.StriveAnimator?.markup(g.id, g.labels) || "";
    const muscleHtml = musclesApi?.panel(g.id) || "";
    const gearName = equipment[g.gear] || "";
    const variantText =
      gearName && !normalize(g.variant).includes(normalize(gearName))
        ? `${gearName} • ${g.variant}`
        : g.variant;
    return `<div class="tech-content">
      <div class="tech-meta-badges">
        ${g.categoryName ? `<span class="tech-badge tech-badge-cat">${g.categoryName}</span>` : ""}
        ${g.patternName ? `<span class="tech-badge">${g.patternName}</span>` : ""}
        <span class="tech-variant">${variantText}</span>
      </div>
      <h2 tabindex="-1" id="techHeading">${g.name}</h2>
      ${
        animHtml || muscleHtml
          ? `<div class="tech-hero-grid">${animHtml}${muscleHtml}</div>`
          : ""
      }
      <ol class="tech-steps">${g.cues
        .map(
          (cue, i) => `<li>
        <div class="tech-art">${window.StriveMovement(g.id, i)}</div>
        <h3><span>0${i + 1}</span> ${g.labels[i]}</h3><p>${cue}</p></li>`,
        )
        .join("")}</ol>
      <div class="tech-notes"><p><b>↩ Powrót</b>${g.back}</p><p><b>Na co uważać</b>${g.check}</p></div>
      <p class="tech-safety">Schemat i animacja pokazują przykład pełnego zakresu ruchu. Dobierz zakres do swojej kontroli ruchu. Jeśli pojawia się ból, przerwij ćwiczenie.
      ${escapeLink("https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/weight-training/art-20045842", "Mayo Clinic")}</p>
      <div class="tech-links"><span>Opis · ${escapeLink(g.source[1], g.source[0])}</span>
      ${videoId ? `<span>Film po angielsku · ${escapeLink(videoUrl, author + " na YouTube" + (time ? " " + time : ""))}</span>` : ""}</div>
    </div>`;
  }

  modal.addEventListener("click", (e) => {
    if (e.target.closest(".tech-close")) {
      modal.close();
      return;
    }
    const tabBtn = e.target.closest("[data-tech-tab]");
    if (tabBtn) {
      currentTab = tabBtn.dataset.techTab;
      saved = undefined;
      open("");
    }
  });

  document.addEventListener("click", (e) => {
    const bodyBtn = e.target.closest("[data-tech-body]");
    if (bodyBtn) {
      openBody(bodyBtn.dataset.techBody);
      return;
    }
    const button = e.target.closest("[data-tech]");
    if (button) open(button.dataset.tech);
  });

  const actions = document.querySelector("#emptyStateView .welcome-actions");
  if (actions) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tech-open";
    button.setAttribute("aria-haspopup", "dialog");
    button.dataset.tech = "";
    button.textContent = `Atlas techniki · ${guides.length} ćwiczeń ↗`;
    actions.append(button);

    if (musclesApi) {
      const bodyBtn = document.createElement("button");
      bodyBtn.type = "button";
      bodyBtn.className = "tech-open tech-open-body";
      bodyBtn.setAttribute("aria-haspopup", "dialog");
      bodyBtn.dataset.techBody = "chest";
      bodyBtn.textContent = "Mapa mięśni · wybierz na ciele ↗";
      actions.append(bodyBtn);
    }
  }
})();
