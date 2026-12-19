// Exercise categories, biomechanical muscle-engagement profiles for all 100 atlas
// movements, and an original front/back anatomical SVG diagram (heatmap + picker).
(() => {
  "use strict";

  const categories = {
    chest: "Klatka piersiowa",
    back: "Plecy",
    shoulders: "Barki",
    arms: "Ramiona",
    legs: "Nogi i pośladki",
    core: "Brzuch i grzbiet",
  };

  const patterns = {
    horizontal_push: ["Wypychanie poziome · wielostawowe", "Wielostawowe"],
    vertical_push: ["Wypychanie pionowe · wielostawowe", "Wielostawowe"],
    horizontal_pull: ["Przyciąganie poziome · wielostawowe", "Wielostawowe"],
    vertical_pull: ["Przyciąganie pionowe · wielostawowe", "Wielostawowe"],
    knee_dominant: ["Dominacja kolana · wielostawowe", "Wielostawowe"],
    hip_hinge: ["Zawias biodrowy · wielostawowe", "Wielostawowe"],
    isolation: ["Izolowane · jednostawowe", "Izolowane"],
    core_stability: ["Stabilizacja tułowia", "Stabilizacja"],
    core_flexion: ["Zgięcie tułowia", "Tułów"],
    core_extension: ["Wyprost tułowia", "Tułów"],
    carry: ["Chwyt i przenoszenie", "Chwyt / marsz"],
  };

  // Canonical 15 Strive muscle groups plus external obliques and thigh adductors
  // so side-planks, sumo deadlifts and adduction machines map honestly on the body.
  const muscles = {
    chest: {
      name: "Klatka piersiowa",
      short: "Klatka",
      side: "Przód",
      libraryKey: "chest",
    },
    front_delts: {
      name: "Barki · przód",
      short: "Przód barku",
      side: "Przód",
      libraryKey: "front_delts",
    },
    side_delts: {
      name: "Barki · bok",
      short: "Bok barku",
      side: "Przód i tył",
      libraryKey: "side_delts",
    },
    rear_delts: {
      name: "Barki · tył",
      short: "Tył barku",
      side: "Tył",
      libraryKey: "rear_delts",
    },
    traps_upper: {
      name: "Kaptury (czworoboczny)",
      short: "Kaptury",
      side: "Przód i tył",
      libraryKey: "traps_upper",
    },
    lats_upper_back: {
      name: "Plecy (najszerszy i górny grzbiet)",
      short: "Plecy",
      side: "Tył",
      libraryKey: "lats_upper_back",
    },
    biceps: {
      name: "Biceps i ramienny",
      short: "Biceps",
      side: "Przód",
      libraryKey: "biceps",
    },
    triceps: {
      name: "Triceps",
      short: "Triceps",
      side: "Tył",
      libraryKey: "triceps",
    },
    forearms: {
      name: "Przedramiona i chwyt",
      short: "Przedramiona",
      side: "Przód i tył",
      libraryKey: "forearms",
    },
    abs_core: {
      name: "Brzuch (prosty i core)",
      short: "Brzuch",
      side: "Przód",
      libraryKey: "abs_core",
    },
    obliques: {
      name: "Mięśnie skośne brzucha",
      short: "Skośne brzucha",
      side: "Przód",
      libraryKey: "abs_core",
    },
    erector_spinae: {
      name: "Prostowniki grzbietu",
      short: "Prostowniki",
      side: "Tył",
      libraryKey: "erector_spinae",
    },
    glutes: {
      name: "Pośladki",
      short: "Pośladki",
      side: "Tył",
      libraryKey: "glutes",
    },
    quads: {
      name: "Przód uda (czworogłowe)",
      short: "Przód uda",
      side: "Przód",
      libraryKey: "quads",
    },
    adductors: {
      name: "Przywodziciele uda",
      short: "Przywodziciele",
      side: "Przód",
      libraryKey: "quads",
    },
    hamstrings: {
      name: "Tył uda (dwugłowe)",
      short: "Tył uda",
      side: "Tył",
      libraryKey: "hamstrings",
    },
    calves: {
      name: "Łydki",
      short: "Łydki",
      side: "Tył",
      libraryKey: "calves",
    },
  };

  // Monotonic red engagement scale: the redder and deeper, the stronger the involvement.
  const levels = [
    { level: 0, color: "#d4ddd6", label: "Poza główną pracą", short: "Brak" },
    { level: 1, color: "#fbc7be", label: "Stabilizacja · lekkie", short: "Lekkie" },
    { level: 2, color: "#f1796a", label: "Wspomagający · średnie", short: "Średnie" },
    { level: 3, color: "#df2c24", label: "Silnie wspomagający", short: "Silne" },
    { level: 4, color: "#980a13", label: "Mięsień główny", short: "Główny" },
  ];

  const aliases = {
    "bench-press": "bench",
    "pull-up": "pullup",
    "overhead-press": "press",
    "romanian-deadlift": "rdl",
    "barbell-row": "row",
    "push-up": "pushup",
  };

  // Engagement degrees (1 = stabilizer/light, 2 = moderate synergist,
  // 3 = strong synergist, 4 = prime mover) aligned to each exact movement variant.
  const rawProfiles = {
    // Klatka piersiowa (13)
    bench: ["chest", "horizontal_push", { chest: 4, front_delts: 3, triceps: 3, forearms: 1, lats_upper_back: 1, abs_core: 1 }],
    "dumbbell-chest-press": ["chest", "horizontal_push", { chest: 4, front_delts: 3, triceps: 3, forearms: 2, abs_core: 1 }],
    "dumbbell-incline-press": ["chest", "horizontal_push", { chest: 4, front_delts: 3, triceps: 3, side_delts: 1, forearms: 2 }],
    "incline-bench-press": ["chest", "horizontal_push", { chest: 4, front_delts: 3, triceps: 3, side_delts: 1, forearms: 1 }],
    "decline-bench-press": ["chest", "horizontal_push", { chest: 4, triceps: 3, front_delts: 2, forearms: 1, abs_core: 1 }],
    "machine-chest-press": ["chest", "horizontal_push", { chest: 4, triceps: 3, front_delts: 2 }],
    "bar-dip": ["chest", "horizontal_push", { chest: 4, triceps: 4, front_delts: 3, abs_core: 2, lats_upper_back: 1 }],
    pushup: ["chest", "horizontal_push", { chest: 4, triceps: 3, front_delts: 3, abs_core: 2, obliques: 1, quads: 1 }],
    "incline-push-up": ["chest", "horizontal_push", { chest: 4, triceps: 3, front_delts: 3, abs_core: 2, obliques: 1 }],
    "machine-chest-fly": ["chest", "isolation", { chest: 4, front_delts: 2, biceps: 1 }],
    "dumbbell-chest-fly": ["chest", "isolation", { chest: 4, front_delts: 2, biceps: 1, forearms: 1 }],
    "standing-cable-chest-fly": ["chest", "isolation", { chest: 4, front_delts: 2, abs_core: 2, biceps: 1 }],
    "resistance-band-chest-fly": ["chest", "isolation", { chest: 4, front_delts: 2, obliques: 2, abs_core: 1, biceps: 1 }],

    // Plecy (15)
    pullup: ["back", "vertical_pull", { lats_upper_back: 4, biceps: 3, forearms: 3, rear_delts: 2, traps_upper: 2, abs_core: 2 }],
    "chin-up": ["back", "vertical_pull", { lats_upper_back: 4, biceps: 4, forearms: 3, rear_delts: 2, abs_core: 2 }],
    "lat-pulldown-with-pronated-grip": ["back", "vertical_pull", { lats_upper_back: 4, biceps: 3, forearms: 2, rear_delts: 2, traps_upper: 1 }],
    "lat-pulldown-with-supinated-grip": ["back", "vertical_pull", { lats_upper_back: 4, biceps: 4, forearms: 2, rear_delts: 2 }],
    "straight-arm-lat-pulldown": ["back", "isolation", { lats_upper_back: 4, triceps: 2, rear_delts: 2, abs_core: 2, chest: 1 }],
    row: ["back", "horizontal_pull", { lats_upper_back: 4, rear_delts: 3, biceps: 3, erector_spinae: 3, traps_upper: 2, forearms: 2, hamstrings: 2, glutes: 2, abs_core: 2 }],
    "pendlay-row": ["back", "horizontal_pull", { lats_upper_back: 4, rear_delts: 3, erector_spinae: 3, biceps: 3, traps_upper: 3, forearms: 2, hamstrings: 2, glutes: 2, abs_core: 2 }],
    "t-bar-row": ["back", "horizontal_pull", { lats_upper_back: 4, rear_delts: 3, traps_upper: 3, biceps: 3, erector_spinae: 2, forearms: 2, hamstrings: 1, abs_core: 1 }],
    "seal-row": ["back", "horizontal_pull", { lats_upper_back: 4, rear_delts: 3, traps_upper: 3, biceps: 3, forearms: 2 }],
    "cable-close-grip-seated-row": ["back", "horizontal_pull", { lats_upper_back: 4, biceps: 3, rear_delts: 2, forearms: 2, traps_upper: 2, erector_spinae: 2 }],
    "dumbbell-row": ["back", "horizontal_pull", { lats_upper_back: 4, biceps: 3, rear_delts: 3, forearms: 2, traps_upper: 2, obliques: 1, erector_spinae: 1 }],
    "seated-machine-row": ["back", "horizontal_pull", { lats_upper_back: 4, rear_delts: 3, biceps: 3, traps_upper: 2, forearms: 2 }],
    "inverted-row": ["back", "horizontal_pull", { lats_upper_back: 4, rear_delts: 3, biceps: 3, forearms: 2, traps_upper: 2, abs_core: 2, glutes: 2, erector_spinae: 1 }],
    "barbell-shrug": ["back", "isolation", { traps_upper: 4, forearms: 3, lats_upper_back: 1, abs_core: 1 }],
    "dumbbell-shrug": ["back", "isolation", { traps_upper: 4, forearms: 3, lats_upper_back: 1, abs_core: 1 }],

    // Barki (16)
    press: ["shoulders", "vertical_push", { front_delts: 4, triceps: 3, side_delts: 3, traps_upper: 2, chest: 2, abs_core: 2, erector_spinae: 2, glutes: 1 }],
    "dumbbell-shoulder-press": ["shoulders", "vertical_push", { front_delts: 4, side_delts: 3, triceps: 3, traps_upper: 2, abs_core: 2, erector_spinae: 2, chest: 1 }],
    "seated-dumbbell-shoulder-press": ["shoulders", "vertical_push", { front_delts: 4, side_delts: 3, triceps: 3, traps_upper: 2, chest: 1 }],
    "arnold-press": ["shoulders", "vertical_push", { front_delts: 4, side_delts: 4, triceps: 3, traps_upper: 2, chest: 1, abs_core: 1 }],
    "machine-shoulder-press": ["shoulders", "vertical_push", { front_delts: 4, side_delts: 3, triceps: 3, traps_upper: 1 }],
    "dumbbell-front-raise": ["shoulders", "isolation", { front_delts: 4, side_delts: 2, chest: 2, traps_upper: 1, forearms: 1, abs_core: 1 }],
    "cable-front-raise": ["shoulders", "isolation", { front_delts: 4, side_delts: 2, chest: 2, traps_upper: 1, abs_core: 1 }],
    "dumbbell-lateral-raise": ["shoulders", "isolation", { side_delts: 4, traps_upper: 2, front_delts: 1, rear_delts: 1, forearms: 1 }],
    "cable-lateral-raise": ["shoulders", "isolation", { side_delts: 4, traps_upper: 2, front_delts: 1, rear_delts: 1, obliques: 1 }],
    "resistance-band-lateral-raise": ["shoulders", "isolation", { side_delts: 4, traps_upper: 2, front_delts: 1, rear_delts: 1, obliques: 1 }],
    "machine-lateral-raise": ["shoulders", "isolation", { side_delts: 4, traps_upper: 2, front_delts: 1, rear_delts: 1 }],
    "face-pull": ["shoulders", "isolation", { rear_delts: 4, lats_upper_back: 3, traps_upper: 2, side_delts: 2, biceps: 1, forearms: 1 }],
    "reverse-dumbbell-flyes": ["shoulders", "isolation", { rear_delts: 4, lats_upper_back: 3, traps_upper: 2, erector_spinae: 2, side_delts: 1, hamstrings: 1 }],
    "reverse-machine-fly": ["shoulders", "isolation", { rear_delts: 4, lats_upper_back: 3, traps_upper: 2, side_delts: 1 }],
    "reverse-cable-fly": ["shoulders", "isolation", { rear_delts: 4, lats_upper_back: 3, traps_upper: 2, side_delts: 1, abs_core: 1 }],
    "band-pull-apart": ["shoulders", "isolation", { rear_delts: 4, lats_upper_back: 3, traps_upper: 2, side_delts: 1, triceps: 1 }],

    // Ramiona (18)
    "barbell-curl": ["arms", "isolation", { biceps: 4, forearms: 3, front_delts: 1, abs_core: 1 }],
    "dumbbell-curl": ["arms", "isolation", { biceps: 4, forearms: 3, front_delts: 1 }],
    "hammer-curl": ["arms", "isolation", { biceps: 4, forearms: 3, front_delts: 1 }],
    "barbell-preacher-curl": ["arms", "isolation", { biceps: 4, forearms: 2 }],
    "incline-dumbbell-curl": ["arms", "isolation", { biceps: 4, forearms: 2, front_delts: 1 }],
    "cable-curl-with-bar": ["arms", "isolation", { biceps: 4, forearms: 2, abs_core: 1 }],
    "concentration-curl": ["arms", "isolation", { biceps: 4, forearms: 2 }],
    "resistance-band-curl": ["arms", "isolation", { biceps: 4, forearms: 2, front_delts: 1 }],
    "machine-bicep-curl": ["arms", "isolation", { biceps: 4, forearms: 2 }],
    "tricep-pushdown-with-bar": ["arms", "isolation", { triceps: 4, forearms: 2, abs_core: 1 }],
    "overhead-cable-triceps-extension": ["arms", "isolation", { triceps: 4, abs_core: 2, front_delts: 1, forearms: 1 }],
    "dumbbell-standing-triceps-extension": ["arms", "isolation", { triceps: 4, front_delts: 1, abs_core: 1, forearms: 1 }],
    "barbell-lying-triceps-extension": ["arms", "isolation", { triceps: 4, forearms: 2, front_delts: 1, chest: 1 }],
    "close-grip-bench-press": ["arms", "horizontal_push", { triceps: 4, chest: 3, front_delts: 3, forearms: 1 }],
    "close-grip-push-up": ["arms", "horizontal_push", { triceps: 4, chest: 3, front_delts: 3, abs_core: 2, obliques: 1 }],
    "barbell-wrist-curl": ["arms", "isolation", { forearms: 4 }],
    "dumbbell-wrist-curl": ["arms", "isolation", { forearms: 4 }],
    "farmers-walk": ["arms", "carry", { forearms: 4, traps_upper: 3, abs_core: 3, obliques: 3, erector_spinae: 2, quads: 2, glutes: 2, calves: 2, lats_upper_back: 1 }],

    // Nogi i pośladki (26)
    squat: ["legs", "knee_dominant", { quads: 4, glutes: 4, erector_spinae: 3, abs_core: 3, adductors: 3, hamstrings: 2, obliques: 2, calves: 1, traps_upper: 1 }],
    "air-squat": ["legs", "knee_dominant", { quads: 4, glutes: 3, adductors: 2, hamstrings: 2, abs_core: 2, erector_spinae: 1, calves: 1 }],
    "front-squat": ["legs", "knee_dominant", { quads: 4, glutes: 3, abs_core: 3, erector_spinae: 3, adductors: 2, lats_upper_back: 2, front_delts: 2, hamstrings: 2, calves: 1 }],
    "goblet-squat": ["legs", "knee_dominant", { quads: 4, glutes: 4, abs_core: 3, adductors: 2, erector_spinae: 2, hamstrings: 2, biceps: 1, forearms: 1, lats_upper_back: 1 }],
    "hack-squat-machine": ["legs", "knee_dominant", { quads: 4, glutes: 3, adductors: 2, hamstrings: 1, calves: 1 }],
    "leg-press": ["legs", "knee_dominant", { quads: 4, glutes: 3, adductors: 2, hamstrings: 2, calves: 1 }],
    "leg-extension": ["legs", "isolation", { quads: 4 }],
    "bulgarian-split-squat": ["legs", "knee_dominant", { quads: 4, glutes: 4, adductors: 2, hamstrings: 2, abs_core: 2, obliques: 2, calves: 1 }],
    "dumbbell-lunge": ["legs", "knee_dominant", { quads: 4, glutes: 4, adductors: 2, hamstrings: 2, forearms: 2, abs_core: 2, obliques: 2, calves: 1 }],
    "step-up": ["legs", "knee_dominant", { quads: 4, glutes: 4, hamstrings: 2, calves: 2, adductors: 1, abs_core: 1, obliques: 1 }],
    deadlift: ["legs", "hip_hinge", { glutes: 4, hamstrings: 4, erector_spinae: 4, quads: 3, traps_upper: 3, forearms: 3, adductors: 2, lats_upper_back: 2, abs_core: 2, obliques: 1, calves: 1 }],
    "sumo-deadlift": ["legs", "hip_hinge", { glutes: 4, adductors: 4, quads: 4, hamstrings: 3, erector_spinae: 3, traps_upper: 3, forearms: 3, lats_upper_back: 2, abs_core: 2 }],
    rdl: ["legs", "hip_hinge", { hamstrings: 4, glutes: 4, erector_spinae: 3, forearms: 3, traps_upper: 2, lats_upper_back: 2, abs_core: 2, adductors: 2 }],
    "dumbbell-romanian-deadlift": ["legs", "hip_hinge", { hamstrings: 4, glutes: 4, erector_spinae: 3, forearms: 3, traps_upper: 2, lats_upper_back: 2, abs_core: 2, adductors: 2 }],
    "good-morning": ["legs", "hip_hinge", { hamstrings: 4, glutes: 4, erector_spinae: 4, abs_core: 2, adductors: 2, traps_upper: 1 }],
    "cable-pull-through": ["legs", "hip_hinge", { glutes: 4, hamstrings: 4, erector_spinae: 2, abs_core: 2, forearms: 1 }],
    "seated-leg-curl": ["legs", "isolation", { hamstrings: 4, calves: 1 }],
    "lying-leg-curl": ["legs", "isolation", { hamstrings: 4, calves: 2, glutes: 1 }],
    "hip-thrust": ["legs", "hip_hinge", { glutes: 4, hamstrings: 3, quads: 2, adductors: 2, abs_core: 2, erector_spinae: 1 }],
    "glute-bridge": ["legs", "hip_hinge", { glutes: 4, hamstrings: 3, abs_core: 2, erector_spinae: 2, quads: 1 }],
    "hip-thrust-machine": ["legs", "hip_hinge", { glutes: 4, hamstrings: 3, quads: 2, adductors: 1, abs_core: 1 }],
    "hip-abduction-machine": ["legs", "isolation", { glutes: 4 }],
    "hip-adduction-machine": ["legs", "isolation", { adductors: 4, quads: 1 }],
    "barbell-standing-calf-raise": ["legs", "isolation", { calves: 4, abs_core: 1, erector_spinae: 1, traps_upper: 1 }],
    "seated-calf-raise": ["legs", "isolation", { calves: 4 }],
    "calf-raise-in-leg-press": ["legs", "isolation", { calves: 4 }],

    // Brzuch i grzbiet (12)
    plank: ["core", "core_stability", { abs_core: 4, obliques: 3, front_delts: 2, glutes: 2, quads: 2, erector_spinae: 1, chest: 1 }],
    "side-plank": ["core", "core_stability", { obliques: 4, abs_core: 3, glutes: 2, side_delts: 2, erector_spinae: 2, lats_upper_back: 1 }],
    "hollow-hold": ["core", "core_stability", { abs_core: 4, obliques: 3, quads: 2, front_delts: 1 }],
    "kneeling-ab-wheel-roll-out": ["core", "core_stability", { abs_core: 4, obliques: 3, lats_upper_back: 3, front_delts: 2, triceps: 2, glutes: 2 }],
    "pallof-press": ["core", "core_stability", { obliques: 4, abs_core: 4, glutes: 2, front_delts: 1, erector_spinae: 1 }],
    crunch: ["core", "core_flexion", { abs_core: 4, obliques: 2 }],
    "dead-bugs": ["core", "core_stability", { abs_core: 4, obliques: 3, quads: 1, front_delts: 1 }],
    "cable-crunch": ["core", "core_flexion", { abs_core: 4, obliques: 2, lats_upper_back: 1, triceps: 1 }],
    "hanging-leg-raise": ["core", "core_flexion", { abs_core: 4, obliques: 3, forearms: 3, quads: 2, lats_upper_back: 1 }],
    "lying-leg-raise": ["core", "core_flexion", { abs_core: 4, obliques: 2, quads: 2 }],
    "back-extension": ["core", "core_extension", { erector_spinae: 4, glutes: 4, hamstrings: 3, abs_core: 1 }],
    "floor-back-extension": ["core", "core_extension", { erector_spinae: 4, glutes: 3, lats_upper_back: 2, rear_delts: 2, hamstrings: 1 }],
  };

  const profiles = Object.fromEntries(
    Object.entries(rawProfiles).map(([id, [category, pattern, map]]) => [
      id,
      {
        id,
        category,
        categoryName: categories[category],
        pattern,
        patternName: patterns[pattern][0],
        patternShort: patterns[pattern][1],
        muscles: map,
      },
    ]),
  );

  const muscleOrder = Object.keys(muscles);
  const resolveId = (id) => aliases[id] || id;
  const profile = (id) => profiles[resolveId(id)];

  function ranked(id) {
    const p = typeof id === "string" ? profile(id) : { muscles: id || {} };
    if (!p) return [];
    return Object.entries(p.muscles)
      .filter(([key, lvl]) => Object.hasOwn(muscles, key) && lvl >= 1 && lvl <= 4)
      .sort(
        (a, b) =>
          b[1] - a[1] ||
          muscleOrder.indexOf(a[0]) - muscleOrder.indexOf(b[0]),
      )
      .map(([key, lvl]) => ({
        id: key,
        name: muscles[key].name,
        short: muscles[key].short,
        side: muscles[key].side,
        level: lvl,
        color: levels[lvl].color,
        label: levels[lvl].label,
        shortLabel: levels[lvl].short,
      }));
  }

  function forMuscle(muscleId, minLevel = 1) {
    if (!Object.hasOwn(muscles, muscleId)) return [];
    const results = [];
    for (const p of Object.values(profiles)) {
      const lvl = p.muscles[muscleId] || 0;
      if (lvl >= minLevel) {
        results.push({
          id: p.id,
          level: lvl,
          color: levels[lvl].color,
          label: levels[lvl].label,
          shortLabel: levels[lvl].short,
          category: p.category,
          categoryName: p.categoryName,
          patternShort: p.patternShort,
        });
      }
    }
    return results.sort((a, b) => b.level - a.level);
  }

  // Symmetrical anatomical polygons in a 280 x 514 coordinate frame (left half
  // defined for x <= 140 and mirrored across x = 140 for crisp bilateral balance).
  const head =
    "M140 14Q117 14 118 39L120 55L126 65L125 76L109 86L140 116L171 86L155 76L154 65L160 55L162 39Q163 14 140 14Z";
  const neckFront = "M126 65L140 74L154 65L140 93Z";
  const torsoHalf =
    "M140 87L122 74Q112 84 85 89Q65 91 62 120L53 157L42 189L25 242L12 261L9 279L13 280L19 266L16 287L21 294L31 282L36 261L36 249L62 206L76 174L90 141L103 180L104 207L96 236Q85 266 91 298L104 353L101 376Q99 392 111 433L115 475L99 495L100 502L125 502L133 491L129 476L132 432L135 396L130 352L139 284L140 265L140 88Z";

  const frontPassive = [
    ["M98 236L106 215L138 249L136 272Z", "#bcc9c0"],
    ["M108 349L125 349L127 366L119 375L110 369Z", "#b7c6bc"],
    ["M103 379Q109 389 115 385L120 456L111 424Q101 398 103 379Z", "#c6d3ca"],
  ];

  const backPassive = [
    ["M108 349L125 349L126 365L119 371L110 365Z", "#b7c6bc"],
  ];

  const frontZones = [
    ["traps_upper", ["M125 68L124 77L108 87L95 87Q111 80 125 68Z"]],
    ["chest", ["M97 89Q116 90 138 97L138 132Q116 148 91 131L85 117Q88 100 97 89Z"]],
    ["front_delts", ["M95 88Q87 101 84 117L74 123Q74 102 84 90Z"]],
    ["side_delts", ["M83 90Q64 93 62 126L73 122Q73 102 83 90Z"]],
    [
      "biceps",
      [
        "M83 118Q88 131 79 151L65 174Q54 164 62 132L74 125Z",
        "M66 174L80 152L74 173L68 181Z",
      ],
    ],
    [
      "forearms",
      [
        "M51 171Q56 184 64 183Q56 207 34 238L42 199Z",
        "M66 182L71 190L37 244L52 213Z",
      ],
    ],
    [
      "obliques",
      [
        "M94 138L116 145L116 181L103 166Z",
        "M103 170L119 188L122 221L104 208Z",
      ],
    ],
    [
      "abs_core",
      [
        "M118 146Q128 144 138 139L138 161L120 162Z",
        "M120 165L138 164L138 183L121 181Z",
        "M121 184L138 187L138 205L123 202Z",
        "M123 205L138 208L138 238L127 224Z",
      ],
    ],
    [
      "quads",
      [
        "M98 238Q83 277 105 338L112 313Z",
        "M103 240L116 256L121 334L114 345L109 292Z",
        "M117 259L129 282L126 340L121 345L122 306Z",
      ],
    ],
    ["adductors", ["M119 257L137 268L135 304L129 336L127 284Z"]],
    ["calves", ["M123 383Q128 382 131 374L134 401L127 444L123 410Z"]],
  ];

  const backZones = [
    ["traps_upper", ["M126 68L138 78L138 122L111 98L94 89L114 81Z"]],
    ["side_delts", ["M62 123Q63 94 80 90L77 116Q69 121 62 123Z"]],
    ["rear_delts", ["M81 90Q88 89 96 91L104 102Q92 114 78 118Z"]],
    [
      "lats_upper_back",
      [
        "M106 101L138 125L138 153L101 131Z",
        "M90 120L103 105L120 135L97 132Z",
        "M91 133L136 154L125 190L115 206L103 176Z",
      ],
    ],
    [
      "triceps",
      [
        "M62 127L77 119L81 142L66 174Q54 166 62 127Z",
        "M79 119L91 133L74 172L80 144Z",
      ],
    ],
    [
      "forearms",
      [
        "M51 171Q56 184 64 183Q56 207 34 238L42 199Z",
        "M66 182L71 190L37 244L52 213Z",
      ],
    ],
    ["erector_spinae", ["M125 162L138 156L138 222L122 216L117 196Z"]],
    ["glutes", ["M98 227Q123 211 138 228L138 261Q116 271 93 257Z"]],
    [
      "hamstrings",
      [
        "M94 261Q109 270 116 269L109 345Q87 298 94 261Z",
        "M118 269L137 264L128 342L117 320Z",
      ],
    ],
    [
      "calves",
      [
        "M104 371Q102 399 114 424L119 392L113 368Z",
        "M122 368L130 370Q138 405 124 430L120 400Z",
        "M114 426L119 406L123 431L121 464L116 464Z",
      ],
    ],
  ];

  const symPath = (paths) =>
    paths
      .map(
        (d) =>
          `<path d="${d}"/><path d="${d}" transform="translate(280 0) scale(-1 1)"/>`,
      )
      .join("");

  function figure(zones, passive, isBack, map, options) {
    const { interactive = false, selected = "" } = options;
    const baseFill = "#c8d4cb";
    const headFill = "#bcc9c0";
    const passiveMarkup = passive
      .map(
        ([d, fill]) =>
          `<g fill="${fill}"><path d="${d}"/><path d="${d}" transform="translate(280 0) scale(-1 1)"/></g>`,
      )
      .join("");
    const zonesMarkup = zones
      .map(([id, paths]) => {
        const meta = muscles[id];
        const lvl = map ? Math.max(0, Math.min(4, Number(map[id]) || 0)) : 0;
        const isSel = interactive && selected === id;
        const fill = interactive
          ? isSel
            ? "#b9121a"
            : map && lvl
              ? levels[lvl].color
              : "#d1dcd4"
          : levels[lvl].color;
        const title =
          interactive && !map
            ? `${meta.name} — kliknij, aby zobaczyć ćwiczenia`
            : lvl
              ? `${meta.name} — ${levels[lvl].label} (${lvl}/4)`
              : meta.name;
        const attrs = interactive
          ? ` class="muscle-zone${isSel ? " is-selected" : ""}" data-muscle="${id}" role="button" tabindex="0" aria-label="${meta.name}" aria-pressed="${isSel}"`
          : ` class="muscle-region" data-muscle="${id}" data-level="${lvl}"`;
        return `<g${attrs} fill="${fill}"><title>${title}</title>${symPath(paths)}</g>`;
      })
      .join("");

    return `<g transform="translate(${isBack ? 298 : 0} 22)">
      <ellipse cx="140" cy="500" rx="72" ry="6.5" fill="#17383214" pointer-events="none"/>
      <g stroke="#f4f7f2" stroke-width="1.6" stroke-linejoin="round">
        <g pointer-events="none">
          <path d="${torsoHalf}" fill="${baseFill}"/>
          <path d="${torsoHalf}" fill="${baseFill}" transform="translate(280 0) scale(-1 1)"/>
          <path d="${head}" fill="${headFill}"/>
          ${!isBack ? `<path d="${neckFront}" fill="#aab9af"/>` : ""}
          ${passiveMarkup}
        </g>
        ${zonesMarkup}
      </g>
    </g>`;
  }

  function svg(levelsOrId, options = {}) {
    const map =
      typeof levelsOrId === "string"
        ? profile(levelsOrId)?.muscles || {}
        : levelsOrId || null;
    const {
      interactive = false,
      selected = "",
      className = "muscle-svg",
      ariaLabel,
    } = options;
    const label =
      ariaLabel ||
      (interactive
        ? "Interaktywna mapa mięśni człowieka: przód i tył. Kliknij wybrany mięsień, aby zobaczyć ćwiczenia."
        : "Mapa zaangażowanych mięśni: przód i tył. Im bardziej czerwony obszar, tym silniejsze zaangażowanie.");
    const roleAttr = interactive
      ? `role="group" aria-label="${label}"`
      : `role="img" aria-label="${label}"`;
    return `<svg class="${className}" viewBox="0 0 578 536" ${roleAttr} xmlns="http://www.w3.org/2000/svg">
      <text x="140" y="15" text-anchor="middle" font-family="inherit" font-size="13" font-weight="800" letter-spacing="1.8" fill="#51686b">PRZÓD</text>
      <text x="438" y="15" text-anchor="middle" font-family="inherit" font-size="13" font-weight="800" letter-spacing="1.8" fill="#51686b">TYŁ</text>
      ${figure(frontZones, frontPassive, false, map, { interactive, selected })}
      ${figure(backZones, backPassive, true, map, { interactive, selected })}
    </svg>`;
  }

  function legend() {
    return `<div class="muscle-scale" aria-label="Skala intensywności zaangażowania mięśni">
      <span>Mniej</span>
      <span class="muscle-swatches">${levels
        .slice(1)
        .map(
          (item) =>
            `<i style="background:${item.color}" title="${item.label} (${item.level}/4)"></i>`,
        )
        .join("")}</span>
      <span>Więcej (główny)</span>
    </div>`;
  }

  function panel(id) {
    const list = ranked(id);
    if (!list.length) return "";
    return `<section class="tech-muscles" aria-label="Zaangażowane mięśnie">
      <div class="tech-muscles-head">
        <h3>Zaangażowane mięśnie</h3>
        ${legend()}
      </div>
      <div class="tech-muscles-grid">
        <div class="tech-muscles-art">${svg(id, { className: "muscle-svg" })}</div>
        <div class="tech-muscles-list">
          <ul>${list
            .map(
              (m) => `<li>
            <span class="muscle-dot" style="background:${m.color}" aria-hidden="true"></span>
            <span class="muscle-name">${m.name}</span>
            <span class="muscle-meter" aria-hidden="true">${[1, 2, 3, 4]
              .map(
                (step) =>
                  `<i style="background:${step <= m.level ? m.color : "var(--border)"}"></i>`,
              )
              .join("")}</span>
            <span class="muscle-deg">${m.shortLabel}</span>
          </li>`,
            )
            .join("")}</ul>
          <p class="tech-muscles-note">Mapa poglądowa — im głębsza czerwień, tym silniejszy udział mięśnia w tym wariancie ruchu.</p>
        </div>
      </div>
    </section>`;
  }

  const api = {
    categories,
    patterns,
    muscles,
    levels,
    profiles,
    profile,
    ranked,
    forMuscle,
    svg,
    legend,
    panel,
  };

  if (typeof window !== "undefined") window.StriveMuscles = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
