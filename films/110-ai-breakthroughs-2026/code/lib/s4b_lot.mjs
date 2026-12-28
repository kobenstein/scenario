// Row 4.31: the parking lot of the first minutes once more. This time somebody else walks across NORMAL with the phone at the ear, and in the middle of the happy shadow a small piece is missing.
import {
  form, lin, mix, q4, s2, sh, trace, W, H,
} from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import { closer } from './hook_parts.mjs';
import { cheer, crowns, joy, letterO, lot, walker } from './parking.mjs';
import { PUSH } from './s4b_body.mjs';
import { sheet, spreading, swelling, through, way } from './s4b_parts.mjs';
import { ovalPts, scan } from './scan.mjs';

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
function lotFlat(ctx, t, s, { without = '' } = {}) {
  const m = when(s);
  const at = [846 + 104 * (t - m.a), 668];
  lot(ctx, without);
  cheer(ctx, [at[0] + 2, at[1] - 4], 520, { ...joy(t, [[m.called, 0.4], m.good - 0.06, m.good + 0.64], { high: 1.05 }), gap: 1.25, t });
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
