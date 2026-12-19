const test = require("node:test");
const assert = require("node:assert/strict");
global.window = {};
require("../docs/js/movement.js");
for (const part of ["upper", "arms", "legs", "core", "extra"])
  require("../docs/js/atlas-" + part + ".js");
require("../docs/js/muscles.js");
require("../docs/js/animator.js");
require("../docs/js/technique.js");
const { guides, categories, match, trigger, search } = window.StriveTechnique;
const musclesApi = window.StriveMuscles;
const animator = window.StriveAnimator;

test("All 100 techniques have categories, 3 distinct SVGs, cues, muscle heatmaps and smooth animations", () => {
  assert.equal(guides.length, 100);
  assert.equal(new Set(guides.map((g) => g.id)).size, 100);
  assert.equal(Object.keys(categories).length, 6);
  assert.equal(guides.filter((g) => g.video).length, 30);

  const illustrations = new Set();
  for (const guide of guides) {
    assert.ok(guide.name && guide.variant && guide.gear, guide.id);
    assert.ok(categories[guide.category], "missing category: " + guide.id);
    assert.ok(guide.pattern && guide.patternName, "missing pattern: " + guide.id);
    for (const name of guide.aliases) assert.equal(match(name), guide);
    assert.equal(guide.labels.length, 3);
    assert.equal(guide.cues.length, 3);
    assert.ok(guide.back && guide.check);
    assert.match(guide.source[1], /^https:\/\//);
    if (guide.video) assert.match(guide.video[1], /^[a-zA-Z0-9_-]{11}$/);
    assert.ok(
      [...guide.labels, ...guide.cues].every((x) => x.trim().length > 0),
    );

    // 3 distinct phase illustrations
    const art = guide.labels.map((_, i) => window.StriveMovement(guide.id, i));
    assert.equal(new Set(art).size, 3, guide.id);
    for (const svg of art) {
      illustrations.add(svg);
      assert.match(svg, /^<svg [^>]*viewBox="[^"]+"[^>]*>.*<\/svg>$/s);
      assert.doesNotMatch(svg, /NaN|undefined|Infinity|<script/);
    }

    // Smooth full-ROM animation across all intermediate positions
    const compiled = animator.compile(guide.id);
    assert.equal(compiled.smooth, true, "not smooth: " + guide.id);
    for (const u of [0, 0.25, 0.5, 0.75, 1]) {
      const frame = animator.frameAt(guide.id, u);
      assert.match(frame, /^<svg [^>]*viewBox="[^"]+"[^>]*>.*<\/svg>$/s);
      assert.doesNotMatch(frame, /NaN|undefined|Infinity|<script/);
    }

    // Red muscle engagement heatmap
    const ranked = musclesApi.ranked(guide.id);
    assert.ok(ranked.length >= 1, "no muscles: " + guide.id);
    assert.equal(ranked[0].level, 4, "no primary muscle: " + guide.id);
    const mapSvg = musclesApi.svg(guide.id);
    assert.match(mapSvg, /^<svg [^>]*viewBox="0 0 578 536"[^>]*>.*<\/svg>$/s);
    assert.match(mapSvg, /#980a13/);
    assert.doesNotMatch(mapSvg, /NaN|undefined|Infinity|<script/);
  }
  assert.equal(illustrations.size, 300);
});

test("Interactive body picker covers all 17 anatomical regions and ranks exercises by engagement", () => {
  const pickerSvg = musclesApi.svg(null, { interactive: true, selected: "chest" });
  assert.match(pickerSvg, /data-muscle="chest"/);
  assert.match(pickerSvg, /is-selected/);
  for (const id of Object.keys(musclesApi.muscles)) {
    assert.match(pickerSvg, new RegExp(`data-muscle="${id}"`));
    const list = musclesApi.forMuscle(id, 1);
    assert.ok(list.length >= 1, "no exercises for muscle: " + id);
    assert.equal(list[0].level, 4, "no prime mover exercise for: " + id);
    for (let i = 1; i < list.length; i++) {
      assert.ok(list[i - 1].level >= list[i].level, "unsorted: " + id);
    }
  }
});

test("Bilingual search filters by equipment and category while keeping variants separate", () => {
  assert.deepEqual(
    search("spiecia", "cable").map((g) => g.id),
    ["cable-crunch"],
  );
  assert.deepEqual(
    search("Romanian deadlift", "db").map((g) => g.id),
    ["dumbbell-romanian-deadlift"],
  );
  assert.deepEqual(search("leg press", "bar"), []);
  assert.equal(search("", "", "chest").length, 13);
  assert.equal(search("", "", "back").length, 15);
  assert.equal(search("", "", "shoulders").length, 16);
  assert.equal(search("", "", "arms").length, 18);
  assert.equal(search("", "", "legs").length, 26);
  assert.equal(search("", "", "core").length, 12);
  assert.deepEqual(
    search("wyciskanie", "bar", "arms").map((g) => g.id),
    ["barbell-lying-triceps-extension", "close-grip-bench-press"],
  );
  assert.match(
    trigger({ name: "Dumbbell curl" }, { category: "Dumbbell" }),
    /data-tech="dumbbell-curl"/,
  );
  assert.match(
    trigger({ name: "Dumbbell curl" }, { category: "Barbell" }),
    /data-tech=""/,
  );
  assert.match(trigger({ name: "Martwy robak" }), /data-tech="dead-bugs"/);
  assert.match(trigger({ name: "Pallof press" }), /data-tech="pallof-press"/);
});

test("Use the directory for ambiguous names or conflicting equipment", () => {
  assert.equal(match("WYCISKANIE SZTANGI LEZAC").id, "bench");
  assert.equal(match("Romanian Deadlift (Barbell)").id, "rdl");
  assert.equal(match("Sumo deadlift").id, "sumo-deadlift");
  assert.equal(match("Incline bench press").id, "incline-bench-press");
  assert.equal(match("Chin up").id, "chin-up");
  for (const name of [
    "Squat",
    "Push press",
    "Knee push up",
    "Row",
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
