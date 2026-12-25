// Film 95 · B1 helpers (c02–c04) on top of lib/f95_kit.mjs. Pure functions of t, seeded randomness only, never setTransform.
import * as K from './f95_kit.mjs';
import { COAT } from './f10_editorial.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, measure, GOLD, CYAN, INK, NIGHT, STEEL, PAPER, AMBER, halo, lin, T, drift, rise } = K;
export { COAT };

// ---------------------------------------------------------------- type and camera
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1 }
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
export const zr = (r, z, fx, fy) => [fx + (r[0] - fx) * z, fy + (r[1] - fy) * z, r[2] * z, r[3] * z];
export const zp = (p, z, fx, fy) => [fx + (p[0] - fx) * z, fy + (p[1] - fy) * z];
// a slow breathing push for a whole shot
export const breathe = (t, s, amt = .04) => 1.01 + amt * sineIO(span(t, s.a - .3, s.b + .3));

// ---------------------------------------------------------------- carriers
// tiltFn(dir): the camera tilts (dir 1: B comes from below, A leaves upward; -1 the reverse); each side clipped to its frame.
// o.carrier(ctx, u) draws a travelling object on top.
export const tiltFn = (dir = 1, o = {}) => (ctx, u, dA, dB, t) => {
  const e = quartIO(u), d = -dir * H;
  ctx.save(); ctx.translate(0, d * e); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(0, -d * (1 - e)); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.carrier) o.carrier(ctx, u, t);
};
// bandCloseFn(y): A closes into a slot around the line y (the scene narrows to its band of light); B is already there behind it
// with the same gold line at y (the seam c04 → c05).
export const bandCloseFn = (y = 640) => (ctx, u, dA, dB) => {
  const e = quartIO(u), hh = lerp(H * 2.2, 0, e);
  dB(ctx);
  ctx.save(); ctx.beginPath(); ctx.rect(0, y - hh * .5, W, hh); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y - 30, 0, y + 30, [[0, rgba(GOLD.lit, 0)], [.5, rgba(GOLD.lit, .35 * Math.sin(Math.PI * u))], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(0, y - 30, W, 60); ctx.restore();
};

// ---------------------------------------------------------------- small pictures
// your hand in the yellow sleeve, reaching in from the lower right towards (x, y) (the fingertip); o { a, s (scale) }
export function yourHand(ctx, x, y, o = {}) {
  const s = o.s ?? 1, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? -.55); ctx.scale(s, s);
  ctx.fillStyle = lin(ctx, 0, 0, 0, 420, [[0, COAT.lit], [1, COAT.shade]]); ctx.beginPath(); ctx.moveTo(-40, 120); ctx.lineTo(44, 120); ctx.lineTo(70, 460); ctx.lineTo(-70, 460); ctx.closePath(); ctx.fill();
  ctx.fillStyle = COAT.deep; ctx.fillRect(-44, 112, 90, 16);
  ctx.fillStyle = mixHex(P.ind2, P.blue0, .3); ctx.beginPath(); ctx.ellipse(0, 78, 34, 44, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.roundRect(-9, -6, 18, 80, 9); ctx.fill();          // the index finger
  ctx.beginPath(); ctx.ellipse(-30, 70, 12, 26, .5, 0, 7); ctx.fill();   // thumb
  ctx.restore();
}
// a toggle switch; on 0..1
export function toggle(ctx, x, y, w, on, o = {}) {
  const h = w * .52, e = sineIO(on), col = mixHex(mixHex(NIGHT.d, STEEL.shade, .3), GOLD.base, e);
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
  ctx.fillStyle = mixHex(STEEL.lit, GOLD.core, e); ctx.beginPath(); ctx.arc(x + h / 2 + (w - h) * e, y + h / 2, h * .4, 0, 7); ctx.fill();
}
// the chat window (rebuilt, no logo): bubbles; the ad slot slides in between message 2 and 3 with ad 0..1; o { cross 0..1 (ad crossed out) }
export function chatWindow(ctx, t, x, y, w, h, o = {}) {
  const ad = clamp(o.ad ?? 0), a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 12, y + 18, w, h, 22); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, mixHex(NIGHT.c, CYAN.deep, .18)], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.fill();
  ctx.strokeStyle = rgba(CYAN.body, .4); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = rgba(CYAN.body, .18); ctx.fillRect(x, y + 64, w, 2); K.machine(ctx, x + 42, y + 33, 13, t, { think: .3 });
  T(ctx, 'ASSISTANT', x + 72, y + 41, { size: 18, weight: 600, col: INK.sub, spacing: .2 });
  const adH = 110 * sineIO(ad), bub = (bx, by, bw, bh, me, k) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.fillStyle = me ? mixHex(NIGHT.d, GOLD.shade, .35) : mixHex(NIGHT.d, CYAN.deep, .45); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 18); ctx.fill();
    ctx.fillStyle = rgba(me ? GOLD.lit : CYAN.core, .55); for (let i = 0; i < Math.floor(bh / 26); i++) ctx.fillRect(bx + 22, by + 22 + i * 26, (bw - 44) * (i % 2 ? .7 : .95), 6); ctx.restore(); };
  const k = o.msgs ?? 1;
  bub(x + w - 330, y + 96, 300, 66, true, k * 4);
  bub(x + 30, y + 186, 380, 92, false, k * 4 - 1);
  bub(x + w - 300, y + 302 + adH, 270, 66, true, k * 4 - 2);
  bub(x + 30, y + 392 + adH, 400, 92, false, k * 4 - 3);
  if (ad > 0) {   // the AD slot: a gold-edged tile that pushes the conversation apart
    const ay = y + 290, aw = w - 60, ax = x + 30 + (1 - expoOut(ad)) * (w + 40);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y + 66, w, h - 66); ctx.clip();
    ctx.fillStyle = mixHex(PAPER.body, GOLD.lit, .3); ctx.beginPath(); ctx.roundRect(ax, ay, aw, 92, 12); ctx.fill();
    ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.roundRect(ax + 18, ay + 18, 54, 26, 6); ctx.fill(); T(ctx, 'AD', ax + 45, ay + 37, { size: 16, weight: 700, col: PAPER.lit, align: 'center', spacing: .1 });
    ctx.fillStyle = rgba(PAPER.ink, .45); ctx.fillRect(ax + 90, ay + 26, aw * .5, 7); ctx.fillRect(ax + 90, ay + 50, aw * .36, 7); ctx.fillStyle = rgba(PAPER.ink2, .6); ctx.beginPath(); ctx.roundRect(ax + aw - 140, ay + 30, 112, 34, 17); ctx.fill();
    const cr = o.cross ?? 0; if (cr > 0) { ctx.strokeStyle = GOLD.core; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax - 10, ay + 46); ctx.lineTo(ax - 10 + (aw + 20) * expoOut(cr), ay + 46); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
}
// the endless feed on a phone screen (screen coords 400×820): posts scroll by, an ad tile every 3rd; scroll in px
export function feed(ctx, w, h, scroll, hi = 0) {
  const ph = 180, gap = 18, n0 = Math.floor(scroll / (ph + gap));
  for (let i = n0 - 1; i < n0 + 6; i++) {
    const y = i * (ph + gap) - scroll + 24, ad = ((i % 3) + 3) % 3 === 2; if (y > h || y + ph < 0) continue;
    ctx.fillStyle = ad ? mixHex(PAPER.body, GOLD.lit, .35 + .3 * hi) : '#1a2350'; ctx.beginPath(); ctx.roundRect(18, y, w - 36, ph, 14); ctx.fill();
    if (ad) { ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.roundRect(36, y + 20, 52, 24, 6); ctx.fill(); T(ctx, 'AD', 62, y + 38, { size: 15, weight: 700, col: PAPER.lit, align: 'center' }); ctx.fillStyle = rgba(PAPER.ink, .4); ctx.fillRect(36, y + 64, w * .6, 9); ctx.fillRect(36, y + 86, w * .4, 9); ctx.fillStyle = rgba(PAPER.ink2, .5); ctx.fillRect(36, y + 112, w - 108, 46); }
    else { ctx.fillStyle = '#2b3670'; ctx.beginPath(); ctx.arc(46, y + 34, 16, 0, 7); ctx.fill(); ctx.fillRect(74, y + 26, 140, 8); ctx.fillStyle = '#25306a'; ctx.fillRect(36, y + 62, w - 72, 100); }
  }
}
// an office door in a dark wall (one door, a call-back, never a street of doors); open 0..1 is never used: it stays shut
export function officeDoor(ctx, x, y, w, h, t, o = {}) {
  ctx.fillStyle = mixHex(NIGHT.b, P.night0, .2); ctx.fillRect(x - 24, y - 24, w + 48, h + 24);
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, mixHex(NIGHT.d, STEEL.shade, .25)], [1, NIGHT.c]]); ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = rgba(STEEL.lit, .25); ctx.lineWidth = 2; ctx.strokeRect(x + 18, y + 18, w - 36, h * .42); ctx.strokeRect(x + 18, y + h * .5, w - 36, h * .42);
  ctx.fillStyle = rgba(STEEL.lit, .6); ctx.beginPath(); ctx.arc(x + w - 30, y + h * .52, 7, 0, 7); ctx.fill();
  // light under the door, thin and cold (nobody opens)
  ctx.fillStyle = rgba(STEEL.lit, .35 + .05 * Math.sin(t)); ctx.fillRect(x + 4, y + h - 3, w - 8, 3);
}
// Australia, schematic outline (no flag): normalized points (x right, y down, 0..1)
const AUS = [[.03, .42], [.10, .33], [.20, .30], [.27, .22], [.33, .24], [.38, .14], [.45, .10], [.50, .17], [.56, .12], [.60, .20], [.66, .33], [.69, .20], [.72, .07], [.75, .06], [.77, .16], [.80, .27], [.86, .35], [.92, .47], [.97, .58], [.95, .72], [.88, .83], [.80, .91], [.72, .92], [.67, .86], [.60, .80], [.57, .72], [.52, .66], [.45, .67], [.38, .70], [.28, .72], [.18, .78], [.10, .78], [.05, .70], [.06, .58], [.02, .50]];
const TAS = [[.76, .96], [.82, .96], [.80, 1.03], [.76, 1.01]];
// draw the outline in box [x, y, w, h]; morph 0..1 from the rect [rx, ry, rw, rh] (the settings panel's frame) into the coast; draw 0..1
export function australia(ctx, x, y, w, h, t, o = {}) {
  const m = sineIO(o.morph ?? 1), r = o.from || [x, y, w, h], n = AUS.length;
  const perim = (k) => { const p = (k / n + .62) % 1, L = 2 * (r[2] + r[3]); let d = p * L; if (d < r[2]) return [r[0] + d, r[1]]; d -= r[2]; if (d < r[3]) return [r[0] + r[2], r[1] + d]; d -= r[3]; if (d < r[2]) return [r[0] + r[2] - d, r[1] + r[3]]; d -= r[2]; return [r[0], r[1] + r[3] - d]; };
  const pts = AUS.map(([px, py], k) => { const q = perim(k); return [lerp(q[0], x + px * w, m), lerp(q[1], y + py * h, m)]; });
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath();
  ctx.fillStyle = rgba(mixHex(NIGHT.d, GOLD.shade, .25), .55 * m); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke();
  if (m > .5) { ctx.globalAlpha *= span(m, .5, 1); ctx.beginPath(); TAS.forEach(([px, py], i) => (i ? ctx.lineTo(x + px * w, y + py * h) : ctx.moveTo(x + px * w, y + py * h))); ctx.closePath(); ctx.stroke(); }
  ctx.restore();
}
// a company block (steel) and a state building (columns); dim 0..1
export function companyBlock(ctx, x, y, s, dim = 0) {
  ctx.save(); ctx.globalAlpha *= 1 - .7 * dim; const col = mixHex(STEEL.base, NIGHT.d, .45 + .4 * dim);
  ctx.fillStyle = col; ctx.fillRect(x - s * .5, y - s * 1.2, s, s * 1.2); ctx.fillRect(x + s * .5, y - s * .7, s * .5, s * .7);
  ctx.fillStyle = rgba(STEEL.core, .35 * (1 - dim)); for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) ctx.fillRect(x - s * .4 + c * s * .3, y - s * 1.1 + r * s * .2, s * .16, s * .1);
  ctx.restore();
}
export function stateBuilding(ctx, x, y, s, dim = 0) {
  ctx.save(); ctx.globalAlpha *= 1 - .7 * dim; const col = mixHex(STEEL.base, NIGHT.d, .45 + .4 * dim);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - s * .8, y - s * .9); ctx.lineTo(x, y - s * 1.3); ctx.lineTo(x + s * .8, y - s * .9); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .8, y - s * .9, s * 1.6, s * .1); ctx.fillRect(x - s * .85, y - s * .1, s * 1.7, s * .1);
  for (let i = 0; i < 5; i++) ctx.fillRect(x - s * .68 + i * s * .32, y - s * .78, s * .12, s * .68);
  ctx.restore();
}
// a court building (columns) in steel, bigger
export const court = stateBuilding;
// a coin (gold disc); a = alpha
export function coin(ctx, x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = GOLD.core; ctx.lineWidth = Math.max(1, r * .15); ctx.beginPath(); ctx.arc(x, y, r * .62, 0, 7); ctx.stroke(); ctx.restore(); }
// a stream of coins along a quadratic path p0 → c → p1; u 0..1 (stream drawn so far), n coins, stop (0..1 of the path where it stops)
export function coinFlow(ctx, t, p0, c, p1, u, o = {}) {
  if (u <= 0) return; const n = o.n ?? 7, stop = o.stop ?? 1, r = o.r ?? 10;
  for (let i = 0; i < n; i++) { const p = ((t * (o.speed ?? .35) + i / n) % 1) * stop; if (p > u * stop) continue; const q = 1 - p;
    coin(ctx, q * q * p0[0] + 2 * q * p * c[0] + p * p * p1[0], q * q * p0[1] + 2 * q * p * c[1] + p * p * p1[1], r, clamp(u * 3) * Math.min(1, (stop - p) * 12, p * 12 + .2)); }
}
// the law book, open (two cream pages), on a long table edge at y; o { u 0..1 (opens), title }
export function lawBook(ctx, x, y, w, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const h = w * .36, e = expoOut(u), op = sineIO(span(u, .2, 1));
  ctx.save(); ctx.globalAlpha *= clamp(u * 3);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x, y + 6, w * .58, 16, 0, 0, 7); ctx.fill();
  ctx.fillStyle = mixHex(NIGHT.d, GOLD.shade, .4); ctx.beginPath(); ctx.roundRect(x - w * .52 * op - 8, y - h - 4 + (1 - e) * 30, w * .52 * op + w * .52 + 16, h + 14, 6); ctx.fill();
  for (const sd of [-1, 1]) { if (sd < 0 && op <= 0) continue; const pw = w * .5 * (sd < 0 ? op : 1);
    ctx.fillStyle = lin(ctx, x, 0, x + sd * pw, 0, [[0, PAPER.edge], [.12, PAPER.body], [1, PAPER.lit]]); ctx.beginPath(); ctx.moveTo(x, y - h + 8 + (1 - e) * 30); ctx.quadraticCurveTo(x + sd * pw * .5, y - h - 6 + (1 - e) * 30, x + sd * pw, y - h + (1 - e) * 30); ctx.lineTo(x + sd * pw, y + (1 - e) * 30); ctx.quadraticCurveTo(x + sd * pw * .5, y - 10 + (1 - e) * 30, x, y + 4 + (1 - e) * 30); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(PAPER.ink2, .4 * op); for (let i = 0; i < 7; i++) ctx.fillRect(x + sd * pw * .12 - (sd < 0 ? pw * .76 : 0), y - h + 50 + i * h * .11 + (1 - e) * 30, pw * .76 * (i % 3 === 2 ? .6 : 1), 4); }
  if (o.title) caps(ctx, o.title, x + w * .25, y - h + 34 + (1 - e) * 30, op, { size: 18, col: PAPER.ink, align: 'center', spacing: .2 });
  ctx.restore();
}
// a long board table seen from the front with seated silhouettes; seats: [{ kind: 'rider'|'shirt'|'platform', x }]; u 0..1
export function boardTable(ctx, t, x0, x1, y, seats, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1);
  seats.forEach((s, i) => { const k = clamp(u * seats.length * .6 - i * .5 + 1); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k;
    const col = s.kind === 'rider' ? mixHex(P.ind2, P.blue0, .35) : s.kind === 'platform' ? mixHex(STEEL.shade, NIGHT.d, .3) : mixHex(P.blue2, STEEL.lit, .25);
    K.person(ctx, s.x, y + 60, s.h ?? 190, { dir: s.x < (x0 + x1) / 2 ? 1 : -1, light: 1, look: .05 * Math.sin(t * .6 + i), long: s.kind === 'shirt' && i % 2 === 0, col });
    if (s.kind === 'rider') { ctx.fillStyle = rgba(CYAN.body, .5); ctx.fillRect(s.x - 4, y - 70, 8, 12); }   // a phone light on the jacket
    ctx.restore(); });
  // what lies on the table in front of each seat: a rider's helmet (gold visor line) · a shirt's paper · a platform's laptop (steel)
  seats.forEach((s, i) => { const k = clamp(u * seats.length * .6 - i * .5 + 1); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k; const hx = s.x + (s.x < (x0 + x1) / 2 ? 34 : -34);
    if (s.kind === 'rider') { ctx.fillStyle = mixHex(P.ind2, CYAN.deep, .35); ctx.beginPath(); ctx.arc(hx, y, 26, Math.PI, 0); ctx.fill(); ctx.fillStyle = rgba(GOLD.lit, .75); ctx.fillRect(hx - 18, y - 12, 36, 4); }
    else if (s.kind === 'shirt') { ctx.fillStyle = rgba(PAPER.body, .8); ctx.fillRect(hx - 22, y - 5, 44, 5); }
    else { ctx.fillStyle = mixHex(STEEL.shade, NIGHT.d, .2); ctx.fillRect(hx - 26, y - 30, 52, 30); ctx.fillStyle = rgba(STEEL.lit, .35); ctx.fillRect(hx - 22, y - 26, 44, 22); }
    ctx.restore(); });
  ctx.fillStyle = lin(ctx, 0, y, 0, y + 200, [[0, mixHex(NIGHT.d, GOLD.shade, .3)], [.08, NIGHT.c], [1, NIGHT.a]]); ctx.fillRect(x0, y, x1 - x0, 200);
  ctx.fillStyle = rgba(GOLD.lit, .35); ctx.fillRect(x0, y, x1 - x0, 2);
  ctx.restore();
}
// a gold band of light along a line y (2.34: they organized); u 0..1 runs left → right
export function goldBand(ctx, t, y, u, o = {}) {
  if (u <= 0) return; const xe = lerp(-40, W + 40, sineIO(u));
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, 0, y - 90, 0, y + 90, [[0, rgba(GOLD.lit, 0)], [.5, rgba(GOLD.lit, .26 * (o.a ?? 1))], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(-40, y - 90, xe + 40, 180);
  ctx.restore();
  ctx.fillStyle = rgba(GOLD.core, .95 * (o.a ?? 1)); ctx.fillRect(-40, y - 2, xe + 40, 4);
  halo(ctx, xe, y, 60, .6 * (1 - span(u, .95, 1)), rgba(GOLD.lit, 1), GOLD.core);
}
// a plain labelled icon box (consumer goods: a box) and an insurance icon (an umbrella over a house)
export function boxIcon(ctx, x, y, s, u = 1) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - expoOut(u)) * 30);
  ctx.fillStyle = mixHex(GOLD.base, NIGHT.d, .25); ctx.beginPath(); ctx.moveTo(-s * .5, -s * .3); ctx.lineTo(0, -s * .55); ctx.lineTo(s * .5, -s * .3); ctx.lineTo(s * .5, s * .35); ctx.lineTo(0, s * .6); ctx.lineTo(-s * .5, s * .35); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(NIGHT.a, .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-s * .5, -s * .3); ctx.lineTo(0, -s * .05); ctx.lineTo(s * .5, -s * .3); ctx.moveTo(0, -s * .05); ctx.lineTo(0, s * .6); ctx.stroke(); ctx.restore(); }
export function insuranceIcon(ctx, x, y, s, u = 1) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - expoOut(u)) * 30);
  ctx.fillStyle = mixHex(GOLD.base, NIGHT.d, .25); ctx.beginPath(); ctx.arc(0, -s * .2, s * .6, Math.PI, 0); for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(s * .6 - (i + .5) * s * .3, -s * .3, s * .6 - (i + 1) * s * .3, -s * .2); ctx.fill();
  ctx.fillStyle = mixHex(STEEL.base, NIGHT.d, .3); ctx.fillRect(-s * .3, s * .05, s * .6, s * .45); ctx.beginPath(); ctx.moveTo(-s * .38, s * .08); ctx.lineTo(0, -s * .16); ctx.lineTo(s * .38, s * .08); ctx.closePath(); ctx.fill();
  ctx.fillStyle = mixHex(GOLD.lit, NIGHT.d, .1); ctx.fillRect(-s * .07, s * .24, s * .14, s * .26);   // the door
  ctx.restore(); return [x - s * .07, y + s * .24, s * .14, s * .26]; }
