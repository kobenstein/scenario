// Film 90 · B2 helpers for c05–c07 (rows 3.01–4.34), built ON the kit (lib/f90_kit.mjs, never edited). Same rules as the kit: pure functions
// of t, seeded randomness only, never setTransform, subtitle band (y > 860) free, colour code of MOTION §4 (no red, no party colours).
//   say()          a serif line whose words rise on their spoken words (c01's sayLine)
//   gnd()          the night ground of B2's explainers (one pool of light, optional chapter tint)
//   chapter bar    setR(R) once per chunk · bar(ctx, t) draws the counting bar of 4.06–4.21 (§13.12) · barFn(kind, …) a carrier that draws
//                  the bar ONCE on top (the two shots of a carrier skip theirs), so the bar never scales or doubles in a transition
//   glassRoom()    the sealed practice environment (glass panes in a steel frame, a floor slab)
//   netField()     the real internet: seeded nodes + links, revealed outward from an entry point
//   computer()     one real computer (a small monitor tile), lit / infected / showing a date
//   noteSheet()    the model's own notes (cream sheet, ink lines that write on)
//   fence()        the lab fence (steel posts with a cyan glow behind)
//   chip()         one chip of a data center in section
//   logAxis()      a vertical log axis of training operations (10^21 … 10^27)
//   pow10()        "10^25" with a real superscript
//   cyanHand()     the company's hand (cyan sleeve) holding a pen
import * as K from './f90_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, capsW, measure, T, GOLD, STEEL, CYAN, NIGHT, INK, PAPER, AMBER, halo, prng, drift, rad, lin, rise } = K;

// ---------------------------------------------------------------- type
export function say(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u, o.col ? { col: o.col } : {}); xx += ws[i]; });
  return tot;
}
export const centerX = (s, size) => W / 2 - measure(s, size, true) / 2;
// 10^25 with a superscript; returns width. o { col, a, align }
export function pow10(ctx, e, x, y, size, o = {}) {
  const base = '10', w0 = measure(base, size, true), w1 = measure(String(e), size * .55, true), tot = w0 + w1 + size * .04;
  const x0 = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x;
  T(ctx, base, x0, y, { size, serif: true, col: o.col || P.cream, a: o.a ?? 1 });
  T(ctx, String(e), x0 + w0 + size * .04, y - size * .42, { size: size * .55, serif: true, col: o.col || P.cream, a: o.a ?? 1 });
  return tot;
}

// ---------------------------------------------------------------- ground
export function gnd(ctx, t, o = {}) { K.ground(ctx, t, { glow: o.glow || [960, 450, 1050, .45], col: o.col, stars: o.stars ?? 60, seed: o.seed || 9 }); }

// ---------------------------------------------------------------- the counting bar of Act 3a (4.06 → 4.21)
let R0 = null, NOBAR = false;
export const setR = (R) => { R0 = R; };
export function barState(t) {
  const R = R0; let cur = -1;
  if (t >= R['4.07'] - .25) cur = 0; if (t >= R['4.12'] - .25) cur = 1; if (t >= R['4.15'] - .25) cur = 2; if (t >= R['4.20'] - .1) cur = 3;
  const u = span(t, R['4.06'] - .1, R['4.06'] + .45) * (1 - span(t, R['4.22'] - .1, R['4.22'] + .5));
  return { cur, u };
}
export function bar(ctx, t, force = false) { if (NOBAR && !force) return; const { cur, u } = barState(t); if (u > 0) K.chapterBar(ctx, t, cur, u); }
// barFn(kind, arg, o): a carrier for shot.out { k: 'fn', fn: barFn(…) }. kind 'portal' | 'pull' (arg: rect or (t) => rect) | 'iris' (arg [x,y,r])
// | 'fn' (arg (ctx, u, dA, dB, t) → draws the transition). The two shots skip their bar; the bar is drawn once, unscaled, on top.
export function barFn(kind, arg, o = {}) {
  return (ctx, u, dA, dB, t) => {
    NOBAR = true;
    try {
      const v = typeof arg === 'function' && kind !== 'fn' ? arg(t) : arg;
      if (kind === 'portal') K.portal(ctx, u, v, dA, dB, o); else if (kind === 'pull') K.pull(ctx, u, v, dA, dB, o);
      else if (kind === 'iris') K.iris(ctx, u, v, dA, dB, o); else arg(ctx, u, dA, dB, t);
    } finally { NOBAR = false; }
    bar(ctx, t);
  };
}

// ---------------------------------------------------------------- the lab
// glassRoom(ctx, x, y, w, h, t, u, o): (x, y) = bottom centre. u 0..1 the panes rise. o { a, gap 0..1 (a gap opens in the right wall),
// tint (CYAN | STEEL), label }
export function glassRoom(ctx, x, y, w, h, t, u = 1, o = {}) {
  if (u <= 0 || (o.a ?? 1) <= 0) return; const e = expoOut(clamp(u)), hh = h * e, L = x - w / 2, Rr = x + w / 2, top = y - hh, gap = clamp(o.gap ?? 0);
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 3);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x, y + 8, w * .62, 18, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y - 8, 0, y + 18, [[0, mixHex(STEEL.shade, NIGHT.d, .4)], [1, NIGHT.a]]); ctx.fillRect(L - 20, y - 6, w + 40, 22);   // floor slab
  ctx.fillStyle = lin(ctx, L, top, Rr, y, [[0, rgba(CYAN.body, .10)], [.5, rgba(CYAN.deep, .14)], [1, rgba(CYAN.body, .06)]]); ctx.fillRect(L, top, w, hh);   // the glass
  ctx.save(); ctx.beginPath(); ctx.rect(L, top, w, hh); ctx.clip(); ctx.fillStyle = rgba(P.cream, .05);   // two soft reflections
  for (const k of [.18, .62]) { ctx.beginPath(); ctx.moveTo(L + w * k, top); ctx.lineTo(L + w * (k + .12), top); ctx.lineTo(L + w * (k - .1), y); ctx.lineTo(L + w * (k - .22), y); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = rgba(STEEL.lit, .75); ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(L, top); ctx.lineTo(Rr, top); ctx.lineTo(Rr, top + hh * (.5 - .5 * gap)); ctx.moveTo(Rr, top + hh * (.5 + .5 * gap)); ctx.lineTo(Rr, y); ctx.stroke();
  ctx.strokeStyle = rgba(STEEL.base, .35); ctx.lineWidth = 2; for (const k of [1 / 3, 2 / 3]) { ctx.beginPath(); ctx.moveTo(L + w * k, top); ctx.lineTo(L + w * k, y); ctx.stroke(); }
  if (o.label) caps(ctx, o.label, x, y + 52, span(u, .5, 1) * (o.labelU ?? 1), { size: 20, align: 'center', col: o.labelCol || STEEL.lit });
  ctx.restore();
  return { top, L, R: Rr };
}
// netField(ctx, t, rect, u, o): seeded nodes + links in rect [x, y, w, h], revealed outward from o.from [x, y]. Returns the node list.
const NETS = new Map();
function netOf(seed, rect, n) {
  const key = seed + ':' + rect.join(',') + ':' + n; if (NETS.has(key)) return NETS.get(key);
  const r = prng(seed), nodes = []; let guard = 0;
  while (nodes.length < n && guard++ < 4000) { const p = [rect[0] + r() * rect[2], rect[1] + r() * rect[3]]; if (nodes.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > 46)) nodes.push(p); }
  const links = []; nodes.forEach((p, i) => { const d = nodes.map((q, j) => [Math.hypot(q[0] - p[0], q[1] - p[1]), j]).filter(([, j]) => j !== i).sort((a, b) => a[0] - b[0]); for (const [, j] of d.slice(0, 2)) if (j > i) links.push([i, j]); });
  const v = { nodes, links }; NETS.set(key, v); return v;
}
export function netField(ctx, t, rect, u, o = {}) {
  const { nodes, links } = netOf(o.seed ?? 21, rect, o.n ?? 34); if (u <= 0) return nodes;
  const f = o.from || [rect[0], rect[1] + rect[3] / 2], far = Math.hypot(rect[2], rect[3]);
  const k = (p) => span(u * 1.25, Math.hypot(p[0] - f[0], p[1] - f[1]) / far, Math.hypot(p[0] - f[0], p[1] - f[1]) / far + .25);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.lineWidth = 1.6;
  for (const [i, j] of links) { const a = Math.min(k(nodes[i]), k(nodes[j])); if (a <= 0) continue; ctx.strokeStyle = rgba(STEEL.base, .28 * a); ctx.beginPath(); ctx.moveTo(...nodes[i]); ctx.lineTo(...K.lerpPt(nodes[i], nodes[j], a)); ctx.stroke(); }
  nodes.forEach((p, i) => { const a = k(p); if (a <= 0) return; const br = .7 + .3 * Math.sin(t * 1.3 + i * 1.7);
    halo(ctx, p[0], p[1], 22, .18 * a, P.halo0, P.cream); ctx.fillStyle = rgba(mixHex(STEEL.lit, P.cream, .5), .85 * a * br); ctx.beginPath(); ctx.arc(p[0], p[1], 4.5 + 1.5 * a, 0, 7); ctx.fill(); });
  ctx.restore();
  return nodes;
}
// computer(): a small monitor tile centred at (x, y), width w. o { a, lit 0..1 (screen on), hit 0..1 (the rigged package arrived: cyan), date (text on screen), dateU }
export function computer(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * .66, lit = clamp(o.lit ?? 1), hit = clamp(o.hit ?? 0);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = STEEL.shade; ctx.fillRect(x - w * .06, y + h / 2, w * .12, h * .2); ctx.fillRect(x - w * .22, y + h * .68, w * .44, h * .06);
  ctx.fillStyle = mixHex(STEEL.deep, STEEL.shade, .5); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, w * .06); ctx.fill();
  const scr = mixHex(mixHex(NIGHT.a, P.cream, .35 * lit), CYAN.body, .55 * hit);
  ctx.fillStyle = lin(ctx, x - w / 2, y - h / 2, x + w / 2, y + h / 2, [[0, scr], [1, mixHex(scr, NIGHT.a, .45)]]); ctx.beginPath(); ctx.roundRect(x - w * .42, y - h * .38, w * .84, h * .7, w * .03); ctx.fill();
  if (hit > 0) halo(ctx, x, y, w * .9, .16 * hit, CYAN.body, CYAN.core);
  if (o.date && (o.dateU ?? 1) > 0) { ctx.save(); ctx.globalAlpha *= rise(o.dateU ?? 1); T(ctx, o.date, x, y + w * .1, { size: w * .3, weight: 600, col: GOLD.core, align: 'center', spacing: .04 }); ctx.restore(); }
  ctx.restore();
}
// noteSheet(ctx, t, x, y, w, h, lines, o): a cream sheet; lines = [{ text, u, col, size, serif }] (u 0..1 writes the line on, left to right)
export function noteSheet(ctx, t, x, y, w, h, lines, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 50); ctx.rotate((o.rot ?? -.03) + drift(t, .004, 4)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(10, 14, w, h, 5); ctx.fill();
  K.paper(ctx, 0, 0, w, h, 1);
  ctx.strokeStyle = rgba(PAPER.ink2, .22); ctx.lineWidth = 1.2; for (let yy = 96; yy < h - 20; yy += 54) { ctx.beginPath(); ctx.moveTo(28, yy + 12); ctx.lineTo(w - 28, yy + 12); ctx.stroke(); }
  if (o.head) T(ctx, o.head, 30, 42, { size: 16, weight: 600, col: PAPER.ink2, spacing: .16 });
  lines.forEach((L, i) => { const k = clamp(L.u ?? 1); if (k <= 0) return; const size = L.size ?? 40, yy = (L.y ?? 96 + i * 54) + 2;
    ctx.save(); ctx.beginPath(); ctx.rect(24, yy - size, (w - 30) * sineIO(k) + 6, size * 1.4); ctx.clip();
    T(ctx, L.text, 30, yy, { size, serif: L.serif ?? true, weight: L.weight, col: L.col || PAPER.ink, spacing: L.spacing }); ctx.restore(); });
  ctx.restore();
}
// fence(ctx, x0, x1, y, h, t, u, o): steel posts + two wires; u 0..1 the posts rise left → right
export function fence(ctx, x0, x1, y, h, t, u = 1, o = {}) {
  if (u <= 0) return; const n = Math.max(3, Math.round((x1 - x0) / 70));
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i <= n; i++) { const k = span(u, i / n * .6, i / n * .6 + .4); if (k <= 0) continue; const x = lerp(x0, x1, i / n), hh = h * expoOut(k);
    ctx.fillStyle = lin(ctx, x, 0, x + 8, 0, [[0, STEEL.shade], [1, STEEL.base]]); ctx.fillRect(x - 4, y - hh, 8, hh); }
  const k = span(u, .4, 1); if (k > 0) { ctx.strokeStyle = rgba(STEEL.base, .55); ctx.lineWidth = 2; for (const f of [.3, .7]) { ctx.beginPath(); ctx.moveTo(x0, y - h * f); ctx.lineTo(lerp(x0, x1, sineIO(k)), y - h * f); ctx.stroke(); } }
  ctx.restore();
}
// chip(): one chip in a data center section (a square with pins); lit 0..1 cyan
export function chip(ctx, x, y, s, lit, t) {
  ctx.fillStyle = mixHex(NIGHT.d, CYAN.deep, .3 + .4 * lit); ctx.fillRect(x - s / 2, y - s / 2, s, s);
  ctx.fillStyle = rgba(mixHex(CYAN.body, CYAN.core, .3), .25 + .7 * lit * (.85 + .15 * Math.sin(t * 2 + x * .05))); ctx.fillRect(x - s * .28, y - s * .28, s * .56, s * .56);
  ctx.fillStyle = rgba(STEEL.base, .5); for (let i = 0; i < 3; i++) { const d = (i - 1) * s * .26; ctx.fillRect(x + d - 1.5, y - s / 2 - 5, 3, 5); ctx.fillRect(x + d - 1.5, y + s / 2, 3, 5); }
}
// logAxis(ctx, x, y0, y1, e0, e1, u, o): vertical log axis (exponent e0 at y0 bottom, e1 at y1 top); returns yOf(e)
export function logAxis(ctx, x, y0, y1, e0, e1, u = 1, o = {}) {
  const yOf = (e) => lerp(y0, y1, (e - e0) / (e1 - e0)); if (u <= 0) return yOf;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.strokeStyle = rgba(STEEL.base, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, lerp(y0, y1, sineIO(u))); ctx.stroke();
  for (let e = e0; e <= e1; e++) { const k = span(u, (e - e0) / (e1 - e0) * .7, (e - e0) / (e1 - e0) * .7 + .3); if (k <= 0) continue; const y = yOf(e);
    ctx.fillStyle = rgba(STEEL.base, .7 * k); ctx.fillRect(x - 10, y - 1, 20, 2);
    pow10(ctx, e, x - 22, y + 9, 26, { col: INK.sub, a: k, align: 'right' }); }
  if (o.label) caps(ctx, o.label, x, y0 + 46, u, { size: 16, align: 'center', col: INK.sub });
  ctx.restore();
  return yOf;
}
// cyanHand(ctx, from, grip, a): the company's hand: a cyan sleeve to a dark fist holding a pen (its tip = grip + pen direction)
export function cyanHand(ctx, from, tip, t, a = 1) {
  if (a <= 0) return; const ang = Math.atan2(tip[1] - from[1], tip[0] - from[0]);
  ctx.save(); ctx.globalAlpha *= clamp(a * 2);
  K.pen(ctx, tip[0], tip[1], ang + Math.PI, 130);
  const g = [tip[0] - Math.cos(ang) * 60, tip[1] - Math.sin(ang) * 60];
  ctx.translate(from[0], from[1]); ctx.rotate(Math.atan2(g[1] - from[1], g[0] - from[0])); const L = Math.hypot(g[0] - from[0], g[1] - from[1]);
  ctx.fillStyle = lin(ctx, 0, -30, 0, 30, [[0, mixHex(CYAN.body, CYAN.core, .3)], [.5, CYAN.body], [1, CYAN.deep]]); ctx.beginPath(); ctx.moveTo(-600, -36); ctx.lineTo(L - 40, -24); ctx.quadraticCurveTo(L - 30, 0, L - 40, 24); ctx.lineTo(-600, 40); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -18, 0, 18, [[0, mixHex(NIGHT.edge, CYAN.deep, .3)], [1, NIGHT.c]]); ctx.beginPath(); ctx.ellipse(L - 14, 0, 30, 20, 0, 0, 7); ctx.fill();
  ctx.restore();
}
// tickBox(): a small check box (steel) ticked by u
export function tickBox(ctx, x, y, s, u, col = STEEL) {
  ctx.strokeStyle = rgba(col.base, .9); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(x - s / 2, y - s / 2, s, s, 4); ctx.stroke();
  if (u > 0) K.uiCheck(ctx, x + s * .05, y + s * .02, s * .75, col.core, u);
}
// the gold bar (3.15 → 3.20) and the line it becomes: seam c05 S6 → c06 S7 (both draw goldBar at SEAM_LINE at the boundary)
export const SEAM_LINE = [700, 506, 520, 12];
export function goldBar(ctx, x, y, w, h) { ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, GOLD.lit], [.5, GOLD.base], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill(); }
// handGrip(ctx, x, y, s, u, t): your hand (yellow sleeve) closing round a horizontal bar at (x, y): it rises from below (u 0..1 arrives,
// the fingers close over the bar in the last third). Upright, no detail beyond a mitten-like fist.
export function handGrip(ctx, x, y, s, u, t) {
  if (u <= 0) return; const e = expoOut(clamp(u / .7)), close = sineIO(span(u, .55, 1)), dy = (1 - e) * 420;
  const skin = mixHex(P.shade0, P.night1, .35), lit = mixHex(P.shade0, P.halo0, .3);
  ctx.save(); ctx.translate(x, y + dy + drift(t, 1.5, 3)); ctx.scale(s, s);
  // sleeve from below
  ctx.fillStyle = lin(ctx, -60, 0, 60, 0, [[0, mixHex(P.coat, P.night1, .45)], [.45, P.coat], [1, mixHex(P.coat, GOLD.core, .35)]]);
  ctx.beginPath(); ctx.moveTo(-56, 600); ctx.lineTo(-48, 96); ctx.quadraticCurveTo(0, 82, 50, 96); ctx.lineTo(62, 600); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(mixHex(P.coat, P.night1, .5), .6); ctx.fillRect(-48, 96, 98, 10);
  // palm under the bar
  ctx.fillStyle = lin(ctx, 0, 10, 0, 100, [[0, lit], [1, skin]]); ctx.beginPath(); ctx.roundRect(-44, 14, 90, 86, 26); ctx.fill();
  // thumb along the front
  ctx.fillStyle = lit; ctx.beginPath(); ctx.ellipse(-30, 18, 13, 26, -.5, 0, 7); ctx.fill();
  // fingers: open (up) → closed over the bar
  for (let i = 0; i < 4; i++) { const fx = -24 + i * 22, top = lerp(-58, -22, close);
    ctx.fillStyle = i % 2 ? skin : mixHex(skin, lit, .4); ctx.beginPath(); ctx.roundRect(fx - 10, top, 20, 46 - (top + 22) * .2 + 10, 10); ctx.fill(); }
  ctx.restore();
}
