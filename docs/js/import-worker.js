"use strict";

importScripts("./parser.js");

// SQLite IDs can be 64-bit integers. Keep values outside JavaScript's safe
// integer range as exact strings so related rows still join by the same ID.
function readRow(stmt) {
  const row = stmt.getAsObject(undefined, { useBigInt: true });
  for (const key of Object.keys(row)) {
    if (typeof row[key] !== "bigint") continue;
    const number = Number(row[key]);
    row[key] = Number.isSafeInteger(number) ? number : String(row[key]);
  }
  return row;
}

async function readSqlite(file) {
  let SQL;
  try {
    importScripts("../vendor/sql.js/sql-wasm.js");
    // Load only the packaged runtime. A missing asset must not cause another
    // request (or an unhandled Emscripten abort) during database processing.
    const response = await fetch("../vendor/sql.js/sql-wasm.wasm", { mode: "same-origin", redirect: "error" });
    if (!response.ok) throw new Error();
    const wasmBinary = new Uint8Array(await response.arrayBuffer());
    if (!WebAssembly.validate(wasmBinary)) throw new Error();
    SQL = await initSqlJs({ wasmBinary });
  } catch {
    throw new Error("Nie udało się załadować czytnika SQLite. Spróbuj ponownie lub wybierz eksport JSON.");
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  let db;
  try {
    db = new SQL.Database(bytes);
    const raw = {};
    // Table and column identifiers always come from the bundled schema.
    const [tables] = db.exec("SELECT name FROM sqlite_master WHERE type='table'");
    const present = new Set((tables?.values || []).map(([name]) => name));
    for (const [table, columns] of Object.entries(StriveParser.fields)) {
      if (!present.has(table)) continue;
      const [info] = db.exec(`PRAGMA table_info("${table}")`);
      const available = new Set((info?.values || []).map(row => row[1]));
      const projection = columns.filter(col => available.has(col)).map(col => `"${col}"`);
      if (!projection.length) continue;
      const stmt = db.prepare(`SELECT ${projection.join(", ")} FROM "${table}"`);
      try {
        raw[table] = [];
        while (stmt.step()) raw[table].push(readRow(stmt));
      } finally {
        stmt.free();
      }
    }
    return raw;
  } catch (error) {
    if (error instanceof RangeError || /memory|allocation/i.test(error.message)) throw new RangeError();
    throw new Error("Nie można odczytać bazy SQLite. Wybierz kompletną kopię zapasową Strive.");
  } finally {
    db?.close();
  }
}

async function readExport(file) {
  const head = await file.slice(0, 64).text();
  if (head.startsWith("SQLite format 3\0")) return readSqlite(file);
  if (!file.name.toLowerCase().endsWith(".json") && !head.trimStart().startsWith("{")) {
    throw new Error("Nieprawidłowy plik. Wybierz backup Strive (.db lub .json).");
  }
  const text = await file.text();
  try {
    // Modern JSON parsers expose the original token to the reviver. Only
    // request it for exports that may contain unquoted 64-bit identifiers.
    if (/"(?:id|\w+_id|superset_with)"\s*:\s*-?\d{16,}/.test(text)) {
      return JSON.parse(text, (key, value, context) =>
        Number.isInteger(value) && !Number.isSafeInteger(value) &&
        /^(id|\w+_id|superset_with)$/.test(key) && /^-?\d+$/.test(context?.source)
          ? context.source : value);
    }
    return JSON.parse(text);
  } catch (error) {
    if (error instanceof RangeError) throw error;
    throw new Error("Nieprawidłowy JSON. Wybierz pełny eksport Strive.");
  }
}

self.onmessage = async ({ data: file }) => {
  try {
    const raw = await readExport(file);
    self.postMessage({ result: StriveParser.compactStriveData(raw) });
  } catch (error) {
    self.postMessage({ error: error instanceof RangeError
      ? "Brak pamięci do odczytu pliku. Zamknij zbędne karty lub użyj urządzenia z większą ilością pamięci."
      : error.message || "Nie udało się odczytać pliku." });
  }
};
