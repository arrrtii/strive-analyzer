// Full range-of-motion SVG kinematic animator for all 100 atlas exercises.
// Interpolates matching SVG geometry attributes across the 3 technique phases
// using monotone cubic Hermite splines (zero overshoot on fixed supports).
(() => {
  "use strict";

  const HOLDS = new Set(["plank", "side-plank", "hollow-hold"]);
  const ROUNDTRIP = new Set(["cable-pull-through"]);
  const ATTR_RE =
    /\b(d|points|cx|cy|r|rx|ry|x|y|x1|y1|x2|y2|width|height|transform|viewBox)="([^"]*)"/g;
  const NUM_RE = /-?\d+(?:\.\d+)?/g;

  function tokenize(svgStr) {
    const chunks = [];
    const nums = [];
    let last = 0;
    ATTR_RE.lastIndex = 0;
    let m;
    while ((m = ATTR_RE.exec(svgStr))) {
      const valStart = m.index + m[0].indexOf('"') + 1;
      const valEnd = valStart + m[2].length;
      let cursor = valStart;
      NUM_RE.lastIndex = 0;
      let n;
      while ((n = NUM_RE.exec(m[2]))) {
        const absStart = valStart + n.index;
        chunks.push(svgStr.slice(last, absStart));
        nums.push(Number(n[0]));
        last = absStart + n[0].length;
        cursor = last;
      }
      if (cursor < valEnd) {
        // Defer remaining slice to next chunk or tail
      }
    }
    chunks.push(svgStr.slice(last));
    return { chunks, nums };
  }

  // Monotone piecewise cubic Hermite spline through (0, y0), (0.5, y1), (1, y2).
  function pchip(y0, y1, y2, u) {
    if (y0 === y1 && y1 === y2) return y0;
    const d0 = y1 - y0;
    const d1 = y2 - y1;
    const mMid = d0 * d1 <= 0 ? 0 : (2 * d0 * d1) / (d0 + d1);
    let a, b, ma, mb, s;
    if (u <= 0.5) {
      a = y0;
      b = y1;
      ma = d0;
      mb = mMid;
      s = u * 2;
    } else {
      a = y1;
      b = y2;
      ma = mMid;
      mb = d1;
      s = (u - 0.5) * 2;
    }
    const s2 = s * s;
    const s3 = s2 * s;
    return (
      (2 * s3 - 3 * s2 + 1) * a +
      (s3 - 2 * s2 + s) * ma +
      (-2 * s3 + 3 * s2) * b +
      (s3 - s2) * mb
    );
  }

  const ease = (p) => 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, p)));

  const cache = new Map();

  function compile(id) {
    if (cache.has(id)) return cache.get(id);
    const draw = typeof window !== "undefined" ? window.StriveMovement : null;
    if (!draw) return null;
    const frames = [0, 1, 2].map((i) => draw(id, i));
    const toks = frames.map(tokenize);
    const smooth =
      toks[0].nums.length === toks[1].nums.length &&
      toks[1].nums.length === toks[2].nums.length &&
      toks[0].chunks.length === toks[1].chunks.length &&
      toks[1].chunks.length === toks[2].chunks.length &&
      toks[0].chunks.every(
        (c, i) => c === toks[1].chunks[i] && c === toks[2].chunks[i],
      );
    const entry = {
      id,
      frames,
      smooth,
      chunks: toks[0].chunks,
      n0: toks[0].nums,
      n1: toks[1].nums,
      n2: toks[2].nums,
    };
    cache.set(id, entry);
    return entry;
  }

  function frameAt(id, u) {
    const clamped = Math.max(0, Math.min(1, Number(u) || 0));
    const entry = compile(id);
    if (!entry) return "";
    if (!entry.smooth) {
      return entry.frames[clamped < 0.33 ? 0 : clamped < 0.67 ? 1 : 2];
    }
    const { chunks, n0, n1, n2 } = entry;
    let out = chunks[0];
    for (let i = 0; i < n0.length; i++) {
      const val = pchip(n0[i], n1[i], n2[i], clamped);
      out += (Math.round(val * 100) / 100) + chunks[i + 1];
    }
    return out;
  }

  // Convert normalized cycle progress [0..1] into movement parameter u [0..1]
  // and human-readable phase info.
  function cycleState(id, progress, labels = ["Start", "Ruch", "Koniec"]) {
    const p = ((progress % 1) + 1) % 1;
    if (HOLDS.has(id)) {
      if (p < 0.22) {
        return {
          u: 0.5 * ease(p / 0.22),
          label: "01 · " + labels[0],
          step: 0,
        };
      }
      if (p < 0.72) {
        return {
          u: 0.5,
          label: "02 · " + labels[1] + " (utrzymanie)",
          step: 1,
        };
      }
      if (p < 0.92) {
        return {
          u: 0.5 + 0.5 * ease((p - 0.72) / 0.2),
          label: "03 · " + labels[2],
          step: 2,
        };
      }
      return {
        u: 1 - ease((p - 0.92) / 0.08),
        label: "01 · " + labels[0],
        step: 0,
      };
    }
    if (ROUNDTRIP.has(id)) {
      if (p < 0.44) {
        const u = 0.5 * ease(p / 0.44);
        return {
          u,
          label: u < 0.18 ? "01 · " + labels[0] : "02 · " + labels[1],
          step: u < 0.18 ? 0 : 1,
        };
      }
      if (p < 0.54) {
        return { u: 0.5, label: "02 · " + labels[1], step: 1 };
      }
      if (p < 0.9) {
        const u = 0.5 + 0.5 * ease((p - 0.54) / 0.36);
        return { u, label: "03 · " + labels[2], step: 2 };
      }
      return { u: 1, label: "03 · " + labels[2], step: 2 };
    }
    // Standard full-ROM cycle: 0 -> 1 -> 2 -> pause -> return 2 -> 1 -> 0 -> pause
    if (p < 0.42) {
      const u = ease(p / 0.42);
      const step = u < 0.25 ? 0 : u < 0.78 ? 1 : 2;
      return { u, label: `0${step + 1} · ${labels[step]}`, step };
    }
    if (p < 0.52) {
      return { u: 1, label: "03 · " + labels[2], step: 2 };
    }
    if (p < 0.9) {
      const u = 1 - ease((p - 0.52) / 0.38);
      return { u, label: "↩ Powrót do pozycji wyjściowej", step: -1 };
    }
    return { u: 0, label: "01 · " + labels[0], step: 0 };
  }

  function markup(id, labels = ["Start", "Ruch", "Koniec"]) {
    const initial = frameAt(id, HOLDS.has(id) ? 0.5 : 0);
    return `<section class="tech-anim" aria-label="Animacja pełnego zakresu ruchu">
      <div class="tech-anim-head">
        <h3>Animacja pełnego zakresu ruchu</h3>
        <span class="anim-phase" role="status">01 · ${labels[0]}</span>
      </div>
      <div class="anim-stage">${initial}</div>
      <div class="anim-controls">
        <button type="button" class="anim-toggle" data-anim="toggle" aria-pressed="true">❚❚ Pauza</button>
        <input type="range" class="anim-scrub" min="0" max="100" value="0" step="1" aria-label="Postęp animacji zakresu ruchu">
        <div class="anim-speeds" role="group" aria-label="Tempo animacji">
          <button type="button" data-anim-speed="0.5" aria-pressed="false">0,5×</button>
          <button type="button" data-anim-speed="1" aria-pressed="true">1×</button>
          <button type="button" data-anim-speed="1.5" aria-pressed="false">1,5×</button>
        </div>
      </div>
    </section>`;
  }

  let rafId = 0;

  function stop() {
    if (rafId && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(rafId);
    }
    rafId = 0;
  }

  function mount(root, id, labels) {
    stop();
    if (!root || typeof requestAnimationFrame !== "function") return;
    const box = root.querySelector(".tech-anim");
    if (!box) return;
    const stage = box.querySelector(".anim-stage");
    const phaseEl = box.querySelector(".anim-phase");
    const scrub = box.querySelector(".anim-scrub");
    const toggle = box.querySelector(".anim-toggle");
    const speeds = [...box.querySelectorAll("[data-anim-speed]")];
    const duration = HOLDS.has(id) ? 4200 : 3600;
    const reduced =
      typeof matchMedia === "function" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    let playing = !reduced;
    let speed = 1;
    let progress = reduced ? (HOLDS.has(id) ? 0.45 : 0.42) : 0;
    let lastTs = 0;

    function syncButton() {
      toggle.setAttribute("aria-pressed", String(playing));
      toggle.textContent = playing ? "❚❚ Pauza" : "▶ Odtwórz";
    }

    function paint() {
      const st = cycleState(id, progress, labels);
      stage.innerHTML = frameAt(id, st.u);
      phaseEl.textContent = st.label;
      scrub.value = String(Math.round(progress * 100));
    }

    function tick(ts) {
      if (!box.isConnected) {
        stop();
        return;
      }
      if (!lastTs) lastTs = ts;
      const dt = Math.min(80, ts - lastTs);
      lastTs = ts;
      if (playing) {
        progress = (progress + (dt * speed) / duration) % 1;
        paint();
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    toggle.addEventListener("click", () => {
      playing = !playing;
      syncButton();
      if (playing && !rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    });

    scrub.addEventListener("input", () => {
      playing = false;
      syncButton();
      stop();
      progress = Number(scrub.value) / 100;
      paint();
    });

    for (const btn of speeds) {
      btn.addEventListener("click", () => {
        speed = Number(btn.dataset.animSpeed) || 1;
        for (const other of speeds) {
          other.setAttribute("aria-pressed", String(other === btn));
        }
      });
    }

    syncButton();
    paint();
    if (playing) rafId = requestAnimationFrame(tick);
  }

  const api = { compile, frameAt, cycleState, markup, mount, stop };
  if (typeof window !== "undefined") window.StriveAnimator = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
