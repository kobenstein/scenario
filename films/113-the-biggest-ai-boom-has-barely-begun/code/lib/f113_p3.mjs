// Film 113 · parts of package P3 (only scenes/p3.mjs imports this file; the shared kit lib/f113_kit.mjs stays frozen).
// Camera helpers and carriers (copied pattern of P2, own copy so the packages stay independent) + the package-only props:
// the week row, speed streaks, Jasper's product box and ad cards, the farm field, the head-start stack, the OpenClaw desk and star pile,
// the OpenAI ring, the café table under blossoms, the software window, the pier at dusk, the headline strip, the law-firm floor plan,
// the glass pane, the $1 / $6 tower, the result cards. Rules: ctx.globalAlpha *= only, nothing pops, no Math.random (prng only).
import * as K from './f113_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, rise, prng, halo, dust, lin, rad, GOLD, CYAN, STEEL, AMBER, INK, PAPER, BOX } = K;
const TAU = Math.PI * 2;

// ------------------------------------------------------------------ cameras
export const look = (px, py, z = 1, dx = 0, dy = 0) => ({ z, fx: px, fy: py, x: 960 - px + dx, y: 540 - py + dy });
// path(t, keys): keys [[t, {px, py, z}], …]; sine between keys + a steady creep (never a zero-speed hold) + the breath
export function path(t, keys, o = {}) {
  let a = keys[0], b = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) if (t >= keys[i][0] && t <= keys[i + 1][0]) { a = keys[i]; b = keys[i + 1]; break; }
  const e = o.ease || sineIO, u = a === b ? 0 : e(span(t, a[0], b[0])), q = {};
  for (const k of ['px', 'py', 'z']) q[k] = lerp(a[1][k], b[1][k], a === b ? 0 : u);
  if (a === b && t > keys[keys.length - 1][0]) for (const k of ['px', 'py', 'z']) q[k] = b[1][k];
  const t0 = keys[0][0], cr = o.creep ?? .005;
  const z = q.z * (1 + cr * (t - t0)) * (1 + .005 * Math.sin(t * .41 + 1.3));
  return look(q.px + 7 * Math.sin(t * .23) + (o.cx ?? 3) * (t - t0), q.py + 4 * Math.sin(t * .31 + 2), z);
}
export const scr = (c, x, y) => K.camPt(c, x, y);
export const rectScr = (c, x, y, w, h) => { const [sx, sy, z] = K.camPt(c, x, y); return [sx, sy, w * z, h * z]; };
export const win169 = (c, x, y, w) => { const [sx, sy, z] = K.camPt(c, x, y), ww = w * z; return [sx - ww / 2, sy - ww * 9 / 32, ww, ww * 9 / 16]; };

// ------------------------------------------------------------------ type (phone-readable: labels ≥ 40 px)
export function lab(ctx, s, x, y, u, o = {}) { K.label(ctx, s, x, y, u, { col: P.cream, ...o, size: Math.max(40, o.size ?? 42) }); }
export function word(ctx, s, x, y, size, u, o = {}) { if (u <= 0) return; K.big(ctx, [[s, o.warm ?? .6]], x, y, size, u, { align: 'center', col: GOLD.lit, ...o }); }
export function scrim(ctx, x, y, w, h, a) { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(w / 200, h / 200); ctx.fillStyle = rad(ctx, 0, 0, 100, [[0, rgba(P.night0, .72 * a)], [.6, rgba(P.night0, .45 * a)], [1, rgba(P.night0, 0)]]); ctx.fillRect(-100, -100, 200, 200); ctx.restore(); }
export function dim(ctx, a) { if (a <= 0) return; ctx.fillStyle = rgba(P.night0, a); ctx.fillRect(-W, -H, 3 * W, 3 * H); }
export function tick(ctx, x, y, s, u, col = GOLD.lit) { if (u <= 0) return; K.Q.tick(ctx, x, y, s, clamp(u)); }

// ------------------------------------------------------------------ carriers built from kit pieces
export const slit = (y, o = {}) => K.out.fn((ctx, u, dA, dB) => {
  const e = quartIO(clamp(u)); dB(ctx);
  ctx.save(); ctx.translate(0, -e * (y + 60)); ctx.beginPath(); ctx.rect(-W, -H, 3 * W, y + H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(0, e * (H - y + 60)); ctx.beginPath(); ctx.rect(-W, y, 3 * W, 2 * H); ctx.clip(); dA(ctx); ctx.restore();
  const k = Math.sin(Math.PI * clamp(u)), col = o.col || GOLD.core; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, 0, y - 30, 0, y + 30, [[0, rgba(col, 0)], [.5, rgba(col, .5 * k)], [1, rgba(col, 0)]]); ctx.fillRect(0, y - 30, W, 60); ctx.restore();
  if (o.over) o.over(ctx, e);
}, { lead: .5, dur: 1.05, ...o });
// vslit(x): the vertical line at screen x splits A like two doors (left half left, right half right); B lies behind
export const vslit = (x, o = {}) => K.out.fn((ctx, u, dA, dB) => {
  const e = quartIO(clamp(u)); dB(ctx);
  ctx.save(); ctx.translate(-e * (x + 60), 0); ctx.beginPath(); ctx.rect(-W, -H, x + W, 3 * H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(e * (W - x + 60), 0); ctx.beginPath(); ctx.rect(x, -H, 2 * W, 3 * H); ctx.clip(); dA(ctx); ctx.restore();
  const k = Math.sin(Math.PI * clamp(u)), col = o.col || GOLD.core; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, x - 30, 0, x + 30, 0, [[0, rgba(col, 0)], [.5, rgba(col, .5 * k)], [1, rgba(col, 0)]]); ctx.fillRect(x - 30, 0, 60, H); ctx.restore();
}, { lead: .5, dur: 1.05, ...o });
// pan(dx, dy): one continuous camera move from A to B; o.over(ctx, e, t) drawn on top in screen space (an object that carries over)
export const pan = (dx, dy, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const e = (o.ease || sineIO)(clamp(u));
  ctx.save(); ctx.translate(-dx * e, -dy * e); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(dx * (1 - e), dy * (1 - e)); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.over) o.over(ctx, e, t);
}, { lead: .6, dur: 1.4, ...o });
// quad(fromQ, toQ): B is revealed inside a quad that morphs from fromQ (in A: a bar, a strip) through toQ (a shape of B) to the full frame
export const quadMorph = (fromQ, toQ, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const F = typeof fromQ === 'function' ? fromQ(t) : fromQ, Tq = typeof toQ === 'function' ? toQ(t) : toQ, full = [[-20, -20], [W + 20, -20], [W + 20, H + 20], [-20, H + 20]];
  const k1 = sineIO(span(u, 0, .55)), k2 = quartIO(span(u, .45, 1)), q = F.map((p, i) => { const m = [lerp(p[0], Tq[i][0], k1), lerp(p[1], Tq[i][1], k1)]; return [lerp(m[0], full[i][0], k2), lerp(m[1], full[i][1], k2)]; });
  dA(ctx); ctx.save(); ctx.beginPath(); q.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); ctx.clip(); dB(ctx); ctx.restore();
  const g = Math.sin(Math.PI * clamp(u)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(o.col || GOLD.lit, .7 * g); ctx.lineWidth = 4; ctx.beginPath(); q.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); ctx.stroke(); ctx.restore();
}, { lead: .5, dur: 1.2, ...o });
// stripes(y0, n): B grows out of n horizontal rows of A (water → field rows): each stripe opens from its centre line
export const stripes = (n, o = {}) => K.out.fn((ctx, u, dA, dB) => {
  dA(ctx); ctx.save(); ctx.beginPath(); const y0 = o.y0 ?? 420, hh = (H - y0) / n;
  for (let i = 0; i < n; i++) { const k = sineIO(span(u, i / n * .45, i / n * .45 + .55)), cy = y0 + (i + .5) * hh, half = (hh / 2 + 2) * k; ctx.rect(-20, cy - half, W + 40, half * 2); }
  const top = quartIO(span(u, .55, 1)); ctx.rect(-20, -20, W + 40, (y0 + 20) * top); ctx.clip(); dB(ctx); ctx.restore();
}, { lead: .5, dur: 1.2, ...o });

// ------------------------------------------------------------------ the week row (P3.01–P3.02): many weeks MON–FRI, a gold TUE every few weeks
export const WEEKROW = { y: 452, tw: 152, th: 86, gap: 10, wgap: 70, tue0: 2 };   // tile size = the clip's pull rect [884, 452, 152, 86]
export function weekX(wk, d) { const { tw, gap, wgap } = WEEKROW, ww = 5 * tw + 4 * gap + wgap; return 884 - tw - gap - WEEKROW.tue0 * ww + wk * ww + d * (tw + gap); }
export function weekRow(ctx, t, o = {}) {
  const { y, tw, th } = WEEKROW, lit = o.lit || (() => 0), a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  for (let wk = -4; wk < 12; wk++) for (let d = 0; d < 5; d++) {
    const x = weekX(wk, d), g = d === 1 ? clamp(lit(wk, t)) : 0, steel = d === 1 && o.steel ? clamp(o.steel(wk)) : 0;
    ctx.fillStyle = '#141d52'; ctx.beginPath(); ctx.roundRect(x, y, tw, th, 12); ctx.fill();
    if (g > 0) { ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, tw, th, 12); ctx.clip(); ctx.fillStyle = lin(ctx, 0, y, 0, y + th, [[0, mixHex(GOLD.lit, STEEL.shade, steel)], [1, mixHex(GOLD.shade, STEEL.deep, steel)]]); ctx.fillRect(x, y + th * (1 - sineIO(g)), tw, th); ctx.restore();
      if (steel < 1) halo(ctx, x + tw / 2, y + th / 2, tw * 1.2, .45 * g * (1 - steel), GOLD.base, GOLD.lit); }
    ctx.strokeStyle = rgba(g > 0 ? mixHex(GOLD.core, STEEL.lit, steel) : INK.sub, g > 0 ? .8 : .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, tw, th, 12); ctx.stroke();
    K.T(ctx, K.DAYS[d], x + tw / 2, y + th * .63, { size: 30, weight: 600, col: g > .5 ? (steel > .5 ? P.cream : '#2a1c08') : rgba(P.cream, .55), align: 'center', spacing: .14 });
  }
  ctx.restore();
}

// ------------------------------------------------------------------ speed streaks (the fast world: cyan lines rushing right)
export function streaks(ctx, t, [x, y, w, h], o = {}) {
  const a = o.a ?? 1, n = o.n ?? 40, sp = o.speed ?? 1400; if (a <= 0) return; const r = prng(o.seed ?? 5);
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const yy = y + r() * h, L = 80 + r() * 260, v = sp * (.6 + r() * .8), ph = r() * 5, xx = x - L + ((t * v + ph * 997) % (w + L * 2)), th = 1.5 + r() * 3;
    ctx.strokeStyle = lin(ctx, xx - L, 0, xx, 0, [[0, rgba(CYAN.body, 0)], [1, rgba(CYAN.core, .55 + .3 * r())]]); ctx.lineWidth = th; ctx.beginPath(); ctx.moveTo(xx - L, yy); ctx.lineTo(xx, yy); ctx.stroke(); }
  ctx.restore();
}

// ------------------------------------------------------------------ a paper sheet with text bars written line by line (the decent paragraph, ad cards)
export function sheet(ctx, x, y, w, h, u, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return []; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba('#03051a', .4); ctx.fillRect(-w / 2 + 10, -h / 2 + 12, w, h);
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-w / 2, -h / 2, w, h);
  if (o.head) { K.T(ctx, o.head, -w / 2 + w * .08, -h / 2 + h * .13, { size: o.hs ?? w * .06, weight: 600, col: PAPER.ink2, spacing: .2 }); }
  const n = o.lines ?? 6, top = -h / 2 + h * (o.head ? .24 : .14), lh = (h * (o.head ? .66 : .74)) / n, pen = [];
  for (let i = 0; i < n; i++) { const k = span(u, i / n, (i + 1) / n), lw = (i === n - 1 ? .55 : .84 - .08 * ((i * 7) % 3)) * w; if (k <= 0) continue; const yy = top + i * lh;
    ctx.fillStyle = rgba(o.ink || PAPER.ink, .75); ctx.fillRect(-w / 2 + w * .08, yy, lw * k, Math.max(3, lh * .28)); if (k < 1) pen.push([-w / 2 + w * .08 + lw * k, yy]); }
  ctx.restore(); return pen.length ? [x + pen[0][0], y + pen[0][1]] : null;
}
// adCard: a small ad (a headline bar, a picture block, a gold button)
export function adCard(ctx, x, y, s, u, o = {}) {
  const k = expoOut(clamp(u)); if (k <= 0) return; const w = 200 * s, h = 250 * s; ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(.7 + .3 * k, .7 + .3 * k);
  ctx.fillStyle = rgba('#03051a', .4); ctx.fillRect(-w / 2 + 6 * s, -h / 2 + 8 * s, w, h);
  ctx.fillStyle = PAPER.lit; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = o.col || mixHex(GOLD.base, '#d9b98a', .4); ctx.fillRect(-w / 2 + 14 * s, -h / 2 + 14 * s, w - 28 * s, h * .42);
  if (o.cake) { ctx.fillStyle = '#f3e3c4'; ctx.fillRect(-30 * s, -h / 2 + 50 * s, 60 * s, 34 * s); ctx.fillStyle = '#c9a27a'; ctx.fillRect(-30 * s, -h / 2 + 66 * s, 60 * s, 6 * s); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.ellipse(0, -h / 2 + 86 * s, 44 * s, 8 * s, 0, 0, TAU); ctx.fill(); }
  else { ctx.fillStyle = rgba(PAPER.lit, .7); ctx.beginPath(); ctx.arc(0, -h / 2 + 66 * s, 26 * s, 0, TAU); ctx.fill(); }
  ctx.fillStyle = rgba(PAPER.ink, .8); ctx.fillRect(-w / 2 + 16 * s, h * .02, w * .7, 12 * s); ctx.fillStyle = rgba(PAPER.ink2, .6); ctx.fillRect(-w / 2 + 16 * s, h * .02 + 24 * s, w * .55, 7 * s); ctx.fillRect(-w / 2 + 16 * s, h * .02 + 38 * s, w * .62, 7 * s);
  ctx.fillStyle = o.btn || GOLD.base; ctx.beginPath(); ctx.roundRect(-w / 2 + 16 * s, h / 2 - 46 * s, w * .5, 28 * s, 14 * s); ctx.fill();
  ctx.restore();
}
// the product box (Jasper): a simple frame that wraps the model; o.wrap 0..1 (the four sides fold in), o.name, o.cut 0..1 (dims to steel)
export function productBox(ctx, x, y, w, h, t, o = {}) {
  const k = clamp(o.wrap ?? 1), a = o.a ?? 1; if (a <= 0 || k <= 0) return; const cut = clamp(o.cut ?? 0), col = mixHex(GOLD.lit, STEEL.shade, cut);
  ctx.save(); ctx.globalAlpha *= a; const e = expoOut(k), ww = lerp(w * 1.6, w, e), hh = lerp(h * 1.6, h, e);
  ctx.globalAlpha *= clamp(k * 2.5); ctx.fillStyle = rgba(mixHex('#1a2462', '#0e1440', cut), .8); ctx.beginPath(); ctx.roundRect(x - ww / 2, y - hh / 2, ww, hh, 26); ctx.fill();
  ctx.strokeStyle = rgba(col, .9); ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x - ww / 2, y - hh / 2, ww, hh, 26); ctx.stroke();
  ctx.fillStyle = rgba(col, .9); ctx.fillRect(x - ww / 2, y - hh / 2 + 70, ww, 3);
  if (o.name) K.T(ctx, o.name, x, y - hh / 2 + 50, { size: 40, weight: 700, col, align: 'center', spacing: .22 });
  ctx.restore();
}

// ------------------------------------------------------------------ the field (P3.09): flat strips to a horizon, a farmhouse, a tree
export function field(ctx, t, o = {}) {
  const hz = 560; ctx.fillStyle = lin(ctx, 0, 0, 0, hz, [[0, P.night0], [.75, '#18245e'], [1, mixHex('#2a3576', AMBER.shade, .35)]]); ctx.fillRect(-W, -H, 3 * W, hz + H);
  K.stars(ctx, 61, 50, t, [0, 0, W, 380], .5);
  halo(ctx, 1500, 260, 160, .5, '#9fb4ff', '#eef2ff'); ctx.fillStyle = '#eef2ff'; ctx.beginPath(); ctx.arc(1500 + 6 * Math.sin(t * .05), 260, 34, 0, TAU); ctx.fill();   // the moon
  ctx.fillStyle = '#0e1648'; ctx.beginPath(); ctx.moveTo(-W, hz); for (let x = -200; x <= 2200; x += 80) ctx.lineTo(x, hz - 30 - 26 * Math.sin(x * .004 + 1) - 10 * Math.sin(x * .013)); ctx.lineTo(3 * W, hz); ctx.closePath(); ctx.fill();
  // strips: rows converging to a vanishing point (one ground)
  const vx = 960, n = 14; for (let i = 0; i < n; i++) { const xa = lerp(-900, 2820, i / n), xb = lerp(-900, 2820, (i + 1) / n); ctx.fillStyle = i % 2 ? mixHex('#1d2a66', AMBER.shade, .12 + .06 * (o.gold ?? 0)) : mixHex('#16205a', GOLD.deep, .2 + .1 * (o.gold ?? 0));
    ctx.beginPath(); ctx.moveTo(lerp(vx, xa, .02), hz); ctx.lineTo(lerp(vx, xb, .02), hz); ctx.lineTo(xb, H + 40); ctx.lineTo(xa, H + 40); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = lin(ctx, 0, hz, 0, H, [[0, rgba(P.night0, .55)], [.4, rgba(P.night0, 0)]]); ctx.fillRect(-W, hz, 3 * W, H);
  // the farmhouse (left), warm window
  const fx = 470, fy = hz + 6; ctx.fillStyle = '#121a4c'; ctx.fillRect(fx - 90, fy - 120, 180, 120); ctx.beginPath(); ctx.moveTo(fx - 110, fy - 118); ctx.lineTo(fx, fy - 200); ctx.lineTo(fx + 110, fy - 118); ctx.closePath(); ctx.fill();
  ctx.fillStyle = mixHex('#1a2350', AMBER.lit, .85); ctx.fillRect(fx - 50, fy - 86, 40, 36); ctx.fillRect(fx + 20, fy - 86, 40, 36); halo(ctx, fx, fy - 70, 120, .35, AMBER.base, AMBER.lit);
  ctx.fillStyle = '#0c1442'; ctx.fillRect(fx + 120, fy - 70, 10, 70); ctx.beginPath(); ctx.arc(fx + 125, fy - 100, 48 + 2 * Math.sin(t * .7), 0, TAU); ctx.fill();
}

// ------------------------------------------------------------------ the head-start stack (P3.10–P3.13): bars of light, honest lengths
export const STACK = { x: 330, y0: 330, dy: 120, h: 46, wk: 640 / 104 };   // 2 years = 104 weeks = 640 px; 1 year 320; 12 weeks 74
export function stackBar(ctx, i, w, u, o = {}) {
  const y = STACK.y0 + i * STACK.dy, k = expoOut(clamp(u)); if (k <= 0) return; const col = o.col || GOLD.lit;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1);
  ctx.fillStyle = rgba(INK.sub, .1); ctx.beginPath(); ctx.roundRect(STACK.x, y, 1300, STACK.h, STACK.h / 2); ctx.fill();
  if (o.fade) { ctx.fillStyle = lin(ctx, STACK.x, 0, STACK.x + w, 0, [[0, mixHex(col, '#000', .3)], [.8, col], [1, rgba(col, 0)]]); }
  else ctx.fillStyle = lin(ctx, STACK.x, 0, STACK.x + w, 0, [[0, mixHex(col, '#000', .35)], [1, col]]);
  ctx.beginPath(); ctx.roundRect(STACK.x, y, Math.max(STACK.h, w * k), STACK.h, STACK.h / 2); ctx.fill();
  if (!o.fade) halo(ctx, STACK.x + w * k, y + STACK.h / 2, 70, .4 * k, GOLD.base, GOLD.core);
  ctx.restore();
}

// a free-standing gold bar (x0 → x1 at y, height h), the same look as a stack bar (used for the carriers into / out of the stack)
export function stackBarAt(ctx, x0, y, x1, h, o = {}) {
  const w = x1 - x0; if (w <= 1) return; const col = o.col || GOLD.lit; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = o.fade ? lin(ctx, x0, 0, x1, 0, [[0, mixHex(col, '#000', .3)], [.8, col], [1, rgba(col, 0)]]) : lin(ctx, x0, 0, x1, 0, [[0, mixHex(col, '#000', .35)], [1, col]]);
  ctx.beginPath(); ctx.roundRect(x0, y, Math.max(h, w), h, h / 2); ctx.fill(); if (!o.fade) halo(ctx, x1, y + h / 2, 70, .4, GOLD.base, GOLD.core); ctx.restore();
}

// ------------------------------------------------------------------ OpenClaw (P3.11–P3.12): the programmer's desk, the star pile, the OpenAI ring
export function laptop(ctx, x, y, s, glow, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#1a2358'; ctx.beginPath(); ctx.moveTo(-120 * s, 0); ctx.lineTo(120 * s, 0); ctx.lineTo(140 * s, 14 * s); ctx.lineTo(-140 * s, 14 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#121a4c'; ctx.fillRect(-110 * s, -150 * s, 220 * s, 150 * s); ctx.fillStyle = mixHex('#0c1238', o.col || CYAN.deep, .4 + .6 * glow); ctx.fillRect(-100 * s, -140 * s, 200 * s, 130 * s);
  if (glow > 0) halo(ctx, 0, -70 * s, 200 * s, .45 * glow, o.col || CYAN.deep, o.col || CYAN.body); ctx.restore();
}
export function star(ctx, x, y, r, rot = 0, col = GOLD.lit) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; ctx.beginPath(); for (let j = 0; j < 10; j++) { const q = j / 10 * TAU - Math.PI / 2, rr = j % 2 ? r * .45 : r; ctx.lineTo(Math.cos(q) * rr, Math.sin(q) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); }
// stars rain down from the top and settle into a pile (u 0..1); n stars, pile centred at (x, y), width w
export function starPile(ctx, t, x, y, w, n, u, o = {}) {
  const r = prng(o.seed ?? 8); for (let i = 0; i < n; i++) { const d = r() * .7, k = span(u, d, d + .3); const px = x + (r() - .5) * w * (1 - .55 * Math.sqrt(r())), row = r(), py = y - Math.pow(row, 2.2) * w * .32 * (1 - Math.abs(px - x) / (w * .55)), rr = 7 + r() * 7, sx = px + (r() - .5) * 200, rot = r() * TAU;
    if (k <= 0) continue; const e = k < 1 ? expoIn(k) : 1, yy = lerp(-60, py, e), xx = lerp(sx, px, e); ctx.save(); ctx.globalAlpha *= clamp(k * 4); star(ctx, xx, yy, rr, rot + (1 - k) * 3, mixHex(GOLD.lit, GOLD.base, r())); ctx.restore(); }
}
export function bigRing(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; halo(ctx, x, y, r * 1.6, .35, CYAN.deep, CYAN.body);
  for (let i = 0; i < 3; i++) { const ph = (t * .35 + i / 3) % 1; ctx.strokeStyle = rgba(CYAN.body, .35 * (1 - ph)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r * (1.25 - .35 * ph), 0, TAU); ctx.stroke(); }
  ctx.strokeStyle = CYAN.body; ctx.lineWidth = r * .14; ctx.shadowColor = rgba(CYAN.body, .9); ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.strokeStyle = rgba(CYAN.core, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r * .86, t * .6, t * .6 + 4); ctx.stroke();
  ctx.restore();
}

// ------------------------------------------------------------------ the café table under blossoms (P3.17)
export function cafe(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#1a2a6e'], [.6, '#2a3c86'], [1, '#121a4c']]); ctx.fillRect(-W, -H, 3 * W, 3 * H);
  halo(ctx, 1500, 200, 500, .35, '#c9d6ff', '#eef2ff');
  // a blossom tree: trunk + clusters of pale petals (cream-pink is not in the palette: cream + amber)
  ctx.fillStyle = '#0e1648'; ctx.beginPath(); ctx.moveTo(1380, 900); ctx.quadraticCurveTo(1350, 600, 1240, 380); ctx.lineTo(1262, 372); ctx.quadraticCurveTo(1390, 560, 1420, 900); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1300, 520); ctx.quadraticCurveTo(1420, 420, 1560, 380); ctx.lineTo(1562, 394); ctx.quadraticCurveTo(1430, 440, 1316, 540); ctx.closePath(); ctx.fill();
  const r = prng(71); for (let i = 0; i < 70; i++) { const ang = r() * TAU, rr = Math.sqrt(r()), cx = (r() > .45 ? 1260 : 1520) + Math.cos(ang) * 260 * rr, cy = 330 + Math.sin(ang) * 130 * rr + (r() - .5) * 40, sz = 24 + r() * 30;
    ctx.fillStyle = rgba(mixHex(PAPER.lit, AMBER.lit, .25 + .3 * r()), .35 + .3 * r()); ctx.beginPath(); ctx.arc(cx + 3 * Math.sin(t * .8 + i), cy + 2 * Math.cos(t * .7 + i), sz, 0, TAU); ctx.fill(); }
  // petals drift down
  for (let i = 0; i < 24; i++) { const ph = (t * (.05 + r() * .05) + r()) % 1, x = 900 + r() * 900 + 60 * Math.sin(t + i), y = 300 + ph * 700; ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * ph); ctx.fillStyle = rgba(PAPER.lit, .7); ctx.beginPath(); ctx.ellipse(x, y, 6, 3.5, t * 2 + i, 0, TAU); ctx.fill(); ctx.restore(); }
  // the ground, the café table, two cups
  ctx.fillStyle = lin(ctx, 0, 860, 0, H, [[0, '#18225e'], [1, '#0a1036']]); ctx.fillRect(-W, 860, 3 * W, H); ctx.fillStyle = rgba('#8fa2d8', .3); ctx.fillRect(-W, 860, 3 * W, 2);
  ctx.fillStyle = '#2a3576'; ctx.beginPath(); ctx.ellipse(960, 690, 190, 26, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#121a4c'; ctx.fillRect(952, 690, 16, 170); ctx.fillRect(900, 852, 120, 10);
  for (const cx of [890, 1030]) { ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.moveTo(cx - 18, 650); ctx.lineTo(cx + 18, 650); ctx.lineTo(cx + 14, 684); ctx.lineTo(cx - 14, 684); ctx.closePath(); ctx.fill(); }
}

// ------------------------------------------------------------------ the bookkeeping software window (P3.19): a header, rows, one button DONE
export function softWin(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba('#03051a', .45); ctx.beginPath(); ctx.roundRect(x + 14, y + 18, w, h, 22); ctx.fill();
  ctx.fillStyle = '#e9eefb'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.fill(); ctx.fillStyle = '#c9d3ee'; ctx.beginPath(); ctx.roundRect(x, y, w, 70, [22, 22, 0, 0]); ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba('#55719f', .7); ctx.beginPath(); ctx.arc(x + 36 + i * 26, y + 35, 8, 0, TAU); ctx.fill(); }
  K.T(ctx, o.name || 'BOOKKEEPING', x + w / 2, y + 48, { size: 30, weight: 700, col: '#1b2a66', align: 'center', spacing: .18 });
  // the shoebox goes in (a small box icon), rows of matched lines
  const rows = 5, ru = clamp(o.rows ?? 1); for (let i = 0; i < rows; i++) { const k = span(ru, i / rows, (i + 1) / rows), yy = y + 110 + i * 50; ctx.fillStyle = rgba('#55719f', .25); ctx.fillRect(x + 50, yy, w - 100, 30);
    if (k > 0) { ctx.fillStyle = rgba(CYAN.deep, .75); ctx.fillRect(x + 50, yy, (w - 100) * .55 * k, 30); tick(ctx, x + w - 80, yy + 15, 26, span(k, .6, 1)); } }
  const bu = clamp(o.btn ?? 0), press = Math.sin(Math.PI * clamp(o.press ?? 0)), bw = 260, bx = x + w / 2 - bw / 2, by = y + h - 110 + 6 * press;
  ctx.fillStyle = mixHex('#8fa2d8', CYAN.deep, bu); ctx.beginPath(); ctx.roundRect(bx, by, bw, 74, 37); ctx.fill(); if (bu > 0) halo(ctx, x + w / 2, by + 37, 200, .4 * bu, CYAN.deep, CYAN.body);
  K.T(ctx, 'DONE', x + w / 2, by + 50, { size: 42, weight: 700, col: '#ffffff', align: 'center', spacing: .2 });
  ctx.restore(); return [bx, by, bw, 74];
}

// ------------------------------------------------------------------ the pier at dusk (P3.20): you with your phone, the crowded harbor behind
export function pier(ctx, t, o = {}) {
  const hz = 620; ctx.fillStyle = lin(ctx, 0, 0, 0, hz, [[0, '#0b1238'], [.55, '#2a2f78'], [.85, mixHex('#3b2f6e', AMBER.shade, .45)], [1, mixHex('#5a3c6e', AMBER.base, .35)]]); ctx.fillRect(-W, -H, 3 * W, hz + H);
  K.stars(ctx, 33, 30, t, [0, 0, W, 300], .45);
  ctx.fillStyle = lin(ctx, 0, hz, 0, H, [[0, mixHex(WATERc.base, AMBER.shade, .25)], [1, WATERc.deep]]); ctx.fillRect(-W, hz, 3 * W, H);
  const r = prng(17); ctx.strokeStyle = rgba(AMBER.lit, .12); ctx.lineWidth = 2; for (let i = 0; i < 40; i++) { const y = hz + 10 + r() * 400, x = r() * W + ((t * 8 + i * 30) % 60); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30 + r() * 50, y); ctx.stroke(); }
  // the crowded harbor behind (many dark hulls, packed)
  for (let i = 0; i < 26; i++) { const x = 60 + i * 72 + (r() - .5) * 30, y = hz + 30 + (i % 3) * 26 + r() * 10, s = .55 + (i % 3) * .12; K.hull(ctx, x + 2 * Math.sin(t * .6 + i), y + 2 * Math.sin(t * .9 + i), s, { dir: i % 2 ? 1 : -1 }); }
  // the pier: planks from the left, posts, a lamp
  ctx.fillStyle = '#0b1036'; ctx.beginPath(); ctx.moveTo(-W, 880); ctx.lineTo(1260, 880); ctx.lineTo(1300, 905); ctx.lineTo(-W, 905); ctx.closePath(); ctx.fill(); ctx.fillRect(-W, 905, 2400, 300);
  for (let x = 120; x < 1300; x += 220) ctx.fillRect(x, 905, 18, 200);
  ctx.fillStyle = rgba(AMBER.lit, .3); ctx.fillRect(-W, 880, 2260, 2);
  ctx.fillStyle = '#0a0f30'; ctx.fillRect(1180, 560, 8, 320); ctx.fillRect(1180, 560, 40, 6); ctx.fillStyle = AMBER.core; ctx.beginPath(); ctx.arc(1216, 572, 6, 0, TAU); ctx.fill(); halo(ctx, 1216, 572, 90, .55, AMBER.base, AMBER.core);
}
const WATERc = K.WATER;

// ------------------------------------------------------------------ a headline strip (bold block on cream, no readable text)
export function headline(ctx, x, y, w, u, o = {}) {
  const k = expoOut(clamp(u)); if (k <= 0) return; const h = w * .22; ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(k, k);
  ctx.fillStyle = rgba('#03051a', .4); ctx.fillRect(-w / 2 + 5, -h / 2 + 6, w, h); ctx.fillStyle = PAPER.lit; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = PAPER.ink; ctx.fillRect(-w / 2 + w * .06, -h / 2 + h * .2, w * .7, h * .26); ctx.fillStyle = rgba(PAPER.ink2, .7); ctx.fillRect(-w / 2 + w * .06, h * .1, w * .5, h * .1); ctx.fillRect(-w / 2 + w * .06, h * .28, w * .62, h * .1);
  ctx.fillStyle = STEEL.shade; ctx.fillRect(w / 2 - w * .2, -h / 2 + h * .2, w * .14, h * .6);
  ctx.restore();
}

// ------------------------------------------------------------------ the law firm from above (P3.32–P3.33): a hall, rooms, people as round top-down dots
export const PLAN = { x: 260, y: 170, w: 1400, h: 700, hallY: 470, hallH: 120 };
export const ROOMS = (() => { const out = []; for (let i = 0; i < 5; i++) { out.push([PLAN.x + 20 + i * 276, PLAN.y + 20, 256, PLAN.hallY - PLAN.y - 30]); out.push([PLAN.x + 20 + i * 276, PLAN.hallY + PLAN.hallH + 10, 256, PLAN.y + PLAN.h - PLAN.hallY - PLAN.hallH - 30]); } return out; })();
export function floorPlan(ctx, t, o = {}) {
  const { x, y, w, h, hallY, hallH } = PLAN, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba('#03051a', .5); ctx.fillRect(x + 16, y + 20, w, h);
  ctx.fillStyle = '#16205a'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#1e2a6c'; ctx.fillRect(x, hallY, w, hallH);
  ctx.fillStyle = rgba('#8fa2d8', .12); for (let i = 0; i < 14; i++) ctx.fillRect(x + 40 + i * 100, hallY + hallH / 2 - 2, 50, 4);   // hall runner
  ROOMS.forEach(([rx, ry, rw, rh], i) => { const L = clamp((o.light || [])[i] ?? 0), col = (o.roomCol || [])[i] || AMBER.lit; ctx.fillStyle = mixHex('#121a4c', col, .25 * L); ctx.fillRect(rx, ry, rw, rh);
    if (L > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, rx + rw / 2, ry + rh / 2, rw * .7, [[0, rgba(col, .25 * L)], [1, rgba(col, 0)]]); ctx.fillRect(rx, ry, rw, rh); ctx.restore(); }
    ctx.fillStyle = '#26306c'; ctx.fillRect(rx + rw * .25, ry + rh * .4, rw * .5, rh * .22);   // a desk
    // doors to the hall (gaps in the wall)
  });
  ctx.strokeStyle = '#3a4a8e'; ctx.lineWidth = 8; ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { const xx = x + 20 + i * 276; ctx.beginPath(); ctx.moveTo(xx - 10, y); ctx.lineTo(xx - 10, hallY); ctx.moveTo(xx - 10, hallY + hallH); ctx.lineTo(xx - 10, y + h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(xx - 10, hallY); ctx.lineTo(xx + 80, hallY); ctx.moveTo(xx + 170, hallY); ctx.lineTo(xx + 266, hallY); ctx.moveTo(xx - 10, hallY + hallH); ctx.lineTo(xx + 80, hallY + hallH); ctx.moveTo(xx + 170, hallY + hallH); ctx.lineTo(xx + 266, hallY + hallH); ctx.stroke(); }
  ctx.restore();
}
// a person seen from above: a round head on an oval of shoulders (amber = Legora's people, steel = the lawyers)
export function topPerson(ctx, x, y, s, col, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba('#03051a', .4); ctx.beginPath(); ctx.ellipse(4 * s, 6 * s, 30 * s, 18 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = mixHex(col, '#000', .35); ctx.beginPath(); ctx.ellipse(0, 0, 30 * s, 17 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -2 * s, 13 * s, 0, TAU); ctx.fill();
  if (o.glow) halo(ctx, 0, 0, 70 * s, .5 * o.glow, col === STEEL.lit ? STEEL.shade : AMBER.base, col);
  ctx.restore();
}

// ------------------------------------------------------------------ the $1 / $6 chart (P3.37–P3.42): blocks of light on one ground
export const DOLLAR = { gy: 940, bw: 230, bh: 104, x1: 700, x6: 1130 };   // ground y, block w/h, x of the $1 bar, x of the six
export function block(ctx, x, y, w, h, col, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const deep = col === CYAN.body ? CYAN.deep : GOLD.shade;
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, mixHex(col, '#ffffff', .15)], [.6, col], [1, mixHex(deep, col, .5)]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
  ctx.fillStyle = rgba('#ffffff', .25); ctx.fillRect(x + 6, y + 4, w - 12, 3);
  ctx.restore();
}
// resultCard: a block that has turned into a result (icon + optional caps label on the left)
export function resultIcon(ctx, kind, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#2a1c08'; ctx.fillStyle = '#2a1c08'; ctx.lineWidth = 5 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (kind === 'roof') { ctx.beginPath(); ctx.moveTo(-40 * s, 8 * s); ctx.lineTo(0, -24 * s); ctx.lineTo(40 * s, 8 * s); ctx.stroke(); ctx.strokeRect(-28 * s, 8 * s, 56 * s, 22 * s); }
  else if (kind === 'book') { ctx.strokeRect(-30 * s, -24 * s, 60 * s, 50 * s); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-20 * s, (-12 + i * 12) * s); ctx.lineTo(8 * s, (-12 + i * 12) * s); ctx.stroke(); } }
  else K.tradeIcon(ctx, kind, 0, 0, s * 1.1, '#2a1c08');
  ctx.restore();
}
