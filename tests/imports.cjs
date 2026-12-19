// Run from the repository root with: node --test tests/imports.cjs
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { File } = require("node:buffer");
const { createData, createDb } = require("./imports-fixture.cjs");
const initSqlJs = require("../docs/vendor/sql.js/sql-wasm.js");
const read = file => fs.readFileSync(path.join(__dirname, "../docs", file), "utf8");

function load(file, extra = {}) {
  const ctx = vm.createContext({ ...extra });
  ctx.self = ctx.window = ctx;
  vm.runInContext(read("js/" + file), ctx, { filename: file });
  return ctx;
}

// Run the worker entry point with real File and SQLite objects. The context
// can only load the two packaged scripts and has no network or disk APIs.
async function processFile(file, init = initSqlJs) {
  let response;
  const ctx = vm.createContext({
    fetch: async (url, opts) => {
      assert.equal(url, "../vendor/sql.js/sql-wasm.wasm");
      assert.deepEqual({ ...opts }, { mode: "same-origin", redirect: "error" });
      return { ok: true, arrayBuffer: async () => fs.readFileSync(path.join(__dirname, "../docs/js", url)) };
    },
    postMessage: value => { response = structuredClone(value); },
    importScripts(url) {
      if (url === "./parser.js") vm.runInContext(read("js/parser.js"), ctx);
      else {
        assert.equal(url, "../vendor/sql.js/sql-wasm.js");
        ctx.initSqlJs = init;
      }
    },
  });
  ctx.self = ctx;
  vm.runInContext(read("js/import-worker.js"), ctx);
  await ctx.onmessage({ data: file });
  return response;
}
const jsonFile = obj => new File([JSON.stringify(obj)], "fixture.json");

test("vendored SQLite and JSON produce the same history and templates without extra columns", async () => {
  const data = createData();
  data.personal_records = [{ exercise_id: 1, routine_log_id: 1, routine_exercise_log_id: 11,
    achieved_at: data.routine_logs[0].started_at }];
  data.exercises.forEach(row => row.ignored = "skip me");
  const sqlite = await processFile(new File([await createDb(data)], "fixture.db"));
  assert.ok(sqlite.result, sqlite.error);
  for (const [name, rows] of Object.entries(createData())) assert.deepEqual(sqlite.result[name], rows);
  assert.deepEqual(sqlite.result.personal_records, data.personal_records);
  assert.equal(sqlite.result.unrelated, undefined);
  assert.deepEqual(await processFile(jsonFile(data)), sqlite);
});

test("history-only and template-only exports are supported independently", async () => {
  const history = createData();
  delete history.routines;
  delete history.routine_exercises;
  delete history.routine_exercise_sets;
  const plans = createData();
  delete plans.routine_logs;
  delete plans.routine_exercise_logs;
  delete plans.routine_exercise_set_logs;
  assert.equal((await processFile(jsonFile(history))).result.routine_logs.length, 16);
  assert.equal((await processFile(jsonFile(plans))).result.routines.length, 2);
});

test("SQLite keeps adjacent 64-bit IDs distinct across sessions and exercises", async () => {
  const SQL = await initSqlJs();
  const db = new SQL.Database(await createDb());
  try {
    db.run("UPDATE routine_logs SET id = 9007199254740991 + id");
    db.run("UPDATE routine_exercise_logs SET routine_log_id = 9007199254740991 + routine_log_id");
    const { result, error } = await processFile(new File([db.export()], "long-ids.db"));
    assert.ok(result, error);
    assert.equal(result.routine_logs[0].id, "9007199254740992");
    assert.equal(result.routine_logs[1].id, "9007199254740993");
    assert.equal(result.routine_exercise_logs[2].routine_log_id, result.routine_logs[1].id);
  } finally {
    db.close();
  }
});

test("JSON exports with unquoted 64-bit IDs never silently round the keys", async () => {
  const data = createData();
  data.routine_logs[0].id = "UNQUOTED_ID";
  data.routine_exercise_logs[0].routine_log_id = "UNQUOTED_ID";
  const text = JSON.stringify(data).replaceAll('"UNQUOTED_ID"', "9007199254740993");
  const { result, error } = await processFile(new File([text], "long-ids.json"));
  const hasSource = JSON.parse("1", (_, value, ctx) => Boolean(ctx?.source));
  if (!hasSource) return assert.match(error, /pole id/);
  assert.equal(result.routine_logs[0].id, "9007199254740993");
  assert.equal(result.routine_exercise_logs[0].routine_log_id, result.routine_logs[0].id);
});

test("empty, malformed, duplicate and unlinked imports are rejected before use", async () => {
  for (const data of [
    {}, { exercises: [] }, { routines: {} }, { routines: [null] },
    { ...createData(), routine_logs: [{ id: 1 }] },
    { ...createData(), exercises: [{ id: 1 }, { id: "1" }] },
    { ...createData(), routine_exercise_set_logs: [{ reps: 8 }] },
    { ...createData(), routine_exercise_sets: [], routine_exercise_set_logs: [{ routine_exercise_log_id: 11 }] },
    { ...createData(), routine_exercises: [], routine_exercise_logs: [] },
    { ...createData(), routine_exercise_sets: [{ routine_exercise_id: 1, weight: "invalid" }] },
  ]) assert.ok((await processFile(jsonFile(data))).error);
  assert.ok((await processFile(new File(["{"], "invalid.json"))).error);
  assert.ok((await processFile(new File(["SQLite format 3\0truncated"], "bad.db"))).error);
  assert.ok((await processFile(new File([await createDb({})], "empty.db"))).error);
});

test("a missing WASM runtime fails locally and a fresh worker can retry", async () => {
  const file = new File([await createDb()], "fixture.db");
  const failed = await processFile(file, async () => { throw Error("offline"); });
  assert.match(failed.error, /czytnika SQLite/);
  assert.ok((await processFile(file)).result);
});

test("cancellation terminates a superseded worker", async () => {
  let terminated = 0;
  const ctx = load("parser.js", { Worker: class {
    postMessage() {}
    terminate() { terminated++; }
  } });
  const control = new AbortController();
  const task = ctx.StriveParser.parseFile(jsonFile(createData()), { signal: control.signal });
  control.abort();
  await assert.rejects(task, { name: "AbortError" });
  assert.equal(terminated, 1);
});

test("configuration loads atomically and can be retried after a missing or invalid rule set", async () => {
  let mode = "missing";
  const { StriveStorage } = load("storage.js", { fetch: async (url, opts) => {
    assert.equal(opts.mode, "same-origin");
    assert.equal(opts.redirect, "error");
    assert.equal(opts.body, undefined);
    const rules = url.endsWith("rules_matrix.json");
    return { ok: !rules || mode !== "missing", json: async () =>
      rules && mode === "invalid" ? { rules: [] } : JSON.parse(read(url)) };
  } });
  await assert.rejects(StriveStorage.loadAllEngineConfigs(), /rules_matrix/);
  mode = "invalid";
  await assert.rejects(StriveStorage.loadAllEngineConfigs(), /rules_matrix/);
  mode = "ready";
  const cfg = await StriveStorage.loadAllEngineConfigs();
  assert.ok(cfg.rulesMatrix.rules.length > 0);
});

test("legacy cleanup requests deletion only and reports blocked, failed or unavailable storage", async () => {
  const { StriveStorage } = load("storage.js");
  assert.equal(await StriveStorage.clearLegacyCache(), false);
  for (const event of ["onsuccess", "onblocked", "onerror"]) {
    const calls = [];
    const { StriveStorage } = load("storage.js", { indexedDB: {
      deleteDatabase(name) {
        calls.push(name);
        const req = {};
        queueMicrotask(() => req[event]());
        return req;
      }
    } });
    assert.equal(await StriveStorage.clearLegacyCache(), event === "onsuccess");
    assert.deepEqual(calls, ["StriveAnalyzerDB"]);
  }
});
