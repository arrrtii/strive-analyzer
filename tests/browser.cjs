// Run with Playwright Core and Edge/Chromium. Every page request uses bundled files.
const { chromium } = require("playwright-core");
const { createDb, createData } = require("./imports-fixture.cjs");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const docs = path.resolve(__dirname, "../docs");
const assets = new Set(
  fs.readdirSync(docs, { recursive: true }).map((s) => s.replaceAll("\\", "/")),
);
const origin = "https://example.invalid/strive-analyzer/";
const errors = [],
  requests = [];

async function run(browser) {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 900 },
    timezoneId: "Europe/Warsaw",
  });
  page.setDefaultTimeout(4500);
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.error(e);
  });
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text());
  });
  let missing = "",
    hold;
  // Pause one asset to reproduce slow startup and simultaneous file choices.
  function delay(file) {
    const started = Promise.withResolvers(),
      resume = Promise.withResolvers();
    hold = { file, started, resume };
    return { waiting: started.promise, release: resume.resolve };
  }
  await page.context().route("**/*", async (route) => {
    const req = route.request();
    const file = req.url().slice(origin.length) || "index.html";
    requests.push([req.method(), req.url(), req.postDataBuffer()?.length]);
    if (
      !req.url().startsWith(origin) ||
      !assets.has(file) ||
      req.method() !== "GET"
    ) {
      errors.push("Unexpected request " + req.url());
      return route.abort();
    }
    if (missing === file) return route.fulfill({ status: 404, body: "" });
    if (hold?.file === file) {
      const { started, resume } = hold;
      hold = null;
      started.resolve();
      await resume.promise;
    }
    return route.fulfill({
      path: path.join(docs, file),
      ...(file.endsWith(".wasm") ? { contentType: "application/wasm" } : {}),
    });
  });
  const click = (s) => page.locator(s).first().click();
  const shown = (s) => page.isVisible(s);
  const input = (name, buffer) =>
    page.setInputFiles("#fileInput", {
      name,
      mimeType: "application/octet-stream",
      buffer,
    });
  const waitForName = (name) =>
    page.waitForFunction(
      (n) => document.querySelector("#sourceBadge").textContent === n,
      name,
    );
  const setView = (width) =>
    page.setViewportSize({ width, height: width < 900 ? 844 : 900 });
  const snap = async (name) => {
    if (process.env.SHOTS)
      await page.screenshot({
        path: path.join(process.env.SHOTS, name + ".png"),
        animations: "disabled",
      });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      page.viewportSize().width,
      name,
    );
  };
  const tab = async (t) =>
    click(
      (page.viewportSize().width <= 899 ? ".m-nav-btn" : ".nav-tab") +
        '[data-tab="' +
        t +
        '"]',
    );
  const demo = createData();
  // Same routine and rep count, 2.5 kg more on the final Thursday.
  for (const set of demo.routine_exercise_set_logs) {
    if (set.routine_exercise_log_id === 161) set.weight += 2.5;
  }
  const db = await createDb(demo);
  if (process.env.SHOTS)
    fs.writeFileSync(path.join(process.env.SHOTS, "training.db"), db);
  await page.goto(origin);
  await page.waitForSelector("#welcomeUploadBtn:enabled");
  await page.evaluate(() => document.fonts.ready);
  await snap("welcome");
  await setView(390);
  await snap("phone-welcome");
  await click(".welcome-actions .tech-open");
  assert.equal(await page.locator(".tech-directory button").count(), 100);
  assert.equal(await page.locator(".tech-group").count(), 6);
  await snap("atlas-mobile");
  await click('[data-tech-cat="core"]');
  assert.equal(await page.locator(".tech-directory button:visible").count(), 12);
  await click('[data-tech-cat=""]');
  await page.fill("#techQuery", "spiecia");
  await page.selectOption("#techGear", "cable");
  assert.equal(await page.locator(".tech-directory button:visible").count(), 1);
  await click('[data-tech="cable-crunch"]');
  assert.equal(await page.locator("#techDialog a").count(), 2);
  assert.equal(await page.locator("#techDialog .tech-anim svg").count(), 1);
  assert.equal(await page.locator("#techDialog .tech-muscles svg").count(), 1);
  await click(".tech-home");
  assert.equal(await page.inputValue("#techQuery"), "spiecia");
  assert.equal(await page.inputValue("#techGear"), "cable");
  await page.fill("#techQuery", "");
  await page.selectOption("#techGear", "");
  await click('[data-tech-tab="body"]');
  await page.locator('#techBodySvgWrap [data-muscle="lats_upper_back"] path').first().click();
  assert.match(await page.innerText("#techBodyResults h3"), /Plecy/);
  await snap("phone-body-picker");
  await setView(1366);
  await snap("body-picker");
  await click('#techBodyResults [data-tech="chin-up"]');
  const animBefore = await page.locator(".anim-stage").innerHTML();
  await click('[data-anim="toggle"]');
  await page.locator(".anim-scrub").fill("42");
  await page.locator(".anim-scrub").dispatchEvent("input");
  const animMid = await page.locator(".anim-stage").innerHTML();
  assert.notEqual(animBefore, animMid);
  await click('[data-anim-speed="0.5"]');
  await snap("technique-chinup");
  await click(".tech-home");
  assert.match(await page.innerText("#techBodyResults h3"), /Plecy/);
  await click('[data-tech-tab="catalog"]');
  await snap("atlas-desktop");
  await setView(390);
  await click('[data-tech="rdl"]');
  await snap("phone-technique");
  await page.keyboard.press("Escape");
  await setView(320);
  const narrowFailures = await page.evaluate(() => {
    const atlas = window.StriveTechnique;
    const dialog = document.querySelector("#techDialog");
    const errors = [];
    for (const guide of atlas.guides) {
      atlas.open(guide.id);
      if (
        dialog.scrollWidth > dialog.clientWidth ||
        !dialog.querySelector(".tech-anim svg") ||
        !dialog.querySelector(".tech-muscles svg") ||
        [...dialog.querySelectorAll("svg")].some(
          (svg) => !svg.getBBox().width || !svg.getBBox().height,
        )
      )
        errors.push(guide.id);
    }
    dialog.close();
    return errors;
  });
  assert.deepEqual(narrowFailures, []);
  await setView(390);
  await click(".welcome-actions .lib-open");
  await page.fill("#libQuery", "bench press");
  await click('[data-lib-add="bench-press"]');
  await click('button[data-view="plan"]');
  await page.fill('#libRows [data-key="sets"]', "4");
  await snap("phone-planner");
  await setView(1366);
  await page.fill("#libQuery", "");
  await page.selectOption("#libCategory", "core");
  assert.equal(await page.locator("#libResults .lib-option").count(), 12);
  await page.selectOption("#libCategory", "");
  await click("#libBodyToggle");
  await page.locator('#libBodyPanel [data-muscle="chest"] path').first().click();
  assert.equal(await page.inputValue("#libMuscle"), "chest");
  await snap("planner-body");
  await click('[data-action="clear-muscle"]');
  await click("#libBodyToggle");
  await snap("planner");
  assert.equal(await page.locator("#libResults [data-guide]").count(), 100);
  const mismatches = await page.evaluate(() => {
    const invalid = [];
    for (const button of document.querySelectorAll(
      "#libResults [data-guide]",
    )) {
      button.click();
      const card = window.StriveTechnique.guides.find(
        (g) => g.id === button.dataset.guide,
      );
      const dialog = document.querySelector("#techDialog");
      const title = button
        .closest(".lib-option")
        .querySelector("strong").textContent;
      if (
        !dialog.open ||
        dialog.querySelector("h2").textContent !== card.name ||
        dialog.querySelectorAll(".tech-art svg").length !== 3 ||
        dialog.querySelectorAll(".tech-muscles svg").length !== 1 ||
        dialog.querySelectorAll(".tech-anim svg").length !== 1 ||
        window.StriveTechnique.match(title)?.id !== card.id ||
        dialog.scrollWidth > dialog.clientWidth ||
        dialog.innerHTML.includes("undefined")
      )
        invalid.push(title);
      dialog.close();
    }
    return invalid;
  });
  assert.deepEqual(mismatches, []);
  await click('[data-guide="bench"]');
  assert.equal(await page.locator(".tech-art svg").count(), 3);
  await snap("technique");
  await page.keyboard.press("Escape");
  assert(await shown("#libraryDialog"));
  const planDownload = page.waitForEvent("download");
  await click("#libExport");
  assert.match(
    fs.readFileSync(await (await planDownload).path(), "utf8"),
    /4 × 8/,
  );
  await page.keyboard.press("Escape");
  await click("#welcomeKbBtn");
  assert.equal(await page.locator(".kb-card").count(), 8);
  await click("#backHome");
  await input("training.db", db);
  await waitForName("training.db");
  await snap("report");
  await click(".sb-panel > summary");
  assert.equal(await page.locator(".sb-row").count(), 15);
  await click(".sb-row > summary");
  await page
    .locator(".sb-panel")
    .evaluate((el) => el.scrollIntoView({ block: "start" }));
  await snap("muscle-balance");
  await click('.sb-detail [data-pick-muscle="chest"]');
  assert.equal(await page.inputValue("#libMuscle"), "chest");
  assert.equal(await page.inputValue('#libRows [data-key="sets"]'), "4");
  await page.keyboard.press("Escape");
  await click(".sb-panel > summary");
  await page.evaluate(() => window.scrollTo(0, 0));
  assert.match(await page.innerText("#systemVerdictBody"), /Brak Pull/);
  assert.doesNotMatch(await page.innerText("#systemVerdictBody"), /9[.,]9:1/);
  await setView(320);
  await snap("small-report");
  await setView(768);
  await snap("tablet-report");
  await setView(1366);
  assert.match(await page.innerText("#activeScopeLabel"), /16/);
  assert(await shown("#advice h1"));
  assert.match(await page.innerText("#advice h1"), /\+2,5 kg/);
  await click('[data-do="evidence"]');
  assert.match(await page.innerText("#exDetailBody h2"), /Bench Press/);
  await click('#exDetailBody [data-tech="bench"]');
  assert.match(await page.innerText("#techHeading"), /Wyciskanie/);
  await page.keyboard.press("Escape");
  assert(await shown(".pt-dot"));
  await tab("overview");
  if (await shown("[data-do=next]")) await click("[data-do=next]");
  await page.locator(".pat-row button").first().press("Enter");
  assert(await shown(".pat-detail-row"));
  await click("#filtersBtn");
  await click('[data-days="28"]');
  assert.match(await page.innerText("#activeScopeLabel"), /siłowe: 8/);
  await click("#filtersBtn");
  await tab("data");
  await click("#aiGenBtn");
  const md = await page.inputValue("#aiPreviewBox");
  assert.match(md, /8 sesji siłowych/);
  assert.match(md, /## Wskazówki/);
  assert(!md.includes("training.db"));
  const download = page.waitForEvent("download");
  await click("#aiDownloadBtn");
  assert.equal(fs.readFileSync(await (await download).path(), "utf8"), md);
  await click("#exportScopedOnly");
  assert.equal(await page.inputValue("#aiPreviewBox"), "");
  assert(await page.isDisabled("#aiDownloadBtn"));
  await click("#aiGenBtn");
  assert.match(await page.inputValue("#aiPreviewBox"), /16 sesji siłowych/);
  await tab("overview");
  await click("#filtersBtn");
  await click('[data-pid="CUSTOM"]');
  await click("#routinesDrawer input:checked");
  await click("#routinesDrawer input:checked");
  assert(!(await shown("#auditContent")));
  await tab("data");
  assert(await page.isChecked("#exportScopedOnly"));
  assert(await page.isDisabled("#aiGenBtn"));
  await tab("overview");
  await click('[data-do="reset"]');
  await click("#filtersBtn");
  await click('[data-mode="templates"]');
  await snap("templates");
  assert(!(await shown("#balancePanel")));
  assert.match(await page.innerText("#advice"), /symulacja/i);
  await click('[data-do="evidence"]');
  assert(!(await shown(".pt-dot")));
  await snap("planned-exercises");
  assert.match(await page.innerText("#exDetailBody"), /Tydz\. 1/);
  await tab("data");
  await click("#aiGenBtn");
  assert.match(await page.inputValue("#aiPreviewBox"), /SYMULACJA SZABLONU/);
  await tab("compare");
  await snap("compare");
  await click("#cmpChipsA input:checked");
  await click("#cmpChipsA input:checked");
  assert.match(await page.innerText("#compareSummaryGrid"), /Brak sesji/);
  await tab("sessions");
  await click(".sess-head");
  await snap("planned-sessions");
  await tab("overview");
  await click('[data-mode="logs"]');
  await click("#themeToggleBtn");
  await setView(390);
  await snap("phone-report");
  await tab("exercises");
  await click(".ex-row-card");
  await snap("phone-detail");
  await page.fill("#exSearch", "zzzz");
  await click("#exBackBtn");
  assert(await shown("#exListCol"));
  await click("#clearSearch");
  await click(".ex-row-card");
  assert(await shown(".pt-dot"));
  await tab("sessions");
  await click(".sess-head");
  await snap("phone-journal");
  await tab("overview");
  await click("#filtersBtn");
  await snap("phone-filters");
  await input("wrong.json", Buffer.from('{"routines":{}}'));
  await page.waitForSelector("#alertBanner");
  assert.equal(await page.innerText("#sourceBadge"), "training.db");
  const template = createData();
  delete template.routine_logs;
  delete template.routine_exercise_logs;
  delete template.routine_exercise_set_logs;
  template.routines[0].name = "Plan <b>A</b>";
  const first = delay("vendor/sql.js/sql-wasm.wasm");
  await input("older.db", db);
  await first.waiting;
  await input("plan.json", Buffer.from(JSON.stringify(template)));
  await waitForName("plan.json");
  assert.equal(await page.locator("#libraryDialog").count(), 0);
  assert.equal(await page.locator(".sb-row").count(), 0);
  first.release();
  assert.match(await page.innerText("#kpiGrid"), /Plan <b>A<\/b>/);
  for (const id of ["dateFromInput", "dateToInput"])
    assert.equal(await page.inputValue("#" + id), "");
  for (const id of ["sessCountPill", "exCountPill"])
    assert.equal(await page.textContent("#" + id), "");
  await click('[data-mode="logs"]');
  await click('[data-do="switch"]');
  assert.match(await page.innerText("#activeScopeLabel"), /Symulacja/);
  await tab("compare");
  assert.match(
    await page.innerText("#compareExercisesWrap"),
    /Serie robocze na tydzień/,
  );
  assert.doesNotMatch(await page.innerText("#compareExercisesWrap"), /e1RM/);
  await page.selectOption("#cmpChipsB select", "4");
  await snap("phone-comparison");
  assert.equal(await page.inputValue("#cmpChipsA select"), "2");
  assert.match(
    await page.innerText("#compareExercisesWrap"),
    /Bench Press\s+6\s+12/,
  );
  await click("#cmpChipsA input:checked");
  await click("#cmpChipsA input:checked");
  assert.match(await page.innerText("#compareSummaryGrid"), /Brak sesji/);
  await tab("overview");
  assert.equal(
    await page.evaluate(() => localStorage.length + sessionStorage.length),
    0,
  );
  assert.deepEqual(await page.evaluate(() => indexedDB.databases()), []);
  const closing = delay("vendor/sql.js/sql-wasm.wasm");
  await input("pending.db", db);
  await closing.waiting;
  const reload = page.waitForEvent("load");
  await click("#closeFileBtn");
  closing.release();
  await reload;
  await page.waitForSelector("#welcomeUploadBtn:enabled");
  assert(!(await shown("#filterBar")));
  assert.equal(await page.inputValue("#aiPreviewBox"), "");
  missing = "data/rules_matrix.json";
  await page.reload();
  await page.waitForSelector("#retryConfig");
  assert(await page.isDisabled("#welcomeUploadBtn"));
  missing = "";
  await click("#retryConfig");
  await page.waitForSelector("#welcomeUploadBtn:enabled");
  missing = "vendor/sql.js/sql-wasm.wasm";
  await input("missing.db", db);
  await page.waitForSelector("#alertBanner");
  assert(!(await shown("#filterBar")));
  missing = "";
  await input("recovered.db", db);
  await waitForName("recovered.db");
  const config = delay("data/rules_matrix.json");
  await page.reload({ waitUntil: "domcontentloaded" });
  await config.waiting;
  await page.evaluate((data) => {
    for (const name of ["first.json", "last.json"]) {
      const transfer = new DataTransfer();
      transfer.items.add(new File([JSON.stringify(data)], name));
      window.dispatchEvent(new DragEvent("drop", { dataTransfer: transfer }));
    }
  }, createData());
  config.release();
  await waitForName("last.json");
  assert(
    requests.every(
      ([method, url, size]) =>
        method === "GET" && url.startsWith(origin) && !size,
    ),
  );
  assert.deepEqual(errors, []);
  console.log("Browser flows passed. Static GETs only:", requests.length);
}
(async () => {
  const browser = await chromium.launch({
    channel: process.env.CHANNEL || "msedge",
  });
  const timeout = setTimeout(() => {
    console.error("Browser test timed out");
    process.exitCode = 1;
    browser.close();
  }, 60000);
  try {
    await run(browser);
  } finally {
    clearTimeout(timeout);
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
