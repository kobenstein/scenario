// S.53 to S.59: the bathroom of the first morning once more, now with the sun in it, the three notes on the mirror, and the one that sails away.
import { art, circlePts, clamp, form, halo, limb, LOOK, mix, mixHex, s2, scaled } from '../../../../bausatz/index.mjs';
import { cake, tap } from './hook_parts.mjs';
import { blot, cloud, faded, frameOf, hills, holed, kneeOf, lay, lineOf, motes, scenery, smooth, step, TAU } from './g_kit.mjs';
import { body, fade, mirror, note, you } from './signs.mjs';

export const GLASS = { x: 1130, y: 382, h: 640 }; // the mirror where it hung in the first minute
export const PINNED = [['hand', 1452, 116, 0.07], ['chest', 1500, 330, -0.05], ['suitcase', 1456, 540, 0.05]]; // its three notes: middle of the upper edge, how crooked
export const SHEET = 186; // width of a note
const PANE = { x: 60, y: 60, w: 300, h: 560 };

/** The drawing of the suitcase on the stairs on a sheet 100 units wide, up 0..1 = it has climbed a step */
function climbing(c, up) {
  c.save();
  c.translate(0, 51);
  c.scale(0.86, 0.86);
  const lines = [[[-46, 46], [-20, 46], [-20, 26], [8, 26], [8, 6], [36, 6], [36, -14], [47, -14]]];
  const [mx, my, rot] = [mix(-12, 16, up), mix(-6, -26, up) - 9 * Math.sin(Math.PI * up), mix(-0.62, -0.05, up)];
  const at = (x, y) => [mx + x * Math.cos(rot) - y * Math.sin(rot), my + x * Math.sin(rot) + y * Math.cos(rot)];
  lines.push([[-14, -23], [-14, 23]].map(([x, y]) => at(x, y)), [[14, -23], [14, 23]].map(([x, y]) => at(x, y)), [[32, -10], [43, -10], [43, 10], [32, 10]].map(([x, y]) => at(x, y)));
  const case_ = [[-32, -17], [-26, -23], [26, -23], [32, -17], [32, 17], [26, 23], [-26, 23], [-32, 17], [-32, -17]].map(([x, y]) => at(x, y));
  for (const line of [...lines, case_]) lineOf(c, line, [[4, up > 0.02 ? mixHex('#3b2f55', '#a8640f', step(up)) : '#3b2f55']]);
  c.restore();
}
/** Note i on the wall or in the air. strong 0..1 = its drawing stands out, up = the drawn suitcase climbs */
export function sheetAt(ctx, i, x, y, w, { t, rot = PINNED[i][3], flutter = 0.3, curl = 0.25, strong = 0, up = 0, turn = 0, tape = true, lit = 1 } = {}) {
  const [kind] = PINNED[i];
  if (strong > 0) halo(ctx, x, y + w * 0.5, w * 1.3, '#fff0c0', 0.75 * strong, { grain: 0.35 });
  note(ctx, x, y, w, kind, { t, rot, flutter, curl, turn, tape, lit, ink: i === 2 ? 0 : 1 });
  if (i === 2 && Math.cos(turn * 1.3) > 0) scaled(ctx, x, y, w / 100, (c) => { c.scale(Math.cos(turn * 1.3), 1); climbing(c, up); }, rot);
}
/** You in the glass, from the front. tall 0..1 = upright, sleeve 0..1 = you push up the sleeve, origin = middle of the glass */
function reflection(c, t, w, h, { tall, sleeve, sun }) {
  const still = (name, draw) => art(`bath ${name}`, w + 60, h + 60, (q) => { q.translate(w / 2 + 30, h / 2 + 30); draw(q); }, 1.7); // painted once, sharp enough for the closest framing
  c.drawImage(still('glass', (q) => {
    q.fillStyle = '#e8a48c';
    q.fillRect(-w, -h, 2 * w, 2 * h);
    fade(w * 0.6, -h * 0.5, -w * 0.1, h * 0.1, '#fff3c8', 0.95)(q);
    fade(-w * 0.6, h * 0.5, 0, 0, '#8a64b0', 0.7)(q);
  }), -w / 2 - 30, -h / 2 - 30, w + 60, h + 60);
  halo(c, w * 0.1, -h * 0.16, h * 0.62, '#fff6d8', 0.35 + 0.65 * sun, { grain: 0.3 });
  const size = h * 1.36;
  const [x, y] = [0, h * 1.0 + size * 0.03 * (1 - tall)];
  const lifted = Math.sin(Math.PI * clamp(sleeve));
  const bare = s2(lin01(sleeve, 0.2, 0.85));
  const wrists = [-1, 1].map((side) => [mix(30, 150, lifted), side * mix(126, 104, lifted), mix(456, 590, lifted)]);
  you(c, x, y, size, { t, yaw: 0, age: 60, stoop: mix(0.42, 0, tall), nod: mix(-0.35, 0.14, tall), arms: { r: ['down', wrists[0], s2(clamp(sleeve * 3))], l: ['down', wrists[1], s2(clamp(sleeve * 3))] }, l: 0.5, r: 1, top: 0.7, shade: 0.55 });
  if (bare <= 0) return;
  // the bare forearms under the pushed up sleeves
  const k = size / 1000;
  const flat = ([f, s, u]) => [x + s * k, y - (u - 0.13 * f) * k];
  for (const [i, side] of [-1, 1].entries()) {
    const [a, b] = [flat(wrists[i]), flat(kneeOf([0, side * 98, 768], wrists[i], 166, 150, [-0.7, side, -0.5]))];
    const end = [mix(a[0], b[0], 0.74 * bare), mix(a[1], b[1], 0.74 * bare)];
    const arm = smooth(limb([a, end], [35 * k, 45 * k], 12));
    body(c, arm, LOOK.yellow.skin[0], fade(a[0] + 40 * k, a[1], a[0] - 10 * k, end[1], LOOK.yellow.skin[1], 0.8), fade(a[0] - 40 * k, end[1], a[0], a[1], LOOK.yellow.skin[2], 0.5));
    body(c, (q) => q.roundRect(end[0] - 53 * k, end[1] - 16 * k, 106 * k, 35 * k, 16 * k), LOOK.yellow.coat[0], fade(end[0], end[1] - 18 * k, end[0], end[1] + 12 * k, LOOK.yellow.coat[1], 0.8));
  }
}
const lin01 = (x, a, b) => clamp((x - a) / (b - a));

/** The outline of the mirror with its frame in the picture, 160 points from the top */
export const mirrorRim = (x = GLASS.x, y = GLASS.y, h = GLASS.h) => Array.from({ length: 160 }, (_, i) => { const a = -Math.PI / 2 + (i / 160) * TAU; return [x + h * (0.375 + 0.0925) * Math.cos(a), y + h * (0.5 + 0.0925) * Math.sin(a)]; });
/**
 * The bathroom in the first sun. sun 0..1 = how far it is up, strong = [0..1 for every note], step_ 0..1 = the drawn suitcase climbs, gone = 0 the third note hangs, > 0 it has left the wall,
 * tall 0..1 = you in the glass stand upright, sleeve 0..1 = pushed up, flood 0..1 = the glass throws its light into the room, bare = without the notes
 */
export function bathroom(ctx, t, { sun, strong, climb, gone, tall, sleeve, flood = 0, bare = false }) {
  const { x, y, h } = GLASS;
  ctx.save();
  ctx.beginPath();
  ctx.rect(PANE.x, PANE.y, PANE.w, PANE.h);
  ctx.clip();
  scenery(ctx, 'bath sky', (c) => { lay(c, 250, 470, 430, [[0, '#5a5ab0'], [0.35, '#b78ac0'], [0.62, '#f7ab88'], [0.85, '#ffdc92'], [1, '#fffbe0']], { base: 0.18, seed: 261 }); });
  form(ctx, circlePts(250, mix(620, 420, sun), 62, 70), '#fff6cc', fade(250, mix(690, 490, sun), 250, mix(560, 360, sun), '#ffcf6a', 0.7));
  cloud(ctx, 150 + 3 * (t % 60), 230, 220, { base: '#eab4c0', seed: 2 });
  scenery(ctx, 'bath hills', (c) => hills(c, [[540, 560, 590, '#8a78b8', '#ffd8a0'], [600, 610, 620, '#5f7a9c', '#ffe0a0']], [250, 420]));
  ctx.restore();
  scenery(ctx, 'bath wall', (c) => {
    holed(c, [PANE], (q) => {
      lay(q, x - 120, y - 40, 1060, [[0, '#3a3488'], [0.32, '#7a5cac'], [0.6, '#cf8c9c'], [0.84, '#ffc890'], [1, '#ffe8b4']], { base: 0.1, seed: 262 });
      for (let px = -92; px < 2060; px += 104) lineOf(q, [[px, -140], [px, 1210]], [[5, '#5a4494', 0.35], [2, '#ffe4c0', 0.4]]);
      for (let py = -110; py < 1210; py += 104) lineOf(q, [[-140, py], [2060, py]], [[5, '#5a4494', 0.35], [2, '#ffe4c0', 0.4]]);
      for (let i = 0; i < 26; i++) { const [px, py] = [-92 + ((i * 7) % 20) * 104, -110 + ((i * 5) % 9) * 104]; form(q, [[px + 5, py + 5], [px + 99, py + 5], [px + 99, py + 99], [px + 5, py + 99]], null, fade(px, py, px + 80, py + 80, i % 3 ? '#fff0cc' : '#4a3a90', 0.3)); }
    });
    frameOf(c, PANE, { wood: '#7a5a9c', lit: '#ffe2b0', across: [], down: [0.36], sill: 34 });
  }, [1130, 380, 1000, 0.36, 0.78]);
  faded(ctx, 0.5 * sun, (c) => form(c, [[360, 150], [360, 600], [1960, 1010], [1960, 380]], null, fade(400, 380, 1700, 700, '#ffe6a4', 0.8, 1.4)));
  if (flood > 0) { // the light of the glass runs out into the room
    halo(ctx, x, y, 1100, '#fff0b8', 0.42 * flood, { grain: 0.35 });
    const beams = art('bath beams', 2000, 1300, (c) => { // painted once, they turn a little
      c.translate(1000, 700);
      for (let i = 0; i < 9; i++) { const a = -2.9 + i * 0.36; const [p, q] = [a - 0.055, a + 0.055]; form(c, [[300 * Math.cos(p), 390 * Math.sin(p)], [300 * Math.cos(q), 390 * Math.sin(q)], [1500 * Math.cos(q), 1500 * Math.sin(q)], [1500 * Math.cos(p), 1500 * Math.sin(p)]], null, fade(280 * Math.cos(a), 360 * Math.sin(a), 1000 * Math.cos(a), 1000 * Math.sin(a), '#fff6cc', 0.9, 1.3)); }
    });
    faded(ctx, 0.5 * flood, (c) => { c.save(); c.translate(x, y); c.rotate(0.03 * Math.sin(t * 0.7)); c.drawImage(beams, -1000, -700); c.restore(); });
  }
  mirror(ctx, x, y, h, { t, glow: 0.35 + 0.65 * sun, shine: 0, inside: (c, w, high) => {
    reflection(c, t, w, high, { tall, sleeve, sun });
    c.globalCompositeOperation = 'screen';
    c.globalAlpha *= 0.3;
    c.drawImage(art('bath shine', w, high, (q) => { // the two streaks of mirror(), painted once
      q.translate(w / 2, high / 2);
      q.scale(high / 840, high / 840);
      form(q, [[-330, -180], [-120, -430], [10, -430], [-330, 10]], null, fade(-300, -300, 60, 60, '#fff3c8', 0.6));
      form(q, [[-330, 60], [60, -430], [90, -430], [-330, 100]], null, fade(-300, -300, 60, 60, '#fff3c8', 0.5));
    }), -w / 2, -high / 2, w, high);
  } });
  if (!bare) PINNED.forEach(([, px, py], i) => { if (i < 2 || gone <= 0) sheetAt(ctx, i, px, py, SHEET, { t: t + i, strong: strong[i], up: i === 2 ? climb : 0, flutter: 0.2 + 0.2 * strong[i] }); });
  // washstand with tap and the cake that is left over
  scenery(ctx, 'bath stand', (c) => {
    form(c, [[-140, 806], [2060, 806], [2060, 884], [-140, 884]], '#d9929a', fade(1000, 806, 900, 884, '#fff0cc', 0.9), fade(2060, 840, 1500, 840, '#6a4f9c', 0.6));
    form(c, [[-140, 884], [2060, 884], [2060, 1210], [-140, 1210]], '#5a4494', fade(960, 884, 960, 1120, '#d9929a', 0.6));
    lineOf(c, [[-140, 886], [2060, 886]], [[13, '#ffe4b4', 0.95]]);
    form(c, (q) => q.ellipse(x, 846, 300, 24, 0, 0, TAU), '#6a4f9c', fade(x, 872, x, 826, '#ffd8a8', 0.8));
  }, [1130, 840, 1100, 0.1, 0.55]);
  tap(ctx, x, 832, 0.8, 1);
  cake(ctx, 1660, 850, 216, { t, six: 0, zero: 0, light: 0.9 });
  motes(ctx, t, { x: 400, y: 120, w: 1300, h: 700 }, 34, '#fff6d8', 1.1);
}
/** You before the mirror, from behind, at the left edge. sleeve as above */
export function atMirror(ctx, t, { tall, sleeve }) {
  blot(ctx, 500, 1100, 500, 80, '#2a2068', 0.5);
  you(ctx, 478, 1640, 1500, { t, yaw: 1.84, age: 60, stoop: mix(0.36, 0.06, tall), nod: mix(0.05, 0.25, tall), look: 0.04, arms: { l: 'down', r: 'down' }, raise: sleeve, l: 1, r: 0.9, top: 0.6, shade: 0.7 });
}
/** The third note on its way past us: u 0..1 */
export function sailing(ctx, t, u) {
  const [, px, py, rot] = PINNED[2];
  const e = u * u * (1.6 - 0.6 * u);
  const w = SHEET * Math.exp(2.15 * e);
  const x = mix(px, 260, e) + 90 * Math.sin(u * 6.5) * u;
  const y = mix(py, 1190, u ** 2.3) - 150 * Math.sin(Math.PI * Math.min(1, u * 1.15));
  sheetAt(ctx, 2, x, y, w, { t, rot: rot + 1.0 * u - 0.55 * Math.sin(u * 7), flutter: 0.9, curl: 1.5, up: 1, turn: 0.55 * Math.sin(u * 8), tape: false });
}
