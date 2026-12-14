(function (global) {
  "use strict";

  const IDB_NAME = "StriveAnalyzerDB";
  const IDB_STORE = "backups";
  const IDB_KEY = "latest";

  function openIdb() {
    return new Promise((resolve, reject) => {
      if (!global.indexedDB) {
        reject(new Error("Przeglądarka nie obsługuje IndexedDB."));
        return;
      }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: "key" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveLocalCache(sourceName, data) {
    const db = await openIdb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put({
        key: IDB_KEY,
        sourceName,
        savedAt: new Date().toISOString(),
        data,
      });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function loadLocalCache() {
    try {
      const db = await openIdb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch (_) {
      return null;
    }
  }

  async function clearLocalCache() {
    const db = await openIdb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(IDB_KEY);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function tryFetchLocalServerBackups() {
    try {
      const host = (global.location && global.location.hostname) || "";
      if (!host || host.endsWith(".github.io")) return null;
      const resp = await fetch("./api/backups", { cache: "no-store" });
      if (!resp.ok) return null;
      const ct = resp.headers.get("content-type") || "";
      if (!ct.includes("application/json")) return null;
      return await resp.json();
    } catch (_) {
      return null;
    }
  }

  async function loadFromLocalServer(path) {
    const url = path ? `./api/raw?path=${encodeURIComponent(path)}` : "./api/raw";
    const resp = await fetch(url, { cache: "no-store" });
    const data = await resp.json();
    if (!resp.ok || data.error) {
      throw new Error(data.error || "Błąd wczytywania pliku z lokalnego serwera.");
    }
    return data;
  }

  async function fetchJsonAsset(path) {
    try {
      const resp = await fetch(path, { cache: "no-store" });
      if (!resp.ok) return null;
      return await resp.json();
    } catch (_) {
      return null;
    }
  }

  async function loadSystemsKnowledgeBase() {
    return fetchJsonAsset("./data/systems_kb.json");
  }

  async function loadEngineTaxonomy() {
    return fetchJsonAsset("./data/engine_taxonomy.json");
  }

  async function loadRulesMatrix() {
    return fetchJsonAsset("./data/rules_matrix.json");
  }

  async function loadAllEngineConfigs() {
    const [taxonomy, kb, rulesMatrix] = await Promise.all([
      loadEngineTaxonomy(),
      loadSystemsKnowledgeBase(),
      loadRulesMatrix(),
    ]);
    return { taxonomy, kb, rulesMatrix };
  }

  global.StriveStorage = {
    saveLocalCache,
    loadLocalCache,
    clearLocalCache,
    tryFetchLocalServerBackups,
    loadFromLocalServer,
    loadSystemsKnowledgeBase,
    loadEngineTaxonomy,
    loadRulesMatrix,
    loadAllEngineConfigs,
  };
})(window);
