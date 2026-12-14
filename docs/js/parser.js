(function (global) {
  "use strict";

  const SQLJS_CDN = "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/";
  let sqlPromise = null;

  function loadSqlJs() {
    if (sqlPromise) return sqlPromise;
    sqlPromise = new Promise((resolve, reject) => {
      if (typeof global.initSqlJs === "function") {
        global.initSqlJs({ locateFile: (f) => SQLJS_CDN + f }).then(resolve, reject);
        return;
      }
      const script = document.createElement("script");
      script.src = SQLJS_CDN + "sql-wasm.js";
      script.async = true;
      script.onload = () => {
        if (typeof global.initSqlJs !== "function") {
          reject(new Error("Nie udało się zainicjować sql.js."));
          return;
        }
        global.initSqlJs({ locateFile: (f) => SQLJS_CDN + f }).then(resolve, reject);
      };
      script.onerror = () => reject(new Error("Brak połączenia z CDN sql.js (wymagane w trybie statycznym do odczytu .db)."));
      document.head.appendChild(script);
    });
    return sqlPromise;
  }

  function execToObjects(db, sql) {
    const res = db.exec(sql);
    if (!res || !res.length) return [];
    const { columns, values } = res[0];
    return values.map((row) => {
      const obj = {};
      for (let i = 0; i < columns.length; i++) {
        obj[columns[i]] = row[i];
      }
      return obj;
    });
  }

  async function parseSqliteBuffer(arrayBuffer) {
    try {
      const SQL = await loadSqlJs();
      const db = new SQL.Database(new Uint8Array(arrayBuffer));
      try {
        const tables = execToObjects(
          db,
          "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'"
        ).map((r) => r.name);

        const raw = {};
        for (const t of tables) {
          const safe = String(t).replace(/"/g, '""');
          raw[t] = execToObjects(db, `SELECT * FROM "${safe}"`);
        }
        return raw;
      } finally {
        db.close();
      }
    } catch (wasmErr) {
      // Fallback for offline local Python server (app.py)
      try {
        const resp = await fetch("./api/parse-db", {
          method: "POST",
          body: arrayBuffer,
        });
        if (resp.ok) {
          const parsed = await resp.json();
          if (parsed && !parsed.error) return parsed;
        }
      } catch (_) {
        // Ignore if not running behind app.py
      }
      throw wasmErr;
    }
  }

  /**
   * Keep 100% of workout logs, routines, timers, rules, notes, PRs and measurements,
   * while stripping unused dictionary exercises and multi-language bloat so IndexedDB/Supabase stay fast (~150 KB).
   */
  function compactStriveData(raw) {
    const usedIds = new Set();
    for (const r of raw.routine_exercises || []) usedIds.add(String(r.exercise_id));
    for (const r of raw.routine_exercise_logs || []) usedIds.add(String(r.exercise_id));
    for (const r of raw.personal_records || []) usedIds.add(String(r.exercise_id));
    for (const t of raw.timers || []) {
      if (t.owner_id && t.owner_id !== "defaultTimer") usedIds.add(String(t.owner_id));
    }

    const exercises = (raw.exercises || [])
      .filter((e) => usedIds.has(String(e.id)))
      .map((e) => ({
        id: e.id,
        name_en: e.name_en || null,
        name_pl: e.name_pl || null,
        category: e.category || null,
        body_parts: e.body_parts || null,
        secondary_body_parts: e.secondary_body_parts || null,
        movement_pattern: e.movement_pattern || null,
        count_double_volume: e.count_double_volume || 0,
      }));

    return {
      exercises,
      routines: raw.routines || [],
      routine_exercises: raw.routine_exercises || [],
      routine_exercise_sets: raw.routine_exercise_sets || [],
      routine_logs: raw.routine_logs || [],
      routine_exercise_logs: raw.routine_exercise_logs || [],
      routine_exercise_set_logs: raw.routine_exercise_set_logs || [],
      timers: raw.timers || [],
      routine_exercise_notes: raw.routine_exercise_notes || [],
      routine_notes: raw.routine_notes || [],
      routine_progression_rules: raw.routine_progression_rules || [],
      personal_records: raw.personal_records || [],
      measurements: raw.measurements || [],
    };
  }

  function isSqliteHeader(bytes) {
    if (!bytes || bytes.length < 15) return false;
    const magic = "SQLite format 3";
    for (let i = 0; i < magic.length; i++) {
      if (bytes[i] !== magic.charCodeAt(i)) return false;
    }
    return true;
  }

  async function parseFile(file) {
    const name = file.name || "backup";
    const buf = await file.arrayBuffer();
    const bytes = new Uint8Array(buf);

    if (isSqliteHeader(bytes)) {
      const raw = await parseSqliteBuffer(buf);
      if (!raw || (!raw.routine_logs && !raw.routines && !raw.exercises)) {
        throw new Error("Ten plik SQLite nie wygląda na bazę ze Strive.");
      }
      return { name, data: compactStriveData(raw) };
    }

    const headText = new TextDecoder("utf-8", { fatal: false }).decode(bytes.subarray(0, 64)).trimStart();
    if (name.toLowerCase().endsWith(".json") || headText.startsWith("{")) {
      const text = new TextDecoder("utf-8").decode(bytes);
      const raw = JSON.parse(text);
      if (!raw || (!raw.routine_logs && !raw.routines && !raw.exercises)) {
        throw new Error("Ten plik JSON nie zawiera tabel Strive.");
      }
      return { name, data: compactStriveData(raw) };
    }

    throw new Error("Nieprawidłowy plik. Wybierz backup Strive (.db lub .json).");
  }

  global.StriveParser = {
    parseFile,
    compactStriveData,
  };
})(window);
