"use strict";

// Run with node --test tests/recommendations.cjs. No external dependencies.
const test = require("node:test");
const assert = require("node:assert/strict");
global.window = {};
require("../docs/js/analytics.js");
require("../docs/js/recommendations.js");
const engine = window.StriveAnalytics;
engine.setEngineConfig({
  taxonomy: require("../docs/data/engine_taxonomy.json"),
  rulesMatrix: require("../docs/data/rules_matrix.json"),
  kb: require("../docs/data/systems_kb.json"),
});
const build = window.StriveRecommendations.build;

function data() {
  const routines = ["Siła A", "Siła B", "Siła C"].map((name, i) => ({ id: i + 1, name }));
  const exercises = ["Bench Press", "Squat", "Barbell Row", "Pull Up", "XYZ"].map((name_en, i) => ({ id: i + 1, name_en }));
  const noon = new Date(2026, 0, 5, 12).getTime() / 1000;
  return {
    exercises, routines,
    routine_exercises: routines.map(({ id }) => ({ id, routine_id: id, exercise_id: id })),
    routine_exercise_sets: routines.flatMap(({ id }) => Array.from({ length: id === 1 ? 6 : 2 },
      (_, j) => ({ id: 100 * id + j, routine_exercise_id: id, reps: 8, weight: 40 }))),
    routine_logs: [1, 2].map((id) => ({ id, routine_id: 1, started_at: noon + (id - 1) * 7 * 86400 })),
    routine_exercise_logs: [1, 2].map((id) => ({ id, routine_log_id: id, exercise_id: 1 })),
    routine_exercise_set_logs: [1, 2].map((id) => ({ id, routine_exercise_log_id: id, reps: 7 + id, weight: 42.5 })),
    routine_exercise_notes: [{ type: "routineExerciseLog", owner_id: 1, note: "PRIVATE_NOTE" }],
    routine_notes: [{ owner_id: 2, note: "PRIVATE_SESSION" }],
  };
}

function get(raw, opts = {}) {
  const index = engine.prepareIndex(raw);
  const scope = engine.analyzeScope(index, opts);
  const result = build(index, scope);
  assert.deepEqual(result, build(index, scope));
  assert.ok(result.length <= 4);
  for (const item of result) {
    const {exerciseId, ...text}=item;
    if (exerciseId !== undefined) assert.ok(scope.exercises.some(e => e.eid === exerciseId));
    assert.deepEqual(Object.keys(text).sort(), ["action", "detail", "kind", "title", "why"]);
    assert.ok(["focus", "info", "positive"].includes(item.kind));
    for (const value of Object.values(item)) assert.equal(typeof value, "string");
  }
  assert.doesNotMatch(JSON.stringify(result), /PRIVATE_|NaN|undefined|Infinity/);
  return result;
}

const templates = { mode: "templates", templateRoutineIds: ["1", "2", "3"], daysPerWeek: 2 };

test("4-week simulation gives exact counts and planned days, independent of history", () => {
  const d = data();
  const result = get(d, templates);
  assert.match(result[0].detail, /Siła [AB].*3.*Siła C.*2/);
  const text = JSON.stringify(result);
  assert.match(text, /Poniedziałek.*Czwartek/);
  assert.match(text, /z 28 na 31/);
  assert.doesNotMatch(text, /2026-|42,5/);
  d.routine_logs = d.routine_exercise_logs = d.routine_exercise_set_logs = [];
  assert.deepEqual(get(d, templates), result);
});

test("inverted and absent repetition targets are distinguished from simulated values", () => {
  const d = data();
  const target = d.routine_exercise_sets[0];
  Object.assign(target, { reps: null, reps_min: 12, reps_max: 8 });
  assert.match(get(d, templates)[0].detail, /12.*8/);
  target.reps_min = target.reps_max = null;
  assert.match(JSON.stringify(get(d, templates)), /bez celu.*1 z 6/);
  assert.doesNotMatch(JSON.stringify(get(d, { ...templates, templateRoutineIds: ["2"] })), /bez celu|Siła A/);
});

test("matching working sets use the same routine, dates and load, never current template targets", () => {
  const d = data();
  const result = get(d);
  assert.equal(result[0].kind, "positive");
  assert.match(result[0].detail, /42,5 kg.*2026-01-05.*8 powt.*2026-01-12.*9 powt/);
  d.routine_exercise_sets.length = 0;
  assert.deepEqual(get(d), result);
  assert.doesNotMatch(JSON.stringify(get(d, { dateFrom: "2026-01-10" })), /2026-01-05|42,5 kg/);
});

test("no apparent improvement from a changed load, deload, other routine, equipment or bodyweight", () => {
  for (const change of [
    (d) => { d.routine_exercise_set_logs[0].weight = 50; },
    (d) => { d.routine_exercise_logs[0].is_deload = 1; },
    (d) => { d.routine_logs[0].routine_id = 2; },
    (d) => { d.routine_exercise_notes[0].note = "inna siłownia PRIVATE_NOTE"; },
    (d) => { d.routine_exercise_logs.forEach((s) => { s.exercise_id = 4; }); },
    (d) => { d.routine_logs[1].started_at += 32 * 86400; },
  ]) {
    const d = data();
    change(d);
    assert.ok(get(d).every((item) => item.kind !== "positive"));
  }
});

test("the load comparison links to the same exercise at equal reps and stays in scope", () => {
  const d = data();
  Object.assign(d.routine_exercise_set_logs[1], {reps: 8, weight: 45});
  const [rec] = get(d);
  assert.equal(rec.exerciseId, "1");
  assert.match(rec.title, /Bench Press.*\+2,5 kg.*8 powt/);
  assert.match(rec.detail, /42,5 kg.*45 kg/);
  assert.equal(rec.kind,"info");
  assert.doesNotMatch(JSON.stringify(get(d,{dateFrom:"2026-01-10"})), /42,5 kg/);
  d.routine_exercise_set_logs[1].reps = 6;
  assert.doesNotMatch(JSON.stringify(get(d)), /42,5 kg/);
});

test("a repeated entry prompts verification before any comparison", () => {
  const d = data();
  d.routine_logs[1].started_at = d.routine_logs[0].started_at;
  d.routine_exercise_set_logs[1].reps = 8;
  const result = get(d);
  assert.equal(result.length, 1);
  assert.match(result[0].title, /podwójny/);
});

test("an exercise change is grounded in two actual recordings", () => {
  const d = data();
  d.routine_exercise_logs[1].exercise_id = 2;
  assert.match(get(d)[0].detail, /2026-01-05.*Bench Press.*2026-01-12.*Squat/);
});

test("unmapped exercises and empty filters are explicit", () => {
  const d = data();
  d.routine_exercise_logs[1].exercise_id = 5;
  assert.match(get(d)[0].title, /XYZ/);
  assert.match(get(d, { dateFrom: "2027-01-01" })[0].title, /Brak serii/);
  assert.match(get(d, { ...templates, templateRoutineIds: [] })[0].title, /Wybierz szablon/);
});

test("calendar suggestion requires three measured workouts with the same set count", () => {
  const d = data();
  d.routine_logs.push({ id: 3, routine_id: 1, started_at: d.routine_logs[1].started_at + 7 * 86400 });
  d.routine_exercise_logs.push({ id: 3, routine_log_id: 3, exercise_id: 1 });
  d.routine_exercise_set_logs.push({ id: 3, routine_exercise_log_id: 3, reps: 10, weight: 42.5 });
  d.routine_logs.forEach((s, i) => { s.ended_at = s.started_at + [42, 55, 30][i] * 60; });
  assert.match(JSON.stringify(get(d)), /30 do 55 min.*42 min/);
  d.routine_logs[1].ended_at = null;
  assert.doesNotMatch(JSON.stringify(get(d)), /kalendarzu/);
});

test("an ordinary two-day plan shows a concrete scheduling alternative without judging compliance", () => {
  const d = data();
  const text = JSON.stringify(get(d, { ...templates, templateRoutineIds: ["2", "3"] }));
  assert.match(text, /Poniedziałek.*Siła B.*Squat.*2 serie/);
  assert.match(text, /z 16 na 20/);
  assert.doesNotMatch(text, /realizacja|ukończon|2026-/);
});

test("no guidance from an unavailable engine", () => {
  const index = engine.prepareIndex(data());
  const scope = engine.analyzeScope(index, {});
  scope.meta.engineReady = false;
  assert.deepEqual(build(index, scope), []);
});

function patternData(planned, logged) {
  const d = data();
  d.exercises.push({ id: 6, name_en: "Deadlift" }, { id: 7, name_en: "Overhead Press" });
  d.routine_exercises = planned.map((id) => ({ id, routine_id: 1, exercise_id: id }));
  const twoSets = (row, key) => [1, 2].map((n) => ({
    id: row.id * 10 + n, [key]: row.id, reps: 8, weight: 40,
  }));
  d.routine_exercise_sets = d.routine_exercises.flatMap((e) => twoSets(e, "routine_exercise_id"));
  const start = d.routine_logs[0].started_at;
  d.routine_logs = [1, 2, 3, 4].map((id) => ({
    id, routine_id: 1, started_at: start + (id - 1) * 7 * 86400,
  }));
  d.routine_exercise_logs = d.routine_logs.flatMap((s) => logged.map((id) => ({
    id: s.id * 10 + id, routine_log_id: s.id, exercise_id: id,
  })));
  d.routine_exercise_set_logs = d.routine_exercise_logs.flatMap((e) => twoSets(e, "routine_exercise_log_id"));
  return d;
}

const noVerticalPress = [1, 2, 3, 4, 6];
const complete = [...noVerticalPress, 7];
const onePlan = { ...templates, templateRoutineIds: ["1"] };
const gap = (d, opts) => get(d, opts).find((c) => c.title.startsWith("Wzorce w "));

test("a gap in a simulated plan quantifies one possible swap, regardless of logged results", () => {
  const d = patternData(noVerticalPress, complete);
  const item = gap(d, onePlan);
  assert.match(item.title, /w planie/);
  assert.match(item.detail, /Symulacja.*pionowe — 0 serii.*poziome — 16 serii w 8 dniach/);
  assert.match(item.action, /Siła A.*Bench Press.*wyciskanie nad głowę.*8 serii/);
  assert.equal(gap(d), undefined);
  assert.deepEqual(item, gap(patternData(noVerticalPress, []), onePlan));
});

test("a gap in the logs uses actual dates and ignores current programming", () => {
  const d = patternData(complete, noVerticalPress);
  const item = gap(d);
  assert.match(item.title, /w dzienniku/);
  assert.match(item.detail, /2026-01-05.*2026-01-26.*pionowe — 0 serii.*poziome — 8 serii w 4 dniach/);
  assert.match(item.action, /filtry.*Siła A.*2026-01-26.*Bench Press/);
  assert.equal(gap(d, onePlan), undefined);
  assert.deepEqual(item, gap(patternData([], noVerticalPress)));
});

test("no movement gap inferred from short, sparse, poorly classified or interrupted logs", () => {
  const d = patternData(complete, noVerticalPress);
  assert.equal(gap(d, { dateFrom: "2026-01-10" }), undefined);
  assert.equal(gap(patternData(complete, [1, 2, 3])), undefined);
  assert.equal(gap(patternData(complete, [...noVerticalPress, 5])), undefined);
  d.routine_logs[3].started_at += 14 * 86400;
  assert.equal(gap(d), undefined);
  const thin = patternData(complete, noVerticalPress);
  thin.routine_exercise_set_logs = thin.routine_exercise_set_logs.filter((s) => s.id % 10 === 1);
  assert.equal(gap(thin), undefined);
  const partial = patternData(complete, complete);
  partial.routine_exercise_set_logs = partial.routine_exercise_set_logs.filter((s) => s.routine_exercise_log_id % 10 !== 7);
  assert.equal(gap(partial), undefined);
});
