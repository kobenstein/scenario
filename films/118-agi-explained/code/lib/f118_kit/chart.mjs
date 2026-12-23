// f118 kit · chart: axis, limit line, bars, dots, trend, share, number. Quiet and few: one message per picture, the data is the only loud thing.
// House rules (checked with a palette validator for colour blindness and contrast, on the night and on paper): one axis, no second scale · amber = people, cyan = machines, the rest muted ·
// at most three marks with a number each, names next to the marks (never colour alone) · axis lines thin and solid, only a limit is dashed · no value on the screen that is not in the sentence or in the sources.
import { P, clamp, lerp, seg, E, go, sway, mixc, grad, circ, rrect, fill, clipTo, line, speck, glow, crescent, pat, LV, textW, type, rise } from './core.mjs';
import { curveOpen } from './hands.mjs';

// materials of the marks: fill (validated), lit, shade, deep (foot), glow
export const DATA = {
  you: { fill: '#d98a24', lit: '#ffdc7a', shade: '#8c4c1c', deep: '#7a3f1c', glow: '#ffb648', name: P.cream },
  machine: { fill: '#2ea3cc', lit: '#bff2ff', shade: '#0d5a7d', deep: '#0b4a6b', glow: '#2aa9d6', name: P.cream },
  mute: { fill: '#5c69a6', lit: '#a9b6ea', shade: '#343f78', deep: '#2b3566', glow: '#5b70c8', name: '#c9cdea' },
  youInk: { fill: '#c9791c', lit: '#f7c25a', shade: '#8a4a1b', deep: '#9a551c', glow: '#e9a441', name: P.ink },        // the same three on paper
  machineInk: { fill: '#0f7ea6', lit: '#6fd0ec', shade: '#0a4f6d', deep: '#0b5877', glow: '#2aa9d6', name: P.ink },
  muteInk: { fill: '#7b7fa3', lit: '#b9bcd6', shade: '#54587e', deep: '#5b5f86', glow: '#8a8fb8', name: P.ink },
};
// plot area: (x, y) = the corner at the bottom left, w × h, value ranges → { X(v), Y(v), … }
export const plot = ({ x, y, w, h, x0 = 0, x1 = 1, y0 = 0, y1 = 1 }) => ({ x, y, w, h, x0, x1, y0, y1, X: (v) => x + (v - x0) / (x1 - x0) * w, Y: (v) => y - (v - y0) / (y1 - y0) * h });
// axes grow out of the corner (starts at t0, takes dur); names rise after them. o: { xl, yl (names, 1–4 words), xt / yt: [[value, 'label'], …], grid: [y values], arrow, col, ink, size, w, dur, yOnly, xOnly }
export function axis(ctx, G, t, t0, o = {}) {
  const u = go(t, t0, o.dur ?? .8, E.ioC), col = o.col || '#7f8cc9', ink = o.ink || '#d6d9f2', w = o.w ?? 3, size = o.size ?? 32, ar = o.arrow ? 13 : 0; if (u <= 0) return;
  for (const v of o.grid || []) { const y = G.Y(v), k = go(t, t0 + .2, .7, E.outC); if (k > 0) line(ctx, [[G.x, y], [G.x + G.w * k, y]], col, 1.6, { a: .32, cap: 'butt' }); }
  if (!o.yOnly) { line(ctx, [[G.x - w / 2, G.y], [G.x + G.w * u, G.y]], col, w, { a: .95 }); if (ar && u > .9) { const k = E.outC(seg(u, .9, 1)); line(ctx, [[G.x + G.w - ar * k, G.y - ar * .8 * k], [G.x + G.w, G.y], [G.x + G.w - ar * k, G.y + ar * .8 * k]], col, w); } }
  if (!o.xOnly) { line(ctx, [[G.x, G.y + w / 2], [G.x, G.y - G.h * u]], col, w, { a: .95 }); if (ar && u > .9) { const k = E.outC(seg(u, .9, 1)); line(ctx, [[G.x - ar * .8 * k, G.y - G.h + ar * k], [G.x, G.y - G.h], [G.x + ar * .8 * k, G.y - G.h + ar * k]], col, w); } }
  const st = { size, font: 'sans', weight: 500, col: ink, track: .02 }, t1 = t0 + (o.dur ?? .8) * .55; if (o.xl) rise(ctx, t, [[o.xl, t1]], G.x + G.w, G.y + size * 1.62, { ...st, align: 'right' }); if (o.yl) rise(ctx, t, [[o.yl, t1 + .1]], G.x, G.y - G.h - size * .9, st);
  (o.xt || []).forEach(([v, s], i) => rise(ctx, t, [[s, t1 + i * .06]], G.X(v), G.y + size * 1.45, { ...st, align: 'center' })); (o.yt || []).forEach(([v, s], i) => rise(ctx, t, [[s, t1 + i * .06]], G.x - 20, G.Y(v) + size * .35, { ...st, align: 'right' }));
}
// a limit the marks have to pass: dashed, over the whole width, ends in its name and number
export function limit(ctx, G, v, t, t0, label, o = {}) { const u = go(t, t0, o.dur ?? .6, E.ioC), y = G.Y(v), size = o.size ?? 38; if (u <= 0) return y; line(ctx, [[G.x, y], [G.x + G.w * u, y]], o.col || '#e6e2f4', o.w ?? 3.4, { a: o.a ?? .85, dash: [16, 11], cap: 'butt' }); if (label) rise(ctx, t, [[label, t0 + .25]], G.x + G.w + 18, y + size * .34, { size, font: 'sans', weight: 600, col: o.ink || P.cream }); return y; }
// bar on its base line. x = middle, y = base, h = height at u = 1. o: { m (DATA.you …), light, fray 0…1 (the top end dissolves: nobody knows how high), t, glowA, r }. Returns the top [x, y]
export function bar(ctx, x, y, w, h, u, o = {}) {
  const m = o.m || DATA.you, hh = h * u, r = Math.min(o.r ?? 14, w * .22, hh / 2), t = o.t ?? 0, L = o.light || [-.75, -.65], fr = o.fray ?? 0; if (hh < 1) return [x, y];
  const top = y - hh, x0 = x - w / 2, sh = (c, dx = 0, dy = 0) => { c.moveTo(x0 + dx, y + dy); c.lineTo(x0 + dx, top + r + dy); c.quadraticCurveTo(x0 + dx, top + dy, x0 + r + dx, top + dy); c.lineTo(x0 + w - r + dx, top + dy); c.quadraticCurveTo(x0 + w + dx, top + dy, x0 + w + dx, top + r + dy); c.lineTo(x0 + w + dx, y + dy); c.closePath(); };
  if ((o.glowA ?? .5) > 0) glow(ctx, x, y - hh * .5, Math.max(w * 1.5, hh * .8), m.glow, .26 * (o.glowA ?? .5), { hard: .4 });
  const body = () => { fill(ctx, sh, grad(ctx, 0, y, 0, y - Math.max(hh, h * .4), m.deep, [.55, m.fill], [1, m.fill])); clipTo(ctx, sh, () => { crescent(ctx, sh, -L[0], .12, w * .5, m.shade, .9); crescent(ctx, sh, L[0], L[1] * .55, w * .3, m.lit, .95); speck(ctx, 0, y, 0, y - Math.min(hh, 200), m.deep, .55, { soft: .3, grain: .6 }); }); };
  if (fr <= 0) { body(); return [x, top]; }
  // frayed end: solid below, above it the bar turns into grain that never settles
  const f0 = Math.round(y - hh * (1 - .5 * fr)), H2 = f0 - (top - hh * .2 * fr), n = 14, st = H2 / n; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 20, f0, w + 40, y - f0 + 10); ctx.clip(); body(); ctx.restore();
  for (let i = 0; i < n; i++) { const k = (i + .5) / n, y1 = Math.round(f0 - st * (i + 1)), y2 = Math.round(f0 - st * i), d = clamp((1 - k) ** 1.05 * (1.02 + .16 * sway(t, i * .7, 2) * Math.sin(Math.PI * k))), row = (a, b, c, q) => { ctx.fillStyle = pat(c, Math.round(LV * clamp(d * q))); ctx.fillRect(x0 + w * a, y1, w * (b - a), y2 - y1); }; row(0, 1, m.fill, .99); row(0, .2, m.lit, .42); row(.62, 1, m.shade, .4); }
  return [x, f0 - H2 * .4];
}
// one mark. u = 0…1 (grows, small overshoot). o: { m, ring (ground colour behind it), glowA, light }
export function dot(ctx, x, y, r, u = 1, o = {}) { if (u <= 0) return; const m = o.m || DATA.you, q = r * E.back(clamp(u), 1.8), L = o.light || [-.6, -.8]; if (q < .5) return; if (o.glowA) glow(ctx, x, y, q * 4.2, m.glow, .5 * o.glowA, { hard: .3 }); if (o.ring) fill(ctx, circ(x, y, q + Math.max(3, r * .22)), o.ring); const s = circ(x, y, q); fill(ctx, s, m.fill); clipTo(ctx, s, () => { crescent(ctx, s, -L[0], -L[1], q * .9, m.shade, .8, { n: 5 }); crescent(ctx, s, L[0], L[1], q * .7, m.lit, .95, { n: 5 }); }); }
// a rough pattern: smooth line through points, drawn up to u. Returns the point it has reached. o: { col, w, a, dash }
export function trend(ctx, pts, u, o = {}) { if (u <= 0) return pts[0]; const c = curveOpen(pts, 14), L = [0]; for (let i = 1; i < c.length; i++) L.push(L[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); const T = L[L.length - 1] * clamp(u), q = []; for (let i = 0; i < c.length; i++) { if (L[i] <= T) q.push(c[i]); else { const k = (T - L[i - 1]) / (L[i] - L[i - 1]); q.push([lerp(c[i - 1][0], c[i][0], k), lerp(c[i - 1][1], c[i][1], k)]); break; } } line(ctx, q, o.col || P.gold1, o.w ?? 7, { a: o.a ?? 1, dash: o.dash }); return q[q.length - 1]; }
// parts of one whole as a field of tiles: n of `of` light up one after the other. (x, y) = top left, size = width. o: { cols, gap, m, m0, u0: base field 0…1, t }
export function share(ctx, x, y, size, n, of, u, o = {}) { const cols = o.cols ?? 10, g = o.gap ?? .18, c = size / (cols + (cols - 1) * g), m = o.m || DATA.you, z = o.m0 || { fill: '#26326e', lit: '#4b5cae' }, base = o.u0 ?? 1, rows = Math.ceil(of / cols); for (let i = 0; i < of; i++) { const cx = i % cols, cy = Math.floor(i / cols), X = x + cx * c * (1 + g) + c / 2, Y = y + cy * c * (1 + g) + c / 2, b = E.outC(seg(base * (cols + rows), cx + cy, cx + cy + 2.5)); if (b <= 0) continue; const k = E.outC(clamp((u * (n + 5) - i) / 5)) * (i < n ? 1 : 0), q = c * b * (1 + .16 * Math.sin(Math.PI * k)), s = rrect(X - q / 2, Y - q / 2, q, q, q * .16); fill(ctx, s, k > 0 ? mixc(z.fill, m.fill, k) : z.fill); if (c > 26) clipTo(ctx, s, () => crescent(ctx, s, -.6, -.8, q * .42, k > .5 ? m.lit : z.lit, k > .5 ? .9 : .5, { n: 5 })); } }
// a number that counts without shaking: every digit has its own cell; tight 0…1 closes the cells to normal spacing at the end. o: { size, pre, post, dec, col, align, font, tight, group }
const CELL = new Map(); const cell = (o) => { const k = (o.font || 'serif') + (o.weight || ''); if (!CELL.has(k)) CELL.set(k, Math.max(...'0123456789'.split('').map((d) => textW(d, { size: 100, font: o.font, weight: o.weight }))) / 100); return CELL.get(k); };
export function num(ctx, v, x, y, o = {}) { const q = { size: 160, col: P.gold, align: 'left', dec: 0, tight: 1, ...o }, s = (q.pre || '') + (q.group === false ? Number(v).toFixed(q.dec) : Number(v).toFixed(q.dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',')) + (q.post || ''), st = { size: q.size, font: q.font, weight: q.weight }, ws = s.split('').map((c) => { const w = textW(c, st); return /\d/.test(c) ? lerp(cell(q) * q.size, w, q.tight) : w; }), tot = ws.reduce((a, b) => a + b, 0); let px = q.align === 'center' ? x - tot / 2 : q.align === 'right' ? x - tot : x; s.split('').forEach((c, i) => { const w = textW(c, st); type(ctx, c, px + (ws[i] - w) / 2, y, { ...st, col: q.col, a: q.a ?? 1 }); px += ws[i]; }); return tot; }
// counts from a to b, starts at t0, takes dur seconds, lands without a jump (last digits slow down)
export function count(ctx, t, t0, dur, a, b, x, y, o = {}) { const u = go(t, t0, dur, o.ease || E.outQ); if (t < t0 - .001) return 0; return num(ctx, lerp(a, b, u) , x, y, { ...o, tight: E.sio(seg(u, .985, 1)) }); }
