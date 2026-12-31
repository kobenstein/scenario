// The things of this film that come back: toilet brush, ringed sock, goggles of the pilot (his gloves: worn() in hands_together.mjs), amber pill bottle, bucket, clipboard. What only hands hold lies in hands_props.mjs.
//
//   brush(ctx, 960, 540, 700, { roll: -40, loose: 1, l: .2, r: 1 })                     // alone: middle, length in px
//   hand(ctx, 960, 540, 600, { pose: POSE.grip, holds: brush.held({ loose: 1 }) })      // in a hand, in its true size
//
// Every thing takes roll (turned clockwise in the picture), tilt (its far end or its top comes towards us), turn (round its own axis: 90 = from the edge, 180 = from behind),
// the light of hand(): l, r, top, under, shade, and flat (one colour for a silhouette).
import { circlePts, clamp, even, form, mix, mixHex, orb, P, prng, rrPts, sh, spline, trace } from '../../../../bausatz/index.mjs';
import { fall } from '../../../../bausatz/hands-light.mjs';
import { board, makeThing, onFace, plateLight, ring, space, turnedBody, turnedLamps } from '../../../../bausatz/hands-solid.mjs';
import { closed, hull } from '../../../../bausatz/hands-shape.mjs';
import { SOCK } from './look.mjs';

const D = Math.PI / 180;
const WHITE = ['#e9e3ea', '#fffdf4', '#7a78b8'];
const BLUE = [SOCK.blue, '#8fb0ff', '#1d2f7c'];
const CREAM = [SOCK.cream, '#fffdf2', SOCK.shade];
const TAPE = ['#a9adc2', '#eceefa', '#565b86'];
export const NIGHT = ['#222c6b', '#6f86dd', '#0c1238'];

// ── toilet brush ──
const NECK = 742; // where the head sits on the handle
const HEAD = [[778, 84], [796, 132], [836, 172], [900, 196], [1000, 204], [1110, 198], [1190, 174], [1240, 128], [1262, 66]];
const SOCKET = [[NECK - 38, 50], [NECK - 32, 58], [NECK - 20, 63], [NECK + 44, 70], [NECK + 58, 66]];
const headWidth = (x) => {
  const i = Math.max(1, HEAD.findIndex(([at]) => at >= x));
  const [a, b] = [HEAD[i - 1], HEAD[i]];
  return mix(a[1], b[1], (x - a[0]) / (b[0] - a[0]));
};
/** The bristles: a round body with a tufted edge, in rows. turn rolls them round */
function bristles(c, { tilt, turn, light, shade, flat }) {
  const view = space({ tilt });
  const body = hull(HEAD.flatMap(([x, r]) => ring(view, x, r)));
  const random = prng(7);
  const middle = view.at(1010);
  const tufted = even(body, 132).map(([x, y], i) => {
    const [dx, dy] = [x - middle[0], y - middle[1]];
    const out = 1 + (i % 2 ? 13 + 9 * random() : -3) / (Math.hypot(dx, dy) || 1);
    return [middle[0] + dx * out, middle[1] + dy * out];
  });
  form(c, tufted, flat ?? BLUE[0], ...(flat ? [] : plateLight(body, light, BLUE, shade, { deep: 0.55 })));
  if (flat) return body;
  const gaps = []; // the dark gaps between the rows
  for (let x = 866; x < 1230; x += 64) {
    const r = headWidth(x);
    const side = (shift, jag) => Array.from({ length: 49 }, (_, i) => {
      const angle = (-96 + i * 4) * D;
      const wave = (i + Math.round(turn / 4)) % 2 ? jag : 0;
      return view.at(x + shift + wave, r * Math.sin(angle), r * Math.cos(angle));
    });
    gaps.push([...side(-3, -14), ...side(5, 9).reverse()]);
  }
  c.save();
  c.beginPath();
  trace(c, tufted);
  c.clip();
  c.globalAlpha *= 0.62 * shade;
  form(c, (q) => gaps.forEach((gap) => trace(q, gap)), BLUE[2]);
  c.restore();
  return body;
}
/** loose 0..1: the head hangs crooked · off: only the handle, its head flies on its own as brushHead · tape 0..1: wound round the neck, with a loose end */
export const brush = makeThing({ long: 2290, hold: [-600, 0], middle: [135, 0] }, (c, { tilt, turn, light, shade, flat, loose = 0, off = false, tape = 0 }) => {
  const view = space({ tilt });
  const more = { light, shade, flatColour: flat };
  const head = () => {
    if (off) return;
    const [x, y] = view.at(NECK);
    c.save();
    c.translate(x, y);
    c.rotate(27 * D * loose);
    c.translate(-x - 14 * loose, -y);
    const fur = () => bristles(c, { tilt, turn, light: turnedLamps(light, 27 * loose), shade, flat });
    if (tilt < 0) fur();
    turnedBody(c, view, SOCKET, { colours: WHITE, end: WHITE, ...more });
    if (tilt >= 0) fur();
    c.restore();
  };
  const handle = () => {
    if (off || loose > 0) turnedBody(c, view, [[640, 26], [NECK + 26, 24]], { colours: TAPE, end: TAPE, ...more });
    return turnedBody(c, view, [[-1000, 16], [-994, 34], [-970, 50], [-920, 59], [-780, 62], [-560, 59], [-260, 49], [200, 38], [560, 33], [676, 36], [690, 32]], { colours: WHITE, end: WHITE, ...more });
  };
  const wound = () => {
    if (tape <= 0) return;
    turnedBody(c, view, [[NECK - 110, 44], [NECK - 100, 56], [mix(NECK - 90, NECK + 70, tape), 84], [mix(NECK - 84, NECK + 82, tape), 74]], { colours: TAPE, end: TAPE, ...more });
    if (flat) return;
    for (let i = 0; i < 4 * tape; i++) { // the edges of the turns run askew
      const from = ring(view, NECK - 96 + 44 * i, 60 + 6 * i, 12, -86, 86);
      const line = from.map(([x, y], k) => [x + (k - 6) * 3.4, y]);
      c.save();
      c.globalAlpha *= 0.55 * shade;
      form(c, [...line, ...line.map(([x, y]) => [x + 7, y]).reverse()], TAPE[2]);
      c.restore();
    }
    const [x, y] = view.at(NECK - 20, 66, 40);
    form(c, [[x - 30, y - 6], [x + 40, y], [x + 52, y + 84], [x + 6, y + 112], [x - 22, y + 70]], TAPE[0], fall(x, y + 120, x, y + 20, TAPE[1], 0.9));
  };
  const towards = tilt >= 0;
  const outline = towards ? handle() : null;
  head();
  const line = outline ?? handle();
  wound();
  return line;
});
/** The head of the brush alone, its middle in x, y. size = the size of its bristles */
export const brushHead = makeThing({ long: 560, middle: [985, 0] }, (c, { tilt, turn, light, shade, flat }) => {
  const view = space({ tilt });
  const socket = () => turnedBody(c, view, SOCKET, { colours: WHITE, end: tilt < 0 ? [TAPE[2], TAPE[0], P.ink] : WHITE, light, shade, flatColour: flat });
  if (tilt >= 0) socket();
  const line = bristles(c, { tilt, turn, light, shade, flat });
  if (tilt < 0) socket();
  return line;
});

// ── ringed sock ──
/**
 * foot = degrees between leg and foot: 90 = it stands or lies in an L, 15 = it hangs · wet 0..1: dark and heavy · fat 1 = a foot is in it, 0 = flat and empty · sway = the toe swings, degrees
 * x, y = its middle, size = its height when it stands. In a hand it hangs from its edge.
 */
export const sock = makeThing({ long: 1240, hold: [1040, 0], middle: [470, 90], upright: true }, (c, { light, shade, flat, foot = 90, wet = 0, fat = 1, sway = 0 }) => {
  const tone = (colours) => colours.map((colour, i) => mixHex(colour, i === 1 ? '#c9d6ff' : '#1b2359', 0.32 * wet));
  const [cream, blue] = [tone(CREAM), tone(BLUE)];
  // the middle line from the cuff (x = 1090) down to the toe, in steps of the same length
  const steps = 66;
  const long = 1820;
  const points = [];
  let [x, y, way] = [1090, 0, 180];
  for (let i = 0; i <= steps; i++) {
    const s = i / steps;
    points.push({ x, y, way, s });
    const heel = clamp((s - 0.34) / 0.31);
    way = 180 - foot * (heel * heel * (3 - 2 * heel)) + sway * s ** 2 * 3;
    x += (long / steps) * Math.cos(way * D);
    y += (long / steps) * Math.sin(way * D) * 1;
  }
  const width = (s) => {
    const body = mix(196, 176, clamp(s / 0.3)) + 12 * Math.exp(-(((s - 0.52) / 0.1) ** 2)) - 26 * clamp((s - 0.62) / 0.3);
    const toe = Math.sqrt(Math.max(0, 1 - clamp((s - 0.9) / 0.1) ** 2));
    return body * mix(0.8, 1, fat) * Math.max(0.02, toe);
  };
  const inner = (s) => 1 - 0.26 * Math.exp(-(((s - 0.5) / 0.1) ** 2)) * clamp(foot / 90);
  const outer = (s) => 1 + 0.42 * Math.exp(-(((s - 0.5) / 0.085) ** 2)) * clamp(foot / 90); // the heel sticks out
  const edge = points.map(({ x: px, y: py, way: w, s }) => {
    const [nx, ny] = [-Math.sin(w * D), Math.cos(w * D)];
    const r = width(s);
    return { a: [px + nx * r * inner(s), py + ny * r * inner(s)], b: [px - nx * r * outer(s), py - ny * r * outer(s)], bow: [Math.cos(w * D) * r * 0.16, Math.sin(w * D) * r * 0.16] };
  });
  const outline = [...edge.map((e) => e.b), ...edge.map((e) => e.a).reverse()];
  if (flat) {
    form(c, outline, flat);
    return outline;
  }
  const shadeOf = (colours) => [
    ...plateLight(outline, light, colours, shade, { deep: 0.42 }),
    orb(...edge[32].a, 330, colours[2], 0.6 * shade * clamp(foot / 60), 1), // the crease of the ankle
  ];
  form(c, outline, cream[0], ...shadeOf(cream));
  const across = (i) => { // a line round the sock, bowed because it is round
    const { a, b, bow } = edge[clamp(i, 0, steps)];
    return [0, 0.25, 0.5, 0.75, 1].map((u) => [mix(b[0], a[0], u) + bow[0] * 4 * u * (1 - u), mix(b[1], a[1], u) + bow[1] * 4 * u * (1 - u)]);
  };
  const band = (q, i, k) => {
    const side = (from, to, key) => edge.slice(from, to + 1).map((e) => e[key]);
    trace(q, [...across(i), ...side(i, k, 'a').slice(1, -1), ...across(k).reverse(), ...side(i, k, 'b').reverse().slice(1, -1)]);
  };
  form(c, (q) => {
    for (const i of [7, 14, 21]) band(q, i, i + 3);
    band(q, 27, 38);
    for (const i of [42, 49]) band(q, i, i + 3);
    band(q, 57, steps);
  }, blue[0], ...shadeOf(blue));
  const cuff = [...across(0), ...across(5).reverse()]; // ribs of the cuff
  c.save();
  c.globalAlpha *= 0.4 * shade;
  form(c, (q) => {
    for (let i = 1; i < 9; i++) {
      const at = (row, u) => { const { a, b } = edge[row]; return [mix(b[0], a[0], u), mix(b[1], a[1], u)]; };
      trace(q, [at(1, i / 9 - 0.008), at(1, i / 9 + 0.008), at(4, i / 9 + 0.008), at(4, i / 9 - 0.008)]);
    }
  }, cream[2]);
  c.restore();
  form(c, cuff, null, fall(...edge[6].a, ...edge[2].a, cream[2], 0.35 * shade));
  return outline;
});

/** A pair rolled into a ball, cuff over it. size = its width */
export const socks = makeThing({ long: 560 }, (c, { light, shade, flat, turn = 0 }) => {
  const ball = closed([[-282, 10], [-236, -150], [-60, -218], [140, -200], [270, -90], [276, 60], [170, 180], [-30, 214], [-210, 166]]);
  if (flat) {
    form(c, ball, flat);
    return ball;
  }
  form(c, ball, CREAM[0], ...plateLight(ball, light, CREAM, shade));
  c.save();
  c.beginPath();
  trace(c, ball);
  c.clip();
  const bow = (x, w) => spline([[x, -240], [x + 74, -90], [x + 78, 70], [x + 10, 240], [x + 10 + w, 240], [x + 78 + w, 70], [x + 74 + w, -90], [x + w, -240]], 48);
  form(c, (q) => [-250, -130, -10].forEach((x) => trace(q, bow(x + ((turn / 3) % 120), 56))), BLUE[0], ...plateLight(ball, light, BLUE, shade));
  const fold = spline([[96, -240], [150, -100], [156, 60], [104, 240], [320, 240], [330, -240]], 60);
  form(c, fold, null, fall(140, 0, 60, 0, CREAM[2], 0.7 * shade, 400));
  form(c, fold, BLUE[0], ...plateLight(fold, light, BLUE, shade));
  form(c, (q) => trace(q, spline([[196, -240], [250, -90], [252, 60], [206, 240], [330, 240], [340, -240]], 60)), CREAM[0], ...plateLight(fold, light, CREAM, shade));
  c.restore();
  return ball;
});

// ── goggles of the pilot ──
/** Light on a big glass: a streak that follows its upper left edge, thickest at 225°, and dissolves towards both ends. Two halves, [points, brightest, gone] */
const GLINT = (() => {
  const at = (angle, share) => [Math.cos(angle * D) * 186, Math.sin(angle * D) * 156].map((v, i) => Math.sign(v) * [186, 156][i] * Math.abs(v / [186, 156][i]) ** 0.8 * share);
  const half = (from, to) => {
    const steps = Array.from({ length: 21 }, (_, i) => mix(from, to, i / 20));
    const thick = (angle) => 0.095 * Math.cos(clamp(Math.abs(angle - 225) / 38) * Math.PI / 2) ** 0.7;
    return [...steps.map((angle) => at(angle, 0.9)), ...steps.reverse().map((angle) => at(angle, 0.9 - thick(angle)))];
  };
  return [[half(187, 227), at(222, 0.85), at(190, 0.85)], [half(223, 263), at(228, 0.85), at(262, 0.85)]];
})();
/**
 * x, y = the middle between the glasses, size = the width of the frame. turn = nods, tilt = turned to one side.
 * glass(q, i): paints into the left (0) and the right (1) glass, clipped, 400 × 330 units round its middle. glow 0..1: light in the glasses
 * strap: 'none' | 'slack' (on a table) | 'hung' (up to a nail at 0.95 size above the middle)
 * big = drawn so large that the glasses fill the picture: round glasses, and the glint is a bowed streak that dissolves · hands 0..1: glowing hands hold it, their fingertips light the frame
 */
export const goggles = makeThing({ long: 960 }, (c, { tilt, turn, light, shade, flat, glass = null, glow = 0, strap = 'none', big = false, hands = 0 }) => {
  const view = space({ tilt, turn });
  const band = (points, wide) => {
    const line = spline(points, 40);
    const edge = (sign) => line.map(([x, y], i) => {
      const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]];
      const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [x - ((b[1] - a[1]) / n) * wide * sign, y + ((b[0] - a[0]) / n) * wide * sign];
    });
    const outline = [...edge(1), ...edge(-1).reverse()];
    form(c, outline, flat ?? NIGHT[0], ...(flat ? [] : plateLight(outline, light, NIGHT, shade)));
  };
  const [left, right] = [view.at(-440, -20, -110), view.at(440, -20, -110)];
  if (strap === 'hung') band([[left[0], left[1], 1], [-330, -420], [0, -900], [330, -420], [right[0], right[1], 1]], 34);
  if (strap === 'slack') band([[left[0], left[1], 1], [-560, 60], [-420, 230], [120, 250], [560, 190], [right[0], right[1], 1]], 34);
  const shape = (grow) => closed([[-480 - grow, -40], [-440 - grow, -215 - grow], [-200, -252 - grow], [0, -236 - grow], [200, -252 - grow], [440 + grow, -215 - grow], [480 + grow, -40], [430 + grow, 176 + grow], [230, 236 + grow], [96, 196 + grow], [0, 110 + grow], [-96, 196 + grow], [-230, 236 + grow], [-430 - grow, 176 + grow]], 100);
  const project = (points, z) => points.map(([x, y]) => view.at(x, y, z));
  const seen = view.way([0, 0, 1])[2] >= 0;
  const [front, rear] = [project(shape(0), 110), project(shape(-26), -130)];
  const outline = hull([...front, ...rear]);
  if (flat) {
    form(c, outline, flat);
    return outline;
  }
  const near = seen ? front : rear;
  form(c, (q) => { // the sides of the frame
    trace(q, front);
    trace(q, rear);
    for (let i = 0; i < front.length; i += 2) trace(q, hull([front[i], rear[i], front[(i + 2) % front.length], rear[(i + 2) % front.length]]));
  }, NIGHT[2], ...plateLight(outline, light, NIGHT, shade, { litTo: 0.6 }));
  form(c, near, NIGHT[0], ...plateLight(near, light, NIGHT, shade));
  if (hands > 0) for (const side of [-1, 1]) form(c, near, null, orb(...view.at(side * 190, -70, 110).slice(0, 2), 330, '#f0a878', 0.62 * hands), orb(...view.at(side * 200, -90, 110).slice(0, 2), 215, '#ffdca4', 0.7 * hands));
  for (const i of [0, 1]) {
    const middle = i ? 228 : -228;
    const line = (grow) => circlePts(0, 0, 1, big ? 240 : 48).map(([px, py]) => [Math.sign(px) * Math.abs(px) ** 0.8 * (186 + grow), Math.sign(py) * Math.abs(py) ** 0.8 * (156 + grow)]);
    const z = seen ? 112 : -132;
    const put = (points) => points.map(([px, py]) => view.at(middle + px, py - 14, z));
    form(c, put(line(17)), NIGHT[2]);
    const window = put(line(0));
    form(c, window, '#101a4e', ...plateLight(window, light, ['', '#39479c', '#060a26'], shade, { deep: 0.8 }));
    if (glow > 0) form(c, window, null, orb(...view.at(middle, -14, z).slice(0, 2), 300, P.amber, glow, 0.7), orb(...view.at(middle, 10, z).slice(0, 2), 150, P.g1, glow, 1));
    if (glass) {
      c.save();
      c.beginPath();
      trace(c, window);
      c.clip();
      onFace(c, { at: (px, py, pz) => view.at(px + middle, py - 14, pz) }, z, null, (q) => glass(q, i), !seen);
      c.restore();
    }
    if (big) for (const [streak, ...ends] of GLINT) form(c, put(streak), null, sh(...put(ends).flatMap(([px, py]) => [px, py]), '#c9d6ff', 1));
    else form(c, put([[-128, -74], [-104, -112], [-40, -128], [-52, -106], [-96, -92], [-112, -62]]), '#b9c9ff');
  }
  return outline;
});

// ── amber pill bottle ──
const AMBER = ['#e08a2e', '#ffd98a', '#7a3b17'];
/** label(q): paints on the label, 200 × 150 units round its middle. fill 0..1: pills in it · cap: false = open */
export const pillBottle = makeThing({ long: 440, hold: [-30, 0], middle: [0, 0], upright: true }, (c, { tilt, turn, light, shade, flat, fill = 0.55, cap = true, label = null }) => {
  const view = space({ tilt, turn });
  const more = { light, shade, flatColour: flat };
  const glassy = () => {
    const outline = turnedBody(c, view, [[-218, 88], [-215, 96], [-206, 102], [-194, 104], [126, 104], [138, 100], [142, 92]], { colours: AMBER, end: [AMBER[2], AMBER[0], '#4a1f10'], ...more });
    if (flat) return outline;
    c.save();
    c.beginPath();
    trace(c, outline);
    c.clip();
    const random = prng(5);
    for (let i = 0; i < 26; i++) { // pills shine through the plastic
      const [px, py] = view.at(-196 + random() * 336 * fill, (random() - 0.5) * 170, 0);
      c.save();
      c.globalAlpha *= 0.5;
      form(c, rrPts(px - 24, py - 12, 48, 24, 12).map(([x, y]) => [px + (x - px) * Math.cos(i) - (y - py) * Math.sin(i), py + (x - px) * Math.sin(i) + (y - py) * Math.cos(i)]), '#ffe9b8');
      c.restore();
    }
    c.restore();
    form(c, outline, null, ...plateLight(outline, light, AMBER, 0.8 * shade, { deep: 0.36 }));
    const [from, to] = [-74 + turn, 74 + turn].map((v) => clamp(v, -89, 89)); // the label goes half round it
    if (to - from > 4) {
      const flatView = space({ tilt });
      const paper = [...ring(flatView, -150, 106, 14, from, to), ...ring(flatView, 74, 106, 14, from, to).reverse()];
      form(c, paper, P.cream, ...plateLight(outline, light, [P.cream, '#fffdf2', '#a08bb0'], shade));
      if (label && Math.abs(turn) < 60) onFace(c, flatView, 106, paper, (q) => {
        q.rotate(Math.PI / 2);
        q.translate(106 * Math.sin(turn * D), 38);
        q.scale(Math.cos(turn * D), 1);
        label(q);
      });
    }
    return outline;
  };
  const lid = () => {
    if (!cap) return;
    turnedBody(c, view, [[128, 112], [134, 118], [204, 118], [214, 114], [219, 106]], { colours: WHITE, end: WHITE, ...more });
    if (flat) return;
    c.save();
    c.globalAlpha *= 0.4 * shade;
    form(c, (q) => {
      for (let i = 0; i < 36; i++) {
        const [a, b] = [i * 10, i * 10 + 3].map((v) => v * D);
        if (view.way([0, Math.sin(a), Math.cos(a)])[2] < 0.05) continue;
        trace(q, [[140, a], [140, b], [204, b], [204, a]].map(([x, v]) => view.at(x, 118 * Math.sin(v), 118 * Math.cos(v))));
      }
    }, WHITE[2]);
    c.restore();
  };
  if (tilt >= 0) {
    const outline = glassy();
    lid();
    return outline;
  }
  lid();
  return glassy();
});

// ── bucket ──
/** handle = degrees the wire stands up: 90 = upright (carried), 0 = it lies on the rim in front · water 0..1 · foam 0..1 */
export const bucket = makeThing({ long: 1500, hold: [1560, 0], middle: [0, 0], upright: true }, (c, { tilt, light, shade, flat, handle = 10, water = 0, foam = 0, colours = BLUE }) => {
  const view = space({ tilt });
  const [top, wide] = [700, 720];
  const wire = (front) => {
    const points = Array.from({ length: 25 }, (_, i) => {
      const angle = (i / 24) * Math.PI;
      return view.at(top - 60 + 860 * Math.sin(angle) * Math.sin(handle * D), 735 * Math.cos(angle), 860 * Math.sin(angle) * Math.cos(handle * D));
    });
    if ((Math.cos(handle * D) * Math.cos(tilt * D) >= 0) !== front) return;
    const line = (sign) => points.map(([x, y], i) => {
      const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(24, i + 1)]];
      const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [x - ((b[1] - a[1]) / n) * 13 * sign, y + ((b[0] - a[0]) / n) * 13 * sign];
    });
    form(c, [...line(1), ...line(-1).reverse()], flat ?? TAPE[0], !flat && fall(0, 600, 0, -400, TAPE[2], 0.8, 1600));
    const hold = points.slice(10, 15);
    const outline = hull(hold.flatMap(([x, y]) => circlePts(x, y, 40, 12)));
    form(c, outline, flat ?? WHITE[0], ...(flat ? [] : plateLight(outline, light, WHITE, shade)));
  };
  wire(false);
  const inside = ring(view, top, wide - 26, 64);
  const outline = turnedBody(c, view, [[-740, 500], [-722, 520], [top - 70, 706], [top - 66, wide], [top, wide]], { colours, light, shade, flatColour: flat });
  if (!flat && tilt > 0) {
    form(c, ring(view, top, wide, 64), mixHex(colours[0], colours[1], 0.5));
    form(c, inside, colours[2], ...plateLight(inside, light, [colours[2], colours[0], P.ink], shade, { deep: 0.7 }).slice(0, 1), fall(0, 500, 0, -200, colours[0], 0.5, 1600));
    if (water > 0) {
      const level = mix(-700, top - 60, water);
      const pool = ring(view, level, mix(520, 700, water), 64);
      c.save();
      c.beginPath();
      trace(c, inside);
      c.clip();
      form(c, pool, '#2f7fae', ...plateLight(pool, light, ['', '#bff0ff', '#134a74'], shade));
      if (foam > 0) {
        const random = prng(3);
        form(c, (q) => {
          for (let i = 0; i < 40 * foam; i++) {
            const [angle, r] = [random() * 6.283, Math.sqrt(random()) * 640];
            const [x, y] = view.at(level + 20, r * Math.sin(angle), r * Math.cos(angle));
            trace(q, circlePts(x, y, 50 + 70 * random(), 20));
          }
        }, '#f4f6ff', ...plateLight(pool, light, ['', '#ffffff', '#9fa8dd'], 0.7 * shade));
      }
      c.restore();
    }
  }
  wire(true);
  return outline;
});

// ── clipboard ──
/** page(q): paints on the paper, 980 × 1300 units round its middle, top up. lift 0..1: the lower corner of the paper curls up */
export const clipboard = makeThing({ long: 1660, hold: [-560, 420], upright: true }, (c, { tilt, turn, light, shade, flat, page = null, lift = 0.15 }) => {
  const view = space({ tilt, turn });
  const WOOD = ['#a5713c', '#f2c987', '#5b3418'];
  const outline = board(c, view, [1660, 1180, 26], { corner: 60, colours: WOOD, edge: [WOOD[2], WOOD[0], '#2c170c'], light, shade, flatColour: flat });
  if (flat || view.way([0, 0, 1])[2] < 0) return outline;
  const at = (px, py, z = 18) => view.at(px, py, z);
  const paper = [at(660, -500), at(660, 500), at(-770, 500), at(-770 + 150 * lift, -500 + 60 * lift, 18 + 220 * lift), at(-770 + 330 * lift, -500, 18)];
  const paperLight = [P.cream, '#fffdf2', '#9a8fc0'];
  form(c, paper.map(([x, y]) => [x - light.side[0] * 14, y - light.side[1] * 14]), WOOD[2]);
  form(c, paper, paperLight[0], ...plateLight(paper, light, paperLight, 0.8 * shade));
  if (page) onFace(c, view, 18, paper, (q) => {
    q.rotate(Math.PI / 2);
    q.translate(0, 55);
    page(q);
  });
  const clip = (points, z) => points.map(([x, y]) => at(x, y, z));
  const plate = clip([[610, -230], [610, 230], [700, 230], [740, 120], [830, 90], [830, -90], [740, -120], [700, -230]], 60);
  form(c, hull([...plate, ...clip([[610, -230], [610, 230], [700, 230], [700, -230]], 14)]), TAPE[2]);
  form(c, plate, TAPE[0], ...plateLight(plate, light, TAPE, shade));
  form(c, clip(circlePts(778, 0, 26, 20), 62), TAPE[2]);
  return outline;
});

