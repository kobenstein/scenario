// H.27 to H.30: the chatbots got their mind, now it is his turn. One plate under one light, and a long empty table into the dark.
import { art, circlePts, clamp, even, form, H, halo, limb, lin, mix, mixHex, morph, orb, orbitStage, personS, plate, ring, rgba, s2, sh, spline, type, W, xo } from '../../../../bausatz/index.mjs';
import { joins } from './joins.mjs';
import { strange } from './hook-mind.mjs';
import { settled, sleeve, through } from './hook-parts.mjs';
import { cardAt, CAST, CHINA, cloth, head, lunchbox, matter, mindDisc, oval, part, place, plank, PITCH, put, SHELL, tableOn, YOURS } from './signs.mjs';

// ── H.27: the bubble ──
const RING = [1190, 412];
const SMALL = 150; // radius of the ring in the bubble
const HEAD = { size: 5.6, x: RING[0] - 20 * 5.6, y: RING[1] + 2 * 5.6 }; // his ear disc lies where the ring is
const night = () => art('bubble night', W + 300, H + 300, (c) => {
  c.drawImage(plate(W + 300, H + 300, (x, y) => clamp(0.9 - Math.hypot((x - 150 - 1100) / 1350, (y - 150 - 430) / 860)), [[0, '#04071f'], [0.45, '#0a1040'], [1, '#1c2a78']], { grain: 0.24 }), 0, 0);
});
const NIGHT = matter('#2b3890', '#8fb6ff', '#0f1650', '#dff6ff');
const TIP = [606, 664]; // the upper edge of your screen: out of it hangs the bubble
const BUBBLE = even([[1160, 84], [1420, 104], [1570, 190], [1604, 400], [1562, 604], [1400, 704], [1140, 724], [900, 706], [812, 672], [...TIP, 1], [756, 560], [736, 400], [776, 200], [920, 104]], 200);
const lamps = (t, s) => { const mind = s.r('H.27') + 1.04; return s2(lin(mind - 0.02, mind + 0.4, t)); };
function bubble(c, t, s) {
  const on = lamps(t, s);
  part(c, BUBBLE, NIGHT, RING, { edge: 0.012, wrap: 0.3, s: 0.35 + 0.65 * on, dark: 0.5 }, on > 0 && orb(...RING, 620, '#4fb9dc', 0.42 * on, 1.1));
}
/** Your room in 2022, once by night and once in the light of the ring */
const FLOOR = 962;
const den = (lit) => art(`den ${lit}`, W + 300, H + 300, (c) => {
  const light = (x, y) => (lit ? 1.02 - Math.hypot((x - RING[0]) / 1500, (y - RING[1]) / 1150) : 0.46 - Math.hypot((x - 560) / 1500, (y - 700) / 900) * 0.36);
  c.drawImage(plate(W + 300, H + 300, (x, y) => clamp(light(x - 150, y - 150)), [[0, '#060a2a'], [0.4, '#101a56'], [0.75, '#23418f'], [1, '#4c8fc4']], { grain: 0.24 }), 0, 0);
  c.translate(150, 150);
  // boards along the wall, a shelf with books, a plant
  const near = [RING[0], RING[1]];
  const strong = { s: lit ? 1 : 0.3, wrap: 0.36, edge: 0.04 };
  const wood = matter('#26347c', '#8fd0ea', '#0b1244', '#d6f6ff');
  form(c, plank(-150, FLOOR - 58, W + 300, H - FLOOR + 208), '#0a1040', lit && orb(RING[0], FLOOR + 40, 900, '#3f8fc0', 0.75, 1), sh(0, FLOOR + 200, 0, FLOOR - 40, '#04061c', 0.7));
  part(c, plank(-150, FLOOR - 84, W + 300, 28), wood, near, strong);
  part(c, plank(1652, 330, 330, 18, 3), wood, near, strong);
  form(c, plank(1652, 348, 330, 40), null, sh(0, 340, 0, 392, '#040720', 0.7));
  [[1672, 34, 128, '#5a4a9e'], [1710, 26, 150, '#2f6f9e'], [1740, 40, 116, '#8a5a8e'], [1784, 30, 142, '#3a4aa0'], [1818, 44, 124, '#4f8f9e'], [1866, 30, 150, '#6a4a8e']].forEach(([x, w, h, colour]) => part(c, plank(x, 330 - h, w, h, 2), matter(colour, '#bfeaf6', '#141a4c', '#ffffff'), near, strong));
  // the desk you sit at
  const desk = matter('#4a3f86', '#a9d6ee', '#17164a', '#e4f8ff');
  for (const x of [398, 704]) part(c, plank(x, 780, 22, FLOOR - 772), desk, near, strong);
  part(c, plank(360, 758, 396, 24, 3), desk, near, strong);
  form(c, plank(360, 782, 396, 60), null, sh(0, 776, 0, 846, '#040720', 0.75));
}, 1.2);
/** You at your screen. big = 1 in the room, less while everything shrinks */
function typing(c, t, s) {
  const on = lamps(t, s);
  const work = Math.sin(t * 13) * (1 - on);
  form(c, oval([330, FLOOR + 6], 190, 20), rgba('#03051a', 0.6));
  // the chair
  const chair = matter('#2c2f78', '#8fc6e6', '#0d1040', '#d6f6ff');
  for (const x of [222, 330]) part(c, plank(x, 822, 14, FLOOR - 820), chair, RING, { s: 0.3 + 0.7 * on });
  part(c, plank(188, 640, 20, 186, 8), chair, RING, { s: 0.3 + 0.7 * on });
  part(c, plank(190, 812, 168, 18, 6), chair, RING, { s: 0.3 + 0.7 * on });
  personS(c, 296, FLOOR, 560, { ...CAST.you, t, sit: 1, arms: 'desk', nod: mix(0.02 * work, 0.72, on), lean: 0.22 * on, l: 0.05, r: 0.45 + 0.55 * on, front: 0.6 + 0.4 * on, shade: 0.7 });
  // the laptop
  form(c, [[470, 744], [610, 744], [606, 668], [470, 620]], null, sh(606, 700, 400, 690, '#8fe6ff', 0.4 * (1 - 0.4 * on), 1.2));
  part(c, plank(476, 746, 132, 12, 4), SHELL.moon.shell, RING);
  part(c, [[600, 748], [612, 748], [TIP[0] + 26, TIP[1]], [TIP[0] + 14, TIP[1]]], SHELL.moon.shell, RING);
  form(c, [[599, 742], [603, 742], [TIP[0] + 15, TIP[1] + 5], [TIP[0] + 11, TIP[1] + 5]], '#c9f7ff');
}
/** The whole room. grow 0..1 = how far the bubble has come out of the screen, words 0..1 */
function room2022(c, t, s, { grow = 1, words = 1 } = {}) {
  const from = s.r('H.27');
  const on = lamps(t, s);
  c.drawImage(den(false), -150, -150, W + 300, H + 300);
  if (on > 0) {
    c.save();
    c.globalAlpha *= on;
    c.drawImage(den(true), -150, -150, W + 300, H + 300);
    c.restore();
  }
  type(c, 'CHATBOTS', 92, 262, { size: 138, color: '#fff0d2', a: lin(from + 0.05, from + 0.3, t) * words });
  type(c, '2022', 92, 462, { size: 216, color: '#fff0d2', a: lin(from + 1.3, from + 1.55, t) * words });
  typing(c, t, s);
  if (grow < 0.02) return;
  c.save();
  c.translate(TIP[0] * (1 - grow), TIP[1] * (1 - grow) + 5 * Math.sin(t * 1.7) * grow);
  c.scale(grow, grow);
  form(c, BUBBLE.map(([x, y]) => [x + 34, y + 46]), rgba('#03051a', 0.5 + 0.1 * on)); // its shadow on the wall
  bubble(c, t, s);
  thinking(c, t, s);
  c.restore();
}
/** Three dots like somebody who is typing. They run together and are the ring */
function thinking(c, t, s, r = SMALL) {
  const mind = s.r('H.27') + 1.04;
  const close = s2(lin(mind - 0.42, mind, t));
  if (close < 1) for (let i = 0; i < 3; i++) {
    const hop = Math.max(0, Math.sin(t * 7.5 - i * 0.9)) * (1 - close);
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 3 + 3 * close;
    const [x, y] = [mix(RING[0] + (i - 1) * 104, RING[0] + r * 0.8 * Math.cos(a), close), mix(RING[1] - 34 * hop, RING[1] + r * 0.8 * Math.sin(a), close)];
    part(c, oval([x, y], 34), matter('#8f9ce6', '#eaf6ff', '#3a4596', '#ffffff'), [900, 100], { edge: 0.1 });
  }
  const born = s2(lin(mind - 0.12, mind + 0.16, t));
  if (born > 0) mindDisc(c, ...RING, r * (0.72 + 0.28 * born + 0.08 * ring(t - mind - 0.1, 3, 6)), { on: lamps(t, s), who: SHELL.moon, lamp: [700, 0] });
}
const view27 = (t, s) => ({ x: 960, y: 540, s: 1 + 0.012 * Math.max(0, t - s.r('H.27') - 0.7) });
const chatbots = {
  id: 'H.27',
  draw(ctx, t, s) {
    through(ctx, view27(t, s), (c) => room2022(c, t, s));
  },
};
/** H.26 to H.27: the drawers are the back of your screen of 2022. We leave them behind through its glass, and out of it grows the bubble */
strange.out = (next) => settled({ k: 'fn', lead: 0.28, dur: 1.15, fn(ctx, u, before, after, t) {
  const go = s2(lin(0, 0.72, u));
  const grow = clamp(s2(lin(0.42, 0.94, u)) + 0.02 * Math.sin(Math.PI * lin(0.8, 1, u)), 0, 1.05);
  // the frame of the old picture becomes the leaf of the screen, seen from its edge
  const corners = [[-90, -90], [2010, -90], [2010, 1170], [-90, 1170]];
  const leaf = [[TIP[0] - 6, TIP[1] - 4], [TIP[0] + 26, TIP[1] - 2], [614, 750], [596, 750]];
  const outline = corners.map(([x, y], i) => [mix(x, leaf[i][0], go), mix(y, leaf[i][1], go)]);
  through(ctx, view27(t, next.s), (c) => room2022(c, t, next.s, { grow, words: lin(0.55, 0.8, u) }));
  if (go >= 0.995) return;
  form(ctx, outline.map(([x, y]) => [x + 26 * go, y + 34 * go]), rgba('#03051a', 0.5 * (1 - go)));
  ctx.save();
  ctx.beginPath();
  outline.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.clip();
  const [left, right] = [Math.min(...outline.map(([x]) => x)), Math.max(...outline.map(([x]) => x))];
  const [top, foot] = [Math.min(...outline.map(([, y]) => y)), Math.max(...outline.map(([, y]) => y))];
  ctx.translate(left, top);
  ctx.scale((right - left) / 2100, (foot - top) / 1260);
  ctx.translate(90, 90);
  before(ctx);
  form(ctx, plank(-90, -90, 2100, 1260), rgba('#8fe6ff', 0.7 * s2(lin(0.45, 1, go))));
  ctx.restore();
} });

// ── H.28: his turn ──
const EYE = [HEAD.x - 66 * HEAD.size, HEAD.y + 22 * HEAD.size];
const YOU = [214, 872, 168]; // where you stand, how tall
const beamTo = [[YOU[0] - 150, YOU[1] + 6], [YOU[0] + 190, YOU[1] + 14]];
/** The side of his round lens that looks at you, from the upper to the lower edge of the beam: there the light begins, so the beam leaves the glass without a corner */
const RIM = (() => {
  const on = (angle) => put([[13 * HEAD.size * Math.cos(angle), 18 * HEAD.size * Math.sin(angle)]], EYE, -0.24)[0];
  const round = Array.from({ length: 180 }, (_, i) => (i / 90) * Math.PI);
  const steep = ([x, y], angle) => { const [px, py] = on(angle); return Math.atan2(py - y, px - x); };
  const upper = round.reduce((best, angle) => (steep(beamTo[0], angle) < steep(beamTo[0], best) ? angle : best));
  const lower = round.reduce((best, angle) => (steep(beamTo[1], angle) > steep(beamTo[1], best) ? angle : best));
  return Array.from({ length: 25 }, (_, i) => on(mix(upper, lower, i / 24)));
})();
/** The bright middle of the beam. lift = how far the eye has gone up */
const innerBeam = (c, a, lift = 0) => form(c, [...RIM.slice(7, 18).map(([x, y]) => [x, y - lift]), [YOU[0] + 96, YOU[1] + 10], [YOU[0] - 70, YOU[1] + 8]], null, sh(EYE[0], EYE[1] - lift, YOU[0], YOU[1] + 60, '#fff0c0', 0.5 * a, 0.9));
const beam = (c, a) => {
  if (a <= 0) return;
  form(c, [...RIM, beamTo[1], beamTo[0]], null, sh(EYE[0], EYE[1], YOU[0], YOU[1] + 120, '#ffd98a', 0.78 * a, 0.9));
  innerBeam(c, a);
};
/** All of H.28 but his head: ground, you, the beam */
function below(c, t, s, a = 1) {
  const from = s.r('H.28');
  const look = s2(lin(from + 0.35, from + 0.95, t));
  const [x, y, h] = YOU;
  form(c, plank(-200, y - 34, 2400, 500), rgba('#080d38', a), sh(900, y - 40, 200, y + 200, '#131c5e', 0.8 * a));
  form(c, oval([x + 20, y + 10], 300, 34), null, orb(x + 20, y + 10, 300, '#ffc777', 0.85 * look * a, 1));
  form(c, [[x - 12, y + 2], [x + 16, y + 2], [x - 130, y + 46], [x - 190, y + 40]], rgba('#050822', 0.8 * look * a));
  c.save();
  c.globalAlpha *= a;
  personS(c, x - 24 * s2(lin(from + 0.5, from + 0.9, t)), y, h, { ...CAST.you, t, nod: mix(0.1, 0.95, look), lean: -0.5 * look, arms: 'down', l: 0.1, r: 0.3 + 0.7 * look });
  c.restore();
}
const NECK = matter('#2c3a8c', '#8ea4ee', '#0d1444', '#c4d2ff');
const giantHead = (c, t, s, a = 1) => {
  const from = s.r('H.28');
  const open = lin(from + 0.25, from + 0.55, t) * (1 - 0.86 * Math.sin(Math.PI * lin(from + 1.72, from + 1.86, t))); // he blinks once
  c.save();
  c.globalAlpha *= a;
  // the neck: rings stacked on a dark core
  form(c, plank(HEAD.x - 80, HEAD.y + 300, 330, 900), '#060922');
  for (const [i, dy] of [430, 494, 558, 622, 686].entries()) {
    const [left, right] = [HEAD.x - 104 - 10 * i, HEAD.x + 282 + 10 * i];
    part(c, limb(spline([[left, HEAD.y + dy - 16], [(left + right) / 2, HEAD.y + dy + 14], [right, HEAD.y + dy - 16]], 30), [25, 27, 25], 60), NECK, [-300, HEAD.y + dy - 500], { edge: 0.12, wrap: 0.4 });
  }
  head(c, HEAD.x, HEAD.y, HEAD.size, { turn: -1, who: SHELL.moon, lamp: [160, -260], eye: open, mind: 1, detail: 1 });
  c.restore();
};
const view28 = (t, s) => ({ x: 960, y: 540, s: 1 + 0.014 * Math.max(0, t - s.r('H.28') - 1) });
const theirs = {
  id: 'H.28',
  draw(ctx, t, s, { look = true } = {}) {
    const from = s.r('H.28');
    ctx.drawImage(night(), -150, -150);
    through(ctx, view28(t, s), (c) => {
      below(c, t, s);
      giantHead(c, t, s);
      if (look) beam(c, xo(lin(from + 0.4, from + 0.85, t)));
      type(c, 'NOW', 92, 300, { size: 268, color: '#fff0d2', a: lin(s.w('getting') - 0.05, s.w('getting') + 0.25, t) });
    });
  },
};
/** H.27 to H.28: the ring does not move. The bubble round it gets a face */
chatbots.out = (next) => ({ k: 'fn', lead: 0.3, dur: 1.25, fn(ctx, u, before, after, t, s) {
  ctx.drawImage(night(), -150, -150);
  const go = s2(lin(0, 0.62, u));
  const grown = lin(0.44, 0.86, u);
  const start = view27(t, s).s;
  through(ctx, { x: 960, y: 540, s: mix(start, view28(t, next.s).s, u) }, (c) => {
    // your room gets small round you and goes out, you are left
    const away = s2(lin(0, 0.6, u));
    const fade = (alpha, draw) => { if (alpha <= 0) return; c.save(); c.globalAlpha *= alpha; draw(); c.restore(); };
    fade(1 - s2(lin(0, 0.42, u)), () => {
      c.drawImage(den(true), -150, -150, W + 300, H + 300);
      form(c, BUBBLE.map(([x, y]) => [x + 34, y + 46 + 5 * Math.sin(t * 1.7) * (1 - go)]), rgba('#03051a', 0.6 * (1 - go)));
      type(c, 'CHATBOTS', 92, 262, { size: 138, color: '#fff0d2' });
      type(c, '2022', 92, 462, { size: 216, color: '#fff0d2' });
    });
    below(c, t, next.s, s2(lin(0.38, 0.62, u)));
    fade(1 - s2(lin(0.4, 0.62, u)), () => {
      const k = mix(1, YOU[2] / 560 * 1.12, away);
      c.translate(mix(296, YOU[0], away), mix(FLOOR, YOU[1], away));
      c.scale(k, k);
      c.translate(-296, -FLOOR);
      typing(c, t, s);
    });
    // roughly the outline of his head, turned to the left
    const face = even([[8, -108], [48, -94], [80, -58], [90, 0], [62, 44], [36, 78], [-2, 104], [-36, 108], [-68, 80], [-86, 40], [-92, -4], [-80, -52], [-44, -94]].map(([x, y]) => [HEAD.x + x * HEAD.size, HEAD.y + y * HEAD.size]), 200);
    // bubble and ring stay whole until his head covers them, so the light never dips
    if (grown < 1) {
      const hang = 5 * Math.sin(t * 1.7) * (1 - go);
      c.save();
      c.translate(0, hang);
      if (go < 0.02) bubble(c, t, s);
      else part(c, morph(BUBBLE, face, go), { ...NIGHT, ground: mixHex(NIGHT.ground, '#3a4aa0', go) }, RING, { edge: 0.012, wrap: 0.3, dark: 0.5 }, orb(...RING, 620, '#4fb9dc', 0.42 * (1 - go), 1.1));
      mindDisc(c, ...RING, mix(SMALL, 40 * HEAD.size, s2(lin(0, 0.44, u))), { on: 1, who: SHELL.moon, lamp: [700, 0] });
      c.restore();
    }
    // his face spreads from the ring outwards
    if (grown > 0) {
      c.save();
      c.beginPath();
      if (grown < 1) c.arc(...RING, mix(40 * HEAD.size, 1150, grown ** 1.3), 0, 7);
      else c.rect(-300, -300, 2600, 1800);
      c.clip();
      c.drawImage(night(), -150, -150);
      below(c, t, next.s, 1);
      giantHead(c, t, next.s);
      c.restore();
    }
    beam(c, xo(lin(next.s.a + 0.4, next.s.a + 0.85, t)) * s2(lin(0.5, 0.95, grown)));
    type(c, 'NOW', 92, 300, { size: 268, color: '#fff0d2', a: lin(next.s.w('getting') - 0.05, next.s.w('getting') + 0.25, t) });
  });
} });

// ── H.29 and H.30: the table ──
const PLATE_U = 0.66;
const JOB_U = 3.35; // where you put your box
const LONG = 11;
const DIM = matter('#262c74', '#6f7ad0', '#0c1140', '#a9b8f0');
const dark = () => art('table dark', W + 200, H + 200, (c) => { c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.75 - Math.hypot((x - 1060) / 1500, (y - 420) / 800)), [[0, '#04061c'], [0.5, '#0a0f3a'], [1, '#18206a']], { grain: 0.22 }), 0, 0); });
/** The looks at the table: at its set place, along it, at you, and straight down on the plate */
const LOOKS = {
  plate: { at: [PLATE_U, -0.1], px: [860, 640], k: 1010, tilt: 0.42, rot: -0.5 },
  job: { at: [JOB_U, 0], px: [930, 838], k: 700, tilt: 0.42, rot: -1.46 }, // over your box along the whole table, the plate far away
  above: { at: [PLATE_U, -0.08], px: [960, 470], k: 1111, tilt: 1, rot: -1.46 },
};
const blendLook = (a, b, u) => ({ at: [mix(a.at[0], b.at[0], u), mix(a.at[1], b.at[1], u)], px: [mix(a.px[0], b.px[0], u), mix(a.px[1], b.px[1], u)], k: Math.exp(mix(Math.log(a.k), Math.log(b.k), u)), tilt: mix(a.tilt, b.tilt, b.tilt === 1 ? s2(lin(0.3, 1, u)) : u), rot: mix(a.rot, b.rot, u) });
/** light 0..1 = the lamp over the set place, marks 0..1 = the lines of the measure on the cloth, runs = how far (u) a light has run along them, you(c, T, layer) = draws you behind and in front of the cloth */
function longTable(c, t, look, { light = 1, marks = 0, runs = null, you = null, card = null, cone = 1, floor = 0 } = {}) {
  c.drawImage(dark(), -100, -100);
  const S = orbitStage(look);
  const T = tableOn(S, { at: [0, 0], length: LONG, height: 0, lamp: [PLATE_U, 1.6, 0.1] });
  if (floor > 0) { // the floor of the hall: what falls past the table lies on it as a pool of light
    const [x, y] = T.spot(PLATE_U, 0, -0.76);
    const wide = 2.6 * T.k(PLATE_U);
    form(c, plank(-200, S.yh + 30, 2400, 1300), null, sh(0, S.yh + 700, 0, S.yh + 30, '#141c5c', 0.75 * floor));
    form(c, oval([x, y], wide, wide * look.tilt), null, (q) => { q.save(); q.translate(x, y); q.scale(1, look.tilt); orb(0, 0, wide, '#a8688a', 0.75 * floor * light, 1.1)(q); q.restore(); });
  }
  you?.(c, T, 'behind');
  cloth(c, T, { light: DIM, hem: 0.4, sway: t, legs: null, shade: 0.45 * (1 - floor) });
  // the lamp lights a round piece of the cloth
  const pool = (r, colour, strong) => {
    c.save();
    c.beginPath();
    const at = [T.spot(T.from, -0.48), T.spot(T.to, -0.48), T.spot(T.to, 0.48), T.spot(T.from, 0.48)];
    at.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.clip();
    const [x, y] = T.spot(PLATE_U, -0.04);
    const [wide] = [r * T.k(PLATE_U)];
    const flat = clamp(look.tilt * 1.25, 0.1, 1);
    c.translate(x, y);
    c.scale(1, flat);
    form(c, oval([0, 0], wide), null, orb(0, 0, wide, colour, strong * light, 0.8));
    c.restore();
  };
  if (light > 0 && T.seen(PLATE_U, 900)) { pool(1.15, '#a4637a', 0.9); pool(0.78, '#ffce8a', 0.95); }
  if (marks > 0) for (let i = 0; i <= LONG * 8 / PITCH; i++) {
    const u = (i * PITCH) / 8;
    if (!T.seen(u, 40)) continue;
    const long = i % 8 === 0 ? 0.2 : i % 4 === 0 ? 0.12 : 0.07;
    const w = i % 8 === 0 ? 0.007 : 0.004;
    const here = runs == null ? 1 : 0.4 + 0.6 * clamp((runs - u) * 3) + 0.9 * Math.exp(-(((u - runs) / 0.22) ** 2)); // the light that runs along the measure
    form(c, [T.spot(u - w, -0.47), T.spot(u + w, -0.47), T.spot(u + w, -0.47 + long), T.spot(u - w, -0.47 + long)], rgba('#ffcf7a', clamp(0.85 * here * marks * clamp((u - PLATE_U - 0.3) * 2))));
  }
  if (marks > 0 && runs != null) {
    const u = clamp(runs, PLATE_U + 0.3, JOB_U);
    form(c, [T.spot(PLATE_U + 0.3, -0.478), T.spot(u, -0.478), T.spot(u, -0.462), T.spot(PLATE_U + 0.3, -0.462)], rgba('#ffe29a', 0.9 * marks));
    if (T.seen(u, 60)) halo(c, ...T.spot(u, -0.42), 0.2 * T.k(u, -0.42), '#ffd58a', 0.7 * marks * (1 - lin(JOB_U - 0.05, JOB_U + 0.3, runs)), { flat: 0.5, grain: 0.3 });
  }
  if (T.seen(PLATE_U, 500)) place(c, T, PLATE_U, { light: 'dusk' });
  card?.(c, T);
  if (cone > 0 && T.seen(PLATE_U, 900)) {
    const [x, y] = T.spot(PLATE_U, -0.04);
    const wide = 0.74 * T.k(PLATE_U);
    form(c, [[x + 40, -140], [x + 110, -140], [x + wide, y], [x - wide, y]], null, sh(x, -100, x, y + 120, '#ffe0a0', 0.62 * cone * light, 1));
  }
  you?.(c, T, 'front');
  return T;
}
/** The empty place card. aside 0..1 = pushed to the edge of the cloth, so that it does not hide the plate when we look along the table */
const question = (c, T, a = 1, up = 0, aside = 0) => {
  if (a <= 0) return;
  c.save();
  c.globalAlpha *= a;
  cardAt(c, T, PLATE_U + mix(0.58, 0.02, aside), mix(-0.22, -0.35, aside), { size: mix(0.37, 0.3, aside), text: '? MIN', up });
  c.restore();
};
const look29 = (t, s) => {
  const go = lin(s.a, s.b, t);
  return { ...LOOKS.plate, k: LOOKS.plate.k * (1 + 0.04 * go), rot: LOOKS.plate.rot + 0.03 * go };
};
const number = {
  id: 'H.29',
  draw(ctx, t, s) {
    const T = longTable(ctx, t, look29(t, s));
    question(ctx, T);
  },
};
const RISE = 1.3; // seconds his head needs to leave the picture
/** H.28 without the beam, as it stands when his head begins to rise at second t. It is painted once: head and table together would take a third of a second per frame */
const risingHead = (t, s) => art('his head rises', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  theirs.draw(c, t, s, { look: false });
});
/** H.28 to H.29: his look is the light over the one place */
theirs.out = (next) => settled({ k: 'fn', lead: 0.35, dur: RISE, fn(ctx, u, before, after, t, s) {
  const go = s2(u);
  const start = t - u * RISE;
  // the head goes up out of the picture, the beam stays and becomes the cone of the lamp
  const far = H + 260;
  const below = far * (1 - go); // how far down the table still hangs
  if (far * go < H + 120) ctx.drawImage(risingHead(start, s), -120, -120 - far * go);
  let laid = null;
  if (below < H + 100) { // until then the table hangs under the frame
    ctx.save();
    ctx.translate(0, below);
    ctx.beginPath();
    ctx.rect(-90, 0, 2100, 1300);
    ctx.clip();
    laid = longTable(ctx, t, look29(t, next.s), { cone: 0, light: s2(lin(0.35, 0.9, u)) });
    ctx.restore();
  }
  if (below > 0) form(ctx, plank(-90, below - 262, 2100, 264), '#04061c', sh(0, below - 200, 0, below - 264, '#0a0f3a', 0.8));
  if (laid) { // the card comes down from above the picture into the light and stands on “shows”
    ctx.save();
    ctx.translate(0, below);
    question(ctx, laid, lin(0.45, 0.6, u), 1.8 * (1 - lin(0.45, 0.94, u)) ** 1.5);
    ctx.restore();
  }
  const S = orbitStage(look29(t, next.s));
  const T = tableOn(S, { at: [0, 0], length: LONG, height: 0 });
  const [x, y0] = T.spot(PLATE_U, -0.04);
  const y = y0 + far * (1 - go);
  const wide = 0.74 * T.k(PLATE_U);
  const zoom = view28(start, s).s;
  const placed = ([px, py]) => [W / 2 + (px - W / 2) * zoom, H / 2 + (py - H / 2) * zoom];
  const gone = (placed(EYE)[1] + 140) / far; // share at which the eye has left the picture: until then the light comes out of it
  const lamp = s2(lin(gone, 1, go));
  const top = RIM.map(placed).map(([px, py], i) => [mix(px, x + 40 + (70 * i) / (RIM.length - 1), lamp), Math.max(py - far * go, -140)]);
  const foot = [[x + wide, y], [x - wide, y]].map(([px, py], i) => { const [bx, by] = placed(beamTo[1 - i]); return [mix(bx, px, go), mix(by, py, go)]; });
  // every new colour or hardness of sh() paints a new sprite (100 ms), so the colour goes over in four steps too small to see
  const step = Math.round(go * 4) / 4;
  form(ctx, [...top, ...foot], null, sh(top[0][0], top[0][1], mix(YOU[0], x, go), mix(YOU[1] + 120, y + 120, go), mixHex('#ffd98a', '#ffe0a0', step), mix(0.78, 0.62, go), mix(0.9, 1, step)));
  if (u < 0.3) through(ctx, view28(start, s), (c) => innerBeam(c, 1 - lin(0, 0.3, u), (far * go) / zoom));
} });

// ── H.30: your own job ──
const measured = {
  id: 'H.30',
  draw(ctx, t, s) {
    const [one, measure, your, against] = [s.w('one'), s.w('measure'), s.w('your'), s.w('against')];
    const ride = s2(lin(s.a, one + 0.2, t));
    const back = s2(lin(against + 0.42, s.e('H.30') - 0.42, t));
    let look = blendLook({ ...LOOKS.plate, k: LOOKS.plate.k * 1.04, rot: LOOKS.plate.rot + 0.03 }, LOOKS.job, ride);
    if (t > one) look = { ...look, k: look.k * (1 + 0.01 * (t - one)) };
    if (back > 0) look = blendLook(look, LOOKS.above, back);
    const land = your + 0.06;
    const down = s2(lin(land - 0.62, land, t));
    // you come from the right to the end of the table and put your box down where the measure ends
    const you = back > 0.6 ? null : (c, T, layer) => {
      const [x, y] = T.spot(JOB_U + 0.06, 0.74, -0.76);
      const k = T.k(JOB_U, 0);
      const h = 1.62 * k;
      const [bx, by] = T.spot(JOB_U, 0.14);
      const step = 1 - s2(lin(s.w('because') - 0.15, land - 0.42, t));
      const px = x + 1.1 * k * step;
      const lamp = [bx - 300, by - 900];
      if (layer === 'behind') { personS(c, px, y, h, { ...CAST.you, t, flip: true, arms: 'none', nod: mix(0.05, -0.3, down) + 0.4 * s2(lin(land + 0.15, land + 0.6, t)), lean: -0.4 * down * (1 - 0.6 * s2(lin(land + 0.15, land + 0.7, t))), ph: 1.3 * step, amp: clamp(4 * step) * 0.8, l: 0.1, r: 1, front: 0.6 }); return; }
      const w = 0.37 * k;
      const [cx, cy] = [mix(px - 0.52 * k, bx, down), by - 0.1 * k * Math.sin(Math.PI * clamp(1 - down, 0, 0.6)) + 6 * ring(t - land, 4, 9)];
      form(c, oval([mix(cx, bx + 20, down), by + 2], w * 0.62, w * 0.1), rgba('#050822', 0.65 * down));
      lunchbox(c, cx, cy, w, { lamp, shadow: 0, squash: 0.4 * ring(t - land, 3.4, 9) });
      sleeve(c, [px + (0.03 - 0.035 * down) * k, y - 0.752 * h], [cx + 0.05 * k, cy - w * 1.05], { who: YOURS, wide: [0.07 * k, 0.045 * k], long: [0.32 * k, 0.29 * k], size: 0.00095 * k, bend: -1, pose: 'closed', flip: true, lamp, light: { shade: 0.35 } });
    };
    const runs = mix(PLATE_U + 0.3, JOB_U + 0.35, s2(lin(measure - 0.25, against - 0.05, t)));
    // the box stands nearer to us than the card, so the card is drawn before it
    longTable(ctx, t, look, { card: (c, T) => question(c, T, 1 - lin(0.35, 0.7, back), 0, ride), marks: s2(lin(s.a + 0.2, one - 0.2, t)) * (1 - lin(0.5, 0.9, back)), runs, you, light: 1 - 0.75 * lin(0.6, 1, back), cone: 1 - lin(0.3, 0.7, back), floor: ride * (1 - lin(0.3, 0.8, back)) });
    // on the measure: how far is your job from the first plate
    const a = lin(your, your + 0.25, t) * (1 - lin(0, 0.25, back));
    type(ctx, 'YOUR', 92, 300, { size: 216, color: '#fff0d2', a });
    type(ctx, 'JOB', 92, 496, { size: 216, color: '#fff0d2', a });
    // at the end only the edge of the one plate shines in the dark
    const last = lin(s.e('H.30') - 0.62, s.e('H.30') - 0.12, t);
    if (last > 0) {
      form(ctx, plank(-90, -90, 2100, 1260), rgba('#04061c', 0.93 * s2(last)));
      const r = 150;
      const edge = [...circlePts(960, 470, r, 90), [960, 470 - r], [960, 470 - r * 0.8], ...circlePts(960, 470, r * 0.8, 90).reverse()];
      ctx.save();
      ctx.globalAlpha *= lin(0.1, 0.6, last);
      part(ctx, edge, CHINA, [700, 100], { edge: 0.05, wrap: 0.3 });
      ctx.restore();
    }
  },
  out: joins['H.30'],
};

export default [chatbots, theirs, number, measured];
