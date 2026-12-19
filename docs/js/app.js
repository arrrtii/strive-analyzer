(function () {
  "use strict";

  const { setEngineConfig, prepareIndex, analyzeScope, compareScopes, renderLlmMarkdown, fmtNum } = window.StriveAnalytics;
  const Storage = window.StriveStorage;
  const Parser = window.StriveParser;

  const STRICT_AUDIT_PROMPT = `# ROLA I CEL
Jesteś bezstronnym ekspertem ds. fizjologii wysiłku, biomechaniki i programowania treningu siłowego (Evidence-Based Training). Przeanalizuj załączony plik \`strive_llm.md\` (znormalizowane dane z aplikacji Strive wraz z wykrytymi flagami brzegowymi i wyliczonymi proporcjami) oraz dostarcz konkretną diagnozę bez lania wody i pustych pochwał.

# FORMAT ODPOWIEDZI (STRICT OUTPUT)
## 1. Werdykt i profil planu
- **Wykryty system:** [...]
- **Status ogólny:** [Skuteczny / Dobry z drobnymi wadami / Wymaga przebudowy / Brak danych do oceny wyników]
- **Podsumowanie w 2 zdaniach:** [...]
## 2. Co działa (Plusy)
## 3. Wykryte problemy i ryzyka (Minusy — Krytyczne i Do poprawy)
## 4. Audyt wzorców ruchowych i objętości (Tabela: Partia / Wzorzec | Serie/tydz. | Częstotliwość | Ocena)
## 5. Analiza rezultatów i progresji (z uwzględnieniem luk czasowych i outlierów)
## 6. Plan naprawczy (Top 3–5 zmian do wdrożenia: Co zmienić -> Co dodać -> Dlaczego fizjologicznie)
## 7. Ograniczenia danych i anomalie`;

  const state = {
    sourceName: null,
    compactData: null,
    index: null,
    kb: null,
    scopeMode: "logs", // "logs" | "templates"
    activePresetId: "ALL",
    adviceIndex: 0,
    cards: [],
    selectedRoutines: null, // null = all
    activeTplPresetId: null,
    selectedTemplateIds: new Set(),
    tplDaysPerWeek: 2,
    showDeletedTemplates: false,
    quickDays: "ALL", // "ALL" | "28" | "56" | "84" | "MANUAL"
    dateFrom: "",
    dateTo: "",
    scoped: null,
    selectedEid: null,
    mobileDetailOpen: false,
    flagTab: "ISSUES",
    showAllFlagsMobile: false,
    showAllChangesMobile: false,
    showAllMonthlyMobile: false,
    showAuxPatterns: false,
    mobileDatesOpen: false,
    cmpPresetIdA: "ALL",
    cmpPresetIdB: "ALL",
    cmpRoutinesA: new Set(),
    cmpRoutinesB: new Set(),
    llmMarkdown: "",
  };

  const $ = (id) => document.getElementById(id);
  const isMobileView = () => window.innerWidth <= 899;

  function esc(v) {
    if (v === null || v === undefined) return "";
    return String(v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function tagClass(val) {
    if (!val) return "tag-info";
    if (val === "PROGRES" || val === "SUPER_PROGRES" || val === "Optymalna" || val === "Optymalna (MAV)" || val === "Górne MAV" || val === "good") {
      return "tag-progres";
    }
    if (val === "Umiarkowana (MEV)") {
      return "tag-mev";
    }
    if (val === "STAGNACJA" || val === "Niska" || val === "Wysoka" || val === "warning" || String(val).startsWith("Podtrzymanie")) {
      return "tag-stagnacja";
    }
    if (val === "REGRES" || val === "REGRES_PRZEMECZENIE" || val === "Brak" || val === "critical" || String(val).startsWith("Poniżej MV") || String(val).startsWith("Powyżej MRV")) {
      return "tag-regres";
    }
    return "tag-info";
  }

  function renderAdvice() {
    const m = window.StriveRecommendations.summary(state.scoped);
    const tpl = m.isTemplateDryRun;
    const noData = !m.hasData;
    const missingSource = tpl ? !state.index.templateRoutines.length : !state.index.sessions.length;
    const advice = state.cards[state.adviceIndex];
    const reversed = state.dateFrom && state.dateTo && state.dateFrom > state.dateTo && !tpl;
    const title = missingSource ? (tpl ? "W pliku nie ma szablonów" : "W pliku nie ma wykonanych treningów") :
      reversed ? "Sprawdź kolejność dat" : noData ?
      (tpl ? "Wybierz szablon z seriami" : "Brak treningów siłowych w tym zakresie") :
      advice?.title || "Podsumowanie analizy";
    const help = missingSource ? "Przełącz widok lub wczytaj inny plik ze Strive." :
      reversed ? "Data początkowa jest późniejsza niż końcowa." :
      tpl ? "Sprawdź wybór szablonów, w tym archiwalnych, lub przejdź do wykonanych treningów." :
      "Zmień okres lub rutyny. W dzienniku możesz też sprawdzić pozostałe wpisy.";
    const label = tpl ? "Zalecenia do planu · symulacja" : "Zalecenia z treningów";
    const buttons = state.cards.length > 1 && !noData ? state.cards.map((c,i) =>
      `<button type="button" class="tip-index" data-advice="${i}" aria-label="Wskazówka ${i+1}: ${esc(c.title)}" aria-pressed="${i===state.adviceIndex}">${i+1}</button>`).join("") : "";
    $("advice").innerHTML = `<article class="focus-card ${tpl?"template-focus":""}">
      <div class="focus-top"><span class="eyebrow">${label}</span><div class="tip-tabs">${buttons}</div></div>
      <h1>${esc(title)}</h1>
      <p>${esc(noData ? help : advice?.detail || m.volumeScaleLabel)}</p>
      ${!noData && advice ? `<div class="next-step"><strong>Co możesz zrobić</strong><p>${esc(advice.action)}</p></div>
        <details><summary>Dlaczego?</summary><p>${esc(advice.why)}</p>
        <p>${tpl ? "Symulowane" : "Uwzględnione"} serie robocze · ${m.totalSets}. Bez przypisanej partii · ${m.unmappedSets}.${tpl ? "" : ` Rozpoznane rozgrzewki · ${m.hiddenWarmups}. Wykluczone wartości odstające · ${m.excludedOutliers}.`}</p></details>` : ""}
      <div class="focus-actions">
        ${!noData && advice?.exerciseId ? `<button type="button" data-do="evidence">${tpl ? "Sprawdź serie w planie" : "Porównaj serie"} →</button>` : ""}
        ${missingSource ? `<button type="button" data-do="switch">${tpl ? "Zobacz treningi" : "Zobacz szablony"}</button>` :
          noData ? `<button type="button" data-do="reset">Pokaż cały zakres</button>` : ""}
        ${buttons ? `<button type="button" data-do="next">Następna wskazówka</button>` : ""}
        ${m.journalCount ? `<button type="button" data-do="sessions">${tpl?"Zobacz rotację":"Zobacz dziennik"}</button>` : ""}
      </div>
    </article>`;
  }

  function sevLabel(f) {
    if (f.code) return f.code;
    if (f.severity === "critical") return "KRYTYCZNE";
    if (f.severity === "warning") return "UWAGA";
    if (f.severity === "good") return "DOBRZE";
    return "INFO";
  }

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.add("hidden"), 3000);
  }

  function setBanner(msg) {
    const b = $("alertBanner");
    if (!msg) {
      b.classList.add("hidden");
      b.textContent = "";
      return;
    }
    b.textContent = msg;
    b.classList.remove("hidden");
  }

  async function copyText(text, msg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(msg || "Skopiowano.");
    } catch (_) {
      showToast("Nie udało się skopiować — zaznacz tekst ręcznie.");
    }
  }

  function updateManualDateToggle() {
    const pair = $("manualDatePair");
    const btn = $("toggleManualDatesBtn");
    if (!pair || !btn) return;
    pair.classList.toggle("mobile-dates-hidden", !state.mobileDatesOpen);
    btn.textContent = state.mobileDatesOpen ? "Daty ▴" : "Daty ▾";
    btn.setAttribute("aria-expanded", String(state.mobileDatesOpen));
    btn.classList.toggle("open", state.mobileDatesOpen);
  }

  function scrollToSectionTop(tabName) {
    if (!state.index || tabName === "overview" || tabName === "compare" || tabName === "data") {
      window.scrollTo(0, 0);
      return;
    }
    const mainEl = $("mainContent");
    const headerEl = document.querySelector(".topbar");
    if (!mainEl) {
      window.scrollTo(0, 0);
      return;
    }
    const headerH = headerEl ? headerEl.getBoundingClientRect().height : 0;
    const targetTop = Math.max(0, Math.round(window.scrollY + mainEl.getBoundingClientRect().top - headerH - 6));
    if (isMobileView() || targetTop > 180) {
      window.scrollTo(0, targetTop);
    } else {
      window.scrollTo(0, 0);
    }
  }

  function activateTab(tabName, fromUserClick = false) {
    document.querySelectorAll(".nav-tab, .m-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".tab-view").forEach((view) => {
      if (!state.index && view.id !== "tab-data") {
        view.classList.add("hidden");
        return;
      }
      view.classList.toggle("hidden", view.id !== `tab-${tabName}`);
    });
    const fb = $("filterBar");
    if (fb) {
      fb.classList.toggle("hidden", !state.index || tabName === "compare" || tabName === "data");
    }
    if (state.index) {
      $("emptyStateView").classList.add("hidden");
    } else {
      $("emptyStateView").classList.toggle("hidden", tabName === "data");
      const ctxEl = $("emptyStateContext");
      if (ctxEl) {
        const names = {
          exercises: "Ćwiczenia i siła",
          compare: "Porównaj plany",
          sessions: "Dziennik sesji",
        };
        if (names[tabName]) {
          ctxEl.textContent = `Zakładka: ${names[tabName]} — wgraj plik, aby odblokować`;
          ctxEl.classList.remove("hidden");
          if (fromUserClick) showToast(`Najpierw wgraj plik .db, aby otworzyć „${names[tabName]}”.`);
        } else {
          ctxEl.classList.add("hidden");
        }
      }
    }
    if (fromUserClick) scrollToSectionTop(tabName);
  }

  function loadDataset(sourceName, compactData, persistLocal = true) {
    setBanner(null);
    state.sourceName = sourceName;
    state.compactData = compactData;
    state.index = prepareIndex(compactData);
    state.scopeMode = "logs";
    state.activePresetId = "ALL";
    state.selectedRoutines = null;
    state.showDeletedTemplates = false;

    const firstTp = (state.index.templatePresets || [])[0];
    state.activeTplPresetId = firstTp ? firstTp.id : "CUSTOM";
    state.selectedTemplateIds = new Set(firstTp ? firstTp.ids : []);
    state.tplDaysPerWeek = firstTp ? firstTp.defaultDays : Math.max(2, Math.min(6, state.selectedTemplateIds.size || 2));

    state.quickDays = "ALL";
    state.dateFrom = "";
    state.dateTo = "";
    state.selectedEid = null;
    state.mobileDetailOpen = false;
    state.flagTab = "ISSUES";
    state.showAllFlagsMobile = false;
    state.showAllChangesMobile = false;
    state.showAllMonthlyMobile = false;
    state.showAuxPatterns = false;
    state.mobileDatesOpen = false;
    state.llmMarkdown = "";
    $("aiPreviewBox").value = "";

    $("sourceBadge").textContent = sourceName;
    $("emptyStateView").classList.add("hidden");
    updateManualDateToggle();

    initCompareDefaults();
    renderFilterBar();
    recomputeScopeAndRender();
    activateTab(getCurrentTab() === "data" ? "overview" : getCurrentTab());

    if (persistLocal) {
      Storage.saveLocalCache(sourceName, compactData)
        .then(() => updateCacheInfo())
        .catch(() => {});
    }
  }

  function getCurrentTab() {
    const active = document.querySelector(".nav-tab.active, .m-nav-btn.active");
    return active ? active.dataset.tab : "overview";
  }

  const TIME_COMPARE_OPTIONS = [
    { id: "TIME:FIRST_HALF", label: "[Okres] Pierwsza połowa historii" },
    { id: "TIME:SECOND_HALF", label: "[Okres] Druga połowa historii" },
    { id: "TIME:PREV_8W", label: "[Okres] Poprzednie 8 tygodni" },
    { id: "TIME:RECENT_8W", label: "[Okres] Ostatnie 8 tygodni" },
    { id: "TIME:PREV_4W", label: "[Okres] Poprzednie 4 tygodnie" },
    { id: "TIME:RECENT_4W", label: "[Okres] Ostatnie 4 tygodnie" },
  ];

  function initCompareDefaults() {
    const presets = state.index.presets;
    const tplPresets = state.index.templatePresets || [];
    const allNames = state.index.routineList.map((r) => r.name);

    const oldPreset = presets.find((p) => p.id === "PPL") || presets.find((p) => p.id === "D1_D3") || presets.find((p) => p.id === "UPPER_LOWER") || null;
    const newPreset = presets.find((p) => p.id === "FBW_ALL") || presets.find((p) => p.id === "FBW_AB") || presets.find((p) => p.id === "RECENT_ACTIVE") || null;

    const totalSessions = state.index.sessions.length;
    const firstTs = totalSessions ? state.index.sessions[0].startSec : 0;
    const lastTs = state.index.latestGlobalTs || 0;
    const spanWeeks = firstTs && lastTs > firstTs ? (lastTs - firstTs) / (7 * 86400) : 0;

    if (oldPreset && newPreset && oldPreset.id !== newPreset.id) {
      state.cmpPresetIdA = oldPreset.id;
      state.cmpPresetIdB = newPreset.id;
      state.cmpRoutinesA = new Set(oldPreset.names || allNames);
      state.cmpRoutinesB = new Set(newPreset.names || allNames);
    } else if (spanWeeks >= 16) {
      state.cmpPresetIdA = "TIME:PREV_8W";
      state.cmpPresetIdB = "TIME:RECENT_8W";
      state.cmpRoutinesA = new Set(allNames);
      state.cmpRoutinesB = new Set(allNames);
    } else {
      state.cmpPresetIdA = "TIME:FIRST_HALF";
      state.cmpPresetIdB = "TIME:SECOND_HALF";
      state.cmpRoutinesA = new Set(allNames);
      state.cmpRoutinesB = new Set(allNames);
    }

    const selA = $("cmpPresetA");
    const selB = $("cmpPresetB");
    const logOptsHtml = presets.map((p) => `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join("");
    const timeOptsHtml = `<optgroup label="Porównanie w czasie">${TIME_COMPARE_OPTIONS.map((t) => `<option value="${esc(t.id)}">${esc(t.label)}</option>`).join("")}</optgroup>`;
    const tplOptsHtml = tplPresets.length
      ? `<optgroup label="Szablony z routines (na sucho)">${tplPresets.map((t) => `<option value="TPL:${esc(t.id)}">[Szablon] ${esc(t.label)}</option>`).join("")}</optgroup>`
      : "";
    const optsHtml = `${logOptsHtml}${timeOptsHtml}${tplOptsHtml}<option value="CUSTOM">Własny wybór (logi)</option>`;

    selA.innerHTML = optsHtml;
    selB.innerHTML = optsHtml;
    selA.value = state.cmpPresetIdA;
    selB.value = state.cmpPresetIdB;
  }

  function updateDrawerButtonStates() {
    const rOpen = !$("routinesDrawer").classList.contains("hidden");
    const rTotal = state.index ? state.index.routineList.length : 0;
    const rSel = !state.selectedRoutines ? rTotal : state.selectedRoutines.size;
    const rCountTxt = !state.selectedRoutines || rSel === rTotal ? "wszystkie" : `${rSel}/${rTotal}`;
    const rBtn = $("toggleRoutinesDrawer");
    rBtn.textContent = `Rutyny (${rCountTxt}) ${rOpen ? "▴" : "▾"}`;
    rBtn.setAttribute("aria-expanded", String(rOpen));
    rBtn.classList.toggle("open", rOpen);

    const tOpen = !$("tplDrawer").classList.contains("hidden");
    const tSel = state.selectedTemplateIds ? state.selectedTemplateIds.size : 0;
    const tBtn = $("toggleTplDrawer");
    tBtn.textContent = `Szablony (${tSel}) ${tOpen ? "▴" : "▾"}`;
    tBtn.setAttribute("aria-expanded", String(tOpen));
    tBtn.classList.toggle("open", tOpen);
  }

  function updateThemeLabel(theme) {
    const lbl = $("themeToggleLabel");
    if (lbl) lbl.textContent = theme === "light" ? "Motyw: Jasny" : "Motyw: Ciemny";
  }

  function renderFilterBar() {
    const isTpl = state.scopeMode === "templates";
    $("scopeModeTabs").querySelectorAll(".mode-tab").forEach((btn) => {
      const active = btn.dataset.mode === state.scopeMode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    $("logsFilterControls").classList.toggle("hidden", isTpl);
    $("templatesFilterControls").classList.toggle("hidden", !isTpl);

    if ($("navSessionsLabel")) $("navSessionsLabel").textContent = isTpl ? "Planowane sesje" : "Dziennik sesji";
    if ($("mNavSessionsLabel")) $("mNavSessionsLabel").textContent = isTpl ? "Szablony" : "Sesje";
    updateDrawerButtonStates();

    if (!isTpl) {
      const presets = state.index.presets;
      $("presetChips").innerHTML = presets
        .map((p) => `<button class="chip ${state.activePresetId === p.id ? "active" : ""}" data-pid="${esc(p.id)}">${esc(p.label)}</button>`)
        .join("") +
        `<button class="chip ${state.activePresetId === "CUSTOM" ? "active" : ""}" data-pid="CUSTOM">Własne</button>`;

      $("presetChips").querySelectorAll(".chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pid = btn.dataset.pid;
          if (pid === "CUSTOM") {
            $("routinesDrawer").classList.remove("hidden");
            state.activePresetId = "CUSTOM";
            if (!state.selectedRoutines) {
              state.selectedRoutines = new Set(state.index.routineList.map((r) => r.name));
            }
          } else {
            const found = presets.find((x) => x.id === pid);
            state.activePresetId = pid;
            state.selectedRoutines = found && found.names ? new Set(found.names) : null;
          }
          renderFilterBar();
          recomputeScopeAndRender();
        });
      });

      $("dateQuickPills").querySelectorAll(".chip-mini").forEach((btn) => {
        btn.classList.toggle("active", state.quickDays === btn.dataset.days);
      });

      $("routinesDrawer").innerHTML = state.index.routineList.map((r) => {
        const checked = !state.selectedRoutines || state.selectedRoutines.has(r.name);
        return `
          <label class="r-check">
            <input type="checkbox" data-rname="${esc(r.name)}" ${checked ? "checked" : ""} />
            <span>${esc(r.name)} (${r.sessions})</span>
          </label>
        `;
      }).join("");

      $("routinesDrawer").querySelectorAll("input[type=checkbox]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const checked = Array.from($("routinesDrawer").querySelectorAll("input:checked")).map((i) => i.dataset.rname);
          state.activePresetId = "CUSTOM";
          state.selectedRoutines = new Set(checked);
          renderFilterBar();
          recomputeScopeAndRender();
        });
      });
    } else {
      const tplPresets = state.index.templatePresets || [];
      $("tplPresetChips").innerHTML = tplPresets
        .map((p) => `<button class="chip ${state.activeTplPresetId === p.id ? "active" : ""}" data-tpid="${esc(p.id)}">${esc(p.label)}</button>`)
        .join("") +
        `<button class="chip ${state.activeTplPresetId === "CUSTOM" ? "active" : ""}" data-tpid="CUSTOM">Własne szablony</button>`;

      $("tplPresetChips").querySelectorAll(".chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tpid = btn.dataset.tpid;
          if (tpid === "CUSTOM") {
            $("tplDrawer").classList.remove("hidden");
            state.activeTplPresetId = "CUSTOM";
          } else {
            const found = tplPresets.find((x) => x.id === tpid);
            if (found) {
              state.activeTplPresetId = found.id;
              state.selectedTemplateIds = new Set(found.ids);
              state.tplDaysPerWeek = found.defaultDays;
            }
          }
          renderFilterBar();
          recomputeScopeAndRender();
        });
      });

      $("tplDaysPills").querySelectorAll(".chip-mini").forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.tdays) === state.tplDaysPerWeek);
      });
      $("showDeletedTemplatesChk").checked = state.showDeletedTemplates;

      const visibleTpls = (state.index.templateRoutines || []).filter(
        (t) => state.showDeletedTemplates || !t.isDeleted || state.selectedTemplateIds.has(t.id)
      );

      $("tplDrawer").innerHTML = visibleTpls.length
        ? visibleTpls.map((t) => {
            const checked = state.selectedTemplateIds.has(t.id);
            return `
              <label class="r-check">
                <input type="checkbox" data-tid="${esc(t.id)}" ${checked ? "checked" : ""} />
                <span>${esc(t.name)} <span class="muted">(${t.exerciseCount} ćw., ${t.workingSets}s, ~${t.estDurMin}m${t.isDeleted ? ", arch." : ""})</span></span>
              </label>
            `;
          }).join("")
        : `<span class="muted">Brak szablonów w tabeli routines.</span>`;

      $("tplDrawer").querySelectorAll("input[type=checkbox]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const checked = Array.from($("tplDrawer").querySelectorAll("input:checked")).map((i) => i.dataset.tid);
          state.activeTplPresetId = "CUSTOM";
          state.selectedTemplateIds = new Set(checked);
          const tplById = new Map((state.index.templateRoutines || []).map((t) => [t.id, t]));
          const checkedTpls = checked.map((id) => tplById.get(id)).filter(Boolean);
          const nonReduCount = checkedTpls.filter((t) => !/redu|deload|light/i.test(t.name)).length;
          const allFbw = checkedTpls.length >= 2 && checkedTpls.every((t) => /\bfbw\b|full\s*body/i.test(t.name));
          if (allFbw && nonReduCount >= 2 && nonReduCount < checkedTpls.length) {
            state.tplDaysPerWeek = Math.min(3, nonReduCount);
          } else if (checked.length >= 2 && checked.length <= 6) {
            state.tplDaysPerWeek = checked.length;
          }
          renderFilterBar();
          recomputeScopeAndRender();
        });
      });
    }
  }

  function computeDateWindow(rNames) {
    if (state.quickDays === "MANUAL") {
      return { dateFrom: state.dateFrom || null, dateTo: state.dateTo || null };
    }
    if (state.quickDays === "ALL") {
      return { dateFrom: null, dateTo: null };
    }
    const days = Number(state.quickDays);
    const matching = state.index.sessions.filter((s) => (!rNames || rNames.includes(s.name)) && s.startSec > 0);
    if (!matching.length) return { dateFrom: null, dateTo: null };
    const maxSec = matching[matching.length - 1].startSec;
    const fromSec = maxSec - days * 86400;
    const dFrom = new Date(fromSec * 1000).toISOString().slice(0, 10);
    const dTo = new Date(maxSec * 1000).toISOString().slice(0, 10);
    return { dateFrom: dFrom, dateTo: dTo };
  }

  function recomputeScopeAndRender() {
    if (state.scopeMode === "templates") {
      state.scoped = analyzeScope(state.index, {
        mode: "templates",
        templateRoutineIds: Array.from(state.selectedTemplateIds),
        daysPerWeek: state.tplDaysPerWeek,
      });
      const rs = state.scoped.meta.rotationSummary;
      if (rs && rs.perRoutineWeeklyFreq.length) {
        const freqTxt = rs.perRoutineWeeklyFreq.map((r) => `${fmtNum(r.perWeek)}× ${r.name}`).join(" · ");
        const schedTxt = rs.firstWeekSchedule.map((d) => `${d.dayName.slice(0, 3)}: ${d.routineName}`).join(" → ");
        $("activeScopeLabel").textContent = `Szablony · ${rs.daysPerWeek} dni/tydz.`;
        $("tplRotationInfo").innerHTML = `<strong>Tydzień:</strong> ${esc(schedTxt)} <span class="muted">(${esc(freqTxt)})</span>`;
      } else {
        $("activeScopeLabel").textContent = "Wybierz szablony";
        $("tplRotationInfo").textContent = "Zaznacz rutyny (np. FBW A + B albo D1 + D2 + D3).";
      }
    } else {
      const rNames = state.selectedRoutines ? Array.from(state.selectedRoutines) : null;
      const win = computeDateWindow(rNames);

      state.scoped = analyzeScope(state.index, {
        routineNames: rNames,
        dateFrom: win.dateFrom,
        dateTo: win.dateTo,
      });

      const m = state.scoped.meta;
      if (state.quickDays !== "MANUAL") {
        $("dateFromInput").value = win.dateFrom || (m.firstDate !== "?" ? m.firstDate : "");
        $("dateToInput").value = win.dateTo || (m.lastDate !== "?" ? m.lastDate : "");
      }

      $("activeScopeLabel").textContent = m.sessionCount
        ? `${m.sessionCount} sesji · ${m.firstDate} → ${m.lastDate} (${m.spanWeeks} tyg.)`
        : "0 sesji dla wybranego filtra";
    }

    const scopeTxt = $("activeScopeLabel").textContent || "Filtry";
    document.querySelectorAll(".js-scope-summary-short").forEach((el) => {
      el.textContent = scopeTxt;
    });
    if ($("dataScopeNote")) {
      $("dataScopeNote").textContent = `Aktualnie wybrany filtr: ${scopeTxt}`;
    }

    renderOverview();
    renderExercises();
    renderCompare();
    renderSessions();
  }

  function renderOverview() {
    if (state.adviceScope !== state.scoped) {
      state.cards = window.StriveRecommendations.build(state.index, state.scoped);
      state.adviceIndex = 0;
      state.adviceScope = state.scoped;
    }
    renderAdvice();
    const m = state.scoped.meta;
    const sc = m.statusCounts || {};
    const sys = state.scoped.system;
    const rat = state.scoped.ratios;
    const last = m.lastSession;

    const kpis = m.isTemplateDryRun
      ? [
          {
            label: "Rutyny w rotacji",
            value: `${m.rotationSummary ? m.rotationSummary.perRoutineWeeklyFreq.length : 0}`,
            sub: m.rotationSummary ? m.rotationSummary.perRoutineWeeklyFreq.map((r) => `${fmtNum(r.perWeek)}× ${r.name}`).join(" + ") : "Brak wybranych szablonów",
          },
          {
            label: "Częstotliwość",
            value: `${fmtNum(m.freqPerWeek)} / tydz.`,
            sub: `${Math.round(m.totalSets / 4)} serii rob./tydz.`,
          },
          {
            label: "Szac. czas sesji",
            value: m.medianDurMin !== null ? `~${fmtNum(m.medianDurMin)} min` : "—",
            sub: `Śr. ${fmtNum(m.avgExercises)} ćw. · ${fmtNum(m.avgWorkingSets)} serii/sesję`,
          },
          {
            label: "Tryb oceny",
            value: "Szablon (na sucho)",
            sub: "Architektura, wzorce i MAV/MRV",
          },
        ]
      : [
          {
            label: "Sesje w zakresie",
            value: `${m.sessionCount}`,
            sub: last ? `Ostatnia: ${esc(last.date)} (${esc(last.name)})` : "Brak sesji",
          },
          {
            label: "Częstotliwość",
            value: `${fmtNum(m.freqPerWeek)} / tydz.`,
            sub: `Okres ${fmtNum(m.spanWeeks)} tyg. · ${m.totalSets} serii rob.`,
          },
          {
            label: "Czas sesji (mediana)",
            value: m.medianDurMin !== null ? `${fmtNum(m.medianDurMin)} min` : "—",
            sub: `Śr. ${fmtNum(m.avgExercises)} ćw. · ${fmtNum(m.avgWorkingSets)} serii/sesję`,
          },
          {
            label: "Trend ćwiczeń",
            value: m.tooShortPeriod ? "Za krótko" : `${sc.PROGRES || 0} ↑ · ${sc.STAGNACJA || 0} → · ${sc.REGRES || 0} ↓`,
            sub: m.tooShortPeriod ? "Min. 3 tyg. do oceny skuteczności" : "Progres / Stagnacja / Regres",
          },
        ];

    $("kpiGrid").innerHTML = kpis.map((k) => `
      <div class="kpi-card">
        <div class="kpi-label">${esc(k.label)}</div>
        <div class="kpi-val">${k.value}</div>
        <div class="kpi-sub">${k.sub}</div>
      </div>
    `).join("");

    // System Verdict & Structural Balance
    $("detectedSysBadge").textContent = sys.name;
    $("detectedSysBadge").className = `tag ${sys.mismatch ? "tag-regres" : "tag-progres"}`;

    const kbMatch = state.kb && state.kb.systems
      ? state.kb.systems.find((s) => (s.system_id || s.id) === (sys.system_id || sys.id))
      : null;
    const idealFreqStr = kbMatch && kbMatch.ideal_frequency
      ? (kbMatch.ideal_frequency.days_per_week || `${kbMatch.ideal_frequency.days_per_week_min}–${kbMatch.ideal_frequency.days_per_week_max}`)
      : null;

    const ppWarn = rat.pushPullRatio > 1.45 ? "tag-regres" : "tag-progres";
    const qhWarn = rat.quadsHamsRatio > 2.2 ? "tag-stagnacja" : "tag-progres";
    const legWarn = rat.lowerSharePct < 20 ? "tag-stagnacja" : "tag-info";

    const brief = state.scoped.actionBrief;
    const topIssue = (state.scoped.edgeFlags || []).find((f) => f.type === "CON" || f.type === "WARNING");
    const briefHtml = brief
      ? `
        <div class="brief-box">
          ${brief.pluses.length ? `<div class="brief-line is-pro"><strong>Plus:</strong> ${esc(brief.pluses[0])}</div>` : ""}
          ${topIssue
            ? `<div class="brief-line is-improve"><strong>Priorytet:</strong> ${esc(topIssue.title)}</div>`
            : `<div class="brief-line is-pro"><strong>Status:</strong> Plan zbilansowany bez krytycznych uwag.</div>`}
        </div>
      `
      : "";

    $("systemVerdictBody").innerHTML = `
      <div class="insight-body" style="color:var(--text);margin-bottom:10px;">${esc(sys.detail)}</div>
      ${sys.mismatch ? `<div class="insight-act" style="color:var(--bad);margin-bottom:10px;"><strong>Niezgodność:</strong> ${esc(sys.mismatch)}</div>` : ""}
      <div class="ratio-grid">
        <div class="mini-box">
          <div class="k">Push : Pull</div>
          <div class="v"><span class="tag ${ppWarn}">${fmtNum(rat.pushPullRatio)}:1</span></div>
          <div class="muted">${rat.pushSets} : ${rat.pullSets} serii</div>
        </div>
        <div class="mini-box">
          <div class="k">Przód : Tył uda</div>
          <div class="v"><span class="tag ${qhWarn}">${fmtNum(rat.quadsHamsRatio)}:1</span></div>
          <div class="muted">${fmtNum(rat.quadsSets)} : ${fmtNum(rat.hamsGlutesSets)} s/tydz.</div>
        </div>
        <div class="mini-box">
          <div class="k">Nogi / Złożone</div>
          <div class="v"><span class="tag ${legWarn}">${rat.lowerSharePct}%</span> / ${sys.compoundSharePct ?? 0}%</div>
          <div class="muted">${m.sessionDensity !== null ? fmtNum(m.sessionDensity) + " s/h" : `Śr. ${fmtNum(m.avgWorkingSets)} s/sesję`}</div>
        </div>
      </div>
      ${briefHtml}
    `;

    // 10 Movement Patterns Table (6 mandatory + expandable 4 auxiliary & hints)
    const paList = state.scoped.patternAudit;
    const patternHints = state.scoped.patternHints || [];
    const mainPatterns = paList.filter((p) => p.tier === "mandatory_primary");
    const auxPatterns = paList.filter((p) => p.tier !== "mandatory_primary");

    const renderPatRows = (items, offset) => items.map((p, i) => {
      const idx = offset + i;
      const bdTxt = p.breakdown && p.breakdown.length
        ? p.breakdown.map((b) => `${esc(b.name)}: <strong>${b.sets} s</strong> (${b.sessions}×${b.warmups ? `, -${b.warmups} rozgrz.` : ""})`).join(" · ")
        : "Brak ćwiczeń.";
      return `
        <tr class="pat-row" data-pidx="${idx}">
          <td><strong>${esc(p.pattern)}</strong> <span class="pat-caret">▸</span></td>
          <td class="num">${fmtNum(p.perWeek)}</td>
          <td class="num">${fmtNum(p.freqPerWeek)}×</td>
          <td class="num"><span class="tag ${tagClass(p.zone)}">${esc(p.zone)}</span></td>
        </tr>
        <tr class="pat-detail-row hidden" data-pdetail="${idx}">
          <td colspan="4">
            <div class="pat-detail-box">
              <div>${p.totalSets} s ÷ ${fmtNum(p.effectiveWeeks)} tyg. = <strong>${fmtNum(p.perWeek)} s/t</strong> · ${p.daysCount} dni = <strong>${fmtNum(p.freqPerWeek)}×/t</strong></div>
              <div class="muted" style="margin-top:4px;">${bdTxt}</div>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    $("patternAuditWrap").innerHTML = `
      <div class="muted" style="margin-bottom:8px;">
        6 głównych wzorców · kliknij wiersz po ćwiczenia
      </div>
      <div class="resp-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Wzorzec</th>
              <th class="num">Serie/t</th>
              <th class="num">Częst.</th>
              <th class="num">Ocena</th>
            </tr>
          </thead>
          <tbody>
            ${renderPatRows(mainPatterns, 0)}
          </tbody>
          ${auxPatterns.length ? `
            <tbody id="auxPatternBody" class="${state.showAuxPatterns ? "" : "hidden"}">
              ${renderPatRows(auxPatterns, mainPatterns.length)}
            </tbody>
          ` : ""}
        </table>
      </div>
      ${auxPatterns.length ? `
        <button type="button" id="toggleAuxPatBtn" class="btn btn-drawer expand-list-btn">
          ${state.showAuxPatterns ? "Ukryj uzupełniające ▴" : `Pokaż uzupełniające: Core, L/P, Izolacje (${auxPatterns.length}) ▾`}
        </button>
      ` : ""}
      ${patternHints.length ? `
        <details class="clean-details">
          <summary>Podpowiedzi do wzorców (${patternHints.length})</summary>
          <div class="pattern-hints-box" style="margin-top:6px;padding-top:0;border-top:none;">
            ${patternHints.map((h) => `
              <div class="pattern-hint-item ${h.cls}">
                <strong>${esc(h.title)}:</strong> ${esc(h.text)}
              </div>
            `).join("")}
          </div>
        </details>
      ` : ""}
    `;

    const auxBtn = $("toggleAuxPatBtn");
    if (auxBtn) {
      auxBtn.addEventListener("click", () => {
        state.showAuxPatterns = !state.showAuxPatterns;
        const body = $("auxPatternBody");
        if (body) body.classList.toggle("hidden", !state.showAuxPatterns);
        auxBtn.textContent = state.showAuxPatterns
          ? "Ukryj uzupełniające ▴"
          : `Pokaż uzupełniające: Core, L/P, Izolacje (${auxPatterns.length}) ▾`;
      });
    }

    $("patternAuditWrap").querySelectorAll(".pat-row").forEach((row) => {
      row.addEventListener("click", () => {
        const pidx = row.dataset.pidx;
        const det = $("patternAuditWrap").querySelector(`.pat-detail-row[data-pdetail="${pidx}"]`);
        if (!det) return;
        const open = det.classList.toggle("hidden") === false;
        const caret = row.querySelector(".pat-caret");
        if (caret) caret.textContent = open ? "▾" : "▸";
      });
    });

    renderEdgeFlagsPanel();

    // Plan start-to-now changes OR Weekly rotation schedule in Template mode
    if (m.isTemplateDryRun && m.rotationSummary) {
      $("planDeltaTitle").textContent = "Rozkład tygodnia";
      $("planDeltaSub").textContent = "Planowane sesje z routines";
      const rows = m.rotationSummary.firstWeekSchedule;
      $("planChangesWrap").innerHTML = rows.length
        ? `
          <div class="resp-table-wrap">
            <table>
              <thead>
                <tr><th>Dzień</th><th>Szablon</th><th class="num">Ćw.</th><th class="num">Serie</th><th class="num">Czas</th></tr>
              </thead>
              <tbody>
                ${rows.map((r) => `
                  <tr>
                    <td><strong>${esc(r.dayName)}</strong></td>
                    <td>${esc(r.routineName)}</td>
                    <td class="num">${r.exerciseCount}</td>
                    <td class="num">${r.workingSets}</td>
                    <td class="num">~${r.estDurMin}m</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `
        : `<div class="empty-msg">Zaznacz rutyny powyżej.</div>`;
    } else {
      $("planDeltaTitle").textContent = "Postęp ćwiczeń";
      const changed = state.scoped.exercises
        .filter((e) => e.sessionsCount >= 2)
        .sort((a, b) => b.lastDate.localeCompare(a.lastDate) || b.totalSets - a.totalSets);
      $("planDeltaSub").textContent = changed.length
        ? `${changed.length} ćwiczeń · kliknij wiersz po wykres`
        : "Brak powtarzalnych ćwiczeń";

      if (!changed.length) {
        $("planChangesWrap").innerHTML = `<div class="empty-msg">Za mało sesji (min. 2 na ćwiczenie).</div>`;
      } else {
        const visibleChanged = !state.showAllChangesMobile ? changed.slice(0, 7) : changed;
        const canExpandChg = changed.length > 7;
        $("planChangesWrap").innerHTML = `
          <div class="resp-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Ćwiczenie</th>
                  <th>Start → Teraz</th>
                  <th class="num">Zmiana</th>
                </tr>
              </thead>
              <tbody>
                ${visibleChanged.map((e) => {
                  const diff = e.startToEndPct;
                  const cls = diff >= 2 ? "tag-progres" : diff <= -3 ? "tag-regres" : "tag-stagnacja";
                  const sign = diff > 0 ? "+" : "";
                  return `
                    <tr class="plan-jump-row" data-eid="${esc(e.eid)}" style="cursor:pointer;">
                      <td>
                        <strong>${esc(e.name)}</strong>
                        <div class="muted">${e.sessionsCount}× · max ${fmtNum(e.peakWeight)}×${e.peakReps}</div>
                      </td>
                      <td>
                        <div>${fmtNum(e.firstWeight)}×${e.firstReps} → <strong>${fmtNum(e.lastWeight)}×${e.lastReps}</strong></div>
                        <div class="muted">${esc(e.firstDate.slice(2))} → ${esc(e.lastDate.slice(2))}</div>
                      </td>
                      <td class="num"><span class="tag ${cls}">${diff !== null ? sign + fmtNum(diff) + "%" : "—"}</span></td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
          ${canExpandChg ? `
            <button type="button" id="toggleAllChangesBtn" class="btn btn-drawer expand-list-btn">
              ${state.showAllChangesMobile ? "Zwiń (pokaż 7) ▴" : `Pokaż wszystkie (${changed.length}) ▾`}
            </button>
          ` : ""}
        `;

        $("planChangesWrap").querySelectorAll(".plan-jump-row").forEach((row) => {
          row.addEventListener("click", () => {
            state.selectedEid = row.dataset.eid;
            state.mobileDetailOpen = true;
            renderExercises();
            activateTab("exercises", true);
          });
        });

        const chgBtn = $("toggleAllChangesBtn");
        if (chgBtn) {
          chgBtn.addEventListener("click", () => {
            state.showAllChangesMobile = !state.showAllChangesMobile;
            renderOverview();
          });
        }
      }
    }

    // Monthly chart & collapsible details table
    renderMonthlyChart(state.scoped.monthly);
    const revMonthly = [...state.scoped.monthly].reverse();
    $("monthlyTableWrap").innerHTML = revMonthly.length
      ? `
        <details class="clean-details">
          <summary>Szczegóły miesięcy (${revMonthly.length})</summary>
          <div class="resp-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Miesiąc</th>
                  <th class="num">Sesje</th>
                  <th class="num">/tydz.</th>
                  <th class="num">Med. min</th>
                  <th class="num">Serie</th>
                </tr>
              </thead>
              <tbody>
                ${revMonthly.map((r) => `
                  <tr>
                    <td>${esc(r.month)}</td>
                    <td class="num">${r.sessions}</td>
                    <td class="num">${fmtNum(r.perWeek)}</td>
                    <td class="num">${r.medianDur !== null ? fmtNum(r.medianDur) : "—"}</td>
                    <td class="num">${r.workingSets}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </details>
      `
      : "";

    // Volume bars scaled per muscle group against its own physiological MRV (100% = MRV)
    const shortVolZone = (z) => {
      if (z === "Optymalna (MAV)") return "MAV";
      if (z === "Umiarkowana (MEV)") return "MEV";
      if (z.startsWith("Podtrzymanie")) return "Podtrzym.";
      if (z.startsWith("Poniżej MV")) return "< MV";
      if (z.startsWith("Powyżej MRV")) return "> MRV";
      return z;
    };
    const volSubEl = $("volumeSubNote");
    if (volSubEl) {
      const scaleTxt = m.volumeScaleLabel ? ` · ${m.volumeScaleLabel}` : "";
      if (m.isTemplateDryRun && m.rotationSummary) {
        volSubEl.textContent = `${m.rotationSummary.daysPerWeek}×/tydz.${scaleTxt} · Kreska MEV, tło MAV`;
      } else {
        volSubEl.textContent = `${fmtNum(m.freqPerWeek)}×/tydz.${scaleTxt} · Kreska MEV, tło MAV`;
      }
    }

    const volRows = state.scoped.volume.filter((v) => v.totalSets > 0 || v.mv > 0);
    $("volumeWrap").innerHTML = volRows.map((v) => {
      const scaleMax = Math.max(v.mrv || 20, v.perWeek, 1);
      const pct = Math.min(100, Math.round((v.perWeek / scaleMax) * 100));
      const mevPct = Math.min(100, Math.round((v.mev / scaleMax) * 100));
      const mavStartPct = Math.min(100, Math.round((v.mavMin / scaleMax) * 100));
      const mavWidthPct = Math.max(0, Math.min(100 - mavStartPct, Math.round(((v.mavMax - v.mavMin) / scaleMax) * 100)));

      let barCls = "maint";
      if (v.zoneCode === "ABOVE_MRV") barCls = "over";
      else if (v.zoneCode === "BELOW_MV" && v.mv > 0) barCls = "low";
      else if (v.zone === "Umiarkowana (MEV)") barCls = "mev";
      else if (v.zone === "Optymalna (MAV)" || v.zone === "Górne MAV" || v.zoneCode === "UPPER_MAV") barCls = "ok";

      const synTxt = v.synergistPerWeek > 0 ? `${fmtNum(v.directPerWeek)}+${fmtNum(v.synergistPerWeek)}` : `${fmtNum(v.directPerWeek)}`;
      const barTitle = `${v.bucket}: ${fmtNum(v.perWeek)}/${v.mrv} MRV (${synTxt}) · MEV ${v.mev} · MAV ${v.mavMin}–${v.mavMax}`;
      return `
        <div class="vol-row" title="${esc(barTitle)}">
          <div>${esc(v.bucket)}</div>
          <div class="vol-bar-bg">
            <div class="vol-mav-zone" style="left:${mavStartPct}%;width:${mavWidthPct}%"></div>
            <div class="vol-mev-tick" style="left:${mevPct}%"></div>
            <div class="vol-bar-fill ${barCls}" style="width:${pct}%"></div>
          </div>
          <div class="vol-meta">
            <span><strong>${fmtNum(v.perWeek)}</strong>/${v.mrv}</span>
            <span class="tag ${tagClass(v.zone)}" style="font-size:10px;padding:1px 6px;">${esc(shortVolZone(v.zone))}</span>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderEdgeFlagsPanel() {
    const allFlags = state.scoped.edgeFlags || [];
    const suppressed = state.scoped.suppressedTraces || [];
    const issuesCount = allFlags.filter((f) => f.type === "CON" || f.type === "WARNING").length;
    const proCount = allFlags.filter((f) => f.type === "PRO").length;
    const infoCount = allFlags.filter((f) => f.type === "INFO").length;

    const navBadge = $("navAlertBadge");
    const mDot = $("mNavAlertDot");
    if (navBadge) {
      if (state.scoped.meta.engineReady) {
        navBadge.textContent = issuesCount > 0 ? `${issuesCount}` : "OK";
        navBadge.classList.remove("hidden");
        navBadge.classList.toggle("is-ok", issuesCount === 0);
      } else {
        navBadge.classList.add("hidden");
      }
    }
    if (mDot) {
      mDot.classList.toggle("hidden", !state.scoped.meta.engineReady || issuesCount === 0);
    }

    const tabs = [
      { id: "ISSUES", label: `Alerty (${issuesCount})` },
      { id: "PRO", label: `Plusy (${proCount})` },
      { id: "INFO", label: `Info (${infoCount})` },
      { id: "ALL", label: `Wszystkie (${allFlags.length})` },
      ...(suppressed.length ? [{ id: "SUPPRESSED", label: `Wyciszone (${suppressed.length})` }] : []),
    ];
    if (state.flagTab === "SUPPRESSED" && !suppressed.length) state.flagTab = "ISSUES";

    $("flagFilterPills").innerHTML = tabs
      .map((t) => `<button class="chip-mini ${state.flagTab === t.id ? "active" : ""}" data-ftab="${t.id}">${esc(t.label)}</button>`)
      .join("");

    $("flagFilterPills").querySelectorAll(".chip-mini").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.flagTab = btn.dataset.ftab;
        state.showAllFlagsMobile = false;
        renderEdgeFlagsPanel();
      });
    });

    const wrap = $("edgeFlagsWrap");
    if (!state.scoped.meta.engineReady) {
      wrap.innerHTML = `<div class="empty-msg">Uruchom aplikację przez serwer HTTP lub GitHub Pages, aby załadować reguły.</div>`;
      return;
    }

    if (state.flagTab === "SUPPRESSED") {
      const visSup = !state.showAllFlagsMobile ? suppressed.slice(0, 4) : suppressed;
      const canExpandSup = suppressed.length > 4;
      wrap.innerHTML = suppressed.length
        ? visSup.map((s) => `
            <div class="insight-row">
              <div class="insight-head">
                <span class="tag tag-info">WYCISZONA</span>
                <span class="insight-title">${esc(s.title || s.rule_id)}</span>
              </div>
              <div class="insight-body">Zastąpiona przez: <strong>${esc(s.suppressedByTitle || s.suppressedBy)}</strong></div>
            </div>
          `).join("") + (canExpandSup ? `
            <button type="button" id="toggleAllFlagsBtn" class="btn btn-drawer expand-list-btn">
              ${state.showAllFlagsMobile ? "Zwiń (pokaż 4) ▴" : `Pokaż pozostałe (${suppressed.length - 4}) ▾`}
            </button>
          ` : "")
        : `<div class="empty-msg">Brak wyciszonych reguł.</div>`;
      const fBtn = $("toggleAllFlagsBtn");
      if (fBtn) {
        fBtn.addEventListener("click", () => {
          state.showAllFlagsMobile = !state.showAllFlagsMobile;
          renderEdgeFlagsPanel();
        });
      }
      return;
    }

    const filtered = allFlags.filter((f) => {
      if (state.flagTab === "ISSUES") return f.type === "CON" || f.type === "WARNING";
      if (state.flagTab === "PRO") return f.type === "PRO";
      if (state.flagTab === "INFO") return f.type === "INFO";
      return true;
    });

    const typeLabel = (f) => {
      if (f.type === "CON") return f.severityScore >= 7 ? "KRYTYCZNE" : "BŁĄD";
      if (f.type === "WARNING") return "UWAGA";
      if (f.type === "PRO") return "PLUS";
      return "INFO";
    };

    const visFlags = !state.showAllFlagsMobile ? filtered.slice(0, 4) : filtered;
    const canExpandFlags = filtered.length > 4;

    wrap.innerHTML = filtered.length
      ? visFlags.map((f) => `
          <div class="insight-row">
            <div class="insight-head" style="flex-wrap:wrap;">
              <span class="tag ${tagClass(f.severity)}">${typeLabel(f)}</span>
              <span class="insight-title">${esc(f.title)}</span>
              <span class="muted" style="margin-left:auto;font-size:11px;">${esc(f.categoryPl || f.category)}</span>
            </div>
            <div class="insight-body">${esc(f.detail)}</div>
            <div class="insight-act"><strong>Ruch:</strong> ${esc(f.action)}</div>
            ${f.physiology_basis ? `
              <details class="flag-more">
                <summary>Dlaczego?</summary>
                <div class="flag-more-body">${esc(f.physiology_basis)}</div>
              </details>
            ` : ""}
          </div>
        `).join("") + (canExpandFlags ? `
          <button type="button" id="toggleAllFlagsBtn" class="btn btn-drawer expand-list-btn">
            ${state.showAllFlagsMobile ? "Zwiń (pokaż 4) ▴" : `Pokaż pozostałe (${filtered.length - 4}) ▾`}
          </button>
        ` : "")
      : `<div class="empty-msg">${state.flagTab === "ISSUES" ? "Brak alertów — przejrzyj Plusy." : "Brak wpisów w tej kategorii."}</div>`;

    const fBtn = $("toggleAllFlagsBtn");
    if (fBtn) {
      fBtn.addEventListener("click", () => {
        state.showAllFlagsMobile = !state.showAllFlagsMobile;
        renderEdgeFlagsPanel();
      });
    }
  }

  function renderMonthlyChart(rows) {
    const wrap = $("monthlyChartWrap");
    if (!rows.length) {
      wrap.innerHTML = `<div class="empty-msg">Brak danych w tym zakresie.</div>`;
      return;
    }
    const W = 520, H = 165, padL = 26, padR = 12, padT = 18, padB = 28;
    const maxS = Math.max(4, ...rows.map((r) => r.sessions));
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const step = plotW / rows.length;
    const barW = Math.max(8, Math.min(26, step * 0.62));

    let bars = "";
    rows.forEach((r, i) => {
      const h = (r.sessions / maxS) * plotH;
      const x = padL + i * step + (step - barW) / 2;
      const y = padT + plotH - h;
      const col = r.sessions <= 9 ? "var(--warn)" : "var(--line-primary)";
      bars += `
        <g class="m-bar" data-idx="${i}" style="cursor:pointer;">
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${col}" opacity="0.88" />
          <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle" fill="var(--muted)" font-size="10">${r.sessions}</text>
          <text x="${(x + barW / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="var(--muted)" font-size="9">${esc(r.month.slice(2))}</text>
        </g>
      `;
    });

    wrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="chart-svg">
        <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border-strong)" />
        ${bars}
      </svg>
    `;

    wrap.querySelectorAll(".m-bar").forEach((g) => {
      const handler = (ev) => {
        const r = rows[Number(g.dataset.idx)];
        showTooltip(ev, `<strong>${esc(r.month)}</strong><br/>Treningi: ${r.sessions} (${fmtNum(r.perWeek)}/tydz.)<br/>Mediana czasu: ${r.medianDur ?? "—"} min<br/>Serie rob.: ${r.workingSets}`);
      };
      g.addEventListener("mousemove", handler);
      g.addEventListener("click", handler);
      g.addEventListener("mouseleave", hideTooltip);
    });
  }

  function renderExercises() {
    const q = ($("exSearch").value || "").trim().toLowerCase();
    const st = $("exStatusFilter").value;
    const all = state.scoped.exercises || [];
    const rows = all.filter((e) => {
      if (st !== "ALL" && e.status !== st) return false;
      if (q) {
        const hay = `${e.name} ${e.primaryBp} ${e.buckets.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    $("exCountPill").textContent = `${rows.length}`;
    if (!rows.length) {
      $("exListWrap").innerHTML = `<div class="empty-msg">Brak ćwiczeń dla wybranego filtra.</div>`;
      $("exDetailBody").innerHTML = `<div class="empty-msg">Wybierz inny zakres rutyn lub status.</div>`;
      return;
    }

    if (!state.selectedEid || !rows.some((r) => r.eid === state.selectedEid)) {
      state.selectedEid = rows[0].eid;
    }

    if (window.innerWidth <= 899) {
      $("exListCol").classList.toggle("hidden-mobile", state.mobileDetailOpen);
      $("exDetailCol").classList.toggle("hidden-mobile", !state.mobileDetailOpen);
    } else {
      $("exListCol").classList.remove("hidden-mobile");
      $("exDetailCol").classList.remove("hidden-mobile");
    }

    $("exListWrap").innerHTML = rows.map((e) => {
      const sel = e.eid === state.selectedEid ? "selected" : "";
      const trVal = e.e1rmSlope4w !== null ? e.e1rmSlope4w : e.deltaPct;
      const trUnit = e.e1rmSlope4w !== null ? "%/t" : "%";
      const trStr = trVal !== null && trVal !== undefined ? `${trVal > 0 ? "+" : ""}${fmtNum(trVal)}${trUnit}` : "—";
      return `
        <div class="ex-row-card ${sel}" data-eid="${esc(e.eid)}">
          <div class="ex-row-main">
            <div class="ex-row-title">${esc(e.name)}</div>
            <div class="ex-row-sub">${esc(e.buckets.slice(0, 1).join(""))} · ${e.sessionsCount} sesji</div>
          </div>
          <div class="ex-row-right">
            <span class="tag ${tagClass(e.status)}">${esc(e.status)} ${trStr !== "—" ? trStr : ""}</span>
            <div class="ex-row-metric">${fmtNum(e.lastWeight)}×${e.lastReps} <span class="muted">(max ${fmtNum(e.peakMetric)})</span></div>
          </div>
        </div>
      `;
    }).join("");

    $("exListWrap").querySelectorAll(".ex-row-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedEid = card.dataset.eid;
        state.mobileDetailOpen = true;
        renderExercises();
        if (window.innerWidth <= 899) scrollToSectionTop("exercises");
      });
    });

    const selected = rows.find((r) => r.eid === state.selectedEid);
    if (selected) renderExerciseDetail(selected);
  }

  function renderExerciseDetail(ex) {
    const peakTxt = ex.metricType === "reps" ? `${ex.peakReps} powt.` : `${fmtNum(ex.peakMetric)} kg`;
    const deltaStartTxt = ex.startToEndPct !== null
      ? `${ex.startToEndPct > 0 ? "+" : ""}${fmtNum(ex.startToEndPct)}% od 1. sesji`
      : "—";

    const slope4Txt = ex.e1rmSlope4w !== null ? `${ex.e1rmSlope4w > 0 ? "+" : ""}${fmtNum(ex.e1rmSlope4w)}%/t` : "—";
    const slope8Txt = ex.e1rmSlope8w !== null ? `${ex.e1rmSlope8w > 0 ? "+" : ""}${fmtNum(ex.e1rmSlope8w)}%/t` : "—";
    const volSlopeTxt = ex.volumeLoadSlope4w !== null ? `${ex.volumeLoadSlope4w > 0 ? "+" : ""}${fmtNum(ex.volumeLoadSlope4w)}%/t` : "—";

    $("exDetailBody").innerHTML = `
      <div class="panel-head">
        <div>
          <h2>${esc(ex.name)}</h2>
          <p class="muted">${esc(ex.buckets.join(" · "))} · ${ex.sessionsCount} sesji · ${ex.totalSets} serii</p>
        </div>
        <span class="tag ${tagClass(ex.status)}">${esc(ex.status)}</span>
      </div>

      <div class="insight-row" style="margin-bottom: 10px;">
        <div class="insight-act" style="margin:0;"><strong>Wskazówka:</strong> ${esc(ex.advice)}</div>
        <div class="muted" style="margin-top:4px;">Trend 4w: <strong>${esc(slope4Txt)}</strong> · 8w: <strong>${esc(slope8Txt)}</strong> · Tonaż: <strong>${esc(volSlopeTxt)}</strong></div>
      </div>

      <div class="detail-stats-3">
        <div class="mini-box">
          <div class="k">Start → Teraz</div>
          <div class="v">${fmtNum(ex.firstWeight)}×${ex.firstReps} → ${fmtNum(ex.lastWeight)}×${ex.lastReps}</div>
          <div class="muted">${esc(deltaStartTxt)}</div>
        </div>
        <div class="mini-box">
          <div class="k">Peak w zakresie</div>
          <div class="v">${esc(peakTxt)}</div>
          <div class="muted">${fmtNum(ex.peakWeight)}×${ex.peakReps} (${esc(ex.peakDate)})</div>
        </div>
        <div class="mini-box">
          <div class="k">Timer Strive</div>
          <div class="v">${esc(ex.timerStr)}</div>
          <div class="muted">${ex.timerIsDefault ? "domyślny" : "własny"}${ex.avgRepDropPct !== null ? ` · S1→ost: ${fmtNum(ex.avgRepDropPct)}%` : ""}</div>
        </div>
      </div>

      <div id="exChartWrap" class="chart-wrap"></div>
      <div id="exTapPointInfo" class="muted" style="min-height: 20px; margin: 6px 0 10px;"></div>

      <div class="resp-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Rutyna</th>
              <th>Serie</th>
              <th class="num">e1RM</th>
            </tr>
          </thead>
          <tbody>
            ${[...ex.history].reverse().map((p) => `
              <tr>
                <td>${esc(p.date)}</td>
                <td>${esc(p.routine)}${p.isDeload ? " <span class='tag tag-info'>DELOAD</span>" : ""}${p.afterGap ? " <span class='tag tag-info'>PO PRZERWIE</span>" : ""}${p.notes.length ? `<div class="muted">[${esc(p.notes.join("; "))}]</div>` : ""}</td>
                <td>${esc(p.setsSummary)}</td>
                <td class="num"><strong>${fmtNum(p.metric)}</strong></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;

    renderExerciseChart(ex);
  }

  function renderExerciseChart(ex) {
    const wrap = $("exChartWrap");
    const pts = ex.history || [];
    if (!pts.length) return;

    const W = 500, H = 190, padL = 36, padR = 14, padT = 18, padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const vals = pts.flatMap((p) => [p.metric, p.topWeight]).filter((v) => v > 0);
    const minV = vals.length ? Math.min(...vals) : 0;
    const maxV = vals.length ? Math.max(...vals) : 10;
    const span = Math.max(2, maxV - minV);
    const yMin = Math.max(0, minV - span * 0.15);
    const yMax = maxV + span * 0.15;

    const xPos = (i) => (pts.length === 1 ? padL + plotW / 2 : padL + (i / (pts.length - 1)) * plotW);
    const yPos = (v) => padT + plotH - ((v - yMin) / Math.max(0.01, yMax - yMin)) * plotH;

    let grid = "";
    for (let g = 0; g <= 3; g++) {
      const val = yMin + ((yMax - yMin) * g) / 3;
      const y = yPos(val);
      grid += `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" />
        <text x="${padL - 5}" y="${(y + 3).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10">${fmtNum(val)}</text>
      `;
    }

    const lineE1 = pts.map((p, i) => `${i === 0 ? "M" : "L"}${xPos(i).toFixed(1)},${yPos(p.metric).toFixed(1)}`).join(" ");
    const lineW = ex.metricType === "e1rm"
      ? pts.map((p, i) => `${i === 0 ? "M" : "L"}${xPos(i).toFixed(1)},${yPos(p.topWeight).toFixed(1)}`).join(" ")
      : "";

    const dots = pts.map((p, i) => {
      const col = p.afterGap ? "var(--muted)" : (p.otherGym ? "var(--warn)" : "var(--line-primary)");
      return `<circle class="pt-dot" data-idx="${i}" cx="${xPos(i).toFixed(1)}" cy="${yPos(p.metric).toFixed(1)}" r="5" fill="${col}" stroke="var(--surface)" stroke-width="1.5" style="cursor:pointer;" />`;
    }).join("");

    wrap.innerHTML = `
      <div class="muted" style="margin-bottom:4px;">
        <span style="color:var(--line-primary);">●</span> ${ex.metricType === "e1rm" ? "e1RM (kg)" : "Powtórzenia"}
        ${lineW ? `&nbsp;&nbsp;<span style="color:var(--line-secondary);">---</span> Ciężar top (kg)` : ""}
        &nbsp;&nbsp;<span style="color:var(--warn);">●</span> OneGym / inna siłownia
      </div>
      <svg viewBox="0 0 ${W} ${H}" class="chart-svg">
        ${grid}
        ${lineW ? `<path d="${lineW}" fill="none" stroke="var(--line-secondary)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.8" />` : ""}
        ${pts.length > 1 ? `<path d="${lineE1}" fill="none" stroke="var(--line-primary)" stroke-width="2.2" />` : ""}
        ${dots}
        <text x="${padL}" y="${H - 8}" fill="var(--muted)" font-size="10">${esc(pts[0].date.slice(2))}</text>
        <text x="${W - padR}" y="${H - 8}" text-anchor="end" fill="var(--muted)" font-size="10">${esc(pts[pts.length - 1].date.slice(2))}</text>
      </svg>
    `;

    const tapInfo = $("exTapPointInfo");
    wrap.querySelectorAll(".pt-dot").forEach((dot) => {
      const showPt = (ev) => {
        const p = pts[Number(dot.dataset.idx)];
        const noteStr = p.notes.length ? ` · [${p.notes.join("; ")}]` : "";
        tapInfo.textContent = `${p.date} (${p.routine}): ${p.setsSummary} | ${p.metricType === "e1rm" ? "e1RM " + fmtNum(p.metric) + " kg" : p.metric + " powt."}${noteStr}`;
        if (ev.type === "mousemove") {
          showTooltip(ev, `<strong>${esc(p.date)} · ${esc(p.routine)}</strong><br/>${esc(p.setsSummary)}<br/>e1RM: <strong>${fmtNum(p.metric)}</strong>${p.notes.length ? `<br/><em>${esc(p.notes.join("; "))}</em>` : ""}`);
        }
      };
      dot.addEventListener("mousemove", showPt);
      dot.addEventListener("click", showPt);
      dot.addEventListener("mouseleave", hideTooltip);
    });
  }

  function buildCompareScopeOpts(side) {
    const pid = side === "A" ? state.cmpPresetIdA : state.cmpPresetIdB;
    if (pid && pid.startsWith("TPL:")) {
      const tplId = pid.slice(4);
      const tp = (state.index.templatePresets || []).find((p) => p.id === tplId);
      if (tp) {
        return { mode: "templates", templateRoutineIds: tp.ids, daysPerWeek: tp.defaultDays };
      }
    }
    const setObj = side === "A" ? state.cmpRoutinesA : state.cmpRoutinesB;
    const opts = { routineNames: setObj && setObj.size ? Array.from(setObj) : null };
    if (pid && pid.startsWith("TIME:")) {
      opts.timePreset = pid.slice(5);
    }
    return opts;
  }

  function renderCompare() {
    if (!state.index) return;
    renderCompareChips("A", state.cmpRoutinesA, state.cmpPresetIdA);
    renderCompareChips("B", state.cmpRoutinesB, state.cmpPresetIdB);

    const cmp = compareScopes(
      state.index,
      buildCompareScopeOpts("A"),
      buildCompareScopeOpts("B")
    );

    const a = cmp.resA.meta;
    const b = cmp.resB.meta;
    const lblA = a.isTemplateDryRun ? "Szablon" : `${a.firstDate}..${a.lastDate}`;
    const lblB = b.isTemplateDryRun ? "Szablon" : `${b.firstDate}..${b.lastDate}`;

    $("compareSummaryGrid").innerHTML = [
      { label: "System (A → B)", val: `${cmp.resA.system.id.toUpperCase()} → ${cmp.resB.system.id.toUpperCase()}`, sub: `${a.sessionCount} vs ${b.sessionCount} sesji` },
      { label: "Częstotliwość (/tydz.)", val: `${fmtNum(a.freqPerWeek)} → ${fmtNum(b.freqPerWeek)}`, sub: `${lblA} vs ${lblB}` },
      { label: "Czas sesji (mediana)", val: `${a.medianDurMin ?? "?"} → ${b.medianDurMin ?? "?"} min`, sub: `Ćwiczeń/sesję: ${a.avgExercises} → ${b.avgExercises}` },
      { label: "Push:Pull (A → B)", val: `${fmtNum(cmp.resA.ratios.pushPullRatio)}:1 → ${fmtNum(cmp.resB.ratios.pushPullRatio)}:1`, sub: `Serie/sesję: ${a.avgWorkingSets} → ${b.avgWorkingSets}` },
    ].map((c) => `
      <div class="kpi-card">
        <div class="kpi-label">${esc(c.label)}</div>
        <div class="kpi-val" style="font-size:17px;">${esc(c.val)}</div>
        <div class="kpi-sub">${esc(c.sub)}</div>
      </div>
    `).join("");

    $("compareVolumeWrap").innerHTML = cmp.volumeDiff.length
      ? `
        <div class="resp-table-wrap">
          <table>
            <thead>
              <tr><th>Partia</th><th class="num">Blok A (/t)</th><th class="num">Blok B (/t)</th><th class="num">Różnica</th></tr>
            </thead>
            <tbody>
              ${cmp.volumeDiff.map((v) => {
                const cls = v.diff > 0.5 ? "tag-progres" : v.diff < -0.5 ? "tag-regres" : "tag-info";
                return `
                  <tr>
                    <td>${esc(v.bucket)}</td>
                    <td class="num">${fmtNum(v.a)}</td>
                    <td class="num">${fmtNum(v.b)}</td>
                    <td class="num"><span class="tag ${cls}">${v.diff > 0 ? "+" : ""}${fmtNum(v.diff)}</span></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `
      : `<div class="empty-msg">Brak danych do porównania objętości.</div>`;

    $("compareExercisesWrap").innerHTML = cmp.commonExercises.length
      ? `
        <div class="resp-table-wrap">
          <table>
            <thead>
              <tr><th>Wspólne ćwiczenie</th><th class="num">Śr. A → B</th><th class="num">Peak A → B</th><th class="num">Zmiana</th></tr>
            </thead>
            <tbody>
              ${cmp.commonExercises.map((e) => {
                const cls = e.diffPct >= 2 ? "tag-progres" : e.diffPct <= -3 ? "tag-regres" : "tag-stagnacja";
                return `
                  <tr>
                    <td><strong>${esc(e.name)}</strong><div class="muted">Ost. w B: ${esc(e.lastB)}</div></td>
                    <td class="num">${fmtNum(e.avgA)} → <strong>${fmtNum(e.avgB)}</strong></td>
                    <td class="num">${esc(e.peakA)} → ${esc(e.peakB)}</td>
                    <td class="num"><span class="tag ${cls}">${e.diffPct !== null ? (e.diffPct > 0 ? "+" : "") + fmtNum(e.diffPct) + "%" : "—"}</span></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `
      : `<div class="empty-msg">Brak wspólnych ćwiczeń między wybranymi blokami A i B.</div>`;
  }

  function renderCompareChips(side, setObj, presetId) {
    const wrap = $(`cmpChips${side}`);
    if (presetId && presetId.startsWith("TPL:")) {
      const tp = (state.index.templatePresets || []).find((p) => p.id === presetId.slice(4));
      wrap.innerHTML = tp
        ? `<div class="muted" style="margin-top:4px;">Symulacja szablonu <strong>${esc(tp.label)}</strong> (rotacja bez logów).</div>`
        : "";
      return;
    }
    const timeOpt = presetId && presetId.startsWith("TIME:")
      ? TIME_COMPARE_OPTIONS.find((t) => t.id === presetId)
      : null;
    const timeNote = timeOpt
      ? `<div class="muted" style="width:100%;margin-bottom:4px;">Przedział: <strong>${esc(timeOpt.label)}</strong> (dla zaznaczonych rutyn):</div>`
      : "";
    wrap.innerHTML = timeNote + state.index.routineList.map((r) => `
      <label class="r-check" style="padding:3px 7px;font-size:11.5px;">
        <input type="checkbox" data-side="${side}" data-rname="${esc(r.name)}" ${setObj.has(r.name) ? "checked" : ""} />
        <span>${esc(r.name)}</span>
      </label>
    `).join("");

    wrap.querySelectorAll("input[type=checkbox]").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.checked) setObj.add(cb.dataset.rname);
        else setObj.delete(cb.dataset.rname);
        if (!presetId || !presetId.startsWith("TIME:")) {
          if (side === "A") state.cmpPresetIdA = "CUSTOM";
          else state.cmpPresetIdB = "CUSTOM";
          $(`cmpPreset${side}`).value = "CUSTOM";
        }
        renderCompare();
      });
    });
  }

  function renderSessions() {
    const all = state.scoped.sessions || [];
    const q = ($("sessSearch").value || "").trim().toLowerCase();
    const rows = q
      ? all.filter((s) => {
          const txt = `${s.name} ${s.date} ${s.note || ""} ${s.exercises.map((e) => `${e.name} ${e.notes.join(" ")}`).join(" ")}`.toLowerCase();
          return txt.includes(q);
        })
      : all;

    $("sessCountPill").textContent = `${rows.length} sesji`;
    if (!rows.length) {
      $("sessionsListWrap").innerHTML = `<div class="empty-msg">Brak sesji w wybranym zakresie.</div>`;
      return;
    }

    $("sessionsListWrap").innerHTML = rows.map((s, idx) => `
      <div class="sess-card" data-sidx="${idx}">
        <button class="sess-head" type="button">
          <div>
            <strong>${esc(s.datetime)}</strong> · <strong>${esc(s.name)}</strong>
            ${s.note ? `<span class="pill-neutral">${esc(s.note)}</span>` : ""}
          </div>
          <div class="muted">${s.durMin !== null ? fmtNum(s.durMin) + " min" : "? min"} · ${s.exerciseCount} ćw. · ${s.workingSets} serii</div>
        </button>
        <div class="sess-body hidden"></div>
      </div>
    `).join("");

    $("sessionsListWrap").querySelectorAll(".sess-card").forEach((card) => {
      const s = rows[Number(card.dataset.sidx)];
      const head = card.querySelector(".sess-head");
      const body = card.querySelector(".sess-body");
      head.addEventListener("click", () => {
        if (body.classList.contains("hidden")) {
          if (!body.dataset.rendered) {
            body.innerHTML = s.exercises.map((ex) => {
              const tags = [];
              if (ex.supersetWith) tags.push(`SS→${ex.supersetWith}`);
              if (ex.isDeload) tags.push("DELOAD");
              if (ex.notes.length) tags.push(ex.notes.join(" / "));
              const chips = ex.setsRaw.map((st) => {
                const w = st.weight === null ? "BW" : fmtNum(st.weight);
                const cls = st.isWarmup || st.isHiddenWarmup || st.isOutlier ? "set-badge warm" : "set-badge";
                const pfx = st.isWarmup ? "W " : st.isHiddenWarmup ? "~W " : st.isOutlier ? "OUT " : "";
                return `<span class="${cls}">${pfx}${esc(w)}×${st.reps ?? "?"}</span>`;
              }).join("");
              return `
                <div class="sess-ex-item">
                  <div><strong>${esc(ex.name)}</strong>${tags.length ? ` <span class="muted">[${esc(tags.join("; "))}]</span>` : ""}</div>
                  <div>${chips}</div>
                </div>
              `;
            }).join("");
            body.dataset.rendered = "1";
          }
          body.classList.remove("hidden");
        } else {
          body.classList.add("hidden");
        }
      });
    });
  }

  function renderKbViewer() {
    const wrap = $("kbViewerWrap");
    if (!state.kb || !Array.isArray(state.kb.systems)) {
      wrap.innerHTML = `<div class="empty-msg">Nie udało się załadować pliku ./data/systems_kb.json.</div>`;
      return;
    }

    wrap.innerHTML = state.kb.systems.map((sys) => {
      const freqStr = sys.ideal_frequency.days_per_week || `${sys.ideal_frequency.days_per_week_min}–${sys.ideal_frequency.days_per_week_max}`;
      const goalsList = sys.target_user.primary_goals || sys.target_user.goals || [];
      const structText = sys.mandatory_requirements.session_structure_rules || sys.mandatory_requirements.session_structure || "";
      const mistakesHtml = (sys.common_user_mistakes || []).map((m) => {
        if (typeof m === "string") return `<li>${esc(m)}</li>`;
        return `<li><strong>${esc(m.mistake)}</strong> — ${esc(m.physiological_consequence)} <code style="font-size:10.5px;">[${esc(m.trigger_condition)}]</code></li>`;
      }).join("");
      const thresholds = Object.entries(sys.red_flags_thresholds || {})
        .map(([k, v]) => `<code>${esc(k)}</code>: ${esc(v)}`)
        .join(" · ");
      return `
        <div class="kb-card">
          <button class="kb-head" type="button">
            <span>${esc(sys.name)}</span>
            <span class="pill-neutral">${esc(freqStr)} dni/tydz.</span>
          </button>
          <div class="kb-body hidden">
            <div><strong>Cel i odbiorca:</strong> ${esc(sys.target_user.experience_level)} (${esc(goalsList.join(", "))})</div>
            <div style="margin-top:4px;"><strong>Wymagania obowiązkowe:</strong> ${esc(structText)}</div>
            <div style="margin-top:6px;"><strong>Plusy:</strong><ul>${sys.pros.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
            <div><strong>Wady:</strong><ul>${sys.cons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
            <div><strong>Częste błędy (czerwone flagi):</strong><ul>${mistakesHtml}</ul></div>
            <div style="margin-top:4px;"><strong>Progi liczbowe:</strong> ${thresholds}</div>
          </div>
        </div>
      `;
    }).join("");

    wrap.querySelectorAll(".kb-card").forEach((card) => {
      const head = card.querySelector(".kb-head");
      const body = card.querySelector(".kb-body");
      head.addEventListener("click", () => body.classList.toggle("hidden"));
    });
  }

  function showTooltip(ev, html) {
    const tip = $("chartTooltip");
    tip.innerHTML = html;
    tip.classList.remove("hidden");
    const x = Math.min(window.innerWidth - tip.offsetWidth - 10, (ev.clientX || 40) + 12);
    const y = Math.min(window.innerHeight - tip.offsetHeight - 10, (ev.clientY || 40) + 12);
    tip.style.left = `${Math.max(8, x)}px`;
    tip.style.top = `${Math.max(8, y)}px`;
  }

  function hideTooltip() {
    $("chartTooltip").classList.add("hidden");
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function handleFile(file) {
    if (!file) return;
    setBanner(null);
    showToast(`Parsuję ${file.name}...`);
    try {
      const { name, data } = await Parser.parseFile(file);
      loadDataset(name, data, true);
      showToast(`Wczytano: ${name}`);
    } catch (err) {
      setBanner(`Błąd odczytu pliku: ${err.message}`);
    }
  }

  async function updateCacheInfo() {
    const cached = await Storage.loadLocalCache();
    $("cacheInfoText").textContent = cached
      ? `Zapisano lokalnie: ${cached.sourceName} (${cached.savedAt.slice(0, 16).replace("T", " ")})`
      : "Brak zapisanego pliku w IndexedDB.";
  }

  function bindEvents() {
    document.querySelectorAll(".nav-tab, .m-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activateTab(btn.dataset.tab, true);
      });
    });

    const advice = document.createElement("div");
    advice.id = "advice";
    $("tab-overview").prepend(advice);
    $("advice").addEventListener("click", e => {
      const button = e.target.closest("button");
      if (!button) return;
      if (button.dataset.do === "switch") {
        const mode = state.scopeMode === "templates" ? "logs" : "templates";
        const tab = $("scopeModeTabs").querySelector(`[data-mode="${mode}"]`);
        tab.click();
        tab.focus();
        return;
      }
      if (button.dataset.do === "evidence") {
        state.selectedEid = state.cards[state.adviceIndex].exerciseId;
        state.mobileDetailOpen = true;
        $("exSearch").value = "";
        $("exStatusFilter").value = "ALL";
        activateTab("exercises", true);
        if (!document.querySelector(".ex-row-card[aria-pressed=true]")) renderExercises();
        (isMobileView() ? $("exBackBtn") : document.querySelector(".ex-row-card.selected"))?.focus({preventScroll:true});
        return;
      }
      if (button.dataset.do === "sessions") {
        $("sessSearch").value = "";
        state.sessionPage = 0;
        activateTab("sessions", true);
        return;
      }
      if (button.dataset.do === "reset") {
        state.selectedRoutines = null;
        state.activePresetId = "ALL";
        state.quickDays = "ALL";
        state.dateFrom = state.dateTo = "";
        if (state.scopeMode === "templates") {
          const all = state.index.templateRoutines;
          const active = all.filter(t => !t.isDeleted);
          state.selectedTemplateIds = new Set((active.length ? active : all).map(t=>t.id));
          state.activeTplPresetId = "CUSTOM";
          $("tplDrawer").classList.remove("hidden");
        }
        if ($("filtersBody")?.classList.contains("hidden")) $("filtersBtn").click();
        renderFilterBar();
        recomputeScopeAndRender();
        $("filtersBtn")?.focus();
        return;
      }
      const next = button.dataset.do === "next";
      state.adviceIndex = next ? (state.adviceIndex+1)%state.cards.length : Number(button.dataset.advice);
      renderAdvice();
      $("advice").querySelector(next ? "[data-do=next]" : '[aria-pressed="true"]')?.focus({preventScroll:true});
    });

    document.querySelectorAll(".js-scroll-filters-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    if ($("toggleManualDatesBtn")) {
      $("toggleManualDatesBtn").addEventListener("click", () => {
        state.mobileDatesOpen = !state.mobileDatesOpen;
        updateManualDateToggle();
      });
    }

    $("themeToggleBtn").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("strive_theme", next);
      updateThemeLabel(next);
    });

    const triggerPick = () => $("fileInput").click();
    $("pickFileBtn").addEventListener("click", triggerPick);
    $("welcomeUploadBtn").addEventListener("click", triggerPick);
    $("welcomeKbBtn").addEventListener("click", () => activateTab("data"));
    $("fileInput").addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) handleFile(e.target.files[0]);
      e.target.value = "";
    });

    $("shutdownBtn").addEventListener("click", async () => {
      try {
        await fetch("./api/shutdown", { method: "POST" });
      } catch (_) {}
      document.body.innerHTML = `<div style="padding:48px;text-align:center;font-family:sans-serif;color:var(--text);background:var(--bg);min-height:100vh;"><h2>Lokalny serwer testowy został zamknięty</h2><p style="color:var(--muted);">Możesz zamknąć tę kartę przeglądarki.</p></div>`;
    });

    $("scopeModeTabs").querySelectorAll(".mode-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.index) return;
        state.scopeMode = btn.dataset.mode;
        renderFilterBar();
        recomputeScopeAndRender();
      });
    });

    $("toggleRoutinesDrawer").addEventListener("click", () => {
      $("routinesDrawer").classList.toggle("hidden");
      updateDrawerButtonStates();
    });

    $("toggleTplDrawer").addEventListener("click", () => {
      $("tplDrawer").classList.toggle("hidden");
      updateDrawerButtonStates();
    });

    $("tplDaysPills").querySelectorAll(".chip-mini").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tplDaysPerWeek = Number(btn.dataset.tdays);
        renderFilterBar();
        recomputeScopeAndRender();
      });
    });

    $("showDeletedTemplatesChk").addEventListener("change", (e) => {
      state.showDeletedTemplates = e.target.checked;
      renderFilterBar();
    });

    $("dateQuickPills").querySelectorAll(".chip-mini").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quickDays = btn.dataset.days;
        renderFilterBar();
        recomputeScopeAndRender();
      });
    });

    $("dateFromInput").addEventListener("change", (e) => {
      state.quickDays = "MANUAL";
      state.dateFrom = e.target.value;
      state.dateTo = $("dateToInput").value;
      renderFilterBar();
      recomputeScopeAndRender();
    });

    $("dateToInput").addEventListener("change", (e) => {
      state.quickDays = "MANUAL";
      state.dateFrom = $("dateFromInput").value;
      state.dateTo = e.target.value;
      renderFilterBar();
      recomputeScopeAndRender();
    });

    $("exSearch").addEventListener("input", renderExercises);
    $("exStatusFilter").addEventListener("change", renderExercises);
    $("exBackBtn").addEventListener("click", () => {
      state.mobileDetailOpen = false;
      renderExercises();
    });

    $("sessSearch").addEventListener("input", renderSessions);

    ["A", "B"].forEach((side) => {
      $(`cmpPreset${side}`).addEventListener("change", (e) => {
        const pid = e.target.value;
        if (side === "A") state.cmpPresetIdA = pid;
        else state.cmpPresetIdB = pid;
        if (pid === "CUSTOM") {
          renderCompare();
          return;
        }
        if (!pid.startsWith("TPL:")) {
          const found = state.index.presets.find((p) => p.id === pid);
          const set = found && found.names
            ? new Set(found.names)
            : new Set(state.index.routineList.map((r) => r.name));
          if (side === "A") state.cmpRoutinesA = set;
          else state.cmpRoutinesB = set;
        }
        renderCompare();
      });
    });

    const ensureMd = () => {
      if (!state.index) throw new Error("Najpierw wgraj plik ze Strive.");
      const scopedOnly = $("exportScopedOnly").checked;
      let scopeOpts = {};
      if (scopedOnly) {
        if (state.scopeMode === "templates") {
          scopeOpts = {
            mode: "templates",
            templateRoutineIds: Array.from(state.selectedTemplateIds),
            daysPerWeek: state.tplDaysPerWeek,
          };
        } else {
          scopeOpts = {
            routineNames: state.selectedRoutines ? Array.from(state.selectedRoutines) : null,
            ...computeDateWindow(state.selectedRoutines ? Array.from(state.selectedRoutines) : null),
          };
        }
      }
      state.llmMarkdown = renderLlmMarkdown(state.index, state.sourceName, scopeOpts);
      $("aiPreviewBox").value = state.llmMarkdown;
      $("aiMetaText").textContent = `Wygenerowano z ${state.sourceName} (${Math.round(state.llmMarkdown.length / 1024)} KB)${scopedOnly ? (state.scopeMode === "templates" ? " [szablony routines]" : " [tylko wybrany filtr]") : " [cała historia]"}.`;
      return state.llmMarkdown;
    };

    $("aiGenBtn").addEventListener("click", () => {
      try {
        ensureMd();
        showToast("Wygenerowano strive_llm.md.");
      } catch (e) {
        setBanner(e.message);
      }
    });

    $("aiDownloadBtn").addEventListener("click", () => {
      try {
        const md = ensureMd();
        downloadFile("strive_llm.md", md, "text/markdown;charset=utf-8");
      } catch (e) {
        setBanner(e.message);
      }
    });

    $("aiCopyMdBtn").addEventListener("click", () => {
      try {
        const md = ensureMd();
        copyText(md, "Skopiowano strive_llm.md.");
      } catch (e) {
        setBanner(e.message);
      }
    });

    $("aiCopyPromptBtn").addEventListener("click", () => copyText(STRICT_AUDIT_PROMPT, "Skopiowano prompt audytowy."));

    $("downloadKbBtn").addEventListener("click", () => {
      if (!state.kb) {
        setBanner("Baza wiedzy nie została załadowana.");
        return;
      }
      downloadFile("systems_kb.json", JSON.stringify(state.kb, null, 2), "application/json;charset=utf-8");
    });

    $("clearCacheBtn").addEventListener("click", async () => {
      await Storage.clearLocalCache();
      await updateCacheInfo();
      showToast("Wyczyszczono pamięć przeglądarki.");
    });

    $("localBackupSelect").addEventListener("change", async (e) => {
      const path = e.target.value;
      if (!path) return;
      try {
        const res = await Storage.loadFromLocalServer(path);
        loadDataset(res.name, Parser.compactStriveData(res.data), true);
        showToast(`Wczytano z OneDrive: ${res.name}`);
      } catch (err) {
        setBanner(err.message);
      }
    });

    // Global drag & drop
    let dragDepth = 0;
    window.addEventListener("dragenter", (e) => {
      e.preventDefault();
      dragDepth++;
      $("dropOverlay").classList.remove("hidden");
    });
    window.addEventListener("dragleave", (e) => {
      e.preventDefault();
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) $("dropOverlay").classList.add("hidden");
    });
    window.addEventListener("dragover", (e) => e.preventDefault());
    window.addEventListener("drop", (e) => {
      e.preventDefault();
      dragDepth = 0;
      $("dropOverlay").classList.add("hidden");
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleFile(file);
    });

    let wasMobileView = isMobileView();
    window.addEventListener("resize", () => {
      const nowMobile = isMobileView();
      if (state.index && nowMobile !== wasMobileView) {
        wasMobileView = nowMobile;
        renderOverview();
      }
      if (state.index && getCurrentTab() === "exercises") renderExercises();
    });
  }

  async function boot() {
    const savedTheme = localStorage.getItem("strive_theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeLabel(savedTheme);

    bindEvents();
    const configs = await Storage.loadAllEngineConfigs();
    setEngineConfig(configs);
    state.kb = configs.kb;
    renderKbViewer();
    await updateCacheInfo();

    const serverInfo = await Storage.tryFetchLocalServerBackups();
    if (serverInfo && Array.isArray(serverInfo.backups) && serverInfo.backups.length) {
      $("shutdownBtn").classList.remove("hidden");
      const sel = $("localBackupSelect");
      sel.innerHTML = serverInfo.backups.map((b) =>
        `<option value="${esc(b.path)}">${esc(b.name)} (${esc(b.mtime_str)})</option>`
      ).join("");
      sel.classList.remove("hidden");
      try {
        const res = await Storage.loadFromLocalServer(serverInfo.backups[0].path);
        loadDataset(res.name, Parser.compactStriveData(res.data), true);
        return;
      } catch (_) {}
    }

    const cached = await Storage.loadLocalCache();
    if (cached && cached.data) {
      loadDataset(cached.sourceName, cached.data, false);
    }
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
