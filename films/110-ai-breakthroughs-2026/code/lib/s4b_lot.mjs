// Row 4.31: the parking lot of the first minutes once more. This time somebody else walks across NORMAL with the phone at the ear, and in the middle of the happy shadow a small piece is missing.
import {
  circlePts, form, limb, lin, mix, osc, q4, s2, sh, trace, W, H,
} from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import { closer } from './hook_parts.mjs';
import { crowns, joy, letterO, lot, walker } from './parking.mjs';
import { PUSH } from './s4b_body.mjs';
import { hair, sheet, spreading, swelling, through, way } from './s4b_parts.mjs';
import { ovalPts, scan, spotAt, spotPts } from './scan.mjs';

const when = (s) => {
  const w = (phrase) => s.T.G(phrase, 0, s.r('4.31') - 0.05);
  return { a: s.r('4.31'), called: w('called'), good: w('the good news'), e: s.r('4.32') };
};
/** without = a letter that is still on its way */
const FALL = [1000, 130];
/** We float down towards the word, [scale, x, y] as in translate(x, y), scale. It starts when the O has landed and rests before the bar of the L gets up */
export function lotCamera(t, s) {
  const m = when(s);
  const k = 1 + 0.1 * lin(m.a + 1.1, m.e - 0.35, t);
  return [k, FALL[0] * (1 - k), FALL[1] * (1 - k)];
}
export function lotScene(ctx, t, s, options) {
  const [k, x, y] = lotCamera(t, s);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  lotFlat(ctx, t, s, options);
  ctx.restore();
}

// ── the shadow: one hand holds the phone to the ear, the other flies up. Where the pancreas lies a piece of the shape of the spot is missing ──
const FELL = [0.3, -0.954]; // where the shadows on the lot fall to
const HOLE = (() => { const [cx, cy] = spotAt(0, 0, 1000); return spotPts(0, 0, 1000, 1, 96).map(([x, y]) => [(x - cx) / 13, (y - cy) / 13]); })();
const clockwise = (points) => (points.reduce((sum, [x, y], i) => { const [a, b] = points[(i + 1) % points.length]; return sum + x * b - a * y; }, 0) < 0 ? points.toReversed() : points);
/** foot = [x, y] where the person stands, long = height of the shadow in px. arms, hop, crouch, kick come from joy(). line 0..1 = the fine line round the missing piece */
function caller(ctx, foot, long, { arms, hop, crouch, kick, line, t }) {
  const k = long / 1000;
  const low = 105 * crouch;
  const put = ([x, y]) => {
    const up = -y + 210 * hop;
    return [foot[0] + (x * 0.94 * -FELL[1] + up * FELL[0]) * k, foot[1] + (x * 0.94 * FELL[0] * 0.35 + up * FELL[1]) * k];
  };
  const tuck = Math.min(1, hop * 1.3);
  const parts = [
    circlePts(8 * kick, -908 + low, 80, 30),
    [[-46, -850], [-66, -806], [-122, -768], [-110, -610], [-158, -395], [158, -395], [110, -610], [122, -768], [66, -806], [46, -850]].map(([x, y]) => [x + 14 * kick * tuck * (y / -800), y + low]),
  ];
  for (const side of [-1, 1]) {
    const flies = tuck * (0.55 + 0.45 * side * kick);
    const heel = [side * mix(64, 190, flies), mix(0, -150, flies)];
    const knee = [side * (mix(56, 128, flies) + 70 * crouch), mix(-215, -262, flies) + low * 0.55];
    parts.push(limb([[side * 52, -440 + low], knee, heel], [54, 40, 27], 18), limb([[heel[0] - side * 4, heel[1] - 12], [heel[0] + side * 46, heel[1] - 8]], [25, 19], 8));
  }
  const wave = arms * osc(t, 26, 1, 2.6);
  const free = [mix(138, 236, arms) + wave, mix(-440, -1146, arms) + low];
  parts.push(limb([[96, -762 + low], [mix(150, 206, arms), mix(-600, -912, arms) + low], free], [44, 34, 28], 18), circlePts(...free, 38, 16));
  const shake = 6 * osc(t, 1, 2, 3);
  const palm = [-158 + 8 * kick, -872 + low + shake];
  parts.push(limb([[-96, -762 + low], [-300, -668 + low + shake], palm], [44, 36, 27], 18), circlePts(...palm, 36, 16));
  parts.push([[-128, -986], [-94, -978], [-112, -846], [-150, -852]].map(([x, y]) => [x + 8 * kick, y + low + shake])); // the phone, a slit of light between it and the ear
  const hole = HOLE.map(([x, y]) => put([6 + x * 64, -590 + low + y * 64]));
  ctx.save();
  ctx.beginPath();
  ctx.rect(-200, -200, W + 400, H + 400);
  trace(ctx, hole);
  ctx.clip('evenodd');
  ctx.fillStyle = 'rgba(24,16,60,0.8)';
  ctx.beginPath();
  for (const points of parts) trace(ctx, clockwise(points.map(put)));
  ctx.fill();
  ctx.restore();
  form(ctx, hole, 'rgba(255,205,160,0.3)');
  hair(ctx, hole, line, { wide: 4.5, glow: 1 });
}
function lotFlat(ctx, t, s, { without = '' } = {}) {
  const m = when(s);
  const at = [846 + 104 * (t - m.a), 668];
  lot(ctx, without);
  caller(ctx, [at[0] + 2, at[1] - 4], 540, { ...joy(t, [[m.called, 0.4], m.good - 0.06, m.good + 0.64], { high: 1.05 }), line: s2(lin(m.good - 0.1, m.good + 0.55, t)), t });
  walker(ctx, ...at, 84, { look: WHO.otherPatient.look, t, calling: s2(lin(m.a - 0.2, m.a + 0.5, t)) });
  ctx.drawImage(crowns(), -80, -80, W + 160, H + 160);
}

// ── 4.30 ⇒ 4.31: the oval comes down from the sky, lies flat, and is the O of the word. The asphalt spreads out from under it ──
const COUNT = 96;
export const ovalToO = way(0, 1.25, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const near = closer(PUSH(t, s));
  const go = q4(lin(0.02, 0.86, u));
  const oval = spreading(ovalPts(near.x, near.y, 238 * near.s), 0, COUNT);
  const goal = spreading(letterO(COUNT), 0, COUNT);
  const now = oval.map((p, i) => [mix(p[0], goal[i][0], go), mix(p[1], goal[i][1], go) - 90 * Math.sin(Math.PI * go)]);
  const wide = s2(lin(0.16, 0.8, u));
  before(ctx);
  if (wide > 0) through(ctx, swelling(now, wide), sheet(3, (c) => lotScene(c, t, next, { without: 'O' })));
  // the shadow of the thing that comes down
  const high = Math.sin(Math.PI * go);
  if (wide > 0) form(ctx, now.map(([x, y]) => [x + 70 * high, y - 46 * high]), 'rgba(28,20,68,0.35)');
  const xs = now.map(([x]) => x);
  const ys = now.map(([, y]) => y);
  const [cx, cy, w] = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, Math.max(...xs) - Math.min(...xs)];
  const hole = letterO(COUNT, true);
  const [hx, hy] = [0, 1].map((k) => hole.reduce((sum, p) => sum + p[k], 0) / COUNT);
  const open = s2(lin(0.42, 0.88, u));
  ctx.save();
  ctx.beginPath();
  trace(ctx, now);
  if (open > 0) trace(ctx, hole.map(([x, y]) => [cx + (x - hx) * open, cy + (y - hy) * open]));
  ctx.clip('evenodd');
  ctx.fillStyle = '#fdeedb';
  ctx.fillRect(0, 0, W, H);
  sh(0, 480, 0, 900, '#c9a4b4', 0.5 * go)(ctx);
  ctx.globalAlpha *= 1 - s2(lin(0.12, 0.55, u));
  scan(ctx, cx, cy, w * 1.02, { lit: 1 });
  ctx.restore();
  const land = s2(lin(0.86, 1, u));
  if (land > 0) {
    ctx.save();
    ctx.globalAlpha *= land;
    ctx.drawImage(sheet(3, after), 0, 0);
    ctx.restore();
  }
  return null;
});
