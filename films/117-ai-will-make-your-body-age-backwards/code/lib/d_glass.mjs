// Station D, 4.29 to 4.32: you in front of the first grey of the morning, what burns in your chest, and the same view through the mirror from its other side.
import { art, canvas, clamp, form, H, halo, LOOK, memo, mix, P, s2, lin, trace, W } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { chandelier, chandelierPlaces } from './chandelier.mjs';
import { body, fade, mirror, note, rim, you } from './signs.mjs';
import { box, chance, faded, laySky, lineOf, sky, smooth, TAU } from './d_kit.mjs';

/** Where you stand, h = height. Everything is in px of the page of 4.31; the pictures before it are closer */
export const FIGURE = { x: 1010, y: 1700, h: 1560 };
export const CHEST = [1010, 640];
/** The oval that the picture closes to; the lake of 5.01 lies on exactly the same place */
export const OVAL = { x: 960, y: 450, rx: 280, ry: 360 };

const PANE = [420, 40, 620, 860];
const wall = () => art('d dawn wall', W + 240, H + 340, (c) => {
  c.translate(120, 120);
  body(c, box(-120, -120, W + 240, H + 340), '#2b2560', fade(300, 200, 1700, 900, '#5a4488', 0.8), fade(1900, 1200, 900, 300, '#151442', 0.9));
  for (let i = 0; i < 34; i++) form(c, box(-120 + i * 66, -120, 30, H + 340), 'rgba(120,96,170,.10)');
  // the window: sky, roofs, bars
  const [x, y, w, h] = PANE;
  form(c, box(x - 40, y - 40, w + 80, h + 80), '#1c1a4e');
  body(c, box(x, y, w, h), '#7a5c9c', fade(x, y - 40, x, y + h * 0.6, '#3a3580', 0.95), fade(x + w * 0.4, y + h + 60, x + w * 0.5, y + h * 0.3, '#ffc79a', 0.95), fade(x + w * 0.4, y + h + 40, x + w * 0.4, y + h * 0.62, '#fff0c8', 0.8));
  form(c, [[x, y + h], [x, 742], [500, 742], [500, 700], [560, 664], [620, 700], [620, 760], [700, 760], [700, 690], [730, 690], [730, 650], [752, 650], [752, 690], [820, 690], [820, 730], [900, 730], [900, 700], [960, 670], [1040, 704], [1040, y + h]], '#3b2f6e', fade(700, 640, 700, 900, '#7a4f86', 0.7));
  for (const [px, py] of [[590, 724], [784, 722], [980, 740], [664, 800]]) form(c, box(px, py, 14, 18), '#ffd98a');
  for (const bar of [box(x + w / 2 - 11, y, 22, h), box(x, y + h * 0.36, w, 18), box(x - 14, y - 14, w + 28, 16), box(x - 14, y, 16, h), box(x + w - 2, y, 16, h), box(x - 46, y + h, w + 92, 34)]) body(c, bar, '#2a2258', fade(x + w / 2, y + h, x + w / 2, y + h * 0.2, '#c88a8e', 0.7));
  // the curtain on the right
  for (let i = 0; i < 9; i++) body(c, smooth([[1090 + i * 62, -120, 1], [1152 + i * 62, -120, 1], [1160 + i * 62 + 12 * Math.sin(i), 500], [1150 + i * 62, 1240, 1], [1086 + i * 62, 1240, 1], [1096 + i * 62, 480]]), '#3a2f74', fade(1086 + i * 62, 600, 1130 + i * 62, 640, '#a0709a', 0.65 - i * 0.05), fade(1160 + i * 62, 500, 1120 + i * 62, 500, '#17143f', 0.7));
});
/** The room behind the glass and you in it, a dark figure in front of the window. warm 0..1 = what burns in your chest lights your coat from inside */
export function dawnRoom(ctx, t, { warm = 0, up = 0 } = {}) {
  ctx.drawImage(wall(), -120, -120);
  halo(ctx, 700, 760, 760, '#ffb48a', 0.45 + 0.25 * up, { grain: 0.4 });
  const seeds = chance(203, 120);
  you(ctx, FIGURE.x, FIGURE.y, FIGURE.h, { t, age: 60, yaw: 0, dark: 0.2, l: 1, r: 0.35, top: 0.8, shade: 0.7, arms: 'down' });
  if (warm > 0) halo(ctx, ...CHEST, 330, '#ffb040', 0.8 * warm, { grain: 0.4 });
  for (let i = 0; i < 24; i++) { // dust in the light of the window
    const [x, y] = [260 + seeds[i * 5] * 900 + 26 * Math.sin(t * 0.5 + i), 80 + ((seeds[i * 5 + 1] * 900 + t * (8 + 14 * seeds[i * 5 + 2])) % 900)];
    faded(ctx, 0.35 + 0.35 * Math.sin(t * 1.2 + i * 2), (c) => form(c, (q) => q.arc(x, y, 1.6 + 2.6 * seeds[i * 5 + 3], 0, 7), '#ffe2b4'));
  }
}
/** The lying eight as points round (x, y), the crossing in the middle, starts where the pencil line of 4.27 starts. open 0..1 → it untwists into an upright oval */
export const loopAt = (x, y, half, open = 0) => Array.from({ length: 181 }, (_, i) => {
  const a = -0.5 + (i / 180) * TAU;
  return [x - half * Math.sin(a), y + half * mix(0.477 * Math.sin(2 * a), -1.16 * Math.cos(a), open)];
});
/** A golden line of light through points, drawn 0..1, k = its scale. A brighter light runs along it at run 0..1 */
export function goldenLoop(ctx, points, k, { drawn = 1, run = null, amount = 1 } = {}) {
  const line = points.slice(0, Math.max(2, Math.round(drawn * (points.length - 1)) + 1));
  faded(ctx, amount, (c) => {
    lineOf(c, line, [[40 * k, '#ff9a2e', 0.16], [22 * k, '#ffb040', 0.35], [9 * k, P.g2, 1], [4 * k, '#fffbe0', 1]]);
    if (run === null) return;
    const count = points.length - 1;
    for (let i = 0; i < 26; i++) {
      const [x, y] = points[Math.floor((((run - i * 0.006) % 1) + 1) * count) % count];
      form(c, (q) => q.arc(x, y, (11 - i * 0.36) * k, 0, 7), `rgba(255,246,206,${0.9 - i * 0.033})`);
    }
    const [x, y] = points[Math.floor((((run % 1) + 1) % 1) * count) % count];
    halo(c, x, y, 90 * k, '#ffd98a', 0.9, { grain: 0.2 });
  });
}
const HOLLOW = [150, 174]; // the oval in which it hangs
/** The dark hollow in your chest with the small chandelier. there 0..1, grown(i) 0..1 = the i-th new candle, all others are stubs */
export function smallChandelier(ctx, t, { there, grown }) {
  if (there <= 0) return;
  const [x, y] = CHEST;
  const mean = [0, 1, 2].reduce((sum, i) => sum + grown(i), 0) / 3;
  const hole = (c) => c.ellipse(x, y, HOLLOW[0] * there, HOLLOW[1] * there, 0, 0, 7);
  body(ctx, hole, '#141040', fade(x, y + 190, x, y - 30, '#3a2468', 0.8), rim(hole, '#8a4a2a', 26, 0.8));
  ctx.save();
  ctx.beginPath();
  hole(ctx);
  ctx.clip();
  halo(ctx, x, y - 10, 230, '#ff9a34', 0.25 + 0.65 * mean, { grain: 0.35 });
  chandelier(ctx, x, y + 58, 122, { t, hang: 1.2, view: -0.14, turn: TURN + 0.04 * Math.sin(t * 0.8), ages: (i) => mix(84, 12, NEW.includes(i) ? s2(grown(NEW.indexOf(i))) : 0), lit: (i) => (NEW.includes(i) ? s2(lin(0.35, 0.9, grown(NEW.indexOf(i)))) : 0), built: s2(lin(0.3, 1, there)), blood: 0.6, glow: 1 });
  ctx.restore();
}
const TURN = 0.35;
/** Three arms next to each other at the front, from left to right */
const NEW = Array.from({ length: 11 }, (_, i) => ({ i, at: chandelierPlaces(0, 0, 100, i, { view: -0.14, turn: TURN }) })).filter(({ at }) => at.front).toSorted((a, b) => a.at.seat[0] - b.at.seat[0]).filter((_, k, all) => [0, Math.floor(all.length / 2), all.length - 1].includes(k)).map(({ i }) => i);

// ── from the other side of the mirror ──
const oval = (x, y, rx, ry) => (c) => c.ellipse(x, y, rx, ry, 0, 0, 7);
const behindGlass = () => sky('behind the mirror', 960, 450, 900, [[0, '#0e1140'], [0.4, '#221f63'], [0.75, '#4a3580'], [1, '#8a5c94']], { flat: 0.85, base: 0.2 });
/** Everything around the glass and the frame itself. size 1 = the oval, the frame grows with it. view = [x, y] of its middle */
export function frameFromBehind(ctx, [x, y], size, { shine = 0 } = {}) {
  const [rx, ry] = [OVAL.rx * size, OVAL.ry * size];
  ctx.save();
  ctx.beginPath();
  trace(ctx, box(-200, -200, W + 400, H + 400));
  oval(x, y, rx + 4, ry + 4)(ctx);
  ctx.clip('evenodd');
  laySky(ctx, behindGlass());
  halo(ctx, x, y, ry * 2.1, '#ff9a4a', 0.35 + 0.4 * shine, { grain: 0.4 });
  ctx.restore();
  ctx.save();
  ctx.translate(x, y);
  ctx.scale((OVAL.rx / OVAL.ry) / 0.75, 1);
  mirror(ctx, 0, 0, ry * 2, { only: true, glow: 0 });
  ctx.restore();
  if (shine > 0) body(ctx, (c) => { oval(x, y, rx + 6, ry + 6)(c); }, null, rim(oval(x, y, rx + 6, ry + 6), '#fff4c8', 26 * size, 0.9 * shine));
}
/** The three notes on the glass from behind. glow(i) 0..1 */
export function notesFromBehind(ctx, t, [x, y], size, glow) {
  [['hand', -196, -286, 0.1], ['chest', 172, -262, -0.08], ['suitcase', 196, 92, 0.05]].forEach(([kind, dx, dy, rot], i) => {
    const on = glow(i);
    const [nx, ny, w] = [x + dx * size, y + dy * size, 150 * size];
    if (on > 0) halo(ctx, nx, ny + w * 0.5, w * 1.5, '#ffb84a', 0.75 * on, { grain: 0.35 });
    faded(ctx, mix(0.5, 1, on), (c) => note(c, nx, ny, w, kind, { t, behind: true, glow: on, rot, flutter: 0.05 + 0.1 * on, curl: 0.4 }));
  });
}
/** Your palm against the glass. come 0..1 */
export function palmOnGlass(ctx, t, come) {
  if (come <= 0) return;
  const size = 560 * mix(0.62, 1, come);
  const [x, y] = [mix(1090, 985, come), mix(1240, 590, come)];
  const options = { pose: POSE.spread, look: LOOK.yellow, yaw: 0, roll: 6, l: 0.9, r: 0.35, top: 0.5, shade: 0.8, side: 'left' };
  hand(ctx, x, y, size, options);
  if (come >= 1) for (const name of ['thumb', 'index', 'middle', 'ring', 'little']) { // the skin lies flat and pale where it touches
    const [tx, ty, , r] = handAt(x, y, size, options)[name];
    form(ctx, (c) => c.ellipse(tx, ty, r * 0.62, r * 0.7, 0, 0, 7), 'rgba(255,224,190,.35)');
  }
}
/** Rings that run out of the middle over glass and frame. Each since = seconds since it left · the page itself bends in them */
export function waves(ctx, [x, y], ages) {
  if (!ages.some((age) => age > 0 && age <= 2.6)) return;
  const page = memo('d page behind the rings', () => ({ pair: canvas() })).pair; // one copy for all rings, copying is what costs time
  page[1].drawImage(ctx.canvas, 0, 0);
  for (const age of ages) {
    if (age <= 0 || age > 2.6) continue;
    const far = 60 + 620 * age - 60 * age * age;
    const strength = clamp(age * 5) * clamp((2.6 - age) / 1.1);
    const wide = 46 + 26 * age;
    const flat = OVAL.rx / OVAL.ry;
    ctx.save();
    ctx.beginPath();
    oval(x, y, (far + wide) * flat, far + wide)(ctx);
    ctx.moveTo(x + far * flat, y);
    oval(x, y, far * flat, far)(ctx);
    ctx.clip('evenodd');
    const m = ctx.getTransform();
    const [cx, cy, k] = [m.a * x + m.e, m.d * y + m.f, 1 + 0.045 * strength];
    ctx.setTransform(k, 0, 0, k, cx * (1 - k), cy * (1 - k));
    ctx.drawImage(page[0], 0, 0);
    ctx.restore();
    const crest = (d) => oval(x, y, (far + d) * flat, far + d);
    for (const [d, colour, alpha, width] of [[wide, '#fff2cc', 0.85, 7], [wide * 0.55, '#ffcf8a', 0.4, 16], [0, '#1b1650', 0.45, 12]]) {
      ctx.save();
      ctx.globalAlpha *= alpha * strength;
      ctx.strokeStyle = colour;
      ctx.lineWidth = width;
      ctx.beginPath();
      crest(d)(ctx);
      ctx.stroke();
      ctx.restore();
    }
  }
}
