(function (global) {
  "use strict";

  // These are exercise classifications, not measurements of anatomy or strength.
  const groups = {
    chest: ["Klatka piersiowa", "pompki", "lats_upper_back"],
    lats_upper_back: ["Plecy", "wiosłowanie na wyciągu", "chest"],
    quads: ["Przód uda", "przysiad", "hamstrings"],
    hamstrings: ["Tył uda", "uginanie nóg na maszynie", "quads"],
    glutes: ["Pośladki", "unoszenie bioder"],
    calves: ["Łydki", "wspięcia na palce"],
    abs_core: ["Brzuch i tułów", "Pallof press"],
    erector_spinae: ["Prostowniki grzbietu", "wyprost tułowia"],
    front_delts: ["Przód barku", "wyciskanie nad głowę"],
    side_delts: ["Bok barku", "unoszenie ramion bokiem"],
    rear_delts: ["Tył barku", "odwrotne rozpiętki"],
    traps_upper: [
      "Góra mięśnia czworobocznego",
      "wzruszanie ramionami z hantlami",
    ],
    biceps: ["Zginacze łokcia", "uginanie ramion z hantlami", "triceps"],
    triceps: ["Triceps", "prostowanie ramion na wyciągu", "biceps"],
    forearms: ["Przedramiona i chwyt", "spacer farmera"],
  };

  const DAY = 86400000;
  // Convert the local civil date to a day number, so DST does not shift windows.
  function localDay(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return null;
    const d = new Date(sec * 1000);
    if (!Number.isFinite(d.getTime())) return null;
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY;
  }

  const iso = (day) => new Date(day * DAY).toISOString().slice(0, 10);
  const median = (values) => {
    const sorted = [...values].sort((a, b) => a - b);
    return (sorted[2] + sorted[3]) / 2; // six observations
  };

  // Compare matching first work sets, never kilograms across different lifts.
  function weightChanges(entries, end, byId) {
    const series = new Map();
    for (const { session, day } of entries) {
      if (end - day >= 56) break;
      if (!session.routineId) continue;
      for (const ex of session.exercises) {
        if (
          !ex.eid ||
          ex.cls.isNonStrength ||
          ex.cls.isBodyweightDom ||
          ex.cls.isUnclassifiedFallback
        )
          continue;
        const key = JSON.stringify([session.routineId, ex.eid]);
        if (!series.has(key)) series.set(key, []);
        const points = series.get(key);
        const first = ex.workSets[0];
        const usable =
          !ex.isDeload &&
          !ex.setsRaw.some((s) => s.isOutlier) &&
          Number.isFinite(first?.weight) &&
          first.weight > 0 &&
          Number.isInteger(first.reps) &&
          first.reps > 0;
        // Ambiguous or repeated occurrences on a date cannot be a baseline.
        if (points.at(-1)?.day === day) points.at(-1).usable = false;
        else points.push({ day, first, usable, ex, session });
      }
    }
    const changes = [];
    for (const [recent, ...past] of series.values()) {
      if (!recent.usable || end - recent.day >= 7) continue;
      const { weight, reps } = recent.first;
      const baseline = past.slice(0, 6);
      if (
        baseline.length !== 6 ||
        baseline.some(
          (p, i) =>
            !p.usable ||
            p.first.reps !== reps ||
            (i ? baseline[i - 1] : recent).day - p.day >= 10,
        )
      )
        continue;
      const typical = median(baseline.map((p) => p.first.weight));
      const deviation = median(
        baseline.map((p) => Math.abs(p.first.weight - typical)),
      );
      const distance = Math.abs(weight - typical);
      if (
        distance < 2.5 ||
        distance < 0.2 * typical ||
        distance <= 3 * deviation
      )
        continue;
      const labels = [...new Set(recent.ex.cls.directMuscles)]
        .map((id) => byId.get(id)?.label)
        .filter(Boolean);
      if (labels.length)
        changes.push({
          labels,
          exercise: recent.ex.name,
          routine: recent.session.name,
          date: iso(recent.day),
          weight,
          reps,
          typical,
        });
    }
    return changes;
  }

  function compute(index) {
    const entries = [];
    let invalid = 0;
    for (const session of index.sessions) {
      const day = localDay(session.startSec);
      if (day == null) invalid++;
      else entries.push({ session, day });
    }
    if (!entries.length) return null;
    entries.sort((a, b) => b.session.startSec - a.session.startSec);
    const end = entries[0].day;
    const span = end - entries.at(-1).day + 1;
    const rows = Object.entries(groups).map(([id, [label, example, peer]]) => ({
      id,
      label,
      peer,
      example,
      last: null,
      exercises: new Map(),
      direct: 0,
      secondary: 0,
      priorDirect: 0,
      priorSecondary: 0,
      weeks: Array(8).fill(0),
      assisted: Array(8).fill(0),
      signal: null,
    }));
    const byId = new Map(rows.map((row) => [row.id, row]));
    const active = Array(8).fill(false);
    const issues = Array.from({ length: 8 }, () => ({
      unknown: 0,
      outliers: 0,
      duplicates: 0,
      deload: false,
    }));
    const starts = new Set();
    let days = 0,
      previous = null,
      longestGap = 0,
      sets = 0;
    for (const { session, day } of entries) {
      const week = Math.floor((end - day) / 7);
      const issue = issues[week];
      let trained = false;
      for (const ex of session.exercises) {
        if (ex.cls.isNonStrength) continue;
        if (issue)
          issue.outliers += ex.setsRaw.filter((set) => set.isOutlier).length;
        const count = ex.workSets.length;
        if (!count) continue;
        trained = true;
        if (week < 4) sets += count;
        if (issue && ex.isDeload) issue.deload = true;
        const direct = new Set(ex.cls.directMuscles);
        if (
          ex.cls.isUnclassifiedFallback ||
          ![...direct].some((id) => byId.has(id))
        ) {
          if (issue) issue.unknown += count;
          continue;
        }
        // A set can target several groups, but counts only once per group.
        for (const id of new Set([...direct, ...ex.cls.synergistMuscles])) {
          const row = byId.get(id);
          if (!row) continue;
          if (!row.last)
            row.last = {
              date: iso(day),
              name: ex.name,
              direct: direct.has(id),
            };
          if (week >= 8) continue;
          const primary = direct.has(id);
          (primary ? row.weeks : row.assisted)[week] += count;
          if (week >= 4) {
            if (primary) row.priorDirect += count;
            else row.priorSecondary += count;
            continue;
          }
          if (primary) row.direct += count;
          else row.secondary += count;
          const hit = row.exercises.get(ex.eid) || {
            name: ex.name,
            direct: 0,
            secondary: 0,
          };
          if (primary) hit.direct += count;
          else hit.secondary += count;
          row.exercises.set(ex.eid, hit);
        }
      }
      if (!trained || !issue) continue;
      if (starts.has(session.startSec)) issue.duplicates++;
      starts.add(session.startSec);
      active[week] = true;
      if (week < 4 && previous !== day) days++;
      if (week < 7 && previous != null)
        longestGap = Math.max(longestGap, previous - day);
      previous = day;
    }

    const clean = (count) =>
      !invalid &&
      issues
        .slice(0, count)
        .every((w) => !(w.unknown || w.outliers || w.duplicates || w.deload));
    const regular = (count) =>
      span >= count * 7 && active.slice(0, count).every(Boolean);
    const coverageReady = clean(4) && regular(4);
    const weeklyReady = clean(7) && regular(7) && longestGap < 10;
    const priorAvailable = span >= 56 && active.slice(4).every(Boolean);

    for (const row of rows) {
      row.exercises = [...row.exercises.values()].sort(
        (a, b) => b.direct - a.direct || b.secondary - a.secondary,
      );
      const peer = byId.get(row.peer);
      // A gap describes the log only. Secondary work is sufficient to suppress it.
      if (coverageReady && !row.direct && !row.secondary) {
        if (
          priorAvailable &&
          clean(8) &&
          row.weeks.slice(4).filter((n) => n > 0).length >= 3
        ) {
          row.signal = { kind: "pause" };
        } else if (
          peer &&
          peer.weeks.slice(0, 4).filter((n) => n > 0).length >= 3
        ) {
          row.signal = { kind: "gap", peer: peer.label, total: peer.direct };
        }
      }
      if (!weeklyReady) continue;
      const base = row.weeks.slice(1, 7);
      if (base.filter((n) => n > 0).length < 5) continue;
      const typical = median(base);
      const deviation = median(base.map((n) => Math.abs(n - typical)));
      const change = row.weeks[0] - typical;
      const distance = Math.abs(change);
      // Product heuristics, not injury or hypertrophy thresholds. Require both a
      // material absolute change and a change large for this person's history.
      if (
        distance >= 4 &&
        distance >= typical / 2 &&
        distance > 3 * deviation
      ) {
        row.signal = {
          kind: change > 0 ? "up" : "down",
          typical,
          deviation,
          change,
        };
      }
    }
    const alerts = rows.filter((r) => r.signal);
    return {
      start: iso(end - 27),
      end: iso(end),
      weekStart: iso(end - 6),
      priorStart: iso(end - 55),
      priorEnd: iso(end - 28),
      rows,
      days,
      sets,
      alerts,
      weights: invalid ? [] : weightChanges(entries, end, byId),
      coverageReady,
      weeklyReady,
      priorAvailable,
      invalid,
      issues,
    };
  }

  const escape = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  const num = (n) => String(n).replace(".", ",");
  const pick = (row) =>
    global.StriveLibrary
      ? `<button type="button" class="btn btn-ghost" data-pick-muscle="${row.id}">Ćwiczenia · ${row.label}</button>`
      : "";
  const badge = {
    gap: "Brak wpisów",
    pause: "Przerwa",
    up: "Więcej serii",
    down: "Mniej serii",
  };
  function explanation(row, model) {
    const signal = row.signal;
    if (signal.kind === "pause") {
      return `W poprzednich 28 dniach zapisano ${row.priorDirect} serii bezpośrednich. Od ${model.start} inne partie nadal pojawiają się w dzienniku, a ta nie ma nawet serii pomocniczych.
        Sprawdź, czy przerwa była zaplanowana. Ostatnie ćwiczenie tej partii to „${escape(row.last.name)}” (${row.last.date}).`;
    }
    if (signal.kind === "gap") {
      const suggestion = row.last?.direct ? escape(row.last.name) : row.example;
      return `Brak przypisanych serii przez 28 dni. Dla porównania · ${signal.peer} · serie bezpośrednie ${signal.total}.
        Sprawdź, czy w kopii są wszystkie treningi. Jeśli chcesz uwzględnić tę partię, rozważ ćwiczenie „${suggestion}”.
        Liczba serii obu partii może się różnić.`;
    }
    return `Od ${model.weekStart} do ${model.end} liczba serii bezpośrednich wyniosła ${row.weeks[0]}.
      Mediana z 6 poprzednich tygodni to ${num(signal.typical)}. Sprawdź zmianę liczby sesji,
      dobór ćwiczeń i planowane przerwy przed korektą planu.`;
  }

  function detail(row, model) {
    const last = row.last
      ? `Ostatnio · ${row.last.date} · ${escape(row.last.name)} (${row.last.direct ? "bezpośrednio" : "pomocniczo"})`
      : "Brak rozpoznanych serii w historii.";
    const trend =
      row.signal?.typical != null
        ? `<p>Kolejne tygodnie od najstarszego · ${row.weeks.slice(0, 7).reverse().join(" → ")}. Mediana odchyleń bezwzględnych · ${num(row.signal.deviation)}.</p>`
        : "";
    const list = row.exercises
      .map(
        (ex) =>
          `<li>${escape(ex.name)} · ${ex.direct} bezp. / ${ex.secondary} pom.</li>`,
      )
      .join("");
    return `<details class="sb-row"><summary><span>${row.label}
      ${row.signal ? `<small>${badge[row.signal.kind]}</small>` : ""}</span>
      <span>${row.direct} / ${row.secondary}</span>
      <span>${model.priorAvailable ? row.priorDirect + " / " + row.priorSecondary : "—"}</span></summary>
      <div class="sb-detail">
        ${row.signal ? `<p>${explanation(row, model)}</p>` : ""}
        <p>${last}</p>${trend}
        ${list ? `<ul>${list}</ul>` : ""}
        ${pick(row)}
      </div></details>`;
  }

  function quality(model) {
    const weeks = model.issues;
    const sum = (key) => weeks.reduce((acc, w) => acc + w[key], 0);
    const problems = [];
    if (model.invalid) problems.push(`wpisy bez daty · ${model.invalid}`);
    if (sum("unknown"))
      problems.push(`serie bez przypisania · ${sum("unknown")}`);
    if (sum("outliers"))
      problems.push(`odrzucone wartości · ${sum("outliers")}`);
    if (sum("duplicates"))
      problems.push("powtarzające się godziny rozpoczęcia");
    if (weeks.some((w) => w.deload)) problems.push("oznaczony lżejszy trening");
    const notes = [];
    if (problems.length)
      notes.push(
        `W ostatnich 8 tygodniach lub w danych o terminach wykryto ${problems.join(", ")}.`,
      );
    if (!model.coverageReady)
      notes.push(
        "Wstrzymano ocenę braków. Potrzeba 4 tygodni regularnych, czytelnych zapisów.",
      );
    if (!model.weeklyReady)
      notes.push(
        "Porównanie ostatnich 7 dni z poprzednimi 6 tygodniami jest niedostępne.",
      );
    if (!model.priorAvailable)
      notes.push("Kreska oznacza niepełną historię poprzednich 28 dni.");
    return notes.length ? `<p class="sb-note">${notes.join(" ")}</p>` : "";
  }

  function render(container, index) {
    if (!container) return;
    if (!index?.sessions?.length) {
      container.replaceChildren();
      return;
    }
    const model = compute(index);
    if (!model) {
      container.textContent = "Brak dat potrzebnych do porównania partii.";
      return;
    }
    const { alerts, rows, weights } = model;
    const count = alerts.length + weights.length;
    const title = count
      ? `Sprawdź · ${alerts[0]?.label || weights[0].labels.join(" / ")}${count > 1 ? " +" + (count - 1) : ""}`
      : model.coverageReady
        ? "Rozkład serii na partie"
        : "Rozkład serii · ograniczone dane";
    container.innerHTML = `<details class="sb-panel">
      <summary><span><small>Pełny dziennik · poza filtrami raportu</small>
        <strong>${title}</strong>
        <span>${model.start} – ${model.end} · dni treningowe ${model.days} · serie robocze ${model.sets}</span></span></summary>
      <div class="sb-body">
        ${quality(model)}
        ${
          weights.length
            ? `<div class="sb-alerts">${weights
                .map(
                  (w) => `<article>
          <strong>${w.labels.join(" / ")} · Zmiana ciężaru</strong>
          <p>${escape(w.routine)} · ${escape(w.exercise)} · ${w.date}. Pierwsza seria robocza przy ${w.reps} powt. · ${num(w.weight)} kg.
          Mediana 6 poprzednich wykonań przy tej samej liczbie powtórzeń to ${num(w.typical)} kg.
          Sprawdź wpis, jednostkę, sprzęt i cel sesji przed zmianą planu.</p></article>`,
                )
                .join("")}</div>`
            : ""
        }
        ${
          alerts.length
            ? `<div class="sb-alerts">${alerts
                .map(
                  (row) => `<article>
          <strong>${row.label} · ${badge[row.signal.kind]}</strong>
          <p>${explanation(row, model)}</p>${pick(row)}</article>`,
                )
                .join("")}</div>`
            : ""
        }
        <p>W każdej kolumnie podano serie <b>bezpośrednie / pomocnicze</b>. Rozwiń partię, by sprawdzić ćwiczenia.
        Ta sama seria może trafić do kilku partii. Brak przypisania nie wyklucza pracy mięśnia.</p>
        <div class="sb-head"><span>Partia</span><span>Ostatnie 28 dni</span><span>Poprzednie 28 dni</span></div>
        ${rows.map((row) => detail(row, model)).join("")}
        <details class="sb-method"><summary>Jak odczytać sygnały? Metoda i źródła</summary>
          <p>Okna kończą się w dniu ostatniego datowanego wpisu. Poprzedni okres obejmuje ${model.priorStart} – ${model.priorEnd}.
          Pokazujemy jego sumy, jeśli historia sięga początku okresu i każdy tydzień zawiera wpis siłowy. To nie gwarantuje kompletności.</p>
          <p>Model szacuje pracę z nazw i kategorii ćwiczeń. Porównujemy liczbę serii, bez przeliczania kilogramów między ruchami.
          Nie mierzymy rozwoju mięśni, symetrii sylwetki ani ryzyka urazu.</p>
          <p><b>Reguły aplikacji</b> służą do szukania wpisów wartych sprawdzenia. Dla porównania serii wymagamy zapisu siłowego w każdym tygodniu.
          Nieprzypisane serie, wartości odstające, powtórzone terminy sesji, lżejsze treningi lub brak dat ograniczają ocenę.</p>
          <p>Ciężar sprawdzamy osobno. Ostatnie wykonanie w ciągu 7 dni porównujemy z 6 poprzednimi w oknie 56 dni.
          Wymagamy tej samej rutyny, ćwiczenia i liczby powtórzeń pierwszej serii roboczej, różnych dni i odstępów poniżej 10 dni.
          Pomijamy m.in. ruchy z masą ciała, lżejsze sesje oznaczone przy ćwiczeniu i niejednoznaczne wpisy.
          Wyróżniamy różnicę co najmniej 2,5 kg i 20% mediany, większą od trzykrotności mediany bezwzględnych odchyleń.
          Te umowne progi pomagają sprawdzić zapis. Zmiana ciężaru może być celowa.</p>
          <p>Brak obu rodzajów serii przez 4 tygodnie wyróżniamy, gdy ta partia miała serie bezpośrednie w co najmniej 3 z poprzednich 4 tygodni
          albo gdy druga partia ma serie bezpośrednie w co najmniej 3 ostatnich tygodniach spośród 4.
          Sprawdzamy klatkę i plecy, przód i tył uda oraz zginacze łokcia i triceps. To porównania orientacyjne.</p>
          <p>Dla każdej partii porównujemy ostatni tydzień z 6 wcześniejszymi, z których co najmniej 5 musi zawierać serie bezpośrednie tej partii.
          Odstęp co najmniej 10 dni między treningami wstrzymuje sygnał. Różnica względem mediany musi wynosić co najmniej 4 serie i 50% mediany
          oraz przekraczać trzykrotność mediany odchyleń bezwzględnych. To progi robocze bez walidacji klinicznej.</p>
          <p><a target="_blank" rel="noopener noreferrer" href="https://acsm.org/resistance-training-guidelines-update-2026/">ACSM</a>
          zaleca zdrowym dorosłym trening głównych grup mięśni co najmniej dwa razy w tygodniu.
          <a target="_blank" rel="noopener noreferrer" href="https://pubmed.ncbi.nlm.nih.gov/41343037/">Pelland i wsp.</a>
          rozróżniają serie bezpośrednie i pośrednie. Zobacz też ograniczenia
          <a target="_blank" rel="noopener noreferrer" href="https://pubmed.ncbi.nlm.nih.gov/32502973/">wskaźników obciążenia</a> i
          <a target="_blank" rel="noopener noreferrer" href="https://pubmed.ncbi.nlm.nih.gov/35065297/">proporcji siły mięśni uda</a>.</p>
        </details>
      </div></details>`;
  }
  // The full-history view is independent of report filters. Only a new
  // import invalidates the breakdown and closes the expanded rows.
  let currentIndex;
  function update(index, templates) {
    let panel = document.getElementById("balancePanel");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "balancePanel";
      const report =
        document.getElementById("auditContent") ||
        document.getElementById("kpiGrid");
      report.before(panel);
      panel.addEventListener("click", (event) => {
        const button = event.target.closest("[data-pick-muscle]");
        if (button)
          global.StriveLibrary?.open({ muscle: button.dataset.pickMuscle });
      });
    }
    panel.hidden = templates || !index?.sessions?.length;
    if (index !== currentIndex) {
      render(panel, index);
      currentIndex = index;
    }
  }
  global.StriveBalance = { compute, render, update };
})(window);
