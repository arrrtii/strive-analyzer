(function (global) {
  "use strict";

  // The old release kept the latest workout here. Delete only this app's
  // database, without opening it or reading any saved content.
  function clearLegacyCache() {
    return new Promise(resolve => {
      try {
        const req = global.indexedDB.deleteDatabase("StriveAnalyzerDB");
        req.onsuccess = () => resolve(true);
        req.onblocked = req.onerror = () => resolve(false);
      } catch {
        // Browsers can deny storage entirely, including access to the getter.
        resolve(false);
      }
    });
  }

  async function loadAsset(name, validate) {
    try {
      const response = await fetch("./data/" + name, { cache: "no-cache", mode: "same-origin", redirect: "error" });
      if (response.ok) {
        const data = await response.json();
        if (validate(data)) return data;
      }
    } catch {
      // Do not continue an audit with a partially loaded configuration.
    }
    throw new Error(`Nie można wczytać konfiguracji ${name}. Sprawdź połączenie i spróbuj ponownie.`);
  }

  function validList(rows, key) {
    return Array.isArray(rows) && rows.length > 0 && rows.every(row => row?.[key]) &&
      new Set(rows.map(row => row[key])).size === rows.length;
  }

  async function loadAllEngineConfigs() {
    const [taxonomy, kb, rulesMatrix] = await Promise.all([
      loadAsset("engine_taxonomy.json", data => {
        const t = data.biomechanical_taxonomy;
        return data.engine_constants && validList(t.muscle_groups, "muscle_id") &&
          validList(t.movement_patterns, "pattern_id") && validList(t.exercise_categories_matrix, "category_id");
      }),
      loadAsset("systems_kb.json", data => validList(data.systems, "system_id")),
      loadAsset("rules_matrix.json", data => validList(data.rules, "rule_id") &&
        data.total_rules_count === data.rules.length && data.rules.every(({ conditions }) =>
          ["ALL", "ANY", "NOT_ALL"].includes(conditions?.logic) &&
          Array.isArray(conditions.clauses) && conditions.clauses.length > 0)),
    ]);
    return { taxonomy, kb, rulesMatrix };
  }

  global.StriveStorage = { clearLegacyCache, loadAllEngineConfigs };
})(window);
