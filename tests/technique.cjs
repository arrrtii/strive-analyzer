const test = require("node:test");
const assert = require("node:assert/strict");
global.window = {};
require("../docs/js/movement.js");
for (const part of ["upper", "arms", "legs", "core"])
  require("../docs/js/atlas-" + part + ".js");
require("../docs/js/technique.js");
const { guides, match, trigger, search } = window.StriveTechnique;

test("Each technique has three distinct illustrations, cues and sources", () => {
  assert.equal(guides.length, 67);
  assert.equal(new Set(guides.map((g) => g.id)).size, 67);
  assert.equal(guides.filter((g) => g.video).length, 8);
  const illustrations = new Set();
  for (const guide of guides) {
    assert.ok(guide.name && guide.variant && guide.gear, guide.id);
    for (const name of guide.aliases) assert.equal(match(name), guide);
    assert.equal(guide.labels.length, 3);
    assert.equal(guide.cues.length, 3);
    assert.ok(guide.back && guide.check);
    assert.match(guide.source[1], /^https:\/\//);
    if (guide.video) assert.match(guide.video[1], /^[a-zA-Z0-9_-]{11}$/);
    assert.ok(
      [...guide.labels, ...guide.cues].every((x) => x.trim().length > 0),
    );
    const art = guide.labels.map((_, i) => window.StriveMovement(guide.id, i));
    assert.equal(new Set(art).size, 3);
    for (const svg of art) {
      illustrations.add(svg);
      assert.match(svg, /^<svg [^>]*viewBox="[^"]+"[^>]*>.*<\/svg>$/s);
      assert.doesNotMatch(svg, /NaN|undefined|Infinity|<script/);
    }
  }
  assert.equal(illustrations.size, 201);
});
test("Bilingual search keeps equipment variants separate", () => {
  assert.deepEqual(
    search("spiecia", "cable").map((g) => g.id),
    ["cable-crunch"],
  );
  assert.deepEqual(
    search("Romanian deadlift", "db").map((g) => g.id),
    ["dumbbell-romanian-deadlift"],
  );
  assert.deepEqual(search("leg press", "bar"), []);
  assert.match(
    trigger({ name: "Dumbbell curl" }, { category: "Dumbbell" }),
    /data-tech="dumbbell-curl"/,
  );
  assert.match(
    trigger({ name: "Dumbbell curl" }, { category: "Barbell" }),
    /data-tech=""/,
  );
  assert.match(trigger({ name: "Martwy robak" }), /data-tech="dead-bugs"/);
});
test("Use the directory for other variations or conflicting equipment", () => {
  assert.equal(match("WYCISKANIE SZTANGI LEZAC").id, "bench");
  assert.equal(match("Romanian Deadlift (Barbell)").id, "rdl");
  for (const name of [
    "Sumo deadlift",
    "Incline bench press",
    "Squat",
    "Push press",
    "Chin up",
    "Knee push up",
    "<img src=x>",
  ]) {
    assert.equal(match(name), undefined);
    assert.doesNotMatch(trigger({ name }), /<img|data-tech="[^"]/);
  }
  assert.match(
    trigger({ name: "Bench press" }, { category: "Machine" }),
    /data-tech=""/,
  );
  assert.match(
    trigger({ name: "Bench press" }, { category: "Barbell" }),
    /data-tech="bench"/,
  );
});
