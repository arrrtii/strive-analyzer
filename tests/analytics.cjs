"use strict";

// Run with node --test tests/analytics.cjs. All data is synthetic.
const { test } = require("node:test");
const assert = require("node:assert/strict");
process.env.TZ = "Europe/Warsaw";
global.window = {};
require("../docs/js/analytics.js");
const api = window.StriveAnalytics;
const config = {
  taxonomy: require("../docs/data/engine_taxonomy.json"),
  kb: require("../docs/data/systems_kb.json"),
  rulesMatrix: require("../docs/data/rules_matrix.json"),
};
api.setEngineConfig(config);
const { prepareIndex, analyzeScope, compareScopes, renderLlmMarkdown } = api;
const day = 86400,
  start = Date.parse("2026-01-01T12:00:00+01:00") / 1000;
const bench = { id: "b", name_en: "Bench Press", category: "weightReps" };
const pullup = { id: "p", name_en: "Pull Up", category: "bodyweight" };
// One exercise per session. A weight array supplies several sets at 8 reps.
function raw(weights, ex = bench) {
  return {
    exercises: [ex],
    routines: [{ id: "r", name: "A" }],
    routine_logs: weights.map((_, i) => ({
      id: i + 1,
      routine_id: "r",
      name: "A",
      started_at: start + 7 * i * day,
    })),
    routine_exercise_logs: weights.map((_, i) => ({ id: i + 1, routine_log_id: i + 1, exercise_id: ex.id })),
    routine_exercise_set_logs: weights.flatMap((w, i) =>
      [w].flat().map((weight, j) => ({ routine_exercise_log_id: i + 1, order: j, reps: 8, weight, rpe: 8 })),
    ),
  };
}
test("Control: one stable lift, four weekly sessions", () => {
  const result = analyzeScope(prepareIndex(raw([60, 60, 60, 60])));
  assert.equal(result.meta.totalSets, 4);
  assert.equal(result.exercises[0].e1rmSlope4w, 0);
});
test("One-sided pushing keeps the warning and displays counts instead of a fictitious ratio", () => {
  const ix = prepareIndex(raw([Array(12).fill(60)]));
  const result = analyzeScope(ix);
  assert.equal(result.ratios.pushPullRatio, null);
  assert.equal(result.ratios.pushPullLabel, "Brak Pull");
  assert.equal(result.ratios.compoundPushPullRatio, null);
  assert.equal(result.ratios.frontRearDeltRatio, null);
  const warning = result.edgeFlags.find((f) => f.rule_id === "BIO_PUSH_PULL_IMBALANCE_RISK");
  assert.match(warning.detail, /Push: 12, serie Pull: 0/);
  assert.doesNotMatch(renderLlmMarkdown(ix, "test"), /9\.9:1|\?:1|null:1|Infinity:1/);
});
test("A missing pair is never described as balanced, even in a one-sided leg session", () => {
  const result = analyzeScope(prepareIndex(raw([Array(12).fill(40)], { id: "q", name_en: "Leg Extension" })));
  assert.equal(result.ratios.quadsHamsRatio, null);
  assert.equal(result.ratios.quadsHamsLabel, "Brak serii na tył uda");
  assert.equal(result.ratios.pushPullLabel, "—");
  assert.ok(!result.edgeFlags.some((f) => f.rule_id === "BIO_PUSH_PULL_IMBALANCE_RISK"));
  assert.ok(
    result.edgeFlags.some((f) => f.rule_id === "BIO_QUADS_HAMS_IMBALANCE" && /dwugłowe: 0/.test(f.detail)),
  );
  assert.ok(!result.actionBrief.pluses.join(" ").includes("Zrównoważony bilans"));
});
test("Defined ratios and the compound-only warning preserve their own evidence", () => {
  const d = raw([Array(6).fill(60), Array(6).fill(15)]);
  d.exercises.push({ id: "c", name_en: "Biceps Curl" });
  d.routine_exercise_logs[1].exercise_id = "c";
  const result = analyzeScope(prepareIndex(d));
  assert.equal(result.ratios.pushPullRatio, 1);
  assert.equal(result.ratios.pushPullLabel, "1:1");
  assert.equal(result.ratios.compoundPushPullRatio, null);
  const warning = result.edgeFlags.find((f) => f.rule_id === "BIO_COMPOUND_PUSH_PULL_MASKED_BY_CURLS");
  assert.match(warning.detail, /Push: 6, Pull: 0/);
});
test("Scoped exercise suggestions cannot use other log entries or excluded templates", () => {
  const d = raw([60, 60]);
  d.exercises.push({ id: "q", name_en: "Private Squat" }, { id: "p", name_en: "Secret Pull Up" });
  d.routine_logs[1].name = "Other";
  d.routine_exercise_logs[1].exercise_id = "q";
  d.routines.push({ id: "other", name: "Excluded" });
  d.routine_exercises = [
    { id: 1, routine_id: "r", exercise_id: "b" },
    { id: 2, routine_id: "other", exercise_id: "p" },
  ];
  d.routine_exercise_sets = [1, 2].map((routine_exercise_id) => ({
    routine_exercise_id,
    reps: 8,
    weight: 30,
  }));
  const ix = prepareIndex(d);
  for (const opts of [
    { routineNames: ["A"] },
    { dateTo: "2026-01-01" },
    { mode: "templates", templateRoutineIds: ["r"], daysPerWeek: 2 },
  ]) {
    const scope = analyzeScope(ix, opts);
    assert.ok(scope.patternHints.length);
    assert.doesNotMatch(JSON.stringify(scope.patternHints), /Private Squat|Secret Pull Up/);
    assert.doesNotMatch(renderLlmMarkdown(ix, "file", opts), /Private Squat|Secret Pull Up/);
  }
});
test("Explicit empty selection has no sessions and exports no exercises", () => {
  const ix = prepareIndex(raw([60, 60])),
    opts = { routineNames: [] };
  const result = [
    analyzeScope(ix, opts).meta.sessionCount,
    renderLlmMarkdown(ix, "sample", opts).includes("Bench Press"),
  ];
  assert.deepEqual(result, [0, false]);
});
test("Latest session just after Warsaw midnight is in quick range", () => {
  const data = raw([60]);
  data.routine_logs[0].started_at = Date.parse("2026-01-15T00:30:00+01:00") / 1000;
  const ix = prepareIndex(data);
  const opts = api.quickDateWindow(ix, null, 28);
  assert.equal(opts.dateTo, "2026-01-15");
  assert.equal(analyzeScope(ix, opts).meta.sessionCount, 1, JSON.stringify(opts));
});
test("Previous and recent blocks cannot both contain the only workout", () => {
  const ix = prepareIndex(raw([60]));
  const cmp = compareScopes(ix, { timePreset: "PREV_4W" }, { timePreset: "RECENT_4W" });
  assert.deepEqual([cmp.resA.meta.sessionCount, cmp.resB.meta.sessionCount], [0, 1]);
});
test("One 4-week block contains four weekly workouts, not five", () => {
  const ix = prepareIndex(raw(Array(9).fill(60)));
  const cmp = compareScopes(ix, { timePreset: "PREV_4W" }, { timePreset: "RECENT_4W" });
  assert.deepEqual([cmp.resA.meta.sessionCount, cmp.resB.meta.sessionCount], [4, 4]);
});
test("A single typo cannot turn two working sets into warmups", () => {
  const result = analyzeScope(prepareIndex(raw([[60, 60, 600]])));
  assert.equal(result.meta.totalSets, 2);
});
test("An unmapped custom exercise does not satisfy core coverage", () => {
  const result = analyzeScope(prepareIndex(raw([[10, 10]], { id: "x", name_en: "Custom XYZ" })));
  assert.equal(result.patternAudit.find((p) => p.patternId === "core_anti_rotation").totalSets, 0);
});
test("Equivalent bodyweight logging formats are comparable or flagged as incompatible", () => {
  const data = raw([0, 75], pullup);
  data.measurements = [{ created_at: start, weight: 75 }];
  const cmp = compareScopes(prepareIndex(data), { timePreset: "FIRST_HALF" }, { timePreset: "SECOND_HALF" });
  const delta = cmp.commonExercises[0]?.diffPct;
  assert.ok(delta == null || delta === 0, "Unexpected " + delta + "% change");
});
test("An old gap outside both trend windows does not mask a current regression", () => {
  const data = raw([80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 75, 70, 65, 60]);
  data.routine_logs[0].started_at -= 14 * day;
  const result = analyzeScope(prepareIndex(data));
  const current = analyzeScope(prepareIndex(data), { timePreset: "RECENT_8W" });
  assert.equal(current.exercises[0].status, "REGRES");
  assert.equal(result.exercises[0].status, current.exercises[0].status);
});
test("A matched program-hopping rule suppresses a regression as configured", () => {
  const data = raw([80, 75, 70, 65, 60, 55]);
  for (let i = 1; i <= 6; i++) {
    const id = "x" + i;
    data.exercises.push({ id, name_en: "Curl " + i });
    data.routine_exercise_logs.push({ id, routine_log_id: i, exercise_id: id });
    data.routine_exercise_set_logs.push({ routine_exercise_log_id: id, reps: 8, weight: 10, rpe: 8 });
  }
  const result = analyzeScope(prepareIndex(data));
  const flags = result.edgeFlags.map((f) => f.rule_id);
  assert.ok(flags.includes("PROG_PROGRAM_HOPPING_CHAOS"));
  assert.ok(!flags.includes("PROG_STRENGTH_REGRESSION"));
  assert.ok(result.suppressedTraces.some((f) => f.rule_id === "PROG_STRENGTH_REGRESSION"));
});
test("A template dry run excludes historical PR counts", () => {
  const data = raw([60, 60, 60, 60, 60]);
  data.routine_exercises = [{ id: "tpl", routine_id: "r", exercise_id: "b" }];
  data.routine_exercise_sets = [{ routine_exercise_id: "tpl", reps: 8, weight: 60 }];
  data.personal_records = [{ exercise_id: "b", achieved_at: start + day }];
  const ix = prepareIndex(data),
    opts = { mode: "templates", templateRoutineIds: ["r"], daysPerWeek: 2 };
  const result = analyzeScope(ix, opts);
  assert.equal(result.meta.sessionCount, 8);
  assert.equal(
    result.monthly.reduce((n, m) => n + m.prs, 0),
    0,
  );
});

test("A mixed added/total bodyweight convention cannot produce a percentage", () => {
  const ix = prepareIndex(raw([0, 5], pullup));
  const result = compareScopes(ix, { timePreset: "FIRST_HALF" }, { timePreset: "SECOND_HALF" });
  assert.equal(result.commonExercises[0].diffPct, null);
  assert.ok(result.commonExercises[0].reason);
  const ex = analyzeScope(ix).exercises[0];
  assert.equal(ex.metricType, "unknown");
  assert.equal(ex.avgMetric, null);
  assert.equal(ex.startToEndPct, null);
});
test("Like-for-like weighted sets can still be compared", () => {
  const ix = prepareIndex(raw([60, 66]));
  const cmp = compareScopes(ix, { timePreset: "FIRST_HALF" }, { timePreset: "SECOND_HALF" });
  assert.equal(cmp.commonExercises[0].unit, "kg e1RM");
  assert.equal(cmp.commonExercises[0].diffPct, 10);
});
test("Empty, reversed, future and cardio-only scopes produce no verdict or report", () => {
  const ix = prepareIndex(raw([60, 60]));
  const cardio = prepareIndex(raw([0], { id: "c", name_en: "Running", category: "cardio" }));
  for (const [source, opts] of [
    [ix, { dateFrom: "2030-01-01" }],
    [ix, { dateFrom: "2026-02-01", dateTo: "2026-01-01" }],
    [ix, { mode: "templates", templateRoutineIds: [] }],
    [ix, { routineNames: [] }],
    [cardio, {}],
  ]) {
    const result = analyzeScope(source, opts);
    assert.equal(result.meta.hasData, false);
    assert.equal(result.meta.engineReady, true);
    assert.equal(result.edgeFlags.length, 0);
    assert.equal(result.actionBrief.pluses.length, 0);
    assert.equal(renderLlmMarkdown(source, "x", opts), "");
  }
  assert.equal(analyzeScope(cardio).meta.journalCount, 1);
});
test("Missing or cyclic rules mean no assessment, never an all-clear", () => {
  const ix = prepareIndex(raw([60]));
  const matrix = structuredClone(config.rulesMatrix);
  matrix.rules[0].suppresses_rules.push(matrix.rules[0].rule_id);
  try {
    for (const rulesMatrix of [null, { rules: [] }, matrix]) {
      api.setEngineConfig({ rulesMatrix });
      const result = analyzeScope(ix);
      assert.equal(result.meta.engineReady, false);
      assert.equal(result.edgeFlags.length, 0);
      assert.equal(result.exercises[0].advice, "");
      assert.equal(renderLlmMarkdown(ix, "secret"), "");
    }
  } finally {
    api.setEngineConfig(config);
  }
});
test("Seven selected days, three sessions, valid warm-ups and partial-month labels", () => {
  const d = raw([[20, 60, 60], 60, 60]);
  d.routine_logs.forEach((s, i) => (s.started_at = start + i * 3 * day));
  const result = analyzeScope(prepareIndex(d), { dateFrom: "2026-01-01", dateTo: "2026-01-07" });
  assert.equal(result.meta.totalSets, 4);
  assert.equal(result.meta.hiddenWarmups, 1);
  assert.equal(result.monthly[0].coveredDays, 7);
  assert.equal(result.monthly[0].partial, true);
  assert.equal(result.monthly[0].perWeek, 3);
  assert.equal(result.meta.freqPerWeek, 3);
});
test("Local ranges across DST changes include the final millisecond", () => {
  for (const [first, last] of [
    ["2026-03-15", "2026-04-11"],
    ["2026-10-11", "2026-11-07"],
  ]) {
    const d = raw([60, 60]);
    d.routine_logs[0].started_at = new Date(first + "T00:00:00").getTime();
    d.routine_logs[1].started_at = new Date(last + "T23:59:59.999").getTime();
    const ix = prepareIndex(d);
    const opts = api.quickDateWindow(ix, null, 28);
    assert.deepEqual(opts, { dateFrom: first, dateTo: last });
    assert.equal(analyzeScope(ix, opts).meta.sessionCount, 2);
  }
});
test("Record counts require session and exercise linkage inside the filter", () => {
  const d = raw([60, 60]);
  d.routine_logs[1].name = "B";
  d.personal_records = [
    { achieved_at: start, routine_log_id: 1, exercise_id: "b" },
    { achieved_at: start, routine_log_id: 2, exercise_id: "b" },
    { achieved_at: start, routine_log_id: 1, exercise_id: "other" },
    { achieved_at: start, exercise_id: "b" },
  ];
  const result = analyzeScope(prepareIndex(d), { routineNames: ["A"] });
  assert.equal(result.monthly[0].prs, 1);
});
test("Export omits filename, labels units and includes working sets", () => {
  const ix = prepareIndex(raw([0, 0], pullup));
  const md = renderLlmMarkdown(ix, "private-name.db");
  assert.ok(!md.includes("private-name.db"));
  assert.ok(md.includes("8 powt."));
  assert.ok(md.includes("Serie robocze"));
});
test("A recent long break still enables the guard", () => {
  const d = raw([80, 75, 70, 65, 60, 55]);
  d.routine_logs.at(-1).started_at += 14 * day;
  const result = analyzeScope(prepareIndex(d));
  assert.ok(result.edgeFlags.some((f) => f.rule_id === "HYG_LONG_TIME_GAP_DETRAINING_GUARD"));
  assert.ok(!result.edgeFlags.some((f) => f.rule_id === "PROG_STRENGTH_REGRESSION"));
});
test("Template exports never present calendar months, PRs or trends as observed results", () => {
  const d = raw([]);
  d.routine_exercises = [{ id: "tpl", routine_id: "r", exercise_id: "b" }];
  d.routine_exercise_sets = [{ routine_exercise_id: "tpl", reps: 8, weight: 60 }];
  const ix = prepareIndex(d),
    opts = { mode: "templates", templateRoutineIds: ["r"], daysPerWeek: 2 };
  const scope = analyzeScope(ix, opts);
  assert.equal(scope.meta.hasData, true);
  assert.equal(scope.monthly.length, 0);
  assert.equal(scope.exercises[0].e1rmSlope4w, null);
  assert.equal(scope.exercises[0].startToEndPct, null);
  const md = renderLlmMarkdown(ix, "private.db", opts);
  assert.ok(md.includes("SYMULACJA"));
  assert.doesNotMatch(md, /Trend 4 tyg|Powiązane PR|private.db/);
});
