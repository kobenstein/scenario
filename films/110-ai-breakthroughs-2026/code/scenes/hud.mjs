// Film 110 · the persistent layer over all shots: the STAR CHART top right (the bar that counts along, REGELN 13.12). Each place lights its
// star on its title row (xx.01) and pulses for 4 s; the lines grow from the older star to the new one. The current place number sits left
// of the chart. Hidden over the hook, the channel call + stopover (A, Z: the big sky is on screen there), the close, the end card, and while
// an interview clip owns the frame. Builders never draw it themselves.
import { P, rgba, mixHex, span, clamp, T, constellation, litAt, sineIO } from '../lib/f110_kit.mjs';
import { clipCover } from './clips110.mjs';
const HUD = { x: 1752, y: 132, s: .27 };
export function hudAlpha(t, R) {
  const r = (id) => R[id]; const win = (a, b) => (r(a) == null || r(b) == null ? 0 : span(t, r(a) - .2, r(a) + .5) * (1 - span(t, r(b) - .6, r(b) - .05)));
  return Math.max(win('30.01', 'A.01'), win('10.01', 'S.01'));
}
// the number sits on whatever the shot shows there: on a light page (the open book of place 10) cream would vanish, so it turns ink.
// Reads the frame under the number (device pixels, through the current transform); smooth, so a transition sweeping over it never flickers.
function numInk(ctx) {
  try { const m = ctx.getTransform(), x0 = HUD.x - 175, y0 = HUD.y - 22, px = Math.round(m.a * x0 + m.c * y0 + m.e), py = Math.round(m.b * x0 + m.d * y0 + m.f), w = Math.max(4, Math.round(70 * m.a)), h = Math.max(4, Math.round(56 * m.d));
    const d = ctx.getImageData(Math.max(0, px), Math.max(0, py), w, h).data; let sum = 0, n = 0; for (let i = 0; i < d.length; i += 12) { sum += .2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]; n++; }
    const u = clamp((sum / Math.max(1, n) / 255 - .42) / .25); return u * u * (3 - 2 * u); } catch (e) { return 0; }
}
export function drawHud(ctx, t, T0, R) {
  const a = hudAlpha(t, R) * (1 - clipCover(t, T0)); if (a <= .01) return;
  const L = litAt(t, R); let cur = null, curT = -1, nxtT = Infinity;
  for (let p = 30; p >= 1; p--) { const rt = R[String(p).padStart(2, '0') + '.01']; if (rt == null) continue; if (rt <= t && rt > curT) { cur = p; curT = rt; } if (rt > t && rt < nxtT) nxtT = rt; }
  ctx.save(); ctx.globalAlpha *= a * .92;
  constellation(ctx, t, { x: HUD.x, y: HUD.y, s: HUD.s, lit: L, ghost: .45, cur: t - curT < 4 ? cur : null, line: 1 });
  // the number: fades in over .8 s on its title row and out in the .3 s before the next one (text never crossfades); after the stopover
  // the HUD comes back on 10.01 (mid-roll 4 cut): it must not show place 11 while it fades in
  const back10 = R['10.01'] != null && t >= R['10.01'] - .7 && cur > 10;
  if (cur != null && !back10) { const k = sineIO(clamp((t - curT) / .8)) * (1 - sineIO(span(t, nxtT - .32, nxtT - .02))); T(ctx, String(cur), HUD.x - 112, HUD.y + 22, { size: 46, serif: true, col: rgba(mixHex(P.cream, '#1c2150', numInk(ctx)), .9), align: 'right', a: k }); }
  ctx.restore();
}
