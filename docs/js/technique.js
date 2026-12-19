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
  const byAlias = new Map(
    guides.flatMap((g) => g.aliases.map((alias) => [normalize(alias), g])),
  );
  function match(name) {
    return byAlias.get(normalize(name));
  }
  function trigger(ex, definition) {
    const category = normalize(definition?.category);
    const incompatible =
      /machine|dumbbell|cable|kettlebell|smith|maszyn|hant|wyciag/.test(
        category,
      );
    const guide = incompatible ? undefined : match(ex.name);
    const label = guide
      ? "Technika · " + guide.name + " · " + guide.variant
      : "Wybierz technikę z atlasu";
    return `<button type="button" class="tech-open" data-tech="${guide?.id || ""}" aria-haspopup="dialog">${label} <span aria-hidden="true">↗</span></button>`;
  }
  window.StriveTechnique = { open, match, trigger, guides };
  if (typeof document === "undefined") return;

  const modal = document.createElement("dialog");
  modal.id = "techDialog";
  modal.setAttribute("aria-labelledby", "techHeading");
  document.body.append(modal);
  const escapeLink = (url, name) =>
    `<a href="${url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${name} ↗</a>`;
  function open(id) {
    const guide = guides.find((g) => g.id === id);
    const header = `<header><button type="button" class="tech-home" data-tech="">${guide ? "← Wszystkie ćwiczenia" : "Strive  /  Atlas ruchu"}</button>
      <button type="button" class="tech-close" aria-label="Zamknij atlas">×</button></header>`;
    modal.innerHTML = header + (guide ? detail(guide) : directory());
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    modal.querySelector("h2").focus({ preventScroll: true });
  }
  function directory() {
    return `<div class="tech-content"><h2 id="techHeading" tabindex="-1">Jak wykonać ćwiczenie?</h2>
      <p>Wybierz wariant, który ćwiczysz. Każda karta pokazuje pozycję początkową, przebieg ruchu i powrót.</p>
      <div class="tech-directory">${guides
        .map(
          (
            g,
          ) => `<button type="button" data-tech="${g.id}">${window.StriveMovement(g.id, 2)}
        <strong>${g.name}</strong><span>${g.variant}</span></button>`,
        )
        .join("")}</div></div>`;
  }
  function detail(g) {
    const [author, videoId, seconds] = g.video;
    const time = seconds
      ? Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0")
      : "";
    const videoUrl =
      "https://www.youtube.com/watch?v=" +
      videoId +
      (seconds ? "&amp;t=" + seconds + "s" : "");
    return `<div class="tech-content">
      <div class="tech-variant">${g.variant}</div>
      <h2 tabindex="-1" id="techHeading">${g.name}</h2>
      <ol class="tech-steps">${g.cues
        .map(
          (cue, i) => `<li>
        <div class="tech-art">${window.StriveMovement(g.id, i)}</div>
        <h3><span>0${i + 1}</span> ${g.labels[i]}</h3><p>${cue}</p></li>`,
        )
        .join("")}</ol>
      <div class="tech-notes"><p><b>↩ Powrót</b>${g.back}</p><p><b>Na co uważać</b>${g.check}</p></div>
      <p class="tech-safety">Schemat pokazuje przykład. Dobierz zakres do swojej kontroli ruchu. Jeśli pojawia się ból, przerwij ćwiczenie.
      ${escapeLink("https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/weight-training/art-20045842", "Mayo Clinic")}</p>
      <div class="tech-links"><span>Opis · ${escapeLink(g.source[1], g.source[0])}</span>
      <span>Film po angielsku · ${escapeLink(videoUrl, author + " na YouTube " + time)}</span></div>
    </div>`;
  }
  modal.addEventListener("click", (e) => {
    if (e.target.closest(".tech-close")) modal.close();
  });
  document.addEventListener("click", (e) => {
    const button = e.target.closest("[data-tech]");
    if (button) open(button.dataset.tech);
  });
  const button = document.createElement("button");
  button.type = "button";
  button.className = "tech-open";
  button.setAttribute("aria-haspopup", "dialog");
  button.dataset.tech = "";
  button.textContent = "Atlas techniki · 8 ćwiczeń ↗";
  document.querySelector("#emptyStateView .welcome-actions")?.append(button);
})();
