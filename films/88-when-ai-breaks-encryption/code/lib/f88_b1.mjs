// Film 88 · builder B1 helpers (c02-c04) on top of lib/f88_kit.mjs. Pure functions of t, seeded randomness only, no setTransform.
// Parts: chain · envelope · bankSign · miniPage · lockRound (the SECOND build of old lock, also HAWK) · gateIcon (one-way gate) ·
// siteTile · digits (PRIMES p × q = N, real BigInt primes, seeded) · morphRect · calLeaf · gpuCard · ram · bigPost · field
import * as K from './f88_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, bump, rise, T, OLD, NEW, CRIM, CYAN, PAPER, INK, lin, rad } = K;

// ---- time helpers (anchors are phrases after a row start, never seconds)
export const G = (s, ph, row, nth = 0) => s.T.G(ph, nth, s.R[row] - .25);
export const on = (t, t0, d = .45, pre = .08) => span(t, t0 - pre, t0 - pre + d);
export const off = (t, t0, d = .3) => 1 - span(t, t0 - d, t0);
export const lerpRect = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
export const big2 = (ctx, segs, x, y, size, t, tin, tout, o = {}) => K.big(ctx, segs, x, y, size, on(t, tin) * (tout == null ? 1 : off(t, tout)), o);
export const caps2 = (ctx, txt, x, y, t, tin, tout, o = {}) => K.caps(ctx, txt, x, y, on(t, tin) * (tout == null ? 1 : off(t, tout)), o);

// ---- a chain of brass links from (x0, y0) to (x1, y1), grown to u, with sag
export function chain(ctx, x0, y0, x1, y1, u, o = {}) {
  u = clamp(u); if (u <= 0 || (o.a ?? 1) <= 0) return; const sag = o.sag ?? 26, n = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0 + sag) / 15));
  const pt = (f) => [lerp(x0, x1, f), lerp(y0, y1, f) + sag * 4 * f * (1 - f)];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.lineWidth = 3; ctx.strokeStyle = o.col || mixHex(OLD.base, P.night1, .25);
  for (let i = 0; i < n * u; i++) { const [ax, ay] = pt(i / n), [bx, by] = pt((i + 1) / n), ang = Math.atan2(by - ay, bx - ax); ctx.save(); ctx.translate((ax + bx) / 2, (ay + by) / 2); ctx.rotate(ang); ctx.beginPath(); ctx.ellipse(0, 0, 9.5, i % 2 ? 3 : 5.2, 0, 0, 7); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}

// ---- a sealed envelope (centre x, y; width w). o { open 0..1 (the flap lifts), letter 0..1 (the letter rises), read 0..1 (its line is readable), lockA, lockFall, rot, a }
export function envelope(ctx, t, x, y, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * .64, op = clamp(o.open ?? 0), le = clamp(o.letter ?? 0), rd = clamp(o.read ?? 0);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 12, w, h, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, PAPER.edge], [1, mixHex(PAPER.edge, PAPER.ink2, .25)]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();   // the inside back
  const fk = Math.cos(Math.PI * quartIO(op));   // the flap: 1 = closed (down), -1 = open (up, behind the letter)
  const flap = () => { ctx.fillStyle = fk > 0 ? mixHex(PAPER.lit, PAPER.edge, .35) : PAPER.edge; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(0, -h / 2 + h * .56 * fk); ctx.closePath(); ctx.fill(); };
  if (fk <= 0) flap();
  if (le > 0) {   // the letter
    const lh = h * .92, ly = lerp(-h * .42, -h * 1.2, expoOut(le)); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(-w * .42, ly, w * .84, lh, 4); ctx.fill();
    if (rd < 1) { ctx.fillStyle = rgba(PAPER.ink2, .4 * (1 - rd)); for (let i = 0; i < 3; i++) ctx.fillRect(-w * .34, ly + 22 + i * 20, w * (.68 - i * .12), 7); }
    if (rd > 0) { T(ctx, 'the code is 4471', -w * .34, ly + 40, { size: w * .092, serif: true, col: PAPER.ink, a: rd }); T(ctx, 'don’t tell anyone', -w * .34, ly + 40 + w * .11, { size: w * .092, serif: true, col: PAPER.ink, a: rd }); }
  }
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.body]]);   // the front pocket
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + 4); ctx.lineTo(0, h * .12); ctx.lineTo(w / 2, -h / 2 + 4); ctx.lineTo(w / 2, h / 2 - 6); ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - 6, h / 2); ctx.lineTo(-w / 2 + 6, h / 2); ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAPER.ink2, .35); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-w / 2, h / 2); ctx.lineTo(-w * .08, h * .02); ctx.moveTo(w / 2, h / 2); ctx.lineTo(w * .08, h * .02); ctx.stroke();
  if (fk > 0) flap();
  if ((o.lockA ?? 1) > 0) { const f = clamp(o.lockFall ?? 0); ctx.save(); ctx.translate(0, h * .04 + expoIn(f) * 420); ctx.rotate(f * 2); K.halo(ctx, 0, 0, w * .2, .5 * (1 - f)); K.lockIcon(ctx, 0, 0, w * .2, mixHex(OLD.lit, CRIM.hot, span(f, 0, .3)), span(f, 0, .25), (o.lockA ?? 1) * (1 - span(f, .75, 1))); ctx.restore(); }
  ctx.restore();
}

// ---- a bank sign (plate with a small bank front and YOUR BANK). o { tick 0..1 (the gold proof badge), tickFall, lit, rot, a }
export function bankSign(ctx, t, x, y, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * .66, lit = o.lit ?? 1;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 12, w, h, 12); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, mixHex('#22327a', P.night1, 1 - lit)], [1, mixHex('#131d52', P.night1, 1 - lit)]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 12); ctx.fill();
  ctx.strokeStyle = rgba(P.halo0, .35 + .5 * lit); ctx.lineWidth = 2.5; ctx.stroke();
  const c = mixHex(P.cream, P.blue2, (1 - lit) * .6), bw = w * .3, by = -h * .1;
  ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-bw / 2 - 6, by - h * .1); ctx.lineTo(0, by - h * .28); ctx.lineTo(bw / 2 + 6, by - h * .1); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 4; i++) ctx.fillRect(-bw / 2 + i * bw / 3 - 4, by - h * .07, 8, h * .2); ctx.fillRect(-bw / 2 - 8, by + h * .15, bw + 16, 6);
  T(ctx, 'YOUR BANK', 0, h * .36, { size: w * .085, weight: 600, col: c, align: 'center', spacing: .18 });
  const tk = clamp(o.tick ?? 0), tf = clamp(o.tickFall ?? 0);
  if (tk > 0 && tf < 1) { ctx.save(); ctx.translate(w / 2 - 6, -h / 2 + 6 + expoIn(tf) * 380); ctx.rotate(tf * 1.6); const k = back(tk); ctx.scale(k, k); ctx.globalAlpha *= 1 - span(tf, .7, 1); K.halo(ctx, 0, 0, w * .32, .6 * (1 - tf)); ctx.fillStyle = mixHex(P.core1, CRIM.hot, span(tf, 0, .3)); ctx.beginPath(); ctx.arc(0, 0, w * .12, 0, 7); ctx.fill(); K.uiCheck(ctx, 0, -1, w * .12, '#1b2a66', span(tk, .4, 1)); ctx.restore(); }
  ctx.restore();
}

// ---- the hook's fake bank page / fake update, small (kind 'page' | 'update'); pass 0..1 = the gold check it still gets
export function miniPage(ctx, t, x, y, h, kind, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = h * .56, ps = clamp(o.pass ?? 0);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(o.k ?? 1, o.k ?? 1);
  ctx.fillStyle = '#0a1030'; ctx.beginPath(); ctx.roundRect(-w / 2 - 5, -h / 2 - 5, w + 10, h + 10, 16); ctx.fill(); ctx.strokeStyle = rgba('#7f93d6', .55); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#101a48'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 11); ctx.fill();
  if (kind === 'page') { K.uiBar(ctx, -w * .4, -h * .42, w * .8, h * .09, '#2d3f8c', 1, h * .045); K.lockIcon(ctx, -w * .3, -h * .375, h * .06, P.core1); T(ctx, 'YOUR BANK', 0, -h * .16, { size: h * .075, serif: true, col: P.cream, align: 'center' }); K.uiBar(ctx, -w * .36, -h * .06, w * .72, h * .09, '#1a2760', 1, 5); K.uiBar(ctx, -w * .36, h * .07, w * .72, h * .09, '#1a2760', 1, 5); K.uiBar(ctx, -w * .36, h * .22, w * .72, h * .1, P.halo1, 1, h * .05); }
  else { T(ctx, 'UPDATE', 0, -h * .3, { size: h * .06, weight: 600, col: INK.sub, align: 'center', spacing: .16 }); K.uiBar(ctx, -w * .36, -h * .2, w * .72, h * .035, '#1c2a66', 1, 3); K.uiBar(ctx, -w * .36, -h * .2, w * .72 * (.5 + .5 * Math.sin(t * .8) ** 2), h * .035, P.halo0, 1, 3); for (let i = 0; i < 3; i++) { K.uiBar(ctx, -w * .36, -h * .06 + i * h * .1, w * .4, h * .03, rgba('#a9b2d8', .5)); K.uiCheck(ctx, w * .28, -h * .05 + i * h * .1, h * .05, P.halo0, 1); } ctx.fillStyle = P.halo0; ctx.beginPath(); ctx.arc(0, h * .32, h * .07, 0, 7); ctx.fill(); }
  T(ctx, 'FAKE', 0, h / 2 + 30, { size: 17, weight: 600, col: CRIM.hot, align: 'center', spacing: .2 });
  if (ps > 0) { ctx.save(); ctx.translate(w / 2, -h / 2); const k = back(ps); ctx.scale(k, k); K.halo(ctx, 0, 0, 60, .6); ctx.fillStyle = P.core1; ctx.beginPath(); ctx.arc(0, 0, 21, 0, 7); ctx.fill(); K.uiCheck(ctx, 0, -1, 21, '#1b2a66', span(ps, .4, 1)); ctx.restore(); }
  ctx.restore();
}

// ---- the SECOND build of lock: a round body (x, y = centre of the body, w = its diameter-ish width).
// o { kind 'old'|'new', open, lit, a, glow, curve 0..1 (an elliptic curve engraved), mark (text), crack 0..1, hole }
export function lockRound(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || w < 2) return { top: [x, y - w] };
  const k2 = o.kind === 'new' ? 1 : 0, lit = clamp(o.lit ?? 1), C = (key) => mixHex(mixHex(OLD[key], NEW[key], k2), P.night1, (1 - lit) * .72);
  const R = w * .5, r = w * .27, sw = w * .12, open = clamp(o.open ?? 0);
  ctx.save(); ctx.globalAlpha *= a;
  if (o.glow) K.halo(ctx, x, y, w * 2.5, .5 * o.glow, mixHex(P.halo0, NEW.base, k2), mixHex(P.core0, NEW.core, k2));
  ctx.save(); ctx.translate(x, y - R * .86 - w * .15 * back(open) - (o.pull ?? 0)); ctx.translate(r, w * .2); ctx.rotate(-.62 * back(span(open, .25, 1))); ctx.translate(-r, -w * .2);
  const c1 = mixHex(mixHex(OLD.sh, NEW.sh, k2), P.night1, (1 - lit) * .7), c2 = mixHex(mixHex(OLD.shShade, NEW.shShade, k2), P.night1, (1 - lit) * .7);
  ctx.lineWidth = sw; ctx.strokeStyle = lin(ctx, -r, 0, r, 0, [[0, c1], [.45, c1], [1, c2]]); ctx.beginPath(); ctx.moveTo(-r, w * .3); ctx.lineTo(-r, 0); ctx.arc(0, 0, r, Math.PI, 0); ctx.lineTo(r, w * .3); ctx.stroke(); ctx.restore();
  ctx.fillStyle = lin(ctx, x - R, y - R, x + R, y + R, [[0, C('lit')], [.5, C('base')], [1, C('shade')]]); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(C('deep'), .3); ctx.lineWidth = w * .025; ctx.beginPath(); ctx.arc(x, y, R * .82, 0, 7); ctx.stroke();
  ctx.strokeStyle = rgba(C('core'), .5 * lit); ctx.lineWidth = w * .02; ctx.beginPath(); ctx.arc(x, y, R * .93, Math.PI * 1.1, Math.PI * 1.6); ctx.stroke();
  if (o.hole !== false) { const hy = y + R * .42; ctx.fillStyle = C('deep'); ctx.beginPath(); ctx.arc(x, hy - w * .03, w * .05, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - w * .024, hy); ctx.lineTo(x + w * .024, hy); ctx.lineTo(x + w * .04, hy + w * .11); ctx.lineTo(x - w * .04, hy + w * .11); ctx.closePath(); ctx.fill(); }
  if (o.curve > 0) {   // y² = x³ − x + 1, engraved
    ctx.save(); ctx.globalAlpha *= o.curveA ?? 1; const u = clamp(o.curve), s = R * .36, cx = x - R * .08, cy = y - R * .14, N = 60; ctx.strokeStyle = rgba(C('deep'), .8); ctx.lineWidth = Math.max(2, w * .022); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const sg of [1, -1]) { ctx.beginPath(); for (let i = 0; i <= N * u; i++) { const X = -1.3247 + (1.55 + 1.3247) * i / N, Y = Math.sqrt(Math.max(0, X ** 3 - X + 1)); (i ? ctx.lineTo : ctx.moveTo).call(ctx, cx + X * s, cy - sg * Y * s); } ctx.stroke(); }
    ctx.restore();
  }
  if (o.mark) T(ctx, o.mark, x, y - R * .02 + (o.markDy ?? 0), { size: w * (o.markSize ?? .15), weight: 600, col: rgba(C('deep'), .78), align: 'center', spacing: .2, a: o.markA ?? 1 });
  if (o.crack > 0) { const u = clamp(o.crack); ctx.strokeStyle = CRIM.hot; ctx.lineWidth = Math.max(1.5, w * .025); ctx.lineJoin = 'round'; ctx.shadowColor = CRIM.hot; ctx.shadowBlur = w * .1; const pts = [[.12, -.46], [-.03, -.24], [.13, -.06], [-.07, .16], [.06, .34], [-.02, .47]]; ctx.beginPath(); pts.forEach(([px, py], i) => { if (i / (pts.length - 1) <= u + .001) (i ? ctx.lineTo(x + px * w, y + py * w) : ctx.moveTo(x + px * w, y + py * w)); }); ctx.stroke(); }
  ctx.restore(); return { top: [x, y - R * 1.6] };
}

// ---- the one-way gate inside both old locks: forward passes (gold), backward is stopped
export function gateIcon(ctx, x, y, s, t, u, ph = 0) {
  if (u <= 0) return; const p = ((t * .42 + ph) % 1 + 1) % 1, fwd = p < .55, q = fwd ? p / .55 : (p - .55) / .45;
  ctx.save(); ctx.globalAlpha *= u; ctx.translate(x, y); ctx.lineCap = 'round';
  ctx.strokeStyle = P.cream; ctx.lineWidth = s * .09; ctx.beginPath(); ctx.moveTo(0, -s * .62); ctx.lineTo(0, -s * .34); ctx.moveTo(0, s * .34); ctx.lineTo(0, s * .62); ctx.stroke();
  const ang = fwd ? .95 * Math.sin(Math.PI * span(q, .25, .9)) : -.08 * Math.sin(Math.PI * span(q, .35, .6));
  ctx.save(); ctx.translate(0, -s * .34); ctx.rotate(-ang); ctx.strokeStyle = P.core1; ctx.lineWidth = s * .075; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, s * .68); ctx.stroke(); ctx.restore();
  const ar = (x0, x1, col, al) => { if (al <= 0) return; ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = col; ctx.lineWidth = s * .07; const d = Math.sign(x1 - x0); ctx.beginPath(); ctx.moveTo(x0, s * .05); ctx.lineTo(x1, s * .05); ctx.moveTo(x1 - d * s * .16, s * .05 - s * .13); ctx.lineTo(x1, s * .05); ctx.lineTo(x1 - d * s * .16, s * .05 + s * .13); ctx.stroke(); ctx.restore(); };
  if (fwd) { const hx = lerp(-s * .75, s * .95, sineIO(q)); ar(hx - s * .5, hx, P.halo0, Math.sin(Math.PI * q)); }
  else { const hx = lerp(s * 1.0, s * .16, expoOut(span(q, 0, .5))); ar(hx + s * .5, hx, rgba('#a9b2d8', .9), 1 - span(q, .6, 1)); }
  ctx.restore();
}

// ---- a website tile (a small browser window); lock 0..1 = it carries the old lock
export function siteTile(ctx, x, y, w, h, lock, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = mixHex('#141d50', '#2b2a3c', lock * .6); ctx.beginPath(); ctx.roundRect(x, y, w, h, 9); ctx.fill(); ctx.strokeStyle = rgba(mixHex('#7f93d6', P.halo0, lock), .4 + .5 * lock); ctx.lineWidth = 1.5 + lock; ctx.stroke();
  ctx.fillStyle = rgba('#a9b2d8', .3); ctx.fillRect(x + 10, y + 11, w - 20, 7); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x + 14 + i * 9, y + 14.5, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = rgba('#a9b2d8', .16); ctx.fillRect(x + 10, y + h - 30, w * .55, 6); ctx.fillRect(x + 10, y + h - 18, w * .35, 6);
  if (lock > 0) { const k = back(lock); K.halo(ctx, x + w / 2, y + h * .5, w * .55, .45 * lock); K.lockIcon(ctx, x + w / 2, y + h * .46, w * .38 * k, P.core1, 0, clamp(lock * 2)); }
  ctx.restore();
}

// ---- the numbers of the multiply stage: two real 20-digit primes and their product (deterministic search from a seed)
const modpow = (b, e, m) => { let r = 1n; b %= m; while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const isPrime = (n) => { if (n % 2n === 0n) return false; let d = n - 1n, r = 0; while (d % 2n === 0n) { d /= 2n; r++; } for (const a of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) { let x = modpow(a, d, n); if (x === 1n || x === n - 1n) continue; let comp = true; for (let i = 1; i < r; i++) { x = x * x % n; if (x === n - 1n) { comp = false; break; } } if (comp) return false; } return true; };
const primeFrom = (seed) => { const r = K.prng(seed); let s = String(4 + Math.floor(r() * 5)); for (let i = 1; i < 20; i++) s += Math.floor(r() * 10); let n = BigInt(s) | 1n; while (!isPrime(n)) n += 2n; return n; };
export const PRIMES = (() => { const p = primeFrom(88), q = primeFrom(2026); return { p: String(p), q: String(q), n: String(p * q) }; })();
// a row of digits at a fixed advance; show(i) → 0..1 per digit, alt(i) → replacement char or null
export function digitRow(ctx, str, x, y, size, adv, col, show, alt) {
  for (let i = 0; i < str.length; i++) { const k = show ? show(i) : 1; if (k <= 0) continue; const ch = alt ? (alt(i) ?? str[i]) : str[i]; T(ctx, ch, x + i * adv + adv / 2, y + (1 - rise(k)) * size * .5, { size, serif: true, col, align: 'center', a: clamp(k * 1.5) }); }
}

// ---- a panel rect that morphs (position, size, radius, two colours)
export function panel(ctx, r, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  if (o.shadow !== 0) { ctx.fillStyle = rgba(P.night0, .45 * (o.shadow ?? 1)); ctx.beginPath(); ctx.roundRect(r[0] + 8, r[1] + 14, r[2], r[3], o.radius ?? 8); ctx.fill(); }
  ctx.fillStyle = lin(ctx, r[0], r[1], r[0] + r[2], r[1] + r[3], [[0, o.c0], [1, o.c1 ?? o.c0]]); ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], o.radius ?? 8); ctx.fill();
  if (o.rim) { ctx.strokeStyle = o.rim; ctx.lineWidth = o.rimW ?? 3; ctx.stroke(); }
  ctx.restore();
}
// draw fn (authored for rect r0) inside rect r (scaled with it, clipped)
export function inRect(ctx, r0, r, a, fn) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], 6); ctx.clip(); ctx.translate(r[0], r[1]); ctx.scale(r[2] / r0[2], r[3] / r0[3]); ctx.translate(-r0[0], -r0[1]); fn(ctx); ctx.restore(); }

// ---- a calendar leaf (paper): head (caps), body (serif, big), flip 0..1 (the leaf tips over the top edge while it changes)
export function calLeaf(ctx, t, x, y, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * 1.08, fl = clamp(o.flip ?? 0), ky = Math.abs(Math.cos(Math.PI * fl));
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + K.drift(t, 2, 7)); ctx.rotate(o.rot ?? -.02);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 12, w, h, 10); ctx.fill();
  ctx.fillStyle = mixHex(PAPER.edge, PAPER.ink2, .2); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2 + 6, w, h, 10); ctx.fill();
  ctx.save(); ctx.translate(0, -h / 2); ctx.scale(1, Math.max(.03, ky)); ctx.translate(0, h / 2);
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, PAPER.lit], [1, mixHex(PAPER.body, PAPER.edge, .3 + .5 * (1 - ky))]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.fill();
  ctx.fillStyle = o.band || '#b8860b'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h * .2, [10, 10, 0, 0]); ctx.fill();
  T(ctx, o.head || '', 0, -h / 2 + h * .14, { size: w * .085, weight: 600, col: PAPER.lit, align: 'center', spacing: .18 });
  T(ctx, o.body || '', 0, h * .2, { size: w * (o.size ?? .42), serif: true, col: PAPER.ink, align: 'center' });
  if (o.sub) T(ctx, o.sub, 0, h * .4, { size: w * .08, weight: 600, col: PAPER.ink2, align: 'center', spacing: .16 });
  ctx.restore(); ctx.restore();
}

// ---- a graphics card (flat): lit 0..1
export function gpuCard(ctx, x, y, w, h, lit, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = mixHex('#121a46', '#1d4f6e', lit); ctx.beginPath(); ctx.roundRect(x, y, w, h, 5); ctx.fill();
  ctx.strokeStyle = rgba(mixHex('#7f93d6', CYAN.body, lit), .35 + .55 * lit); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = rgba(mixHex('#a9b2d8', CYAN.core, lit), .25 + .7 * lit); ctx.beginPath(); ctx.arc(x + h * .5, y + h * .5, h * .26, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x + w - h * .5, y + h * .5, h * .26, 0, 7); ctx.fill();
  ctx.fillRect(x + h * .95, y + h * .42, w - h * 1.9, h * .16);
  ctx.restore();
}

// ---- a rebuilt post, large, with the quote word by word. words = [[word, time]]
export function bigPost(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const { x, y, w, h } = o, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 60); ctx.rotate((o.rot ?? 0) + K.drift(t, .003, 3)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(10, 16, w, h, 18); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, '#1f2d68'], [1, '#111a45']]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 18); ctx.fill(); ctx.strokeStyle = rgba(P.halo0, .75); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = rgba('#7f93d6', .75); ctx.beginPath(); ctx.arc(66, 70, 32, 0, 7); ctx.fill();
  T(ctx, o.name, 116, 66, { size: 34, weight: 600, col: P.cream }); T(ctx, o.sub, 116, 98, { size: 18, weight: 600, col: INK.sub, spacing: .12 });
  K.wordsIn(ctx, t, o.words, 44, 196, o.size ?? 60, { serif: true });
  ctx.restore();
}
// ---- an empty field: LABEL · —
export function field(ctx, x, y, w, label, u, o = {}) {
  if (u <= 0) return; const k = rise(u); ctx.save(); ctx.globalAlpha *= k * (o.a ?? 1); ctx.translate(0, (1 - k) * 24);
  ctx.setLineDash([9, 7]); ctx.strokeStyle = rgba('#a9b2d8', .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, 76, 10); ctx.stroke(); ctx.setLineDash([]);
  T(ctx, label, x + 28, y + 47, { size: 24, weight: 600, col: INK.sub, spacing: .18 });
  T(ctx, '—', x + w - 70, y + 50, { size: 40, serif: true, col: P.cream });
  ctx.restore();
}
