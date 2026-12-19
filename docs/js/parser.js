(function (global) {
  "use strict";

  // The same allowlist drives SQLite projections and the JSON adapter. It also
  // keeps extra columns (e.g. images) out of the worker's response.
  const fields = {
    exercises: ["id", "name_en", "name_pl", "category", "body_parts", "secondary_body_parts", "movement_pattern", "count_double_volume"],
    routines: ["id", "name", "created_at", "deleted_at"],
    routine_exercises: ["id", "routine_id", "exercise_id", "order", "timer", "superset_with", "is_next_deload"],
    routine_exercise_sets: ["routine_exercise_id", "order", "type", "weight", "reps", "reps_min", "reps_max", "rpe"],
    routine_logs: ["id", "routine_id", "name", "started_at", "created_at", "ended_at"],
    routine_exercise_logs: ["id", "routine_log_id", "exercise_id", "order", "is_deload", "superset_with"],
    routine_exercise_set_logs: ["routine_exercise_log_id", "order", "type", "weight", "reps", "rpe"],
    timers: ["owner_id", "seconds", "warmup_seconds", "auto"],
    routine_exercise_notes: ["owner_id", "type", "note"],
    routine_notes: ["owner_id", "note"],
    routine_progression_rules: ["routine_id", "kind", "action_kind", "action_field", "action_value", "action_value_auto", "condition_kind", "condition_scope"],
    personal_records: ["exercise_id", "routine_log_id", "routine_exercise_log_id", "achieved_at", "bodyweight_kg", "weight", "reps", "value", "type"],
    measurements: ["created_at", "weight", "bf", "note"],
  };

  const requiredKeys = {
    exercises: ["id"],
    routines: ["id"],
    routine_exercises: ["id", "routine_id", "exercise_id"],
    routine_exercise_sets: ["routine_exercise_id"],
    routine_logs: ["id"],
    routine_exercise_logs: ["id", "routine_log_id", "exercise_id"],
    routine_exercise_set_logs: ["routine_exercise_log_id"],
  };
  const numeric = new Set(["reps", "reps_min", "reps_max", "weight", "rpe", "order", "seconds", "bodyweight_kg"]);
  const text = new Set(["name", "name_en", "name_pl", "category", "movement_pattern", "body_parts", "secondary_body_parts"]);
  const validNumber = value => (typeof value === "number" || (typeof value === "string" && value.trim())) && Number.isFinite(Number(value));
  const validId = value => typeof value === "string" ? value.trim().length > 0 : Number.isSafeInteger(value);

  function compactStriveData(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Nieprawidłowy format danych Strive.");
    const data = {};
    const ids = {};
    for (const [table, columns] of Object.entries(fields)) {
      const rows = raw[table] === undefined ? [] : raw[table];
      if (!Array.isArray(rows)) throw new Error(`Oczekiwano listy w tabeli ${table}.`);
      ids[table] = new Set();
      data[table] = rows.map((row, i) => {
        const invalid = field => new Error(`Nieprawidłowe dane: ${table}, wiersz ${i + 1}, pole ${field}.`);
        if (!row || typeof row !== "object" || Array.isArray(row)) throw invalid("rekord");
        for (const key of requiredKeys[table] || []) {
          if (!validId(row[key])) throw invalid(key);
        }
        if (columns.includes("id")) {
          const key = String(row.id);
          if (ids[table].has(key)) throw invalid("id (duplikat)");
          ids[table].add(key);
        }
        if (table === "routine_logs") {
          const start = row.started_at || row.created_at;
          if (!validNumber(start) || start <= 0 || start > 8640000000000000) throw invalid("started_at / created_at");
        }
        const result = {};
        for (const column of columns) {
          let value = row[column];
          if (value === undefined) continue;
          if (value != null) {
            if (column === "body_parts" || column === "secondary_body_parts") {
              if (Array.isArray(value) && value.every(item => typeof item === "string")) value = value.join(",");
            }
            if (text.has(column) && typeof value !== "string") throw invalid(column);
            if (numeric.has(column) && !validNumber(value)) throw invalid(column);
            if (typeof value === "object") throw invalid(column);
          }
          result[column] = value;
        }
        return result;
      });
    }

    // A routine name or an exercise dictionary alone is not an analyzable plan.
    // Log exports may legitimately omit the current routine templates.
    const logged = new Set(data.routine_exercise_logs
      .filter(row => ids.routine_logs.has(String(row.routine_log_id)) && ids.exercises.has(String(row.exercise_id)))
      .map(row => String(row.id)));
    const hasHistory = data.routine_exercise_set_logs.some(row =>
      row.type !== "warmup" && row.reps > 0 && logged.has(String(row.routine_exercise_log_id)));
    const planned = new Set(data.routine_exercises
      .filter(row => ids.routines.has(String(row.routine_id)) && ids.exercises.has(String(row.exercise_id)))
      .map(row => String(row.id)));
    const hasPlan = data.routine_exercise_sets.some(row =>
      row.type !== "warmup" && planned.has(String(row.routine_exercise_id)));
    if (!hasHistory && !hasPlan) {
      throw new Error("Nie znaleziono serii roboczych w historii ani w szablonach. Wybierz pełny eksport Strive.");
    }

    const used = new Set();
    for (const table of ["routine_exercise_logs", "routine_exercises", "personal_records"]) {
      for (const row of data[table]) used.add(String(row.exercise_id));
    }
    for (const timer of data.timers) used.add(String(timer.owner_id));
    data.exercises = data.exercises.filter(row => used.has(String(row.id)));
    return data;
  }

  // One short-lived worker per import releases SQLite's memory on completion,
  // cancellation or failure. A retry always initializes a fresh WASM runtime.
  function parseFile(file, { signal } = {}) {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) return reject(signal.reason);
      const worker = new Worker("./js/import-worker.js");
      const finish = (callback, value) => {
        signal?.removeEventListener("abort", cancel);
        worker.terminate();
        callback(value);
      };
      const cancel = () => finish(reject, signal.reason);
      signal?.addEventListener("abort", cancel, { once: true });
      worker.onmessage = ({ data }) => {
        if (data.error) finish(reject, new Error(data.error));
        else finish(resolve, { name: file.name || "backup", data: data.result });
      };
      worker.onerror = worker.onmessageerror = () => finish(reject, new Error(
        "Nie udało się odczytać pliku. Odśwież stronę lub spróbuj ponownie po zwolnieniu pamięci."
      ));
      try {
        worker.postMessage(file);
      } catch (error) {
        finish(reject, error);
      }
    });
  }

  global.StriveParser = { parseFile, compactStriveData, fields };
})(self);
