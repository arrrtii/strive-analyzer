(function (global) {
  "use strict";

  const FALLBACK_MUSCLE_GROUPS = [
    { muscle_id: "chest", name_pl: "Klatka piersiowa", mv_sets: 4, mev_sets: 8, mav_sets_min: 12, mav_sets_max: 18, mrv_sets: 22, max_effective_sets_per_session: 9 },
    { muscle_id: "lats_upper_back", name_pl: "Plecy (najszerszy i górny grzbiet)", mv_sets: 4, mev_sets: 8, mav_sets_min: 12, mav_sets_max: 20, mrv_sets: 25, max_effective_sets_per_session: 10 },
    { muscle_id: "front_delts", name_pl: "Barki — akton przedni", mv_sets: 0, mev_sets: 4, mav_sets_min: 6, mav_sets_max: 12, mrv_sets: 16, max_effective_sets_per_session: 6 },
    { muscle_id: "side_delts", name_pl: "Barki — akton boczny", mv_sets: 6, mev_sets: 8, mav_sets_min: 14, mav_sets_max: 22, mrv_sets: 28, max_effective_sets_per_session: 10 },
    { muscle_id: "rear_delts", name_pl: "Barki — akton tylny", mv_sets: 2, mev_sets: 6, mav_sets_min: 12, mav_sets_max: 18, mrv_sets: 24, max_effective_sets_per_session: 8 },
    { muscle_id: "traps_upper", name_pl: "Czworoboczny (kaptury)", mv_sets: 0, mev_sets: 4, mav_sets_min: 8, mav_sets_max: 16, mrv_sets: 22, max_effective_sets_per_session: 8 },
    { muscle_id: "biceps", name_pl: "Biceps i ramienny", mv_sets: 4, mev_sets: 8, mav_sets_min: 12, mav_sets_max: 18, mrv_sets: 24, max_effective_sets_per_session: 8 },
    { muscle_id: "triceps", name_pl: "Triceps", mv_sets: 4, mev_sets: 6, mav_sets_min: 10, mav_sets_max: 16, mrv_sets: 20, max_effective_sets_per_session: 8 },
    { muscle_id: "forearms", name_pl: "Przedramiona i chwyt", mv_sets: 0, mev_sets: 4, mav_sets_min: 6, mav_sets_max: 12, mrv_sets: 18, max_effective_sets_per_session: 8 },
    { muscle_id: "quads", name_pl: "Czworogłowe uda", mv_sets: 4, mev_sets: 8, mav_sets_min: 12, mav_sets_max: 18, mrv_sets: 22, max_effective_sets_per_session: 8 },
    { muscle_id: "hamstrings", name_pl: "Dwugłowe uda", mv_sets: 4, mev_sets: 6, mav_sets_min: 10, mav_sets_max: 16, mrv_sets: 20, max_effective_sets_per_session: 8 },
    { muscle_id: "glutes", name_pl: "Pośladki", mv_sets: 2, mev_sets: 4, mav_sets_min: 8, mav_sets_max: 16, mrv_sets: 20, max_effective_sets_per_session: 8 },
    { muscle_id: "calves", name_pl: "Łydki", mv_sets: 4, mev_sets: 8, mav_sets_min: 12, mav_sets_max: 18, mrv_sets: 24, max_effective_sets_per_session: 10 },
    { muscle_id: "abs_core", name_pl: "Brzuch i Core", mv_sets: 2, mev_sets: 4, mav_sets_min: 8, mav_sets_max: 16, mrv_sets: 22, max_effective_sets_per_session: 8 },
    { muscle_id: "erector_spinae", name_pl: "Prostowniki grzbietu", mv_sets: 2, mev_sets: 4, mav_sets_min: 6, mav_sets_max: 12, mrv_sets: 16, max_effective_sets_per_session: 6 },
  ];

  const FALLBACK_PATTERNS = [
    { pattern_id: "horizontal_push", name_pl: "Wypychanie poziome", tier: "mandatory_primary" },
    { pattern_id: "vertical_push", name_pl: "Wypychanie pionowe", tier: "mandatory_primary" },
    { pattern_id: "horizontal_pull", name_pl: "Przyciąganie poziome", tier: "mandatory_primary" },
    { pattern_id: "vertical_pull", name_pl: "Przyciąganie pionowe", tier: "mandatory_primary" },
    { pattern_id: "knee_dominant", name_pl: "Dominacja kolana", tier: "mandatory_primary" },
    { pattern_id: "hip_hinge", name_pl: "Dominacja biodra", tier: "mandatory_primary" },
    { pattern_id: "core_anti_rotation", name_pl: "Core / Antyrotacja", tier: "auxiliary_essential" },
    { pattern_id: "unilateral", name_pl: "Jednostronne (L/P)", tier: "auxiliary_essential" },
    { pattern_id: "joint_health_isolation", name_pl: "Izolacje dodatkowe (tył barku, łydki, rotatory)", tier: "auxiliary_essential" },
    { pattern_id: "hypertrophy_isolation", name_pl: "Izolacje hipertroficzne (SFR)", tier: "auxiliary_hypertrophy" },
  ];

  const FALLBACK_CATEGORIES = [
    { category_id: "horizontal_press_compound", primary_pattern_id: "horizontal_push", auxiliary_pattern_ids: [], is_compound: true, push_pull_direction: "push", direct_muscles_1_0: ["chest"], synergist_muscles_0_5: ["front_delts", "triceps"], axial_fatigue_1_to_5: 2, sfr_1_to_5: 4, resistance_profile_family: "horizontal_press" },
    { category_id: "chest_isolation_fly", primary_pattern_id: "hypertrophy_isolation", auxiliary_pattern_ids: [], is_compound: false, push_pull_direction: "push", direct_muscles_1_0: ["chest"], synergist_muscles_0_5: [], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "chest_fly" },
    { category_id: "vertical_press_compound", primary_pattern_id: "vertical_push", auxiliary_pattern_ids: [], is_compound: true, push_pull_direction: "push", direct_muscles_1_0: ["front_delts"], synergist_muscles_0_5: ["triceps", "side_delts"], axial_fatigue_1_to_5: 3, sfr_1_to_5: 3, resistance_profile_family: "vertical_press" },
    { category_id: "side_delt_isolation", primary_pattern_id: "hypertrophy_isolation", auxiliary_pattern_ids: [], is_compound: false, push_pull_direction: "neutral", direct_muscles_1_0: ["side_delts"], synergist_muscles_0_5: ["traps_upper"], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "side_delt_abduction" },
    { category_id: "rear_delt_rotator_isolation", primary_pattern_id: "joint_health_isolation", auxiliary_pattern_ids: [], is_compound: false, push_pull_direction: "pull", direct_muscles_1_0: ["rear_delts"], synergist_muscles_0_5: ["traps_upper"], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "rear_delt_external_rotation" },
    { category_id: "vertical_pull_compound", primary_pattern_id: "vertical_pull", auxiliary_pattern_ids: [], is_compound: true, push_pull_direction: "pull", direct_muscles_1_0: ["lats_upper_back"], synergist_muscles_0_5: ["biceps", "rear_delts", "forearms"], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "vertical_pull" },
    { category_id: "horizontal_row_axial", primary_pattern_id: "horizontal_pull", auxiliary_pattern_ids: [], is_compound: true, push_pull_direction: "pull", direct_muscles_1_0: ["lats_upper_back"], synergist_muscles_0_5: ["biceps", "rear_delts", "traps_upper", "erector_spinae"], axial_fatigue_1_to_5: 4, sfr_1_to_5: 2, resistance_profile_family: "horizontal_pull" },
    { category_id: "horizontal_row_supported", primary_pattern_id: "horizontal_pull", auxiliary_pattern_ids: [], is_compound: true, push_pull_direction: "pull", direct_muscles_1_0: ["lats_upper_back"], synergist_muscles_0_5: ["biceps", "rear_delts", "traps_upper"], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "horizontal_pull" },
    { category_id: "biceps_isolation", primary_pattern_id: "hypertrophy_isolation", auxiliary_pattern_ids: [], is_compound: false, push_pull_direction: "pull", direct_muscles_1_0: ["biceps"], synergist_muscles_0_5: ["forearms"], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "elbow_flexion" },
    { category_id: "triceps_isolation", primary_pattern_id: "hypertrophy_isolation", auxiliary_pattern_ids: [], is_compound: false, push_pull_direction: "push", direct_muscles_1_0: ["triceps"], synergist_muscles_0_5: [], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "elbow_extension" },
    { category_id: "knee_dominant_axial", primary_pattern_id: "knee_dominant", auxiliary_pattern_ids: [], is_compound: true, push_pull_direction: "neutral", direct_muscles_1_0: ["quads"], synergist_muscles_0_5: ["glutes", "erector_spinae", "abs_core"], axial_fatigue_1_to_5: 5, sfr_1_to_5: 2, resistance_profile_family: "squat_axial" },
    { category_id: "knee_dominant_supported", primary_pattern_id: "knee_dominant", auxiliary_pattern_ids: [], is_compound: true, push_pull_direction: "neutral", direct_muscles_1_0: ["quads"], synergist_muscles_0_5: ["glutes"], axial_fatigue_1_to_5: 2, sfr_1_to_5: 5, resistance_profile_family: "squat_supported_or_press" },
    { category_id: "knee_dominant_unilateral", primary_pattern_id: "knee_dominant", auxiliary_pattern_ids: ["unilateral"], is_compound: true, push_pull_direction: "neutral", direct_muscles_1_0: ["quads"], synergist_muscles_0_5: ["glutes", "abs_core"], axial_fatigue_1_to_5: 2, sfr_1_to_5: 4, resistance_profile_family: "single_leg_squat" },
    { category_id: "hip_hinge_axial", primary_pattern_id: "hip_hinge", auxiliary_pattern_ids: [], is_compound: true, push_pull_direction: "neutral", direct_muscles_1_0: ["hamstrings"], synergist_muscles_0_5: ["glutes", "erector_spinae", "traps_upper", "forearms"], axial_fatigue_1_to_5: 5, sfr_1_to_5: 2, resistance_profile_family: "hip_hinge_axial" },
    { category_id: "glute_dominant_hip_extension", primary_pattern_id: "hip_hinge", auxiliary_pattern_ids: [], is_compound: true, push_pull_direction: "neutral", direct_muscles_1_0: ["glutes"], synergist_muscles_0_5: ["hamstrings", "erector_spinae"], axial_fatigue_1_to_5: 2, sfr_1_to_5: 4, resistance_profile_family: "hip_extension_supported" },
    { category_id: "quad_isolation", primary_pattern_id: "hypertrophy_isolation", auxiliary_pattern_ids: [], is_compound: false, push_pull_direction: "neutral", direct_muscles_1_0: ["quads"], synergist_muscles_0_5: [], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "knee_extension_iso" },
    { category_id: "hamstring_isolation", primary_pattern_id: "hypertrophy_isolation", auxiliary_pattern_ids: [], is_compound: false, push_pull_direction: "neutral", direct_muscles_1_0: ["hamstrings"], synergist_muscles_0_5: [], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "knee_flexion_iso" },
    { category_id: "calves_isolation", primary_pattern_id: "joint_health_isolation", auxiliary_pattern_ids: [], is_compound: false, push_pull_direction: "neutral", direct_muscles_1_0: ["calves"], synergist_muscles_0_5: [], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "ankle_plantarflexion" },
    { category_id: "core_anti_rotation", primary_pattern_id: "core_anti_rotation", auxiliary_pattern_ids: [], is_compound: false, push_pull_direction: "neutral", direct_muscles_1_0: ["abs_core"], synergist_muscles_0_5: [], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "trunk_stability" },
    { category_id: "traps_forearm_isolation", primary_pattern_id: "hypertrophy_isolation", auxiliary_pattern_ids: [], is_compound: false, push_pull_direction: "pull", direct_muscles_1_0: ["traps_upper"], synergist_muscles_0_5: ["forearms"], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "scapular_elevation" },
    { category_id: "glute_leg_accessory_isolation", primary_pattern_id: "hypertrophy_isolation", auxiliary_pattern_ids: [], is_compound: false, push_pull_direction: "neutral", direct_muscles_1_0: ["glutes"], synergist_muscles_0_5: [], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "hip_accessory_iso" },
    { category_id: "front_delt_isolation", primary_pattern_id: "hypertrophy_isolation", auxiliary_pattern_ids: [], is_compound: false, push_pull_direction: "push", direct_muscles_1_0: ["front_delts"], synergist_muscles_0_5: [], axial_fatigue_1_to_5: 1, sfr_1_to_5: 5, resistance_profile_family: "front_delt_raise" },
  ];

  const UNILATERAL_NAME_RE = /(\b(single[\s-]*(arm|leg)|one[\s-]*(arm|leg)|1[\s-]*(arm|leg)|bulgarian|pistol|suitcase|concentration|archer curl|pallof|unilateral|cossack|lunge|step[\s-]*up|alternat\w*)\b|jednorącz|jednonóż|jednoręk|jednonog|pojedyncz[aąe]?\s*(r[ęe]k|nog)|jedn[aą]\s*(r[ęe]k|nog)|bułgar|wykrok|zakrok|naprzem|jednostronn)/i;
  const UNILATERAL_NOTE_RE = /(jednorącz|jednonóż|single|one\s*arm|one\s*leg|l\/p|prawa\/lewa)/i;
  const OTHER_GYM_RE = /(onegym|duża brama|inna siłownia|interfit)/i;

  const engineConfig = {
    taxonomy: null,
    kb: null,
    rulesMatrix: null,
  };

  function setEngineConfig(cfg) {
    for (const key of Object.keys(engineConfig)) {
      if (cfg && Object.prototype.hasOwnProperty.call(cfg, key)) engineConfig[key] = cfg[key];
    }
  }

  function getTaxonomy() {
    const bt = engineConfig.taxonomy && engineConfig.taxonomy.biomechanical_taxonomy;
    const constants = (engineConfig.taxonomy && engineConfig.taxonomy.engine_constants) || {};
    return {
      muscles: (bt && bt.muscle_groups) || FALLBACK_MUSCLE_GROUPS,
      patterns: (bt && bt.movement_patterns) || FALLBACK_PATTERNS,
      categories: (bt && bt.exercise_categories_matrix) || FALLBACK_CATEGORIES,
      constants,
    };
  }

  function calibrateMusclesForFrequency(baseMuscles, effectiveDays) {
    const days = Number(effectiveDays || 4);
    let tier = "4D_PLUS";
    let scaleLabel = "Progi 4–6-dniowe (≥3.5×/tydz.)";
    if (days < 2.55) {
      tier = "2D";
      scaleLabel = "Progi 2-dniowe (≤2.5×/tydz.)";
    } else if (days < 3.45) {
      tier = "3D";
      scaleLabel = "Progi 3-dniowe (2.6–3.4×/tydz.)";
    }

    const muscles = baseMuscles.map((m) => {
      if (tier === "4D_PLUS") return { ...m };

      if (tier === "2D") {
        // 2x/wk FBW budget: realistic MEV (~3 sets x 2), sustainable whole-body MAV without >25-set marathons, MRV capped at ~2x session limit
        const mv = m.mv_sets >= 5 ? 4 : m.mv_sets;
        const mev = m.mev_sets >= 8 ? 6 : (m.mev_sets >= 6 ? 5 : (m.mev_sets >= 4 ? 3 : m.mev_sets));
        const mavMin = m.mav_sets_min >= 14 ? 9 : (m.mav_sets_min >= 12 ? 8 : (m.mav_sets_min >= 10 ? 7 : (m.mav_sets_min >= 8 ? 6 : 4)));
        const mavMax = Math.max(mavMin + 3, Math.round(m.mav_sets_max * 0.65));
        const mrv = Math.min(m.mrv_sets, Math.max(mavMax + 2, (m.max_effective_sets_per_session || 8) * 2));
        return {
          ...m,
          mv_sets: mv,
          mev_sets: mev,
          mav_sets_min: mavMin,
          mav_sets_max: mavMax,
          mrv_sets: mrv,
        };
      }

      const mv = m.mv_sets >= 5 ? 5 : m.mv_sets;
      const mev = Math.max(mv, Math.round(m.mev_sets * 0.85));
      const mavMin = Math.max(mev + 2, Math.round(m.mav_sets_min * 0.82));
      const mavMax = Math.max(mavMin + 4, Math.round(m.mav_sets_max * 0.82));
      const mrv = Math.min(m.mrv_sets, Math.max(mavMax + 2, Math.round((m.max_effective_sets_per_session || 8) * 2.5)));
      return {
        ...m,
        mv_sets: mv,
        mev_sets: mev,
        mav_sets_min: mavMin,
        mav_sets_max: mavMax,
        mrv_sets: mrv,
      };
    });

    return { tier, scaleLabel, muscles };
  }

  function toSec(ts) {
    if (ts === null || ts === undefined) return null;
    const n = Number(ts);
    if (!Number.isFinite(n) || n <= 0) return null;
    return n > 1e11 ? n / 1000 : n;
  }

  function fmtDate(sec, withTime = false) {
    if (!sec) return "?";
    const d = new Date(sec * 1000);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    if (!withTime) return `${yyyy}-${mm}-${dd}`;
    const hh = String(d.getHours()).padStart(2, "0");
    const mi = String(d.getMinutes()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
  }

  // Calendar windows are inclusive dates in the viewer's time zone. Never
  // subtract 24 hours to move between adjacent local midnights (DST).
  function localDay(date, offset = 0) {
    const d = new Date(date + "T12:00:00");
    d.setDate(d.getDate() + offset);
    return fmtDate(d.getTime() / 1000);
  }

  function dayCount(from, to) {
    return 1 + (Date.parse(to) - Date.parse(from)) / 86400000;
  }

  function quickDateWindow(index, routineNames, days) {
    const names = routineNames == null ? null : new Set(routineNames);
    const latest = index.sessions.findLast(s => s.startSec > 0 && (!names || names.has(s.name)));
    if (!latest || !(days > 0)) return { dateFrom: null, dateTo: null };
    return { dateFrom: localDay(latest.date, 1 - days), dateTo: latest.date };
  }

  function fmtNum(x) {
    if (x === null || x === undefined) return "?";
    const n = Number(x);
    if (!Number.isFinite(n)) return String(x);
    return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
  }

  function roundTo(val, dec = 2) {
    if (val === null || val === undefined || !Number.isFinite(val)) return null;
    const f = Math.pow(10, dec);
    return Math.round(val * f) / f;
  }

  function fmtSec(sec) {
    if (sec === null || sec === undefined) return "?";
    const sTotal = Math.round(Number(sec));
    const m = Math.floor(sTotal / 60);
    const s = sTotal % 60;
    return `${m}:${String(s).padStart(2, "0")} (${sTotal}s)`;
  }

  function calcE1rm(weight, reps) {
    const w = Number(weight || 0);
    const r = Number(reps || 0);
    if (w <= 0 || r <= 0) return 0;
    if (r === 1) return w;
    return w * (1 + r / 30);
  }

  // A bodyweight entry may mean either total or added kg. Do not invent a
  // 75 kg baseline, or use a future measurement to reinterpret earlier sets.
  function sessionMetric(sets, cls, category, measuredKg) {
    const bodyweight = cls.isBodyweightDom;
    const unweighted = bodyweight && sets.every(ws => !ws.weight);
    const added = ["weightedBodyweight", "weigtedBodyweight"].includes(category);
    const plainBW = category === "bodyweight";
    const repsOnly = unweighted || (plainBW && measuredKg && sets.every(ws => !ws.weight || ws.weight === measuredKg));
    const load = ws => {
      if (!bodyweight) return ws.weight > 0 ? ws.weight : null;
      if (added && measuredKg && ws.weight >= 0) return measuredKg + ws.weight;
      return null;
    };
    const measurable = !repsOnly && sets.every(ws => load(ws) > 0);
    const metricType = repsOnly ? "reps" : measurable ? "e1rm" : "unknown";
    let best = sets[0], metric = null, volumeLoad = 0;
    for (const ws of sets) {
      const value = measurable ? calcE1rm(load(ws), ws.reps) : ws.reps;
      if (value > metric || (value === metric && ws.weight > best.weight)) {
        best = ws;
        metric = value;
      }
      if (measurable) volumeLoad += load(ws) * ws.reps;
    }
    return {
      metricType, metric: metricType === "unknown" ? null : roundTo(metric, 2),
      volumeLoad: measurable ? roundTo(volumeLoad, 1) : null,
      topWeight: best.weight, topReps: best.reps,
    };
  }

  function median(nums) {
    if (!nums.length) return null;
    const s = [...nums].sort((a, b) => a - b);
    const mid = Math.floor(s.length / 2);
    return s.length % 2 === 0 ? (s[mid - 1] + s[mid]) / 2 : s[mid];
  }

  function mean(nums) {
    if (!nums.length) return 0;
    return nums.reduce((acc, v) => acc + v, 0) / nums.length;
  }

  function exLabel(exMap, eid) {
    const ex = exMap.get(String(eid)) || {};
    return ex.name_en || ex.name_pl || `Ex_${eid}`;
  }

  function splitSets(rawSets, warmupCfg, hardMaxW) {
    const ratioCutoff = (warmupCfg && warmupCfg.max_weight_ratio_vs_session_top_set) || 0.60;
    const maxIdx = ((warmupCfg && warmupCfg.max_set_position_1_indexed) || 2) - 1;
    const minHeavier = (warmupCfg && warmupCfg.require_min_heavier_working_sets) || 2;
    const rpeCut = (warmupCfg && warmupCfg.optional_rpe_cutoff) || 5.0;

    const eligible = s => s.type !== "warmup" && Number(s.reps) > 0 && Number(s.weight || 0) <= hardMaxW;

    return rawSets.map((s, idx) => {
      const w = s.weight !== null && s.weight !== undefined ? Number(s.weight) : null;
      const rpe = s.rpe !== null && s.rpe !== undefined ? Number(s.rpe) : null;
      const isMarkedW = s.type === "warmup";
      let isHiddenW = false;

      if (idx <= maxIdx && eligible(s)) {
        const later = rawSets.slice(idx + 1).filter(eligible);
        const heavier = later.filter(n => w > 0 && w <= ratioCutoff * Number(n.weight));
        const harder = later.filter(n => Number(n.weight || 0) >= (w || 0) && Number(n.rpe) >= 6.5);
        isHiddenW = heavier.length >= minHeavier || (rpe > 0 && rpe < rpeCut && harder.length >= minHeavier);
      }
      return { raw: s, isMarkedW, isEffW: isMarkedW || isHiddenW, isHiddenW };
    });
  }

  function resolveCategoryId(exObj, name, bpTokens, pat, isUnilateral) {
    // 0. Non-strength / Cardio / Mobility / Rehab activities (must not pollute lifting sets or trigger bad-order)
    const isCoreIsometricName = /(plank|deska|hollow|dead bug|bird dog|\bl[\s-]*sit\b|stomach vacuum|side bend|suitcase|ab[\s-]*wheel|ab[\s-]*rollout)/i.test(name);
    const hasStrengthBackToken = bpTokens.some((t) => ["lats", "upperback", "back", "traps", "reardelts"].includes(t));
    if (
      exObj.category === "cardio" ||
      bpTokens.includes("cardio") ||
      bpTokens.includes("neck") ||
      (exObj.category === "duration" && !isCoreIsometricName) ||
      (!hasStrengthBackToken && /(wioślarz|ergometr|rowing machine|ski erg|treadmill|orbitrek|eliptical|elliptical|stair master|air bike|jump rope|skakank|double under|running|bieganie|cycling|swimming|pływanie|skating|pilates|yoga|joga|stretching|rozciąganie|mobility|foam roll|burpee|jumping jack|pajacyk|battle rope|ball slam|wallball|neck (flexion|extension)|wyprost szyi|zgięcie szyi)/i.test(name))
    ) {
      return { categoryId: "core_anti_rotation", profileSubtype: "non_strength", isNonStrength: true };
    }

    // 1. Unambiguous isolation / core / calf patterns by exercise NAME first (never raw multi-muscle bpTokens here,
    //    so compounds like "T-bar row" or "Bench Press" aren't hijacked by secondary/tag tokens like "biceps" or "triceps")
    if (/(crunch|leg raise|knee raise|unoszenie kolan|allah|modlitw|brzuch|brzuszk|plank|deska|ab[\s-]*wheel|ab[\s-]*rollout|rollout|kółko.*brzuch|pallof|woodchop|russian twist|spięcia brzucha|scyzoryk|hollow|toes to bar|v[\s-]*up|suitcase walk|suitcase carry|side bend|zgięcia do boku|dead bug|bird dog|windshield|dragon flag|\bsit[\s-]*ups?\b|ghd sit|\bl[\s-]*sit\b|stomach vacuum|landmine.*rotat|turkish get up)/i.test(name)) {
      const coreSubtype = /(pallof|woodchop|russian twist|suitcase|side bend|landmine.*rotat|windshield)/i.test(name)
        ? "core_anti_rotation_obliques"
        : /(plank|deska|hollow|ab[\s-]*wheel|ab[\s-]*rollout|dead bug|bird dog|\bl[\s-]*sit\b)/i.test(name)
          ? "core_anti_extension_plank"
          : /(leg raise|knee raise|toes to bar|unoszenie kolan|dragon flag|v[\s-]*up)/i.test(name)
            ? "core_pelvic_tilt_raise"
            : "core_spinal_flexion";
      return { categoryId: "core_anti_rotation", profileSubtype: coreSubtype };
    }
    if (/(calf|calves|łydk|wspięc|donkey calf|soleus|tibialis|piszczel)/i.test(name) || bpTokens.includes("calves")) {
      const calfSubtype = /(seated|siedząc)/i.test(name)
        ? "ankle_seated_soleus"
        : /(tibialis|piszczel)/i.test(name)
          ? "ankle_dorsiflexion_tibialis"
          : "ankle_standing_gastroc";
      return { categoryId: "calves_isolation", profileSubtype: calfSubtype };
    }
    if (/(leg extension|prostowanie nóg|prostowanie podudzi|reverse nordic|odwrócony nordic)/i.test(name)) {
      return { categoryId: "quad_isolation", profileSubtype: "knee_extension_iso" };
    }
    if (/(leg curl|hamstring[\s-]*curl|uginan.*(nóg|podudzi|kolan|dwugłow|jednej nogi)|nordic|żuraw|glute ham raise|\bghr\b)/i.test(name)) {
      const hamSubtype = /(seated|siedząc)/i.test(name)
        ? "knee_flexion_seated"
        : /(nordic|glute ham|\bghr\b|żuraw)/i.test(name)
          ? "knee_flexion_eccentric"
          : "knee_flexion_lying_standing";
      return { categoryId: "hamstring_isolation", profileSubtype: hamSubtype };
    }
    if (/(hip[\s-]*adduct|hip[\s-]*abduct|adduct|abduct|przywodz|odwodz|glute[\s-]*kickback|glute[\s-]*side[\s-]*kick|side[\s-]*kick.*glute|glute[\s-]*pushdown|wypychanie nogi w dół|kickback.*pośl)/i.test(name)) {
      const accSubtype = /(adduct|przywodz)/i.test(name)
        ? "hip_adduction"
        : /(abduct|odwodz|side[\s-]*kick)/i.test(name)
          ? "hip_abduction"
          : "hip_kickback_iso";
      return { categoryId: "glute_leg_accessory_isolation", profileSubtype: accSubtype };
    }
    if (/(rear delt|face[\s-]*pull|reverse fly|reverse pec|odwrotne rozpi|tył bark|rotator|external rotation|cuban|powell raise|\b[ytw][\s-]*raise|incline [ytw] raise|wznosy ramion [ytw]|reverse raise|wznosy.*do tyłu|pull[\s-]*apart|rozciąganie gumy)/i.test(name)) {
      return { categoryId: "rear_delt_rotator_isolation", profileSubtype: "rear_delt_external_rotation" };
    }
    if (/(lateral raise|lu raise|wznosy.*bok|wznos.*bok|upright row|podciąganie sztangi (wzdłuż|pod brod))/i.test(name)) {
      return { categoryId: "side_delt_isolation", profileSubtype: /(upright row|podciąganie sztangi)/i.test(name) ? "upright_row_abduction" : "side_delt_abduction" };
    }
    if (/(front raise|wznosy.*prz[oó]d|wznos.*prz[oó]d)/i.test(name)) {
      return { categoryId: "front_delt_isolation", profileSubtype: "front_delt_raise" };
    }
    if (/(chest fly|pec[\s-]*deck|crossover|butterfly|rozpięt|krzyżowan.*lin|cable fly|svend press|plate press)/i.test(name) || (bpTokens.includes("chest") && /\bfly\b/i.test(name))) {
      return { categoryId: "chest_isolation_fly", profileSubtype: "chest_fly" };
    }
    if (
      /(bench dip|tricep[\s-]*dip|podporze tyłem|francusk|french press|skull[\s-]*crusher|tate press|jm press|diamond push[\s-]*up|pompki diament|tricep|prostowan.*ram|prostowan.*wyciąg|lin.*tricep|kickback.*tricep)/i.test(name) ||
      (/(push[\s-]*down)/i.test(name) && !/(straight.?arm|lat|glute|leg|hip)/i.test(name)) ||
      (/\bkickback\b/i.test(name) && !/(glute|pośl|leg|hip|nog)/i.test(name))
    ) {
      const triSubtype = /(overhead|zza głowy|french|francusk|katana)/i.test(name)
        ? "elbow_extension_overhead"
        : "elbow_extension_neutral";
      return { categoryId: "triceps_isolation", profileSubtype: triSubtype };
    }
    if (/(shrug|szrugs|wzruszanie ramion|kaptur|farmer|spacer farmer|wrist curl|wrist extension|nadgarst|przedram|dead hang|zwis na drążku|plate pinch|grip trainer)/i.test(name)) {
      const trapSubtype = /(wrist|nadgarst|przedram|farmer|dead hang|zwis|pinch|grip trainer)/i.test(name)
        ? "forearm_grip"
        : "scapular_elevation";
      return { categoryId: "traps_forearm_isolation", profileSubtype: trapSubtype };
    }
    if (/(bicep|curl|uginan.*(ram|sztang|hant|modlit|wyc|oparc|link)|modlitewnik|młotk|hammer[\s-]*curl|preacher|bayesian|spider|zottman|archer curl|concentration|drag curl|waiter curl|reverse curl)/i.test(name) && !/(jefferson|hamstring|leg curl|dwugłow)/i.test(name)) {
      const biSubtype = /(hammer|młotk|zottman|reverse curl)/i.test(name)
        ? "elbow_flexion_hammer"
        : /(bayesian|incline|skos)/i.test(name)
          ? "elbow_flexion_lengthened"
          : "elbow_flexion_midrange";
      return { categoryId: "biceps_isolation", profileSubtype: biSubtype };
    }

    // 2. Primary compound movement patterns (movement_pattern + exercise name + primary muscle tokens)
    if (/(inverted row|australian pull|wiosłowanie australijskie|renegade row)/i.test(name)) {
      return { categoryId: "horizontal_row_supported", profileSubtype: "horizontal_pull_supported" };
    }
    if (pat === "verticalPull" || /(pull[\s-]*ups?|chin[\s-]*ups?|pulldown|podciągan|ściąganie\s*(drążk|wyciągu górn|z góry|pionow|szerok|wąsk)|pull[\s-]*over|przenoszenie hantla|narciarz|lat[\s-]*prayer|straight.?arm.*(pulldown|push[\s-]*down)|muscle[\s-]*up)/i.test(name)) {
      return { categoryId: "vertical_pull_compound", profileSubtype: /(pull[\s-]*over|przenoszenie|narciarz|lat[\s-]*prayer|straight.?arm)/i.test(name) ? "vertical_pull_straight_arm" : "vertical_pull" };
    }
    if (pat === "horizontalPull" || /(\brow\b|\brows\b|wiosł|t[\s-]*bar|pendlay|yates|meadows|seal row|sled pull|ciągnięcie sanek)/i.test(name) || ((bpTokens.includes("lats") || bpTokens.includes("upperback")) && pat !== "verticalPull")) {
      if (/(chest supported|podparciem|cable|wyciąg|seated|siedząc|maszyn|machine|lever|hammer|smith|one[\s-]*arm|single[\s-]*arm|jednorącz|pojedyncz|meadows|inverted|seal row|low row|sled pull|ciągnięcie sanek)/i.test(name) || exObj.category === "machine" || exObj.category === "cable" || exObj.category === "smith") {
        return { categoryId: "horizontal_row_supported", profileSubtype: "horizontal_pull_supported" };
      }
      if (/(bent over|pendlay|barbell|sztang|t[\s-]*bar|yates|gorilla)/i.test(name)) {
        return { categoryId: "horizontal_row_axial", profileSubtype: "horizontal_pull_axial" };
      }
      return { categoryId: "horizontal_row_supported", profileSubtype: "horizontal_pull_supported" };
    }
    if (pat === "squat" || pat === "lungeSingleLeg" || /(squat|przysiad|leg press|suwnic|wypychanie.*nóg|wycisk.*nóg|wycisk.*suwn|lunge|wykrok|zakrok|step[\s-]*up|wchodzenie na podwyższenie|hack squat|pendulum|split squat|bułgar|pistol|v[\s-]*squat|sissy|thruster|box jump|wskakiwanie|sled push|pchanie sanek)/i.test(name) || bpTokens.includes("quads")) {
      if (pat === "lungeSingleLeg" || isUnilateral) {
        return { categoryId: "knee_dominant_unilateral", profileSubtype: "single_leg_squat" };
      }
      if (/(hack squat|pendulum|leg press|suwnic|smith|belt squat|goblet|sissy|syzyf|v[\s-]*squat|wypychanie|squat.*(maszyn|machine)|maszyn.*przysiad|roman chair squat|krześle rzymskim|box jump|wskakiwanie|sled push|pchanie sanek|chair squat)/i.test(name) || exObj.category === "machine" || exObj.category === "smith") {
        return { categoryId: "knee_dominant_supported", profileSubtype: /(press|suwnic|wypychan)/i.test(name) ? "leg_press" : "hack_squat" };
      }
      return { categoryId: "knee_dominant_axial", profileSubtype: /(front squat|przedni|overhead squat)/i.test(name) ? "squat_front" : "squat_back" };
    }
    if (/(hip thrust|glute bridge|kas glute|booty builder|glute drive|glute builder|unoszenie bioder|mostek.*biodr|back extension|unoszenie tułowia|wyprosty tułowia|hyperextension|ławka rzymska|ławeczk.*śmierci|45.?deg|reverse[\s-]*hyper|superman)/i.test(name)) {
      return { categoryId: "glute_dominant_hip_extension", profileSubtype: "hip_extension_supported" };
    }
    if (pat === "hinge" || /(deadlift|romanian|\brdl\b|martwy|rumuńsk|good morning|dzień dobry|stiff leg|\bsldl\b|pull[\s-]*through|rack pull|kettlebell swing|jefferson|\bclean\b|power clean|hang clean|\bsnatch\b|high pull)/i.test(name) || bpTokens.includes("hamstrings")) {
      return { categoryId: "hip_hinge_axial", profileSubtype: /(romanian|\brdl\b|rumuńsk|stiff|\bsldl\b)/i.test(name) ? "hinge_rdl" : "hinge_deadlift" };
    }
    // Note: in Strive, chest Dips have movement_pattern === "verticalPush" & body_parts === "chest,triceps" — keep Dip in horizontalPush and Handstand/Pike in verticalPush
    if (
      (pat === "horizontalPush" || /\b(dip|dips)\b|poręcz|bench press|chest press|floor press|svend press|wycisk.*(ławk|klat|sztang.*leż|hantl.*leż|skos)|push[\s-]*ups?|pompki/i.test(name) || bpTokens.includes("chest")) &&
      !/(handstand|stojąc na rękach|pike[\s-]*(press|push))/i.test(name)
    ) {
      const profileSubtype = /(incline|skos dodatni|skośn)/i.test(name)
        ? "horizontal_press_incline"
        : /(decline|\bdip|\bdips\b|poręcz)/i.test(name)
          ? "horizontal_press_decline_dip"
          : "horizontal_press_flat";
      return { categoryId: "horizontal_press_compound", profileSubtype };
    }
    if (pat === "verticalPush" || /(overhead press|\bohp\b|military|żołniers|shoulder press|wycisk.*nad głow|wycisk.*bark|arnold press|pike[\s-]*(press|push)|handstand[\s-]*push|pompki stojąc na rękach|landmine.*press|push press|\bz[\s-]*press\b|viking press|split jerk|\bjerk\b)/i.test(name)) {
      return { categoryId: "vertical_press_compound", profileSubtype: "vertical_press" };
    }

    // 3. Body-part token fallbacks for custom/unusual exercise names that had no clear name or movement_pattern match
    if (bpTokens.includes("adductors")) {
      return { categoryId: "glute_leg_accessory_isolation", profileSubtype: "hip_adduction" };
    }
    if (bpTokens.includes("sidedelts")) {
      return { categoryId: "side_delt_isolation", profileSubtype: "side_delt_abduction" };
    }
    if (bpTokens.includes("reardelts")) {
      return { categoryId: "rear_delt_rotator_isolation", profileSubtype: "rear_delt_external_rotation" };
    }
    if (bpTokens.includes("glutes") || bpTokens.includes("erectors") || bpTokens.includes("lowerback")) {
      return { categoryId: "glute_dominant_hip_extension", profileSubtype: "hip_extension_supported" };
    }
    if (bpTokens.includes("back")) {
      return { categoryId: "horizontal_row_supported", profileSubtype: "horizontal_pull_supported" };
    }
    if (bpTokens.includes("legs")) {
      return { categoryId: "knee_dominant_supported", profileSubtype: "leg_press" };
    }
    if (bpTokens.some((b) => ["abs", "core", "obliques"].includes(b))) {
      return { categoryId: "core_anti_rotation", profileSubtype: "core_spinal_flexion" };
    }
    if (bpTokens.includes("traps") || bpTokens.includes("forearms")) {
      return { categoryId: "traps_forearm_isolation", profileSubtype: "scapular_elevation" };
    }
    if (bpTokens.includes("biceps") || bpTokens.includes("arms")) {
      return { categoryId: "biceps_isolation", profileSubtype: "elbow_flexion_midrange" };
    }
    if (bpTokens.includes("triceps")) {
      return { categoryId: "triceps_isolation", profileSubtype: "elbow_extension_neutral" };
    }
    if (bpTokens.includes("frontdelts")) {
      if (/(press|wycisk)/i.test(name)) {
        return { categoryId: "vertical_press_compound", profileSubtype: "vertical_press" };
      }
      return { categoryId: "front_delt_isolation", profileSubtype: "front_delt_raise" };
    }
    if (bpTokens.includes("shoulders")) {
      return { categoryId: "side_delt_isolation", profileSubtype: "side_delt_abduction" };
    }
    return { categoryId: "unmapped", profileSubtype: "other", isUnclassifiedFallback: true };
  }

  function classifyExercise(exObj, catMap) {
    const name = `${exObj.name_en || ""} ${exObj.name_pl || ""}`.toLowerCase();
    const bpRaw = (exObj.body_parts || exObj.secondary_body_parts || "").toLowerCase();
    const bpTokens = bpRaw.split(",").map((t) => t.trim()).filter(Boolean);
    const pat = (exObj.movement_pattern || "").trim();

    const isUnilateral = Boolean(pat === "lungeSingleLeg" || UNILATERAL_NAME_RE.test(name));
    const countDoubleVolume = Boolean(Number(exObj.count_double_volume || 0) === 1);
    const resolved = resolveCategoryId(exObj, name, bpTokens, pat, isUnilateral);
    const { categoryId, profileSubtype, isUnclassifiedFallback, isNonStrength } = resolved;
    const cat = catMap.get(categoryId) || {};

    const isBodyweightDom = Boolean(
      exObj.category === "bodyweight" ||
      exObj.category === "assistedBodyweight" ||
      exObj.category === "weigtedBodyweight" ||
      exObj.category === "weightedBodyweight" ||
      exObj.category === "reps" ||
      /(pull[\s-]*ups?|chin[\s-]*ups?|dips?|push[\s-]*ups?|podciągan|leg raise|crunch|plank|ab[\s-]*wheel|inverted row|pompki|wznosy nóg|brzuszki|back extension|handstand|pike[\s-]*(press|push)|muscle[\s-]*up|sissy)/i.test(name)
    );

    const directMuscles = cat.direct_muscles_1_0 || [];
    const synergistMuscles = cat.synergist_muscles_0_5 || [];
    const primaryMuscle = directMuscles[0] || "unmapped";
    const isLowerRegion = directMuscles.some((m) => ["quads", "hamstrings", "glutes", "calves", "erector_spinae"].includes(m));
    const isCoreRegion = cat.primary_pattern_id === "core_anti_rotation";
    const region = isCoreRegion ? "core" : (isLowerRegion ? "lower" : "upper");

    const patternIds = cat.primary_pattern_id ? [cat.primary_pattern_id] : [];
    for (const ap of cat.auxiliary_pattern_ids || []) {
      if (!patternIds.includes(ap)) patternIds.push(ap);
    }
    if (!isUnclassifiedFallback && isUnilateral && !patternIds.includes("unilateral")) patternIds.push("unilateral");

    return {
      categoryId,
      catNamePl: cat.name_pl || categoryId,
      primaryPatternId: cat.primary_pattern_id,
      patternIds,
      primaryBp: primaryMuscle,
      directMuscles,
      synergistMuscles,
      isCompound: Boolean(cat.is_compound),
      axialScore: isUnclassifiedFallback ? 0 : Number(cat.axial_fatigue_1_to_5 || 1),
      sfrScore: isUnclassifiedFallback ? 0 : Number(cat.sfr_1_to_5 || 4),
      isAxialHeavy: Number(cat.axial_fatigue_1_to_5 || 1) >= 4,
      isUnilateral,
      countDoubleVolume,
      isBodyweightDom,
      isNonStrength: Boolean(isNonStrength),
      pushOrPull: cat.push_pull_direction === "neutral" ? null : cat.push_pull_direction,
      region,
      resistanceProfile: isUnclassifiedFallback ? "unmapped:" + exObj.id : profileSubtype,
      isUnclassifiedFallback: Boolean(isUnclassifiedFallback),
      buckets: directMuscles,
    };
  }

  function prepareIndex(raw) {
    const tax = getTaxonomy();
    const catMap = new Map(tax.categories.map((c) => [c.category_id, c]));
    const warmupCfg = tax.constants.hidden_warmup_detection;
    const outlierCfg = tax.constants.outlier_detection || {};
    const hardMaxW = outlierCfg.hard_max_weight_kg || 450.0;

    const exMap = new Map((raw.exercises || []).map((e) => [String(e.id), e]));
    const routinesMap = new Map((raw.routines || []).map((r) => [String(r.id), r]));
    const routineLogs = [...(raw.routine_logs || [])].sort(
      (a, b) => (toSec(a.started_at || a.created_at) || 0) - (toSec(b.started_at || b.created_at) || 0)
    );

    const notesByLogEx = new Map();
    const notesByTplEx = new Map();
    for (const n of raw.routine_exercise_notes || []) {
      const txt = String(n.note || "").trim();
      if (!txt) continue;
      const targetMap = n.type === "routineExercise" ? notesByTplEx : notesByLogEx;
      const k = String(n.owner_id);
      if (!targetMap.has(k)) targetMap.set(k, []);
      targetMap.get(k).push(txt);
    }

    const routineNotes = new Map();
    for (const n of raw.routine_notes || []) {
      const txt = String(n.note || "").trim();
      if (txt) routineNotes.set(String(n.owner_id), txt);
    }

    const setsByRel = new Map();
    for (const s of raw.routine_exercise_set_logs || []) {
      const k = String(s.routine_exercise_log_id);
      if (!setsByRel.has(k)) setsByRel.set(k, []);
      setsByRel.get(k).push(s);
    }
    for (const arr of setsByRel.values()) {
      arr.sort((a, b) => (a.order || 0) - (b.order || 0));
    }

    const relById = new Map((raw.routine_exercise_logs || []).map((rel) => [String(rel.id), rel]));
    const relByRl = new Map();
    for (const rel of raw.routine_exercise_logs || []) {
      const k = String(rel.routine_log_id);
      if (!relByRl.has(k)) relByRl.set(k, []);
      relByRl.get(k).push(rel);
    }
    for (const arr of relByRl.values()) {
      arr.sort((a, b) => (a.order || 0) - (b.order || 0));
    }

    const tplSetsByRe = new Map();
    for (const s of raw.routine_exercise_sets || []) {
      const k = String(s.routine_exercise_id);
      if (!tplSetsByRe.has(k)) tplSetsByRe.set(k, []);
      tplSetsByRe.get(k).push(s);
    }
    for (const arr of tplSetsByRe.values()) {
      arr.sort((a, b) => (a.order || 0) - (b.order || 0));
    }

    const reById = new Map((raw.routine_exercises || []).map((re) => [String(re.id), re]));
    const reByRoutine = new Map();
    for (const re of raw.routine_exercises || []) {
      const k = String(re.routine_id);
      if (!reByRoutine.has(k)) reByRoutine.set(k, []);
      reByRoutine.get(k).push(re);
    }
    for (const arr of reByRoutine.values()) {
      arr.sort((a, b) => (a.order || 0) - (b.order || 0));
    }

    const rulesByRoutine = new Map();
    for (const pr of raw.routine_progression_rules || []) {
      const k = String(pr.routine_id);
      if (!rulesByRoutine.has(k)) rulesByRoutine.set(k, []);
      rulesByRoutine.get(k).push(pr);
    }

    const timerByOwner = new Map((raw.timers || []).map((t) => [String(t.owner_id), t]));
    const defaultTimerSec = Number((timerByOwner.get("defaultTimer") || {}).seconds || 120);

    // Pre-pass: gather per-exercise medians for OUTLIER detection
    const rawWeightsByEx = new Map();
    const rawRepsByEx = new Map();
    const rawE1rmByEx = new Map();
    for (const rel of raw.routine_exercise_logs || []) {
      const eid = String(rel.exercise_id);
      const tagged = splitSets(setsByRel.get(String(rel.id)) || [], warmupCfg, hardMaxW);
      for (const item of tagged) {
        if (item.isEffW) continue;
        const w = item.raw.weight;
        const r = item.raw.reps;
        const wNum = w !== null && w !== undefined ? Number(w) : 0;
        const rNum = r !== null && r !== undefined ? Number(r) : 0;
        if (wNum > hardMaxW) continue;
        if (wNum > 0) {
          if (!rawWeightsByEx.has(eid)) rawWeightsByEx.set(eid, []);
          rawWeightsByEx.get(eid).push(wNum);
        }
        if (rNum > 0) {
          if (!rawRepsByEx.has(eid)) rawRepsByEx.set(eid, []);
          rawRepsByEx.get(eid).push(rNum);
        }
        if (wNum > 0 && rNum > 0) {
          if (!rawE1rmByEx.has(eid)) rawE1rmByEx.set(eid, []);
          rawE1rmByEx.get(eid).push(calcE1rm(wNum, rNum));
        }
      }
    }

    const minMedianSets = outlierCfg.min_sets_required_for_median_baseline || 4;
    const wMult = outlierCfg.weight_multiplier_vs_exercise_median || 2.3;
    const minAbsW = outlierCfg.min_absolute_weight_for_multiplier_check_kg || 15.0;
    const rMult = outlierCfg.reps_multiplier_vs_exercise_median || 3.0;
    const minAbsR = outlierCfg.min_absolute_reps_for_outlier_check || 35;
    const typoMaxMedR = outlierCfg.weighted_rep_typo_max_median_reps || 12;
    const typoMinReps = outlierCfg.weighted_rep_typo_min_reps || 20;
    const typoRMult = outlierCfg.weighted_rep_typo_multiplier || 2.4;
    const e1Mult = outlierCfg.e1rm_multiplier_vs_exercise_median || 1.9;

    const medWeightByEx = new Map();
    const medRepsByEx = new Map();
    const medE1rmByEx = new Map();
    for (const [eid, arr] of rawWeightsByEx.entries()) {
      if (arr.length >= minMedianSets) medWeightByEx.set(eid, median(arr));
    }
    for (const [eid, arr] of rawRepsByEx.entries()) {
      if (arr.length >= minMedianSets) medRepsByEx.set(eid, median(arr));
    }
    for (const [eid, arr] of rawE1rmByEx.entries()) {
      if (arr.length >= minMedianSets) medE1rmByEx.set(eid, median(arr));
    }

    const measurements = [...(raw.measurements || [])]
      .sort((a, b) => (toSec(a.created_at) || 0) - (toSec(b.created_at) || 0))
      .map((m) => ({
        atSec: toSec(m.created_at) || 0,
        date: fmtDate(toSec(m.created_at)),
        weight: m.weight,
        bf: m.bf,
        note: m.note,
      }));

    const bwPoints = measurements.filter((m) => Number(m.weight || 0) > 0);
    const defaultBwKg = bwPoints.length ? Number(bwPoints.at(-1).weight) : null;

    const routineMetaMap = new Map();
    const sessions = [];
    let latestGlobalTs = 0;

    for (const rl of routineLogs) {
      const startSec = toSec(rl.started_at || rl.created_at);
      if (startSec && startSec > latestGlobalTs) latestGlobalTs = startSec;
      const endSec = toSec(rl.ended_at);
      const rawDur = startSec && endSec && endSec > startSec ? (endSec - startSec) / 60 : null;
      const durMin = rawDur !== null && rawDur >= 5 && rawDur <= 260 ? roundTo(rawDur, 1) : null;
      const dateStr = fmtDate(startSec, false);
      const datetimeStr = fmtDate(startSec, true);
      const monthStr = startSec ? dateStr.slice(0, 7) : "?";

      const rid = String(rl.routine_id || "");
      const rObj = routinesMap.get(rid);
      const rname = String(rl.name || "").trim() || (rObj && rObj.name) || "Bez nazwy";

      if (!routineMetaMap.has(rname)) {
        routineMetaMap.set(rname, { name: rname, sessions: 0, firstSec: startSec || Infinity, lastSec: startSec || 0 });
      }
      const rm = routineMetaMap.get(rname);
      rm.sessions += 1;
      if (startSec) {
        rm.firstSec = Math.min(rm.firstSec, startSec);
        rm.lastSec = Math.max(rm.lastSec, startSec);
      }

      const rels = relByRl.get(String(rl.id)) || [];
      let sessWorkSets = 0;
      let sessWarmSets = 0;
      let sessHiddenWarmups = 0;
      let hasDeloadExercise = false;
      const sessExercises = [];

      for (const rel of rels) {
        const eid = String(rel.exercise_id);
        const exObj = exMap.get(eid) || {};
        const ename = exLabel(exMap, eid);
        const cls = classifyExercise(exObj, catMap);
        const tagged = splitSets(setsByRel.get(String(rel.id)) || [], warmupCfg, hardMaxW);
        const medW = medWeightByEx.get(eid) || null;
        const medR = medRepsByEx.get(eid) || null;
        const medE1 = medE1rmByEx.get(eid) || null;

        const workSets = [];
        const setsRaw = [];

        for (const item of tagged) {
          const s = item.raw;
          const weight = s.weight !== null && s.weight !== undefined ? Number(s.weight) : null;
          const reps = s.reps !== null && s.reps !== undefined ? Number(s.reps) : null;
          const rpe = s.rpe !== null && s.rpe !== undefined && Number(s.rpe) > 0 ? Number(s.rpe) : null;

          let isOutlier = false;
          let outlierReason = null;
          if (!item.isEffW && !cls.isNonStrength && reps !== null && reps > 0) {
            const e1 = weight !== null && weight > 0 ? calcE1rm(weight, reps) : null;
            if (medW && medW >= 4 && weight !== null && weight > minAbsW && weight > medW * wMult) {
              isOutlier = true;
              outlierReason = `ciężar ${fmtNum(weight)} kg vs mediana ${fmtNum(medW)} kg`;
            } else if (weight !== null && weight > hardMaxW) {
              isOutlier = true;
              outlierReason = `nierealny ciężar ${fmtNum(weight)} kg`;
            } else if (medR && reps > Math.max(minAbsR, medR * rMult)) {
              isOutlier = true;
              outlierReason = `${reps} powt. vs mediana ${fmtNum(medR)}`;
            } else if (!cls.isBodyweightDom && weight !== null && weight > 0 && medR && medR <= typoMaxMedR && reps >= typoMinReps && reps > medR * typoRMult) {
              isOutlier = true;
              outlierReason = `literówka powt. (${reps} vs mediana ${fmtNum(medR)})`;
            } else if (!cls.isBodyweightDom && e1 !== null && medE1 && medE1 >= 10 && e1 > medE1 * e1Mult) {
              isOutlier = true;
              outlierReason = `skok e1RM (${fmtNum(e1)} kg vs mediana ${fmtNum(medE1)} kg)`;
            }
          }

          setsRaw.push({
            weight,
            reps,
            rpe,
            isWarmup: item.isMarkedW,
            isHiddenWarmup: item.isHiddenW,
            isOutlier,
            outlierReason,
          });

          if (item.isEffW) {
            sessWarmSets += 1;
            if (item.isHiddenW) sessHiddenWarmups += 1;
          } else if (!cls.isNonStrength && (reps || 0) > 0 && !isOutlier) {
            sessWorkSets += 1;
            workSets.push({ weight, reps, rpe });
          }
        }

        const isDeload = Boolean(rel.is_deload);
        if (isDeload) hasDeloadExercise = true;

        const ssId = rel.superset_with;
        const ssName = ssId && relById.has(String(ssId))
          ? exLabel(exMap, relById.get(String(ssId)).exercise_id)
          : null;
        const exNotesList = notesByLogEx.get(String(rel.id)) || [];

        sessExercises.push({
          logId: String(rel.id),
          eid,
          name: ename,
          cls,
          primaryBp: cls.primaryBp,
          buckets: cls.buckets,
          supersetWith: ssName,
          isDeload,
          notes: exNotesList,
          workSets,
          setsRaw,
        });
      }

      // Strive provides the current editable template, not the prescription
      // in force on this date. Preserve the journal without inferring adherence.
      const plannedSetsTotal = null;
      const truncatedLastStation = null;

      sessions.push({
        id: String(rl.id),
        routineId: rid,
        name: rname,
        startSec: startSec || 0,
        date: dateStr,
        datetime: datetimeStr,
        month: monthStr,
        durMin,
        exerciseCount: rels.length,
        workingSets: sessWorkSets,
        warmupSets: sessWarmSets,
        hiddenWarmups: sessHiddenWarmups,
        has_deload_flagged_exercise: hasDeloadExercise,
        plannedSetsTotal,
        truncatedLastStation,
        note: routineNotes.get(String(rl.id)) || null,
        exercises: sessExercises,
      });
    }

    const routineList = Array.from(routineMetaMap.values())
      .map((r) => ({
        ...r,
        firstDate: fmtDate(Number.isFinite(r.firstSec) ? r.firstSec : null),
        lastDate: fmtDate(r.lastSec || null),
      }))
      .sort((a, b) => (b.lastSec || 0) - (a.lastSec || 0));

    const allNames = routineList.map((r) => r.name);
    const presets = [{ id: "ALL", label: "Wszystko", names: null }];
    const presetSigSet = new Set(["*ALL*"]);
    const addPreset = (id, label, names) => {
      if (!names || !names.length) return;
      const sig = [...names].sort().join("||");
      if (presetSigSet.has(sig) || names.length === allNames.length) return;
      presetSigSet.add(sig);
      presets.push({ id, label, names });
    };

    const fbwExactAB = allNames.filter((n) => /^fbw\s*[ab]$/i.test(n.trim()));
    if (fbwExactAB.length >= 2) addPreset("FBW_AB", "FBW A + B", fbwExactAB);
    const fbwAll = allNames.filter((n) => /\bfbw\b|full\s*body/i.test(n));
    if (fbwAll.length >= 1) addPreset("FBW_ALL", fbwAll.length > fbwExactAB.length ? "Wszystkie FBW (z Redu)" : "FBW", fbwAll);
    const fbwRedu = allNames.filter((n) => /\bfbw\b|full\s*body/i.test(n) && /redu/i.test(n));
    if (fbwRedu.length >= 1) addPreset("FBW_REDU", "FBW (Redu)", fbwRedu);
    const dSplit = allNames.filter((n) => /^d[123]\b/i.test(n.trim()));
    if (dSplit.length >= 1) addPreset("D1_D3", "D1–D3", dSplit);
    const ulSplit = allNames.filter((n) => /\b(upper|lower|góra|dół|gora|dol)\b/i.test(n) && !/\bfbw\b/i.test(n));
    if (ulSplit.length >= 2) addPreset("UPPER_LOWER", "Upper / Lower", ulSplit);
    const ppl = allNames.filter((n) => /(push|pull|legs|tułów|tulow)/i.test(n) && !/^d[123]\b/i.test(n.trim()) && !/\bfbw\b/i.test(n));
    if (ppl.length >= 1) addPreset("PPL", ppl.some((n) => /leg/i.test(n)) ? "Push / Pull / Legs" : "Push / Pull", ppl);
    const broSplit = allNames.filter((n) => /\b(klatka|chest|plecy|back|nogi|legs|barki|shoulders|ramiona|arms|biceps|triceps)\b/i.test(n) && !/\bfbw\b|push|pull|upper|lower/i.test(n));
    if (broSplit.length >= 3) addPreset("PARTIE", "Wg partii (Split)", broSplit);

    // Generic recent active routines preset (last 60 days from latest session) for any arbitrary DB
    if (latestGlobalTs > 0) {
      const recentCutoff = latestGlobalTs - 60 * 86400;
      const recentRoutines = routineList.filter((r) => r.lastSec >= recentCutoff).map((r) => r.name);
      if (recentRoutines.length >= 1 && recentRoutines.length < allNames.length) {
        addPreset("RECENT_ACTIVE", "Aktualne rutyny (60 dni)", recentRoutines);
      }
    }
    const coreRoutines = routineList.filter((r) => r.sessions >= 3).map((r) => r.name);
    if (coreRoutines.length >= 1 && coreRoutines.length < allNames.length) {
      addPreset("CORE_ROUTINES", "Stałe rutyny (≥3 sesje)", coreRoutines);
    }

    // Build audit-ready routine templates (from Strive `routines` + `routine_exercises` + `routine_exercise_sets`)
    const templateRoutines = [];
    for (const [rid, r] of routinesMap.entries()) {
      const rexList = reByRoutine.get(rid) || [];
      if (!rexList.length) continue;

      const tplExercises = [];
      let tplWorkSets = 0;
      let tplWarmSets = 0;
      let estTotalSec = 0;

      for (const rex of rexList) {
        const eid = String(rex.exercise_id);
        const exObj = exMap.get(eid) || {};
        const ename = exLabel(exMap, eid);
        const cls = classifyExercise(exObj, catMap);
        const rawTplSets = tplSetsByRe.get(String(rex.id)) || [];

        const timerObj = timerByOwner.get(eid);
        const exTimerSec = rex.timer && Number(rex.timer) > 0
          ? Number(rex.timer)
          : (timerObj && timerObj.seconds !== null ? Number(timerObj.seconds) : defaultTimerSec);

        const workSets = [];
        const setsRaw = [];

        for (const ts of rawTplSets) {
          const isWarm = ts.type === "warmup";
          const w = ts.weight !== null && ts.weight !== undefined ? Number(ts.weight) : null;
          const rExact = ts.reps !== null && ts.reps !== undefined ? Number(ts.reps) : null;
          const rMin = ts.reps_min !== null && ts.reps_min !== undefined ? Number(ts.reps_min) : null;
          const rMax = ts.reps_max !== null && ts.reps_max !== undefined ? Number(ts.reps_max) : null;
          const rMid = rExact && rExact > 0
            ? rExact
            : (rMin && rMax ? Math.round((rMin + rMax) / 2) : (rMin || rMax || 8));
          const rpe = ts.rpe !== null && ts.rpe !== undefined && Number(ts.rpe) > 0 ? Number(ts.rpe) : null;

          setsRaw.push({
            weight: w,
            reps: rMid,
            rpe,
            repsMin: rMin,
            repsMax: rMax,
            isWarmup: isWarm,
            isHiddenWarmup: false,
            isOutlier: false,
            outlierReason: null,
          });

          if (isWarm) {
            tplWarmSets += 1;
            estTotalSec += 60;
          } else if (!cls.isNonStrength) {
            tplWorkSets += 1;
            workSets.push({ weight: w, reps: rMid, rpe });
            estTotalSec += 45 + exTimerSec;
          }
        }

        if (!rawTplSets.length) continue;
        estTotalSec += 90;

        const ssId = rex.superset_with;
        const ssName = ssId && reById.has(String(ssId))
          ? exLabel(exMap, reById.get(String(ssId)).exercise_id)
          : null;
        const tplNotes = notesByTplEx.get(String(rex.id)) || [];

        tplExercises.push({
          eid,
          name: ename,
          cls,
          primaryBp: cls.primaryBp,
          buckets: cls.buckets,
          supersetWith: ssName,
          isDeload: Boolean(rex.is_next_deload),
          notes: tplNotes,
          workSets,
          setsRaw,
        });
      }

      if (!tplExercises.length || tplWorkSets === 0) continue;

      templateRoutines.push({
        id: rid,
        name: String(r.name || "Bez nazwy").trim(),
        isDeleted: Boolean(r.deleted_at),
        createdAt: toSec(r.created_at) || 0,
        exerciseCount: tplExercises.length,
        workingSets: tplWorkSets,
        warmupSets: tplWarmSets,
        estDurMin: Math.max(20, Math.round(estTotalSec / 60)),
        exercises: tplExercises,
      });
    }

    templateRoutines.sort((a, b) => {
      if (a.isDeleted !== b.isDeleted) return a.isDeleted ? 1 : -1;
      return a.name.localeCompare(b.name, "pl", { numeric: true });
    });

    const activeTpls = templateRoutines.filter((t) => !t.isDeleted);
    const poolTpls = activeTpls.length ? activeTpls : templateRoutines;
    const templatePresets = [];
    const tplFbwAB = poolTpls.filter((t) => /^fbw\s*[ab]$/i.test(t.name));
    if (tplFbwAB.length >= 2) templatePresets.push({ id: "TPL_FBW_AB", label: "FBW A + B (2×/tydz.)", ids: tplFbwAB.map((t) => t.id), defaultDays: 2 });
    const tplFbwRedu = poolTpls.filter((t) => /\bfbw\b|full\s*body/i.test(t.name) && /redu/i.test(t.name));
    if (tplFbwRedu.length >= 2) templatePresets.push({ id: "TPL_FBW_REDU", label: "FBW Redu (2×/tydz.)", ids: tplFbwRedu.map((t) => t.id), defaultDays: 2 });
    const tplFbwAll = poolTpls.filter((t) => /\bfbw\b|full\s*body/i.test(t.name));
    if (tplFbwAll.length > Math.max(tplFbwAB.length, tplFbwRedu.length) && tplFbwAB.length >= 2) {
      templatePresets.push({ id: "TPL_FBW_ALL", label: "FBW + Redu (2×/tydz.)", ids: tplFbwAll.map((t) => t.id), defaultDays: 2 });
    }
    const tplD13 = poolTpls.filter((t) => /^d[123]\b/i.test(t.name) && !/redu/i.test(t.name));
    if (tplD13.length >= 2) templatePresets.push({ id: "TPL_D1_D3", label: "D1 + D2 + D3 (3×/tydz.)", ids: tplD13.map((t) => t.id), defaultDays: 3 });
    const tplUL = poolTpls.filter((t) => /\b(upper|lower|góra|dół|gora|dol)\b/i.test(t.name) && !/\bfbw\b/i.test(t.name));
    if (tplUL.length >= 2) {
      const defD = Math.min(4, Math.max(2, tplUL.length === 2 ? 4 : tplUL.length));
      templatePresets.push({ id: "TPL_UL", label: `Upper / Lower (${defD}×/tydz.)`, ids: tplUL.map((t) => t.id), defaultDays: defD });
    }
    const tplPpl = poolTpls.filter((t) => /(push|pull|legs|tułów|tulow)/i.test(t.name) && !/^d[123]\b/i.test(t.name) && !/\bfbw\b/i.test(t.name));
    if (tplPpl.length >= 2) {
      const defD = tplPpl.length === 2 ? 4 : Math.min(6, tplPpl.length * 2);
      templatePresets.push({ id: "TPL_PPL", label: `Push/Pull/Legs (${defD}×/tydz.)`, ids: tplPpl.map((t) => t.id), defaultDays: defD });
    }
    if (!templatePresets.length && poolTpls.length) {
      const defIds = poolTpls.slice(0, Math.min(6, poolTpls.length)).map((t) => t.id);
      const defDays = Math.max(2, Math.min(5, defIds.length));
      templatePresets.push({ id: "TPL_DEFAULT", label: `Aktywne (${defIds.length} szablon${defIds.length === 1 ? "" : "y"})`, ids: defIds, defaultDays: defDays });
    }

    const prs = (raw.personal_records || []).map((pr) => ({
      ...pr,
      name: exLabel(exMap, pr.exercise_id),
      atSec: toSec(pr.achieved_at) || 0,
      date: fmtDate(toSec(pr.achieved_at)),
    }));

    return {
      raw,
      exMap,
      routinesMap,
      reById,
      reByRoutine,
      tplSetsByRe,
      rulesByRoutine,
      notesByTplEx,
      timerByOwner,
      defaultTimerSec,
      latestGlobalTs,
      defaultBwKg,
      sessions,
      routineList,
      presets,
      templateRoutines,
      templatePresets,
      prs,
      measurements,
    };
  }

  // Deterministic OLS linear regression slope converted to % per week
  function computeOlsSlopePctPerWeek(points, endTs, windowDays, minPts, minSpanDays, valAccessor) {
    const startWindow = endTs - windowDays * 86400;
    const pts = points.filter((p) => p.ts >= startWindow && !p.isDeload && !p.afterGap && valAccessor(p) > 0);
    if (pts.length < minPts) return null;
    const spanDays = (pts[pts.length - 1].ts - pts[0].ts) / 86400;
    if (spanDays < minSpanDays) return null;

    const t0 = pts[0].ts;
    const xs = pts.map((p) => (p.ts - t0) / (7 * 86400));
    const ys = pts.map((p) => valAccessor(p));
    const mx = mean(xs);
    const my = mean(ys);

    let num = 0;
    let den = 0;
    for (let i = 0; i < xs.length; i++) {
      num += (xs[i] - mx) * (ys[i] - my);
      den += (xs[i] - mx) * (xs[i] - mx);
    }
    if (den < 1e-6 || my <= 0) return null;
    const slopePerWeek = num / den;
    const intercept = my - slopePerWeek * mx;
    const baseline = intercept > 0.1 * my ? intercept : my;
    return roundTo((slopePerWeek / baseline) * 100, 2);
  }

  // Deterministic path resolver & rule condition evaluator
  function resolvePath(pathStr, ctx, binding) {
    if (!pathStr) return undefined;
    let normalized = String(pathStr);
    if (binding) {
      if (binding.muscle !== undefined) normalized = normalized.replace(/\[muscle\]/g, `.${binding.muscle}`);
      if (binding.ex !== undefined) normalized = normalized.replace(/\[ex\]/g, `.${binding.ex}`);
    }
    const parts = normalized.split(".");
    let cur = ctx;
    for (const p of parts) {
      if (cur === null || cur === undefined) return undefined;
      cur = cur[p];
    }
    return cur;
  }

  function compareValues(lhs, op, rhs) {
    if (op === "==") return lhs === rhs;
    if (op === "!=") return lhs !== rhs;
    if (op === "IN") return Array.isArray(rhs) && rhs.includes(lhs);
    if (op === "NOT_IN") return Array.isArray(rhs) && !rhs.includes(lhs);

    // Strict null-safety for numeric comparisons (prevent JS null < 0.5 -> true)
    if (lhs === null || lhs === undefined || rhs === null || rhs === undefined) return false;
    const a = Number(lhs);
    const b = Number(rhs);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return false;

    if (op === ">") return a > b;
    if (op === ">=") return a >= b;
    if (op === "<") return a < b;
    if (op === "<=") return a <= b;
    return false;
  }

  function evalConditionNode(node, ctx, binding) {
    if (!node) return false;

    if (node.quantifier === "COUNT_WHERE") {
      const rawColl = ctx[node.collection];
      const items = Array.isArray(rawColl) ? rawColl : (rawColl && typeof rawColl === "object" ? Object.values(rawColl) : []);
      let cnt = 0;
      for (const item of items) {
        const subCtx = { ...ctx, [node.where.metric.split(".")[0]]: item };
        const lhs = node.where.metric.includes(".") ? resolvePath(node.where.metric, subCtx, null) : item[node.where.metric];
        if (compareValues(lhs, node.where.op, node.where.value)) cnt += 1;
      }
      return compareValues(cnt, node.op, node.value);
    }

    if (node.logic) {
      const list = node.clauses || node.conditions || [];
      if (node.logic === "ALL") return list.every((c) => evalConditionNode(c, ctx, binding));
      if (node.logic === "ANY") return list.some((c) => evalConditionNode(c, ctx, binding));
      if (node.logic === "NOT_ALL") return !list.every((c) => evalConditionNode(c, ctx, binding));
      return false;
    }

    let metricPath = node.metric;
    // Allow shorthand metric lookup inside system detection_signature
    if (metricPath && !metricPath.includes(".") && ctx.system_detection_metrics && ctx.system_detection_metrics[metricPath] !== undefined) {
      metricPath = `system_detection_metrics.${metricPath}`;
    } else if (metricPath && !metricPath.includes(".") && ctx.scope_metrics && ctx.scope_metrics[metricPath] !== undefined) {
      metricPath = `scope_metrics.${metricPath}`;
    } else if (metricPath && !metricPath.includes(".") && ctx.hygiene_and_intensity_metrics && ctx.hygiene_and_intensity_metrics[metricPath] !== undefined) {
      metricPath = `hygiene_and_intensity_metrics.${metricPath}`;
    }

    const lhs = resolvePath(metricPath, ctx, binding);
    const rhs = node.value_ref !== undefined ? resolvePath(node.value_ref, ctx, binding) : node.value;
    return compareValues(lhs, node.op, rhs);
  }

  function renderTemplate(tpl, vars) {
    return String(tpl || "").replace(/\{\{([a-zA-Z0-9_]+)\}\}/g, (_, key) => {
      const val = vars[key];
      if (val === null || val === undefined) return "—";
      if (typeof val === "number") return fmtNum(val);
      return String(val);
    });
  }

  function detectTrainingSystem(ctx) {
    const sdm = ctx.system_detection_metrics;
    const sm = ctx.scope_metrics;
    if (!sm.sessions_count) {
      return {
        system_id: "unknown",
        id: "unknown",
        name: "Brak danych",
        detail: "Brak sesji w zakresie.",
        mismatch: null,
        compoundSharePct: 0,
        ideal_frequency: null,
      };
    }

    const compPct = Math.round(sm.compound_sets_share_pct || 0);
    const kb = engineConfig.kb;
    if (kb && Array.isArray(kb.systems)) {
      const sysById = new Map(kb.systems.map((s) => [s.system_id, s]));
      const order = kb.classifier_execution_order || kb.systems.map((s) => s.system_id);
      for (const sid of order) {
        const sys = sysById.get(sid);
        if (!sys || !sys.detection_signature) continue;
        if (evalConditionNode(sys.detection_signature, ctx, null)) {
          return {
            system_id: sys.system_id,
            id: sys.system_id,
            name: sys.name,
            detail: `${sys.detection_signature.expected_session_pattern} (śr. ${fmtNum(sm.real_training_days_per_week)} dni/tydz., wielostawy ${compPct}%).`,
            mismatch: null,
            compoundSharePct: compPct,
            ideal_frequency: sys.ideal_frequency,
          };
        }
      }
    }

    // Fallback when KB is not yet loaded via HTTP
    let fallbackId = "fbw";
    let fallbackName = "Full Body Workout (FBW)";
    let fallbackDetail = `${roundTo(sdm.pct_sessions_full_body, 0)}% sesji łączy dół i górę ciała (${fmtNum(sm.real_training_days_per_week)} dni/tydz.).`;
    if (ctx.hygiene_and_intensity_metrics.pct_sets_low_rep_1_5 >= 35 && sm.compound_sets_share_pct >= 65) {
      fallbackId = "strength_hybrid_531";
      fallbackName = "Hybryda Siłowa (5/3/1 / Texas-style)";
    } else if (sdm.pct_sessions_upper_only >= 30 && sdm.pct_sessions_lower_only >= 30) {
      fallbackId = sdm.has_power_hypertrophy_rep_polarization ? "phul_phat" : "upper_lower";
      fallbackName = sdm.has_power_hypertrophy_rep_polarization ? "PHUL / PHAT" : "Upper / Lower";
    } else if (sdm.pct_sessions_arnold_signature >= 65 && sdm.pct_sessions_lower_only >= 15 && sdm.pct_sessions_upper_only < 35) {
      fallbackId = "arnold_split";
      fallbackName = "Arnold Split";
    } else if (sdm.pct_sessions_push_only >= 20 && sdm.pct_sessions_pull_only >= 20 && sdm.pct_sessions_lower_only >= 15) {
      fallbackId = "ppl";
      fallbackName = "Push / Pull / Legs (PPL)";
    } else if ((sdm.pct_sessions_push_with_legs >= 25 && sdm.pct_sessions_pull_with_legs >= 25) || (sdm.pct_sessions_push_only >= 25 && sdm.pct_sessions_pull_only >= 25 && sdm.pct_sessions_lower_only < 15)) {
      fallbackId = "push_pull";
      fallbackName = "Push / Pull";
    } else if (sdm.pct_sessions_single_bodypart_focus >= 50 && sdm.pct_sessions_full_body < 20) {
      fallbackId = "bro_split";
      fallbackName = "Bro Split (1 partia / dzień)";
    } else if (sdm.pct_sessions_full_body < 60) {
      fallbackId = "mixed_hybrid";
      fallbackName = "Plan mieszany / Hybryda";
    }

    return {
      system_id: fallbackId,
      id: fallbackId,
      name: fallbackName,
      detail: fallbackDetail,
      mismatch: null,
      compoundSharePct: compPct,
      ideal_frequency: { days_per_week_min: 2, days_per_week_max: 5 },
    };
  }

  const DRY_RUN_SKIP_RULE_IDS = new Set([
    "HYG_SHORT_HISTORY_TEMPLATE_ONLY_MODE",
    "HYG_CALISTHENICS_BODYWEIGHT_MODE",
    "INT_BW_HIGH_REPS_NEED_EXTERNAL_LOAD",
    "HYG_MISSING_WEIGHTS",
    "HYG_MISSING_RPE_RIR",
    "HYG_HIDDEN_WARMUP_SETS_DETECTED",
    "HYG_LONG_TIME_GAP_DETRAINING_GUARD",
    "HYG_EXTREME_OUTLIER_TYPO_FILTERED",
    "INT_LOW_EFFORT_LOW_RPE",
    "INT_TEMPLATE_SET_TRUNCATION",
    "PROG_SUPER_PROGRESS_E1RM",
    "PROG_LOW_VOLUME_RESPONDER_SUPPRESSION",
    "PROG_VOLUME_PROGRESS_WITHOUT_LOAD",
    "PROG_PLATEAU_STAGNATION",
    "PROG_STRENGTH_REGRESSION",
    "PROG_PROGRAM_HOPPING_CHAOS",
    "PROG_HIDDEN_FATIGUE_RPE_CREEP",
    "FAT_MISSING_DELOAD_ON_REGRESSION",
    "FAT_CHRONIC_FAILURE_COMPOUNDS",
    "FAT_INTRA_SESSION_EXCESSIVE_REP_DROP",
    "POS_HIGH_CONSISTENCY_AND_LOW_CHAOS",
    "POS_COMPLETE_HYGIENE_DATA_LOGGING",
  ]);

  const WEEKLY_DAY_OFFSETS = {
    1: [0],
    2: [0, 3],
    3: [0, 2, 4],
    4: [0, 1, 3, 4],
    5: [0, 1, 2, 4, 5],
    6: [0, 1, 2, 3, 4, 5],
  };

  const DAY_NAMES_PL = ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"];

  function buildTemplateRotationSchedule(index, templateIds, daysPerWeekRaw) {
    const tplMap = new Map((index.templateRoutines || []).map((t) => [t.id, t]));
    const selected = (templateIds || []).map((id) => tplMap.get(String(id))).filter(Boolean);
    if (!selected.length) {
      return { sessions: [], rotationSummary: null };
    }

    const daysPerWeek = Math.max(1, Math.min(6, Math.round(Number(daysPerWeekRaw || selected.length))));
    const offsets = WEEKLY_DAY_OFFSETS[daysPerWeek] || WEEKLY_DAY_OFFSETS[3];
    // Ordinal days drive spacing only. Simulation results must be independent
    // of today's date and of the last real workout in a backup.

    const sessions = [];
    const perTplCounts = new Map(selected.map((t) => [t.id, 0]));
    const firstWeekSchedule = [];
    let rotIdx = 0;

    for (let week = 0; week < 4; week++) {
      for (const dayOffset of offsets) {
        const tpl = selected[rotIdx % selected.length];
        rotIdx += 1;
        perTplCounts.set(tpl.id, (perTplCounts.get(tpl.id) || 0) + 1);

        const ts = (week * 7 + dayOffset + 1) * 86400;
        const dayName = DAY_NAMES_PL[dayOffset] || `Dzień ${dayOffset + 1}`;
        const dStr = `Tydz. ${week + 1} · ${dayName}`;
        if (week === 0) {
          firstWeekSchedule.push({
            dayName,
            routineName: tpl.name,
            exerciseCount: tpl.exerciseCount,
            workingSets: tpl.workingSets,
            estDurMin: tpl.estDurMin,
          });
        }

        sessions.push({
          id: `tpl_${tpl.id}_${rotIdx}`,
          routineId: tpl.id,
          name: tpl.name,
          startSec: ts,
          date: dStr,
          datetime: dStr,
          month: null,
          durMin: tpl.estDurMin,
          exerciseCount: tpl.exerciseCount,
          workingSets: tpl.workingSets,
          warmupSets: tpl.warmupSets,
          hiddenWarmups: 0,
          has_deload_flagged_exercise: false,
          plannedSetsTotal: null,
          truncatedLastStation: null,
          note: `Symulacja szablonu (${dayName})`,
          exercises: tpl.exercises,
        });
      }
    }

    const perRoutineWeeklyFreq = selected.map((t) => ({
      id: t.id,
      name: t.name,
      perWeek: roundTo((perTplCounts.get(t.id) || 0) / 4.0, 2),
      exerciseCount: t.exerciseCount,
      workingSets: t.workingSets,
      estDurMin: t.estDurMin,
    }));

    return {
      sessions,
      rotationSummary: {
        daysPerWeek,
        perRoutineWeeklyFreq,
        firstWeekSchedule,
      },
    };
  }

  // Phase order breaks ties only. A matching suppressor must run before
  // its targets, even when both rules belong to the same phase.
  function orderedRules(matrix) {
    if (!Array.isArray(matrix?.rules) || !matrix.rules.length) return null;
    const byId = new Map(matrix.rules.map(r => [r.rule_id, r]));
    if (byId.size !== matrix.rules.length) return null;
    const phases = new Map((matrix.evaluation_order_phases || []).map((p, i) => [p, i]));
    const pending = [...matrix.rules].sort((a, b) => (phases.get(a.category) ?? 99) - (phases.get(b.category) ?? 99));
    const incoming = new Map();
    for (const rule of pending) {
      if (!rule.conditions || !rule.rule_id) return null;
      for (const id of rule.suppresses_rules || []) {
        if (!byId.has(id)) return null;
        incoming.set(id, (incoming.get(id) || 0) + 1);
      }
    }
    const result = [];
    while (pending.length) {
      const i = pending.findIndex(r => !incoming.get(r.rule_id));
      if (i < 0) return null; // Cyclic precedence cannot support an assessment.
      const [rule] = pending.splice(i, 1);
      result.push(rule);
      for (const id of rule.suppresses_rules || []) incoming.set(id, incoming.get(id) - 1);
    }
    return result;
  }

  function evaluateRuleMatrix(evalCtx, muscleMetaMap, exerciseMetaMap, missingMainNames, missingJointNames, isTemplateDryRun = false, rotationSummary = null, evidence = {}) {
    const matrix = engineConfig.rulesMatrix;
    const rules = orderedRules(matrix);
    if (!rules || !evalCtx.sessions.length) {
      return { firedFlags: [], suppressedTraces: [], engineReady: Boolean(rules) };
    }

    const sm = evalCtx.scope_metrics;
    const hm = evalCtx.hygiene_and_intensity_metrics;
    const pmm = evalCtx.per_muscle_metrics;
    const ds = evalCtx.detected_system;

    let musclesInMav = 0;
    for (const m of Object.values(pmm)) {
      if (m.volume_zone_fractional === "MEV_TO_MAV" || m.volume_zone_fractional === "UPPER_MAV") musclesInMav += 1;
    }

    const baseVars = {
      sessions_count: sm.sessions_count,
      raw_span_days: roundTo(sm.raw_span_days, 0),
      real_training_days_per_week: roundTo(sm.real_training_days_per_week, 2),
      days_since_last_session: roundTo(sm.days_since_last_session, 0),
      max_gap_days: roundTo(sm.max_gap_days, 0),
      gaps_over_10d_count: sm.gaps_over_10d_count,
      recent_gaps_4w: sm.recent_gaps_4w,
      same_muscle_lt_36h_violations: sm.same_muscle_lt_36h_violations,
      same_muscle_lt_48h_violations: sm.same_muscle_lt_48h_violations,
      same_muscle_min_recovery_hours: sm.same_muscle_min_recovery_hours !== null ? roundTo(sm.same_muscle_min_recovery_hours, 1) : "—",
      avg_working_sets_per_session: roundTo(sm.avg_working_sets_per_session, 1),
      median_session_duration_min: sm.median_session_duration_min !== null ? roundTo(sm.median_session_duration_min, 0) : "?",
      session_density_sets_per_hour: sm.session_density_sets_per_hour !== null ? roundTo(sm.session_density_sets_per_hour, 1) : "?",
      session_axial_fatigue_load_max: roundTo(sm.session_axial_fatigue_load_max, 0),
      high_axial_lifts_in_session_max: sm.high_axial_lifts_in_session_max,
      exercise_repeatability_index: roundTo(sm.exercise_repeatability_index, 2),
      distinct_exercises_count: sm.distinct_exercises_count,
      push_sets: sm.push_sets,
      pull_sets: sm.pull_sets,
      compound_push_sets: sm.compound_push_sets,
      compound_pull_sets: sm.compound_pull_sets,
      hamstrings_weekly_fractional: pmm.hamstrings.weekly_sets_fractional,
      rear_delts_weekly_fractional: pmm.rear_delts.weekly_sets_fractional,
      push_pull_ratio: roundTo(sm.push_pull_ratio, 2),
      compound_push_pull_ratio: roundTo(sm.compound_push_pull_ratio, 2),
      quads_hamstrings_ratio: roundTo(sm.quads_hamstrings_ratio, 2),
      quads_weekly_fractional: roundTo(pmm.quads.weekly_sets_fractional, 1),
      lower_body_volume_share_pct: roundTo(sm.lower_body_volume_share_pct, 0),
      covered_main_patterns_count: sm.covered_main_patterns_count,
      missing_main_patterns_list: missingMainNames.join(", ") || "brak",
      missing_joint_health_list: missingJointNames.join(", ") || "brak",
      front_delts_weekly_fractional: roundTo(pmm.front_delts.weekly_sets_fractional, 1),
      front_delts_mrv_sets: muscleMetaMap.get("front_delts") ? muscleMetaMap.get("front_delts").mrv_sets : 16,
      front_delt_to_rear_delt_ratio: roundTo(sm.front_delt_to_rear_delt_ratio, 2),
      erector_spinae_weekly_fractional: roundTo(pmm.erector_spinae.weekly_sets_fractional, 1),
      set_completion_pct: sm.set_completion_vs_template_ratio !== null ? Math.round(sm.set_completion_vs_template_ratio * 100) : "?",
      last_exercise_truncation_pct: Math.round((sm.last_exercise_truncation_rate || 0) * 100),
      weighted_sets_pct: Math.round((hm.weighted_sets_ratio || 0) * 100),
      bodyweight_sets_share_pct: roundTo(hm.bodyweight_sets_share_pct, 0),
      rpe_logged_pct: Math.round((hm.rpe_logged_ratio || 0) * 100),
      median_rpe: hm.median_rpe !== null ? roundTo(hm.median_rpe, 1) : "?",
      compound_sets_at_failure_pct: hm.compound_sets_at_failure_ratio !== null ? Math.round(hm.compound_sets_at_failure_ratio * 100) : 0,
      pct_sets_low_rep_1_5: roundTo(hm.pct_sets_low_rep_1_5, 0),
      pct_sets_hypertrophy_6_15: roundTo(hm.pct_sets_hypertrophy_6_15, 0),
      pct_sets_high_rep_20_plus: roundTo(hm.pct_sets_high_rep_20_plus, 0),
      outliers_removed_count: hm.outliers_removed_count,
      suspect_hidden_warmup_sets_count: hm.suspect_hidden_warmup_sets_count,
      unilateral_double_logged_candidates_count: hm.unilateral_double_logged_candidates_count,
      duplicate_resistance_profile_sessions_count: hm.duplicate_resistance_profile_sessions_count,
      bad_exercise_order_sessions_count: hm.bad_exercise_order_sessions_count,
      detected_system_name: ds.name,
      muscles_in_mav_count: musclesInMav,
      bad_order_examples: evidence.badOrderExamples || "izolacje lub męczący core wykonywane przed bojem złożonym",
      bad_order_fix_hint: evidence.badOrderFixHint || "Przenieś wszystkie ruchy wielostawowe na pierwszą połowę sesji, a izolacje i brzuch ustaw na sam koniec.",
      duplicate_profile_examples: evidence.duplicateProfileExamples || "dwa warianty o bardzo podobnym torze ruchu w jednym dniu",
      high_axial_peak_example: evidence.highAxialPeakExample || "",
      axial_swap_suggestion: evidence.axialSwapSuggestion || "Rozdziel ciężkie boje osiowe na osobne dni rotacji (np. A vs B) i zamień część wolnych wariantów na maszyny z podparciem.",
      lt36h_overlap_example: evidence.lt36hOverlapExample || "",
      lt48h_overlap_example: evidence.lt48hOverlapExample || "",
      unilateral_examples: evidence.unilateralExamples || " (parzysta liczba ≥ 6 serii na sesję)",
      long_session_drivers: evidence.longSessionDrivers || "",
      long_session_fix_hint: evidence.longSessionFixHint || "Ogranicz liczbę serii roboczych na sesję do 16–24 (6–8 stacji) albo sparuj izolacje antagonistów w superserie.",
    };

    const sortedRules = rules.filter(r => !(isTemplateDryRun && DRY_RUN_SKIP_RULE_IDS.has(r.rule_id)));

    const candidates = [];
    for (const rule of sortedRules) {
      if (rule.evaluation_scope === "per_muscle") {
        for (const [mId, mSpec] of muscleMetaMap.entries()) {
          if (evalConditionNode(rule.conditions, evalCtx, { muscle: mId })) {
            const mm = pmm[mId];
            const peakDetail = evidence.musclePeakDetailMap ? evidence.musclePeakDetailMap.get(mId) : null;
            const avgPerExp = evidence.muscleAvgPerExpMap ? evidence.muscleAvgPerExpMap.get(mId) : null;
            let shortfallReason = "";
            if (!isTemplateDryRun && mm.weekly_sets_fractional < mSpec.mev_sets && avgPerExp !== null && avgPerExp >= 3.2 && mm.fractional_frequency_per_week < 1.85) {
              shortfallReason = ` (w pojedynczej sesji średnio ${fmtNum(avgPerExp)} s, wynik spada głównie przez realną częstotliwość ${fmtNum(sm.real_training_days_per_week)}×/tydz.)`;
            }
            const vars = {
              ...baseVars,
              muscle_group: mSpec.name_pl,
              weekly_sets_fractional: roundTo(mm.weekly_sets_fractional, 1),
              weekly_sets_direct: roundTo(mm.weekly_sets_direct, 1),
              mv_sets: mSpec.mv_sets,
              mev_sets: mSpec.mev_sets,
              mav_sets_min: mSpec.mav_sets_min,
              mav_sets_max: mSpec.mav_sets_max,
              mrv_sets: mSpec.mrv_sets,
              sets_needed_for_mev: Math.max(1, Math.ceil(mSpec.mev_sets - mm.weekly_sets_fractional)),
              max_direct_sets_per_session: roundTo(mm.max_direct_sets_per_session, 1),
              max_effective_sets_per_session: mSpec.max_effective_sets_per_session,
              fractional_frequency_per_week: roundTo(mm.fractional_frequency_per_week, 1),
              muscle_e1rm_slope_4w_pct: mm.muscle_e1rm_slope_4w_pct !== null ? roundTo(mm.muscle_e1rm_slope_4w_pct, 1) : "brak trendu",
              session_junk_example: peakDetail ? ` — szczyt w „${peakDetail.routine}” (${peakDetail.date}): ${peakDetail.summary}` : "",
              volume_shortfall_reason: shortfallReason,
            };
            candidates.push({ rule, targetKey: mId, targetLabel: mSpec.name_pl, vars });
          }
        }
      } else if (rule.evaluation_scope === "per_exercise") {
        for (const [eid, exMetric] of Object.entries(evalCtx.per_exercise_metrics)) {
          if (evalConditionNode(rule.conditions, evalCtx, { ex: eid })) {
            const metaEx = exerciseMetaMap.get(eid) || { name: eid };
            const vars = {
              ...baseVars,
              exercise_name: metaEx.name,
              e1rm_slope_4w: exMetric.e1rm_slope_4w !== null ? roundTo(exMetric.e1rm_slope_4w, 2) : "—",
              volume_load_slope_4w: exMetric.volume_load_slope_4w !== null ? roundTo(exMetric.volume_load_slope_4w, 2) : "—",
              rpe_trend_4w: exMetric.rpe_trend_4w !== null ? roundTo(exMetric.rpe_trend_4w, 2) : "—",
              rep_drop_across_sets_pct: exMetric.rep_drop_across_sets_pct !== null ? roundTo(exMetric.rep_drop_across_sets_pct, 0) : "—",
              rest_timer_sec: exMetric.rest_timer_sec,
              last_top_reps: exMetric.last_top_reps,
            };
            candidates.push({ rule, targetKey: eid, targetLabel: metaEx.name, vars });
          }
        }
      } else {
        if (evalConditionNode(rule.conditions, evalCtx, null)) {
          candidates.push({ rule, targetKey: "global", targetLabel: "Cały plan", vars: baseVars });
        }
      }
    }

    const suppressedGlobal = new Map();
    const suppressedScoped = new Map();
    const activeCandidates = [];
    const suppressedTraces = [];
    const ruleById = new Map(matrix.rules.map((r) => [r.rule_id, r]));
    const catLabels = matrix.category_labels_pl || {};

    for (const cand of candidates) {
      const rid = cand.rule.rule_id;
      const scopedKey = `${rid}::${cand.targetKey}`;
      const suppressedBy = suppressedGlobal.get(rid) || suppressedScoped.get(scopedKey);

      if (suppressedBy) {
        const supRule = ruleById.get(suppressedBy);
        suppressedTraces.push({
          rule_id: rid,
          title: cand.rule.title || rid,
          target: cand.targetLabel,
          suppressedBy,
          suppressedByTitle: (supRule && supRule.title) || suppressedBy,
          category: cand.rule.category,
          categoryPl: catLabels[cand.rule.category] || cand.rule.category,
        });
        continue;
      }

      activeCandidates.push(cand);

      for (const supId of cand.rule.suppresses_rules || []) {
        if (cand.rule.suppression_scope === "global") {
          if (!suppressedGlobal.has(supId)) suppressedGlobal.set(supId, rid);
        } else {
          const tKey = `${supId}::${cand.targetKey}`;
          if (!suppressedScoped.has(tKey)) suppressedScoped.set(tKey, rid);
        }
      }
    }

    const firedFlags = activeCandidates.map((cand) => {
      const r = cand.rule;
      let uiSeverity = "info";
      if (r.type === "CON") uiSeverity = r.severity >= 7 ? "critical" : "warning";
      else if (r.type === "WARNING") uiSeverity = "warning";
      else if (r.type === "PRO") uiSeverity = "good";

      const baseTitle = r.title || r.rule_id;
      return {
        code: r.rule_id,
        rule_id: r.rule_id,
        category: r.category,
        categoryPl: catLabels[r.category] || r.category,
        type: r.type,
        severityScore: r.severity,
        severity: uiSeverity,
        targetKey: cand.targetKey,
        targetLabel: cand.targetLabel,
        title: `${baseTitle}${cand.targetKey !== "global" ? ` — ${cand.targetLabel}` : ""}`,
        detail: renderTemplate(r.message_template, cand.vars),
        physiology_basis: r.physiology_basis,
        action: renderTemplate(r.actionable_fix, cand.vars),
      };
    });

    // Sort critical/CON -> WARNING -> INFO -> PRO, highest numeric severity first
    const typeRank = { CON: 0, WARNING: 1, INFO: 2, PRO: 3 };
    firedFlags.sort((a, b) => {
      const ta = typeRank[a.type] ?? 9;
      const tb = typeRank[b.type] ?? 9;
      if (ta !== tb) return ta - tb;
      return b.severityScore - a.severityScore;
    });

    if (isTemplateDryRun && rotationSummary) {
      const rotStr = rotationSummary.perRoutineWeeklyFreq
        .map((r) => `${fmtNum(r.perWeek)}× ${r.name}`)
        .join(" + ");
      firedFlags.unshift({
        code: "TEMPLATE_DRY_RUN_INFO",
        rule_id: "TEMPLATE_DRY_RUN_INFO",
        category: "DATA_HYGIENE_AND_EDGE_CASES",
        categoryPl: "Audyt szablonu",
        type: "INFO",
        severityScore: 1,
        severity: "info",
        targetLabel: "Szablony",
        title: `Audyt szablonu planu na sucho (${rotationSummary.daysPerWeek} dni/tydz.)`,
        detail: `Symulowana rotacja tygodniowa: ${rotStr}. Reguły wymagające historii logów (e1RM trend, RPE, deload) są wyłączone; oceniana jest architektura, objętość frakcyjna i balans.`,
        physiology_basis: "Rotacja zakłada naprzemienne wykonywanie wybranych rutyn w kolejnych dniach treningowych tygodnia (np. 1× FBW A i 1× FBW B przy 2 dniach/tydz.).",
        action: "Sprawdź, czy rozkład serii w symulacji odpowiada celowi planu.",
      });
    }

    return { firedFlags, suppressedTraces, engineReady: true };
  }

  function buildExerciseAdvice(ctx) {
    if (ctx.cls.isBodyweightDom && ctx.recS1Reps >= 11 && ctx.status !== "PROGRES" && ctx.cls.primaryPatternId !== "core_anti_rotation") {
      return `Średnio ${fmtNum(ctx.recS1Reps)} powt. z masą ciała. Jeśli obecny wariant jest łatwy, rozważ stopniowe zwiększenie trudności.`;
    }
    if (ctx.cls.isCompound && ctx.recS1Reps <= 5.5 && (ctx.status === "STAGNACJA" || ctx.status === "REGRES" || ctx.midDrops >= 1)) {
      return "Przy krótkich seriach sprawdź, czy ciężar pozwala wykonać zaplanowane powtórzenia z kontrolą ruchu. Jeśli nie, rozważ mniejsze obciążenie.";
    }
    if (!ctx.cls.isBodyweightDom && ctx.recS1Reps >= 17 && ctx.cls.primaryPatternId !== "core_anti_rotation" && ctx.cls.primaryBp !== "calves" && ctx.status !== "PROGRES") {
      return `Średnio ${fmtNum(ctx.recS1Reps)} powt. Jeśli chcesz wykonywać krótsze serie, dobierz obciążenie pozwalające zachować kontrolę ruchu.`;
    }
    if (ctx.cls.isCompound && ctx.timerSec < 120 && ctx.avgDrop !== null && ctx.avgDrop >= 30) {
      return `Timer to ${ctx.timerSec} s przy spadku liczby powtórzeń o ${ctx.avgDrop}%. Spróbuj wydłużyć przerwę i porównaj kolejne serie.`;
    }
    if (ctx.status === "REGRES") {
      if (ctx.otherGymRec) return `Spadek o ${Math.abs(ctx.slopeOrDelta)}%, ale widać notatkę o innej siłowni/bramie — porównuj ten sprzęt osobno.`;
      return `Spadek wyniku (${ctx.slopeOrDelta}%). Porównaj warunki sesji. Jeśli odczuwasz narastające zmęczenie, rozważ lżejszy tydzień.`;
    }
    if (ctx.status === "STAGNACJA") {
      if (ctx.muscleZone === "ABOVE_MRV") {
        return `Stabilny wynik powyżej umownego progu MRV (${fmtNum(ctx.muscleWeekly)} serii/tydz.). Sprawdź, czy obecna liczba serii pozwala utrzymać technikę.`;
      }
      if (ctx.muscleZone === "MV_MAINTENANCE" || ctx.muscleZone === "BELOW_MV") {
        return `Stabilny wynik przy ${fmtNum(ctx.muscleWeekly)} seriach tygodniowo. Jeśli to Twój priorytet, rozważ stopniowe zwiększenie liczby serii i obserwuj efekty.`;
      }
      if (!ctx.cls.isCompound && ctx.timerSec >= 150) {
        return `Wynik w ćwiczeniu izolowanym pozostaje stabilny (timer ${ctx.timerSec} s). Przed zmianą obciążenia spróbuj stopniowo zwiększyć liczbę powtórzeń.`;
      }
      return ctx.cls.isCompound
        ? "Brak skoku w ostatnich tygodniach — ustaw jasny zakres powtórzeń (np. 6–8 lub 8–10) i dokładaj ciężar dopiero po domknięciu wszystkich serii."
        : "Płasko na izolacji — zwolnij opuszczenie na 2s i dobijaj po +1 powt. w 2. i 3. serii przed zmianą obciążenia.";
    }
    if (ctx.status === "PROGRES") {
      return `Dodatni trend (+${ctx.slopeOrDelta}%${ctx.usedSlope ? "/tydz." : ""}) — nie zmieniaj ćwiczenia, kontynuuj obecną progresję.`;
    }
    return "Zbierz min. 3 tygodnie regularnych sesji na tym ćwiczeniu, aby wyliczyć wiarygodny trend 4w/8w.";
  }

  function buildPatternActionHints(ctx) {
    const { m, patternAudit, exercises, evalCtx, isTemplateDryRun } = ctx;
    const byPid = new Map(patternAudit.map((p) => [p.patternId, p]));
    const sm = evalCtx.scope_metrics;
    const pmm = evalCtx.per_muscle_metrics;
    const hints = [];

    const hypIso = byPid.get("hypertrophy_isolation");
    const unilat = byPid.get("unilateral");
    const horizPush = byPid.get("horizontal_push");
    const vertPush = byPid.get("vertical_push");
    const horizPull = byPid.get("horizontal_pull");
    const vertPull = byPid.get("vertical_pull");
    const kneeDom = byPid.get("knee_dominant");
    const hipHinge = byPid.get("hip_hinge");

    // Only recommend by name when the current selection contains the exercise.
    // Generic examples are safe to use when a movement is missing.
    const currentForPattern = (pObj) => (pObj && pObj.breakdown ? pObj.breakdown.slice(0, 2).map((b) => b.name) : []);

    // 1. Session overload / long sessions — dynamically derived from THIS DB's exercises
    if (m.avgWorkingSets > 25 || (hypIso && hypIso.perWeek > 18)) {
      const isoSharePct = m.totalSets > 0 && hypIso ? Math.round((hypIso.totalSets / m.totalSets) * 100) : 0;
      const topIsos = hypIso && hypIso.breakdown ? hypIso.breakdown.slice(0, 3).map((b) => b.name) : [];
      if (isoSharePct >= 32 && topIsos.length) {
        const pushIsos = exercises.filter((e) => !e.isCompound && (e.primaryBp === "triceps" || e.primaryBp === "chest"));
        const pullOrOtherIsos = exercises.filter((e) => !e.isCompound && (e.primaryBp === "biceps" || e.primaryBp === "rear_delts" || e.primaryBp === "abs_core" || e.primaryBp === "calves"));
        const pairTxt = pushIsos.length && pullOrOtherIsos.length
          ? ` albo sparuj w superserię np. ${pushIsos[0].name} + ${pullOrOtherIsos[0].name}`
          : " albo połącz niekonkurujące izolacje w superserie";
        hints.push({
          cls: "is-warn",
          title: `Długie sesje (${fmtNum(m.avgWorkingSets)} s/sesję · ${isoSharePct}% izolacji)`,
          text: `Najwięcej serii zabierają: ${topIsos.join(", ")} — przytnij im po 1 serii${pairTxt}.${unilat && unilat.perWeek >= 6 ? ` Sprawdź zapis L/P (${fmtNum(unilat.perWeek)} s/t), żeby nie dublować serii jednostronnych.` : ""}`,
        });
      } else {
        const topCompounds = exercises.filter((e) => e.isCompound).slice(0, 2).map((e) => e.name);
        hints.push({
          cls: "is-warn",
          title: `Dużo bojów na jednej sesji (${fmtNum(m.avgWorkingSets)} s/sesję)`,
          text: `Obciążenie budują głównie boje złożone${topCompounds.length ? ` (${topCompounds.join(", ")})` : ""} — przenieś część stacji na dodatkowy dzień albo ogranicz wtórne warianty.`,
        });
      }
    }

    // 2. Low primary patterns in this selection
    if (kneeDom && (kneeDom.zone === "Niska" || kneeDom.zone === "Brak")) {
      const cur = currentForPattern(kneeDom);
      const suggestion = cur.length
        ? `Jeśli chcesz zwiększyć udział tego ruchu, rozważ dodanie serii w ćwiczeniu ${cur.join(" / ")} lub innego wariantu.`
        : "Rozważ ruch kolanowy, np. przysiad lub wyciskanie nogami na suwnicy.";
      hints.push({
        cls: "is-warn",
        title: `Noga — kolano (${fmtNum(kneeDom.perWeek)} s/t · ${fmtNum(kneeDom.freqPerWeek)}×)`,
        text: suggestion,
      });
    }

    if (hipHinge && (hipHinge.zone === "Niska" || hipHinge.zone === "Brak")) {
      const cur = currentForPattern(hipHinge);
      const suggestion = cur.length
        ? `Sprawdź, czy liczba serii w ${cur.join(" / ")} odpowiada celowi. Jeśli zależy Ci na tej partii, rozważ dodatkowe serie.`
        : "Rozważ ruch biodrowy, np. rumuński martwy ciąg.";
      hints.push({
        cls: "is-warn",
        title: `Noga — biodro (${fmtNum(hipHinge.perWeek)} s/t · ${fmtNum(hipHinge.freqPerWeek)}×)`,
        text: suggestion,
      });
    }

    if (vertPull && (vertPull.zone === "Niska" || vertPull.zone === "Brak")) {
      const totalBack = (horizPull ? horizPull.perWeek : 0) + vertPull.perWeek;
      const curVp = currentForPattern(vertPull);
      const rowNames = currentForPattern(horizPull);
      hints.push({
        cls: totalBack >= 8 ? "is-info" : "is-warn",
        title: `Przyciąganie pionowe (${fmtNum(vertPull.perWeek)} s/t)`,
        text: totalBack >= 8
          ? `Łącznie z wiosłowaniami${rowNames.length ? ` (${rowNames.join(", ")})` : ""} plecy dostają ${fmtNum(totalBack)} s/t — podciąganie możesz zostawić lub podbić o +1 serię.`
          : (curVp.length
            ? `Jeśli zależy Ci na tym ruchu, rozważ uwzględnienie ${curVp[0]} w kolejnym dniu.`
            : "Rozważ podciąganie lub ściąganie drążka."),
      });
    }

    if (vertPush && (vertPush.zone === "Niska" || vertPush.zone === "Brak")) {
      const hPushVal = horizPush ? horizPush.perWeek : 0;
      const curHoriz = currentForPattern(horizPush);
      hints.push({
        cls: hPushVal >= 5 ? "is-info" : "is-warn",
        title: `Wypychanie pionowe (${fmtNum(vertPush.perWeek)} s/t)`,
        text: hPushVal >= 5
          ? `Przy ${fmtNum(hPushVal)} s/t wyciskania na klatkę${curHoriz.length ? ` (${curHoriz[0]})` : ""} model przypisuje przedniej części barków łącznie ${fmtNum(pmm.front_delts.weekly_sets_fractional)} s/t. Uwzględnij też tę pracę w planie.`
          : "Rozważ wyciskanie nad głowę.",
      });
    }

    if ((horizPush && (horizPush.zone === "Niska" || horizPush.zone === "Brak")) || (horizPull && (horizPull.zone === "Niska" || horizPull.zone === "Brak"))) {
      const lowNames = [];
      if (horizPush && (horizPush.zone === "Niska" || horizPush.zone === "Brak")) lowNames.push(`wyciskanie poziome (${fmtNum(horizPush.perWeek)} s/t)`);
      if (horizPull && (horizPull.zone === "Niska" || horizPull.zone === "Brak")) lowNames.push(`wiosłowanie (${fmtNum(horizPull.perWeek)} s/t)`);
      const freqNote = !isTemplateDryRun && sm.real_training_days_per_week < 1.85 ? ` przy ${fmtNum(sm.real_training_days_per_week)} sesjach/tydz.` : "";
      hints.push({
        cls: "is-warn",
        title: "Mniej serii ruchów poziomych",
        text: `Poniżej zakresu modelu — ${lowNames.join(" oraz ")}${freqNote}. Sprawdź, czy to odpowiada celowi treningu.`,
      });
    }

    return hints;
  }

  function buildActionBrief({ m, system, ratios, firedFlags, volume, exercises, evalCtx, isTemplateDryRun }) {
    const pluses = [];
    const improves = [];
    const nextSteps = [];
    const sm = evalCtx.scope_metrics;

    // 1. What works well (pluses)
    if (!isTemplateDryRun && !m.tooShortPeriod) {
      const topGainComp = exercises
        .filter((e) => e.status === "PROGRES" && e.isCompound)
        .sort((a, b) => (b.e1rmSlope4w ?? b.deltaPct ?? 0) - (a.e1rmSlope4w ?? a.deltaPct ?? 0));
      const topGainIso = exercises
        .filter((e) => e.status === "PROGRES" && !e.isCompound && e.primaryBp !== "abs_core")
        .sort((a, b) => (b.e1rmSlope4w ?? b.deltaPct ?? 0) - (a.e1rmSlope4w ?? a.deltaPct ?? 0));
      const topPool = topGainComp.length ? topGainComp : topGainIso;
      if (topPool.length) {
        const listStr = topPool.slice(0, 2).map((e) => {
          const val = e.e1rmSlope4w !== null ? `+${fmtNum(e.e1rmSlope4w)}%/t` : `+${fmtNum(e.deltaPct)}%`;
          return `${e.name} (${val})`;
        }).join(", ");
        pluses.push(`Rośnie siła: ${listStr}.`);
      } else if (m.statusCounts.PROGRES > 0) {
        pluses.push(`${m.statusCounts.PROGRES} ćwiczeń w trendzie wzrostowym.`);
      }
    }

    const proFlags = firedFlags.filter((f) => f.type === "PRO");
    const nonPerExPro = proFlags.filter((f) => !f.rule_id.startsWith("PROG_"));
    if (nonPerExPro.length) {
      pluses.push(nonPerExPro[0].detail.replace(/\.$/, "") + ".");
      if (nonPerExPro.length > 1) pluses.push(nonPerExPro[1].title + ".");
    }
    if (!pluses.length) {
      const mavMuscles = volume.filter((v) => v.zoneCode === "MEV_TO_MAV" || v.zoneCode === "UPPER_MAV").map((v) => v.bucket);
      if (mavMuscles.length) {
        pluses.push(`W zakresie modelu od MEV do MRV — ${mavMuscles.slice(0, 4).join(", ")}${mavMuscles.length > 4 ? ` (+${mavMuscles.length - 4})` : ""}.`);
      } else if (ratios.pushPullRatio >= 0.65 && ratios.pushPullRatio <= 1.3) {
        pluses.push(`Proporcja serii Push:Pull (${fmtNum(ratios.pushPullRatio)}:1).`);
      } else {
        pluses.push(`Rozpoznana baza: ${system.name} (${fmtNum(m.freqPerWeek)}×/tydz.).`);
      }
    }

    // 2. Top prioritized improvements (deduplicated)
    const issueFlags = firedFlags.filter((f) => f.type === "CON" || f.type === "WARNING");
    const pickedCategories = new Set();
    const seenGroups = new Set();

    for (const f of issueFlags) {
      let topic = f.rule_id;
      if (f.rule_id === "VOL_BELOW_MV_DETRAINING" || f.rule_id === "VOL_BETWEEN_MV_AND_MEV") {
        // Avoid spamming one muscle per bullet if lower_body_neglect already covers legs
        if (["quads", "hamstrings", "glutes", "calves"].includes(f.targetKey) || pickedCategories.has("LOW_VOL_BUCKET")) {
          continue;
        }
        topic = "LOW_VOL_BUCKET";
      } else if (f.rule_id === "BIO_LOWER_BODY_NEGLECT") {
        pickedCategories.add("LOW_VOL_BUCKET");
      } else if (f.rule_id === "FAT_INTRA_SESSION_EXCESSIVE_REP_DROP") {
        if (seenGroups.has("SHORT_REST")) continue;
        seenGroups.add("SHORT_REST");
      } else if (f.rule_id === "PROG_PLATEAU_STAGNATION" || f.rule_id === "PROG_STRENGTH_REGRESSION") {
        if (seenGroups.has("PLATEAU_REGRES")) continue;
        seenGroups.add("PLATEAU_REGRES");
      }

      if (seenGroups.has(topic)) continue;
      seenGroups.add(topic);
      if (topic === "LOW_VOL_BUCKET") pickedCategories.add("LOW_VOL_BUCKET");

      improves.push(f.detail);
      nextSteps.push(f.action);
      if (improves.length >= 3) break;
    }

    if (!improves.length) {
      const stagEx = exercises.find((e) => e.status === "STAGNACJA" && e.isCompound) || exercises.find((e) => e.status === "STAGNACJA");
      const lowM = volume.filter((v) => (v.zoneCode === "BELOW_MV" || v.zoneCode === "MV_MAINTENANCE") && v.mv > 0).map((v) => v.bucket);
      if (stagEx) {
        improves.push(`Płaski trend w ${stagEx.name} — brak wyraźnego skoku ciężaru/powtórzeń.`);
        nextSteps.push(stagEx.advice);
      } else if (lowM.length) {
        improves.push(`Poniżej punktu odniesienia MEV — ${lowM.slice(0, 3).join(", ")}.`);
        nextSteps.push(`Jeśli priorytetem jest partia „${lowM[0]}”, sprawdź przypisanie ćwiczeń i rozważ stopniowe zwiększenie liczby serii.`);
      } else {
        improves.push("Brak dodatkowych uwag dla wybranego zakresu.");
        nextSteps.push(`Jeśli treningi (${fmtNum(sm.real_training_days_per_week)}×/tydz.) odpowiadają Twoim celom, możesz utrzymać obecny plan.`);
      }
    }

    const verdict = issueFlags.some((f) => f.type === "CON")
      ? "Priorytety do sprawdzenia"
      : (issueFlags.length >= 2 ? "Kilka obserwacji do sprawdzenia" : "Brak priorytetowych uwag modelu");

    return {
      verdict,
      pluses: pluses.slice(0, 2),
      improves: improves.slice(0, 3),
      nextSteps: nextSteps.slice(0, 3),
    };
  }

  function analyzeScope(index, opts = {}) {
    const tax = getTaxonomy();
    const catMap = new Map(tax.categories.map((c) => [c.category_id, c]));

    const isTemplateDryRun = opts.mode === "templates";
    let scopedSessions = [];
    let rotationSummary = null;
    let dateFrom = opts.dateFrom || null;
    let dateTo = opts.dateTo || null;

    if (isTemplateDryRun) {
      const built = buildTemplateRotationSchedule(index, opts.templateRoutineIds || [], opts.daysPerWeek);
      scopedSessions = built.sessions;
      rotationSummary = built.rotationSummary;
    } else {
      const names = opts.routineNames == null ? null : new Set(opts.routineNames);
      scopedSessions = index.sessions.filter(s =>
        (!names || names.has(s.name)) &&
        (!dateFrom || s.date >= dateFrom) &&
        (!dateTo || s.date <= dateTo) &&
        ((!dateFrom && !dateTo) || s.startSec > 0)
      );
      const preset = opts.timePreset;
      const block = /^(RECENT|PREV)_(4|8)W$/.exec(preset);
      if (block) {
        const days = Number(block[2]) * 7;
        const latest = scopedSessions.at(-1)?.date;
        if (latest && latest !== "?") {
          dateTo = localDay(latest, block[1] === "PREV" ? -days : 0);
          const start = localDay(dateTo, 1 - days);
          dateFrom = dateFrom && dateFrom > start ? dateFrom : start;
          scopedSessions = scopedSessions.filter(s => s.date >= dateFrom && s.date <= dateTo);
        } else {
          scopedSessions = [];
        }
      } else if (preset === "FIRST_HALF" || preset === "SECOND_HALF") {
        const mid = Math.ceil(scopedSessions.length / 2);
        scopedSessions = preset === "FIRST_HALF" ? scopedSessions.slice(0, mid) : scopedSessions.slice(mid);
        dateFrom = scopedSessions[0]?.date;
        dateTo = scopedSessions.at(-1)?.date;
      }
    }

    const rawScopedSessions = scopedSessions;
    scopedSessions = scopedSessions.filter(s => s.workingSets > 0);
    const hasData = scopedSessions.length > 0;
    // Include exclusions even for journal entries with no surviving sets.
    let outliersRemoved = 0, suspectHiddenWarmups = 0, unmappedSets = 0;
    for (const s of rawScopedSessions) {
      suspectHiddenWarmups += s.hiddenWarmups || 0;
      for (const ex of s.exercises) {
        if (ex.cls.isUnclassifiedFallback) unmappedSets += ex.workSets.length;
        for (const st of ex.setsRaw) if (st.isOutlier) outliersRemoved++;
      }
    }

    const firstSec = scopedSessions.length ? scopedSessions[0].startSec : 0;
    const lastSec = scopedSessions.length ? scopedSessions[scopedSessions.length - 1].startSec : 0;
    const rawSpanDays = scopedSessions.length >= 2 && lastSec > firstSec ? (lastSec - firstSec) / 86400 : 0;

    const interGapsDays = [];
    for (let i = 1; i < scopedSessions.length; i++) {
      if (scopedSessions[i].startSec && scopedSessions[i - 1].startSec) {
        interGapsDays.push((scopedSessions[i].startSec - scopedSessions[i - 1].startSec) / 86400);
      }
    }
    const avgGapDays = interGapsDays.length ? mean(interGapsDays) : 7.0;
    // Use the entire selected calendar block for a bounded comparison. In
    // unbounded history infer the sampling period from the session cadence.
    const coverageDays = dateFrom && dateTo && hasData ? dayCount(dateFrom, dateTo) : rawSpanDays + avgGapDays;
    const effectiveWeeks = isTemplateDryRun && rotationSummary ? 4 : Math.max(1, coverageDays / 7);
    const freqPerWeek = isTemplateDryRun && rotationSummary
      ? rotationSummary.daysPerWeek
      : (roundTo(scopedSessions.length / effectiveWeeks, 2) || 0);
    const volCal = calibrateMusclesForFrequency(tax.muscles, freqPerWeek);
    const muscleMetaMap = new Map(volCal.muscles.map((m) => [m.muscle_id, m]));
    const refNowSec = isTemplateDryRun ? lastSec : dateTo
      ? new Date(dateTo + "T23:59:59").getTime() / 1000
      : index.latestGlobalTs || lastSec;
    const daysSinceLastSession = lastSec && refNowSec >= lastSec ? (refNowSec - lastSec) / 86400 : 0;

    // Inter-session gap & recovery metrics
    let maxGapDays = 0;
    let gapsOver10dCount = 0;
    let gapsOver14dCount = 0;
    let recentGaps4w = 0;
    let recentGaps8w = 0;
    let shortSessionLt36h = 0;
    const comebackSessionIds = new Set();

    for (let i = 1; i < scopedSessions.length; i++) {
      const prev = scopedSessions[i - 1];
      const curr = scopedSessions[i];
      if (!prev.startSec || !curr.startSec) continue;
      const gapDays = (curr.startSec - prev.startSec) / 86400;
      const gapHrs = gapDays * 24;
      if (gapDays > maxGapDays) maxGapDays = gapDays;
      if (gapDays >= 10) {
        gapsOver10dCount++;
        comebackSessionIds.add(curr.id);
        if (curr.startSec >= lastSec - 28 * 86400) recentGaps4w++;
        if (curr.startSec >= lastSec - 56 * 86400) recentGaps8w++;
      }
      if (gapDays >= 14) gapsOver14dCount += 1;
      if (gapHrs >= 4 && gapHrs < 36) shortSessionLt36h += 1;
    }

    // Initialize 15 muscle accumulators + 10 movement pattern accumulators
    const muscleAcc = new Map();
    for (const mSpec of volCal.muscles) {
      muscleAcc.set(mSpec.muscle_id, {
        spec: mSpec,
        directSets: 0,
        synergistSets: 0,
        directDates: new Set(),
        fracDates: new Set(),
        maxDirectSession: 0,
        maxFracSession: 0,
      });
    }

    const patternAcc = new Map();
    for (const pSpec of tax.patterns) {
      patternAcc.set(pSpec.pattern_id, {
        spec: pSpec,
        sets: 0,
        dates: new Set(),
        exMap: new Map(),
      });
    }

    let pushSets = 0;
    let pullSets = 0;
    let compPushSets = 0;
    let compPullSets = 0;
    let lowerTotalSets = 0;
    let compoundSetsTotal = 0;
    let unilateralSetsTotal = 0;

    let totalValidSets = 0;
    let weightedEligibleSets = 0;
    let loggedWeightSets = 0;
    let bwUnweightedSets = 0;
    let rpePresentSets = 0;
    const rpeValues = [];
    let compWithRpe = 0;
    let compAtFailure = 0;
    let lowRep1_5 = 0;
    let hypRep6_15 = 0;
    let highRep20Plus = 0;

    let unilateralDoubleCandidates = 0;
    let duplicateProfileSessions = 0;
    let badOrderSessions = 0;

    const sessionAxialLoads = [];
    let highAxialInSessionMax = 0;

    // Recovery tracking across consecutive sessions
    let sameMuscleMinRecHrs = null;
    let sameMuscleLt36h = 0;
    let sameMuscleLt48h = 0;
    let prevSessionFracState = null;

    // System detection counters
    let sessFullBody = 0;
    let sessUpperOnly = 0;
    let sessLowerOnly = 0;
    let sessPushOnly = 0;
    let sessPullOnly = 0;
    let sessPushWithLegs = 0;
    let sessPullWithLegs = 0;
    let sessArnoldSig = 0;
    let sessSinglePartFocus = 0;
    let hasLowPowerGroup = false;
    let hasHighHypGroup = false;

    const monthlyMap = new Map();
    const exSessionPoints = new Map();
    const exMetaById = new Map();

    // Concrete patient evidence accumulators for dynamic, database-specific recommendations
    const badOrderPairCounts = new Map();
    const duplicatePairCounts = new Map();
    const lt36hOverlapCounts = new Map();
    const lt48hOverlapCounts = new Map();
    const unilateralCandidateNames = new Set();
    const musclePeakDetailMap = new Map();
    let maxAxialSessionDetail = null;
    const axialFreeRowNames = new Set();
    const axialLegLiftNames = new Set();

    let measurementIndex = 0;
    let measuredKg = null;
    for (const s of scopedSessions) {
      while (!isTemplateDryRun && measurementIndex < index.measurements.length
        && index.measurements[measurementIndex].atSec <= s.startSec) {
        const point = index.measurements[measurementIndex++];
        if (point.atSec && Number(point.weight) > 0) measuredKg = Number(point.weight);
      }
      if (!isTemplateDryRun && s.month !== "?") {
        if (!monthlyMap.has(s.month)) {
          monthlyMap.set(s.month, { month: s.month, sessions: 0, durations: [], workingSets: 0, prs: 0 });
        }
        const mm = monthlyMap.get(s.month);
        mm.sessions += 1;
        if (s.durMin !== null) mm.durations.push(s.durMin);
        mm.workingSets += s.workingSets;
      }

      const sessDirect = new Map();
      const sessFrac = new Map();
      const sessProfileExNames = new Map();
      const sessProfileExList = new Map();
      const sessMuscleExSummary = new Map();
      let sessAxialLoad = 0;
      const highAxialExInSession = new Set();
      const sessAxialLifts = [];

      // Composition flags for ETAP 2 detection_signature
      let hasLowerCompOrMajor = 0;
      let lowerSetsInSess = 0;
      let hasUpperCompPush = 0;
      let hasUpperCompPull = 0;
      let upperPushSetsInSess = 0;
      let upperPullSetsInSess = 0;
      let upperCompCount = 0;
      let kneeDomInSess = 0;
      let hingeInSess = 0;
      const sessCompReps = [];
      let sessHasBadOrder = false;

      const sFracDir = (m) => sessFrac.get(m) || 0;

      s.exercises.forEach((ex, exIdx) => {
        const wLen = ex.workSets.length;
        if (!wLen || ex.cls.isNonStrength) return;

        exMetaById.set(ex.eid, { eid: ex.eid, name: ex.name, cls: ex.cls });
        const cat = catMap.get(ex.cls.categoryId) || {};
        const axialW = ex.cls.axialScore;
        sessAxialLoad += wLen * axialW;
        if (axialW >= 4) {
          highAxialExInSession.add(ex.eid);
          sessAxialLifts.push({ name: ex.name, catId: ex.cls.categoryId });
          if (ex.cls.categoryId === "horizontal_row_axial") axialFreeRowNames.add(ex.name);
          if (ex.cls.primaryPatternId === "knee_dominant" || ex.cls.primaryPatternId === "hip_hinge") axialLegLiftNames.add(ex.name);
        }

        totalValidSets += wLen;
        if (ex.cls.isCompound) compoundSetsTotal += wLen;
        if (ex.cls.isUnilateral) unilateralSetsTotal += wLen;
        if (ex.cls.region === "lower") {
          lowerTotalSets += wLen;
          lowerSetsInSess += wLen;
        }
        if (ex.cls.pushOrPull === "push") {
          pushSets += wLen;
          upperPushSetsInSess += wLen;
          if (ex.cls.isCompound) compPushSets += wLen;
        } else if (ex.cls.pushOrPull === "pull") {
          pullSets += wLen;
          upperPullSetsInSess += wLen;
          if (ex.cls.isCompound) compPullSets += wLen;
        }

        if (ex.cls.primaryPatternId === "horizontal_push" || ex.cls.primaryPatternId === "vertical_push") {
          hasUpperCompPush += wLen;
          upperCompCount += wLen;
        }
        if (ex.cls.primaryPatternId === "horizontal_pull" || ex.cls.primaryPatternId === "vertical_pull") {
          hasUpperCompPull += wLen;
          upperCompCount += wLen;
        }
        if (ex.cls.primaryPatternId === "knee_dominant") {
          kneeDomInSess += wLen;
          hasLowerCompOrMajor += wLen;
        }
        if (ex.cls.primaryPatternId === "hip_hinge") {
          hingeInSess += wLen;
          hasLowerCompOrMajor += wLen;
        }

        // Unilateral L/P double-logged candidate detection (avoid Strive count_double_volume which marks 2-dumbbell weight multipliers)
        const notesJoined = ex.notes.join(" ");
        if ((ex.cls.isUnilateral || UNILATERAL_NOTE_RE.test(notesJoined)) && wLen >= 6 && wLen % 2 === 0) {
          unilateralDoubleCandidates += 1;
          unilateralCandidateNames.add(ex.name);
        }

        // Patterns accumulation
        const exWarmCount = ex.setsRaw.filter((st) => st.isWarmup || st.isHiddenWarmup).length;
        for (const pId of ex.cls.patternIds) {
          const pa = patternAcc.get(pId);
          if (pa) {
            pa.sets += wLen;
            if (s.date !== "?") pa.dates.add(s.date);
            if (!pa.exMap.has(ex.eid)) {
              pa.exMap.set(ex.eid, { eid: ex.eid, name: ex.name, sets: 0, sessions: 0, warmups: 0 });
            }
            const pe = pa.exMap.get(ex.eid);
            pe.sets += wLen;
            pe.sessions += 1;
            pe.warmups += exWarmCount;
          }
        }

        // Fractional muscle volume: 1.0 direct, 0.5 synergist
        for (const mId of cat.direct_muscles_1_0 || []) {
          const ma = muscleAcc.get(mId);
          if (ma) {
            ma.directSets += wLen * 1.0;
            if (s.date !== "?") {
              ma.directDates.add(s.date);
              ma.fracDates.add(s.date);
            }
          }
          sessDirect.set(mId, (sessDirect.get(mId) || 0) + wLen * 1.0);
          sessFrac.set(mId, (sessFrac.get(mId) || 0) + wLen * 1.0);
          if (!sessMuscleExSummary.has(mId)) sessMuscleExSummary.set(mId, []);
          sessMuscleExSummary.get(mId).push({ name: ex.name, sets: wLen });
        }
        for (const mId of cat.synergist_muscles_0_5 || []) {
          const ma = muscleAcc.get(mId);
          if (ma) {
            ma.synergistSets += wLen * 0.5;
            if (s.date !== "?") ma.fracDates.add(s.date);
          }
          sessFrac.set(mId, (sessFrac.get(mId) || 0) + wLen * 0.5);
        }

        // Profile tracking (duplicate resistance angle inside same session)
        if (!sessProfileExNames.has(ex.cls.resistanceProfile)) {
          sessProfileExNames.set(ex.cls.resistanceProfile, new Set());
          sessProfileExList.set(ex.cls.resistanceProfile, new Map());
        }
        sessProfileExNames.get(ex.cls.resistanceProfile).add(ex.eid);
        sessProfileExList.get(ex.cls.resistanceProfile).set(ex.eid, ex.name);

        // Set-level intensity, RPE, rep ranges, weight logging
        for (const ws of ex.workSets) {
          const hasW = ws.weight !== null && ws.weight > 0;
          if (ex.cls.isBodyweightDom) {
            if (!hasW) bwUnweightedSets += 1;
          } else {
            weightedEligibleSets += 1;
            if (hasW) loggedWeightSets += 1;
          }

          if (ws.rpe !== null) {
            rpePresentSets += 1;
            rpeValues.push(ws.rpe);
            if (ex.cls.isCompound) {
              compWithRpe += 1;
              if (ws.rpe >= 9.5) compAtFailure += 1;
            }
          }

          if (ws.reps >= 1 && ws.reps <= 5) lowRep1_5 += 1;
          else if (ws.reps >= 6 && ws.reps <= 15) hypRep6_15 += 1;
          else if (ws.reps >= 20) highRep20Plus += 1;

          if (ex.cls.isCompound && ws.reps > 0) sessCompReps.push(ws.reps);
        }

        // Check exercise order (core or single-joint isolation before heavy/same-muscle compound)
        if (ex.cls.primaryPatternId === "core_anti_rotation") {
          const laterHeavy = s.exercises.slice(exIdx + 1).find((later) => later.workSets.length > 0 && later.cls.axialScore >= 4);
          if (laterHeavy) {
            sessHasBadOrder = true;
            const pk = `${ex.name}|||${laterHeavy.name}`;
            const cur = badOrderPairCounts.get(pk) || { first: ex.name, second: laterHeavy.name, count: 0 };
            cur.count += 1;
            badOrderPairCounts.set(pk, cur);
          }
        } else if (!ex.cls.isUnclassifiedFallback && !ex.cls.isCompound && ex.cls.primaryPatternId !== "joint_health_isolation") {
          const laterConflict = s.exercises.slice(exIdx + 1).find((later) => {
            if (!later.workSets.length || !later.cls.isCompound) return false;
            const primeHit = later.cls.directMuscles.some((dm) => ex.cls.directMuscles.includes(dm));
            const keySynergistPreExhaust =
              (ex.cls.directMuscles.includes("triceps") && later.cls.pushOrPull === "push") ||
              (ex.cls.directMuscles.includes("biceps") && later.cls.pushOrPull === "pull");
            return primeHit || keySynergistPreExhaust;
          });
          if (laterConflict) {
            sessHasBadOrder = true;
            const pk = `${ex.name}|||${laterConflict.name}`;
            const cur = badOrderPairCounts.get(pk) || { first: ex.name, second: laterConflict.name, count: 0 };
            cur.count += 1;
            badOrderPairCounts.set(pk, cur);
          }
        }

        // Per-exercise point extraction
        const category = index.exMap.get(ex.eid)?.category;
        const point = sessionMetric(ex.workSets, ex.cls, category, measuredKg);
        const rpeAvg = ex.workSets.some((ws) => ws.rpe !== null)
          ? mean(ex.workSets.filter((ws) => ws.rpe !== null).map((ws) => ws.rpe))
          : null;

        // Rep drop across equal-weight sets
        let repDropPct = null;
        if (ex.workSets.length >= 2) {
          const s1 = ex.workSets[0];
          const sl = ex.workSets[ex.workSets.length - 1];
          if ((s1.weight || 0) === (sl.weight || 0) && s1.reps > 0) {
            repDropPct = ((s1.reps - sl.reps) / s1.reps) * 100;
          }
        }

        if (!exSessionPoints.has(ex.eid)) exSessionPoints.set(ex.eid, []);
        exSessionPoints.get(ex.eid).push({
          ts: s.startSec,
          date: s.date,
          routine: s.name,
          isDeload: ex.isDeload,
          afterGap: comebackSessionIds.has(s.id),
          ...point,
          s1Reps: ex.workSets[0].reps,
          avgRpe: rpeAvg !== null ? roundTo(rpeAvg, 2) : null,
          repDropPct: repDropPct !== null ? roundTo(repDropPct, 1) : null,
          midWeightDrop: ex.workSets.some((ws, idx) => idx > 0 && ws.weight !== null && ex.workSets[0].weight !== null && ws.weight < ex.workSets[0].weight),
          workingSets: wLen,
          setsSummary: ex.workSets.map((ws) => `${ws.weight === null ? "BW" : fmtNum(ws.weight)}x${ws.reps}`).join(", "),
          notes: ex.notes,
          otherGym: OTHER_GYM_RE.test(notesJoined),
        });
      });

      // Update per-session muscle peaks
      for (const [mId, cnt] of sessDirect.entries()) {
        const ma = muscleAcc.get(mId);
        if (ma && cnt > ma.maxDirectSession) {
          ma.maxDirectSession = cnt;
          const sumItems = sessMuscleExSummary.get(mId) || [];
          musclePeakDetailMap.set(mId, {
            sets: cnt,
            routine: s.name,
            date: s.date,
            summary: sumItems.map((x) => `${x.name} (${x.sets}s)`).join(" + "),
          });
        }
      }
      for (const [mId, cnt] of sessFrac.entries()) {
        const ma = muscleAcc.get(mId);
        if (ma && cnt > ma.maxFracSession) ma.maxFracSession = cnt;
      }

      // Inter-session same-muscle recovery check (<36h and <48h)
      if (s.startSec && prevSessionFracState && prevSessionFracState.ts) {
        const hrs = (s.startSec - prevSessionFracState.ts) / 3600;
        if (hrs >= 4.0) {
          const overlapMuscles = [];
          for (const [mId, currDir] of sessDirect.entries()) {
            const prevFrac = prevSessionFracState.frac.get(mId) || 0;
            const prevDir = prevSessionFracState.dir.get(mId) || 0;
            const currFrac = sessFrac.get(mId) || 0;
            if ((prevFrac >= 1.5 && currDir >= 1.0) || (prevDir >= 1.0 && currFrac >= 1.5)) {
              const mName = muscleMetaMap.get(mId) ? muscleMetaMap.get(mId).name_pl : mId;
              overlapMuscles.push(mName);
            }
          }
          if (overlapMuscles.length) {
            if (sameMuscleMinRecHrs === null || hrs < sameMuscleMinRecHrs) sameMuscleMinRecHrs = hrs;
            if (hrs < 36.0) {
              sameMuscleLt36h += 1;
              const k36 = `${overlapMuscles[0]} (${prevSessionFracState.name} → ${s.name})`;
              lt36hOverlapCounts.set(k36, (lt36hOverlapCounts.get(k36) || 0) + 1);
            }
            if (hrs < 48.0) {
              sameMuscleLt48h += 1;
              const k48 = `${overlapMuscles[0]} (${prevSessionFracState.name} → ${s.name})`;
              lt48hOverlapCounts.set(k48, (lt48hOverlapCounts.get(k48) || 0) + 1);
            }
          }
        }
      }
      if (s.startSec) {
        prevSessionFracState = { ts: s.startSec, name: s.name, dir: sessDirect, frac: sessFrac };
      }

      if (sessHasBadOrder) badOrderSessions += 1;
      let sessHasDupProfile = false;
      for (const nameMap of sessProfileExList.values()) {
        if (nameMap.size >= 2) {
          sessHasDupProfile = true;
          const names = Array.from(nameMap.values()).slice(0, 2).sort();
          const dpKey = `${names[0]} + ${names[1]}`;
          duplicatePairCounts.set(dpKey, (duplicatePairCounts.get(dpKey) || 0) + 1);
        }
      }
      if (sessHasDupProfile) duplicateProfileSessions += 1;

      sessionAxialLoads.push(sessAxialLoad);
      if (highAxialExInSession.size > highAxialInSessionMax) highAxialInSessionMax = highAxialExInSession.size;
      if (sessAxialLifts.length && (!maxAxialSessionDetail || sessAxialLoad > maxAxialSessionDetail.load)) {
        maxAxialSessionDetail = {
          load: sessAxialLoad,
          date: s.date,
          routine: s.name,
          lifts: sessAxialLifts.map((l) => l.name),
        };
      }

      // Classify individual session pattern for ETAP 2 detection_signature
      const upperTotal = upperPushSetsInSess + upperPullSetsInSess;
      if (hasLowerCompOrMajor > 0 && (upperPushSetsInSess > 0 || upperPullSetsInSess > 0)) {
        sessFullBody += 1;
      }
      if (hasLowerCompOrMajor === 0 && lowerSetsInSess === 0 && upperPushSetsInSess > 0 && upperPullSetsInSess > 0) {
        sessUpperOnly += 1;
      }
      if (lowerSetsInSess >= 2 && upperCompCount === 0) {
        sessLowerOnly += 1;
      }
      if (upperTotal > 0 && upperPushSetsInSess / upperTotal >= 0.6 && hasUpperCompPull === 0 && hasLowerCompOrMajor < 2) {
        sessPushOnly += 1;
      }
      if (upperTotal > 0 && upperPullSetsInSess / upperTotal >= 0.6 && hasUpperCompPush === 0 && hasLowerCompOrMajor < 2) {
        sessPullOnly += 1;
      }
      if (upperPushSetsInSess > 0 && kneeDomInSess >= 2 && hasUpperCompPull === 0) {
        sessPushWithLegs += 1;
      }
      if (upperPullSetsInSess > 0 && (hingeInSess >= 2 || (sessDirect.get("hamstrings") || 0) >= 2) && hasUpperCompPush === 0) {
        sessPullWithLegs += 1;
      }

      const arnoldChestBack = (sessDirect.get("chest") || 0) >= 2 && (sessDirect.get("lats_upper_back") || 0) >= 2 && lowerSetsInSess <= 1;
      const arnoldDeltsArms = ((sFracDir("front_delts") + (sessDirect.get("side_delts") || 0)) >= 2) && ((sessDirect.get("biceps") || 0) + (sessDirect.get("triceps") || 0) >= 2) && (sessDirect.get("chest") || 0) === 0 && (sessDirect.get("lats_upper_back") || 0) === 0 && lowerSetsInSess <= 1;
      if (arnoldChestBack || arnoldDeltsArms || (lowerSetsInSess >= 2 && upperCompCount === 0)) {
        sessArnoldSig += 1;
      }

      const majorMusclesInSess = Array.from(sessDirect.entries()).filter(([k]) => k !== "abs_core" && k !== "erector_spinae");
      const sortedMuscles = majorMusclesInSess.sort((a, b) => b[1] - a[1]);
      const topTwoSum = sortedMuscles.slice(0, 2).reduce((a, b) => a + b[1], 0);
      if (sortedMuscles.length <= 2 || (s.workingSets >= 6 && topTwoSum / Math.max(1, s.workingSets) >= 0.8)) {
        sessSinglePartFocus += 1;
      }

      if (sessCompReps.length >= 2) {
        const medComp = median(sessCompReps);
        if (medComp <= 6.0) hasLowPowerGroup = true;
        if (medComp >= 9.0) hasHighHypGroup = true;
      }
    }

    // Never attribute records from another routine (or from real history
    // during a simulation) just because their calendar dates overlap.
    if (!isTemplateDryRun && hasData && index.prs.length) {
      const sessionById = new Map(scopedSessions.map(s => [s.id, s]));
      const sessionByExerciseLog = new Map();
      for (const s of scopedSessions) {
        for (const ex of s.exercises) {
          if (ex.logId && ex.workSets.length) sessionByExerciseLog.set(ex.logId, s);
        }
      }
      for (const pr of index.prs) {
        if (pr.routine_log_id == null && pr.routine_exercise_log_id == null) continue;
        const s = pr.routine_log_id != null
          ? sessionById.get(String(pr.routine_log_id))
          : sessionByExerciseLog.get(String(pr.routine_exercise_log_id));
        if (!s || !monthlyMap.has(s.month)) continue;
        if (!s.exercises.some(ex => ex.workSets.length && ex.eid === String(pr.exercise_id)
          && (pr.routine_exercise_log_id == null || ex.logId === String(pr.routine_exercise_log_id)))) continue;
        monthlyMap.get(s.month).prs++;
      }
    }

    const start = dateFrom || scopedSessions.find(s => s.startSec)?.date;
    const end = dateTo || fmtDate(lastSec);
    const monthly = Array.from(monthlyMap.values())
      .sort((a, b) => a.month.localeCompare(b.month))
      .map(m => {
        const first = m.month + "-01";
        const [year, month] = m.month.split("-").map(Number);
        const last = fmtDate(new Date(year, month, 0, 12).getTime() / 1000);
        const from = start > first ? start : first;
        const to = end < last ? end : last;
        const coveredDays = dayCount(from, to);
        return {
          month: m.month, dateFrom: from, dateTo: to, coveredDays,
          partial: first !== from || last !== to,
          sessions: m.sessions,
          perWeek: roundTo(m.sessions * 7 / coveredDays, 1),
          medianDur: m.durations.length ? roundTo(median(m.durations), 1) : null,
          workingSets: m.workingSets,
          avgSets: roundTo(m.workingSets / m.sessions, 1),
          prs: m.prs,
        };
      });

    // Build per_exercise_metrics & UI exercise rows
    const endEvalTs = lastSec || Math.floor(Date.now() / 1000);
    const tooShortPeriod = isTemplateDryRun || rawSpanDays < 21 || scopedSessions.length < 4;
    const statusCounts = { PROGRES: 0, STAGNACJA: 0, REGRES: 0, "MAŁO DANYCH": 0 };
    const exercises = [];
    const perExerciseMetrics = {};

    for (const [eid, pts] of exSessionPoints.entries()) {
      pts.sort((a, b) => a.ts - b.ts);
      const exObj = index.exMap.get(eid) || {};
      const ename = exLabel(index.exMap, eid);
      const cls = classifyExercise(exObj, catMap);
      const totalSets = pts.reduce((acc, p) => acc + p.workingSets, 0);

      // One unit for every point, including both comparison blocks. Mixed
      // or unknown loads remain inspectable but cannot support a percentage.
      const metricType = pts.every(p => p.metricType === pts[0].metricType) ? pts[0].metricType : "unknown";
      const metricUnit = metricType === "reps" ? "powt." : metricType === "e1rm" ? "kg e1RM" : "—";
      const measurable = metricType !== "unknown";
      const trendEligible = measurable && !isTemplateDryRun;
      const normalizedVal = p => p.metric;

      const validPts = pts.filter((p) => !p.isDeload && !p.afterGap);
      const tPts = validPts.length >= 2 ? validPts : pts.filter((p) => !p.isDeload);
      const evalPts = tPts.length ? tPts : pts;
      const nonDeloadPts = pts.filter((p) => !p.isDeload);
      const peakPool = nonDeloadPts.length ? nonDeloadPts : pts;

      const firstPt = evalPts[0];
      const lastPt = evalPts[evalPts.length - 1];
      const peakPt = peakPool.reduce((best, p) => (p.metric > best.metric || (p.metric === best.metric && p.topWeight > best.topWeight) ? p : best), peakPool[0]);

      const e1rmSlope4w = trendEligible && metricType === "e1rm"
        ? computeOlsSlopePctPerWeek(pts, endEvalTs, 28, 2, 10, normalizedVal) : null;
      const e1rmSlope8w = trendEligible && metricType === "e1rm"
        ? computeOlsSlopePctPerWeek(pts, endEvalTs, 56, 3, 21, normalizedVal) : null;
      const volSlope4w = trendEligible && metricType === "e1rm"
        ? computeOlsSlopePctPerWeek(pts, endEvalTs, 28, 2, 10, p => p.volumeLoad) : null;

      // RPE trend over last 4w when top weight stays within +-2.5%
      let rpeTrend4w = null;
      const rpePts = evalPts.filter((p) => p.ts >= endEvalTs - 28 * 86400 && p.avgRpe !== null);
      if (trendEligible && rpePts.length >= 2) {
        const recRpe = rpePts.filter((p) => p.ts >= endEvalTs - 14 * 86400);
        const oldRpe = rpePts.filter((p) => p.ts < endEvalTs - 14 * 86400);
        if (recRpe.length && oldRpe.length) {
          const wRec = mean(recRpe.map((p) => p.topWeight));
          const wOld = mean(oldRpe.map((p) => p.topWeight));
          if (wOld === 0 || Math.abs(wRec - wOld) / Math.max(1, wOld) <= 0.025) {
            rpeTrend4w = roundTo(mean(recRpe.map((p) => p.avgRpe)) - mean(oldRpe.map((p) => p.avgRpe)), 2);
          }
        }
      }

      // Window half-vs-half fallback delta
      let recentW = evalPts;
      let prevW = [];
      if (evalPts.length >= 6) {
        recentW = evalPts.slice(-3);
        prevW = evalPts.slice(-6, -3);
      } else if (evalPts.length >= 4) {
        recentW = evalPts.slice(-2);
        prevW = evalPts.slice(-4, -2);
      } else if (evalPts.length >= 2) {
        recentW = evalPts.slice(-1);
        prevW = evalPts.slice(0, evalPts.length - 1);
      }

      let deltaPct = null;
      if (trendEligible && prevW.length) {
        const avgRec = mean(recentW.map(normalizedVal));
        const avgPrev = mean(prevW.map(normalizedVal));
        if (avgPrev > 0) deltaPct = roundTo(((avgRec - avgPrev) / avgPrev) * 100, 1);
      }
      const startToEndPct = trendEligible && normalizedVal(firstPt) > 0 && pts.length >= 2
        ? roundTo(((normalizedVal(lastPt) - normalizedVal(firstPt)) / normalizedVal(firstPt)) * 100, 1)
        : null;

      let status = "MAŁO DANYCH";
      let usedSlope = false;
      let slopeOrDelta = deltaPct;
      if (!tooShortPeriod && evalPts.length >= 2) {
        if (e1rmSlope4w !== null) {
          usedSlope = true;
          slopeOrDelta = e1rmSlope4w;
          if (e1rmSlope4w >= 1.25 || (volSlope4w !== null && volSlope4w >= 2.5 && e1rmSlope4w > -0.75)) status = "PROGRES";
          else if (e1rmSlope4w <= -1.5 && recentGaps4w === 0) status = "REGRES";
          else status = "STAGNACJA";
        } else if (e1rmSlope8w !== null) {
          usedSlope = true;
          slopeOrDelta = e1rmSlope8w;
          if (e1rmSlope8w >= 1.0) status = "PROGRES";
          else if (e1rmSlope8w <= -1.5 && recentGaps8w === 0) status = "REGRES";
          else status = "STAGNACJA";
        } else if (evalPts.length >= 3 && deltaPct !== null) {
          if (deltaPct >= 2.0) status = "PROGRES";
          else if (deltaPct <= -3.5 && recentGaps4w === 0) status = "REGRES";
          else status = "STAGNACJA";
        }
      }
      statusCounts[status] += 1;

      const timerObj = index.timerByOwner.get(eid);
      const timerSec = timerObj && timerObj.seconds !== null ? Number(timerObj.seconds) : index.defaultTimerSec;
      const timerIsDefault = !timerObj;

      const drops = evalPts.slice(-4).map((p) => p.repDropPct).filter((v) => v !== null);
      const avgDrop = drops.length ? roundTo(mean(drops), 1) : null;
      const recS1Reps = mean(evalPts.slice(-3).map((p) => p.s1Reps));
      const midDrops = evalPts.slice(-4).filter((p) => p.midWeightDrop).length;
      const otherGymRec = evalPts.slice(-3).some((p) => p.otherGym);

      const nonDeloadLast = evalPts[evalPts.length - 1] || lastPt;

      perExerciseMetrics[eid] = {
        sessions_count: pts.length,
        is_compound: cls.isCompound,
        is_bodyweight_dominant: cls.isBodyweightDom,
        last_top_weight_kg: nonDeloadLast ? nonDeloadLast.topWeight : 0,
        last_top_reps: nonDeloadLast ? nonDeloadLast.topReps : 0,
        rest_timer_sec: timerSec,
        e1rm_per_session: pts,
        e1rm_slope_4w: e1rmSlope4w,
        e1rm_slope_8w: e1rmSlope8w,
        volume_load_slope_4w: volSlope4w,
        rpe_trend_4w: rpeTrend4w,
        rep_drop_across_sets_pct: avgDrop,
      };

      exercises.push({
        eid,
        name: ename,
        primaryBp: cls.primaryBp,
        buckets: [muscleMetaMap.get(cls.primaryBp)?.name_pl || "Nieprzypisane"],
        categoryId: cls.categoryId,
        pattern: cls.primaryPatternId,
        axialScore: cls.axialScore,
        sfrScore: cls.sfrScore,
        isCompound: cls.isCompound,
        isUnilateral: cls.isUnilateral,
        isBodyweight: cls.isBodyweightDom,
        sessionsCount: pts.length,
        totalSets,
        setsPerWeek: roundTo(totalSets / effectiveWeeks, 1),
        status,
        deltaPct,
        e1rmSlope4w,
        e1rmSlope8w,
        volumeLoadSlope4w: volSlope4w,
        rpeTrend4w,
        startToEndPct,
        metricType, metricUnit,
        firstWeight: firstPt.topWeight,
        firstReps: firstPt.topReps,
        firstDate: firstPt.date,
        peakMetric: measurable ? peakPt.metric : null,
        peakWeight: peakPt.topWeight,
        peakReps: peakPt.topReps,
        peakDate: peakPt.date,
        lastWeight: lastPt.topWeight,
        lastReps: lastPt.topReps,
        lastDate: lastPt.date,
        avgMetric: measurable ? roundTo(mean(evalPts.map(normalizedVal)), 2) : null,
        timerSec,
        timerStr: fmtSec(timerSec),
        timerIsDefault,
        avgRepDropPct: avgDrop,
        advice: "",
        _adviceCtx: {
          status,
          cls,
          recS1Reps,
          avgDrop,
          midDrops,
          timerSec,
          otherGymRec,
          slopeOrDelta,
          usedSlope,
        },
        history: pts,
      });
    }

    exercises.sort((a, b) => b.totalSets - a.totalSets || a.name.localeCompare(b.name));

    // Finalize per_muscle_metrics with fractional volume & per-muscle e1RM slopes
    const perMuscleMetrics = {};
    const muscleAvgPerExpMap = new Map();
    const volume = [];

    for (const [mId, acc] of muscleAcc.entries()) {
      const mSpec = acc.spec;
      const wDir = roundTo(acc.directSets / effectiveWeeks, 2);
      const wSyn = roundTo(acc.synergistSets / effectiveWeeks, 2);
      const wFrac = roundTo(wDir + wSyn, 1);
      const dFreq = roundTo(acc.directDates.size / effectiveWeeks, 2);
      const fFreq = roundTo(acc.fracDates.size / effectiveWeeks, 2);
      if (acc.fracDates.size > 0) {
        muscleAvgPerExpMap.set(mId, roundTo((acc.directSets + acc.synergistSets) / acc.fracDates.size, 1));
      }

      let zoneCode = "BELOW_MV";
      let zoneLabel = "Brak";
      if (wFrac > 0 || mSpec.mv_sets > 0) {
        if (wFrac < mSpec.mv_sets) {
          zoneCode = "BELOW_MV";
          zoneLabel = wFrac === 0 ? "Brak" : `Poniżej MV (<${mSpec.mv_sets})`;
        } else if (wFrac < mSpec.mev_sets) {
          zoneCode = "MV_MAINTENANCE";
          zoneLabel = `MV–MEV (${mSpec.mv_sets}–${mSpec.mev_sets})`;
        } else if (wFrac <= mSpec.mav_sets_max) {
          zoneCode = wFrac >= (mSpec.mav_sets_min + mSpec.mav_sets_max) / 2 ? "UPPER_MAV" : "MEV_TO_MAV";
          zoneLabel = wFrac >= mSpec.mav_sets_min ? "Zakres MAV" : "Umiarkowana (MEV)";
        } else if (wFrac <= mSpec.mrv_sets) {
          zoneCode = "UPPER_MAV";
          zoneLabel = "MAV–MRV";
        } else {
          zoneCode = "ABOVE_MRV";
          zoneLabel = `Powyżej MRV (>${mSpec.mrv_sets})`;
        }
      }

      // Weighted mean slope across exercises directly hitting this muscle
      let wSlope4 = 0, wWeight4 = 0;
      let wSlope8 = 0, wWeight8 = 0;
      for (const e of exercises) {
        const meta = exMetaById.get(e.eid);
        if (!meta || !meta.cls.directMuscles.includes(mId)) continue;
        if (e.e1rmSlope4w !== null) {
          wSlope4 += e.e1rmSlope4w * e.totalSets;
          wWeight4 += e.totalSets;
        }
        if (e.e1rmSlope8w !== null) {
          wSlope8 += e.e1rmSlope8w * e.totalSets;
          wWeight8 += e.totalSets;
        }
      }
      const mSlope4 = wWeight4 > 0 ? roundTo(wSlope4 / wWeight4, 2) : null;
      const mSlope8 = wWeight8 > 0 ? roundTo(wSlope8 / wWeight8, 2) : null;

      perMuscleMetrics[mId] = {
        weekly_sets_direct: wDir,
        weekly_sets_synergist: wSyn,
        weekly_sets_fractional: wFrac,
        direct_frequency_per_week: dFreq,
        fractional_frequency_per_week: fFreq,
        max_direct_sets_per_session: roundTo(acc.maxDirectSession, 1),
        max_fractional_sets_per_session: roundTo(acc.maxFracSession, 1),
        volume_zone_fractional: zoneCode,
        has_apparent_undervolume_compensated_by_synergy: wDir < mSpec.mev_sets && wFrac >= mSpec.mev_sets,
        muscle_e1rm_slope_4w_pct: mSlope4,
        muscle_e1rm_slope_8w_pct: mSlope8,
      };

      volume.push({
        muscleId: mId,
        bucket: mSpec.name_pl,
        directSets: roundTo(acc.directSets, 1),
        synergistSets: roundTo(acc.synergistSets, 1),
        totalSets: roundTo(acc.directSets + acc.synergistSets, 1),
        directPerWeek: roundTo(wDir, 1),
        synergistPerWeek: roundTo(wSyn, 1),
        perWeek: roundTo(wFrac, 1),
        freqPerWeek: roundTo(fFreq, 1),
        maxDirectPerSession: roundTo(acc.maxDirectSession, 1),
        mv: mSpec.mv_sets,
        mev: mSpec.mev_sets,
        mavMin: mSpec.mav_sets_min,
        mavMax: mSpec.mav_sets_max,
        mrv: mSpec.mrv_sets,
        zoneCode,
        zone: zoneLabel,
      });
    }

    // Build 10-pattern audit table
    const mandatoryMinOpt = volCal.tier === "2D" ? 2.5 : (volCal.tier === "3D" ? 3.5 : 4);
    const patternAudit = tax.patterns.map((pSpec) => {
      const pa = patternAcc.get(pSpec.pattern_id);
      const total = pa ? pa.sets : 0;
      const perWeek = roundTo(total / effectiveWeeks, 1);
      const freqPerWeek = roundTo((pa ? pa.dates.size : 0) / effectiveWeeks, 1);
      let zone = "Brak";
      if (total > 0) {
        if (pSpec.tier === "mandatory_primary") {
          zone = perWeek < mandatoryMinOpt ? "Niska" : perWeek <= 18 ? "W zakresie modelu" : "Wysoka";
        } else if (pSpec.tier === "auxiliary_hypertrophy") {
          zone = perWeek < 2 ? "Niska" : perWeek <= 18 ? "W zakresie modelu" : "Wysoka";
        } else {
          zone = perWeek < 2 ? "Niska" : perWeek <= 14 ? "W zakresie modelu" : "Wysoka";
        }
      }
      const breakdown = pa
        ? Array.from(pa.exMap.values()).sort((a, b) => b.sets - a.sets || a.name.localeCompare(b.name))
        : [];
      return {
        patternId: pSpec.pattern_id,
        pattern: pSpec.name_pl,
        tier: pSpec.tier,
        totalSets: total,
        daysCount: pa ? pa.dates.size : 0,
        effectiveWeeks: roundTo(effectiveWeeks, 2),
        perWeek,
        freqPerWeek,
        zone,
        breakdown,
      };
    });

    const missingMainNames = patternAudit
      .filter((p) => p.tier === "mandatory_primary" && p.totalSets === 0)
      .map((p) => p.pattern);
    const missingJointNames = [];
    if (perMuscleMetrics.rear_delts.weekly_sets_direct === 0) missingJointNames.push("Tył barku");
    if (perMuscleMetrics.calves.weekly_sets_direct === 0) missingJointNames.push("Łydki");
    if (perMuscleMetrics.abs_core.weekly_sets_direct === 0) missingJointNames.push("Core / Brzuch");

    const coveredMainPatternsCount = 6 - missingMainNames.length;
    const durs = scopedSessions.map((s) => s.durMin).filter((v) => v !== null);
    const medDurMin = durs.length ? roundTo(median(durs), 1) : null;
    const densities = scopedSessions
      .filter((s) => s.durMin !== null && s.durMin >= 15)
      .map((s) => s.workingSets / (s.durMin / 60));
    const sessionDensity = densities.length ? roundTo(median(densities), 1) : null;

    const distinctExCount = exercises.length;
    const lowRepeatCount = exercises.filter((e) => e.sessionsCount <= 2).length;
    const repeatabilityIndex = distinctExCount > 0 ? roundTo(1.0 - lowRepeatCount / distinctExCount, 2) : 1.0;

    // Missing denominators leave the ratio undefined. Preserve one-sided
    // volume as separate evidence without inventing a numeric imbalance.
    const ratio = (num, den) => den > 0 ? roundTo(num / den, 2) : null;
    const label = (value, num, missing) => value == null ? (num > 0 ? missing : "—") : fmtNum(value) + ":1";
    const muscleSets = id => muscleAcc.get(id).directSets + muscleAcc.get(id).synergistSets;
    const ppRatio = ratio(pushSets, pullSets);
    const compPpRatio = ratio(compPushSets, compPullSets);
    const qhRatio = ratio(muscleSets("quads"), muscleSets("hamstrings"));
    const deltRatio = ratio(muscleSets("front_delts"), muscleSets("rear_delts"));
    const lowerSharePct = totalValidSets > 0 ? Math.round((lowerTotalSets / totalValidSets) * 100) : 0;
    const bwSharePct = totalValidSets > 0 ? roundTo((bwUnweightedSets / totalValidSets) * 100, 1) : 0;

    const nSess = Math.max(1, scopedSessions.length);
    const scopeMetrics = {
      sessions_count: scopedSessions.length,
      raw_span_days: roundTo(rawSpanDays, 1),
      avg_inter_session_gap_days: roundTo(avgGapDays, 2),
      effective_weeks: roundTo(effectiveWeeks, 2),
      real_training_days_per_week: freqPerWeek,
      days_since_last_session: roundTo(daysSinceLastSession, 1),
      max_gap_days: roundTo(maxGapDays, 1),
      gaps_over_10d_count: gapsOver10dCount,
      recent_gaps_4w: recentGaps4w,
      recent_gaps_8w: recentGaps8w,
      gaps_over_14d_count: gapsOver14dCount,
      short_session_recovery_lt_36h_count: shortSessionLt36h,
      same_muscle_min_recovery_hours: sameMuscleMinRecHrs !== null ? roundTo(sameMuscleMinRecHrs, 1) : null,
      same_muscle_lt_36h_violations: sameMuscleLt36h,
      same_muscle_lt_48h_violations: sameMuscleLt48h,
      total_working_sets: totalValidSets,
      avg_working_sets_per_session: roundTo(totalValidSets / nSess, 1),
      max_working_sets_in_single_session: scopedSessions.reduce((mx, s) => Math.max(mx, s.workingSets), 0),
      median_session_duration_min: medDurMin,
      session_density_sets_per_hour: sessionDensity,
      session_axial_fatigue_load_avg: sessionAxialLoads.length ? roundTo(mean(sessionAxialLoads), 1) : 0,
      session_axial_fatigue_load_max: sessionAxialLoads.length ? roundTo(Math.max(...sessionAxialLoads), 1) : 0,
      high_axial_lifts_in_session_max: highAxialInSessionMax,
      exercise_repeatability_index: repeatabilityIndex,
      distinct_exercises_count: distinctExCount,
      compound_sets_share_pct: totalValidSets > 0 ? roundTo((compoundSetsTotal / totalValidSets) * 100, 1) : 0,
      push_sets: pushSets,
      pull_sets: pullSets,
      compound_push_sets: compPushSets,
      compound_pull_sets: compPullSets,
      push_pull_ratio: ppRatio,
      compound_push_pull_ratio: compPpRatio,
      quads_hamstrings_ratio: qhRatio,
      lower_body_volume_share_pct: lowerSharePct,
      covered_main_patterns_count: coveredMainPatternsCount,
      unilateral_volume_share_pct: totalValidSets > 0 ? roundTo((unilateralSetsTotal / totalValidSets) * 100, 1) : 0,
      front_delt_to_rear_delt_ratio: deltRatio,
      set_completion_vs_template_ratio: null,
      last_exercise_truncation_rate: null,
    };

    const hygieneMetrics = {
      weighted_sets_ratio: weightedEligibleSets > 0 ? roundTo(loggedWeightSets / weightedEligibleSets, 2) : 1.0,
      bodyweight_sets_share_pct: bwSharePct,
      is_calisthenics_dominant: bwSharePct >= 65.0 && totalValidSets >= 6,
      rpe_logged_ratio: totalValidSets > 0 ? roundTo(rpePresentSets / totalValidSets, 2) : 0,
      median_rpe: rpeValues.length >= 5 ? roundTo(median(rpeValues), 1) : null,
      compound_sets_at_failure_ratio: compWithRpe >= 5 ? roundTo(compAtFailure / compWithRpe, 2) : null,
      pct_sets_low_rep_1_5: totalValidSets > 0 ? roundTo((lowRep1_5 / totalValidSets) * 100, 1) : 0,
      pct_sets_hypertrophy_6_15: totalValidSets > 0 ? roundTo((hypRep6_15 / totalValidSets) * 100, 1) : 0,
      pct_sets_high_rep_20_plus: totalValidSets > 0 ? roundTo((highRep20Plus / totalValidSets) * 100, 1) : 0,
      outliers_removed_count: outliersRemoved,
      suspect_hidden_warmup_sets_count: suspectHiddenWarmups,
      unilateral_double_logged_candidates_count: unilateralDoubleCandidates,
      duplicate_resistance_profile_sessions_count: duplicateProfileSessions,
      bad_exercise_order_sessions_count: badOrderSessions,
    };

    const systemDetectionMetrics = {
      pct_sessions_full_body: roundTo((sessFullBody / nSess) * 100, 1),
      pct_sessions_upper_only: roundTo((sessUpperOnly / nSess) * 100, 1),
      pct_sessions_lower_only: roundTo((sessLowerOnly / nSess) * 100, 1),
      pct_sessions_push_only: roundTo((sessPushOnly / nSess) * 100, 1),
      pct_sessions_pull_only: roundTo((sessPullOnly / nSess) * 100, 1),
      pct_sessions_push_with_legs: roundTo((sessPushWithLegs / nSess) * 100, 1),
      pct_sessions_pull_with_legs: roundTo((sessPullWithLegs / nSess) * 100, 1),
      pct_sessions_arnold_signature: roundTo((sessArnoldSig / nSess) * 100, 1),
      pct_sessions_single_bodypart_focus: roundTo((sessSinglePartFocus / nSess) * 100, 1),
      has_power_hypertrophy_rep_polarization: hasLowPowerGroup && hasHighHypGroup,
    };

    const muscleGroupsConfigMap = {};
    for (const mSpec of volCal.muscles) muscleGroupsConfigMap[mSpec.muscle_id] = mSpec;

    const evalCtx = {
      scope_metrics: scopeMetrics,
      hygiene_and_intensity_metrics: hygieneMetrics,
      per_muscle_metrics: perMuscleMetrics,
      per_exercise_metrics: perExerciseMetrics,
      system_detection_metrics: systemDetectionMetrics,
      muscle_groups: muscleGroupsConfigMap,
      sessions: scopedSessions,
      detected_system: null,
    };

    const system = detectTrainingSystem(evalCtx);
    evalCtx.detected_system = system;

    // Finalize exercise advice with each primary muscle's MEV/MRV zone context
    for (const ex of exercises) {
      const pm = perMuscleMetrics[ex.primaryBp];
      ex.advice = buildExerciseAdvice({
        ...ex._adviceCtx,
        muscleZone: pm ? pm.volume_zone_fractional : null,
        muscleWeekly: pm ? pm.weekly_sets_fractional : null,
      });
      delete ex._adviceCtx;
    }

    // Format concrete patient evidence strings for rule templates
    const topBadPairs = Array.from(badOrderPairCounts.values()).sort((a, b) => b.count - a.count).slice(0, 2);
    const badOrderExamples = topBadPairs.length
      ? topBadPairs.map((p) => `„${p.first}” przed „${p.second}” (${p.count}×)`).join(", ")
      : "izolacje lub męczący core wykonywane przed bojem złożonym";
    const badOrderFixHint = topBadPairs.length
      ? `Przenieś ćwiczenia izolowane/core (${Array.from(new Set(topBadPairs.map((p) => p.first))).join(", ")}) na koniec sesji — po głównych bojach (${Array.from(new Set(topBadPairs.map((p) => p.second))).join(", ")}).`
      : "Przenieś wszystkie ruchy wielostawowe na pierwszą połowę sesji, a izolacje i brzuch ustaw na sam koniec.";

    const topDupPairs = Array.from(duplicatePairCounts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 2);
    const duplicateProfileExamples = topDupPairs.length
      ? `najczęściej: ${topDupPairs.map(([lbl, cnt]) => `${lbl} (${cnt}×)`).join("; ")}`
      : "dwa warianty o bardzo podobnym torze ruchu w jednym dniu";

    const highAxialPeakExample = maxAxialSessionDetail && maxAxialSessionDetail.lifts.length
      ? ` — szczyt w „${maxAxialSessionDetail.routine}” (${maxAxialSessionDetail.date}): ${maxAxialSessionDetail.lifts.join(" + ")}`
      : "";
    const rowList = Array.from(axialFreeRowNames).slice(0, 2);
    const legList = Array.from(axialLegLiftNames).slice(0, 2);
    let axialSwapSuggestion = "Rozdziel ciężkie boje osiowe na osobne dni (np. A vs B) i zamień część wolnych wariantów na maszyny z podparciem.";
    if (legList.length >= 2 && rowList.length) {
      axialSwapSuggestion = `Rozdziel ${legList.join(" i ")} na osobne dni rotacji oraz rozważ zamianę ${rowList.join(" / ")} na wiosło z podparciem klatki (Chest Supported Row).`;
    } else if (legList.length >= 2) {
      axialSwapSuggestion = `Rozdziel ${legList.join(" i ")} na osobne dni rotacji (np. A vs B) albo zamień jedno z nich na wariant z podparciem (Hack Squat / Leg Press).`;
    } else if (rowList.length) {
      axialSwapSuggestion = `Zamień wolne wiosło (${rowList.join(" / ")}) na wariant z podparciem klatki (Chest Supported Row / wyciąg siedząc), żeby odciążyć lędźwie.`;
    }

    const top36h = Array.from(lt36hOverlapCounts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 2);
    const lt36hOverlapExample = top36h.length ? `; najczęściej: ${top36h.map(([k, c]) => `${k} ${c}×`).join(", ")}` : "";
    const top48h = Array.from(lt48hOverlapCounts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 2);
    const lt48hOverlapExample = top48h.length ? ` — głównie ${top48h.map(([k, c]) => `${k} ${c}×`).join(", ")}` : "";

    const uniArr = Array.from(unilateralCandidateNames).slice(0, 3);
    const unilateralExamples = uniArr.length ? ` (m.in. ${uniArr.join(", ")})` : " (parzysta liczba ≥ 6 serii na sesję)";

    const topIsosForLong = exercises.filter((e) => !e.isCompound).slice(0, 3).map((e) => e.name);
    const topCompForLong = exercises.filter((e) => e.isCompound).slice(0, 2).map((e) => e.name);
    const longSessionDrivers = topIsosForLong.length
      ? ` — najwięcej serii zbierają: ${topIsosForLong.join(", ")}`
      : (topCompForLong.length ? ` — najwięcej serii w: ${topCompForLong.join(", ")}` : "");
    const longSessionFixHint = topIsosForLong.length >= 2
      ? `Jeśli chcesz skrócić trening, sprawdź, czy można przenieść część izolacji (${topIsosForLong.join(", ")}) na inny dzień.`
      : "Jeśli sesje trwają dłużej, niż planujesz, rozważ przeniesienie części ćwiczeń na inny dzień.";

    const evidence = {
      badOrderExamples,
      badOrderFixHint,
      duplicateProfileExamples,
      highAxialPeakExample,
      axialSwapSuggestion,
      lt36hOverlapExample,
      lt48hOverlapExample,
      unilateralExamples,
      longSessionDrivers,
      longSessionFixHint,
      musclePeakDetailMap,
      muscleAvgPerExpMap,
    };

    const { firedFlags, suppressedTraces, engineReady } = evaluateRuleMatrix(
      evalCtx,
      muscleMetaMap,
      exMetaById,
      missingMainNames,
      missingJointNames,
      isTemplateDryRun,
      rotationSummary,
      evidence
    );

    const splitMismatchFlag = firedFlags.find((f) => f.category === "SPLIT_MISMATCH" && f.rule_id !== "SPLIT_SESSION_TOO_LONG_OVERLOADED" && f.rule_id !== "SPLIT_LOW_DENSITY_JUNK_TIME");
    if (splitMismatchFlag) system.mismatch = splitMismatchFlag.detail;

    const ratios = {
      pushSets,
      pullSets,
      pushPullRatio: ppRatio,
      pushPullLabel: label(ppRatio, pushSets, "Brak Pull"),
      quadsHamsLabel: label(qhRatio, muscleSets("quads"), "Brak serii na tył uda"),
      compoundPushPullRatio: compPpRatio,
      quadsSets: roundTo(perMuscleMetrics.quads.weekly_sets_fractional, 1),
      hamsGlutesSets: roundTo(perMuscleMetrics.hamstrings.weekly_sets_fractional, 1),
      quadsHamsRatio: qhRatio,
      lowerSharePct,
      frontRearDeltRatio: scopeMetrics.front_delt_to_rear_delt_ratio,
    };

    const meta = {
      hasData,
      journalCount: rawScopedSessions.length,
      unmappedSets,
      excludedOutliers: outliersRemoved,
      hiddenWarmups: suspectHiddenWarmups,
      dateFrom: isTemplateDryRun ? null : (dateFrom || fmtDate(firstSec)),
      dateTo: isTemplateDryRun ? null : (dateTo || fmtDate(lastSec)),
      sessionCount: scopedSessions.length,
      totalSets: totalValidSets,
      firstDate: scopedSessions[0]?.date || "?",
      lastDate: scopedSessions.at(-1)?.date || "?",
      rawSpanDays: Math.round(rawSpanDays),
      spanWeeks: roundTo(effectiveWeeks, 1),
      freqPerWeek,
      medianDurMin: medDurMin,
      sessionDensity,
      maxAxialLoad: scopeMetrics.session_axial_fatigue_load_max,
      repeatabilityIndex,
      calisthenicsMode: hygieneMetrics.is_calisthenics_dominant,
      avgExercises: scopedSessions.length ? roundTo(mean(scopedSessions.map((s) => s.exerciseCount)), 1) : 0,
      avgWorkingSets: scopeMetrics.avg_working_sets_per_session,
      statusCounts,
      lastSession: scopedSessions.length ? scopedSessions[scopedSessions.length - 1] : null,
      tooShortPeriod,
      isTemplateDryRun,
      rotationSummary,
      volumeScaleTier: volCal.tier,
      volumeScaleLabel: volCal.scaleLabel,
      engineReady,
    };

    const assessmentAvailable = hasData && engineReady && totalValidSets > unmappedSets;
    meta.assessmentAvailable = assessmentAvailable;
    for (const ex of exercises) {
      if (!assessmentAvailable || isTemplateDryRun || ex.categoryId === "unmapped" || ex.metricType === "unknown") {
        ex.advice = "";
      }
    }
    const patternHints = assessmentAvailable ? buildPatternActionHints(
      { m: meta, patternAudit, exercises, evalCtx, isTemplateDryRun }
    ) : [];
    const actionBrief = assessmentAvailable ? buildActionBrief({
      m: meta,
      system,
      ratios,
      firedFlags,
      volume,
      exercises,
      evalCtx,
      isTemplateDryRun,
    }) : { verdict: "Brak oceny", pluses: [], improves: [], nextSteps: [] };

    return {
      meta,
      system,
      ratios,
      patternAudit,
      patternHints,
      actionBrief,
      edgeFlags: assessmentAvailable ? firedFlags : [],
      suppressedTraces: assessmentAvailable ? suppressedTraces : [],
      engineMetrics: evalCtx,
      monthly,
      volume,
      exercises,
      sessions: [...rawScopedSessions].reverse(),
    };
  }

  function compareScopes(index, optsA, optsB) {
    const resA = analyzeScope(index, optsA);
    const resB = analyzeScope(index, optsB);

    const volMapA = new Map(resA.volume.map((v) => [v.muscleId, v.perWeek]));
    const volMapB = new Map(resB.volume.map((v) => [v.muscleId, v.perWeek]));
    const tax = getTaxonomy();
    const bothPresent = resA.meta.hasData && resB.meta.hasData;
    const volumeDiff = bothPresent ? tax.muscles.map((m) => {
      const a = volMapA.get(m.muscle_id) || 0;
      const bv = volMapB.get(m.muscle_id) || 0;
      return { bucket: m.name_pl, a, b: bv, diff: roundTo(bv - a, 1) };
    }).filter((r) => r.a > 0 || r.b > 0) : [];

    const exMapA = new Map(resA.exercises.map((e) => [e.eid, e]));
    const commonExercises = [];
    for (const eb of resB.exercises) {
      const ea = exMapA.get(eb.eid);
      if (!ea) continue;
      let reason = "";
      if (resA.meta.isTemplateDryRun || resB.meta.isTemplateDryRun) {
        reason = "Symulacja nie mierzy zmiany siły.";
      } else if (ea.metricType !== eb.metricType || ea.metricType === "unknown" || !(ea.avgMetric > 0 && eb.avgMetric > 0)) {
        reason = "Różne jednostki lub niejednoznaczny zapis obciążenia.";
      }
      const comparable = !reason;
      const diffPct = comparable ? roundTo(((eb.avgMetric - ea.avgMetric) / ea.avgMetric) * 100, 1) : null;
      commonExercises.push({
        eid: eb.eid,
        comparable, reason, unit: comparable ? eb.metricUnit : "—",
        setsPerWeekA: ea.setsPerWeek,
        setsPerWeekB: eb.setsPerWeek,
        unitA: ea.metricUnit, unitB: eb.metricUnit,
        name: eb.name,
        metricType: eb.metricType,
        avgA: ea.avgMetric,
        peakA: `${fmtNum(ea.peakWeight)}×${ea.peakReps}`,
        avgB: eb.avgMetric,
        peakB: `${fmtNum(eb.peakWeight)}×${eb.peakReps}`,
        lastB: `${fmtNum(eb.lastWeight)}×${eb.lastReps}`,
        diffPct,
      });
    }

    return { resA, resB, volumeDiff, commonExercises, bothPresent };
  }

  function reportText(value) {
    return String(value ?? "").replace(/[\r\n]+/g, " ").replace(/\|/g, "\\|")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Retain the sourceName parameter for callers. Filenames can contain names
  // and paths and have no place in a report that may be shared.
  function renderLlmMarkdown(index, sourceName, scopeOpts = {}) {
    const scope = analyzeScope(index, scopeOpts);
    const m = scope.meta;
    if (!m.hasData || !m.engineReady) return "";
    const sm = scope.engineMetrics.scope_metrics;
    const hm = scope.engineMetrics.hygiene_and_intensity_metrics;
    const rotation = m.rotationSummary;
    const scopeHeader = m.isTemplateDryRun
      ? "**SYMULACJA SZABLONU** · 4 tygodnie · " + rotation.daysPerWeek + " dni/tydz. · " +
        rotation.perRoutineWeeklyFreq.map(r => fmtNum(r.perWeek) + "× " + reportText(r.name)).join(" + ")
      : "Zakres: " + m.dateFrom + " → " + m.dateTo + " (" + m.sessionCount + " sesji siłowych, " + m.journalCount + " wpisów łącznie)";
    const lines = [
      "# Strive Analyzer · audyt planu",
      scopeHeader,
      `System: **${m.assessmentAvailable ? scope.system.name : "Brak oceny"}** | Częstotliwość: **${m.freqPerWeek}/tydz.** | Mediana czasu${m.isTemplateDryRun ? " (szacowana)" : ""}: **${m.medianDurMin ?? "?"} min** | Gęstość: **${sm.session_density_sets_per_hour ?? "?"} serii/h**`,
      `Serie robocze: **${m.totalSets}** · nieprzypisane do partii: **${m.unmappedSets}** · objętość w przeliczeniu na ${m.spanWeeks} tyg.`,
      `Serie Push: ${scope.ratios.pushSets} · Pull: ${scope.ratios.pullSets} · czworogłowe: ${scope.ratios.quadsSets} serii/tydz. · dwugłowe uda: ${scope.ratios.hamsGlutesSets} serii/tydz. · udział nóg: ${scope.ratios.lowerSharePct}%`,
      m.isTemplateDryRun
        ? "Rotacja jest symulacją. Brak danych o wykonaniu, wynikach i rekordach tego planu."
        : `RPE w ${Math.round(hm.rpe_logged_ratio * 100)}% serii (mediana ${hm.median_rpe ?? "?"}). Wykluczone wartości odstające: ${m.excludedOutliers}. Rozpoznane rozgrzewki: ${m.hiddenWarmups}.`,
      "",
    ];
    if (global.StriveRecommendations?.build) {
      const cards = global.StriveRecommendations.build(index, scope);
      if (cards.length) lines.push("## Wskazówki", "");
      for (const card of cards) {
        lines.push("### " + reportText(card.title), reportText(card.detail), reportText(card.action), reportText(card.why), "");
      }
    }
    lines.push("## 1. Wyniki reguł", "", "Progi objętości i proporcje serii to orientacyjne wartości modelu. Nie określają stanu zdrowia ani ryzyka urazu. Priorytet wskazuje kolejność przeglądu reguł.", "");

    if (scope.edgeFlags.length) {
      for (const f of scope.edgeFlags) {
        lines.push(`- **[${f.type} · ${f.categoryPl || f.category} · priorytet ${f.severityScore}/10] ${reportText(f.title)}** (\`${f.rule_id}\`): ${reportText(f.detail)} | *Akcja:* ${reportText(f.action)}`);
      }
    } else {
      lines.push(m.assessmentAvailable ? "- Brak aktywnych flag regułowych." : "- Brak danych do oceny przypisania ćwiczeń.");
    }

    if (scope.suppressedTraces.length) {
      lines.push("");
      lines.push("### Wyciszone reguły (suppresses_rules)");
      for (const st of scope.suppressedTraces) {
        lines.push(`- **${st.title}** (${reportText(st.target)}, \`${st.rule_id}\`) wyciszona przez **${st.suppressedByTitle}** (\`${st.suppressedBy}\`)`);
      }
    }
    lines.push("");

    lines.push("## 2. AUDYT 10 WZORCÓW RUCHOWYCH");
    lines.push("| Wzorzec | Poziom | Serie/tydz. | Częstotliwość/tydz. | Ocena |");
    lines.push("|---|---|---:|---:|---|");
    for (const p of scope.patternAudit) {
      lines.push(`| ${p.pattern} | ${p.tier} | ${p.perWeek} | ${p.freqPerWeek} | ${p.zone} |`);
    }
    lines.push("");

    lines.push("## 3. OBJĘTOŚĆ FRAKCYJNA NA GRUPY MIĘŚNIOWE (1.0 BEZP. + 0.5 SYNERG.)");
    lines.push("| Partia | Bezp./t | Synerg./t | Łącznie/t | MV / MEV / MAV / MRV | Strefa |");
    lines.push("|---|---:|---:|---:|---|---|");
    for (const v of scope.volume) {
      lines.push(`| ${v.bucket} | ${v.directPerWeek} | ${v.synergistPerWeek} | **${v.perWeek}** | ${v.mv} / ${v.mev} / ${v.mavMin}-${v.mavMax} / ${v.mrv} | ${v.zone} |`);
    }
    lines.push("");

    if (m.isTemplateDryRun) {
      lines.push("## 4. Ćwiczenia w symulacji", "| Ćwiczenie | Partia | Serie w 4 tyg. |", "|---|---|---:|");
      for (const e of scope.exercises) {
        lines.push(`| ${reportText(e.name)} | ${e.buckets[0]} | ${e.totalSets} |`);
      }
    } else {
      lines.push("## 4. Miesiące z wpisami", "Rekordy obejmują tylko te powiązane z wybranymi sesjami i ćwiczeniami.");
      lines.push("", "| Okres | Sesje siłowe | Śr./tydz. | Mediana czasu (min) | Serie robocze | Powiązane PR |");
      lines.push("|---|---:|---:|---:|---:|---:|");
      for (const row of scope.monthly) {
        const period = row.partial ? row.dateFrom + " → " + row.dateTo + " (część miesiąca)" : row.month;
        lines.push(`| ${period} | ${row.sessions} | ${row.perWeek} | ${row.medianDur ?? "?"} | ${row.workingSets} | ${row.prs} |`);
      }
      lines.push("", "## 5. Wyniki ćwiczeń", "Brak porównywalnego obciążenia oznaczono kreską. Trend dotyczy tylko e1RM.", "");
      lines.push("| Ćwiczenie | Partia | Serie | Start → koniec | Najlepszy wynik | Trend 4 tyg. | Trend 8 tyg. | Przerwa |");
      lines.push("|---|---|---:|---|---|---|---|---|");
      const slope = value => value == null ? "—" : (value > 0 ? "+" : "") + value + "%/tydz.";
      for (const e of scope.exercises) {
        const peak = e.peakMetric == null ? "—" : fmtNum(e.peakMetric) + " " + e.metricUnit;
        const entry = (kg, reps) => kg > 0 ? fmtNum(kg) + " kg × " + reps : reps + " powt.";
        const change = entry(e.firstWeight, e.firstReps) + " → " + entry(e.lastWeight, e.lastReps);
        lines.push(`| ${reportText(e.name)} | ${e.buckets[0]} | ${e.totalSets} | ${change} | ${peak} | ${slope(e.e1rmSlope4w)} | ${slope(e.e1rmSlope8w)} | ${e.timerStr} |`);
      }
    }

    return lines.join("\n");
  }

  global.StriveAnalytics = {
    setEngineConfig,
    prepareIndex,
    analyzeScope,
    compareScopes,
    renderLlmMarkdown,
    quickDateWindow,
    fmtNum,
  };
})(window);
