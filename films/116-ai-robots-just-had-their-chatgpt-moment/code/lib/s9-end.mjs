// 9.19 the break room of the night shift with its endless table, 9.20 everything runs backwards: the snow rises, is popcorn, falls back into the pan. 9.21 you at the kitchen window, and behind you the lid trembles.
import { form, H, halo, limb, lin, mix, mixHex, orb, osc, P, personF, prng, q4, rgba, s2, scaled, sh, spline, trace, type, W, withUnit } from '../../../../bausatz/index.mjs';
import { cone, graded, kept, lay, LILAC, mug, popToSnow, snowfall, STILL, within } from './s9.mjs';
import { snowPlace } from './s9-snow.mjs';
import { APRICOT, popFill, SOOT, TIMBER } from './s8.mjs';
import { between, CAST, kernel, matter, oval, part, plank, popped, steam } from './signs.mjs';
import { flight } from './s6-fly.mjs';

// ── the night outside, for the window of 9.19 and for 9.20 ──
const back = (s) => ({ turn: s.w('still') - 0.17, full: s.w('years') + 0.12 });
/** The clock of the snow: it slows down, stands still and runs back until every flake hangs where its popcorn hung */
const clockAt = (t, { turn, full }) => {
  const a = 1 / (0.6 * (full - turn)); // so steep that it falls at its usual speed before it slows down
  const start = turn - 1 / (2 * a);
  const at = (time) => STILL + a * (full - turn) ** 2 - a * (time - turn) ** 2;
  return t < start ? at(start) + t - start : at(Math.min(t, full));
};
const nightOutside = (ctx, t, s, v = 1) => {
  const when = back(s);
  const clock = clockAt(t, when);
  const world = (c) => snowPlace(c, t, when.turn - 2.2);
  if (v >= 1) {
    world(ctx);
    snowfall(ctx, clock);
  } else popToSnow(ctx, v, t, clock, world, { from: MOUTH });
};

// ── 9.19 ──
const LENS = 1100;
const [LONG, HALF, TOP] = [54, 1.1, 0.75]; // the table: its length, half its width, its height in metres
const [SIDE, ROOF] = [4.3, 4.2];
const PANE = { z: 58, w: 6.4, h: 3.6, y: 0.35 };
const LAMP_Z = 1;
const PANELS = [52, 47, 42, 37, 32, 27, 22, 17, 12, 7]; // where the dark ceiling lights begin, the far ones first
const LAMP_Y = 3.02;
const COLD_LAMP = matter('#2c3a86', '#5b70cc', '#121b54', '#93a6f0');
const seat = (t, s) => ({ x: 0.1 - 0.1 * s2(lin(s.a, s.b, t)), h: 2.36, z: -3.5 + 0.4 * lin(s.a - 0.6, s.b, t), yh: 336 });
const look = (C) => (x, y, z) => { const k = LENS / Math.max(0.25, z - C.z); return [960 + (x - C.x) * k, C.yh + (C.h - y) * k]; };
/** How much of the one burning lamp still reaches z */
const warmth = (z) => Math.round(16 * Math.exp(-((Math.max(0, z - 0.8) / 3.4) ** 1.3))) / 16;
const tone = (cold, warm, z) => mixHex(cold, warm, warmth(z));
function breakRoom(ctx, t, C, pane, tables) {
  const at = look(C);
  const quad = (points, colour, ...steps) => form(ctx, points.map((p) => at(...p)), colour, ...steps);
  const near = C.z + 0.5;
  const size = (z) => LENS / Math.max(0.25, z - C.z);
  // the far wall is one window, behind it lies the night
  const [px, py] = at(-PANE.w / 2, PANE.y + PANE.h, PANE.z);
  const wide = PANE.w * size(PANE.z);
  form(ctx, plank(-120, -120, W + 240, H + 240), '#101a50');
  ctx.save();
  ctx.beginPath();
  ctx.rect(px, py, wide, (wide * H) / W);
  ctx.clip();
  ctx.translate(px, py);
  withUnit(wide / W, () => {
    ctx.scale(wide / W, wide / W);
    pane(ctx);
  });
  ctx.restore();
  const bar = 0.1 * size(PANE.z);
  if (wide < 1700) for (const [x, y, w, h] of [[px + wide / 2 - bar / 2, py, bar, wide * 0.5625], [px - bar, py - bar, wide + 2 * bar, bar], [px - bar, py, bar, wide * 0.5625], [px + wide, py, bar, wide * 0.5625]]) form(ctx, plank(x, y, w, h), rgba('#2a3784', 1 - lin(1100, 1700, wide)));
  const lit = Math.round(24 * (1 - lin(-2.8, 3, C.z))) / 24; // are we still near the one lamp that burns?
  const m1 = at(0, 0, PANE.z);
  quad([[-SIDE, 0, near], [SIDE, 0, near], [SIDE, 0, PANE.z], [-SIDE, 0, PANE.z]], '#1a2766', sh(960, m1[1], 960, mix(m1[1], H, 0.4), '#4a64b8', 0.6), (c) => {
    halo(c, ...at(0, 0, 1.2), 4.6 * size(1.2), '#d98a66', 0.62 * lit, { flat: 0.42, op: 'source-over' });
  });
  for (const side of [-1, 1]) {
    const x2 = at(side * SIDE, 1, PANE.z)[0];
    const edge = side < 0 ? -40 : W + 40;
    quad([[side * SIDE, 0, near], [side * SIDE, 0, PANE.z], [side * SIDE, ROOF, PANE.z], [side * SIDE, ROOF, near]], '#1b2768', sh(x2, 0, mix(x2, edge, 0.5), 0, '#4a64b8', 0.45), sh(edge, 0, mix(edge, x2, 0.6), 0, '#7d5078', 0.75 * lit));
    // a rail with hooks: nobody hangs a coat there any more, except two
    quad([[side * SIDE, 1.72, near], [side * SIDE, 1.72, PANE.z], [side * SIDE, 1.84, PANE.z], [side * SIDE, 1.84, near]], '#3a3f86');
    for (let z = 52; z > near; z -= z > 20 ? 1.6 : 0.8) {
      const [hx, hy] = at(side * (SIDE - 0.05), 1.7, z);
      const k = size(z);
      if (hx > -60 && hx < W + 60) form(ctx, plank(hx - 0.02 * k, hy, 0.04 * k, 0.12 * k), tone('#8492dc', '#ffd9a4', z));
    }
  }
  quad([[-SIDE, ROOF, near], [SIDE, ROOF, near], [SIDE, ROOF, PANE.z], [-SIDE, ROOF, PANE.z]], '#121b54', sh(960, -20, 960, at(0, ROOF, PANE.z)[1], '#54396c', 0.7 * lit));
  // the long row of lights in the ceiling is out: flat glass, so that nothing hangs before the window when we fly to it
  for (const z of PANELS) {
    const [a, b] = [Math.max(near, z), z + 2.2];
    if (b < near + 0.1) continue;
    quad([[-0.62, ROOF, a], [0.62, ROOF, a], [0.62, ROOF, b], [-0.62, ROOF, b]], '#080e3a');
    quad([[-0.5, ROOF, a], [0.5, ROOF, a], [0.5, ROOF, b - 0.12], [-0.5, ROOF, b - 0.12]], tone('#33418e', '#8a5a70', z), sh(960, at(0, ROOF, b)[1], 960, at(0, ROOF, a)[1], tone('#6478cc', '#d99a80', z), 0.6));
  }
  if (LAMP_Z > near + 0.2) { // only the lamp over the two seats hangs down, and it burns
    const [x, y] = at(0, LAMP_Y, LAMP_Z);
    const k = size(LAMP_Z);
    form(ctx, plank(x - 0.012 * k, at(0, ROOF, LAMP_Z)[1], 0.024 * k, y - at(0, ROOF, LAMP_Z)[1]), '#0a1040');
    part(ctx, oval([x, y], 0.33 * k), COLD_LAMP, [x, H], { edge: 0.08 });
  }
  // the table
  const from = Math.max(0.2, near);
  const low = Math.min(H, at(0, TOP, from)[1]);
  const warm = [[6, '#d9966f', 0.95], [2.6, '#ffcf96', 0.8]].filter(([z]) => lit > 0 && z > near && at(0, TOP, z)[1] < low - 40) // as far as the lamp reaches, and only as long as that is in the frame
    .map(([z, colour, a]) => sh(960, low, 960, at(0, TOP, z)[1], colour, a * lit));
  quad([[-HALF, TOP, from], [HALF, TOP, from], [HALF, TOP, LONG], [-HALF, TOP, LONG]], '#3b4a98', sh(960, at(0, TOP, LONG)[1], 960, mix(at(0, TOP, LONG)[1], H, 0.3), '#6f86d8', 0.7), ...warm);
  for (const side of [-1, 1]) quad([[side * HALF, TOP, from], [side * HALF, TOP, LONG], [side * HALF, TOP - 0.06, LONG], [side * HALF, TOP - 0.06, from]], '#22307a');
  if (from <= 0.2) {
    const [a, b] = [at(-HALF, TOP, 0.2), at(HALF, TOP - 0.09, 0.2)];
    part(ctx, plank(a[0], a[1], b[0] - a[0], b[1] - a[1], 3), TIMBER, [960, -200], { edge: 0.2 });
    for (const x of [-HALF + 0.12, HALF - 0.12]) quad([[x - 0.05, 0, 0.3], [x + 0.05, 0, 0.3], [x + 0.05, TOP - 0.09, 0.3], [x - 0.05, TOP - 0.09, 0.3]], '#4a3064');
  }
  for (let z = LONG - 0.95; z > 2.1; z -= 1.25) {
    if (z < near + 0.3) break;
    for (const side of [-1, 1]) upturned(ctx, at, size, side, z);
  }
  tables?.(at, size);
}
/** A chair put upside down on the edge of the table: its seat lies on the board, the legs stand up, the back hangs down outside */
function upturned(ctx, at, size, side, z) {
  const [cold, warm] = [tone('#5d70c4', '#b87450', z), tone('#a3b4f2', '#ffc98e', z)];
  const dark = tone('#1c2868', '#5c3a60', z);
  const k = size(z);
  const line = (points, w, colour) => {
    ctx.strokeStyle = colour;
    ctx.lineWidth = Math.max(0.8, w * k);
    ctx.beginPath();
    trace(ctx, points.map((p) => at(...p)), false);
    ctx.stroke();
  };
  const flat = (points, colour) => form(ctx, points.map((p) => at(...p)), colour);
  const [inner, outer] = [side * 0.8, side * 1.3];
  const [n, f] = [z - 0.24, z + 0.24]; // its near and its far edge
  const seatTop = TOP + 0.07;
  ctx.save();
  ctx.lineCap = 'round';
  // the back hangs down outside the table, its lower end is hidden by the board
  const hang = (y) => outer + side * (0.03 + (TOP - y) * 0.14);
  for (const zz of [f - 0.03, n + 0.03]) line([[hang(TOP), TOP, zz], [hang(0.4), 0.4, zz]], 0.05, dark);
  for (const y of [0.67, 0.52]) flat([[hang(y), y, n], [hang(y), y, f], [hang(y - 0.1), y - 0.1, f], [hang(y - 0.1), y - 0.1, n]], cold);
  // the seat lies on the board
  form(ctx, oval(at((inner + outer) / 2 - side * 0.12, TOP, z), 0.34 * k, 0.09 * k), rgba('#0e1648', 0.4));
  flat([[inner, TOP + 0.01, n], [outer, TOP + 0.01, n], [outer, seatTop, n], [inner, seatTop, n]], dark);
  flat([[inner, seatTop, n], [outer, seatTop, n], [outer, seatTop, f], [inner, seatTop, f]], cold);
  // four legs stand up into the air and lean apart, with a rung between every two of them
  const foot = (x, zz, up) => [x + (x === inner ? -side : side) * 0.11 * up, seatTop + 0.46 * up, zz + (zz === n ? -0.05 : 0.05) * up];
  line([foot(inner, f, 0.62), foot(outer, f, 0.62)], 0.026, dark);
  for (const x of [inner, outer]) line([foot(x, f, 0), foot(x, f, 1)], 0.05, cold);
  for (const x of [inner, outer]) line([foot(x, n, 0.4), foot(x, f, 0.4)], 0.026, cold);
  line([foot(inner, n, 0.62), foot(outer, n, 0.62)], 0.03, warm);
  for (const x of [inner, outer]) line([foot(x, n, 0), foot(x, n, 1)], 0.056, warm);
  ctx.restore();
}
const WOOD = matter('#b26c50', '#ffd293', '#4c2a54', '#fff0c4');
/** One of the two that stand down. Its middle on the floor is x, z in metres */
function chair(ctx, at, size, side, x, z) {
  const k = size(z);
  const lamp = at(0, LAMP_Y, LAMP_Z);
  const bar = (a, b, w) => part(ctx, limb([at(...a), at(...b)], [w * k, w * k]), WOOD, lamp, { edge: 0.16 });
  form(ctx, oval(at(x + side * 0.1, 0, z), 0.42 * k, 0.08 * k), rgba('#0a0f38', 0.5));
  for (const [dx, dz] of [[0.2, 0.2], [-0.2, 0.2]]) bar([x + dx, 0.45, z + dz], [x + dx * 1.15, 0.02, z + dz], 0.017);
  for (const dz of [0.19, -0.19]) bar([x + side * 0.21, 0.42, z + dz], [x + side * 0.3, 0.98, z + dz], 0.019);
  for (const y of [0.66, 0.79, 0.92]) form(ctx, [[x + side * (0.21 + (y - 0.42) * 0.16), y - 0.04, z - 0.19], [x + side * (0.21 + (y - 0.42) * 0.16), y - 0.04, z + 0.19], [x + side * (0.225 + (y - 0.42) * 0.16), y + 0.04, z + 0.19], [x + side * (0.225 + (y - 0.42) * 0.16), y + 0.04, z - 0.19]].map((p) => at(...p)), '#d88d62', sh(...at(x + side * 0.3, y, z - 0.2), ...at(x + side * 0.24, y, z + 0.1), '#6a3f62', 0.4));
  part(ctx, [[x - 0.23, 0.46, z - 0.22], [x + 0.23, 0.46, z - 0.22], [x + 0.22, 0.46, z + 0.22], [x - 0.22, 0.46, z + 0.22]].map((p) => at(...p)), WOOD, lamp, { edge: 0.05 });
  form(ctx, [[x - 0.23, 0.46, z - 0.22], [x + 0.23, 0.46, z - 0.22], [x + 0.23, 0.42, z - 0.22], [x - 0.23, 0.42, z - 0.22]].map((p) => at(...p)), '#8a4f56');
  for (const dx of [0.2, -0.2]) bar([x + dx, 0.43, z - 0.2], [x + dx * 1.2, 0.02, z - 0.2], 0.019);
}
const MUGS = [[-0.46, 0.75, LILAC],[0.48, 0.62, matter('#2f7f86', '#b9ece2', '#143a5c', '#f0fff8')]]; // in the colours of the two
function twoLeft(ctx, t, s) {
  const C = seat(t, s);
  breakRoom(ctx, t, C, (c) => nightOutside(c, t, s), (at, size) => nearEnd(ctx, t, at, size, 1));
}
/** The near end with its lamp, the two chairs and the two mugs */
function nearEnd(ctx, t, at, size, on) {
  const [lx, ly] = at(0, LAMP_Y, LAMP_Z);
  const k = size(LAMP_Z);
  if (on > 0 && k < 2000) {
    cone(ctx, [lx, ly + 0.2 * k, 0.3 * k], [lx, at(0, TOP, 1)[1], 1.1 * k], { colour: '#ffd79a', a: 0.32 * on });
    halo(ctx, lx, ly, 1.7 * k, '#ffcf8a', 0.75 * on);
    part(ctx, oval([lx, ly], 0.36 * k, 0.36 * k, 0, 90), between(COLD_LAMP, matter('#ffd99a', '#fff8e0', '#e09a5c', '#ffffff'), Math.round(8 * on) / 8), [lx - 0.3 * k, ly - 0.3 * k], { wrap: 0.6 }, orb(lx, ly, 0.36 * k, '#fffbe8', 0.8 * on, 0.9));
  }
  if (size(0.8) > 2000 || size(0.8) < 0) return;
  for (const side of [-1, 1]) chair(ctx, at, size, side, side * 1.62, 0.95);
  for (const [i, [x, z, light]] of MUGS.entries()) {
    const [mx, my] = at(x, TOP, z);
    const w = 0.2 * size(z);
    mug(ctx, mx, my, w, light, [lx, ly]);
    steam(ctx, mx, my - w * 1.6, w * 3.4, t + 3.7 * i);
  }
}
/** Along the whole table and out through the window at its end */
const alongTheTable = () => ({ k: 'fn', lead: 0.42, dur: 1.15, fn(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const go = 0.7 * q4(u) + 0.3 * s2(u);
  const from = seat(t, s);
  const k = W / PANE.w;
  const to = { x: 0, h: PANE.y + PANE.h / 2, z: PANE.z - LENS / k, yh: H / 2 };
  // first up over the legs of the chairs, then straight on
  const C = { x: mix(from.x, 0, go), h: mix(from.h, to.h, s2(lin(0, 0.6, u))), z: mix(from.z, to.z, go), yh: mix(from.yh, to.yh, go) };
  breakRoom(ctx, t, C, after, (at, size) => nearEnd(ctx, t, at, size, 1 - s2(lin(0, 0.23, u)))); // the lamp goes out before we have passed below it
  return null;
} });

// ── the kitchen of 8.32 from its other side ──
const LID = [1330, 560, 262]; // the round lid: its middle and half its width
const FLAT = 0.6; // we look down on it from the side
const MOUTH = [LID[0], LID[1] + 34];
const WINDOW = { x: 372, y: 96, w: 776, h: 560 };
const YOU = [760, 800, 460];
const kitchen = () => kept('kitchen', (c) => {
  graded(c, (x, y) => 0.2 + 0.6 * Math.exp(-((Math.hypot((x - 760) / 1.25, y - 380) / 620) ** 1.6)), APRICOT, { to: 760 });
  // evening outside, the hills of 8.32
  const { x, y, w, h } = WINDOW;
  part(c, plank(x - 26, y - 26, w + 52, h + 52, 6), matter('#5a3160', '#e8a27a', '#2a1a4c', '#ffe0b0'), [760, 380], { edge: 0.03 });
  within(c, (d) => d.rect(x, y, w, h), () => {
    graded(c, (px, py) => 0.3 + 0.66 * Math.exp(-((Math.hypot((px - 840) / 1.5, py - 590) / 330) ** 1.4)), [[0, '#6a4a92'], [0.4, '#c77c88'], [0.75, '#ffba78'], [1, '#fff0bd']], { to: 760 });
    form(c, oval([858, 566], 52), '#fffbe0');
    form(c, [...spline([[350, 560], [470, 520], [590, 552], [740, 590], [900, 560], [1040, 508], [1170, 548]], 60), [1170, 700], [350, 700]], '#6a4488', sh(0, 510, 0, 640, '#d98a86', 0.7));
    form(c, [...spline([[350, 610], [520, 592], [700, 628], [920, 604], [1170, 622]], 60), [1170, 700], [350, 700]], '#452c6c', sh(0, 590, 0, 680, '#8a5484', 0.7));
  });
  for (const [bx, by, bw, bh] of [[x + w / 2 - 8, y + h * 0.42, 16, h * 0.58], [x, y + h * 0.42, w, 13]] /* one long pane on top, for the words */) part(c, plank(bx, by, bw, bh), matter('#5a3160', '#e8a27a', '#2a1a4c', '#ffe0b0'), [860, 566]);
  part(c, plank(x - 60, y + h + 24, w + 120, 24, 5), TIMBER, [860, 300], { edge: 0.2 });
  for (const [px, tint] of [[1060, '#7a8a5a'], [1098, '#5f7f63']]) { // a pot with chives on the sill
    for (let i = 0; i < 7; i++) form(c, limb([[px + i * 5 - 15, 640], [px + i * 9 - 27, 560 - (i % 3) * 16]], [3, 1.5]), tint);
  }
  part(c, [[1034, 636], [1124, 636], [1112, 680], [1046, 680]], matter('#a0584c', '#ffc08a', '#4d2850', '#ffe6b8'), [860, 500]);
  // the wall on the left with its cloth and a shelf
  part(c, plank(40, 300, 240, 18, 4), TIMBER, [760, 300], { edge: 0.2 });
  for (const [px, pw, ph, tint] of [[78, 48, 74, '#e0a43c'], [142, 56, 92, '#a49ac8'], [214, 46, 62, '#c07050']]) part(c, plank(px, 300 - ph, pw, ph, 9), matter(tint, '#ffe9c0', '#4d2f62', '#fff8e0'), [760, 300], { edge: 0.1 });
  // floor, with the light of the window on it
  graded(c, (px, py) => 0.2 + 0.7 * Math.exp(-((Math.abs(px - 760 + (py - 760) * 0.35) / (380 + (py - 760) * 0.7)) ** 4)) * lin(1240, 800, py), APRICOT, { from: 756 });
  form(c, plank(-100, 740, W + 200, 20), '#54305c', sh(0, 740, 0, 760, '#a8646a', 0.5));
});
/** The top of the stove right in front of us, with its burner */
const stove = () => kept('stove', (c) => {
  const top = [[846, 744], [2030, 716], [2030, 1200], [640, 1200]];
  part(c, top, matter('#3d2756', '#b0707a', '#1a1138', '#ffcf9a'), [760, 200], { edge: 0.03, wrap: 0.5 });
  form(c, [[846, 744], [2030, 716], [2030, 728], [838, 756]], '#ffd2a0');
  form(c, oval([LID[0] + 6, 838], 360, 142), rgba('#120b2e', 0.55));
  for (const a of [0.35, 1.2, 1.95, 2.8]) form(c, limb([[LID[0] - 330 * Math.cos(a), 836 - 128 * Math.sin(a)], [LID[0] + 330 * Math.cos(a), 836 + 128 * Math.sin(a)]], [9, 9]), '#0f0a28');
});
const pieces = (() => {
  const random = prng(9210);
  return Array.from({ length: 58 }, (_, i) => { // a spiral, so that they lie evenly
    const [a, r] = [i * 2.39996 + 0.5 * random(), Math.sqrt((i + 0.6) / 58) * 0.88];
    return { x: Math.cos(a) * r, y: Math.sin(a) * r, turn: random() * 7, seed: (i * 23) % 58, pop: random() };
  }).sort((a, b) => a.y - b.y);
})();
/** The pan with its round glass lid, seen from the side and above. fill 0..1 = the popcorn that has fallen back is grains again, lid = [dx, dy, angle] or null, boil 0..1 = how much it stirs */
function roundPan(ctx, t, { fill = 1, lid = null, boil = 0 } = {}) {
  const [x, y, r] = LID;
  const lamp = [760, 120];
  const ring = (share, dy = 0, flat = FLAT) => oval([x, y + dy], r * share, r * share * flat, 0, 90);
  // flames
  for (let i = -5; i < 6; i++) {
    const a = Math.PI / 2 + i * 0.21;
    const [fx, fy] = [x + 236 * Math.cos(a), y + 172 + 92 * Math.sin(a)];
    const tall = 30 + 7 * Math.sin(t * 13 + i * 2.1);
    form(ctx, [[fx - 11, fy], [fx - 7, fy - tall * 0.55], [fx, fy - tall], [fx + 7, fy - tall * 0.55], [fx + 11, fy]], P.c2);
  }
  halo(ctx, x, y + 238, 330, P.c2, 0.35, { flat: 0.4 });
  // handle, wall, inside
  part(ctx, limb([[x + r * 0.95, y + 66], [x + r * 1.7, y + 22], [x + r * 2.6, y - 6]], [27, 24, 30]), SOOT, lamp, { edge: 0.12 });
  const wall = [...oval([x, y + 34], r * 1.09, r * 1.09 * FLAT, 0, 90).filter(([, py]) => py >= y + 34).sort((a, b) => b[0] - a[0]), ...oval([x, y + 156], r * 0.86, r * 0.86 * FLAT, 0, 90).filter(([, py]) => py >= y + 156).sort((a, b) => a[0] - b[0])];
  part(ctx, [[x + r * 1.09, y + 34], ...wall.slice(0, wall.length / 2), ...wall.slice(wall.length / 2)], SOOT, lamp, { edge: 0.04, wrap: 0.3 });
  part(ctx, ring(1.1, 34), SOOT, lamp, { edge: 0.06 });
  form(ctx, ring(1.02, 40), '#171034', orb(x, y + 60, r, '#7a4660', 0.5));
  within(ctx, (c) => ring(1.02, 40).forEach(([px, py], i) => c[i ? 'lineTo' : 'moveTo'](px, py)), () => {
    for (const { x: px, y: py, turn, seed, pop } of pieces) {
      if (seed / 58 > fill) continue;
      const jump = boil * 46 * Math.abs(Math.sin(t * (9 + 6 * pop) + seed));
      const [gx, gy] = [x + px * r * 0.92, y + 58 + py * r * 0.86 * FLAT - jump];
      if (boil > 0.35 && pop < 0.32 * boil) popped(ctx, gx, gy - 8, 74, { seed: seed % 2, angle: turn, lamp });
      else kernel(ctx, gx, gy, 34, { angle: turn + 0.6 * boil * Math.sin(t * 17 + seed), lamp, heat: 0.5 * boil });
    }
    halo(ctx, x, y + 60, r, P.g3, 0.25 + 0.5 * boil, { flat: FLAT });
  });
  if (lid) glassLid(ctx, lid, lamp, boil);
}
function glassLid(ctx, [dx, dy, angle], lamp, boil) {
  const [x, y, r] = LID;
  ctx.save();
  ctx.translate(x + dx, y + 26 + dy);
  ctx.rotate(angle);
  const rim = oval([0, 0], r * 1.03, r * 1.03 * FLAT, 0, 90);
  const high = 104; // how far the glass bulges up
  const dome = [...Array.from({ length: 41 }, (_, i) => { const a = Math.PI * (1 + i / 40); return [r * 1.03 * Math.cos(a), Math.sin(a) * (r * 0.42 + high) ]; }), ...Array.from({ length: 41 }, (_, i) => { const a = (Math.PI * i) / 40; return [r * 1.03 * Math.cos(a), r * 1.03 * FLAT * Math.sin(a)]; })];
  form(ctx, dome, rgba('#dfe6ff', 0.2), orb(-r * 0.4, -r * 0.5, r, '#fff0d8', 0.32), orb(0, r * 0.2, r * 0.9, '#ffffff', 0.16 * boil));
  ctx.lineJoin = 'round';
  for (const [points, colour, w, a] of [[rim, '#2f2a66', 17, 1], [rim, '#c9c6ee', 9, 1], [rim.filter(([, py]) => py < 0), '#fff2d8', 4, 1], [dome.slice(0, 41), '#e8ecff', 4, 0.8]]) {
    ctx.strokeStyle = colour;
    ctx.globalAlpha = a;
    ctx.lineWidth = w;
    ctx.beginPath();
    trace(ctx, points, points === rim);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  form(ctx, limb(spline([[-r * 0.8, -46], [-r * 0.6, -108], [-r * 0.24, -158]], 20), [4, 13, 5]), rgba('#fff6e0', 0.85));
  form(ctx, limb([[r * 0.62, -92], [r * 0.79, -40]], [4, 9]), rgba('#fff6e0', 0.5));
  part(ctx, plank(-13, -high - r * 0.42 - 26, 26, 34, 5), SOOT, [lamp[0] - x, lamp[1] - y]);
  part(ctx, oval([0, -high - r * 0.42 - 40], 52, 27), SOOT, [lamp[0] - x, lamp[1] - y], { edge: 0.14 });
  ctx.restore();
}
const WORDS = 'STILL YEARS AWAY';
/** You at the window with your back to all this. words 0..1 = what is written in the mist on the pane */
function yourKitchen(ctx, t, { words = 0, ...pan }) {
  lay(ctx, kitchen());
  const mist = 0.85 + 0.15 * osc(t, 1, 0, 0.8);
  for (const [mx, my, mr] of [[560, 226, 230], [760, 212, 260], [960, 230, 230]]) halo(ctx, mx, my, mr, '#fff0e2', 0.4 * mist, { flat: 0.44, op: 'source-over' });
  type(ctx, WORDS, 760, 256, { size: 96, align: 'center', color: '#3b1f5c', a: words });
  form(ctx, [[660, 804], [860, 804], [960, 1220], [430, 1220]], rgba('#3a1f56', 0.42));
  personF(ctx, ...YOU, { ...CAST.you, t, back: 1, turn: 0.12 + 0.05 * osc(t, 1, 0, 0.7), arms: 'pocket', l: 1, r: 1, shade: 0.8 });
  lay(ctx, stove());
  roundPan(ctx, t, pan);
}

const landing = (s) => s.w('away') + 0.62;
function backwards(ctx, t, s) {
  const when = back(s);
  const v = 1 - lin(when.turn - 0.05, when.full, t);
  if (v > 0) return nightOutside(ctx, t, s, v);
  const home = when.full + 0.76;
  const u = 1 - lin(when.full, home, t);
  const land = landing(s);
  const fall = lin(land - 0.42, land, t);
  const after = t - land;
  const lid = fall > 0 ? [mix(150, 0, fall), mix(-820, 0, fall * fall) - (after > 0 ? 26 * Math.exp(-9 * after) * Math.abs(Math.sin(16 * after)) : 0), mix(-0.5, 0, fall) + (after > 0 ? 0.05 * Math.exp(-7 * after) * Math.sin(26 * after) : 0)] : null;
  yourKitchen(ctx, t, { words: 1, fill: 1 - u * 0.9, lid });
  const cover = 1 - lin(0, 0.14, t - when.full);
  if (cover > 0) form(ctx, plank(-120, -120, W + 240, H + 240), rgba('#7a4a6c', cover));
  if (u > 0) popFill(ctx, u, t, { from: MOUTH });
  return null;
}
function coming(ctx, t, s) {
  const [will, see] = [s.w('will'), s.w('coming')];
  const boil = 0.25 * lin(will - 0.25, will + 0.2, t) + 0.75 * s2(lin(will + 0.1, see + 0.35, t));
  const quake = boil ** 1.4;
  const near = 1 + 0.035 * s2(lin(s.a, s.b + 0.6, t));
  scaled(ctx, LID[0] * (1 - near), LID[1] * (1 - near), near, (c) => {
    yourKitchen(c, t, { words: 1, fill: 1, boil, lid: [7 * quake * Math.sin(t * 47), -44 * quake * Math.abs(Math.sin(t * 23)), 0.075 * quake * Math.sin(t * 31)] });
    for (let i = 0; i < 14; i++) { // steam pushes out from under the rim
      const age = (t * 1.3 + i / 14) % 1;
      const side = i % 2 ? 1 : -1;
      halo(c, LID[0] + side * (LID[2] * 0.98 + (90 + 9 * (i % 5)) * age), LID[1] + 34 - 150 * age - 7 * (i % 4), 26 + 74 * age, '#fff0e2', 0.8 * boil * Math.sin(Math.PI * age ** 0.7), { op: 'source-over' });
    }
  });
}

/** The moon over all halls is the lamp over the table of the last two */
export const moonToLamp = (MOON) => () => ({ k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after, t, s) {
  const C = seat(t, { a: s.b, b: s.b + 3.1 });
  const [x, y] = look(C)(0, LAMP_Y, LAMP_Z);
  const r = (0.36 * LENS) / (LAMP_Z - C.z);
  flight(ctx, u, before, after, { a: MOON(t, s), b: [x, y, r], m: [960, 480, 430],
    carrier: (c, [mx, my, mr], v) => { // cyan goes out, warm comes on
      const a = lin(0.3, 0.5, v) * (1 - lin(0.72, 0.95, v));
      if (a <= 0) return;
      halo(c, mx, my, mr * 2.3, '#ffcf8a', 0.6 * a);
      form(c, oval([mx, my], mr, mr, 0, 90), rgba('#ffe2a8', a), orb(mx, my, mr, '#fffbe8', 0.8 * a, 0.9));
    } });
} });

export const partEnd = [
  { id: '9.19', draw: twoLeft, out: alongTheTable },
  { id: '9.20', draw: backwards },
  { id: '9.21', draw: coming },
];
