const test = require("node:test");
const assert = require("node:assert/strict");
global.window = {};
require("../docs/js/movement.js");
require("../docs/js/technique.js");
const { guides, match, trigger } = window.StriveTechnique;

test("Each technique has three distinct illustrations, cues and sources", () => {
  assert.equal(guides.length, 8);
  for (const guide of guides) {
    for (const name of guide.aliases) assert.equal(match(name), guide);
    assert.equal(guide.labels.length, 3);
    assert.equal(guide.cues.length, 3);
    assert.ok(guide.back && guide.check);
    assert.match(guide.source[1], /^https:\/\//);
    assert.match(guide.video[1], /^[a-zA-Z0-9_-]{11}$/);
    const art = guide.labels.map((_, i) => window.StriveMovement(guide.id, i));
    assert.equal(new Set(art).size, 3);
    for (const svg of art) {
      assert.match(svg, /^<svg .*<\/svg>$/s);
      assert.doesNotMatch(svg, /NaN|undefined|Infinity|<script/);
    }
  }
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
