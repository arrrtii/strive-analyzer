"use strict";
// node --test tests/library.cjs. No files or exercise data from a user required.
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  categories,
  catalog,
  muscles,
  equipment,
  entry,
  createWeek,
  markdown,
  search,
} = require("../docs/js/library.js");
const taxonomy =
  require("../docs/data/engine_taxonomy.json").biomechanical_taxonomy;
const lookup = (id) => catalog.find((ex) => ex.id === id);

test("each muscle, category and equipment in the planner has multiple exercises", () => {
  const ids = taxonomy.muscle_groups.map((m) => m.muscle_id);
  assert.deepEqual(Object.keys(muscles).sort(), ids.sort());
  for (const id of ids) assert.ok(search("", id).length >= 2, id);
  for (const gear of Object.keys(equipment))
    assert.ok(search("", "", gear).length, gear);
  assert.equal(Object.keys(categories).length, 6);
  for (const cat of Object.keys(categories))
    assert.ok(search("", "", "", cat).length >= 10, cat);
});

test("unique article links, categories and registered tags for every exercise", () => {
  assert.equal(catalog.length, 100);
  assert.equal(new Set(catalog.map((ex) => ex.id)).size, catalog.length);
  for (const ex of catalog) {
    assert.match(ex.url, /^https:\/\/www\.strengthlog\.com\/[a-z0-9-]+\/$/);
    assert.ok(ex.name && ex.en && equipment[ex.gear]);
    assert.ok(categories[ex.category] && ex.categoryName === categories[ex.category], ex.id);
    assert.ok(ex.tags.length && ex.tags.every((tag) => muscles[tag]));
    assert.ok(["s", "powt."].includes(ex.unit));
  }
});

test("filters intersect across query, muscle, equipment and category", () => {
  assert.deepEqual(search("KLATKA lawce", "chest", "bar"), [
    lookup("bench-press"),
  ]);
  assert.deepEqual(search("rdl", "hamstrings", "db"), [
    lookup("dumbbell-romanian-deadlift"),
  ]);
  assert.deepEqual(search("overhead press"), [lookup("overhead-press")]);
  assert.deepEqual(search("pallof", "", "cable", "core"), [
    lookup("pallof-press"),
  ]);
  assert.deepEqual(search("wyciskanie", "", "bar", "arms"), [
    lookup("barbell-lying-triceps-extension"),
    lookup("close-grip-bench-press"),
  ]);
  assert.deepEqual(search("pull-up", "calves"), []);
  assert.deepEqual(search("<script>"), []);
});

test("each of the 100 exercises maps to one distinct technique guide", () => {
  assert.equal(catalog.length, 100);
  assert.equal(new Set(catalog.map((x) => x.technique)).size, catalog.length);
  for (const ex of catalog.slice(8)) assert.equal(ex.technique, ex.id);
  const mapping = Object.fromEntries(
    catalog.slice(0, 8).map((x) => [x.id, x.technique]),
  );
  assert.deepEqual(mapping, {
    "bench-press": "bench",
    squat: "squat",
    deadlift: "deadlift",
    "pull-up": "pullup",
    "overhead-press": "press",
    "romanian-deadlift": "rdl",
    "barbell-row": "row",
    "push-up": "pushup",
  });
});

test("download follows the planned order and preserves independent goals and time units", () => {
  const week = createWeek();
  const first = entry(lookup("squat"));
  const next = entry(lookup("squat"));
  Object.assign(first, { sets: "4", amount: "5" });
  week[0].push(first, entry(lookup("plank")));
  week[6].push(next);
  const text = markdown(week);
  assert.match(
    text,
    /Poniedziałek[\s\S]*1\. \[Przysiad.*4 × 5 powt\.[\s\S]*2\. \[Deska.*30 s/,
  );
  assert.match(text, /Niedziela[\s\S]*1\. \[Przysiad.*3 × 8 powt\./);
  assert.ok(!text.includes("Wtorek"));
  assert.equal(markdown(createWeek()), "");
});

test("invalid inputs block the whole export, even on an inactive day", () => {
  const week = createWeek();
  week[1].push(entry(lookup("deadlift")));
  week[2].push(entry(lookup("pull-up")));
  for (const key of ["amount", "sets"]) {
    for (const value of ["", "0", "1.5", "-1", "1e2", "<b>2</b>"]) {
      week[1][0][key] = value;
      assert.equal(markdown(week), "");
    }
    week[1][0][key] = "5";
  }
  assert.ok(markdown(week));
});
