// Synthetic training data only. Reuse the shipped SQLite build for the test DB.
const initSqlJs = require("../docs/vendor/sql.js/sql-wasm.js");

function createData() {
  const data = {
    exercises: [
      { id: 1, name_en: "Bench Press", name_pl: "Wyciskanie", body_parts: "chest", category: "barbell" },
      { id: 2, name_en: "Squat", name_pl: "Przysiad", body_parts: "quads", category: "barbell" },
    ],
    routines: [{ id: 1, name: "FBW A" }, { id: 2, name: "FBW B" }],
    routine_exercises: [],
    routine_exercise_sets: [],
    routine_logs: [],
    routine_exercise_logs: [],
    routine_exercise_set_logs: [],
  };
  for (const routine of data.routines) {
    for (const ex of data.exercises) {
      const id = routine.id * 10 + ex.id;
      data.routine_exercises.push({ id, routine_id: routine.id, exercise_id: ex.id, order: ex.id });
      for (let order = 0; order < 3; order++) {
        data.routine_exercise_sets.push({ routine_exercise_id: id, order, reps: 8, weight: 50 + 10 * ex.id });
      }
    }
  }
  for (let i = 0; i < 16; i++) {
    const routine = data.routines[i % 2];
    const start = Date.UTC(2026, 0, 5 + Math.floor(i / 2) * 7 + (i % 2) * 3, 12) / 1000;
    data.routine_logs.push({ id: i + 1, routine_id: routine.id, started_at: start, ended_at: start + 3600 });
    for (const ex of data.exercises) {
      const id = (i + 1) * 10 + ex.id;
      data.routine_exercise_logs.push({ id, routine_log_id: i + 1, exercise_id: ex.id, order: ex.id });
      for (let order = 0; order < 3; order++) {
        data.routine_exercise_set_logs.push({
          routine_exercise_log_id: id, order, reps: 8, weight: 50 + 10 * ex.id + Math.floor(i / 4) * 2.5,
        });
      }
    }
  }
  return data;
}

async function createDb(data = createData()) {
  const SQL = await initSqlJs();
  const db = new SQL.Database();
  try {
    for (const [table, rows] of Object.entries(data)) {
      if (!rows.length) continue;
      const fields = Object.keys(rows[0]);
      db.run(`CREATE TABLE "${table}" (${fields.map(f => `"${f}"`).join(", ")})`);
      for (const row of rows) {
        db.run(`INSERT INTO "${table}" VALUES (${fields.map(() => "?")})`, fields.map(f => row[f]));
      }
    }
    db.run("CREATE TABLE unrelated (payload BLOB)");
    db.run("INSERT INTO unrelated VALUES (zeroblob(131072))");
    return Buffer.from(db.export());
  } finally {
    db.close();
  }
}

module.exports = { createData, createDb };
