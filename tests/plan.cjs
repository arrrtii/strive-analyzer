"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
global.window = {};
require("../docs/js/analytics.js");
const engine = window.StriveAnalytics;
engine.setEngineConfig({
  taxonomy: require("../docs/data/engine_taxonomy.json"),
  rulesMatrix: require("../docs/data/rules_matrix.json"),
  kb: require("../docs/data/systems_kb.json"),
});
const names = ["Bench Press", "Squat", "Barbell Row", "Biceps Curl"];
const stations = names.map((name_en, i) => ({ id: i + 1, name_en }));
const logs = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  routine_id: 1,
  started_at: 1704110400 + i * 4 * 86400,
}));
const expand = (n) => Array.from({ length: n }, (_, i) => i);
function example(plan, completed) {
  const logged = logs.flatMap((log) =>
    completed.map((exercise_id, i) => ({
      id: log.id * 10 + i,
      routine_log_id: log.id,
      exercise_id,
      order: i,
    })),
  );
  const raw = {
    routines: [{ id: 1, name: "FBW" }],
    exercises: stations,
    routine_logs: logs,
    routine_exercises: plan.map((exercise_id, i) => ({ id: i + 1, routine_id: 1, exercise_id, order: i })),
    routine_exercise_sets: plan.flatMap((_, i) =>
      expand(3).map((j) => ({
        id: i * 3 + j + 1,
        routine_exercise_id: i + 1,
        weight: 30,
        reps: 8,
        order: j,
      })),
    ),
    routine_exercise_logs: logged,
    routine_exercise_set_logs: logged.flatMap((row) =>
      expand(3).map((j) => ({
        id: row.id * 3 + j + 1,
        routine_exercise_log_id: row.id,
        weight: 30,
        reps: 8,
        order: j,
      })),
    ),
  };
  const result = engine.analyzeScope(engine.prepareIndex(raw), {});
  const stats = result.engineMetrics.scope_metrics;
  return {
    plan: plan.join(" "),
    logged: completed.join(" "),
    completion: stats.set_completion_vs_template_ratio,
    truncated: stats.last_exercise_truncation_rate,
    warning: result.edgeFlags.some((x) => x.rule_id === "INT_TEMPLATE_SET_TRUNCATION"),
  };
}
test("An editable template is not a dated baseline for historical completion", () => {
  for (const [current, logged] of [
    [
      [1, 2, 3],
      [1, 2, 3],
    ],
    [
      [1, 2, 3, 4],
      [1, 2, 3],
    ], // same logs after the current template changes
    [
      [1, 2, 3, 1],
      [1, 2, 3, 4],
    ], // repeated station, extra exercise
    [
      [1, 2, 3, 4],
      [1, 2, 2, 4],
    ], // omitted station
  ]) {
    const observed = example(current, logged);
    assert.equal(observed.completion, null);
    assert.equal(observed.truncated, null);
    assert.equal(observed.warning, false);
  }
});
