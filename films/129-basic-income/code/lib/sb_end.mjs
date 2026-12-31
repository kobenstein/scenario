// S.76 to S.78: the board has turned over. On its underside are the pencil lines of this film: they become form, the form gets light, and a note with a brass pin says where to go.
import { art, form, halo, lin, mix, orb, P, rgba, sh } from '../../../../bausatz/index.mjs';
import { pinNote, placed } from './signs.mjs';
import { boardArt } from './sb_land.mjs';
import { filmed, glow, ground, inside, motes, rect, settle, track } from './sb_parts.mjs';

const BOARD = { x: 960, y: 520, w: 2240, h: 524 * 1.6 };
const benchArt = () => art('129k bench', 2600, 1500, (c) => c.drawImage(ground('k bench', 2600, 1500, [[1700, 500, 700, 1.4, 0.45]], { stops: [[0, '#1c1a40'], [0.4, '#4a3f6e'], [0.7, '#8a607c'], [0.9, '#d99a78'], [1, '#ffd9a0']], low: 0.16, seed: 1431 }), 0, 0));
/** A small picture of this film in the making: every shape as outline, as flat form, as form with light. x 0 to 1200, y 0 to 640 */
const disc = (x, y, r) => Array.from({ length: 49 }, (_, i) => [x + r * Math.cos((i / 48) * 6.2832), y + r * Math.sin((i / 48) * 6.2832)]);
const curve = (from, to, y, bow) => Array.from({ length: 41 }, (_, i) => [mix(from, to, i / 40), y - bow * Math.sin((i / 40) * Math.PI)]);
const SHAPES = [
  { pts: rect(0, 0, 1200, 640), base: '#6f74b4', light: () => [sh(860, 640, 860, 120, '#ffc78c', 0.95)] },
  { pts: disc(850, 330, 74), base: '#f4d9a0', light: () => [orb(850, 330, 90, '#fffbe6', 1)] },
  { pts: [...curve(0, 1200, 440, 60), [1200, 640], [0, 640]], base: '#4f7a80', light: () => [sh(860, 370, 860, 560, '#ffe09a', 0.85), sh(100, 660, 260, 460, '#1f3358', 0.8)] },
  { pts: [[150, 420], [150, 270], [240, 190], [330, 270], [330, 420]], base: '#8a6ba0', light: () => [sh(350, 250, 200, 300, '#ffdca8', 0.95), sh(140, 430, 220, 330, '#3a2f68', 0.8)] },
  { pts: rect(216, 326, 48, 94), base: '#4a3f78', light: () => [sh(216, 420, 270, 330, '#ffe6a0', 1)] },
  { pts: [[574, 560], [572, 486], [628, 486], [632, 560], [608, 560], [601, 506], [596, 560]], base: '#2a3170', light: () => [sh(640, 480, 590, 520, '#8fa0ea', 0.7)] },
  { pts: [[556, 498], [566, 420], [562, 366], [582, 338], [618, 338], [636, 352], [676, 312], [690, 326], [642, 390], [634, 420], [646, 498]], base: '#e0a02c', light: () => [sh(670, 320, 584, 430, '#ffe486', 0.95), sh(540, 510, 586, 440, '#96551e', 0.8)] },
  { pts: disc(600, 306, 29), base: '#8d5a45', light: () => [sh(636, 290, 592, 306, '#f0c09a', 0.9)] },
  { pts: [[570, 306], [566, 280], [588, 264], [618, 268], [628, 284], [600, 288], [588, 308], [580, 322]], base: '#1c1a3c', light: () => [sh(630, 262, 596, 290, '#6a70b0', 0.7)] },
  { pts: [[880, 90], [1130, 60], [1144, 142], [1050, 134], [1020, 156], [890, 170]], base: '#d9cdb0', light: () => [sh(1140, 50, 960, 160, '#fffdf0', 0.95)], flies: true },
];
const LINES = [[[684, 318], [780, 280], [900, 220], [960, 164]], [[1140, 110], [1168, 180], [1140, 240], [1176, 300]]];
const SCALE = 1.0;
const AT = { x: 330, y: 176 };
const NOTE = { x: 1376, y: 250, w: 620 };
const length = (pts, closed) => pts.reduce((sum, [x, y], i) => { const [a, b] = pts[(i + 1) % pts.length]; return sum + (i + 1 < pts.length || closed ? Math.hypot(a - x, b - y) : 0); }, 0);
const pencil = (c, pts, share, closed) => {
  if (share <= 0) return;
  const long = length(pts, closed);
  c.save();
  Object.assign(c, { strokeStyle: '#2f2a48', lineWidth: 5.5, lineCap: 'round', lineJoin: 'round' });
  for (const [dx, dy, a] of [[0, 0, 0.9], [2.4, 1.6, 0.35]]) { c.save(); c.globalAlpha *= a; c.translate(dx, dy); c.setLineDash([long * share, long * 2]); c.beginPath(); pts.forEach((p) => c.lineTo(...p)); if (closed) c.closePath(); c.stroke(); c.restore(); }
  c.restore();
};
/** Where the pencil is on a line */
const along = (pts, share, closed) => { const list = closed ? [...pts, pts[0]] : pts; let rest = length(pts, closed) * share; for (let i = 1; i < list.length; i++) { const [a, b] = [list[i - 1], list[i]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (rest <= l) return [mix(a[0], b[0], rest / l), mix(a[1], b[1], rest / l)]; rest -= l; } return list.at(-1); };
export const makingShot = filmed(track((s) => [
  [s.a - 0.6, 960, 520, 0.96], [s.w('films') + 0.1, 900, 500, 1.18, (u) => u], [s.w('knowledge') + 0.2, 985, 490, 1.3, (u) => u], [s.w('waitlist') + 0.1, 1080, 480, 1.04], [s.b + 0.6, 1140, 455, 1.18, (u) => u],
]), (ctx, t, s) => {
  ctx.drawImage(benchArt(), -340, -210);
  const { x, y, w, h } = BOARD;
  form(ctx, rect(x - w / 2 - 30, y - h / 2 + 44, w, h), rgba('#120e2a', 0.5));
  if (!makingShot.gone) ctx.drawImage(boardArt(true), x - w / 2, y - h / 2, w, h);
  const begin = s.a + 0.1;
  const drawn = (i) => lin(begin + 0.13 * i, begin + 0.13 * i + 0.55, t);
  const flat = (i) => settle(s.w('this are') - 0.1 + 0.075 * i, s.w('this are') + 0.2 + 0.075 * i, t);
  const share = settle(s.w('my knowledge') - 0.1, s.w('soon') + 0.15, t);
  placed(ctx, AT.x, AT.y, SCALE, -0.008, (c) => {
    const lit = (q) => inside(q, rect(-5, -5, 1212 * share, 660), (g) => SHAPES.forEach((shape, i) => piece(g, shape, i, (d) => form(d, shape.pts, shape.base, ...shape.light()))));
    const piece = (q, { flies }, i, draw) => { if (!flies) return draw(q); const free = settle(s.w('soon') - 0.2, s.w('soon') + 0.3, t); return placed(q, 6 * Math.sin(t * 2.2) * free, 9 * Math.sin(t * 1.7) * free, 1, 0.012 * Math.sin(t * 2.6) * free, draw); };
    if (flat(0) > 0) form(c, rect(12, 16, 1200, 640), rgba('#2a1438', 0.4 * flat(0)));
    SHAPES.forEach((shape, i) => { const f = flat(i); if (f > 0) piece(c, shape, i, (q) => inside(q, (g) => { const [lx, hx] = [Math.min(...shape.pts.map(([px]) => px)), Math.max(...shape.pts.map(([px]) => px))]; g.rect(lx - 2, -10, (hx - lx + 4) * f, 700); }, (g) => form(g, shape.pts, shape.base))); });
    if (share > 0) lit(c);
    SHAPES.forEach((shape, i) => { const a = 1 - 0.85 * share; if (a > 0) { c.save(); c.globalAlpha *= a; piece(c, shape, i, (q) => pencil(q, shape.pts, drawn(i), true)); c.restore(); } });
    LINES.forEach((pts, i) => pencil(c, pts, drawn(10 + i), false));
    if (share > 0 && share < 1) { c.save(); c.globalCompositeOperation = 'screen'; form(c, rect(1212 * share - 60, 0, 120, 640), rgba('#ffe6a0', 0.5)); c.restore(); }
    if (share > 0) { glow(c, 850, 330, 360, '#ffe6a8', 0.6 * share * (0.9 + 0.1 * Math.sin(t * 2))); halo(c, 240, 372, 60, P.g1, 0.6 * share); }
    // the pencil that draws them
    const now = SHAPES.findLastIndex((_, i) => drawn(i) > 0 && drawn(i) < 1);
    const leaves = settle(s.w('are made') - 0.2, s.w('are made') + 0.3, t);
    if (leaves < 1 && t > begin) { const [px, py] = now < 0 ? SHAPES.at(-1).pts[0] : along(SHAPES[now].pts, drawn(now), true); placed(c, px + 900 * leaves, py + 500 * leaves, 1, -0.86 + 0.05 * Math.sin(t * 9), (q) => pencilArt(q)); }
  });
  // the note
  const pin = s.w('waitlist') - 0.06;
  const go = lin(pin - 0.22, pin, t);
  if (go > 0 && !makingShot.note) {
    const z = mix(1.5, 1, go ** 2);
    const shake = t > pin ? 0.05 * Math.sin((t - pin) * 24) * Math.exp(-7 * (t - pin)) : 0.12 * (1 - go);
    ctx.save(); ctx.globalAlpha *= Math.min(1, go * 2); placed(ctx, NOTE.x + 160 * (1 - go), NOTE.y - 120 * (1 - go), z, shake, (c) => pinNote(c, 0, 0, NOTE.w, { t: t * 0.6 })); ctx.restore();
    const hit = t - pin; if (hit > 0) glow(ctx, NOTE.x, NOTE.y, 260, '#ffe6a0', 0.8 * Math.exp(-6 * hit));
    const said = settle(s.w('pinned') - 0.08, s.w('pinned') + 0.2, t) * (1 - settle(s.w('comment') + 0.5, s.w('comment') + 0.9, t));
    if (said > 0) halo(ctx, NOTE.x, NOTE.y - 4, 150, P.g0, 0.7 * said);
  }
  motes(ctx, t, { x: 100, y: 60, w: 1800, h: 900, count: 26, seed: 47, a: 0.55 });
}, () => [1000, 500, 1420, 0.46, '#1a1638']);
/** A pencil, its tip at 0/0, it points down */
const pencilArt = (c) => { form(c, [[0, 0], [-13, -40], [13, -40]], '#e3c594', sh(16, 0, -6, 0, '#fff0cc', 0.8)); form(c, [[0, 0], [-4, -13], [4, -13]], '#1a1428'); form(c, rect(-13, -330, 26, 292), '#2f8f96', sh(18, 0, -6, 0, '#c9fff0', 0.85), sh(-16, 0, -4, 0, '#0f3f58', 0.7)); form(c, rect(-13, -352, 26, 24), '#c9983c', sh(16, 0, -8, 0, '#fff0b0', 0.9)); form(c, (q) => q.roundRect(-13, -384, 26, 34, 8), '#d98a94'); };
export const boardBox = makingShot.on(rect(BOARD.x - BOARD.w / 2, BOARD.y - BOARD.h / 2, BOARD.w, BOARD.h));
export const noteBox = makingShot.on(rect(NOTE.x - NOTE.w / 2, NOTE.y - 0.115 * NOTE.w, NOTE.w, 0.7 * NOTE.w));
/** The note stays in the picture while everything round it moves on. to = where it hangs in the next one */
export const noteOnItsWay = (to) => (ctx, u, share, t, s) => {
  const [a, b] = [noteBox(t, s), to()];
  const [w0, w1] = [a[1][0] - a[0][0], b[1][0] - b[0][0]];
  const w = mix(w0, w1, share);
  pinNote(ctx, mix((a[0][0] + a[1][0]) / 2, (b[0][0] + b[1][0]) / 2, share), mix(a[0][1] + 0.115 * w0, b[0][1] + 0.115 * w1, share), w, { t: t * 0.6 });
};
