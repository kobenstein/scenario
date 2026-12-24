// Film 116 kit, part 2: the explainer system. The hero is the worktop time axis (a counter edge with a light strip under it, linear
// seconds, semantic zoom: labels stay readable at any zoom). Also: facade graph, floor plans, cards, quote card, particles, shelves, rig.
import { W, H, C, rgba, mix, clamp, sm, eout, prng, glow, addGlow, glowLine, pool, rr, poly, circle, fillC, capsule, line, text, cap, serif, measure, withA, at, mixHex, font } from '../engine.mjs';
import { robot, person, you, disc, icon } from './kit.mjs';

export function cam(ctx, cx, cy, z, fn) { ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-cx, -cy); fn(); ctx.restore(); }

// serif text where glyphs missing in Instrument Serif (π ≈ →) are set in Inter
const NOSERIF = /[π≈→]/;
export function serifMix(ctx, s, x, y, a = 1, { size = 80, color = C.cream, align = 'left', glowA = .2 } = {}) {
  if (a <= 0 || !s) return 0;
  const runs = []; let cur = '', mode = null;
  for (const ch of s) { const m = NOSERIF.test(ch) ? 'i' : 's'; if (m !== mode && cur) { runs.push([mode, cur]); cur = ''; } mode = m; cur += ch; }
  if (cur) runs.push([mode, cur]);
  const wOf = ([m, r]) => measure(ctx, r, m === 'i' ? size * .78 : size, m === 'i' ? 'Inter' : 'Instrument Serif', 500);
  const tot = runs.reduce((q, r) => q + wOf(r), 0); let xx = align === 'center' ? x - tot / 2 : align === 'right' ? x - tot : x;
  for (const r of runs) { text(ctx, r[1], xx, y + (1 - a) * 16, { size: r[0] === 'i' ? size * .78 : size, font: r[0] === 'i' ? 'Inter' : 'Instrument Serif', weight: 500, color, alpha: a, glowA }); xx += wOf(r); }
  return tot;
}
export const fmtSec = (s) => s < 60 ? `${Math.round(s)} SEC` : s < 3600 ? `${+(s / 60).toFixed(s % 60 ? 1 : 0)} MIN` : `${+(s / 3600).toFixed(s % 3600 ? 1 : 0)} HOUR${s >= 7200 ? 'S' : ''}`;

// ---------- the worktop time axis ----------
// o: x0,x1 screen span of the viewport; s0,s1 seconds shown at x0/x1; y = front edge; fill = lit seconds (from fillFrom);
// kind 'kitchen' | 'desk' (left-end furniture); top = surface colour; tickA; labelA; strip colour col
export function axis(ctx, o) {
  const { x0 = 160, x1 = 1760, y = 640, s0 = 0, s1 = 480, fill = 0, fillFrom = 0, col = C.cyan, A = 1 } = o;
  const X = (sec) => x0 + (sec - s0) / (s1 - s0) * (x1 - x0);
  if (A <= 0) return X;
  ctx.save(); ctx.globalAlpha *= A;
  const L = Math.min(X(0), x0) - 2000, R = x1 + 2600;
  if (o.body !== false) {
    ctx.fillStyle = o.top || '#34346f'; poly(ctx, [[L, y - 30], [R, y - 30], [R, y], [L, y]]); ctx.fill();
    ctx.fillStyle = o.edge || '#5d5a98'; ctx.fillRect(L, y - 3, R - L, 10);
    ctx.fillStyle = o.face || '#1c1e52'; ctx.fillRect(L, y + 7, R - L, (o.faceH ?? 150));
    ctx.fillStyle = '#0c0d2b'; ctx.fillRect(L, y + 7, R - L, 12);   // strip groove
    if (o.cab) { const fh = o.faceH ?? 150, dw = o.cabW ?? 236; ctx.strokeStyle = rgba('#0b0d2a', .9); ctx.lineWidth = 4; for (let xx = (o.cabX0 ?? 40) - dw * 12; xx < W + dw * 6; xx += dw) { if (xx + dw < L || xx > R) continue; ctx.strokeRect(xx + 10, y + 34, dw - 20, fh - 40); ctx.fillStyle = rgba(C.creamDk, .55); rr(ctx, xx + dw / 2 - 30, y + 46, 60, 8, 4); ctx.fill(); } }
  }
  // ticks (step adapts to the zoom so labels never crowd)
  const span = Math.max(1e-6, s1 - s0), pxs = (x1 - x0) / span, steps = [1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 900, 1800, 3600, 7200, 14400];
  const step = steps.find((v) => v * pxs >= 150) || 14400, ta = (o.tickA ?? 1);
  if (ta > 0) {
    const k0 = Math.max(0, Math.floor((s0 - span * .2) / step)), k1 = Math.ceil((s1 + span * .6) / step);
    for (let k = Math.max(1, k0); k <= k1; k++) {
      const sec = k * step, xx = X(sec); if (xx < -200 || xx > W + 400) continue;
      if (o.maxSec != null && sec > o.maxSec) break;
      const a = ta * clamp((step * pxs - 110) / 60);
      line(ctx, xx, y + 22, xx, y + 40, rgba(C.muted, .9), 2, a);
      text(ctx, fmtSec(sec), xx, y + (o.labY ?? 72), { size: 24, weight: 600, color: C.muted, align: 'center', alpha: a * .9, spacing: 5 });
    }
    line(ctx, X(0), y + 20, X(0), y + 44, rgba(C.cream, .9), 3, ta);
    text(ctx, '0', X(0), y + (o.labY ?? 72), { size: 24, weight: 600, color: C.muted, align: 'center', alpha: ta * .8 });
  }
  // light strip
  if (fill > fillFrom) {
    const a = X(fillFrom), b = X(fill);
    glowLine(ctx, [[a, y + 13], [b, y + 13]], 1, { color: col, width: 5, glowW: 26, alpha: 1, head: o.head !== false });
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, y + 13, 0, y + 120); g.addColorStop(0, rgba(col, .22)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; ctx.fillRect(a, y + 13, b - a, 107); ctx.restore();
  }
  ctx.restore();
  return X;
}
// value marker on the axis: dot on the strip, stem, small caps line + big serif value
export function marker(ctx, x, y, top, big, a = 1, { col = C.cyan, h = 150, size = 64, align = 'center', dy = 0, dx = 0 } = {}) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  line(ctx, x, y + 13, x, y - h * eout(a) + dy, rgba(C.cream, .55), 2);
  addGlow(ctx, x, y + 13, 34, .9, col, col === C.amber ? C.amberLt : C.cyanWhite); fillC(ctx, x, y + 13, 7, col === C.amber ? C.amberLt : C.cyanWhite);
  const ty = y - h + dy;
  if (top) cap(ctx, top, x + dx, ty - size - 6, 1, { size: 26, color: C.muted, align, spacing: 5 });
  if (big) serifMix(ctx, big, x + dx, ty - 4, 1, { size, align });
  ctx.restore();
}
// horizontal bracket with label (×10, 8 MONTHS)
export function bracket(ctx, xa, xb, y, label, a = 1, { col = C.cream, up = true, size = 40 } = {}) {
  if (a <= 0) return; const d = up ? -1 : 1, e = eout(a);
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba(col, .8); ctx.lineWidth = 2.5; ctx.beginPath();
  const xm = (xa + xb) / 2, w = (xb - xa) * e / 2;
  ctx.moveTo(xm - w, y); ctx.lineTo(xm - w, y + 14 * d); ctx.lineTo(xm + w, y + 14 * d); ctx.lineTo(xm + w, y); ctx.moveTo(xm, y + 14 * d); ctx.lineTo(xm, y + 26 * d); ctx.stroke(); ctx.restore();
  if (label) serifMix(ctx, label, xm, up ? y - 40 : y + 70, a, { size, align: 'center' });
}
export function arrow(ctx, x0, y0, x1, y1, col = C.cream, w = 3, a = 1, head = 16, dash = null) {
  if (a <= 0) return; const ang = Math.atan2(y1 - y0, x1 - x0);
  line(ctx, x0, y0, x1 - Math.cos(ang) * head * .6, y1 - Math.sin(ang) * head * .6, col, w, a, dash);
  withA(ctx, a, () => { ctx.fillStyle = col; poly(ctx, [[x1, y1], [x1 - Math.cos(ang - .45) * head, y1 - Math.sin(ang - .45) * head], [x1 - Math.cos(ang + .45) * head, y1 - Math.sin(ang + .45) * head]]); ctx.fill(); });
}
// curved arrow around a centre (loop / flywheel)
export function arcArrow(ctx, cx, cy, r, a0, a1, col = C.cyan, w = 5, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1, a1 < a0); ctx.stroke();
  const d = a1 > a0 ? 1 : -1, hx = cx + Math.cos(a1) * r, hy = cy + Math.sin(a1) * r, tg = a1 + d * Math.PI / 2; ctx.fillStyle = col;
  poly(ctx, [[hx + Math.cos(tg) * 16, hy + Math.sin(tg) * 16], [hx + Math.cos(tg + 2.4) * 14, hy + Math.sin(tg + 2.4) * 14], [hx + Math.cos(tg - 2.4) * 14, hy + Math.sin(tg - 2.4) * 14]]); ctx.fill(); ctx.restore();
}

// ---------- facade graph: an apartment block whose windows light with adoption ----------
// lit(i, j) → 0..1 ; o.content(ctx, x, y, w, h, i, j, u) draws inside a lit window; returns window rect fn
export function facade(ctx, t, o) {
  const { x = 360, y = 820, cols = 14, rows = 6, cw = 70, ch = 64, gx = 22, gy = 26, lit = () => 0, col = '#161848' } = o;
  const bw = cols * (cw + gx) + gx, bh = rows * (ch + gy) + gy + 40;
  ctx.fillStyle = col; ctx.fillRect(x, y - bh, bw, bh); ctx.fillStyle = '#20225e'; ctx.fillRect(x - 10, y - bh - 14, bw + 20, 18);
  const rect = (i, j) => [x + gx + i * (cw + gx), y - bh + 40 + gy + j * (ch + gy), cw, ch];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const [wx, wy] = rect(i, j), u = clamp(lit(i, j));
    ctx.fillStyle = mixHex('#0d0e2e', '#ffd9a0', u * .9); ctx.fillRect(wx, wy, cw, ch);
    if (u > .02) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(C.amber, .12 * u); ctx.fillRect(wx - 10, wy - 10, cw + 20, ch + 20); ctx.restore(); if (o.content) o.content(ctx, wx, wy, cw, ch, i, j, u); }
    ctx.fillStyle = rgba('#0b0c28', .8); ctx.fillRect(wx + cw / 2 - 1.5, wy, 3, ch);
  }
  return { rect, bw, bh };
}

// ---------- floor plans (top view) ----------
// rooms: [[x,y,w,h], …] in plan units; scale sc around (ox, oy). o.items: [{k:'stove'|'sink'|'table'|'couch'|'bed'|'counter', x,y,w,h}]
export function plan(ctx, o) {
  const { ox = 0, oy = 0, sc = 1, rooms = [], items = [], wall = C.cream, A = 1, fill = '#121546' } = o;
  if (A <= 0) return (px, py) => [ox + px * sc, oy + py * sc];
  const P = (px, py) => [ox + px * sc, oy + py * sc];
  ctx.save(); ctx.globalAlpha *= A;
  for (const [rx, ry, rw, rh] of rooms) { const [a, b] = P(rx, ry); ctx.fillStyle = fill; ctx.fillRect(a, b, rw * sc, rh * sc); }
  for (const it of items) {
    const [a, b] = P(it.x, it.y), w = (it.w || 40) * sc, h = (it.h || 40) * sc; ctx.fillStyle = it.col || '#2a2d6c';
    if (it.k === 'table') { fillC(ctx, a, b, w / 2, '#2a2d6c'); }
    else if (it.k === 'stove') { ctx.fillRect(a, b, w, h); for (let k = 0; k < 4; k++) { ctx.strokeStyle = rgba(C.cream, .6); ctx.lineWidth = 2; circle(ctx, a + w * (.3 + .4 * (k % 2)), b + h * (.3 + .4 * (k >> 1)), Math.min(w, h) * .13); ctx.stroke(); } }
    else if (it.k === 'sink') { ctx.fillRect(a, b, w, h); ctx.strokeStyle = rgba(C.cyanWhite, .5); ctx.lineWidth = 2; rr(ctx, a + w * .15, b + h * .15, w * .7, h * .7, 6); ctx.stroke(); }
    else if (it.k === 'lamp') { /* drawn by scene */ }
    else { rr(ctx, a, b, w, h, 4); ctx.fill(); }
  }
  ctx.strokeStyle = wall; ctx.lineWidth = Math.max(3, 6 * sc); ctx.lineJoin = 'round';
  for (const [rx, ry, rw, rh] of rooms) { const [a, b] = P(rx, ry); ctx.strokeRect(a, b, rw * sc, rh * sc); }
  if (o.gaps) { ctx.fillStyle = fill; for (const [gx0, gy0, gw, gh] of o.gaps) { const [a, b] = P(gx0, gy0); ctx.fillRect(a - 3, b - 3, gw * sc + 6, gh * sc + 6); } }
  ctx.restore();
  return P;
}
// robot seen from above (plan icon)
export function robotTop(ctx, x, y, s = 1, ang = 0, a = 1) {
  withA(ctx, a, () => at(ctx, x, y, s, ang, () => { ctx.fillStyle = C.robo; ctx.beginPath(); ctx.ellipse(0, 0, 34, 20, 0, 0, 7); ctx.fill(); fillC(ctx, 0, 0, 15, C.roboSh); fillC(ctx, 10, 0, 5, C.cyan); addGlow(ctx, 10, 0, 20, .5); }));
}
// dashed route along points, revealed to fraction u, with a moving head
export function route(ctx, pts, u, { col = C.cream, w = 4, dash = [14, 12], a = 1, head = true } = {}) {
  if (u <= 0 || a <= 0) return null;
  let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
  let want = L * clamp(u), hx = pts[0][0], hy = pts[0][1];
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) { if (want >= seg[i - 1]) { ctx.lineTo(pts[i][0], pts[i][1]); want -= seg[i - 1]; hx = pts[i][0]; hy = pts[i][1]; } else { const f = want / seg[i - 1]; hx = mix(pts[i - 1][0], pts[i][0], f); hy = mix(pts[i - 1][1], pts[i][1], f); ctx.lineTo(hx, hy); break; } }
  ctx.stroke(); ctx.restore();
  if (head) { addGlow(ctx, hx, hy, 22, .8 * a, col === C.cream ? C.gold : col, C.goldCore); }
  return [hx, hy];
}

// ---------- paper card (cream, hand-cut edge, no drop shadow) ----------
export function card(ctx, x, y, w, h, rot, a, fn, { col = C.cream, seed = 1 } = {}) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  const r = prng(seed), pts = []; const n = 22;
  for (let i = 0; i < n; i++) { const u = i / n, e = u * 4, side = Math.floor(e), f = e - side; const p = [[-w / 2 + f * w, -h / 2], [w / 2, -h / 2 + f * h], [w / 2 - f * w, h / 2], [-w / 2, h / 2 - f * h]][side]; pts.push([p[0] + (r() - .5) * 2.5, p[1] + (r() - .5) * 2.5]); }
  poly(ctx, pts); ctx.fillStyle = col; ctx.fill();
  ctx.fillStyle = rgba(C.creamSh, .35); poly(ctx, [[-w / 2, h / 2 - 10], [w / 2, h / 2 - 10], [w / 2, h / 2], [-w / 2, h / 2]]); ctx.fill();
  if (fn) fn();
  ctx.restore();
}

// ---------- quote card (fallback for interview clips, and Wozniak) ----------
// lines: wrapped quote lines; prog 0..1 spoken share (words turn from muted to cream); src = source line
export function wrap(ctx, s, maxW, size, f = 'Instrument Serif') { const ws = s.split(/\s+/), out = []; let cur = ''; for (const w of ws) { const tst = cur ? cur + ' ' + w : w; if (measure(ctx, tst, size, f) > maxW && cur) { out.push(cur); cur = w; } else cur = tst; } if (cur) out.push(cur); return out; }
export function quoteCard(ctx, t, o) {
  const { a = 1, quote = '', src = '', prog = 1, size = 70, y0 = 300, x = 250, maxW = 1420 } = o;
  if (a <= 0) return;
  const lines = wrap(ctx, quote, maxW, size), nW = quote.split(/\s+/).length; let wi = 0;
  ctx.save(); ctx.globalAlpha *= a;
  serif(ctx, '“', x - 90, y0 + 40, 1, { size: 220, color: C.amber, glowA: .3 });
  lines.forEach((ln, li) => {
    const la = eout(clamp((a * 1.6) - li * .12)); let xx = x;
    for (const w of ln.split(' ')) {
      const spoken = wi / nW < prog; const col = spoken ? C.cream : rgba(C.cream, .42);
      text(ctx, w, xx, y0 + li * size * 1.22 + (1 - la) * 20, { size, font: 'Instrument Serif', color: col, alpha: la, glowA: spoken ? .18 : 0 });
      xx += measure(ctx, w + ' ', size, 'Instrument Serif'); wi++;
    }
  });
  const yy = y0 + lines.length * size * 1.22 + 40;
  ctx.fillStyle = rgba(C.amber, .9); ctx.fillRect(x, yy - 20, 5, 28);
  text(ctx, src, x + 22, yy, { size: 24, weight: 600, color: C.muted, spacing: 5 });
  ctx.restore();
}

// ---------- particles ----------
export function sparks(ctx, x, y, tau, { n = 18, seed = 1, col = C.amber, speed = 260, life = .7, g = 600, a = 1, spread = Math.PI * 2, dir = -Math.PI / 2 } = {}) {
  if (tau < 0 || tau > life * 1.6 || a <= 0) return; const r = prng(seed);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const ang = dir + (r() - .5) * spread, v = speed * (.4 + r() * .8), lf = life * (.5 + r() * .7), u = tau / lf; if (u >= 1) continue;
    const px = x + Math.cos(ang) * v * tau, py = y + Math.sin(ang) * v * tau + .5 * g * tau * tau, vx = Math.cos(ang) * v, vy = Math.sin(ang) * v + g * tau;
    ctx.strokeStyle = rgba(col === C.amber ? C.amberLt : col, a * (1 - u)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - vx * .03, py - vy * .03); ctx.stroke();
  }
  ctx.restore();
}
// a single "surprise" spark: amber star burst that pops and settles to a dot
export function spark(ctx, x, y, u, { s = 1, col = C.amber, a = 1 } = {}) {
  if (u <= 0 || a <= 0) return; const e = eout(clamp(u * 2)), pulse = Math.exp(-u * 3);
  ctx.save(); ctx.globalAlpha *= a; addGlow(ctx, x, y, 46 * s * (1 + pulse), .85, col, C.amberLt);
  ctx.strokeStyle = rgba(C.amberLt, .9); ctx.lineWidth = 3 * s; ctx.lineCap = 'round';
  for (let k = 0; k < 8; k++) { const ang = k * Math.PI / 4, r0 = 10 * s * e, r1 = (18 + 16 * pulse) * s * e; ctx.beginPath(); ctx.moveTo(x + Math.cos(ang) * r0, y + Math.sin(ang) * r0); ctx.lineTo(x + Math.cos(ang) * r1, y + Math.sin(ang) * r1); ctx.stroke(); }
  fillC(ctx, x, y, 6 * s, C.amberLt); ctx.restore();
}
export function dust(ctx, t, x0, y0, w, h, { n = 40, seed = 4, a = 1, col = C.cream } = {}) {
  const r = prng(seed); ctx.save();
  // v2: a mote that drifts out of the box no longer teleports to the other side at full alpha (a pop): it fades out over the last 8 % and back in
  for (let i = 0; i < n; i++) { const fx = (((r() * w + t * (6 + r() * 10)) % w) + w) % w, px = x0 + fx, py = y0 + r() * h + Math.sin(t * .5 + i) * 20, m = r(), edge = clamp(Math.min(fx, w - fx) / (.08 * w)); if (edge <= 0) continue; ctx.fillStyle = rgba(col, a * edge * (.15 + .35 * m) * (.6 + .4 * Math.sin(t * 1.3 + i))); ctx.fillRect(px, py, 2 + m * 2, 2 + m * 2); }
  ctx.restore();
}

// ---------- library shelves in one-point perspective ----------
// vx, vy vanishing point; depth progress d (camera dolly); fillAmt 0 (empty) .. 1 (full of pages)
export function shelves(ctx, t, { vx = 960, vy = 470, d = 0, fillAmt = 1, A = 1, seed = 2 } = {}) {
  if (A <= 0) return; ctx.save(); ctx.globalAlpha *= A;
  const r = prng(seed);
  for (let k = 14; k >= 0; k--) {   // shelf frames from far to near
    const z = ((k - d % 1) + 14) % 14 + .6, sc = 1 / z * 2.2, a = clamp(1.4 - z / 10);
    const hw = 1100 * sc, hh = 640 * sc, top = vy - hh * .62, bot = vy + hh * .55;
    for (const side of [-1, 1]) {
      const xin = vx + side * hw * .55, xout = vx + side * hw;
      ctx.fillStyle = mixHex('#0c0e2c', '#23266a', a); poly(ctx, [[xout, top - 40 * sc], [xin, top], [xin, bot], [xout, bot + 40 * sc]]); ctx.fill();
      for (let row = 0; row < 5; row++) {
        const u = (row + 1) / 6, yi = mix(top, bot, u), yo = mix(top - 40 * sc, bot + 40 * sc, u);
        ctx.strokeStyle = rgba(C.creamDk, .5 * a); ctx.lineWidth = Math.max(1, 3 * sc); ctx.beginPath(); ctx.moveTo(xout, yo); ctx.lineTo(xin, yi); ctx.stroke();
        if (fillAmt > 0) { const nb = 9; for (let b = 0; b < nb; b++) { const f = (b + .5) / nb, bx = mix(xout, xin, f), by = mix(yo, yi, f), bh = (34 + ((k * 7 + b * 3 + row) % 5) * 5) * sc * (1 - f * .4); if (((k * 13 + b * 7 + row * 5) % 10) / 10 < fillAmt) { ctx.fillStyle = rgba([C.cream, C.creamDk, C.gold, C.creamSh][(k + b + row) % 4], .85 * a); ctx.fillRect(bx - 5 * sc, by - bh, 9 * sc * (1 - f * .4), bh); } } }
      }
    }
  }
  ctx.restore();
}

// ---------- leader-arm rig (a person moves a small replica arm, the big arm mirrors) ----------
// p.op 0..1 operator present · p.ang [a1, a2] replica arm angles · p.slack 0..1 cable slack · p.chair
export function rig(ctx, x, y, s, t, p = {}) {
  const A = p.alpha ?? 1; if (A <= 0) return {};
  ctx.save(); ctx.globalAlpha *= A; ctx.translate(x, y); ctx.scale(s, s);
  // table
  ctx.fillStyle = '#2a2d6c'; ctx.fillRect(-120, -150, 240, 16); ctx.fillStyle = '#1d1f55'; ctx.fillRect(-110, -134, 14, 134); ctx.fillRect(96, -134, 14, 134);
  // replica arm
  const [a1, a2] = p.ang ?? [.6, .9];
  const bx = 30, by = -150, ex = bx + Math.sin(a1) * 70, ey = by - Math.cos(a1) * 70, hx = ex + Math.sin(a1 + a2) * 60, hy = ey - Math.cos(a1 + a2) * 60;
  ctx.fillStyle = C.roboSh; rr(ctx, bx - 22, by - 14, 44, 14, 4); ctx.fill();
  ctx.fillStyle = C.robo; capsule(ctx, bx, by - 10, ex, ey, 8); ctx.fill(); capsule(ctx, ex, ey, hx, hy, 7); ctx.fill();
  fillC(ctx, ex, ey, 7, C.joint); fillC(ctx, ex, ey, 3, C.cyan); ctx.fillStyle = C.amber; rr(ctx, hx - 8, hy - 18, 16, 22, 5); ctx.fill();
  // cable to the left
  const sl = p.slack ?? 0; ctx.strokeStyle = C.creamDk; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-120, -144);
  ctx.bezierCurveTo(-200, -144 + 140 * sl, -300, -20 + 30 * sl, -420, 0 - 2); ctx.stroke();
  // chair
  if (p.chair !== false) { ctx.fillStyle = '#23255f'; rr(ctx, 120, -100, 70, 12, 4); ctx.fill(); ctx.fillRect(176, -190, 12, 100); ctx.fillRect(128, -90, 10, 90); ctx.fillRect(172, -90, 10, 90); }
  ctx.restore();
  const op = p.op ?? 0;
  if (op > 0) person(ctx, x + 150 * s + (1 - op) * 260 * s, y, s * .95, { pose: op > .95 ? 'operate' : 'walk', ph: t * 7, face: -1, alpha: clamp(op * 1.5) });
  return { hand: { x: x + hx * s, y: y + hy * s } };
}

// ---------- video player frame ----------
export function player(ctx, x, y, w, h, t, { prog = .4, a = 1, tilt = 0, seam = 0 } = {}) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + w / 2, y + h / 2); ctx.rotate(tilt); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = '#0e1034'; rr(ctx, 0, 0, w, h, 14); ctx.fill(); ctx.strokeStyle = rgba(C.cream, .7); ctx.lineWidth = 4; rr(ctx, 0, 0, w, h, 14); ctx.stroke();
  ctx.fillStyle = rgba(C.cream, .25); ctx.fillRect(30, h - 40, w - 60, 6); ctx.fillStyle = C.amber; ctx.fillRect(30, h - 40, (w - 60) * prog, 6); fillC(ctx, 30 + (w - 60) * prog, h - 37, 9, C.amberLt);
  if (seam > 0) { ctx.strokeStyle = rgba(C.amberLt, .8 * seam); ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(w - 4, 10); ctx.lineTo(w - 4, h - 10); ctx.stroke(); }
  ctx.restore();
}
export { robot, person, you, disc, icon };
