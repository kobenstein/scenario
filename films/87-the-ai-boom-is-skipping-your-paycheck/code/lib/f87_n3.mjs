// Film 87 · N3 helpers (c11) on top of lib/f87_kit.mjs and lib/f87_b3.mjs (never edit the kit; these are the parts it does not have).
//   shareToken (a gold share: a coin with one slice cut out) · qCard (the question card of the catch, G.02-G.06) · billChip (a tiny power
//   bill, rose amount) · seatRow (board seats around a table) · checkBox (the empty decision box) · plank (the floor under the lower arm)
//   · VEND (the END view: the K lying on the plain, small, on the left, right half free)
import * as K from './f87_kit.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, T, caps, PAPER, GOLD, BLUE, LOSS, INK } = K;

// a share: a gold coin with one slice standing out (o.a, o.glow 0..1, o.rot); (x, y) centre, r radius
export function shareToken(ctx, t, x, y, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || r <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  K.halo(ctx, x, y, r * (3 + 1.5 * (o.glow ?? 0)), .35 + .45 * (o.glow ?? 0), GOLD.base, GOLD.core);
  ctx.translate(x, y); ctx.rotate(o.rot ?? (.25 + .08 * Math.sin(t * .9 + (o.seed ?? 0))));
  ctx.fillStyle = K.lin(ctx, -r, -r, r, r, [[0, GOLD.lit], [.55, GOLD.base], [1, GOLD.deep]]);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, .1, Math.PI * 2 - .75); ctx.closePath(); ctx.fill();
  // the slice, pulled a little out
  const sl = r * .16; ctx.fillStyle = K.lin(ctx, 0, -r, r, 0, [[0, GOLD.core], [1, GOLD.lit]]);
  ctx.beginPath(); ctx.moveTo(sl * Math.cos(-.32), sl * Math.sin(-.32)); ctx.arc(sl * Math.cos(-.32), sl * Math.sin(-.32), r, -.75 + .04, .1 - .04); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = Math.max(1, r * .07); ctx.beginPath(); ctx.arc(0, 0, r * .72, .2, Math.PI * 2 - .85); ctx.stroke();
  ctx.restore();
}

// the question card: cream card, ink band with a small head, the question in caps; (x, y) centre; u rises; o.a fades; o.num
export function qCard(ctx, t, x, y, w, h, text, u, o = {}) {
  if (u <= 0 || (o.a ?? 1) <= 0) return [x - w / 2, y - h / 2, w, h];
  const e = expoOut(clamp(u));
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y + (1 - e) * 36); ctx.rotate(K.drift(t, .003, o.seed ?? 3) + (1 - e) * .05);
  if (o.glow > 0) K.halo(ctx, 0, 0, w * .6, .3 * o.glow, P.halo0, P.core1);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 10, -h / 2 + 14, w, h, 10); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [.6, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.fill();
  ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, 92, h, [10, 0, 0, 10]); ctx.fill();
  T(ctx, '?', -w / 2 + 46, h * .2, { size: h * .62, col: GOLD.base, align: 'center', serif: true, weight: 400 });
  if (o.head) T(ctx, o.head, -w / 2 + 120, -h / 2 + 32, { size: 16, weight: 600, col: PAPER.ink2, spacing: .18 });
  T(ctx, text, -w / 2 + 120, o.head ? h * .26 : 11, { size: o.size ?? 30, weight: 600, col: PAPER.ink, spacing: .1 });
  ctx.restore(); return [x - w / 2, y - h / 2, w, h];
}

// a tiny power bill (cream, rose amount bar) centred at (x, y), width w
export function billChip(ctx, t, x, y, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * 1.25;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? -.05);
  if (o.glow > 0) K.halo(ctx, 0, 0, w * 1.3, .35 * o.glow, LOSS.body, P.core1);
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(-w / 2 + 6, -h / 2 + 8, w, h);
  ctx.fillStyle = PAPER.body; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = PAPER.ink; ctx.fillRect(-w / 2, -h / 2, w, h * .14);
  ctx.fillStyle = rgba(PAPER.ink, .4); for (let i = 0; i < 3; i++) ctx.fillRect(-w * .38, -h * .2 + i * h * .14, w * (i === 1 ? .5 : .7), h * .045);
  ctx.fillStyle = LOSS.body; ctx.fillRect(-w * .38, h * .26, w * .76, h * .1);
  ctx.restore();
}

// board seats around a table seen from above: n seats on an ellipse (cx, cy, rx, ry); filled(i) → 0..1 (indigo member) ; returns seat points
export function seatRow(ctx, t, cx, cy, rx, ry, n, u, o = {}) {
  const pts = []; if (u <= 0) return pts;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  ctx.fillStyle = K.lin(ctx, cx - rx, cy - ry, cx + rx, cy + ry, [[0, '#2a356f'], [1, '#18214f']]);
  ctx.beginPath(); ctx.ellipse(cx, cy, rx * .78, ry * .62, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = rgba('#7f93d6', .35); ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI / 2 + (i + .5) / n * Math.PI * 2, x = cx + Math.cos(ang) * rx, y = cy + Math.sin(ang) * ry, k = span(u * (n + 4), i, i + 4);
    pts.push([x, y]); if (k <= 0) continue;
    ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = '#2b3a86'; ctx.beginPath(); ctx.roundRect(x - 17, y - 17, 34, 34, 9); ctx.fill();
    ctx.fillStyle = mixHex('#5d6fb8', '#a9b8ec', .3); ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fill(); ctx.restore();
  }
  ctx.restore(); return pts;
}

// the empty decision box: a dashed square (x, y centre, s size); u draws it; o.check 0..1 (never used in this film: the decision is missing)
export function checkBox(ctx, t, x, y, s, u, o = {}) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1);
  if (o.glow > 0) K.halo(ctx, x, y, s * 1.4, .28 * o.glow, P.halo0, P.core1);
  ctx.strokeStyle = o.col || PAPER.ink; ctx.lineWidth = s * .045; ctx.setLineDash([s * .09, s * .07]); ctx.lineDashOffset = -t * s * .06;
  ctx.beginPath(); ctx.roundRect(x - s / 2, y - s / 2, s, s, s * .08); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
}

// the floor: a gold plank (x0..x1 at y, thickness h); u slides it in from the left
export function plank(ctx, t, x0, x1, y, h, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), xe = lerp(x0, x1, e);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1);
  K.halo(ctx, (x0 + xe) / 2, y, (xe - x0) * .55, .18 + .25 * (o.glow ?? 0), GOLD.base, GOLD.core);
  ctx.fillStyle = K.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, GOLD.lit], [.5, GOLD.base], [1, GOLD.deep]]);
  ctx.beginPath(); ctx.roundRect(x0, y - h / 2, xe - x0, h, h / 2); ctx.fill();
  ctx.fillStyle = rgba(GOLD.core, .7); ctx.fillRect(x0 + h, y - h / 2 + 2, Math.max(0, xe - x0 - 2 * h), 2);
  ctx.restore();
}

// END view: the K lies on the plain, smaller and on the LEFT (right half free for the end cards); the horizon a little lower
export const VEND = { ...K.KV.ground, f: 330, cx: 380, hy: 470, x: .02, h: .34 };
