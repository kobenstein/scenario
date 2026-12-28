// What people no longer do: 9.04 the hand truck and the back belt in the dust, 9.05 the shoulder in its hundreds of arcs. And 9.08, how the first robot came: in the light of a low sun.
import { clamp, form, halo, limb, lin, mix, orb, osc, P, personS, prng, rgba, s2, sh, spline, type, W } from '../../../../bausatz/index.mjs';
import { came, crate, EMBER, graded, kept, KRAFT, lay, motes, STEELS, within } from './s9.mjs';
import { flight } from './s6-fly.mjs';
import { jointAt, worker } from './s9-shoulder.mjs';
import { CAST, handS, matter, mindDisc, other, oval, palmOf, part, plank, put, robotF, robotS, ROBOT_STRIDE, SHELL, towards } from './signs.mjs';

// ── 9.04 ──
const LAMP = [240, -260];
const LEATHER = matter('#8c5b50', '#eeb988', '#36244e', '#ffe2b4');
const WEB = matter('#3c3f8a', '#96a4ea', '#161a4e', '#e0e6ff'); // woven bands
const DUST = '#b9b6dc';
const NAIL = [1270, 236];
const TRUCK = [640, 930];
/** The old carton on the truck: [x, y, half width] */
export const OLD_BOX = [640, 742, 172];
const HOOP = { y: 318, rx: 226, ry: 50, high: 128 }; // the closed belt under the nail, seen a little from above: its upper edge, and how wide the band is
const RING = [0, HOOP.y + HOOP.high / 2, HOOP.rx]; // the middle of the band in front
const FLAT = HOOP.ry / HOOP.rx;
const swingOf = (t, s) => { // the wind of the one who passes by
  const from = s.w('boxes');
  const u = t - from;
  return 0.012 * osc(t, 1, 0) + (u > 0 ? 0.17 * Math.exp(-0.75 * u) * Math.sin(3.6 * u) * -1 : 0);
};
/** Dust that lies on an edge from x to x1: it is thickest in the middle */
function dustOn(c, x, x1, y, thick, seed = 1, colour = DUST) {
  const random = prng(9040 + seed);
  const count = Math.max(8, Math.round((x1 - x) / 16));
  const top = spline(Array.from({ length: count + 1 }, (_, i) => [mix(x, x1, i / count), y - thick * Math.sin(Math.PI * clamp(i / count, 0.03, 0.97)) ** 0.5 * (0.72 + 0.32 * random())]), count * 6);
  form(c, [...top, [x1, y + 3], [x, y + 3]], colour, sh(x, y - thick, x + (x1 - x) * 0.3, y, '#eef0ff', 0.7), sh(x1, y, x1 - (x1 - x) * 0.4, y - thick, '#6f6ea8', 0.7));
}
const corner = () => kept('corner', (c) => {
  const beam = (x, y) => { // light of a high window falls slanting through the room
    const across = (x - 180) * 0.62 - (y + 100) * 0.79 + 60;
    return 0.5 * Math.exp(-((Math.abs(across - 60) / 270) ** 2.6)) * mix(1, 0.55, lin(0, 1500, x));
  };
  graded(c, (x, y) => 0.14 + 0.1 * Math.exp(-(((x - 700) / 900) ** 2)) + beam(x, y), [[0, '#0a0f34'], [0.35, '#1c2660'], [0.7, '#4e5ba4'], [1, '#a9b2e6']]);
  for (let i = 0; i < 9; i++) form(c, plank(-100 + i * 252, -100, 5, 1040), rgba('#070b2c', 0.34));
  form(c, plank(-100, 838, W + 200, 100), '#141b52', sh(0, 838, 0, 868, '#4a58a6', 0.6));
  graded(c, (x, y) => 0.12 + 0.5 * Math.exp(-(((x - 1050) / 520) ** 2) - ((y - 990) / 90) ** 2), [[0, '#070b2a'], [0.4, '#18225c'], [1, '#6d7cc6']], { from: 930 });
  // the tray of the truck, its shadow, its frame
  form(c, oval([720, 948], 420, 34), rgba('#04061c', 0.55));
  const [x, y] = TRUCK;
  form(c, limb([[x - 40, y], [x - 34, 500], [x + 20, 270], [x + 150, 270], [x + 178, 500], [x + 186, y]], [16, 16, 16]), rgba('#070b2c', 0.4));
  part(c, limb([[x - 112, y - 10], [x - 112, 520], [x - 108, 318], [x - 64, 226], [x, 208], [x + 64, 226], [x + 108, 318], [x + 112, 520], [x + 112, y - 10]], [15, 15, 15, 15], 90), STEELS, LAMP, { edge: 0.12 });
  for (const bar of [366, 470, 570]) part(c, limb([[x - 108, bar], [x, bar + 16], [x + 108, bar]], [10, 10]), STEELS, LAMP);
  for (const side of [-1, 1]) {
    part(c, oval([x + side * 166, y - 34], 24, 62), matter('#171e54', '#6c7ccc', '#070a28', '#b6c3f8'), LAMP, { edge: 0.12 });
    part(c, oval([x + side * 166, y - 34], 10, 28), STEELS, LAMP);
    part(c, limb([[x - 48 + side * 62, 268 - 28], [x + side * 104, 300]], [17, 17]), matter('#3d2c58', '#b98a86', '#17123a', '#ffd9b0'), LAMP);
  }
  part(c, plank(x - 190, y - 16, 380, 24, 6), STEELS, LAMP, { edge: 0.15 });
  crate(c, OLD_BOX[0], y - 16, OLD_BOX[2] * 2, OLD_BOX[2] * 2, { light: matter('#8f6f7c', '#e6c4a6', '#362a5c', '#fff0d4'), lamp: LAMP });
  form(c, plank(x - 172, 572, 344, 344), null, sh(0, 912, 0, 760, '#2a2358', 0.6));
  dustOn(c, x - 176, x + 176, 573, 26, 1);
  dustOn(c, x - 62, x + 62, 197, 13, 2);
  dustOn(c, x - 92, x + 88, 467, 9, 3);
  dustOn(c, x - 190, x - 120, 914, 14, 4);
  // nobody has been here: a spider has
  c.strokeStyle = rgba('#dfe4ff', 0.42);
  c.lineWidth = 1.6;
  const [hub, ends] = [[842, 330], [[754, 236], [752, 430], [860, 562], [1010, 420], [1050, 268], [930, 186]]];
  for (const [ex, ey] of ends) { c.beginPath(); c.moveTo(...hub); c.lineTo(ex, ey); c.stroke(); }
  for (let ring = 1; ring < 7; ring++) {
    c.beginPath();
    ends.forEach(([ex, ey], i) => {
      const [nx, ny] = ends[(i + 1) % ends.length];
      const share = ring / 7.4;
      const [a, b] = [[mix(hub[0], ex, share), mix(hub[1], ey, share)], [mix(hub[0], nx, share), mix(hub[1], ny, share)]];
      c.moveTo(...a);
      c.quadraticCurveTo(mix((a[0] + b[0]) / 2, hub[0], 0.18), mix((a[1] + b[1]) / 2, hub[1], 0.18), ...b);
    });
    c.stroke();
  }
});
/** The back belt: closed as if he still stood in it, the high pad for the back behind, the buckle in front. It hangs on its nail by its braces */
function belt(ctx, angle) {
  const at = (points, dx = 0, dy = 0) => put(points.map(([x, y]) => [x + dx, y + dy]), NAIL, angle);
  const rim = (from, to, dy = 0, side = 1, count = 40) => Array.from({ length: count + 1 }, (_, i) => { // along the hoop, side 1 = in front, -1 = behind
    const a = mix(from, to, i / count);
    return [HOOP.rx * Math.cos(a), HOOP.y + dy + side * HOOP.ry * Math.sin(a)];
  });
  const band = (top, bottom, from = Math.PI, to = 0) => [...rim(from, to, top), ...rim(to, from, bottom)];
  const pad = [[-150, HOOP.y + 40], [-146, HOOP.y - 40], [-128, HOOP.y - 116], [-84, HOOP.y - 146], [0, HOOP.y - 152], [84, HOOP.y - 146], [128, HOOP.y - 116], [146, HOOP.y - 40], [150, HOOP.y + 40]];
  const behind = [...spline(pad, 60), ...rim(0, Math.PI, 40, 1)];
  const front = band(0, HOOP.high);
  const brace = (side, back) => (back ? [[-6 * side, -4], [side * 34, 66], [side * 66, 176]] : [[-10 * side, -4], [side * 62, 110], [side * 98, 236], [side * 112, HOOP.y + HOOP.ry + 8]]);
  for (const shape of [front, spline(pad, 60), limb(brace(-1, false), [12, 13, 13, 13]), limb(brace(1, false), [12, 13, 13, 13])]) form(ctx, at(shape, 36, 32), rgba('#070b2c', 0.4));
  // the inside: the pad for the back and the far half of the band, in their own shadow
  const LINING = matter('#4b2f55', '#a06a6c', '#1a1338', '#e2ac94');
  part(ctx, at(behind), LINING, LAMP, { edge: 0.05, wrap: 0.35 });
  form(ctx, at(behind), null, (c) => {
    c.strokeStyle = rgba('#150f30', 0.6);
    c.lineWidth = 6;
    for (const x of [-96, -48, 0, 48, 96]) {
      const [top, foot] = at([[x, HOOP.y - 128 + 0.0022 * x * x], [x * 1.06, HOOP.y + 70]]);
      c.beginPath();
      c.moveTo(...top);
      c.lineTo(...foot);
      c.stroke();
    }
  });
  part(ctx, at([...rim(Math.PI, 0, 0, -1), ...rim(0, Math.PI, 30, 1)]), matter('#2d2047', '#6d4a62', '#110c2a', '#a87c86'), LAMP, { edge: 0.04 });
  for (const side of [-1, 1]) part(ctx, limb(at(brace(side, true)), [11, 11, 11]), matter('#262a62', '#525fae', '#10133c', '#98a4e0'), LAMP, { edge: 0.12 });
  // the band in front, with its ribs, and the narrow strap that is pulled tight over it
  part(ctx, at(front), LEATHER, LAMP, { edge: 0.05, wrap: 0.35 });
  form(ctx, at(front), null, sh(...at([[HOOP.rx, 400]])[0], ...at([[HOOP.rx * 0.45, 400]])[0], '#2a1c40', 0.8), (c) => {
    c.strokeStyle = rgba('#2a1c40', 0.3); // faint, or the band looks like a wooden tub
    c.lineWidth = 5;
    for (let i = 1; i < 14; i++) {
      const [x, y] = rim((Math.PI * i) / 14, 0, 0, 1, 1)[0];
      const [top, foot] = at([[x, y + 10], [x, y + HOOP.high - 10]]);
      c.beginPath();
      c.moveTo(...top);
      c.lineTo(...foot);
      c.stroke();
    }
  });
  part(ctx, at(band(40, 88)), WEB, LAMP, { edge: 0.1 });
  for (const side of [-1, 1]) part(ctx, limb(at(brace(side, false)), [12, 13, 13, 13]), WEB, LAMP, { edge: 0.14 });
  const buckle = (x, y, w, h, turn) => {
    const [spot] = at([[x, y]]);
    part(ctx, put(plank(-w / 2, -h / 2, w, h, 9), spot, angle + turn), STEELS, LAMP, { edge: 0.14 });
    form(ctx, put(plank(-w / 2 + 14, -h / 2 + 12, w - 28, h - 24, 4), spot, angle + turn), '#232252');
    part(ctx, put(plank(-w / 2 + 6, -5, w - 12, 10, 4), spot, angle + turn), STEELS, LAMP, { edge: 0.2 });
  };
  buckle(0, HOOP.y + HOOP.ry + 64, 104, 84, 0);
  for (const side of [-1, 1]) buckle(side * 88, 196, 44, 46, side * -0.28);
  // dust on the upper edges, it swings along
  const bed = (line, thick) => form(ctx, at([...line.map(([x, y], i) => [x, y - thick * Math.sin((Math.PI * i) / (line.length - 1)) ** 0.6 * (0.85 + 0.15 * Math.sin(i * 0.8))]), ...line.map(([x, y]) => [x, y + 4]).toReversed()]), rgba(DUST, 0.9));
  bed(rim(Math.PI * 0.95, Math.PI * 0.05), 13);
  bed(spline(pad.slice(2, -2), 40), 11);
  part(ctx, plank(NAIL[0] - 6, NAIL[1] - 12, 12, 30, 4), STEELS, LAMP);
  part(ctx, oval([NAIL[0], NAIL[1] - 10], 15, 13), STEELS, LAMP, { edge: 0.2 });
}
function dusty(ctx, t, s) {
  lay(ctx, corner());
  const angle = swingOf(t, s);
  belt(ctx, angle);
  motes(ctx, t, [200, -40, 1500, 1000], { count: 60, a: 0.75, seed: 4 });
  // the dust that the wind shakes off
  const since = t - s.w('boxes') - 0.25;
  if (since > 0) {
    const random = prng(9044);
    ctx.save();
    ctx.fillStyle = '#e6e8ff';
    for (let i = 0; i < 90; i++) {
      const [x, late, v] = [random(), 1.1 * random(), 40 + 90 * random()];
      const age = since - late;
      const [ox, oy] = i % 3 ? [NAIL[0] - 210 + 420 * x, NAIL[1] + HOOP.y + HOOP.high] : [470 + 340 * x, 575];
      if (age <= 0) { random(); continue; }
      ctx.globalAlpha = 0.65 * lin(0, 0.15, age) * (1 - lin(0.9, 1.9, age));
      ctx.beginPath();
      ctx.arc(ox - 60 * age * (0.4 + random()), oy + v * age, 1.6 + 2.6 * x, 0, 7);
      ctx.fill();
    }
    ctx.restore();
  }
  // whoever carries heavy boxes now walks past
  const x = mix(2560, -900, lin(s.w('hauls') + 0.1, s.w('dawn') + 0.35, t));
  if (x > -880 && x < 2540) {
    halo(ctx, x - 100, 900, 720, '#37bde0', 0.4);
    robotS(ctx, x, 1690, 1240, { who: SHELL.moon, lamp: [x + 500, -500], flip: true, ph: -x / (ROBOT_STRIDE * 1240), amp: 0.9, mind: 1, bow: 0.08, near: { to: [300, -520], bend: 1, pose: 'flat', angle: 0.1 }, far: { to: [320, -540], bend: 1, pose: 'flat' } });
    crate(ctx, x - 470, 1690 - 505 * 1.24, 520, 400, { lamp: [x + 300, -300] });
    robotHand(ctx, x);
  }
}
/** His hand over the near edge of the carton */
const robotHand = (ctx, x) => handS(ctx, x - 262, 1690 - 540 * 1.24, 1.5, { who: SHELL.moon, pose: 'flat', angle: Math.PI - 0.14, flip: false, lamp: [x + 300, -300], arm: 0 });

// ── 9.05 ──
const WORKER = other(2);
const BODY = [660, 1735, 1650];
const SIZE = BODY[2] / 1000;
const SHOULDER = [BODY[0] + 104 * SIZE, BODY[1] - 752 * SIZE];
const [LOW, UP] = [1.24, -0.86]; // where every movement starts and where it ends, radians
const chance = prng(9050);
const ARCS = Array.from({ length: 210 }, () => ({
  r: 330 + 330 * chance(), from: LOW + 0.24 * (chance() - 0.5), to: UP + 0.34 * (chance() - 0.5), w: 1.4 + 3 * chance(), a: 0.2 + 0.4 * chance(), order: chance(), dx: 16 * (chance() - 0.5), dy: 16 * (chance() - 0.5),
}));
const store = () => kept('store', (c) => {
  graded(c, (x, y) => 0.12 + 0.5 * Math.exp(-(((x - 1100) / 680) ** 2) - ((y - 520) / 480) ** 2), [[0, '#0a0f34'], [0.4, '#24265f'], [0.75, '#5a4478'], [1, '#a8708a']]);
  const lamp = [1100, 420];
  for (const [y, seed] of [[214, 1], [-40, 2]]) { // the shelf that never fills
    form(c, plank(1270, y, 820, 26), '#0c1240');
    part(c, plank(1270, y - 6, 820, 22, 3), STEELS, lamp, { edge: 0.1 });
    let x = 1310;
    const random = prng(9060 + seed);
    while (x < 2050) {
      const w = 96 + 70 * random();
      crate(c, x + w / 2, y - 6, w, 80 + 70 * random(), { light: KRAFT.night, lamp, label: random() > 0.4 });
      x += w + 6;
    }
  }
  part(c, plank(1276, -120, 24, 1240), STEELS, lamp);
  for (let k = 0; k < 3; k++) { // and more of them behind, in the dark
    form(c, plank(-100, 40 + k * 300, 560, 14), '#2b2f70');
    for (let i = 0; i < 5; i++) crate(c, -20 + i * 104, 40 + k * 300, 84, 90 + ((i * 41 + k * 29) % 60), { light: matter('#1a2056', '#3a4188', '#0a0f34', '#5863b4'), lamp, label: false });
  }
  part(c, plank(1050, 1002, 1000, 60, 20), STEELS, lamp, { edge: 0.08 });
});
const RATE = 1.75; // movements a second
const phaseAt = (t, s) => {
  const [stop, slow] = [s.w('gives') - 0.12, 1.3];
  const run = Math.min(t, stop - slow) - s.a;
  const late = clamp(t - (stop - slow), 0, slow);
  return RATE * (run + late - (late * late) / (2 * slow)) + PHASE;
};
const PHASE = 0.13;
function tired(ctx, t, s) {
  lay(ctx, store());
  const [until, gives] = [s.w('until'), s.w('gives')];
  const sink = s2(lin(gives, gives + 0.5, t)) - 0.12 * Math.exp(-(((t - gives - 0.62) / 0.12) ** 2));
  const phase = phaseAt(t, s);
  const lift = (1 - Math.cos(2 * Math.PI * phase)) / 2;
  const angle = mix(mix(LOW, UP, lift), 1.42, s2(lin(gives, gives + 0.55, t)));
  // cartons come along on the belt until they do not matter any more
  for (let i = 0; i < 5; i++) {
    const x = 1130 + (((i * 230 - 190 * (phase / RATE)) % 1150) + 1150) % 1150;
    crate(ctx, x, 1004, 150, 118, { lamp: [1180, 420], light: KRAFT.night });
  }
  // the arcs: the same movement hundreds of times
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.lineCap = 'round';
  const fewer = lin(until - 0.65, gives + 0.15, t);
  const pulse = 0.5 + 0.5 * Math.cos(2 * Math.PI * (phase - 0.1));
  for (const arc of ARCS) {
    const a = 1 - lin(arc.order * 0.92, arc.order * 0.92 + 0.08, fewer);
    if (a <= 0) continue;
    const light = arc.a * a * (0.75 + 0.35 * pulse);
    for (const [wide, alpha, colour] of [[5, 0.2, P.g3], [1, 1, P.g2]]) {
      ctx.strokeStyle = colour;
      ctx.globalAlpha = light * alpha;
      ctx.lineWidth = arc.w * wide;
      ctx.beginPath();
      ctx.arc(SHOULDER[0] + arc.dx, SHOULDER[1] + arc.dy, arc.r, arc.to, arc.from);
      ctx.stroke();
    }
  }
  ctx.restore();
  const way = Math.sin(2 * Math.PI * phase) >= 0; // on the way up he carries
  const slips = gives - 0.05;
  const carry = (x, y, turn) => crate(ctx, x + 46, y + 112, 168, 132, { lamp: SHOULDER, light: KRAFT.warm, angle: turn });
  if (t >= slips && t < slips + 0.6 && Math.sin(2 * Math.PI * phaseAt(slips, s)) >= 0) { // the last one slips out of her hand
    const last = mix(LOW, UP, (1 - Math.cos(2 * Math.PI * phaseAt(slips, s))) / 2);
    const from = jointAt(last, 0);
    const [x, y] = towards([BODY[0] + from[0] * SIZE, BODY[1] + from[1] * SIZE], last, 545);
    carry(x + 40 * (t - slips), y + 1700 * (t - slips) ** 2, 0.3 * last + 0.7 * (t - slips));
  }
  worker(ctx, BODY, WORKER, { t, angle, reach: mix(545, 600, sink) / SIZE, sink, lamp: [1500, 60], pose: way && t < gives ? 'cup' : 'rest', hold: (c, wrist) => { if (way && t < slips) carry(...wrist, 0.3 * angle); } });
}

// ── 9.08 ──
const SUN = [1180, 560];
export const GATE = { x: 800, y: 118, w: 760, h: 700 };
const arrival = () => kept('arrival', (c) => {
  // outside: evening sky, low sun, the first snow on far hills
  within(c, (d) => d.rect(GATE.x - 4, GATE.y - 4, GATE.w + 8, GATE.h + 40), () => {
    graded(c, (x, y) => 0.22 + 0.78 * Math.exp(-((Math.hypot(x - SUN[0], (y - SUN[1]) * 1.2) / 430) ** 1.5)), [[0, '#5a4a94'], [0.35, '#c77f86'], [0.7, '#ffbe78'], [1, '#fff0bd']], { to: 700 });
    form(c, oval(SUN, 82), '#fffbe0', orb(...SUN, 90, '#ffffff', 0.7));
    form(c, [[790, 640], [900, 604], [1010, 622], [1140, 590], [1290, 622], [1420, 600], [1570, 632], [1570, 760], [790, 760]], '#7a5890', sh(0, 590, 0, 700, '#e59a86', 0.75));
    form(c, plank(GATE.x - 4, 690, GATE.w + 8, 170), '#c98a7e', sh(SUN[0], 690, SUN[0], 800, '#ffd9a0', 0.8));
  });
  // the hall inside, against the light
  within(c, (d) => { d.rect(-100, -100, W + 200, 960); d.rect(GATE.x, GATE.y, GATE.w, GATE.h); }, () => graded(c, (x, y) => 0.1 + 0.34 * Math.exp(-((Math.max(0, Math.hypot(Math.max(0, Math.abs(x - 1180) - 380), Math.max(0, 118 - y))) / 330) ** 1.2)), EMBER, { to: 860 }), 'evenodd');
  for (let i = 0; i < 8; i++) if (i < 3 || i > 5) form(c, plank(60 + i * 262, -100, 14, 918), rgba('#130d36', 0.35));
  part(c, plank(GATE.x - 34, GATE.y - 40, 34, GATE.h + 42), matter('#3a2350', '#ffb97c', '#170f38', '#ffe6b0'), SUN, { edge: 0.2 });
  part(c, plank(GATE.x + GATE.w, GATE.y - 40, 34, GATE.h + 42), matter('#3a2350', '#ffb97c', '#170f38', '#ffe6b0'), SUN, { edge: 0.2 });
  part(c, plank(GATE.x - 34, GATE.y - 52, GATE.w + 68, 54), matter('#3a2350', '#ffb97c', '#170f38', '#ffe6b0'), SUN, { edge: 0.12 });
  // the light on the floor
  graded(c, (x, y) => 0.1 + 0.95 * Math.exp(-((Math.abs(x - 1180 - (y - 820) * 0.1) / (400 + (y - 820) * 1.35)) ** 5)) * mix(1, 0.62, lin(820, 1120, y)), EMBER, { from: 818 });
  // the old shelves on both sides
  for (const [x, w, tall] of [[-100, 320, 700], [1690, 340, 640]]) {
    form(c, plank(x, 850 - tall, w, tall + 20), '#170f38');
    for (let row = 0; row < 4; row++) {
      form(c, plank(x, 850 - tall + (row * tall) / 4, w, 12), '#6d4664');
      for (let i = 0; i < 3; i++) crate(c, x + 58 + i * 104, 850 - tall + ((row + 1) * tall) / 4, 88, 92 + ((i * 37 + row * 23) % 40), { light: matter('#5d3f60', '#e39a78', '#1f1540', '#ffd29c'), lamp: SUN, label: i % 2 === 0 });
    }
  }
});
const MANUAL = matter('#4a4a9c', '#c9b8ea', '#1c1a54', '#ffe9c8');
const SHE = [500, 968, 720];
/** The disc on the manual in her arms: [x, y, r] */
export const BOOK = [SHE[0] + 150, 508, 47];
function manual(c, x, y, w, h) {
  part(c, plank(x - w / 2, y, w, h, 8), MANUAL, [900, -500], { edge: 0.06 });
  form(c, plank(x - w / 2 + 8, y + h - 18, w - 12, 12, 3), '#fff3dc');
  form(c, plank(x - w / 2, y, w * 0.1, h, 6), rgba('#15134a', 0.55));
  mindDisc(c, x + w * 0.05, y + h * 0.44, w * 0.23, { lamp: [900, -500], glow: false });
}
function firstOne(ctx, t, s) {
  lay(ctx, arrival());
  const roll = s2(lin(s.w('robot') - 0.35, s.w('employer') - 0.15, t));
  const [x, y, h] = [mix(1190, 1330, roll), mix(812, 940, roll), mix(430, 720, roll)];
  const k = h / 1000;
  halo(ctx, SUN[0], SUN[1], 520 + 8 * osc(t, 2), '#ffc67a', 0.34);
  form(ctx, [[x - 170 * k, y], [x + 170 * k, y], [x + 330 * k + (x - SUN[0]) * 0.9, 1220], [x - 330 * k + (x - SUN[0]) * 0.9, 1220]], rgba('#1c1240', 0.5));
  // the early model: it cannot walk yet, it stands on wheels
  const jolt = 5 * Math.exp(-3 * Math.max(0, t - s.w('employer') + 0.15)) * osc(t, 1, 0, 1.6) * lin(0.8, 1, roll);
  robotF(ctx, x + jolt, y - 92 * k, h * 0.98, { who: SHELL.flame, lamp: [SUN[0] - 200, 200], mind: 0.85, eye: 1, crouch: 0.05, turn: mix(0, -0.6, came(t, s.w('employer') - 0.1, 0.5)), lean: 0.01 * jolt, light: { shade: 1 } });
  part(ctx, plank(x - 175 * k, y - 100 * k, 350 * k, 62 * k, 20 * k), matter('#5a3a62', '#ffb884', '#1c1240', '#ffe6b0'), SUN, { edge: 0.12 });
  for (const side of [-1, 0, 1]) {
    part(ctx, oval([x + side * 126 * k, y - 26 * k], 34 * k), matter('#241743', '#b77468', '#0e0928', '#ffd29c'), SUN, { edge: 0.14 });
    const turn = roll * 9;
    form(ctx, put(plank(-4 * k, -24 * k, 8 * k, 48 * k), [x + side * 126 * k, y - 26 * k], turn), '#e0a07a');
  }
  // she and her manual
  form(ctx, [[SHE[0] - 90, SHE[1] - 4], [SHE[0] + 100, SHE[1] - 4], [SHE[0] - 260, 1200], [SHE[0] - 560, 1200]], rgba('#1c1240', 0.5));
  const paid = s.w('paid');
  const glad = came(t, paid + 0.1, 0.4);
  personS(ctx, ...SHE, { ...CAST.nightWoman, t, arms: 'carry', turn: mix(0.95, 0.7, glad), nod: mix(0.25, -0.15, glad), l: 0.1, r: 1, shade: 0.85, front: 0.5, load: (c, lx, ly, lw, lh) => manual(c, lx, ly - 70, 250, lh + 140) });
  // the envelope comes out of the foreground
  const hand = came(t, paid - 0.5, 0.65);
  if (hand > 0) {
    const [ex, ey] = [mix(1000, 872, hand), mix(1330, 742 + 5 * osc(t, 1, 1), hand)];
    handS(ctx, ex + 372, ey + 128, 1.75, { who: palmOf('#c28a68', '#ffdcae', '#6d4052', matter('#4a3a78', '#e8a888', '#1c1546', '#ffe0b4')), pose: 'flat', angle: Math.PI + 0.3, lamp: [900, 200], arm: 560, armR: [40, 66] });
    ctx.save();
    ctx.translate(ex, ey);
    ctx.rotate(-0.07);
    form(ctx, plank(-246, -124, 508, 262, 8), rgba('#1c1240', 0.35));
    part(ctx, plank(-254, -134, 508, 262, 6), matter('#efe0c6', '#fff8e4', '#a87f92', '#ffffff'), [600, -500], { edge: 0.03, wrap: 0.5, dark: 0.35 });
    form(ctx, [[-254, -134], [254, -134], [0, -16]], '#e3cdb2', sh(0, -16, 0, -120, '#c49d92', 0.4));
    form(ctx, oval([0, -30], 19), P.g3, orb(-6, -36, 18, P.g1, 0.9));
    type(ctx, 'PAID TO LEARN', 0, 82, { size: 76, color: '#2a1d4a', align: 'center' });
    ctx.restore();
  }
}

const FADED = matter('#8f6f7c', '#e6c4a6', '#362a5c', '#fff0d4');
/** The carton of 9.03 is the one that has been standing here for years */
export const boxToBox = (lastBox, crateTop) => (next) => ({ k: 'fn', lead: 0.45, dur: 1.2, fn(ctx, u, before, after, t, s) {
  flight(ctx, u, before, after, { a: lastBox(t, s), b: OLD_BOX, m: [900, 560, 520], beyond: false, edge: (r) => plank(-r, -r, 2 * r, 2 * r),
    carrier: (c, [x, y, r], v) => {
      const a = lin(0.02, 0.16, v) * (1 - lin(0.62, 0.92, v));
      if (a <= 0) return;
      c.save();
      c.globalAlpha *= a;
      if (v < 0.62) crateTop(c, x, y, 2 * r, KRAFT.warm);
      c.globalAlpha *= lin(0.38, 0.62, v); // the years go over it
      if (v > 0.38) crateTop(c, x, y, 2 * r, FADED);
      c.restore();
    } });
  return next;
} });
/** The loop of the belt is the first arc that the arm draws */
const beltToArc = (next) => ({ k: 'fn', lead: 0.42, dur: 1.15, fn(ctx, u, before, after, t, s) {
  const angle = swingOf(t, s);
  const a = [...put([[RING[0], RING[1]]], NAIL, angle)[0], RING[2]];
  flight(ctx, u, before, after, { a, b: [...SHOULDER, 460], m: [960, 500, 520], edge: (r) => oval([0, 0], 0.22 * r, 0.06 * r, 0, 90), // it opens from the buckle: a thin arc hides no large opening
    carrier: (c, [x, y, r], v) => goldArc(c, x, y, r, mix(0.12, UP, s2(lin(0.3, 0.9, v))), mix(Math.PI - 0.12, LOW, s2(lin(0.3, 0.9, v))), lin(0.03, 0.2, v) * (1 - lin(0.86, 1, v)), mix(34, 8, lin(0.1, 0.8, v)), mix(FLAT, 1, s2(lin(0.22, 0.8, v)))) });
  return next;
} });
export function goldArc(c, x, y, r, from, to, a, w, flat = 1) {
  if (a <= 0) return;
  c.save();
  c.lineCap = 'round';
  c.globalCompositeOperation = 'screen';
  for (const [wide, alpha, colour] of [[4.4, 0.08, P.g3], [3, 0.12, P.g3], [2, 0.2, P.g2], [1, 0.95, P.g1], [0.4, 1, P.g0]]) {
    c.strokeStyle = colour;
    c.globalAlpha = a * alpha;
    c.lineWidth = w * wide;
    c.beginPath();
    c.ellipse(x, y, r, r * flat, 0, from, to);
    c.stroke();
  }
  c.restore();
}
export const ARM = { at: [...SHOULDER, 460], from: UP, to: LOW };

export const partPast = {
  dusty: { id: '9.04', draw: dusty, out: beltToArc },
  tired: (out) => ({ id: '9.05', draw: tired, out }),
  first: (out) => ({ id: '9.08', draw: firstOne, out }),
};