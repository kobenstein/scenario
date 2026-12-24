// Film 110 · the persistent layer over all shots: the STAR CHART top right (the bar that counts along, REGELN 13.12). Each place lights its
// star on its title row (xx.01) and pulses for 4 s; the lines grow from the older star to the new one. The current place number sits left
// of the chart. Hidden over the hook, the channel call + stopover (A, Z: the big sky is on screen there), the close, the end card, and while
// an interview clip owns the frame. Builders never draw it themselves.
import { P, rgba, span, clamp, T, constellation, litAt, sineIO } from '../lib/f110_kit.mjs';
import { clipCover } from './clips110.mjs';
const HUD = { x: 1752, y: 132, s: .27 };
export function hudAlpha(t, R) {
  const r = (id) => R[id]; const win = (a, b) => (r(a) == null || r(b) == null ? 0 : span(t, r(a) - .2, r(a) + .5) * (1 - span(t, r(b) - .6, r(b) - .05)));
  return Math.max(win('30.01', 'A.01'), win('10.01', 'S.01'));
}
export function drawHud(ctx, t, T0, R) {
  const a = hudAlpha(t, R) * (1 - clipCover(t, T0)); if (a <= .01) return;
  const L = litAt(t, R); let cur = null, curT = -1;
  for (let p = 30; p >= 1; p--) { const rt = R[String(p).padStart(2, '0') + '.01']; if (rt != null && rt <= t && rt > curT) { cur = p; curT = rt; } }
  ctx.save(); ctx.globalAlpha *= a * .92;
  constellation(ctx, t, { x: HUD.x, y: HUD.y, s: HUD.s, lit: L, ghost: .45, cur: t - curT < 4 ? cur : null, line: 1 });
  if (cur != null) { const k = sineIO(clamp((t - curT) / .8)); T(ctx, String(cur), HUD.x - 112, HUD.y + 22, { size: 46, serif: true, col: rgba(P.cream, .9), align: 'right', a: k }); }
  ctx.restore();
}
