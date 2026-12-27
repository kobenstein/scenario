// 4.39 to 4.41 · Four blocks of stone close round the woman of the tower until only a slot is left: HEALTH INSURANCE. The sheet HOW? is pushed through to two folded hands. Then one of the hands shows the way, and we see how high the hall is: on the left a glass gate that opens by itself, EASY YES, on the right the slot, and in it a person who reads. NO.
// The wall, the gate and the counter: s4_facade.mjs, in metres.
import { POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { art, form, glide, halo, lin, mix, personF, rgba, ring, s2, sh, W, words } from '../../../../bausatz/index.mjs';
import { STRIDE } from '../../../../bausatz/person-side.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { turned } from './s1_teile.mjs';
import { fullArm, longShadow } from './s3_teile.mjs';
import { clerk, TABLE } from './s4_clerk.mjs';
import { DAYLIGHT, dovesCamera, dovesPicture, dovesPlan, inTheWind, KEEPER, keeperPose, LAST, lastSheet, sheetPicture } from './s4_doves.mjs';
import { bareHall, blocks, columns, darkAbove, darkRoom, deskLamp, gate, GATE, GOLD, herTable, insideSlot, pane, SLOT } from './s4_facade.mjs';
import { inTiles } from './s4_tiles.mjs';

export function insurerPlan(s) {
  return {
    start: s.r('4.39'), health: s.w('Health insurers'), insurers: s.w('insurers of'), people: s.w('people have'), rule: s.w('rule for'), that: s.w('that the easy'),
    easy: s.w('easy yes'), yes: s.w('yes the kind'), nobody: s.w('nobody loses'), sleep: s.w('sleep over'), machine: s.w('machine a no'),
    no: s.w('no needs a person'), person: s.w('person you'), end: s.r('4.42'),
  };
}
const [NEAR, FAR] = [1.9, 11.8]; // metres from the wall
const STANDS_LEFT = -0.3; // x of the camera when it is far away
/** Near the counter, then quickly back until we see both ways, then again to the counter, a little calmer. The distance runs evenly in its logarithm, so that everything grows and shrinks evenly */
export function insurerCamera(t, p) {
  const times = [p.start, p.easy - 0.3, p.easy + 0.98, p.no - 0.42, p.no + 0.66, p.end + 0.8];
  const near = Math.exp(glide(t, times.map((time, i) => [time, Math.log([NEAR, 2.05, FAR, 11.4, 2.05, 1.94][i])])));
  const share = s2((Math.log(near) - Math.log(NEAR)) / (Math.log(FAR) - Math.log(NEAR)));
  return eye({ at: [mix(SLOT.x, STANDS_LEFT, share), mix(1.9, 1.5, share), -near], f: 1700, cx: 960, cy: mix(772 - (0.9 * 1700) / near, 756, share), near: 0.05 });
}

// ── the woman behind the glass ──
const TALL = 1.72;
const STANDS_AT = 0.15; // her hands lie so far behind the pane
function herPlace(see) {
  const [x, y, k] = see([SLOT.x, SLOT.low, STANDS_AT]);
  return { x, y: y - (TABLE * TALL * k) / 1000, h: TALL * k };
}
/** What she does: folded hands, two taps with the upper one, then it shows the way. At the end she bends down into the light and takes the sheet up with both hands, and we see her face: she reads */
export function herPose(t, p) {
  const show = s2(lin(p.easy - 0.42, p.easy + 0.02, t)) * (1 - s2(lin(p.easy + 1.2, p.easy + 1.7, t)));
  const read = s2(lin(p.no - 0.2, p.no + 0.42, t));
  const tap = (at) => { const u = lin(at - 0.24, at + 0.02, t); return Math.sin(Math.PI * u ** 1.4) - 0.25 * ring(t - at - 0.02, 7, 14) * (t > at); };
  const taps = 26 * (tap(p.rule) + tap(p.that));
  const down = 5 * read * Math.sin(1.6 * (t - p.no)); // the sheet moves a little while she reads line after line
  return {
    right: { fold: 1 - read, show, read }, left: { fold: 1 - read, read }, sinks: mix(16, 237, read), lift: [[0, down - taps], [0, down]],
    turn: mix(-0.1, 0.26 * Math.sin(2.1 * (t - p.no)), read), nod: -1.1 * read, read, down,
  };
}
/** The light of the lamp on her body and on her hands */
const LAMPLIGHT = { sun: [0.5, -1], shine: 0.45, shade: 0.95, bright: [0.2, 0.4] };
const ON_HANDS = { sun: [0.5, -1], shine: 0.45, shade: 0.95, bright: [0.85, 1], big: 134 };
/** Everything behind the glass at time t, for insideSlot(). far 0..1 = we stand far away, then the slot is above all a warm window */
export function herSide(see, t, pose, sheet = null, far = 0) {
  const { x, y, h } = herPlace(see);
  const { read = 0 } = pose;
  const arms = { ...pose, ...ON_HANDS, shine: mix(0.45, 0.7, read), big: mix(134, 120, read) };
  return {
    body: (c) => clerk(c, x, y, h, t, { ...pose, ...LAMPLIGHT, bright: [mix(0.2, 0.35, read), mix(0.4, 0.95, read)], shine: mix(0.45, 0.7, read), part: 'body' }),
    upper: (c) => clerk(c, x, y, h, t, { ...arms, part: 'upper' }),
    sheet,
    lower: (c) => clerk(c, x, y, h, t, { ...arms, part: 'lower' }),
    veil: 0.85 * (1 - 0.97 * read) * (1 - 0.7 * far), warm: 0.8 + 0.2 * read + 0.6 * far,
  };
}

// ── the sheet on the counter ──
const PAPER = { wide: 0.44, deep: (0.44 * LAST.high) / LAST.wide };
/** Where a point of the sheet lies when it lies on the stone: z = its middle, turn in radians */
export const onCounter = (see, { x = SLOT.x, z, turn = 0 }) => (u, v) => {
  const [a, b] = [(u - 0.5) * PAPER.wide, (0.5 - v) * PAPER.deep];
  return see([x + a * Math.cos(turn) - b * Math.sin(turn), SLOT.low + 0.002, z + a * Math.sin(turn) + b * Math.cos(turn)]);
};
export function sheetOn(ctx, at, picture, shadow = 1, [columns, rows] = [6, 14]) {
  if (shadow > 0) form(ctx, [at(0, 0), at(1, 0), at(1, 1), at(0, 1)].map(([x, y]) => [x + 5, y + 9]), rgba('#04141a', 0.5 * shadow));
  inTiles(ctx, picture, at, columns, rows, 3);
}
const WAITS = -0.175; // here it lies before you push it
const GIVEN = 0.215; // here it lies under her hands
const pushed = (t, p) => mix(WAITS, GIVEN, s2(lin(p.people - 0.16, p.people + 0.42, t)));
/** She takes it up: its edge on her side stays near the table, the other edge comes up, and then we see its back. u 0..1, down = px-free units of herPose() */
const inHerHands = (see, u, down = 0) => (a, b) => {
  const angle = 0.98 * u;
  const deep = b * PAPER.deep;
  return see([SLOT.x + (a - 0.5) * PAPER.wide, mix(SLOT.low + 0.002, SLOT.low + 0.035, u) + deep * Math.sin(angle) - 0.0017 * down, mix(GIVEN + PAPER.deep / 2, STANDS_AT + 0.06, u) - deep * Math.cos(angle)]);
};
/** Its back in the light of the lamp. Its upper edge is the lower edge of this picture */
const backOfSheet = () => art('her sheet from behind', 440, 304, (c) => form(c, (q) => q.rect(0, 0, 440, 304), '#dcb588', sh(0, -20, 0, 210, '#8a4f38', 0.75), sh(0, 330, 0, 150, '#fff3d2', 0.8), sh(-30, 0, 120, 0, '#a86a46', 0.35)));
/** The sheet on her side: under her hands, or in them */
function sheetWithHer(ctx, see, { read, down }, paper, z) {
  if (read <= 0) return sheetOn(ctx, onCounter(see, { z }), paper);
  const at = inHerHands(see, s2(lin(0.12, 1, read)), down);
  sheetOn(ctx, at, at(0.5, 1)[1] < at(0.5, 0)[1] ? backOfSheet() : paper, 1 - lin(0, 0.3, read));
}
/** Your hand comes from below, lays its fingers on the sheet and pushes it through */
function yourHand(ctx, see, t, p) {
  const comes = s2(lin(p.people - 0.66, p.people - 0.2, t));
  const goes = s2(lin(p.people + 0.42, p.people + 0.95, t));
  if (comes <= 0 || goes >= 1) return;
  const z = Math.min(pushed(t, p), -0.02) - PAPER.deep * 0.5 - 0.035;
  const [x, y, k] = see([SLOT.x + 0.06, SLOT.low + 0.01, z]);
  const away = 1 - comes * (1 - goes);
  const palm = [x + 200 * away, y + 620 * away];
  fullArm(ctx, CAST.you, [palm[0] + 460, palm[1] + 1000], palm, { pose: POSE.flat, side: 'right', ...turnTo([-0.2, -0.84, -0.5], [0, 0.5, -0.86], 'right'), top: 0.7 }, { size: 0.19 * k, elbow: [palm[0] + 190, palm[1] + 440], wide: [0.13 * k, 0.12 * k, 0.078 * k], sun: [-0.3, -1], shine: 0.8, shade: 0.7 });
}

// ── you in the hall ──
const YOU = 1.7;
const doorsOpen = (t, p) => s2(lin(p.nobody - 0.28, p.nobody + 0.75, t));
function youInHall(ctx, see, t, p) {
  const [from, to] = [p.easy + 0.75, p.nobody + 0.2];
  const way = glide(t, [[from, 0], [from + 0.35, 0.16], [to - 0.45, 0.84], [to, 1]]);
  const through = turned(t, [[p.sleep - 0.1, 0], [p.sleep + 0.35, 1.15], [p.no, 1.15]]) * (t > p.sleep - 0.1); // then on, straight through the gate
  const z = -2.6 + 0.5 * way + through;
  if (z < see.at[2] + 1) return;
  const before = STANDS_LEFT + ((GATE.x - STANDS_LEFT) * (z + FAR)) / FAR; // from here you are seen exactly in the middle of the gate
  const [x, y, k] = see([mix(before + 2.3, before, way), 0, z]);
  const h = YOU * k;
  const walks = s2(lin(from, from + 0.25, t)) * (1 - s2(lin(to - 0.35, to + 0.05, t))) + s2(lin(p.sleep - 0.1, p.sleep + 0.2, t));
  const open = doorsOpen(t, p);
  const turn = mix(-0.62 * s2(lin(from - 0.55, from - 0.15, t)), 0, s2(lin(to - 0.5, to, t)));
  const gone = Math.hypot(2.3, 0.5) * way + through;
  const pose = { t, back: 1, away: 1 - 0.5 * Math.abs(turn), look: CAST.you, hair: 'short', arms: 'down', ph: gone / (STRIDE * YOU), amp: walks, turn, nod: 0.35 * s2(lin(p.nobody - 0.2, p.nobody + 0.2, t)) * (1 - s2(lin(p.sleep, p.sleep + 0.4, t))), l: 0.45 + 0.5 * open, r: 0.35 + 0.6 * open, shade: 0.75 };
  longShadow(ctx, [x, y], [x + 0.34 * (x - see([GATE.x, 0, 0])[0]), y + mix(0.55, 0.95, open) * k], h, (c, look) => personF(c, 0, 0, 1000, { ...pose, look }), { colour: '#04121a', a: 0.7 * mix(0.3, 1, open), wide: 1.05 });
  halo(ctx, x, y + 0.012 * k, 0.5 * k, '#04121a', 0.95, { flat: 0.17, op: 'source-over', grain: 0.4 });
  personF(ctx, x, y, h, pose);
}
/** The light that falls out of the gate onto the floor */
function lightOnFloor(ctx, see, open) {
  const edge = (side, z) => see([GATE.x + side * GATE.half * (1 - 0.044 * z), 0, z]).slice(0, 2);
  const [far, near] = [0, -8.5];
  form(ctx, [edge(-1, far), edge(1, far), edge(1, near), edge(-1, near)], null, sh(0, edge(-1, far)[1] - 1, 0, edge(-1, near)[1], '#8fe6ff', 0.14 + 0.72 * open));
}

/** What is to be seen in the slot: the woman, the sheet and the pane with its words. z = where the sheet lies, far 0..1 = we stand far away */
export function inTheSlot(ctx, t, p, see, z = pushed(t, p), far = 0) {
  const pose = herPose(t, p);
  insideSlot(ctx, see, herSide(see, t, pose, z > -PAPER.deep / 2 - 0.02 ? (c) => sheetWithHer(c, see, pose, sheetPicture(t), z) : null, far));
  pane(ctx, see, { type: (c, size) => verdict(c, see, t, p, size) });
}
/** The hall with everything in it */
export function insurerPicture(ctx, t, p, see) {
  const k = see([SLOT.x, 1, 0])[2];
  const z = pushed(t, p);
  const wide = k < 640; // we see more than the counter
  const far = s2(lin(640, 300, k));
  if (wide) {
    bareHall(ctx, see);
    const open = doorsOpen(t, p);
    lightOnFloor(ctx, see, open);
    columns(ctx, see);
    gate(ctx, see, t, { open, turn: turned(t, [[p.start, 0.6], [p.nobody - 0.5, 0.6], [p.nobody - 0.1, 7], [p.end, 7]]), lit: 0.55 + 0.45 * open, easy: p.easy, yes: p.yes, machine: p.machine - 0.1, gone: s2(lin(p.no - 0.42, p.no - 0.22, t)) }); // MACHINE has to stand for 0.8 s before we leave
    const [sx, sy] = see([SLOT.x, 1.3, 0]);
    halo(ctx, sx, sy, 3 * k, '#f08a3e', 0.6 * far, { grain: 0.3 }); // the warm slot shines into the hall
    halo(ctx, sx, see([0, 0, -1.6])[1], 2.6 * k, '#e58a45', 0.5 * far, { flat: 0.3, grain: 0.3 });
  }
  inTheSlot(ctx, t, p, see, z, far);
  blocks(ctx, see, { title: (c, size) => title(c, see, t, p, size) });
  if (z < PAPER.deep / 2) { // the part of the sheet that is still on our side
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, see([0, SLOT.low, 0])[1] - 0.5, W, 1080);
    ctx.clip();
    sheetOn(ctx, onCounter(see, { z }), sheetPicture(t));
    ctx.restore();
  }
  yourHand(ctx, see, t, p);
  if (wide) youInHall(ctx, see, t, p);
}
/** HEALTH INSURANCE on the stone above the slot */
export function title(ctx, see, t, p, k) {
  const [x, y] = see([SLOT.x, SLOT.high + 0.078, 0]);
  words(ctx, t, [{ w: 'HEALTH', t: p.health }, { w: 'INSURANCE', t: p.insurers }], x, y, { size: 0.12 * k, align: 'center', color: GOLD });
}
/** NO · A PERSON, in gold on the glass, on both sides of her */
function verdict(ctx, see, t, p, k) {
  if (t < p.no - 0.2) return;
  const [nx, y] = see([SLOT.x - 0.6, SLOT.low + 0.265, 0]);
  const [px] = see([SLOT.x + 0.6, 0, 0]);
  words(ctx, t, [{ w: 'NO', t: p.no }], nx, y, { size: 0.38 * k, align: 'center', color: GOLD });
  words(ctx, t, [{ w: 'A', t: p.person - 0.24 }, { w: 'PERSON', t: p.person - 0.2 }], px, y, { size: 0.118 * k, align: 'center', color: GOLD }); // ahead of the voice, so that it stands for 0.8 s before the counter turns away
}
export function insurer(ctx, t, s) {
  const p = insurerPlan(s);
  insurerPicture(ctx, t, p, insurerCamera(t, p));
}

// ── the open tower becomes a slot in the stone ──
/** We come nearer to the woman behind the glass. From above, from both sides and from below blocks of stone close round her, the day goes out, and the sheet comes off the railing and lies down on the counter in front of her */
export const stoneCloses = {
  k: 'fn', lead: 0.72, dur: 1.14,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const old = dovesPlan(s);
    const p = insurerPlan(timesOf(s, '4.39', '4.42'));
    const see = insurerCamera(t, p);
    // the camera of the tower goes on until she is as large as behind the counter
    const from = dovesCamera(t, old);
    const her = herPlace(see);
    const stands = [KEEPER.radius * Math.cos(KEEPER.angle), KEEPER.floor, KEEPER.radius * Math.sin(KEEPER.angle)];
    const v = smooth(0, 0.86, u);
    const [fx, fy, fk] = from(stands);
    const size = Math.exp(mix(Math.log(fk), Math.log(her.h / KEEPER.tall), v)); // px per metre where she stands
    const [x, y, h] = [mix(fx, her.x, v), mix(fy, her.y, v), KEEPER.tall * size];
    const at = [mix(from.at[0], stands[0], v), mix(from.at[1], stands[1] + 1.95, v), stands[2] - 1700 / size];
    const cy = y - (at[1] - stands[1]) * size;
    dovesPicture(ctx, t, old, Object.assign(eye({ at, f: 1700, cx: x - (stands[0] - at[0]) * size, cy }), { horizon: cy }), { sheet: false, woman: false });
    // the day goes out, and her hands come down and lie one in the other
    const night = smooth(0.2, 0.8, u);
    const calm = smooth(0.12, 0.7, u);
    const [then, now] = [keeperPose(t, old), herPose(t, p)];
    const both = { shrug: then.right.shrug * (1 - calm), fold: calm };
    const pose = { right: both, left: both, shoulders: then.shoulders * (1 - calm), lift: then.lift.map((hand) => hand.map((value) => value * (1 - calm))), turn: mix(then.turn, now.turn, calm), nod: mix(then.nod, now.nod, calm), sinks: now.sinks * calm };
    const light = (lamp) => ({ sun: DAYLIGHT.sun.map((one, i) => mix(one, lamp.sun[i], night)), shine: mix(DAYLIGHT.shine, lamp.shine, night), shade: mix(DAYLIGHT.shade, lamp.shade, night), bright: DAYLIGHT.bright.map((one, i) => mix(one, lamp.bright[i], night)) });
    const open = [620 * (1 - smooth(0.1, 0.72, u)), 520 * (1 - smooth(0.24, 0.84, u)), 760 * (1 - smooth(0.16, 0.76, u))]; // px that the blocks still have to go
    const all = [-40, W + 40, -40];
    const dim = (draw) => { ctx.save(); ctx.globalAlpha *= night; draw(); ctx.restore(); };
    dim(() => darkRoom(ctx, see, { warm: 0.8, frame: all }));
    ctx.save(); // the lamp hangs on the upper block
    ctx.translate(0, -open[0]);
    deskLamp(ctx, see, 0.8 * night);
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.rect(-20, -20, W + 40, y + 20 - mix(0.4955, 0.46, v) * h); // the desk hides the rest of her
    ctx.clip();
    clerk(ctx, x, y, h, t, { ...pose, ...light(LAMPLIGHT), part: 'body' });
    ctx.restore();
    herTable(ctx, see, { warm: 0.8 * night, down: open[2] }); // the counter comes up from below
    const arms = { ...pose, ...light(ON_HANDS), big: mix(118, ON_HANDS.big, night) };
    clerk(ctx, x, y, h, t, { ...arms, part: 'upper' });
    dim(() => darkAbove(ctx, see, 0.85, all));
    clerk(ctx, x, y, h, t, { ...arms, part: 'lower' });
    ctx.save();
    ctx.globalAlpha *= smooth(0.76, 0.96, u);
    pane(ctx, see);
    ctx.restore();
    blocks(ctx, see, { away: open, warm: night, title: (c, k) => title(c, see, t, p, k) });
    // the sheet comes off the railing and lies down
    const hangs = lastSheet(t, old, from);
    const [wind, lies] = [inTheWind(t, hangs), onCounter(see, { z: WAITS })];
    const falls = smooth(0.08, 0.74, u);
    const sails = Math.sin(Math.PI * falls);
    const way = (a, b) => { const [x0, y0] = wind(a, b); const [x1, y1] = lies(a, b); return [mix(x0, x1, falls) + 26 * sails * Math.sin(5 * a + 9 * u), mix(y0, y1, falls) - 150 * sails + 34 * sails * Math.cos(4 * a - 8 * u)]; };
    sheetOn(ctx, way, sheetPicture(t, { wave: hangs.wave * (1 - falls) }), smooth(0.6, 0.8, u), [24, 14]);
    yourHand(ctx, see, t, p);
  },
};
