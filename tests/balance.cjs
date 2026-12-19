"use strict";
// Synthetic sessions only. Run with node --test tests/balance.cjs.
process.env.TZ = "Europe/Warsaw";
const test = require("node:test");
const assert = require("node:assert/strict");
global.window = {};
require("../docs/js/balance.js");
require("../docs/js/analytics.js");
const { compute, render } = window.StriveBalance;
const engine = window.StriveAnalytics;
engine.setEngineConfig({
  taxonomy: require("../docs/data/engine_taxonomy.json"),
  rulesMatrix: require("../docs/data/rules_matrix.json"),
  kb: require("../docs/data/systems_kb.json"),
});
const row = (model, id) => model.rows.find((r) => r.id === id);
const time = (age) => new Date(2026, 3, 10 - age, 0, 10).getTime() / 1000;
const lift = (id, sets = 2, secondary = []) => ({
  eid: id,
  name: id,
  workSets: Array.from({ length: sets }, () => ({ weight: 40, reps: 8 })),
  setsRaw: [],
  cls: { directMuscles: [id], synergistMuscles: secondary },
});
const session = (age, ...exercises) => ({ startSec: time(age), exercises });
// Eight weeks with a workout at each edge, spanning the spring DST change.
const history = (build = () => [lift("chest", 2, ["triceps"])]) => ({
  sessions: Array.from({ length: 8 }, (_, week) =>
    [0, 6].map((day) => session(week * 7 + day, ...build(week, day))),
  ).flat(),
});

test("only logged work sets enter non-overlapping local date windows", () => {
  const index = history();
  index.templateRoutines = [{ exercises: [lift("lats_upper_back", 100)] }];
  const m = compute(index);
  assert.deepEqual(
    [m.start, m.end, m.priorStart, m.priorEnd],
    ["2026-03-14", "2026-04-10", "2026-02-14", "2026-03-13"],
  );
  assert.equal(m.days, 8);
  assert.equal(m.rows.length, 15);
  assert.equal(row(m, "chest").direct, 16);
  assert.equal(row(m, "chest").priorDirect, 16);
  assert.equal(row(m, "triceps").secondary, 16);
  assert.equal(row(m, "triceps").direct, 0);
  assert.equal(row(m, "lats_upper_back").signal.kind, "gap");
  assert.equal(row(m, "lats_upper_back").last, null);
  assert.equal(row(m, "biceps").signal, null);
  assert.equal(row(m, "chest").last.date, m.end);
});

test("unknown, sparse and absent history never implies a gap or zero baseline", () => {
  assert.equal(compute({ sessions: [] }), null);
  const sparse = compute({ sessions: [session(0, lift("chest", 20))] });
  assert.equal(sparse.priorAvailable, false);
  assert.deepEqual(sparse.alerts, []);
  for (const edit of [
    (index) =>
      (index.sessions[0].exercises[0].cls.isUnclassifiedFallback = true),
    (index) => index.sessions[0].exercises[0].setsRaw.push({ isOutlier: true }),
    (index) => (index.sessions[0].exercises[0].isDeload = true),
    (index) => index.sessions.push(index.sessions[0]),
    (index) => index.sessions.push({ startSec: 0, exercises: [] }),
    (index) => index.sessions.splice(2, 2),
  ]) {
    const index = history();
    edit(index);
    const m = compute(index);
    assert.equal(m.coverageReady, false);
    assert.deepEqual(m.alerts, []);
  }
});

test("secondary work suppresses gap and pause, even without direct sets", () => {
  const m = compute(
    history((week) =>
      week >= 4 ? [lift("triceps")] : [lift("biceps", 3, ["triceps"])],
    ),
  );
  assert.equal(row(m, "triceps").signal, null);
  const paused = compute(
    history((week) => (week >= 4 ? [lift("calves")] : [lift("chest")])),
  );
  assert.equal(row(paused, "calves").signal.kind, "pause");
  assert.equal(row(paused, "calves").last.date, paused.priorEnd);
});

test("weekly changes compare the same muscle against six previous weeks, ignoring weight in kg", () => {
  const index = history((w) => [
    lift("chest", w === 0 ? 7 : 3),
    lift("lats_upper_back", w === 0 ? 1 : 4),
  ]);
  const m = compute(index);
  assert.equal(m.weeklyReady, true);
  assert.deepEqual(row(m, "chest").signal, {
    kind: "up",
    typical: 6,
    deviation: 0,
    change: 8,
  });
  assert.deepEqual(row(m, "lats_upper_back").signal, {
    kind: "down",
    typical: 8,
    deviation: 0,
    change: -6,
  });
  index.sessions[0].exercises[0].workSets[0].weight = 120;
  assert.deepEqual(compute(index), m);
  index.sessions.splice(10, 2);
  assert.equal(row(compute(index), "chest").signal, null);
});

test("insufficient muscle-specific baseline, noisy weeks and a previous break suppress a spike", () => {
  for (const counts of [
    [6, 2, 2, 0, 0, 2, 2, 2],
    [6, 1, 1, 1, 5, 5, 5, 5],
    [5, 4, 4, 4, 4, 4, 4, 4],
  ]) {
    const m = compute(
      history((w) => [lift("chest", counts[w]), lift("lats_upper_back")]),
    );
    assert.equal(row(m, "chest").signal, null);
  }
  const index = history((w) => [lift("chest", w === 0 ? 7 : 2)]);
  index.sessions.splice(7, 2); // 13 days with no logs between neighboring active weeks
  assert.equal(compute(index).weeklyReady, false);
});

test("real analyzer mapping filters warm-ups and does not invent core series for an unknown movement", () => {
  const ix = engine.prepareIndex({
    exercises: [
      { id: 1, name_en: "Bench Press" },
      { id: 2, name_en: "XYZ" },
    ],
    routine_logs: [{ id: 1, routine_id: 1, started_at: time(0) }],
    routines: [{ id: 1, name: "A" }],
    routine_exercise_logs: [1, 2].map((id) => ({
      id,
      routine_log_id: 1,
      exercise_id: id,
    })),
    routine_exercise_set_logs: [
      { routine_exercise_log_id: 1, type: "warmup", reps: 8, weight: 25 },
      { routine_exercise_log_id: 1, reps: 8, weight: 40 },
      { routine_exercise_log_id: 2, reps: 8, weight: 40 },
    ],
  });
  const m = compute(ix);
  assert.equal(row(m, "chest").direct, 1);
  assert.equal(row(m, "triceps").secondary, 1);
  assert.equal(row(m, "abs_core").direct, 0);
  assert.equal(m.issues[0].unknown, 1);
});

function weights(kg = 60) {
  const sessions = Array.from({ length: 7 }, (_, i) => {
    const ex = lift("chest", 2);
    ex.workSets[0].weight = i ? 50 : kg;
    ex.name = "<b>Bench</b>";
    return {
      ...session(i * 7, ex),
      routineId: "routine",
      name: "<b>Monday</b>",
    };
  });
  return { sessions };
}

test("weight change requires matching recent first sets and six comparable observations", () => {
  for (const kg of [60, 35]) {
    const model = compute(weights(kg));
    assert.equal(model.weights.length, 1);
    assert.equal(model.weights[0].weight, kg);
    assert.equal(model.weights[0].typical, 50);
    assert.deepEqual(model.weights[0].labels, ["Klatka piersiowa"]);
  }
  const box = {};
  render(box, weights());
  assert.match(box.innerHTML, /Zmiana ciężaru/);
  assert.doesNotMatch(box.innerHTML, /<b>Monday|<b>Bench/);
  assert.deepEqual(compute(weights(55)).weights, []);
});

test("different lifts, repeats, gaps and uncertain weights cannot generate alerts", () => {
  for (const change of [
    (s) => (s.routineId = "other"),
    (s, e) => (e.eid = "other"),
    (s, e) => (e.workSets[0].reps = 3),
    (s, e) => (e.workSets[0].weight = 0),
    (s, e) => (e.isDeload = true),
    (s, e) => (e.cls.isBodyweightDom = true),
    (s, e) => e.setsRaw.push({ isOutlier: true }),
    (s) => (s.startSec = time(14)),
    (s) => (s.startSec = time(11)),
    (s) => (s.startSec = null),
  ]) {
    const index = weights();
    const target = index.sessions[1];
    change(target, target.exercises[0]);
    assert.deepEqual(compute(index).weights, []);
  }
});

test("display escapes exercise names, never emits notes and links to the optional catalog", () => {
  const box = {
    innerHTML: "",
    replaceChildren() {
      this.innerHTML = "";
    },
  };
  const index = history();
  index.sessions[0].exercises[0].name = "<b>Test</b>";
  index.sessions[0].note = "PRIVATE_NOTE";
  render(box, index);
  assert.match(box.innerHTML, /&lt;b&gt;Test/);
  assert.doesNotMatch(box.innerHTML, /<b>Test|PRIVATE_NOTE|data-pick-muscle=/);
  window.StriveLibrary = {};
  render(box, index);
  assert.match(box.innerHTML, /data-pick-muscle="lats_upper_back"/);
  render(box, { sessions: [] });
  assert.equal(box.innerHTML, "");
});
