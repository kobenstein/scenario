// Film 87 · N2 helpers (c10: F.15-F.33) on top of lib/f87_kit.mjs (never edit the kit; these are the parts it does not have).
//   fundCoin (the gold FUND coin of seamFund, drawn alone) · dotGlobe (Norway's fund: thousands of company dots on a slowly turning sphere)
//   · derrick (an oil derrick as a lattice silhouette) · cheque (a check that gets crossed out) · budgetPie (a budget circle, a wedge fills gold)
//   · shareToken (a small share certificate with a gold seal) · coin (a small gold coin = money) · arcPt (a point on a lifted arc)
//   · stepCard (one of the three step cards: number, title, a 16:9 window, a status line; can turn into a dashed outline) · house · weekRow
import * as K from './f87_kit.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, T, caps, big, PAPER, GOLD, CYAN, LOSS, INK } = K;

// the gold FUND coin, exactly the look of seamFund (lib/f87_seams.mjs) without the ground; a = alpha, k = extra scale
export function fundCoin(ctx, t, x, y, r, a = 1) {
  if (a <= 0) return; const p = 1 + .015 * Math.sin(t * 1.9);
  ctx.save(); ctx.globalAlpha *= a;
  K.halo(ctx, x, y, r * 3.2, .5, GOLD.base, GOLD.core);
  ctx.fillStyle = K.lin(ctx, x - r, y - r, x + r, y + r, [[0, GOLD.lit], [.55, GOLD.base], [1, GOLD.deep || GOLD.base]]);
  ctx.beginPath(); ctx.arc(x, y, r * p, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = Math.max(1, 3 * r / 92); ctx.beginPath(); ctx.arc(x, y, r * p * .78, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
}

// Norway's fund as a globe of company dots: N points on a sphere (Fibonacci lattice, fixed), turning slowly. o { u (0..1: the dots spread
//   out of the centre, the coin opens into the globe), a, lit (0..1 how many glow), rot (extra turn), hi (index of the one highlighted dot) }
const GN = 1300, GPTS = []; { const ga = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < GN; i++) { const y = 1 - (i + .5) / GN * 2, r = Math.sqrt(1 - y * y); GPTS.push([Math.cos(ga * i) * r, y, Math.sin(ga * i) * r, ((i * 7919) % 997) / 997]); } }
export function dotGlobe(ctx, t, x, y, R, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1, lit = clamp(o.lit ?? 1); if (u <= 0 || a <= 0) return null;
  const rot = t * .12 + (o.rot ?? 0), tilt = .38, cr = Math.cos(rot), sr = Math.sin(rot), ct = Math.cos(tilt), st = Math.sin(tilt);
  ctx.save(); ctx.globalAlpha *= a;
  K.halo(ctx, x, y, R * 1.9, .26 * u, GOLD.base, GOLD.core);
  ctx.fillStyle = K.rad(ctx, x - R * .3, y - R * .35, R * 1.25, [[0, rgba('#2a2a5e', .55)], [1, rgba(P.night0, .75)]]); ctx.beginPath(); ctx.arc(x, y, R * expoOut(u), 0, 7); ctx.fill();
  let hiPt = null;
  for (let i = 0; i < GN; i++) {
    const [px, py, pz, rnd] = GPTS[i], x1 = px * cr + pz * sr, z1 = -px * sr + pz * cr, y2 = py * ct - z1 * st, z2 = py * st + z1 * ct;
    if (z2 < -.05) continue;
    const d = Math.hypot(x1, y2), app = span(u * 1.25, d * .9, d * .9 + .25); if (app <= 0) continue;
    const on = span(lit * 1.2, rnd, rnd + .2), sx = x + x1 * R, sy = y - y2 * R, rr = R * .011 * (.55 + .45 * z2) * (1 + .5 * on);
    ctx.fillStyle = mixHex('#4b4f8a', GOLD.lit, .25 + .75 * on * (.5 + .5 * z2)); ctx.globalAlpha = a * app * (.35 + .65 * z2);
    ctx.beginPath(); ctx.arc(sx, sy, rr, 0, 7); ctx.fill();
    if (i === o.hi) hiPt = [sx, sy, z2];
  }
  ctx.restore();
  return hiPt;
}

// an oil derrick: (x, y) = foot centre, h = height; o { a, col (rim light), glow (0..1 gold oil light at the foot), sq (0..1 collapse) }
export function derrick(ctx, t, x, y, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const sq = clamp(o.sq ?? 0), hh = h * (1 - sq), wb = h * .32 * (1 - sq * .6), wt = h * .05;
  ctx.save(); ctx.globalAlpha *= a;
  if (o.glow > 0) K.halo(ctx, x, y - h * .05, h * .7, .4 * o.glow, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x, y + 4, wb * 1.3, 12, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = o.col || mixHex('#7f93d6', GOLD.lit, .35); ctx.lineWidth = Math.max(2, h * .012); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - wb / 2, y); ctx.lineTo(x - wt / 2, y - hh); ctx.lineTo(x + wt / 2, y - hh); ctx.lineTo(x + wb / 2, y);
  const n = 7; for (let k = 0; k < n; k++) { const f0 = k / n, f1 = (k + 1) / n, w0 = lerp(wb, wt, f0) / 2, w1 = lerp(wb, wt, f1) / 2, y0 = y - hh * f0, y1 = y - hh * f1; ctx.moveTo(x - w0, y0); ctx.lineTo(x + w1, y1); ctx.moveTo(x + w0, y0); ctx.lineTo(x - w1, y1); ctx.moveTo(x - w1, y1); ctx.lineTo(x + w1, y1); }
  ctx.stroke();
  ctx.fillStyle = '#1c2556'; ctx.fillRect(x - wb * .75, y - h * .035, wb * 1.5, h * .035);                       // the platform
  ctx.fillStyle = mixHex('#26306a', GOLD.base, .25); ctx.fillRect(x - wt * 1.6, y - hh - h * .035, wt * 3.2, h * .035);   // the crown
  ctx.restore();
}

// a check (u rises in, cross 0..1 draws two ink strokes across it); (x, y) = centre
export function cheque(ctx, t, x, y, w, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const h = w * .42, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y + (1 - e) * 50); ctx.rotate(-.04 + (1 - e) * .06 + K.drift(t, .004, 3));
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 10, -h / 2 + 14, w, h, 8); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, '#eef3e6'], [.6, '#dfe8d6'], [1, '#bccab4']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 8); ctx.fill();
  const pad = w * .07, ink = PAPER.ink;
  T(ctx, 'CHECK', -w / 2 + pad, -h / 2 + w * .085, { size: w * .04, weight: 600, col: ink, spacing: .2 });
  T(ctx, 'PAY TO THE ORDER OF', -w / 2 + pad, -h / 2 + w * .17, { size: w * .026, weight: 600, col: PAPER.ink2, spacing: .14 });
  ctx.fillStyle = rgba(ink, .45); ctx.fillRect(-w / 2 + pad, -h / 2 + w * .21, w * .55, 2); ctx.fillRect(-w / 2 + pad, -h / 2 + w * .29, w * .7, 2);
  ctx.strokeStyle = rgba(ink, .55); ctx.lineWidth = 2; ctx.strokeRect(w / 2 - pad - w * .22, -h / 2 + w * .13, w * .22, w * .08); T(ctx, '$', w / 2 - pad - w * .2, -h / 2 + w * .195, { size: w * .045, serif: true, col: ink });
  ctx.fillStyle = rgba(ink, .4); ctx.fillRect(w / 2 - pad - w * .3, h / 2 - w * .07, w * .3, 2);
  const c = clamp(o.cross ?? 0);
  if (c > 0) {
    ctx.strokeStyle = rgba(ink, .9); ctx.lineWidth = w * .016; ctx.lineCap = 'round';
    const s1 = expoOut(span(c, 0, .55)), s2 = expoOut(span(c, .4, 1));
    ctx.beginPath(); ctx.moveTo(-w * .42, -h * .36); ctx.lineTo(lerp(-w * .42, w * .42, s1), lerp(-h * .36, h * .36, s1)); ctx.stroke();
    if (s2 > 0) { ctx.beginPath(); ctx.moveTo(w * .42, -h * .36); ctx.lineTo(lerp(w * .42, -w * .42, s2), lerp(-h * .36, h * .36, s2)); ctx.stroke(); }
  }
  ctx.restore();
}

// the national budget as a circle; a wedge of frac (from 12 o'clock, clockwise) fills gold by fill 0..1. o { u (ring draws), a }
export function budgetPie(ctx, t, x, y, r, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1, f = clamp(o.fill ?? 0) * (o.frac ?? .25); if (u <= 0 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba('#1b2560', .85 * u); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#9db0e8', .55); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * expoOut(u)); ctx.stroke();
  // thin spokes: the budget's other parts (no labels, no numbers)
  ctx.strokeStyle = rgba('#9db0e8', .18 * u); ctx.lineWidth = 2; for (const q of [.42, .58, .71, .86]) { const an = -Math.PI / 2 + q * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); ctx.stroke(); }
  if (f > 0) {
    K.halo(ctx, x + r * .45, y - r * .45, r * 1.1, .35 * span(f, 0, .1), GOLD.base, GOLD.core);
    ctx.fillStyle = K.lin(ctx, x, y - r, x + r, y, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

// a share: a small cream certificate with a gold border, a gold seal and SHARE; (x, y) = centre, s = width. o { a, rot, glow, label }
export function shareToken(ctx, t, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = s * .64;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? (-.04 + .03 * Math.sin(t * 1.2 + (o.seed ?? 0))));
  if (o.glow > 0) K.halo(ctx, 0, 0, s * 1.2, .5 * o.glow, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(-s / 2 + s * .04, -h / 2 + s * .06, s, h);
  ctx.fillStyle = K.lin(ctx, -s / 2, -h / 2, s / 2, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-s / 2, -h / 2, s, h);
  ctx.strokeStyle = GOLD.base; ctx.lineWidth = Math.max(1.5, s * .03); ctx.strokeRect(-s / 2 + s * .05, -h / 2 + s * .05, s * .9, h - s * .1);
  ctx.fillStyle = K.rad(ctx, s * .22, h * .05, s * .16, [[0, GOLD.lit], [1, GOLD.deep]]); ctx.beginPath(); ctx.arc(s * .24, h * .06, s * .13, 0, 7); ctx.fill();
  if (s >= 60) T(ctx, o.label ?? 'SHARE', -s * .36, h * .1, { size: s * .13, weight: 600, col: PAPER.ink, spacing: .12 });
  else { ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(-s * .36, -h * .05, s * .4, s * .05); ctx.fillRect(-s * .36, h * .12, s * .3, s * .05); }
  ctx.restore();
}
// a small gold coin (money that moves); a alpha
export function coin(ctx, x, y, r, a = 1, o = {}) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  K.halo(ctx, x, y, r * 2.6, .45, o.col || GOLD.base, GOLD.core);
  ctx.fillStyle = K.rad(ctx, x - r * .3, y - r * .3, r * 1.3, [[0, GOLD.core], [.4, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.deep, .5); ctx.lineWidth = Math.max(1, r * .1); ctx.beginPath(); ctx.arc(x, y, r * .7, 0, 7); ctx.stroke(); ctx.restore();
}
// point on a quadratic arc from p0 to p1 lifted by `lift` px (negative = upwards), u 0..1 eased by the caller
export function arcPt(p0, p1, lift, u) { const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2 + lift, v = 1 - u; return [v * v * p0[0] + 2 * v * u * mx + u * u * p1[0], v * v * p0[1] + 2 * v * u * my + u * u * p1[1]]; }
// the arc itself as a faint dotted path (where money travels), drawn up to u
export function arcPath(ctx, p0, p1, lift, u, col, a = 1) {
  if (u <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; const n = 26;
  for (let i = 0; i <= n * clamp(u); i++) { const p = arcPt(p0, p1, lift, i / n); ctx.beginPath(); ctx.arc(p[0], p[1], 2.4, 0, 7); ctx.fill(); }
  ctx.restore();
}

// one of the three step cards. (x, y) = top left, w × h. o { u (rises), num ('1'), title: [line1, line2], dash (0..1: the card empties
//   into a dashed outline = STILL MISSING), status, statusU, statusCol, glow, seed }. Returns the 16:9 window rect [x, y, w, h] (design
//   coords, without the rise offset once u = 1) in which the step's picture lives.
export function stepCard(ctx, t, x, y, w, h, o = {}) {
  const u = clamp(o.u ?? 1), ww = w - 60, win = [x + 30, y + 190, ww, ww * 9 / 16]; if (u <= 0) return win;
  const e = expoOut(u), dy = (1 - e) * 50, d = clamp(o.dash ?? 0);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5); ctx.translate(0, dy);
  if (o.glow > 0) K.halo(ctx, x + w / 2, y + h / 2, w * .8, .3 * o.glow, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba(P.night0, .5 * (1 - d)); ctx.beginPath(); ctx.roundRect(x + 10, y + 14, w, h, 14); ctx.fill();
  ctx.fillStyle = K.lin(ctx, x, y, x + w, y + h, [[0, rgba('#1f2a66', .96 * (1 - d * .85))], [1, rgba('#121a45', .96 * (1 - d * .85))]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = rgba(mixHex('#7f93d6', P.cream, d * .5), .35 + .45 * d); ctx.lineWidth = 2 + d; if (d > 0) ctx.setLineDash([14, 10]); ctx.stroke(); ctx.setLineDash([]);
  // the number disc + the title
  const nx = x + 54, ny = y + 62;
  ctx.fillStyle = mixHex('#2b3a86', GOLD.base, (o.numGold ?? 1) * (1 - d)); ctx.beginPath(); ctx.arc(nx, ny, 28, 0, 7); ctx.fill();
  if (d > 0) { ctx.strokeStyle = rgba(P.cream, .6 * d); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.stroke(); ctx.setLineDash([]); }
  T(ctx, o.num ?? '1', nx, ny + 13, { size: 38, serif: true, align: 'center', col: d > .5 ? P.cream : P.night0 });
  (o.title || []).forEach((ln, i) => T(ctx, ln, x + 100, y + 56 + i * 44, { size: 38, serif: true, col: mixHex(P.cream, INK.sub, d * .6) }));
  ctx.restore();
  if (o.status) caps(ctx, o.status, x + w / 2, y + h - 34 + dy, clamp(o.statusU ?? 0), { size: 22, align: 'center', col: o.statusCol || P.cream });
  return win;
}
// a small house of the public (x = left, y = ground), lit 0..1
export function house(ctx, x, y, w, h, lit = .8, seed = 0) {
  ctx.fillStyle = mixHex('#1a2350', '#232e66', (seed * .37) % 1); ctx.fillRect(x, y - h, w, h);
  ctx.fillStyle = '#121a44'; ctx.beginPath(); ctx.moveTo(x - 8, y - h); ctx.lineTo(x + w / 2, y - h - h * .5); ctx.lineTo(x + w + 8, y - h); ctx.closePath(); ctx.fill();
  const wx = x + w * .2, wy = y - h * .7, ws = w * .26;
  ctx.fillStyle = lit > 0 ? mixHex('#2a3570', P.halo0, lit) : '#111a40'; ctx.fillRect(wx, wy, ws, ws); if (lit > .05) K.halo(ctx, wx + ws / 2, wy + ws / 2, ws * 2, .25 * lit, P.halo0, P.core1);
  ctx.fillStyle = '#0e1536'; ctx.fillRect(x + w * .6, y - h * .55, w * .22, h * .55);
}
// a week as a row of 7 day cells with the dates (calendar of F.32); (x, y) top left; lit(i) 0..1; u appears
export function weekRow(ctx, t, x, y, cw, ch, gap, days, lit, u = 1) {
  const DOW = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  for (let i = 0; i < 7; i++) {
    const ap = span(u * 9, i, i + 3); if (ap <= 0) continue; const l = clamp(lit(i)), xx = x + i * (cw + gap);
    ctx.save(); ctx.globalAlpha *= ap;
    ctx.fillStyle = mixHex('#1a2459', '#2c3a86', l); ctx.beginPath(); ctx.roundRect(xx, y, cw, ch, 8); ctx.fill();
    ctx.fillStyle = mixHex('#2b3878', P.halo0, l * .8); ctx.fillRect(xx, y, cw, 5);
    T(ctx, DOW[i], xx + cw / 2, y + 30, { size: 15, weight: 600, align: 'center', col: INK.sub, spacing: .14 });
    T(ctx, String(days[i]), xx + cw / 2, y + ch - 18, { size: 40, serif: true, align: 'center', col: mixHex(INK.sub, P.cream, l) });
    ctx.restore();
  }
}
