// Film 90 · B1 helpers (c02–c04) on top of lib/f90_kit.mjs. Owned by builder B1; nobody else edits.
// sayLine (words rise on their spoken word) · labDiscs (the hook's three lab discs, movable; identical to c01 at the default position) ·
// carriers carry() (an element of A travels and becomes a form of B; A and B hand over around it) and tilt() (the camera tilts up / down
// to the next place) · small graphic parts: scaffold, stair + court, columns, two-part bar, price line, arrow, plain sign plate.
import * as K from './f90_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, back, big, caps, measure, GOLD, STEEL, CYAN, NIGHT, INK, PAPER } = K;

// ---------------------------------------------------------------- type
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u, o.col ? { col: o.col } : {}); xx += ws[i]; });
}
export const bigC = (ctx, segs, x, y, size, u, o = {}) => { if (u <= 0) return; const s = typeof segs === 'string' ? [[segs, o.warm ?? 0]] : segs; const w = s.reduce((a, [tx]) => a + measure(tx, size, true), 0); big(ctx, s, x - w / 2, y, size, u, o); };

// ---------------------------------------------------------------- the hook's lab discs (c01 S7 / hookEnd), movable
export const HOOK_END = { y: 430, r: 84, xs: [560, 960, 1360], plateY: 250, names: ['ANTHROPIC', 'OPENAI', 'MICROSOFT AI'] };
export function clampOn(ctx, x, y, r, u, a = 1) {
  if (u <= 0 || a <= 0) return; const e = back(clamp(u)), d = lerp(r * 1.9, r * 1.08, e);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * a; ctx.lineCap = 'round';
  ctx.strokeStyle = rgba(STEEL.base, .75); ctx.lineWidth = 5 * r / 84; ctx.beginPath(); ctx.moveTo(x - d, y - r * .55); ctx.quadraticCurveTo(x, y - r * 1.75, x + d, y - r * .55); ctx.stroke();
  for (const s of [-1, 1]) { ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 14 * r / 84; ctx.beginPath(); ctx.arc(x + s * (d - r * 1.08), y, r * 1.08 + 4 * r / 84, s > 0 ? -.55 : Math.PI - .55, s > 0 ? .55 : Math.PI + .55); ctx.stroke(); }
  if (u > .9) K.halo(ctx, x, y - r, r * 1.2, .25 * K.bump(u, .95, .6), P.halo0, STEEL.core);
  ctx.restore();
}
// labDiscs(ctx, t, o): o.pos(i) → [x, y, r] (default the hook's row), o.plate(i) → [x, y, u], o.clamp(i) 0..1, o.a(i)
export function labDiscs(ctx, t, o = {}) {
  const E = HOOK_END;
  E.xs.forEach((x0, i) => {
    const [x, y, r] = o.pos ? o.pos(i) : [x0, E.y, E.r], a = o.a ? o.a(i) : 1; if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    const yy = y + K.drift(t, 3, i * 3);
    K.machine(ctx, x, yy, r, t, { think: .25 });
    const [px, py, pu] = o.plate ? o.plate(i) : [x0, E.plateY, 1];
    K.labPlate(ctx, E.names[i], px, py, pu);
    clampOn(ctx, x, yy, r, o.clamp ? o.clamp(i) : 1);
    ctx.restore();
  });
}

// ---------------------------------------------------------------- carriers
// carry(draw, o): A stays, B comes up behind the travelling element; draw(ctx, e, t) paints the element of A on its way to its form in B
// (e 0..1, quartIO). Shots hide their own copy of the element while it travels (A from b - lead, B until a - lead + dur).
export const LEAD = .45, DUR = 1.0;
export function carry(draw, o = {}) {
  return { k: 'fn', lead: o.lead ?? LEAD, dur: o.dur ?? DUR, fn: (ctx, u, dA, dB, t) => {
    const e = quartIO(u), b = smooth(span(u, o.b0 ?? .25, o.b1 ?? .8));
    dA(ctx); if (b > 0) { ctx.save(); ctx.globalAlpha = b; dB(ctx); ctx.restore(); }
    ctx.save(); draw(ctx, e, t, u); ctx.restore();
  } };
}
// tilt(dir, o): the camera tilts to the next place (dir 1: B lies above, the picture moves down; -1: B below). o.draw(ctx, e, t) on top.
export function tilt(dir, o = {}) {
  return { k: 'fn', lead: o.lead ?? .5, dur: o.dur ?? 1.1, fn: (ctx, u, dA, dB, t) => {
    const e = quartIO(u), dy = dir * H * e;
    ctx.save(); ctx.beginPath(); ctx.rect(0, dy, W, H); ctx.clip(); ctx.translate(0, dy); dA(ctx); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, dy - dir * H, W, H); ctx.clip(); ctx.translate(0, dy - dir * H); dB(ctx); ctx.restore();
    if (o.draw) { ctx.save(); o.draw(ctx, e, t, u); ctx.restore(); }
  } };
}
export const lerpRect = (p, q, e) => p.map((v, i) => lerp(v, q[i], e));
export const hideIn = (t, s, lead = LEAD) => 1 - span(t, s.b - lead - .02, s.b - lead + .22);           // A: fades (.24 s) once its carrier left
export const showIn = (t, s, lead = LEAD, dur = DUR) => span(t, s.a - lead + dur - .03, s.a - lead + dur + .02);  // B: 1 once the carrier landed

// ---------------------------------------------------------------- night stage
export const stage = (ctx, t, glow = [960, 440, 1000, .45], o = {}) => K.ground(ctx, t, { glow, ...o });
// plate(): a plain night plate with a thin steel or gold edge (signs, boards); u rises it
export function plate(ctx, x, y, w, h, u, o = {}) {
  if (u <= 0) return; const k = expoOut(clamp(u));
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(0, (1 - k) * (o.dy ?? 30));
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 8, y + 12, w, h, 10); ctx.fill();
  ctx.fillStyle = K.lin(ctx, x, y, x, y + h, [[0, NIGHT.d], [1, NIGHT.b]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
  ctx.strokeStyle = rgba(o.edge || STEEL.base, .6); ctx.lineWidth = 2; ctx.stroke();
  if (o.fn) o.fn(ctx);
  ctx.restore();
}
// arrow(): a flat arrow from (x, y) along ang, length len
export function arrow(ctx, x, y, ang, len, col, wd = 14, a = 1) {
  if (a <= 0 || len <= 2) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = col;
  const hl = Math.min(len * .4, wd * 3); ctx.beginPath(); ctx.moveTo(0, -wd / 2); ctx.lineTo(len - hl, -wd / 2); ctx.lineTo(len - hl, -wd * 1.4); ctx.lineTo(len, 0); ctx.lineTo(len - hl, wd * 1.4); ctx.lineTo(len - hl, wd / 2); ctx.lineTo(0, wd / 2); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- Trenton: the field, the scaffold, the stair to the court
// scaffold(): the outline of a large low data center as cyan scaffold lines, drawn in by u (columns rise left → right, then the floors)
export function scaffold(ctx, x, y, w, h, u, t, o = {}) {
  if (u <= 0) return; const a = o.a ?? 1, cols = o.cols ?? 14;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  K.halo(ctx, x + w / 2, y - h * .4, w * .6, .12 * u, CYAN.body, CYAN.core);
  ctx.strokeStyle = rgba(CYAN.body, .85); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * sineIO(span(u, 0, .25)), y); ctx.stroke();
  for (let i = 0; i <= cols; i++) { const k = span(u, .1 + i * .4 / cols, .3 + i * .4 / cols); if (k <= 0) continue; const cx = x + w * i / cols, hh = h * (i / cols > .78 ? .64 : 1) * expoOut(k);
    ctx.strokeStyle = rgba(CYAN.body, i % 2 ? .55 : .85); ctx.lineWidth = i % 2 ? 1.6 : 2.6; ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx, y - hh); ctx.stroke(); }
  for (let f = 1; f <= 3; f++) { const k = sineIO(span(u, .45 + f * .12, .7 + f * .12)); if (k <= 0) continue; const fy = y - h * f / 3 * (f === 3 ? 1 : 1), ww = (f === 3 ? w * .78 : w) * k;
    ctx.strokeStyle = rgba(CYAN.body, f === 3 ? .9 : .5); ctx.lineWidth = f === 3 ? 3 : 1.6; ctx.beginPath(); ctx.moveTo(x, fy); ctx.lineTo(x + ww, fy); ctx.stroke(); }
  const k2 = sineIO(span(u, .85, 1)); if (k2 > 0) { ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + w * .78, y - h * .64); ctx.lineTo(x + w * .78 + w * .22 * k2, y - h * .64); ctx.stroke(); }
  // cross bracing that breathes
  ctx.strokeStyle = rgba(CYAN.body, .18 + .06 * Math.sin(t * 1.3)); ctx.lineWidth = 1;
  for (let i = 0; i < cols * .78; i += 2) { const k = span(u, .7, 1); if (k <= 0) break; const cx = x + w * i / cols, dx = w / cols * 2; ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx + dx * k, y - h * k); ctx.stroke(); }
  ctx.restore();
}
export function fieldGround(ctx, t, hor, o = {}) {
  ctx.fillStyle = K.lin(ctx, 0, -200, 0, hor, [[0, P.night0], [.65, P.night1], [1, mixHex(P.ind0, CYAN.deep, .1)]]); ctx.fillRect(-W, -H, W * 6, hor + H);
  K.stars(ctx, 13, 70, t, [-200, -100, W * 2.4, hor * .7], .5);
  ctx.fillStyle = K.lin(ctx, 0, hor, 0, H + 100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, hor, W * 6, H + 400);
  for (let i = 0; i < 9; i++) { const y = hor + 8 + i * i * 4.2 + i * 6; ctx.fillStyle = rgba(i % 2 ? NIGHT.c : GOLD.shade, i % 2 ? .35 : .07); ctx.fillRect(-W, y, W * 6, 2 + i * .8); }
}
export function smallHouse(ctx, x, y, w, h, lit, t, seed = 1) {
  ctx.fillStyle = K.lin(ctx, 0, y - h * 1.5, 0, y, [[0, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.lineTo(x + w / 2, y - h * 1.45); ctx.lineTo(x + w, y - h); ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill();
  const fl = .85 + .15 * Math.sin(t * .6 + seed); ctx.fillStyle = mixHex(NIGHT.b, GOLD.lit, lit * fl); ctx.fillRect(x + w * .3, y - h * .66, w * .22, h * .3);
}
// stairCourt(): three steel steps up to a columned court front. o { cx, a, lit }. Returns { steps: [[x0, x1, y] bottom → top], door: [x, y] }
export function stairCourt(ctx, t, o = {}) {
  const cx = o.cx ?? 960, a = o.a ?? 1, steps = [[cx - 700, cx + 700, 820], [cx - 500, cx + 500, 700], [cx - 300, cx + 300, 580]];
  if (a <= 0) return { steps, door: [cx, 540] };
  ctx.save(); ctx.globalAlpha *= a;
  steps.forEach(([x0, x1, y], i) => { ctx.fillStyle = K.lin(ctx, 0, y, 0, y + 120, [[0, mixHex(STEEL.shade, NIGHT.d, .3 + i * .1)], [1, NIGHT.a]]); ctx.fillRect(x0, y, x1 - x0, i === 0 ? 200 : 120);
    ctx.fillStyle = rgba(STEEL.lit, .5); ctx.fillRect(x0, y, x1 - x0, 3); });
  const fr = K.front(ctx, cx, 580, 600, 'court', t, { lit: o.lit ?? .6 });
  caps(ctx, 'OHIO SUPREME COURT', cx, 248, o.label ?? 1, { size: 24, align: 'center', col: STEEL.lit, spacing: .28 });
  ctx.restore();
  return { steps, door: fr ? fr.door : [cx, 540] };
}
// petition(): the residents' petition sheet (size limit) with signature lines filled by u
export function petition(ctx, x, y, w, t, u, o = {}) {
  const h = w * 1.25; ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.rotate((o.rot ?? -.04) + K.drift(t, .015, x * .01));
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(-w / 2 + 8, -h / 2 + 10, w, h);
  K.paper(ctx, -w / 2, -h / 2, w, h, 1);
  const s = w / 260;
  K.T(ctx, 'PETITION', -w / 2 + 22 * s, -h / 2 + 34 * s, { size: 15 * s, weight: 600, col: PAPER.ink2, spacing: .18 });
  K.T(ctx, 'SIZE LIMIT', -w / 2 + 22 * s, -h / 2 + 74 * s, { size: 30 * s, serif: true, col: PAPER.ink });
  K.T(ctx, '25 MW', -w / 2 + 22 * s, -h / 2 + 108 * s, { size: 30 * s, serif: true, col: GOLD.shade });
  ctx.strokeStyle = PAPER.ink; ctx.lineWidth = Math.max(1, 1.6 * s);
  for (let i = 0; i < 7; i++) { const y0 = -h / 2 + 140 * s + i * 22 * s; ctx.fillStyle = rgba(PAPER.ink2, .3); ctx.fillRect(-w / 2 + 22 * s, y0 + 4 * s, w - 44 * s, 1.2 * s);
    const k = span(u, i / 7, (i + 1) / 7); if (k <= 0) continue; ctx.beginPath(); ctx.moveTo(-w / 2 + 26 * s, y0); for (let j = 0; j <= 14 * k; j++) ctx.lineTo(-w / 2 + 26 * s + j * 9 * s, y0 + Math.sin(j * 1.7 + i * 2) * 5 * s); ctx.stroke(); }
  ctx.restore();
}

// ---------------------------------------------------------------- data
// columns(): vertical bars (one hue), values in %; o { xs, base, hmax, w, u(i) fill 0..1, label, a }
export function hbar(ctx, x, y, w, h, frac, u, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = rgba(STEEL.shade, .35); ctx.beginPath(); ctx.roundRect(x, y, w, h, 4); ctx.fill();
  const fw = w * frac * sineIO(clamp(u)); if (fw > 1) { ctx.fillStyle = K.lin(ctx, x, y, x + fw, y + h, [[0, GOLD.base], [1, GOLD.lit]]); ctx.beginPath(); ctx.roundRect(x, y, fw, h, 4); ctx.fill(); K.halo(ctx, x + fw, y + h / 2, h * 3, .2 * u, P.halo0, GOLD.core); }
  ctx.restore(); return x + fw;
}
// priceLine(): a one-day share price line (open → close, about +16 %), drawn by u. Box [x, y, w, h]. Returns the end point.
const PRICE = (() => { const r = K.prng(77), n = 40, p = []; let v = 0; for (let i = 0; i <= n; i++) { const tr = 16 * Math.pow(i / n, .8); v = tr + (r() - .5) * 3.2 * Math.sin(Math.PI * i / n); p.push(i === 0 ? 0 : i === n ? 16 : v); } return p; })();
export function priceLine(ctx, x, y, w, h, u, o = {}) {
  const n = PRICE.length - 1, px = (i) => x + w * i / n, py = (v) => y + h - (v + 1) / 19 * h;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  if (o.axes !== false) { ctx.fillStyle = rgba(STEEL.base, .35); ctx.fillRect(x, y + h, w, 2); ctx.setLineDash([6, 8]); ctx.strokeStyle = rgba(STEEL.base, .3); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, py(0)); ctx.lineTo(x + w, py(0)); ctx.stroke(); ctx.setLineDash([]); }
  const k = sineIO(clamp(u)) * n; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = o.lw ?? 4; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px(0), py(PRICE[0]));
  let end = [px(0), py(PRICE[0])];
  for (let i = 1; i <= Math.ceil(k); i++) { const f = Math.min(1, k - (i - 1)); end = [lerp(px(i - 1), px(i), f), lerp(py(PRICE[i - 1]), py(PRICE[i]), f)]; ctx.lineTo(...end); }
  ctx.stroke(); if (u > 0) { ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(end[0], end[1], (o.lw ?? 4) * 1.8, 0, 7); ctx.fill(); }
  ctx.restore(); return { end, open: [px(0), py(0)], top: py(16) };
}
