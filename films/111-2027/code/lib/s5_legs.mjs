// 5.13 and 5.14 · The fast ones were people. We run beside the plane: where its wheels should be, dozens of legs run, in white coats, sneakers and clogs. The camera draws back until the whole plane is there, on all its legs.
// Before that they had practised: the skin of the plane goes, only a dashed outline is left. First everybody stumbles for himself, then all of them run in step. Then the outline fills with light: a long empty cabin, one tiny seat.
// One world, one way of the camera. x = px along the runway at the size of a runner of 1000, the ground is 0. The camera is an eye.mjs camera beside the runway, so sky, lamps and wet ground are the ones of 5.12.
import { blob, clamp, form, H, kf, lin, limb, mix, orb, P, prng, q4, rgba, s2, sh, W, words } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { smooth } from './passage.mjs';
import { field, lampRows, RUNWAY } from './s5_night.mjs';
import { ROUND, runningLegs, RUNNERS } from './s5_run.mjs';
import { cruise, deepen, littleCap, once } from './s5_teile.mjs';

const TURN = 2 * Math.PI;
/** px per metre at zoom 1: the hip of a runner is as high as the belly of the plane above the ground */
const METRE = 213.3;
const EYE = 1.2; // metres, the height of the camera
const PERIOD = 0.56; // seconds for one round of a foot
const BELLY = -452;
const TOP = -1735;
const FLOOR = -640;
export const SEAT = { x: 0, y: FLOOR };

export function legsPlan(s) {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.1);
  const [a, b] = [s.r('5.13'), s.r('5.14')];
  return { a, b, fast: w('fast', '5.13'), ones: w('ones', '5.13'), people: w('people', '5.13'), two: w('two', '5.14'), years: w('years', '5.14'), practicing: w('practicing', '5.14'), it: w('it', '5.14'), exception: w('exception', '5.14'), one: w('one child', '5.14'), child: w('child', '5.14'), end: s.r('5.15') };
}
/** The way of the camera: zoom, the place it looks at, and the height of the horizon on the screen */
export function legsPose(t, p) {
  const zoom = Math.exp(kf(t, [[p.a - 0.4, Math.log(1.12), q4], [p.fast - 0.1, Math.log(1), s2], [p.people + 0.1, Math.log(0.232), cruise], [p.it - 0.05, Math.log(0.243), s2], [p.exception + 0.5, Math.log(0.56), q4], [p.end + 0.4, Math.log(0.6), s2]]));
  const x = kf(t, [[p.a - 0.4, -760, q4], [p.fast - 0.1, -240, s2], [p.people + 0.1, -190, cruise], [p.it - 0.05, -130, s2], [p.exception + 0.5, 0, q4], [p.end + 0.4, 0, s2]]);
  const ground = kf(t, [[p.a - 0.4, 985, q4], [p.fast - 0.1, 968, s2], [p.people + 0.1, 892, cruise], [p.it - 0.05, 896, s2], [p.exception + 0.5, 1022, q4], [p.end + 0.4, 1036, s2]]);
  return { zoom, x, ground };
}
const eyeOf = (t, p, { zoom, ground }) => {
  const away = 7 / zoom;
  const f = METRE * 7;
  const run = (ROUND / PERIOD / METRE) * (t - p.a);
  return eye({ at: [RUNWAY.x - away, EYE, 292 - run], yaw: Math.PI / 2, pitch: 0, f, cx: W / 2, cy: ground - EYE * METRE * zoom, near: 0.3 });
};

// ── the plane from the side, nose to the right ──
const HULL = [[3060, -985], [2870, -1330], [2500, -1590], [2000, -1722], [1300, TOP], [0, TOP], [-1500, TOP], [-2700, -1728], [-3420, -1690], [-3560, -1610], [-3380, -1490], [-2700, -1070], [-1950, -640], [-1500, -492], [-1000, BELLY], [500, BELLY], [1700, BELLY], [2350, -500], [2840, -700]];
const FIN = [[-2380, -1700, 1], [-3020, -2990, 1], [-3440, -2990, 1], [-3330, -1640, 1]];
const TAIL = [[-2700, -1540, 1], [-3500, -1700, 1], [-3860, -1700, 1], [-3420, -1500, 1]];
const WING = [[760, -742, 1], [-460, -716, 1], [-1660, -850], [-1880, -1036], [-1760, -1038], [-1490, -888]];
const POD = [[1010, -760], [960, -930], [560, -960], [120, -900], [-190, -760], [120, -620], [560, -570], [960, -600]];
// twelve, and large: one for each month, like every plane of this film
const WINDOWS = Array.from({ length: 12 }, (_, i) => 2130 - 372 * i);
const WINDOW = { y: -1240, r: 138, rim: 164 };
/** Everything wobbles while they still practise: uneven 1 = every pair of legs carries its own part of the plane */
const wobble = (t, uneven) => (points) => (uneven <= 0 ? points : points.map(([x, y, hard]) => [x + uneven * 26 * Math.sin(t * 6.1 + x * 0.0031), y + uneven * (62 * Math.sin(t * 7.3 + x * 0.00235) + 34 * Math.sin(t * 11.7 - x * 0.0041)), hard]));
const hullPath = (shape = (points) => points) => (c) => blob(c, shape(HULL));
/** From here on only what lies outside of a shape is painted */
function outside(c, path) {
  c.beginPath();
  c.rect(-4400, -3500, 8400, 3900);
  path(c);
  c.clip('evenodd');
}

function windowsLit(c) {
  form(c, (q) => { for (const x of WINDOWS) { q.moveTo(x + WINDOW.rim, WINDOW.y); q.arc(x, WINDOW.y, WINDOW.rim, 0, TURN); } }, '#5a62c4');
  form(c, (q) => { for (const x of WINDOWS) { q.moveTo(x + WINDOW.r, WINDOW.y); q.arc(x, WINDOW.y, WINDOW.r, 0, TURN); } }, P.g2, sh(0, WINDOW.y + WINDOW.r, 0, WINDOW.y - 0.4 * WINDOW.r, '#c96f3c', 0.7));
}
/** The plane with its skin */
function solid(c) {
  form(c, (q) => blob(q, TAIL), '#4d54b6', sh(-3860, 0, -2900, 0, '#aab0f4', 0.7));
  form(c, (q) => blob(q, FIN), P.g2, sh(-2400, -1650, -2900, -2600, P.g4, 0.85), sh(-3400, -3000, -3200, -2300, P.g0, 0.75));
  form(c, hullPath(), '#a6acf0',
    sh(0, TOP - 10, 0, -1010, '#353ca2', 0.95),
    sh(0, BELLY + 6, 0, BELLY - 300, '#fff0d2', 0.95),
    sh(-3560, -1500, -1500, -900, '#3d44a8', 0.8),
    orb(2900, -900, 900, '#ffffff', 0.45),
    (q) => { // seams and the golden line below the windows
      form(q, (z) => { for (const x of [-1776, -1032, -288, 1200, 1944, 2420]) z.rect(x - 4, TOP, 9, 1400); }, rgba('#454bb0', 0.5));
      form(q, (z) => { z.rect(-3700, -1010, 6900, 52); }, P.g2, sh(-3000, 0, 400, 0, P.g4, 0.7));
    });
  windowsLit(c);
  form(c, (q) => blob(q, [[2760, -1402], [2905, -1252], [2700, -1236, 1], [2590, -1262], [2560, -1446, 1]]), '#1a1f62', sh(2700, -1230, 2720, -1380, '#ffb35c', 0.85));
  // the slot in its belly, out of which the legs come, and its two doors
  form(c, (q) => q.roundRect(-1790, BELLY - 34, 3940, 60, 30), '#23277c', sh(0, BELLY + 20, 0, BELLY - 40, '#0c1046', 0.9));
  for (const [x, lean] of [[2150, 60], [-1790, -60]]) form(c, (q) => blob(q, [[x - 26, BELLY - 20, 1], [x + 26, BELLY - 20, 1], [x + 26 + lean, BELLY + 176, 1], [x - 26 + lean, BELLY + 176, 1]]), '#c3c7f7', sh(x, BELLY, x, BELLY + 110, '#454bb0', 0.9), sh(x, BELLY + 180, x, BELLY + 90, '#fff0d2', 0.8));
}
/** Its wing and its engine on our side */
function wingOf(c) {
  form(c, (q) => blob(q, WING), '#5a62c4', sh(-1800, -1000, -700, -800, '#c9cdfb', 0.8), sh(500, -716, 200, -760, '#20267a', 0.8));
  form(c, limb([[770, -748], [-460, -778], [-1520, -894], [-1790, -1040]], [16, 13, 9, 7], 30), '#eceeff');
  form(c, (q) => blob(q, POD), '#a6acf0', sh(0, -970, 0, -740, '#353ca2', 0.95), sh(0, -560, 0, -720, '#fff0d2', 0.85), sh(-190, 0, 260, 0, '#3d44a8', 0.8));
  form(c, (q) => q.ellipse(985, -766, 34, 150, 0, 0, TURN), '#0b4a62', sh(1000, -900, 985, -700, '#8fe6ff', 0.8));
  form(c, (q) => q.ellipse(-172, -760, 22, 74, 0, 0, TURN), P.c1);
}
/** What the wet ground shows of it: more than its lower half never fits into the picture. open = the cabin is cut open */
function bellyInTheWet(c, open) {
  form(c, hullPath(), open ? '#dfe1ff' : '#a6acf0', sh(0, BELLY + 6, 0, BELLY - 300, '#fff0d2', 0.95), sh(-3560, -1500, -1500, -900, '#3d44a8', 0.8));
  if (open) {
    form(c, ROOM, '#8a5470');
    return;
  }
  form(c, (q) => q.roundRect(-1790, BELLY - 34, 3940, 60, 30), '#23277c');
  form(c, (q) => blob(q, POD), '#a6acf0', sh(0, -970, 0, -740, '#353ca2', 0.95), sh(0, -560, 0, -720, '#fff0d2', 0.85));
}
const EDGE_OF_WING = [[-190, -752], [-1000, -736], [-1650, -820], [-1830, -1034]];
/** Only the outline of it, dashed: it does not exist yet. Few lines, as somebody draws a plane: hull, fin, engine, and the wing as one line. parts = how much of fin, wing and engine is there */
function dashed(c, shape, { parts = 1, move = 0 } = {}) {
  c.save();
  c.strokeStyle = '#d5dafe';
  c.lineWidth = 27;
  c.lineCap = 'round';
  c.setLineDash([96, 76]);
  c.lineDashOffset = move;
  c.beginPath();
  hullPath(shape)(c);
  c.stroke();
  if (parts > 0) {
    c.save();
    c.globalAlpha *= parts;
    c.beginPath();
    blob(c, shape(POD));
    const [from, a, b, to] = shape(EDGE_OF_WING);
    c.moveTo(from[0], from[1]);
    c.bezierCurveTo(a[0], a[1], b[0], b[1], to[0], to[1]);
    c.stroke();
    outside(c, hullPath(shape));
    c.beginPath();
    blob(c, shape(FIN));
    c.stroke();
    c.restore();
  }
  c.setLineDash([52, 48]);
  c.lineWidth = 20;
  c.beginPath();
  for (const x of WINDOWS) { const [[wx, wy]] = shape([[x, WINDOW.y]]); c.moveTo(wx + WINDOW.r, wy); c.arc(wx, wy, WINDOW.r, 0, TURN); }
  c.stroke();
  c.restore();
}

// ── the cabin, cut open ──
const ROOM = (c) => c.roundRect(-1760, -1652, 4060, 1652 + FLOOR, 90);
function cabin(c, scrolled) {
  form(c, (q) => blob(q, FIN), P.g2, sh(-2400, -1650, -2900, -2600, P.g4, 0.85), sh(-3400, -3000, -3200, -2300, P.g0, 0.75));
  form(c, hullPath(), '#dfe1ff', sh(0, TOP, 0, -1300, '#8289dd', 0.9), sh(0, BELLY, 0, BELLY - 190, '#fff0d2', 0.9), sh(-3560, -1500, -1700, -900, '#5c63c4', 0.85));
  form(c, ROOM, '#f0b46c', sh(0, -1660, 0, -1130, '#fff0c4', 0.95), sh(0, FLOOR, 0, -1010, '#a85f58', 0.62), sh(-1760, 0, -900, 0, '#b86f55', 0.7), sh(2300, 0, 1500, 0, '#b86f55', 0.7),
    (q) => { // a soft light round the one seat. Without grain: we go very close to it
      const light = q.createRadialGradient(SEAT.x, -920, 0, SEAT.x, -920, 900);
      for (const [at, a] of [[0, 0.95], [0.25, 0.72], [0.55, 0.3], [0.8, 0.07], [1, 0]]) light.addColorStop(at, rgba('#fff3d2', a));
      q.fillStyle = light;
      q.fillRect(-900, -1820, 1800, 1300);
    },
    (q) => {
      // the far wall: ribs, one window after the other, nothing else
      form(q, (z) => { for (const x of WINDOWS) z.rect(x + 180, -1652, 12, 1012); }, rgba('#b9764f', 0.35));
      form(q, (z) => z.rect(-1800, -1560, 4200, 30), rgba('#fffbe8', 0.9));
      form(q, (z) => { for (const x of WINDOWS) { z.moveTo(x + WINDOW.rim, WINDOW.y); z.arc(x, WINDOW.y, WINDOW.rim, 0, TURN); } }, '#ffe7b6', sh(0, WINDOW.y + 176, 0, WINDOW.y - 46, '#c98a5c', 0.8));
      form(q, (z) => { for (const x of WINDOWS) { z.moveTo(x + 128, WINDOW.y); z.arc(x, WINDOW.y, 128, 0, TURN); } }, '#2b2f86', sh(0, WINDOW.y + 134, 0, WINDOW.y - 110, '#b56fae', 0.95), (z) => {
        for (let i = -2; i < 9; i++) { const x = -2200 + 620 * i - (scrolled % 620); form(z, (y) => y.arc(x, WINDOW.y + 66, 13, 0, TURN), '#ffe9b0'); } // the lamps of the runway fly past
      });
      // the floor, with the rails for all the seats that are not there
      form(q, [[-1800, -742], [2340, -742], [2340, FLOOR + 4], [-1800, FLOOR + 4]], '#7c4a72', sh(0, FLOOR, 0, -742, '#4a2a66', 0.8));
      form(q, (z) => { z.rect(-1800, -716, 4200, 7); z.rect(-1800, -668, 4200, 9); }, '#d99a7a');
      form(q, (z) => { for (let x = -1690; x < 2300; x += 124) { z.moveTo(x + 9, -712); z.arc(x, -712, 9, 0, TURN); z.moveTo(x + 11, -664); z.arc(x, -664, 11, 0, TURN); } }, '#ffd9a6');
    });
}
/** The one seat: a shell that turns its back to the way ahead, like every seat for somebody so small. He is a bundle and a cap */
export function tinySeat(c, x, y, t) {
  c.save();
  c.translate(x, y + 0.6);
  form(c, (q) => q.ellipse(-26, -24, 150, 17, 0, 0, TURN), rgba('#2c1a4e', 0.55));
  form(c, [[-66, -78, 1], [70, -78, 1], [88, -24, 1], [-84, -24, 1]], '#2a3290', sh(-84, 0, 20, 0, '#6d78e0', 0.7));
  form(c, (q) => blob(q, [[-104, -196], [-84, -232], [-52, -226], [-24, -152], [44, -128], [96, -150], [122, -138], [108, -94], [40, -66], [-46, -70], [-88, -104]]), '#3f8fb4', sh(-110, -230, -30, -120, '#c4f4ff', 0.85), sh(60, -60, 20, -140, '#153a72', 0.85));
  const breath = 1.6 * Math.sin(t * 2.4);
  form(c, (q) => blob(q, [[-58, -152], [-20, -176 - breath], [40, -162 - breath], [84, -148], [92, -124], [44, -104], [-24, -108], [-56, -122]]), '#f6e7c8', sh(-60, -180, 10, -130, '#fffdf0', 0.9), sh(80, -104, 20, -140, '#cf9a72', 0.9),
    (q) => { for (const [at, tone] of [[2, '#4fae98'], [14, '#7f9fe0'], [52, '#4fae98']]) form(q, limb([[at - 8, -98], [at, -130], [at + 12, -184]], [3, 3, 3], 14), tone); });
  littleCap(c, -46, -186, 38, { l: 0.95, r: 0.2 });
  form(c, limb([[8, -172 - breath], [16, -134], [10, -100]], [7, 7, 7], 14), '#1f4f86');
  c.restore();
}
/** Where its cap is, for the way into 5.15 */
export const CAP = { x: -46, y: FLOOR - 185, r: 38 };

// ── who runs ──
const NEAR = Array.from({ length: 12 }, (_, i) => ({ x: -1700 + 338 * i, kind: (i * 3 + 1) % 7, off: (i * 0.382) % 1, h: 1 + 0.03 * Math.sin(i * 2.1) }));
const FAR = Array.from({ length: 12 }, (_, i) => ({ x: -1530 + 338 * i, kind: (i * 2 + 4) % 7, off: (i * 0.618 + 0.3) % 1, h: 0.955 + 0.02 * Math.sin(i * 1.7) }));
/** closer = how much the picture is enlarged once more on the way to the cap of 5.14. Whoever is out of it must not be painted: his grain would need a gigabyte in every frame */
function runners(c, t, { view, row, step, uneven, far, ground, closer = 1 }) {
  if (closer > 2.4) return; // only the seat is left in the picture, high above the legs
  for (const { x, kind, off, h } of row) {
    if (Math.abs(x - view.x) * view.zoom > (W / 2) / closer + 330 * view.zoom + 80) continue;
    const phase = t / PERIOD + mix(off, 0.25 * (row === FAR), step) + uneven * 0.16 * Math.sin(t * 5.1 + 7 * off);
    runningLegs(c, x + uneven * 70 * Math.sin(t * 3.4 + 9 * off), ground, 1000 * h, phase, RUNNERS[kind], { far, top: -780, cast: -560 }); // high enough for the last ones, where the belly already rises
  }
}
const splashes = () => once('drops under the runners', () => { const random = prng(5130); return Array.from({ length: 190 }, () => [random(), random(), random(), random(), random()]); });
/** Little drops where they step into the wet */
function drops(c, t, view) {
  form(c, (q) => {
    for (const [a, b, d, e, f] of splashes()) {
      const life = 0.34 + 0.22 * e;
      const u = ((t / life + f) % 1);
      const x = mix(-2000, 2400, a) - 640 * u * life - 160 * u;
      if (Math.abs(x - view.x) * view.zoom > W / 2 + 60) continue;
      const y = -(150 + 330 * b) * 4 * u * (1 - u) * 0.36 + 14 + 26 * d;
      const r = (5 + 8 * d) * (1 - u) + 1;
      q.moveTo(x + r, y);
      q.arc(x, y, r, 0, TURN);
    }
  }, '#e9dcff');
}

/** Everything from 5.13 to 5.14 */
export function legsWorld(ctx, t, s, { type: withType = true, closer = 1 } = {}) {
  const p = legsPlan(s);
  const view = legsPose(t, p);
  const see = eyeOf(t, p, view);
  const { zoom, ground } = view;
  const run = (ROUND / PERIOD) * (t - p.a);
  // before: the skin goes from the nose to the tail. After it: the cabin fills with light, from the tail to the nose
  const skin = mix(3400, -4100, s2(lin(p.b - 0.24, p.b + 0.42, t)));
  const filled = mix(-4100, 3400, s2(lin(p.it - 0.02, p.it + 0.72, t)));
  const step = smooth(p.practicing - 0.25, p.practicing + 0.35, t);
  const uneven = smooth(p.b - 0.1, p.b + 0.35, t) * (1 - smooth(p.practicing - 0.3, p.practicing + 0.3, t));
  field(ctx, see, t, { stars: 1, warm: 0.5 });
  lampRows(ctx, see, { cyan: () => 1, gold: () => 1, paint: 1 });
  const world = (draw) => { ctx.save(); ctx.translate(W / 2 - view.x * zoom, ground); ctx.scale(zoom, zoom); draw(ctx); ctx.restore(); };
  const there = Math.max(skin, filled); // left of it the plane is real, right of it only drawn
  const shape = (points) => (uneven <= 0 ? points : points.map((point) => wobble(t, uneven * clamp((point[0] - there) / 700))([point])[0])); // where the skin ends the dashed line begins, without a step
  const all = (c, mirror) => {
    const how = { view, step, uneven, closer };
    c.save();
    outside(c, hullPath(shape)); // the runners come out of its belly, also when it is only drawn
    runners(c, t, { ...how, row: FAR, far: 0.34, ground: mirror ? 0 : -34 });
    runners(c, t, { ...how, row: NEAR, far: 0, ground: 0 });
    c.restore();
    const inside = (from, to, draw) => { c.save(); c.beginPath(); c.rect(from, -3300, to - from, 3500); c.clip(); draw(); c.restore(); };
    if (mirror && (H - ground) / zoom < 420) return; // from close the wet shows only the shoes
    if (there < 3400) inside(there, 3700, () => dashed(c, shape, { parts: 1 - smooth(p.it, p.it + 0.5, t), move: 60 * t }));
    if (mirror) {
      c.globalAlpha *= 0.7; // the wet is rough: what is higher up shows less
      if (skin > -4100) inside(-4200, skin, () => bellyInTheWet(c, false));
      if (filled > -4100) inside(-4200, filled, () => bellyInTheWet(c, true));
      return;
    }
    if (skin > -4100) {
      inside(-4200, skin, () => { solid(c); wingOf(c); });
      if (skin < 3400) edge(c, skin, 1);
    }
    if (filled > -4100) {
      inside(-4200, filled, () => { cabin(c, run * 0.45); tinySeat(c, SEAT.x, SEAT.y, t); });
      if (filled < 3400) edge(c, filled, 1);
    }
  };
  if (closer < 1.3) world((c) => { c.save(); c.scale(1, -1); c.globalAlpha *= 0.22; all(c, true); c.restore(); });
  world((c) => { all(c, false); drops(c, t, view); });
  deepen(ctx, 0.55 * smooth(0.27, 0.56, zoom)); // from close the bright skin and the bright cabin fill the picture
  if (withType) text(ctx, t, p, view, 1 - smooth(1.3, 2, closer)); // on the way to the cap the words go before the edge of the picture cuts them
}
/** A line of light that runs along the plane while its skin comes or goes */
function edge(c, x, a) {
  const light = c.createLinearGradient(x - 170, 0, x + 170, 0);
  for (const [at, share] of [[0, 0], [0.42, 0.25], [0.5, 1], [0.58, 0.25], [1, 0]]) light.addColorStop(at, rgba('#ffe9b0', 0.85 * share * a));
  c.save();
  c.beginPath();
  hullPath()(c);
  c.clip();
  c.globalCompositeOperation = 'screen';
  c.fillStyle = light;
  c.fillRect(x - 170, -3200, 340, 3200);
  c.restore();
}
function text(ctx, t, p, view, a) {
  if (a <= 0) return;
  const gone = 1 - s2(lin(p.it - 0.1, p.it + 0.16, t));
  if (gone > 0 && t > p.two - 0.2) {
    ctx.save();
    ctx.globalAlpha *= gone;
    words(ctx, t, [{ w: '2', t: p.two }, { w: 'YEARS', t: p.years }], 640, 226, { size: 150 });
    words(ctx, t, [{ w: 'OF', t: p.practicing - 0.12 }, { w: 'PRACTICE', t: p.practicing }], 646, 326, { size: 84, color: P.g1 });
    ctx.restore();
  }
  const base = view.ground - 800 * view.zoom;
  ctx.save();
  ctx.globalAlpha *= a;
  words(ctx, t, [{ w: 'ONE', t: p.one }], W / 2 - 140, base, { size: 150, align: 'right', color: '#232873' });
  words(ctx, t, [{ w: 'CHILD', t: p.child }], W / 2 + 130, base, { size: 150, color: '#232873' });
  ctx.restore();
}
export const legs = (ctx, t, s) => legsWorld(ctx, t, s);
