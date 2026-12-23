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
export const slit = (y, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const e = quartIO(clamp(u)); dB(ctx);
  ctx.save(); ctx.translate(0, -e * (y + 60)); ctx.beginPath(); ctx.rect(-W, -H, 3 * W, y + H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(0, e * (H - y + 60)); ctx.beginPath(); ctx.rect(-W, y, 3 * W, 2 * H); ctx.clip(); dA(ctx); ctx.restore();
  const k = Math.sin(Math.PI * clamp(u)), col = o.col || GOLD.core; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, 0, y - 30, 0, y + 30, [[0, rgba(col, 0)], [.5, rgba(col, .5 * k)], [1, rgba(col, 0)]]); ctx.fillRect(0, y - 30, W, 60); ctx.restore();
  if (o.over) o.over(ctx, e, t);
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
  for (let i = 0; i < 26; i++) { const x = 60 + i * 72 + (r() - .5) * 30, y = hz + 30 + (i % 3) * 26 + r() * 10, s = .55 + (i % 3) * .12; if (o.crowdX != null && x > o.crowdX) continue; K.hull(ctx, x + 2 * Math.sin(t * .6 + i), y + 2 * Math.sin(t * .9 + i), s, { dir: i % 2 ? 1 : -1 }); }
  // round 2: the open water ahead (right): dark openings nobody has written about yet, each with a faint gold rim that breathes
  if ((o.open ?? 0) > 0) { const q = prng(23); for (let i = 0; i < 9; i++) { const x = (o.crowdX ?? 1100) + 120 + q() * 1000, y = hz + 40 + q() * 200, rr = 40 + q() * 50, k = o.open * (.6 + .4 * Math.sin(t * 1.3 + i));
    ctx.save(); ctx.translate(x, y); ctx.scale(1, .28); ctx.fillStyle = rgba('#050a2a', .7); ctx.beginPath(); ctx.arc(0, 0, rr, 0, TAU); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .55 * k); ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); } }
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

// =================================================================== ROUND 2 (critique 23.12.2026): new carriers and package parts
// flood(o): the water rises from the bottom edge over A; below its wavy surface lies B (seen from above, as through water); o.over(ctx, e, t, yWater)
export const flood = (o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const e = quartIO(clamp(u)), y = lerp(H + 40, -60, e), wave = (x) => y + 16 * Math.sin(x * .011 + t * 3) + 9 * Math.sin(x * .027 - t * 2);
  dA(ctx); ctx.save(); ctx.beginPath(); ctx.moveTo(-20, H + 60); for (let x = -20; x <= W + 20; x += 20) ctx.lineTo(x, wave(x)); ctx.lineTo(W + 20, H + 60); ctx.closePath(); ctx.clip();
  ctx.translate(0, (1 - e) * 120); dB(ctx); ctx.restore();
  ctx.save(); ctx.strokeStyle = rgba(K.WATER.core, .75 * Math.sin(Math.PI * clamp(u))); ctx.lineWidth = 4; ctx.beginPath(); for (let x = -20; x <= W + 20; x += 20) (x === -20 ? ctx.moveTo(x, wave(x)) : ctx.lineTo(x, wave(x))); ctx.stroke(); ctx.restore();
  if (o.over) o.over(ctx, e, t, y);
}, { lead: .5, dur: 1.2, ...o });
// lift(o): A sinks away downward (with a slight shrink, like a page lowered), B stands behind; o.over carries an object over the seam
export const lift = (o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const e = (o.ease || quartIO)(clamp(u)); ctx.save(); ctx.beginPath(); ctx.rect(-20, -20, W + 40, H * e + 24); ctx.clip(); dB(ctx); ctx.restore();
  ctx.save(); const s = 1 - .06 * e; ctx.translate(W / 2, H * (1 + .02) * e + H / 2); ctx.scale(s, s); ctx.translate(-W / 2, -H / 2); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.fillStyle = lin(ctx, 0, H * e - 40, 0, H * e + 10, [[0, rgba(P.night0, 0)], [1, rgba(P.night0, .55 * Math.sin(Math.PI * clamp(u)))]]); ctx.fillRect(0, H * e - 40, W, 50); ctx.restore();
  if (o.over) o.over(ctx, e, t);
}, { lead: .5, dur: 1.15, ...o });
// petals(o): snow flakes of A turn into blossom petals; B (spring) opens inside the growing petals, a drift from left to right
export const petals = (o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  dA(ctx); const r = prng(o.seed ?? 12), n = 120, pts = [];
  for (let i = 0; i < n; i++) { const x = r() * (W + 400) - 200, y = r() * (H + 200) - 100, d = (x + 200) / (W + 400) * .55 + r() * .15, k = sineIO(span(u, d, d + .45)); pts.push([x + 160 * k + 30 * Math.sin(t + i), y + 60 * k, k, r()]); }
  ctx.save(); ctx.beginPath(); for (const [x, y, k] of pts) if (k > 0) { const R = 10 + 260 * k * k; ctx.moveTo(x + R, y); ctx.arc(x, y, R, 0, TAU); } ctx.clip(); dB(ctx); ctx.restore();
  for (const [x, y, k, q] of pts) { const m = Math.sin(Math.PI * k); if (m <= .02) continue; ctx.save(); ctx.globalAlpha *= m; ctx.fillStyle = mixHex('#eef2ff', mixHex(PAPER.lit, AMBER.lit, .35), clamp(k * 1.6));
    ctx.translate(x, y); ctx.rotate(t * 2 + q * 6); ctx.beginPath(); ctx.ellipse(0, 0, lerp(4, 11, k), lerp(4, 6, k), 0, 0, TAU); ctx.fill(); ctx.restore(); }
}, { lead: .55, dur: 1.3, ...o });
// splitOpen(fromPt, o): a cream line falls out of a point of A (the edge of the ? box) to the full height at x = fromPt[0]; B opens out of that
// line, its two halves sliding apart from it (the split screen of B is born on the line)
export const splitOpen = (fromPt, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const [x0, y0] = typeof fromPt === 'function' ? fromPt(t) : fromPt, x = o.x ?? 960, fall = expoIn(span(u, 0, .38)), open = quartIO(span(u, .32, 1));
  dA(ctx);
  if (open > 0) { const hw = (W / 2 + 40) * open; ctx.save(); ctx.beginPath(); ctx.rect(x - hw, -20, hw * 2, H + 40); ctx.clip(); dB(ctx); ctx.restore(); }
  const top = lerp(y0, -20, span(u, .2, .5)), bot = lerp(y0, H + 20, fall), lx = lerp(x0, x, sineIO(span(u, 0, .4)));
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, lx - 26, 0, lx + 26, 0, [[0, rgba(GOLD.core, 0)], [.5, rgba(GOLD.core, .5 * (1 - span(u, .8, 1)))], [1, rgba(GOLD.core, 0)]]); ctx.fillRect(lx - 26, top, 52, bot - top); ctx.restore();
  ctx.fillStyle = rgba(P.cream, .9); ctx.fillRect(lx - 2, top, 4, bot - top);
}, { lead: .45, dur: 1.2, ...o });
// flip(cx, o): a card at screen x cx turns about its vertical axis; on its back lies B (A narrows to the axis, B widens out of it, a darker edge)
export const flip = (cx, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const e = quartIO(clamp(u)), ang = Math.PI * e, s = Math.cos(ang), X = typeof cx === 'function' ? cx(t) : cx, side = s >= 0;
  dB(ctx); ctx.fillStyle = rgba(P.night0, .6 * (1 - span(e, .5, 1))); ctx.fillRect(0, 0, W, H);   // round 3: the next room is already there behind the turning card, darker
  ctx.save(); ctx.translate(X, H / 2); ctx.scale(Math.max(.002, Math.abs(s)), 1 + .06 * Math.sin(ang)); ctx.translate(-X, -H / 2);
  ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); (side ? dA : dB)(ctx);
  ctx.fillStyle = rgba(P.night0, .5 * Math.sin(ang)); ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = Math.sin(ang), w0 = Math.abs(s) * W; ctx.fillStyle = lin(ctx, X - 30, 0, X + 30, 0, [[0, rgba(AMBER.lit, 0)], [.5, rgba(AMBER.lit, .35 * g)], [1, rgba(AMBER.lit, 0)]]); if (w0 < 120) ctx.fillRect(X - 30, 0, 60, H); ctx.restore();
  // around the turning card the next shot is already there, darker (the room behind the card)
}, { lead: .5, dur: 1.0, ...o });
// riseBand(y, o): B opens in a band that grows out of a horizontal line at screen y (the long amber line), up and down; amber edges
export const riseBand = (y, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const f0 = o.from ?? .05, Y = typeof y === 'function' ? y(t) : y, e = expoOut(span(u, f0, 1)), up = (Y + 40) * e, dn = (H - Y + 40) * quartIO(span(u, f0 + .1, 1));
  dA(ctx); ctx.save(); ctx.beginPath(); ctx.rect(-20, Y - up, W + 40, up + dn + 2); ctx.clip(); dB(ctx); ctx.restore();
  const k = (1 - span(u, .75, 1)) * (e > 0 ? 1 : 0); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const yy of [Y - up, Y + dn]) { ctx.fillStyle = lin(ctx, 0, yy - 14, 0, yy + 14, [[0, rgba(AMBER.lit, 0)], [.5, rgba(AMBER.core, .7 * k)], [1, rgba(AMBER.lit, 0)]]); ctx.fillRect(0, yy - 14, W, 28); } ctx.restore();
  if (o.over) o.over(ctx, u, t);
}, { lead: .5, dur: .95, ...o });

// =================================================================== ROUND 3 (critique P3 – Runde 2): carriers without a rectangular panel
const pt = (p, t) => (typeof p === 'function' ? p(t) : p);
// drain(o): the reverse of flood: the water surface sinks from the top edge to the bottom; above it lies B, A sinks with the water
export const drain = (o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const e = quartIO(clamp(u)), y = lerp(-60, H + 60, e), wave = (x) => y + 16 * Math.sin(x * .011 + t * 3) + 9 * Math.sin(x * .027 - t * 2);
  dB(ctx); ctx.save(); ctx.beginPath(); ctx.moveTo(-20, H + 200); for (let x = -20; x <= W + 20; x += 20) ctx.lineTo(x, wave(x)); ctx.lineTo(W + 20, H + 200); ctx.closePath(); ctx.clip(); ctx.translate(0, e * 140); dA(ctx); ctx.restore();
  ctx.save(); ctx.strokeStyle = rgba(K.WATER.core, .8 * Math.sin(Math.PI * clamp(u))); ctx.lineWidth = 4; ctx.beginPath(); for (let x = -20; x <= W + 20; x += 20) (x === -20 ? ctx.moveTo(x, wave(x)) : ctx.lineTo(x, wave(x))); ctx.stroke(); ctx.restore();
  if (o.over) o.over(ctx, e, t, y);
}, { lead: .5, dur: 1.2, ...o });
// tiles(p, o): B flips in as a grid of tiles, in a wave outward from point p (a button lands, the interface builds itself); o.col rims
export const tiles = (p, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const [px, py] = pt(p, t), n = o.n ?? 120, cols = Math.ceil(W / n), rows = Math.ceil(H / n), dmax = Math.hypot(Math.max(px, W - px), Math.max(py, H - py)), s0 = o.start ?? .3;
  dA(ctx); const live = []; ctx.save(); ctx.beginPath();
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const cx = i * n + n / 2, cy = j * n + n / 2, d = s0 + Math.hypot(cx - px, cy - py) / dmax * (1 - s0 - .3), k = sineIO(span(u, d, d + .3)); if (k <= 0) continue;
    const hw = (n / 2 + 1) * k, hh = n / 2 + 1; ctx.rect(cx - hw, cy - hh, hw * 2, hh * 2); if (k < 1) live.push([cx, cy, hw, hh, k]); }
  ctx.clip(); dB(ctx); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 2; for (const [cx, cy, hw, hh, k] of live) { ctx.strokeStyle = rgba(o.col || CYAN.body, .55 * Math.sin(Math.PI * k)); ctx.strokeRect(cx - hw, cy - hh, hw * 2, hh * 2); } ctx.restore();
  if (o.over) o.over(ctx, u, t);
}, { lead: .5, dur: 1.2, ...o });
// spread(p, o): B spreads out of point p as a bubbling blot of light (many drops that open in order of distance), o.col the light's colour
export const spread = (p, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const [px, py] = pt(p, t), r = prng(o.seed ?? 21), N = 110, s0 = o.start ?? .35, dmax = Math.hypot(Math.max(px, W - px), Math.max(py, H - py)), drops = [[px, py, s0]];
  for (let i = 0; i < N; i++) { const x = r() * (W + 200) - 100, y = r() * (H + 200) - 100; drops.push([x, y, s0 + Math.hypot(x - px, y - py) / dmax * (1 - s0 - .3) + r() * .05]); }
  dA(ctx); ctx.save(); ctx.beginPath(); const rims = [];
  drops.forEach(([x, y, d], i) => { const k = span(u, d, d + .3); if (k <= 0) return; const R = (i === 0 ? 30 + 300 * k * k : 8 + 330 * k * k); ctx.moveTo(x + R, y); ctx.arc(x, y, R, 0, TAU); if (k < 1) rims.push([x, y, R, k]); });
  ctx.clip(); dB(ctx); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 3; for (const [x, y, R, k] of rims) { if (k > .6) continue; ctx.strokeStyle = rgba(o.col || GOLD.lit, .3 * Math.sin(Math.PI * k / .6)); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.stroke(); } ctx.restore();
  if (o.over) o.over(ctx, u, t);
}, { lead: .5, dur: 1.2, ...o });
// beam(p, o): a beam of light falls from point p (the ? box); B lies in the cone of light, which widens until it fills the frame
export const beam = (p, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const [px, py] = pt(p, t), fall = expoIn(span(u, 0, .3)), wide = quartIO(span(u, .22, 1)), bot = lerp(py, H + 60, fall), ay = lerp(py, -H * 1.6, quartIO(span(u, .55, 1))), hw = lerp(18, W * 1.6, wide), tx = o.toX ?? px;
  const bx = lerp(px, tx, sineIO(span(u, .1, .6)));
  dA(ctx); ctx.save(); ctx.beginPath(); ctx.moveTo(px - 6, ay); ctx.lineTo(px + 6, ay); ctx.lineTo(bx + hw, bot); ctx.lineTo(bx - hw, bot); ctx.closePath(); ctx.clip(); dB(ctx);
  ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, ay, 0, bot, [[0, rgba(GOLD.core, .45 * (1 - wide))], [1, rgba(GOLD.lit, .08 * (1 - wide))]]); ctx.fillRect(-W, Math.min(ay, py) - 10, 3 * W, bot - Math.min(ay, py) + 20); ctx.restore();
  const k = 1 - span(u, .7, 1); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.core, .7 * k); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px, ay); ctx.lineTo(bx - hw, bot); ctx.moveTo(px, ay); ctx.lineTo(bx + hw, bot); ctx.stroke(); ctx.restore();
}, { lead: .45, dur: 1.2, ...o });
// shapeGrow(polyFn, anchorFn, o): B opens inside a shape of A (a flag's pennant) that grows about its anchor, while the anchor glides to the
// matching point of B (toFn); A is pushed a little toward the anchor (a fly-through into the shape)
export const shapeGrow = (polyFn, fromFn, toFn, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const e = quartIO(clamp(u)), [ax, ay] = pt(fromFn, t), [bx, by] = pt(toFn, t), poly = polyFn(t), s = Math.exp(lerp(0, Math.log(o.smax ?? 60), e)), mx = lerp(ax, bx, sineIO(e)), my = lerp(ay, by, sineIO(e));
  const zA = 1 + .5 * e; ctx.save(); ctx.transform(zA, 0, 0, zA, ax - ax * zA, ay - ay * zA); dA(ctx); ctx.restore();
  const P = poly.map(([x, y]) => [mx + (x - ax) * s, my + (y - ay) * s]);
  ctx.save(); ctx.beginPath(); P.forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q))); ctx.closePath(); ctx.clip(); const kB = lerp(1.25, 1, smooth(span(e, .2, 1))); ctx.translate(bx, by); ctx.scale(kB, kB); ctx.translate(-bx, -by); dB(ctx); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(o.col || GOLD.lit, .8 * (1 - e)); ctx.lineWidth = 4; ctx.beginPath(); P.forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q))); ctx.closePath(); ctx.stroke(); ctx.restore();
  if (o.over) o.over(ctx, u, t);
}, { lead: .5, dur: 1.2, ...o });

// ------------------------------------------------------------------ the snowy town (P3.16), seen from above at an angle: rows of houses with
// pitched roofs and snow on the ridges, two windows each; rows further back are smaller and darker (4 depth rows). SNOWTOWN.wins[i] = [x, y, house]
export const SNOWTOWN = (() => { const houses = [], wins = [], r = prng(313);
  const rows = [[300, .55, 14, 150], [460, .72, 11, 200], [650, .88, 9, 250], [880, 1.06, 8, 300]];   // y of the facade foot, scale, houses, spacing
  rows.forEach(([gy, s, n, dx], ri) => { const x0 = 960 - (n - 1) * dx / 2 + (ri % 2 ? dx * .3 : 0); for (let i = 0; i < n; i++) { const x = x0 + i * dx + (r() - .5) * dx * .15, w = dx * (.72 + .14 * r()), h = 150 * s * (.8 + .4 * r());
    const hi = houses.length; houses.push({ x, gy, w, h, s, row: ri, roof: 70 * s * (.8 + .4 * r()) }); for (let k = 0; k < 2; k++) wins.push([x + (k ? .22 : -.22) * w, gy - h * .55, hi]); } });
  return { houses, wins, you: wins.findIndex(([x, y, hi]) => houses[hi].row === 2 && Math.abs(x - 900) < 140) }; })();
export function snowTown(ctx, t, o = {}) {
  const sky = o.sky ?? 1; ctx.fillStyle = lin(ctx, 0, -600, 0, 1200, [[0, '#060a26'], [.5, '#1a2560'], [1, '#2a3676']]); ctx.fillRect(-W * 2, -H * 2, W * 5, H * 5);
  K.stars(ctx, 91, 40, t, [-400, -500, W + 800, 600], .4 * sky);
  const { houses, wins } = SNOWTOWN, lit = o.lit || (() => null);
  houses.forEach((hs, hi) => { const { x, gy, w, h, s, row, roof } = hs, dk = [.55, .4, .25, .1][row];
    // ground (snow) strip behind this row
    ctx.fillStyle = mixHex('#c9d3f0', '#1a2560', .45 + .1 * row); if (hi === houses.findIndex((q) => q.row === row)) { ctx.fillRect(-W * 2, gy - 6, W * 5, 260); }
    ctx.fillStyle = mixHex('#26316e', '#0d1340', dk); ctx.fillRect(x - w / 2, gy - h, w, h);   // facade
    ctx.fillStyle = mixHex('#1b2560', '#0a0f33', dk); ctx.beginPath(); ctx.moveTo(x - w / 2 - 12 * s, gy - h); ctx.lineTo(x, gy - h - roof); ctx.lineTo(x + w / 2 + 12 * s, gy - h); ctx.closePath(); ctx.fill();   // roof
    ctx.fillStyle = mixHex('#eef2ff', '#6f7fb8', dk * .8); ctx.beginPath(); ctx.moveTo(x - w / 2 - 12 * s, gy - h); ctx.lineTo(x, gy - h - roof); ctx.lineTo(x + w / 2 + 12 * s, gy - h); ctx.lineTo(x + w / 2 + 4 * s, gy - h + 7 * s); ctx.lineTo(x, gy - h - roof + 16 * s); ctx.lineTo(x - w / 2 - 4 * s, gy - h + 7 * s); ctx.closePath(); ctx.fill();   // snow on the roof
    ctx.fillStyle = mixHex('#eef2ff', '#6f7fb8', dk); ctx.fillRect(x - w / 2, gy - 8 * s, w, 8 * s);   // snow at the foot
  });
  wins.forEach(([x, y, hi], i) => { const s = houses[hi].s, ww = 34 * s, hh = 40 * s, L = lit(i, x, y); ctx.fillStyle = '#0a0f33'; ctx.fillRect(x - ww / 2 - 3, y - hh / 2 - 3, ww + 6, hh + 6);
    if (!L) { ctx.fillStyle = rgba(AMBER.lit, .14); ctx.fillRect(x - ww / 2, y - hh / 2, ww, hh); return; }
    const [kind, u] = L, k = clamp(u ?? 1), col = kind === 'cyan' ? CYAN.body : GOLD.lit; ctx.fillStyle = mixHex('#2a2a44', col, k); ctx.fillRect(x - ww / 2, y - hh / 2, ww, hh); if (k > 0) halo(ctx, x, y, 60 * s * (kind === 'gold' ? 1.8 : 1), .5 * k, kind === 'cyan' ? CYAN.deep : GOLD.base, col);
    ctx.fillStyle = rgba('#0a0f33', .7); ctx.fillRect(x - 1.5 * s, y - hh / 2, 3 * s, hh); ctx.fillRect(x - ww / 2, y - 1.5 * s, ww, 3 * s); });
}
// two planes of snow: far flakes (small, sharp) and near flakes (big, soft), screen space
export function snow2(ctx, t, a = 1) { if (a <= 0) return; const r = prng(78); ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 160; i++) { const near = i < 26, sp = near ? 90 + r() * 60 : 30 + r() * 40, x0 = r() * 2200 - 140, ph = r() * 1200, y = ((ph + t * sp) % 1240) - 80, x = x0 + (near ? 40 : 16) * Math.sin(t * .6 + i), R = near ? 6 + r() * 7 : 1.2 + r() * 2.2;
    if (near) { ctx.fillStyle = rad(ctx, x, y, R * 2.2, [[0, rgba('#eef2ff', .55)], [1, rgba('#eef2ff', 0)]]); ctx.fillRect(x - R * 2.2, y - R * 2.2, R * 4.4, R * 4.4); }
    else { ctx.fillStyle = rgba('#eef2ff', .45 + .4 * r()); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill(); } }
  ctx.restore(); }

// ------------------------------------------------------------------ the $1 / $6 tower, round 2 (bigger: six blocks reach y ≈ 140 at z 1)
export const D2 = { gy: 965, bw: 300, bh: 128, gap: 7, x1: 560, x6: 1180 };
export const blockY2 = (i) => D2.gy - (i + 1) * D2.bh - i * D2.gap;
// box3(ctx, x, y, w, h, d, ang, col): a block seen at an orbit angle ang (0 = front only; π/2 = its side faces you); front + side face
export function box3(ctx, cx, y, w, h, ang, col, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const fw = w * Math.cos(ang), sw = w * .55 * Math.sin(ang), deep = col === CYAN.body ? CYAN.deep : GOLD.shade;
  const left = cx - (fw + sw) / 2;
  if (sw > 1) { ctx.fillStyle = lin(ctx, left + fw, y, left + fw + sw, y + h, [[0, mixHex(deep, col, .55)], [1, mixHex(deep, '#000', .15)]]); ctx.beginPath(); ctx.roundRect(left + fw - 2, y, sw + 2, h, 6); ctx.fill(); }
  if (fw > 1) { ctx.fillStyle = lin(ctx, left, y, left + fw, y + h, [[0, mixHex(col, '#ffffff', .15)], [.6, col], [1, mixHex(deep, col, .5)]]); ctx.beginPath(); ctx.roundRect(left, y, fw, h, 8); ctx.fill(); ctx.fillStyle = rgba('#ffffff', .25); ctx.fillRect(left + 6, y + 4, Math.max(0, fw - 12), 3); }
  ctx.restore(); return [left, left + fw + sw];
}
// a cream result card (≥ 420 px wide): 'roof' = a drawn roof with rain running over it, the room under it dry; 'books' = a ledger, a tick
export function resultCard(ctx, kind, x, y, w, h, u, t, o = {}) {
  const k = clamp(u); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 3) * (o.a ?? 1);
  ctx.fillStyle = rgba('#03051a', .45); ctx.beginPath(); ctx.roundRect(x + 12, y + 16, w, h, 18); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.base, .8); ctx.lineWidth = 4; ctx.stroke();
  const cx = x + w / 2, ink = PAPER.ink;
  if (kind === 'roof') { const ry = y + h * .42, rw = w * .62, rh = h * .26;
    // rain: streaks falling onto the roof and running off its edges
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.clip(); const r = prng(9); ctx.strokeStyle = rgba(STEEL.shade, .7); ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 26; i++) { const xx = x + 20 + r() * (w - 40), sp = 420 + r() * 200, ph = r(), yy = y + ((ph * 400 + t * sp) % (h * .5)); const roofY = ry - rh * (1 - Math.abs(xx - cx) / (rw / 2)); if (Math.abs(xx - cx) < rw / 2 && yy > roofY - 4) continue; ctx.beginPath(); ctx.moveTo(xx - 4, yy - 18); ctx.lineTo(xx, yy); ctx.stroke(); }
    // run-off drips at the eaves
    for (const sx of [-1, 1]) { const ex = cx + sx * (rw / 2 + 8), ph = (t * 1.6 + (sx > 0 ? .5 : 0)) % 1; ctx.fillStyle = rgba(STEEL.shade, .8 * (1 - ph)); ctx.beginPath(); ctx.ellipse(ex, ry + 6 + ph * h * .4, 4, 7, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.fillStyle = ink; ctx.beginPath(); ctx.moveTo(cx - rw / 2 - 14, ry + 6); ctx.lineTo(cx, ry - rh); ctx.lineTo(cx + rw / 2 + 14, ry + 6); ctx.lineTo(cx + rw / 2 + 2, ry + 18); ctx.lineTo(cx, ry - rh + 18); ctx.lineTo(cx - rw / 2 - 2, ry + 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mixHex(PAPER.body, AMBER.lit, .35); ctx.fillRect(cx - rw * .42, ry + 18, rw * .84, h * .36);   // the dry room under it, warm
    ctx.fillStyle = rgba(AMBER.core, .9); ctx.fillRect(cx - rw * .12, ry + 40, rw * .24, h * .14);
    ctx.strokeStyle = ink; ctx.lineWidth = 5; ctx.strokeRect(cx - rw * .42, ry + 18, rw * .84, h * .36);
  } else { const lx = x + w * .14, ly = y + h * .16, lw = w * .72, lh = h * .64;
    ctx.fillStyle = mixHex(PAPER.lit, '#ffffff', .4); ctx.fillRect(lx, ly, lw, lh); ctx.strokeStyle = rgba(ink, .8); ctx.lineWidth = 3; ctx.strokeRect(lx, ly, lw, lh); ctx.beginPath(); ctx.moveTo(lx + lw * .62, ly); ctx.lineTo(lx + lw * .62, ly + lh); ctx.stroke();
    for (let i = 0; i < 5; i++) { const yy = ly + 22 + i * (lh - 40) / 5; ctx.fillStyle = rgba(ink, .55); ctx.fillRect(lx + 16, yy, lw * .5 * (i % 2 ? .7 : .9), 7); ctx.fillRect(lx + lw * .66, yy, lw * .26, 7); }
    ctx.fillStyle = ink; ctx.fillRect(lx + lw * .62, ly + lh - 34, lw * .34, 4); ctx.fillRect(lx + lw * .66, ly + lh - 24, lw * .26, 9);   // the sum, double-underlined
    if ((o.tick ?? 0) > 0) K.Q.tick(ctx, lx + lw + 10, ly + lh - 30, 70, clamp(o.tick));
  }
  ctx.restore();
}

// ------------------------------------------------------------------ round 4: calendar stack (3.30 "waiting for years")
// calStack(ctx, cx, top, w, h, t, u, t0): a pad of tear-off sheets, YEARS (≥ 48 px) on the top sheet; from t0 a sheet lifts and flies off
// every 0.6 s (the years go by). u 0..1 appear (rises 30 px, fades in).
export function calStack(ctx, cx, top, w, h, t, u, t0) {
  if (u <= 0) return; const k = expoOut(clamp(u)); ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(0, 30 * (1 - k));
  const x0 = cx - w / 2, sheet = (x, y, a, txt) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba('#03051a', .4); ctx.beginPath(); ctx.roundRect(x + 6, y + 8, w, h, 12); ctx.fill();
    ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.fillStyle = '#b8432c'; ctx.beginPath(); ctx.roundRect(x, y, w, 40, [12, 12, 0, 0]); ctx.fill();
    for (let i = 0; i < 4; i++) { ctx.fillStyle = PAPER.ink2; ctx.beginPath(); ctx.arc(x + 40 + i * (w - 80) / 3, y + 6, 6, 0, TAU); ctx.fill(); }
    if (txt) K.T(ctx, 'YEARS', x + w / 2, y + 40 + (h - 40) / 2 + 20, { size: 54, weight: 700, col: PAPER.ink, align: 'center', spacing: .12 }); ctx.restore(); };
  for (let i = 3; i >= 1; i--) sheet(x0 + i * 7, top + i * 7, .9, false);
  sheet(x0, top, 1, true);
  if (t > t0) { const ph = ((t - t0) / .6) % 1, n = Math.floor((t - t0) / .6); if (n < 6) { ctx.save(); ctx.translate(cx, top); ctx.rotate(-.6 * expoOut(ph)); ctx.translate(-cx + 60 * expoOut(ph), -top - 240 * expoOut(ph)); sheet(x0, top, 1 - span(ph, .4, 1), true); ctx.restore(); } }
  ctx.restore();
}
