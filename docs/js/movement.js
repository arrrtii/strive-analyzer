// Original SVG diagrams. Each profile is anchored at the ankle, knee, hip,
// shoulder, elbow and hand. Coordinates are illustrative, not joint targets.
(() => {
  const ink = "#19394a",
    shirt = "#138375",
    skin = "#ca845f",
    plate = "#d75429";
  const standing = [
    [91, 184],
    [93, 141],
    [91, 98],
    [94, 48],
  ];
  const hinge = [
    [91, 184],
    [95, 141],
    [61, 114],
    [104, 88],
  ];
  const middle = [
    [91, 184],
    [100, 142],
    [67, 114],
    [106, 82],
  ];
  const poses = {
    squat: [
      [...standing, [76, 73], [91, 44]],
      [
        [91, 184],
        [108, 145],
        [70, 124],
        [98, 82],
        [73, 100],
        [93, 81],
      ],
      [
        [91, 184],
        [116, 149],
        [72, 151],
        [100, 109],
        [75, 127],
        [95, 108],
      ],
    ],
    deadlift: [
      [
        [91, 184],
        [104, 143],
        [62, 131],
        [109, 111],
        [108, 136],
        [107, 162],
      ],
      [...middle, [106, 109], [106, 136]],
      [...standing, [99, 75], [104, 101]],
    ],
    rdl: [
      [...standing, [99, 75], [104, 101]],
      [
        [91, 184],
        [95, 141],
        [71, 105],
        [104, 67],
        [104, 94],
        [104, 121],
      ],
      [...hinge, [104, 115], [104, 142]],
    ],
    row: [
      [...hinge, [104, 115], [104, 142]],
      [...hinge, [83, 107], [94, 131]],
      [...hinge, [76, 86], [83, 111]],
    ],
    bench: [
      [
        [147, 179],
        [148, 136],
        [105, 133],
        [56, 132],
        [56, 105],
        [56, 79],
      ],
      [
        [147, 179],
        [148, 136],
        [105, 133],
        [56, 132],
        [66, 125],
        [65, 99],
      ],
      [
        [147, 179],
        [148, 136],
        [105, 133],
        [56, 132],
        [72, 145],
        [72, 119],
      ],
    ],
    pushup: [
      [
        [25, 141],
        [66, 129],
        [108, 117],
        [156, 103],
        [156, 130],
        [156, 157],
      ],
      [
        [25, 141],
        [68, 136],
        [111, 131],
        [162, 125],
        [138, 135],
        [156, 157],
      ],
      [
        [25, 141],
        [68, 143],
        [111, 145],
        [169, 147],
        [146, 132],
        [156, 157],
      ],
    ],
    press: [
      [
        [91, 184],
        [93, 141],
        [91, 98],
        [90, 48],
        [114, 66],
        [108, 40],
      ],
      [
        [91, 184],
        [93, 141],
        [91, 98],
        [88, 48],
        [113, 43],
        [109, 17],
      ],
      [...standing, [95, 21], [96, -5]],
    ],
  };
  const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
  const line = (a, b, w, c) =>
    `<path d="M${a}L${b}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const circle = (a, r, c) =>
    `<circle cx="${a[0]}" cy="${a[1]}" r="${r}" fill="${c}"/>`;
  // Taper the segment toward the distal joint.
  function limb(a, b, r, s, color) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      length = Math.hypot(dx, dy);
    const edge = (p, t) => [p[0] + (t * dy) / length, p[1] - (t * dx) / length];
    return (
      path(
        `M${edge(a, r)}L${edge(b, s)}L${edge(b, -s)}L${edge(a, -r)}Z`,
        color,
      ) +
      circle(a, r, color) +
      circle(b, s, color)
    );
  }
  const dot = (p) => circle(p, 4.6, "#fff") + circle(p, 2.9, "#f47630");
  function profile(id, i) {
    const [foot, knee, hip, shoulder, elbow, hand] = poses[id][i];
    const isPush = id === "pushup",
      isBench = id === "bench";
    const dir =
      Math.atan2(shoulder[1] - hip[1], shoulder[0] - hip[0]) + Math.PI / 2;
    const floor = isPush ? 161 : isBench ? 187 : 192;
    const [x, y] = foot;
    const headAngle = isBench ? -90 : isPush ? 90 : (dir * 45) / Math.PI;
    const neck = isBench
      ? [42, 133]
      : isPush
        ? [170, shoulder[1] + 1]
        : [shoulder[0] + Math.sin(dir) * 12, shoulder[1] - Math.cos(dir) * 12];
    const head = `<g transform="translate(${neck}) rotate(${headAngle})">
      ${path("M-6 2Q-10 -9 -5 -13Q2 -17 7 -10L8 -5L10 -2L8 -1L7 4Q4 6 0 5Z", skin)}
      ${path("M-5 2Q-12 -6 -7 -12Q-2 -18 7 -14L9 -10L2 -8L0 -3L-3 -4Z", ink)}
      </g>`;
    const view = isPush
      ? "-2 64 204 117"
      : isBench
        ? "7 49 184 150"
        : id === "press"
          ? "10 -26 168 228"
          : "16 0 156 201";
    let art = line([27, floor], [172, floor], 1.6, "#a4bbb2");
    if (isBench)
      art +=
        line([25, 146], [123, 146], 7, ink) +
        line([38, 151], [38, 184], 5, ink) +
        line([108, 151], [108, 184], 5, ink);
    art += limb(knee, foot, 6, 3.8, ink) + limb(hip, knee, 10, 6, ink);
    art += isPush
      ? line(foot, [32, 158], 6, ink)
      : path(`M${x - 5} ${y - 2}h9l13 6v3h-23Z`, ink);
    art += line(shoulder, neck, 9, skin) + head;
    art += limb(hip, shoulder, 9.5, 12, shirt) + circle(hip, 10.5, ink);
    art +=
      limb(shoulder, elbow, 6.6, 4.4, skin) + limb(elbow, hand, 4.6, 3.6, skin);
    art += limb(
      shoulder,
      [(shoulder[0] + elbow[0]) / 2, (shoulder[1] + elbow[1]) / 2],
      7.9,
      6.2,
      "#095e54",
    );
    if (isPush) art += line(hand, [166, 158], 5, skin);
    else {
      const r = ["deadlift", "rdl", "row"].includes(id) ? 15 : 10;
      if (id === "deadlift")
        art += `<circle cx="${hand[0]}" cy="${hand[1]}" r="29" fill="#ed752716" stroke="#d75429" stroke-width="2"/>`;
      art +=
        circle(hand, r, plate) +
        circle(hand, r - 3, "#f17b46") +
        circle(hand, 4.8, ink) +
        circle(hand, 2, "#fff");
    }
    art += dot(
      isPush || isBench || id === "row"
        ? elbow
        : id === "press"
          ? shoulder
          : hip,
    );
    return svg(view, art);
  }
  function pullup(i) {
    // Front view. Hands stay fixed on the bar as elbows travel down.
    const y = [91, 69, 44][i];
    let art = "";
    for (const d of [-1, 1]) {
      const s = [90 + 16 * d, y],
        e = [90 + [23, 36, 26][i] * d, y + [-26, -13, 22][i]],
        hand = [90 + 30 * d, 39];
      art +=
        limb([90 + d * 7, y + 44], [90 + d * 6, y + 80], 8, 5.5, ink) +
        limb([90 + d * 6, y + 80], [90 + d * 3, y + 115], 6, 4, ink);
      art +=
        limb(s, e, 6, 4.3, skin) +
        limb(e, hand, 4.6, 3.6, skin) +
        circle(s, 8, shirt) +
        dot(e);
    }
    art +=
      line([90, y], [90, y - 12], 8, skin) +
      circle([90, y - 16], 9, skin) +
      path(`M80 ${y - 18}q0 -13 14 -9q7 2 5 10l-6 -4Z`, ink);
    art +=
      limb([90, y + 38], [90, y + 4], 12, 17, shirt) +
      line([76, y], [104, y], 15, shirt);
    art +=
      line([24, 39], [156, 39], 5, ink) +
      circle([60, 39], 5.5, skin) +
      circle([120, 39], 5.5, skin);
    return svg("8 0 164 216", art);
  }
  function svg(view, art) {
    return `<svg aria-hidden="true" focusable="false" viewBox="${view}" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
  }
  window.StriveMovement = (id, i) =>
    id === "pullup" ? pullup(i) : profile(id, i);
})();
