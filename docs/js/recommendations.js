(function (global) {
  "use strict";

  // These are prompts for reviewing the selected data, separate from the rule matrix.
  const card = (kind, title, detail, action, why, exerciseId) => ({
    title, detail, action, why, kind, ...(exerciseId != null ? { exerciseId } : {})
  });
  const label = (name) => String(name || "Bez nazwy").replace(/\s+/g, " ").trim();
  const number = (n) => String(n).replace(".", ",");
  const sets = (n) => n + (n === 1 ? " seria" : /(^|[^1])[234]$/.test(n) ? " serie" : " serii");
  const strength = (s) => s.exercises.filter((e) => !e.cls.isNonStrength && e.workSets.length);
  const sumSets = (rows) => rows.reduce((n, s) => n + s.workingSets, 0);

  // Only surface a missing direction in a fairly broad sample, with repeated
  // evidence for its counterpart. These are display gates, not training targets.
  const directions = {
    horizontal_push: ["vertical_push", "wyciskanie na ławce"],
    vertical_push: ["horizontal_push", "wyciskanie nad głowę"],
    horizontal_pull: ["vertical_pull", "wiosłowanie"],
    vertical_pull: ["horizontal_pull", "ściąganie drążka"],
    knee_dominant: ["hip_hinge", "przysiad"],
    hip_hinge: ["knee_dominant", "martwy ciąg rumuński"],
  };

  function movementGap(scope, sessions) {
    const m = scope.meta;
    if (!m.assessmentAvailable || m.unmappedSets || m.excludedOutliers) return null;
    if (m.isTemplateDryRun) {
      if (sessions.length !== 4 * m.rotationSummary.daysPerWeek ||
          m.rotationSummary.perRoutineWeeklyFreq.some((r) => !r.perWeek)) return null;
    } else if (m.tooShortPeriod || sessions.some((s, i) => !s.startSec ||
        (i > 0 && sessions[i - 1].startSec - s.startSec >= 10 * 86400))) return null;

    const patterns = new Map(scope.patternAudit.map((p) => [p.patternId, p]));
    const primary = Object.keys(directions).map((id) => patterns.get(id));
    if (primary.filter((p) => p?.totalSets > 0).length < 4) return null;
    const candidates = primary.filter((p) => p?.totalSets === 0)
      .map((gap) => {
        const [other, example] = directions[gap.patternId];
        return { gap, other: patterns.get(other), example };
      })
      .filter(({ other }) => other?.daysCount >= 4 && other.totalSets >= 8)
      .sort((a, b) => b.other.totalSets - a.other.totalSets);
    if (!candidates.length) return null;
    const { gap, other, example } = candidates[0];
    // A row without usable work sets may indicate incomplete logging.
    if (scope.sessions.some((s) => s.exercises.some((e) => e.cls.primaryPatternId === gap.patternId))) return null;
    const suitable = (e) => e.cls.primaryPatternId === other.patternId &&
      e.workSets.length >= 2 && !e.isDeload && !e.supersetWith;
    const anchor = sessions.find((s) => strength(s).some(suitable));
    if (!anchor) return null;
    const ex = strength(anchor).find(suitable);
    const counts = gap.pattern + " — 0 serii. " + other.pattern + " — " + sets(other.totalSets) + " w " + other.daysCount + " dniach.";
    if (m.isTemplateDryRun) {
      const repeats = sessions.filter((s) => s.routineId === anchor.routineId).length;
      return card("focus", "Wzorce w planie · sprawdź wariant zamiany",
        "Symulacja na 4 tygodnie. " + counts,
        "Jeśli chcesz uwzględnić oba ruchy, porównaj wariant „" + label(anchor.name) + "”. Zamiana jednej serii „" + label(ex.name) +
        "” na inny ruch (np. " + example + ") da " + sets(repeats) + " brakującego wzorca w rotacji bez zmiany łącznej liczby serii.",
        "To wyliczenie dla szablonu. Równa liczba serii nie oznacza identycznego wysiłku. Celowy wybór jednego kierunku może pasować do planu.", ex.eid);
    }
    return card("focus", "Wzorce w dzienniku · sprawdź zakres",
      m.firstDate + " – " + m.lastDate + " · " + counts,
      "Sprawdź filtry rutyn i zapisy ćwiczeń (np. " + example + "). Jeśli zależy Ci na obu ruchach, otwórz sesję „" +
      label(anchor.name) + "” z " + anchor.date + " i sprawdź, czy w kolejnym bloku zamienić jedną serię „" + label(ex.name) + "”.",
      "Liczymy serie robocze z wybranych treningów. Zero w dzienniku nie dowodzi pominięcia zaplanowanego ćwiczenia.", ex.eid);
  }

  function mappingCheck(sessions) {
    const unknown = new Map();
    for (const s of sessions) {
      for (const ex of strength(s)) {
        if (!ex.cls.isUnclassifiedFallback) continue;
        const row = unknown.get(ex.eid) || { name: ex.name, routine: s.name, count: 0, eid: ex.eid };
        row.count += ex.workSets.length;
        unknown.set(ex.eid, row);
      }
    }
    const top = [...unknown.values()].sort((a, b) => b.count - a.count)[0];
    if (!top) return null;
    return card("focus", "Sprawdź przypisanie ćwiczenia „" + label(top.name) + "”",
      sets(top.count) + " bez przypisanej partii. To ćwiczenie występuje w „" + label(top.routine) + "”.",
      "Sprawdź nazwę, wzorzec ruchu i partię w Strive. Po poprawce wczytaj nowy eksport i porównaj objętość.",
      "Serie bez dopasowania mogą tłumaczyć różnicę między sumą pracy a rozkładem na partie.", top.eid);
  }

  // Read original targets only for exercises in this rotation. The simulation may
  // substitute a midpoint or an 8 for a missing rep count.
  function targetCheck(index, plans) {
    for (const plan of plans) {
      const byId = new Map(strength(plan).map((e) => [e.eid, e]));
      for (const row of index.reByRoutine.get(plan.routineId) || []) {
        const ex = byId.get(String(row.exercise_id));
        if (!ex) continue;
        const sets = (index.tplSetsByRe.get(String(row.id)) || []).filter((s) => s.type !== "warmup");
        const inverted = sets.find((s) => Number(s.reps_max) > 0 && Number(s.reps_min) > Number(s.reps_max));
        const empty = sets.filter((s) => !(s.reps > 0 || s.reps_min > 0 || s.reps_max > 0)).length;
        if (!inverted && !empty) continue;
        return card(inverted ? "focus" : "info", "Sprawdź cel w „" + label(plan.name) + "”",
          label(ex.name) + " · " + (inverted
            ? "Dolna granica (" + Number(inverted.reps_min) + ") przekracza górną (" + Number(inverted.reps_max) + ")."
            : "Serie bez celu w powtórzeniach — " + empty + " z " + sets.length + "."),
          inverted ? "Popraw granice zakresu w szablonie i ponów symulację."
            : "Jeśli liczysz powtórzenia, wpisz cel w Strive. Przy pracy na czas sprawdź czas zamiast liczby powtórzeń.",
          "Liczba użyta w symulacji może różnić się od zamierzonego celu.", ex.eid);
      }
    }
    return null;
  }

  function templateCards(index, scope) {
    const rotation = scope.meta.rotationSummary;
    if (!rotation || !scope.sessions.length) {
      return [card("info", "Wybierz szablon do symulacji", "Brak sesji w wybranej rotacji.",
        "Wybierz szablon z seriami roboczymi i ustaw liczbę dni w tygodniu.",
        "Bez rozpiski nie można porównać obciążenia poszczególnych dni.")];
    }
    // The analyzer returns the journal newest first. Calendar dates are artificial.
    const sessions = [...scope.sessions].reverse();
    const plans = [...new Map(sessions.map((s) => [s.routineId, s])).values()];
    const { daysPerWeek, firstWeekSchedule, perRoutineWeeklyFreq } = rotation;
    const day = (s) => firstWeekSchedule[sessions.indexOf(s) % daysPerWeek].dayName;
    const cards = [targetCheck(index, plans), mappingCheck(sessions), movementGap(scope, sessions)];
    const counts = new Map(perRoutineWeeklyFreq.map((r) => [r.id, 0]));
    for (const s of sessions) counts.set(s.routineId, counts.get(s.routineId) + 1);
    const ranked = [...perRoutineWeeklyFreq].sort((a, b) => counts.get(a.id) - counts.get(b.id));
    const least = ranked[0], most = ranked[ranked.length - 1];
    if (least && counts.get(least.id) !== counts.get(most.id)) {
      cards.push(card("focus", "Sprawdź pełny cykl rotacji",
        "W symulacji na 4 tygodnie liczba sesji „" + label(most.name) + "” wynosi " + counts.get(most.id) +
        ", a „" + label(least.name) + "” — " + counts.get(least.id) + ".",
        "Przed zmianą liczby serii sprawdź kolejność szablonów i to, który rozpocznie kolejny tydzień.",
        "Liczba miejsc w kalendarzu (" + sessions.length + ") nie dzieli się równo przez liczbę szablonów (" + ranked.length + "). Kolejność wpływa na średnią."));
    }
    const heavy = plans.reduce((a, b) => a.workingSets >= b.workingSets ? a : b);
    const light = plans.reduce((a, b) => a.workingSets <= b.workingSets ? a : b);
    const spread = heavy.workingSets - light.workingSets;
    if (spread >= 4) {
      const show = (s) => day(s) + " · „" + label(s.name) + "” · " + sets(s.workingSets);
      cards.push(card("info", "Zarezerwuj czas na większą sesję",
        show(heavy) + ". " + show(light) + ". Różnica to " + sets(spread) + ".",
        "Jeśli dni mają podobny limit czasu, porównaj timery w obu szablonach i przypisz „" + label(heavy.name) + "” do dnia z większym zapasem.",
        "Pokazujemy pierwsze wystąpienie każdego szablonu. Czas zależy też od przerw i zmian stanowiska."));
    }
    const week = sessions.slice(0, daysPerWeek);
    for (const s of week) {
      const otherIds = new Set(week.filter((other) => other !== s).flatMap(strength).map((e) => e.eid));
      const unique = strength(s).find((e) => !otherIds.has(e.eid) && !e.cls.isUnclassifiedFallback);
      if (!unique || week.length < 2) continue;
      const n = strength(s).filter((e) => e.eid === unique.eid).reduce((a, e) => a + e.workSets.length, 0);
      cards.push(card("info", "Zaplanuj wariant na krótszy tydzień",
        day(s) + " · „" + label(s.name) + "” · " + label(unique.name) + " (" + sets(n) + "). W pierwszym tygodniu tylko ten dzień zawiera to ćwiczenie.",
        "Jeśli to priorytet, sprawdź, na który dzień możesz przełożyć „" + label(s.name) + "”, gdy zabraknie czasu.",
        "Pominięcie tego dnia usunie wszystkie serie tego ćwiczenia z pierwszego tygodnia. Inne ćwiczenia mogą nadal angażować te same partie.", unique.eid));
      break;
    }
    const first = sessions[0];
    const ex = strength(first)[0];
    if (ex && !ex.cls.isUnclassifiedFallback) {
      const entries = sessions.filter((s) => s.routineId === first.routineId);
      const n = strength(first).filter((e) => e.eid === ex.eid).reduce((a, e) => a + e.workSets.length, 0);
      cards.push(card("info", "Przetestuj zmianę o jedną serię",
        day(first) + " · „" + label(first.name) + "” · " + label(ex.name) + " (" + sets(n) + " na sesję). Wystąpienia szablonu w 4 tygodniach — " + entries.length + ".",
        "Porównaj warianty przed edycją. Jedna dodatkowa seria tego ćwiczenia w „" + label(first.name) + "” zmieni sumę z " + sumSets(sessions) + " na " + (sumSets(sessions) + entries.length) + " serii w całej rotacji.",
        "To przykład działania rotacji przy niezmienionym harmonogramie. Nie przesądza, czy warto zwiększać objętość.", ex.eid));
    }
    return cards;
  }

  function duplicateCheck(sessions) {
    const seen = new Set();
    for (const s of sessions) {
      if (!s.startSec) continue;
      const key = JSON.stringify([s.startSec, s.routineId, s.name, strength(s).map((e) =>
        [e.eid, e.workSets.map((w) => [w.weight, w.reps])])]);
      if (seen.has(key)) {
        return card("focus", "Sprawdź możliwy podwójny wpis",
          s.datetime + " · „" + label(s.name) + "” · " + sets(s.workingSets) + ". Co najmniej dwa wpisy mają ten sam start, ciężary i powtórzenia.",
          "Otwórz oba wpisy w dzienniku i sprawdź je w Strive przed oceną objętości.",
          "Analiza liczy oba wpisy. Zbieżność danych sama w sobie nie dowodzi pomyłki.");
      }
      seen.add(key);
    }
    return null;
  }

  function logCards(scope) {
    const sessions = scope.sessions.filter((s) => strength(s).length);
    if (!sessions.length) {
      return [card("info", "Brak serii siłowych do porównania",
        "Liczba wpisów w wybranym zakresie wynosi " + scope.sessions.length + ". Nie ma w nich zakwalifikowanych serii roboczych.",
        "Sprawdź filtry oraz oznaczenia rozgrzewek w dzienniku. Jeśli masz tylko plan, otwórz szablony.",
        "Pusty wynik nie pozwala ocenić postępów.")];
    }
    const duplicate = duplicateCheck(sessions);
    if (duplicate) return [duplicate];
    const cards = [mappingCheck(sessions), movementGap(scope, sessions)];
    const recent = sessions[0];
    if (!recent.startSec) {
      cards.push(card("focus", "Sprawdź daty treningów", "Brakuje daty rozpoczęcia w „" + label(recent.name) + "”.",
        "Zweryfikuj daty w eksporcie ze Strive.", "Bez dat nie można ustalić kolejności wyników."));
      return cards;
    }
    const history = new Map(scope.exercises.map((e) => [e.eid, e.history]));
    const exercises = strength(recent).filter((e) => !e.cls.isUnclassifiedFallback);
    const previous = sessions.filter((s) => s.routineId && s.routineId === recent.routineId && s.date < recent.date && s.startSec);
    const paired = previous[0];
    if (paired) {
      const before = new Set(strength(paired).map((e) => e.eid));
      const after = new Set(strength(recent).map((e) => e.eid));
      const removed = strength(paired).find((e) => !after.has(e.eid));
      const added = exercises.find((e) => !before.has(e.eid));
      if (removed && added) {
        cards.push(card("info", "Sprawdź zmianę ćwiczeń w „" + label(recent.name) + "”",
          paired.date + " · " + label(removed.name) + " (" + sets(removed.workSets.length) + "). " +
          recent.date + " · " + label(added.name) + " (" + sets(added.workSets.length) + "). Każde występuje tylko w jednym z tych treningów.",
          "Sprawdź obie sesje w dzienniku. Jeśli zmiana była jednorazowa, zanotuj powód w Strive.",
          "To różnica między zapisami. Nie wiadomo, czy była to zamiana ani jaki plan obowiązywał w tych dniach."));
      }
    }
    for (const e of exercises) {
      const points = history.get(e.eid) || [];
      const flagged = (s) => {
        const point = points.find((p) => p.ts === s.startSec && p.routine === s.name);
        return !point || point.afterGap || point.otherGym || point.isDeload || point.metricType !== "e1rm";
      };
      const matches = (s) => strength(s).filter((x) => x.eid === e.eid);
      if (flagged(recent) || matches(recent).length !== 1 || e.cls.isBodyweightDom) continue;
      const w = e.workSets[0];
      if (!(Number.isFinite(w.weight) && w.weight > 0 && Number.isInteger(w.reps))) continue;
      const prior = previous.find((s) => matches(s).length);
      if (!prior || flagged(prior) || matches(prior).length !== 1 || recent.startSec - prior.startSec > 28 * 86400) continue;
      const old = matches(prior)[0].workSets[0];
      if (!Number.isInteger(old.reps) || old.reps <= 0 || w.reps <= 0) continue;
      if (w.weight !== old.weight) {
        if (w.reps !== old.reps || !Number.isFinite(old.weight) || old.weight <= 0) continue;
        const delta = Math.round((w.weight - old.weight) * 1000) / 1000;
        if (!delta) continue;
        cards.push(card("info", label(e.name) + " · " + (delta > 0 ? "+" : "−") + number(Math.abs(delta)) + " kg przy " + w.reps + " powt.",
          "Pierwsza seria robocza w „" + label(recent.name) + "”. " + prior.date + " — " + number(old.weight) + " kg, " + recent.date + " — " + number(w.weight) + " kg.",
          "Porównaj pozostałe serie. Sprawdź, czy zmieniła się też liczba powtórzeń pod koniec obu treningów.",
          "To różnica ciężaru przy tej samej liczbie powtórzeń w pierwszej serii. Sam ciężar nie mówi, ile wysiłku wymagała seria.", e.eid));
        break;
      }
      cards.push(card(w.reps > old.reps ? "positive" : "info", "Porównaj pierwszą serię · " + label(e.name),
        "„" + label(recent.name) + "” · " + number(w.weight) + " kg. " + prior.date + " — " + old.reps + " powt., " + recent.date + " — " + w.reps + " powt.",
        "Gdy ten ciężar pojawi się ponownie w „" + label(recent.name) + "”, porównaj pierwszą serię z wynikiem " + w.reps + " powt. Zwróć uwagę na kolejność ćwiczeń.",
        "Porównujemy dwa dni przy takim samym zapisanym ciężarze. To za mało, żeby ocenić trend siły.", e.eid));
      break;
    }
    const timed = [recent, ...previous].filter((s) => s.workingSets === recent.workingSets && Number.isFinite(s.durMin)).slice(0, 3);
    if (timed.length === 3 && timed[0] === recent && new Set(timed.map((s) => s.date)).size === 3) {
      const [min, mid, max] = timed.map((s) => s.durMin).sort((a, b) => a - b);
      cards.push(card("info", "Zaplanuj czas na „" + label(recent.name) + "”",
        timed[2].date + " – " + recent.date + " · 3 treningi · " + sets(recent.workingSets) + " na sesję. Czas od " + number(min) + " do " + number(max) + " min.",
        "Przy tej samej liczbie serii przyjmij w kalendarzu " + number(mid) + " min jako punkt wyjścia. Sprawdź, czy potrzebujesz zapasu na zmianę stanowisk.",
        "To mediana trzech ostatnich pomiarów dla tej rutyny i liczby serii. Dobór ćwiczeń i przerwy mogą się różnić."));
    }
    if (!cards.some(Boolean)) {
      const e = strength(recent)[0];
      cards.push(card("info", "Zachowaj punkt odniesienia · " + label(e.name),
        recent.date + " · „" + label(recent.name) + "” · " + sets(e.workSets.length) + ". Pierwsza seria robocza — " + e.workSets[0].reps + " powt.",
        e.cls.isBodyweightDom ? "Zanotuj, czy korzystasz z pomocy lub dodatkowego obciążenia. Porównuj powtórzenia w tym samym wariancie."
          : "Przy kolejnym wykonaniu sprawdź kolejność ćwiczeń i porównaj liczbę powtórzeń w pierwszej serii przy podobnych warunkach.",
        "Pojedynczy zapis dokumentuje przebieg treningu. Ocena zmiany wymaga porównywalnych sesji.", e.eid));
    }
    return cards;
  }

  function summary(scope) {
    const m = scope.meta;
    if (m.hasData != null) return m;
    const hygiene = scope.engineMetrics.hygiene_and_intensity_metrics;
    const unmappedSets = scope.sessions.reduce((n, s) => n + strength(s).reduce(
      (a, e) => a + (e.cls.isUnclassifiedFallback ? e.workSets.length : 0), 0), 0);
    return {
      ...m, hasData: m.totalSets > 0, journalCount: scope.sessions.length, unmappedSets,
      excludedOutliers: hygiene.outliers_removed_count, hiddenWarmups: hygiene.suspect_hidden_warmup_sets_count,
      assessmentAvailable: m.engineReady && m.totalSets > unmappedSets,
    };
  }

  function build(index, scope) {
    scope = { ...scope, meta: summary(scope) };
    if (scope.meta.hasData && !scope.meta.engineReady) return [];
    if (scope.meta.hasData && scope.meta.unmappedSets === scope.meta.totalSets) {
      return [mappingCheck(scope.sessions)].filter(Boolean);
    }
    const cards = scope.meta.isTemplateDryRun ? templateCards(index, scope) : logCards(scope);
    const priority = { focus: 0, positive: 1, info: 2 };
    return cards.filter(Boolean).sort((a, b) => priority[a.kind] - priority[b.kind]).slice(0, 4);
  }

  global.StriveRecommendations = { build, summary };
})(window);
