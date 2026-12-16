// Film 82 kit · "AI Was Built on Your Work" · on lib/f95_kit.mjs (camera view(), desk, plate, others …) → base_kit → f10_editorial
// (palette P, du() = you in the yellow coat, person(), finish()).
// RULES (as films 95 / 103): pure functions of t, seeded randomness only, no canvas or pattern created per frame, NEVER setTransform;
// design space 1920×1080; the subtitle band y > 860 carries no type and no key object; top left (x < 1160, y < 100) = HUD source tag.
// Colour code (docs/MOTION.md): THE GLOBE OF OUR WORDS = GOLD (human work, contributions, the dividend) · the machine = a dark hull with
// a CYAN rim on its round intake (never a face, never a robot) · you = the yellow coat only · evidence = cream paper · institutions and
// statistics = STEEL · warnings = AMBER edges · NO red, NO logos (companies only as neutral name plates). The scenario (section 9) warms
// toward dawn.
import { Path2D, PathOp } from '@napi-rs/canvas';
import * as B from './f95_kit.mjs';
export * from './f95_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, lin, prng, drift, halo, stars, T, big, caps, capsW, measure, wrap, rise, maskLine, INK, PAPER, CYAN, GOLD, AMBER, NIGHT, STEEL, du, person } = B;

// ======================================================================= small helpers (ported from film 103)
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1 }. Film 82: UPPERCASE only.
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
export const zr = (r, z, fx, fy) => [fx + (r[0] - fx) * z, fy + (r[1] - fy) * z, r[2] * z, r[3] * z];
// a breathing push over the whole shot: returns z (1.02 → 1.02 + k)
export const push = (t, s, k = .05, z0 = 1.02) => z0 + k * sineIO(span(t, s.a - .5, s.b + .5));
// on/off envelope: in over [a, a + d], out over [b - d2, b]
export const env = (t, a, b, d = .4, d2 = .35) => span(t, a - .1, a + d) * (1 - span(t, b - d2, b));
export const lab = (ctx, s, x, y, u, o = {}) => caps(ctx, s, x, y, u, { size: o.size ?? 26, col: o.col || GOLD.lit, align: o.align ?? 'center', spacing: o.spacing ?? .22, a: o.a });
// a soft panel behind type/graphics (night glass, thin cream edge)
export function panel(ctx, x, y, w, h, u = 1, o = {}) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u);
  ctx.fillStyle = rgba(o.fill || NIGHT.a, o.fa ?? .72); ctx.beginPath(); ctx.roundRect(x, y, w, h, o.r ?? 14); ctx.fill();
  ctx.strokeStyle = rgba(o.edge || P.cream, o.ea ?? .18); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
}
// quote card, centred: big quote mark, the quote in serif (wrapped), name (caps gold) and source (faint). Each word rises on its spoken
// time when o.words = [[word, time]] (exact wording), else one after another over u.
export function qcard(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const size = o.size ?? 62, w = o.w ?? 1300, x = o.x ?? W / 2, y0 = o.y ?? 380, out = clamp(o.out ?? 0);
  const lines = wrap(o.quote, size, w); ctx.save(); ctx.globalAlpha *= 1 - out;
  const lw0 = measure(lines[0] || '', size, true); T(ctx, '“', x - lw0 / 2 - size * .55, y0 + size * .25, { size: size * 2.2, serif: true, col: GOLD.lit, a: .7 * u });
  let n = 0; const N = o.quote.split(' ').length, tw = o.times;
  lines.forEach((ln, i) => { const wds = ln.split(' '), lw = measure(ln, size, true); let xx = x - lw / 2;
    for (const wd of wds) { const k = tw && tw[n] != null ? span(t, tw[n] - .1, tw[n] + .3) * clamp(u * 3) : span(u, .1 + .7 * n / N, .3 + .7 * n / N); if (k > 0) maskLine(ctx, [[wd, o.warm && o.warm.includes(wd.replace(/[^a-zA-Z]/g, '').toLowerCase()) ? .9 : 0]], xx, y0 + i * size * 1.22, size, rise(k), { glow: true }); xx += measure(wd + ' ', size, true); n++; } });
  const yb = y0 + lines.length * size * 1.22 + 10;
  ctx.fillStyle = rgba(GOLD.lit, .7 * span(u, .5, .9)); ctx.fillRect(x - 40, yb - 4, 80 * sineIO(span(u, .5, .9)), 2);
  caps(ctx, o.name, x, yb + 40, span(u, .55, .95), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 });
  if (o.src) caps(ctx, o.src, x, yb + 76, span(u, .65, 1), { size: 17, col: INK.sub, align: 'center', spacing: .16 });
  ctx.restore();
}
// the spoken times of a quote's words: T.GW over the quote (falls back to null = rise one after another)
export function quoteTimes(Tm, first, last, after = -1) { try { return Tm.GW(first, last, after).map((w) => w.s); } catch { return null; } }
// name card centred: NAME serif, ROLE caps; gold rule above
export function nameC(ctx, name, role, x, y, u, o = {}) {
  if (u <= 0) return; const k = rise(u);
  ctx.fillStyle = rgba(GOLD.lit, .8 * k); ctx.fillRect(x - 60 * k, y - 96, 120 * k, 3);
  big(ctx, name, x, y, o.size ?? 92, u, { align: 'center' });
  caps(ctx, role, x, y + 56, span(u, .25, 1), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 });
  if (o.sub) caps(ctx, o.sub, x, y + 96, span(u, .4, 1), { size: 18, col: INK.sub, align: 'center', spacing: .18 });
}
// a stamp (gold, no red)
export const gstamp = (ctx, s, x, y, u, o = {}) => B.stamp(ctx, s, x, y, u, { col: GOLD.lit, size: 40, rot: -.06, ...o });
// big uppercase headline in serif (film 82: text in the picture = short UPPERCASE words). segs as big(): string or [[text, warm]]
export const head = (ctx, segs, x, y, size, u, o = {}) => big(ctx, segs, x, y, size, u, { align: o.align ?? 'center', ...o });
// a struck-through word: the line draws over it with u
export function strike(ctx, x, y, w, u, o = {}) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = o.col || AMBER.lit; ctx.lineWidth = o.w ?? 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - w / 2 - 10, y); ctx.lineTo(x - w / 2 - 10 + (w + 20) * sineIO(u), y - (o.tilt ?? 6) * sineIO(u)); ctx.stroke(); ctx.restore(); }
// a gold drop (the dividend, a payment): a small tear of light. s = radius
export function drop(ctx, x, y, s, a = 1, col = GOLD.lit) {
  if (a <= 0 || s <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(a);
  halo(ctx, x, y, s * 4, .35, col, GOLD.core);
  ctx.fillStyle = rad(ctx, x - s * .3, y - s * .2, s * 1.6, [[0, GOLD.core], [.5, col], [1, GOLD.shade]]);
  ctx.beginPath(); ctx.moveTo(x, y - s * 1.7); ctx.bezierCurveTo(x + s * .9, y - s * .5, x + s, y + s * .2, x, y + s); ctx.bezierCurveTo(x - s, y + s * .2, x - s * .9, y - s * .5, x, y - s * 1.7); ctx.fill();
  ctx.restore();
}
// a small glyph person (crowds): head + shoulders, seen from the front or back. col, lit 0..1 (gold rim + glow)
export function mini(ctx, x, y, h, col = NIGHT.d, lit = 0) {
  const hr = h * .13;
  if (lit > 0) { ctx.save(); ctx.globalAlpha *= lit; halo(ctx, x, y - h * .55, h * 1.1, .28, GOLD.lit, GOLD.core); ctx.restore(); }
  ctx.fillStyle = lit > 0 ? mixHex(col, GOLD.lit, .75 * lit) : col;
  ctx.beginPath(); ctx.arc(x, y - h + hr, hr, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - h * .2, y); ctx.lineTo(x - h * .17, y - h * .62); ctx.quadraticCurveTo(x, y - h * .78, x + h * .17, y - h * .62); ctx.lineTo(x + h * .2, y); ctx.closePath(); ctx.fill();
}
// a neutral name plate (companies, governments): dark glass, thin cream edge, caps; no logo. Centred on x, y. o { sub, size, col, w }
export function nameplate(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return null; const size = o.size ?? 26, w = o.w ?? Math.max(capsW(s, size, .2), o.sub ? capsW(o.sub, 16, .18) : 0) + 64, h = o.sub ? size * 2.6 : size * 2, k = rise(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1); ctx.translate(x, y + (1 - k) * 18);
  ctx.fillStyle = rgba(NIGHT.a, .88); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();
  ctx.strokeStyle = rgba(o.col || P.cream, .45); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = rgba(o.col || P.cream, .7); ctx.fillRect(-w / 2 + 14, -h / 2 + 10, 3, h - 20);
  T(ctx, s, 6, o.sub ? -size * .12 : size * .36, { size, weight: 600, col: o.col || P.cream, align: 'center', spacing: .2 });
  if (o.sub) T(ctx, o.sub, 6, size * .95, { size: 16, weight: 600, col: INK.sub, align: 'center', spacing: .18 });
  ctx.restore(); return [x - w / 2, y - h / 2, w, h];
}
// a toggle switch (settings): on 0..1 (cyan = the machine may use it), label caps left of it
export function toggle(ctx, x, y, w, on, o = {}) {
  const h = w * .52, k = sineIO(clamp(on)), col = mixHex('#3a4778', CYAN.body, k);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, h / 2); ctx.fill();
  ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(x + h / 2 + (w - h) * k, y, h * .4, 0, 7); ctx.fill();
  if (o.label) T(ctx, o.label, x - 24, y + (o.size ?? 22) * .36, { size: o.size ?? 22, weight: 600, col: o.lcol || P.cream, align: 'right', spacing: .14 });
  if (o.state) T(ctx, k > .5 ? 'ON' : 'OFF', x + w + 20, y + 8, { size: 20, weight: 600, col: k > .5 ? CYAN.body : INK.sub, spacing: .16 });
  ctx.restore();
}

// ======================================================================= the night (and the dawn of the scenario)
// sky(ctx, t, o): o { dawn 0..1 (section 9: violet → amber horizon), stars, hor (horizon y), seed }
export const DAWN = { top: '#232a63', mid: '#5b4583', hor: '#f0b46a', sun: '#ffe2a6' };
export function sky(ctx, t, o = {}) {
  const d = clamp(o.dawn ?? 0), hor = o.hor ?? 760;
  ctx.fillStyle = lin(ctx, 0, 0, 0, hor + 120, [[0, mixHex(P.night0, DAWN.top, d)], [.55, mixHex(P.night1, DAWN.mid, d)], [1, mixHex(P.ind1, DAWN.hor, d * .9)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  if (d > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, o.sunX ?? 1280, hor + 60, 900, [[0, rgba(DAWN.sun, .45 * d)], [.4, rgba(DAWN.hor, .16 * d)], [1, rgba(DAWN.hor, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore(); }
  if ((o.stars ?? 90) > 0) stars(ctx, o.seed || 8, o.stars ?? 90, t, [0, 0, W, hor * .9], .55 * (1 - d * .85));
}
// the city: three layers of blocks with windows. o { y (street line, below the frame bottom usually), lit 0..1 (share of windows lit),
//   warm 0..1 (dawn), gold 0..1 (share of lit windows that glow gold: the people who built it), seed, a, layers [far, mid, near] on/off,
//   threads: { to: [x, y], u, n } light threads from gold windows up to a point }. Returns the list of window centres of the near layer.
const CITY = new Map();
function cityGeo(seed) {
  if (CITY.has(seed)) return CITY.get(seed); const r = prng(seed), L = [];
  for (let l = 0; l < 3; l++) {
    const bs = []; let x = -260; const hMax = [210, 330, 430][l], wMin = [60, 90, 120][l];
    while (x < W + 260) { const w = wMin + r() * wMin * 1.2, h = hMax * (.35 + r() * .65), win = []; const cols = Math.max(1, Math.floor(w / 26)), rows = Math.max(1, Math.floor(h / 34));
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) win.push([x + 12 + i * (w - 24) / Math.max(1, cols - 1 || 1) * (cols > 1 ? 1 : 0) + (cols > 1 ? 0 : (w - 24) / 2), 22 + j * 34, r(), r()]);
      bs.push({ x, w, h, win, top: r() < .25 ? 1 : 0 }); x += w + 6 + r() * 30; }
    L.push(bs);
  }
  CITY.set(seed, L); return L;
}
export function city(ctx, t, o = {}) {
  const y = o.y ?? 1080, lit = o.lit ?? .55, warm = clamp(o.warm ?? 0), gold = o.gold ?? 0, L = cityGeo(o.seed || 21), on = o.layers || [1, 1, 1], res = [];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  L.forEach((bs, l) => {
    if (!on[l]) return; const sc = [.55, .78, 1][l], yb = y - [210, 120, 0][l] * (o.depth ?? 1);
    const body = mixHex([NIGHT.c, NIGHT.b, NIGHT.a][l], [DAWN.mid, '#3b2f5e', '#261f45'][l], warm * .7);
    for (const b of bs) {
      const bx = b.x * (o.spread ?? 1) + (o.dx ?? 0) * (1 + l * .5), bh = b.h * sc;
      ctx.fillStyle = body; ctx.fillRect(bx, yb - bh, b.w, bh + 400);
      if (b.top) { ctx.fillRect(bx + b.w * .4, yb - bh - 26 * sc, 3, 26 * sc); }
      for (const [wx, wy, q, g] of b.win) {
        if (wy * sc > bh - 14) continue; if (q > lit) continue; const X = bx + (wx - b.x), Y = yb - bh + wy * sc, isG = g < gold;
        ctx.fillStyle = isG ? rgba(GOLD.lit, .95) : rgba(mixHex('#f5dca0', P.cream, .3), (.35 + .4 * q) * (l === 2 ? 1 : .8));
        ctx.fillRect(X - 5 * sc, Y, 10 * sc, 13 * sc);
        if (l === 2) res.push([X, Y + 6 * sc, isG]);
      }
    }
  });
  ctx.restore(); return res;
}
// rooftop: a flat roof in the foreground (you stand on it). o { x0, x1, y (roof line), vent, ant (antenna), a }
export function rooftop(ctx, t, o = {}) {
  const x0 = o.x0 ?? -40, x1 = o.x1 ?? 760, y = o.y ?? 860;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = lin(ctx, 0, y, 0, y + 260, [[0, mixHex(NIGHT.a, P.night0, .3)], [1, P.night0]]); ctx.fillRect(x0, y, x1 - x0, 400);
  ctx.fillStyle = mixHex(NIGHT.b, GOLD.shade, .12 * (o.warm ?? 0)); ctx.fillRect(x0, y - 16, x1 - x0, 18);
  ctx.fillStyle = rgba(GOLD.lit, .22 + .2 * (o.warm ?? 0)); ctx.fillRect(x0, y - 16, x1 - x0, 2);
  if (o.vent !== false) { const vx = x0 + (x1 - x0) * .18; ctx.fillStyle = NIGHT.b; ctx.fillRect(vx, y - 70, 64, 56); ctx.fillRect(vx + 8, y - 92, 48, 24); ctx.fillStyle = rgba(GOLD.lit, .18); ctx.fillRect(vx, y - 70, 64, 2); }
  if (o.ant) { const ax = x1 - 90; ctx.strokeStyle = NIGHT.d; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ax, y - 16); ctx.lineTo(ax, y - 150); ctx.moveTo(ax - 22, y - 120); ctx.lineTo(ax + 22, y - 120); ctx.stroke(); ctx.fillStyle = rgba(AMBER.lit, .5 + .5 * Math.sin(t * 2.1)); ctx.beginPath(); ctx.arc(ax, y - 152, 3.5, 0, 7); ctx.fill(); }
  ctx.restore();
}

// ======================================================================= THE GLOBE OF OUR WORDS (the carrier of the film)
// A sphere of light made of tiny tiles: every tile one contribution (an answer, a review, a post, a photo). Gold = human work.
// globe(ctx, t, o): o { x, y, r, spin (rad; default slow turn), tilt, bite 0..1 (eaten on the right side), stream 0..1 (crumbs fly to o.to),
//   to [x, y] (the intake), rev 0..1 (the stream reverses: the bite heals), seg 0..1 (orange-segment lines), n (segments, 12), lit (segment
//   index that lights), litU, mine 0..1 (YOUR tile: gold edge, index o.mineIdx), patch 0..1 (one country lights: o.patchAt [lon, lat]),
//   dim 0..1, grid 0..1, a, tiles (count) }. Returns { mine: [x, y] (screen pos of your tile), bite: [x, y] (mouth of the bite) }.
const FIB = new Map();
function fib(n) {
  if (FIB.has(n)) return FIB.get(n); const pts = [], ga = Math.PI * (3 - Math.sqrt(5)), r = prng(82 + n);
  for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, rr = Math.sqrt(1 - y * y), th = ga * i; pts.push([Math.cos(th) * rr, y, Math.sin(th) * rr, r(), r()]); }
  FIB.set(n, pts); return pts;
}
export function rotV(v, spin, tilt) {
  const cs = Math.cos(spin), sn = Math.sin(spin), x = v[0] * cs + v[2] * sn, z = -v[0] * sn + v[2] * cs, y = v[1], ct = Math.cos(tilt), st = Math.sin(tilt);
  return [x, y * ct - z * st, y * st + z * ct];
}
const LDIR = (() => { const v = [-.55, .62, .56], l = Math.hypot(...v); return v.map((c) => c / l); })();
const TONES = [GOLD.deep, mixHex(GOLD.deep, GOLD.shade, .6), GOLD.shade, mixHex(GOLD.shade, GOLD.base, .5), GOLD.base, mixHex(GOLD.base, GOLD.lit, .6), GOLD.lit, GOLD.core];
export const sph = (lon, lat) => [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
// the bite: union of circles on the right flank (screen space). Returns a Path2D (or null)
const BITE = [[.98, -.1, .5, 0], [.8, .36, .26, .25], [.84, -.5, .26, .35], [.6, .04, .2, .6]];
function biteCircles(x, y, r, k) {
  const out = []; if (k <= .002) return out;
  for (const [dx, dy, rr, from] of BITE) { const kk = clamp((k - from) / (1 - from)), rad0 = r * rr * (dx > 1 ? k : kk); if (rad0 >= 1) out.push([x + r * dx + r * .25 * (1 - k), y + r * dy, rad0]); }
  return out;
}
function bitePath(circ, sc = 1) {
  let acc = null; for (const [cx, cy, rr] of circ) { const c = new Path2D(); c.arc(cx, cy, rr * sc, 0, Math.PI * 2); acc = acc ? acc.op(c, PathOp.Union) : c; }
  return acc;
}
export function globe(ctx, t, o = {}) {
  const x = o.x ?? 640, y = o.y ?? 460, r = o.r ?? 300, a = o.a ?? 1, spin = o.spin ?? (t * .05), tilt = o.tilt ?? .32, dim = clamp(o.dim ?? 0);
  const res = { mine: null, bite: [x + r * .78, y - r * .04] }; if (a <= 0 || r < 2) return res;
  const bite = clamp(o.bite ?? 0) * (1 - clamp(o.rev ?? 0) * .999), circ = biteCircles(x, y, r, bite), bp = circ.length ? bitePath(circ, .9) : null;
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x, y, r * 2.4, .34 * (1 - dim * .6), GOLD.base, GOLD.lit);
  ctx.save();
  if (bp) { const keep = new Path2D(); keep.rect(x - r * 3, y - r * 3, r * 6, r * 6); ctx.clip(keep.op(bp, PathOp.Difference)); }
  // the body: a dark gold sphere with the light from upper left
  ctx.fillStyle = rad(ctx, x - r * .38, y - r * .42, r * 1.45, [[0, mixHex(GOLD.lit, P.night1, dim * .7)], [.45, mixHex(GOLD.base, P.night1, .05 + dim * .55)], [1, mixHex(GOLD.shade, P.night1, .45)]]);
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 1.004, 0, 7); ctx.clip();
  // the tiles, bucketed by tone (one path per tone); tiles inside the bite are gone, at its edge they come loose (ragged, like crumbs)
  const N = o.tiles ?? (r > 220 ? 2600 : r > 90 ? 1500 : 700), pts = fib(N), s0 = r * 2.9 / Math.sqrt(N), sp = r * 3.54 / Math.sqrt(N), buckets = TONES.map(() => []);
  const mAt = o.mineAt || [-.28, .18], patch = o.patch ?? 0, pc = o.patchAt ? sph(...o.patchAt) : null;
  let mine = null, mBest = 1e9;
  for (let i = 0; i < N; i++) {
    const v = pts[i], q = rotV(v, spin, tilt); if (q[2] < .04) continue;
    const L = Math.max(0, q[0] * LDIR[0] + q[1] * LDIR[1] + q[2] * LDIR[2]), k = .35 + .65 * Math.sqrt(q[2]);
    let lv = (.38 + .7 * L) * (.86 + .22 * v[3]) * (1 - dim * .55);
    if (pc && patch > 0) { const d = v[0] * pc[0] + v[1] * pc[1] + v[2] * pc[2]; if (d > .93) lv = lerp(lv, 1.25, patch); else lv *= 1 - .45 * patch; }
    const tone = Math.max(0, Math.min(TONES.length - 1, Math.floor(lv * (TONES.length - .01))));
    let px = x + r * q[0] + (v[3] - .5) * sp * .12 * k, py = y - r * q[1] + (v[4] - .5) * sp * .12, s = s0 * k * (.84 + .2 * v[4]);
    if (circ.length) { let d = -1; for (const [cx, cy, rr] of circ) d = Math.max(d, (rr - Math.hypot(px - cx, py - cy)) / r); const nz = (v[3] * .7 + v[4] * .3) * .1 - .03; if (d > nz) continue; if (d > nz - .06) { const f = (d - nz + .06) / .06; px += f * r * .1 * (.5 + v[4]); py += f * r * .05 * (v[3] - .5); s *= 1 - .35 * f; } }
    buckets[tone].push(px - s / 2, py - s / 2, s);
    const md = (q[0] - mAt[0]) ** 2 + (q[1] - mAt[1]) ** 2; if (md < mBest) { mBest = md; mine = [px, py, s]; }
  }
  buckets.forEach((b, i) => { if (!b.length) return; ctx.fillStyle = TONES[i]; ctx.beginPath(); for (let j = 0; j < b.length; j += 3) ctx.rect(b[j], b[j + 1], b[j + 2], b[j + 2]); ctx.fill(); });
  ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x - r * .35, y - r * .4, r * 1.2, [[0, rgba(GOLD.core, .34 * (1 - dim))], [.6, rgba(GOLD.lit, .06 * (1 - dim))], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
  // the grid: meridians and parallels (faint), and the orange-segment lines (seg)
  const g = (o.grid ?? 1) * (1 - dim * .5), sg = clamp(o.seg ?? 0), n = o.n ?? 12;
  const line = (fn, n0, a0, w, col) => { ctx.strokeStyle = rgba(col, a0); ctx.lineWidth = w; ctx.beginPath(); let pen = false; for (let i = 0; i <= n0; i++) { const q = rotV(fn(i / n0), spin, tilt); if (q[2] > .02) { const px = x + r * q[0], py = y - r * q[1]; pen ? ctx.lineTo(px, py) : ctx.moveTo(px, py); pen = true; } else pen = false; } ctx.stroke(); };
  if (g > 0) { const gw = Math.max(1.2, r * .008); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const la of [-60, -30, 0, 30, 60]) line((u) => sph(u * Math.PI * 2, la * Math.PI / 180), 64, .38 * g, gw, GOLD.core); for (let m = 0; m < 12; m++) line((u) => sph(m * Math.PI / 6, (u - .5) * Math.PI), 32, .32 * g, gw, GOLD.core); ctx.restore(); }
  if (sg > 0) {
    const li = o.lit ?? -1, lu = clamp(o.litU ?? 0);
    if (li >= 0 && lu > 0) { const pts2 = lune(li, n, spin, tilt, 24).map(([qx, qy, qz]) => [x + r * qx, y - r * qy, qz]); if (pts2.some((p) => p[2] > 0)) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); ctx.beginPath(); pts2.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, .5 * lu); ctx.fill(); ctx.restore(); } }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.shadowColor = rgba(GOLD.lit, .9); ctx.shadowBlur = r * .03;
    for (let m = 0; m < n; m++) line((u) => sph((m + .5) * Math.PI * 2 / n - Math.PI / n, (u - .5) * Math.PI), 40, .95 * sg, Math.max(2, r * .014), GOLD.core);
    ctx.restore();
  }
  // rim light (upper left) and the night edge (lower right)
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.core, .55 * (1 - dim * .5)); ctx.lineWidth = r * .02; ctx.beginPath(); ctx.arc(x, y, r * .995, Math.PI * .85, Math.PI * 1.62); ctx.stroke(); ctx.restore();
  ctx.fillStyle = rad(ctx, x + r * .45, y + r * .5, r * 1.1, [[0, rgba(P.night0, .45)], [1, rgba(P.night0, 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.restore();
  // the bite: a thin glowing edge and loose tiles breaking off into the hole, drifting toward the intake
  if (bp) {
    const rr = prng(31), [bx, by, R0] = circ[0];
    for (let i = 0; i < 120; i++) {
      const ang = Math.PI * (.62 + .76 * rr()), dd = R0 * (.78 + .3 * rr()), ph = ((t * .08 + rr()) % 1), sz = r * (.012 + .022 * rr()) * (1 - ph * .5);
      const cx0 = bx + Math.cos(ang) * dd, cy0 = by + Math.sin(ang) * dd; if (Math.hypot(cx0 - x, cy0 - y) > r * 1.01) continue;
      const px = cx0 + (bx + r * .5 - cx0) * ph * .6, py = cy0 + (by - cy0) * ph * .5;
      ctx.fillStyle = rgba(rr() < .3 ? GOLD.core : GOLD.lit, .9 * (1 - ph)); ctx.fillRect(px - sz / 2, py - sz / 2, sz, sz);
    }
  }
  // your tile: a gold edge
  if (mine && (o.mine ?? 0) > 0) { const [mx, my, ms] = mine, k = clamp(o.mine); halo(ctx, mx, my, ms * 5, .5 * k, GOLD.lit, GOLD.core); ctx.strokeStyle = rgba(P.coat, k); ctx.lineWidth = Math.max(2, ms * .2); ctx.strokeRect(mx - ms * .8, my - ms * .8, ms * 1.6, ms * 1.6); res.mine = [mx, my]; }
  else if (mine) res.mine = [mine[0], mine[1]];
  ctx.restore();
  // the stream of crumbs into the intake (or back, rev)
  const st = clamp(o.stream ?? 0); if (st > 0 && o.to) streamTo(ctx, t, res.bite, o.to, st, { rev: o.rev, n: o.streamN, size: r * .035, a, speed: o.speed });
  return res;
}
// one orange segment (lune) of the sphere: meridian k south→north, meridian k+1 north→south. Returns rotated unit points [x, y, z]
// the segment that faces the viewer for a given spin (its centre longitude + spin ≈ 0)
export const facingSeg = (spin, n = 12) => ((Math.round(-spin / (Math.PI * 2 / n) - .5) % n) + n) % n;
export function lune(k, n, spin, tilt, m = 20) {
  const out = [], a0 = k * Math.PI * 2 / n, a1 = (k + 1) * Math.PI * 2 / n;
  for (let i = 0; i <= m; i++) out.push(rotV(sph(a0, (i / m - .5) * Math.PI), spin, tilt));
  for (let i = m; i >= 0; i--) out.push(rotV(sph(a1, (i / m - .5) * Math.PI), spin, tilt));
  return out;
}
// the crumb stream: square crumbs on a curve from p0 to p1 (bending upward), sizes shrink toward the intake. o { rev 0..1, n, size, speed }
export function streamTo(ctx, t, p0, p1, u, o = {}) {
  const n = o.n ?? 150, size = o.size ?? 9, r = prng(77), sp = o.speed ?? .14, rev = clamp(o.rev ?? 0), cx = (p0[0] + p1[0]) / 2, cy = (p0[1] + p1[1]) / 2 - Math.abs(p1[0] - p0[0]) * .05;
  const spread = o.spread ?? Math.abs(p1[0] - p0[0]) * .22;
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1);
  for (let i = 0; i < n; i++) {
    const off = r(), j = (r() - .5), sz = size * (.5 + r() * .9), c = r() < .3 ? GOLD.core : GOLD.lit, rot = (r() - .5) * 2;
    let p = ((t * sp + off) % 1 + 1) % 1; if (rev > .5) p = 1 - p;
    if (p > u && rev <= .5) continue;
    const q = 1 - p, bx = q * q * p0[0] + 2 * q * p * cx + p * p * p1[0], by = q * q * p0[1] + 2 * q * p * cy + p * p * p1[1] + j * spread * Math.sin(Math.PI * Math.min(1, p * 1.6)) * (1 - p);
    const s = sz * lerp(1.15, .3, p), al = clamp(p * 12) * clamp((1 - p) * 8) * .95;
    ctx.fillStyle = rgba(c, al); ctx.save(); ctx.translate(bx, by); ctx.rotate(t * rot + off * 6); ctx.fillRect(-s / 2, -s / 2, s, s); ctx.restore();
  }
  ctx.restore();
}

// ======================================================================= THE MACHINE: a dark building with a round intake port (never a face)
// hull(ctx, t, o): o { x, y (centre of the port's opening), r (its height radius), glow 0..1 (light of the eaten tiles inside), feed 0..1 (the
//   inner rings pull), win 0..1 (office windows on the face lit), litWin (index of the window with a person at a desk), cy (cyan rim), a }.
//   The building runs off the right edge (angled left face, vertical slats). Returns { mouth: [x, y, rx, ry] (the opening), win: [x, y] }.
export function hull(ctx, t, o = {}) {
  const x = o.x ?? 1560, y = o.y ?? 470, r = o.r ?? 150, a = o.a ?? 1, rx = r * .42, res = { mouth: [x, y, rx, r] }; if (a <= 0) return res;
  const fx = x + r * .4, fTop = y - (o.top ?? r * 1.75), fBot = y + r * 4.5, sx = fx + r * 1.0;   // left face from fx to sx (angled), front face from sx
  ctx.save(); ctx.globalAlpha *= a;
  // left face (lit a little by the globe) and front face
  ctx.fillStyle = lin(ctx, fx, 0, sx, 0, [[0, mixHex(NIGHT.c, GOLD.shade, .16 * (o.rimG ?? 1))], [1, NIGHT.b]]);
  ctx.beginPath(); ctx.moveTo(fx, fTop + r * .5); ctx.lineTo(sx, fTop); ctx.lineTo(sx, fBot); ctx.lineTo(fx, fBot); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, sx, 0, sx + r * 3, 0, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(sx, fTop, W + r * 6, fBot - fTop);
  ctx.strokeStyle = rgba(GOLD.lit, .3 * (o.rimG ?? 1)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(fx, fBot); ctx.lineTo(fx, fTop + r * .5); ctx.lineTo(sx, fTop); ctx.stroke();
  // roof frame (thumbnail: the corner at the top right)
  ctx.fillStyle = mixHex(NIGHT.c, NIGHT.a, .4); ctx.beginPath(); ctx.moveTo(fx - r * .12, fTop + r * .42); ctx.lineTo(sx + r * .1, fTop - r * .16); ctx.lineTo(W + r * 6, fTop - r * .16); ctx.lineTo(W + r * 6, fTop + r * .02); ctx.lineTo(sx + r * .14, fTop + r * .02); ctx.lineTo(fx - r * .02, fTop + r * .56); ctx.closePath(); ctx.fill();
  // vertical slats on the front face; office windows when win > 0
  const win = o.win ?? 0, r2 = prng(5);
  for (let i = 0; i < 9; i++) { const xx = sx + r * (.35 + i * .42); ctx.fillStyle = rgba(STEEL.shade, .22); ctx.fillRect(xx, fTop + r * .5, r * .07, r * 2.4); }
  if (win > 0) { let k = 0;
    for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++, k++) {
      const wx = sx + r * (.3 + i * .48), wy = fTop + r * (.6 + j * .5), on = r2() < .42 ? 1 : 0, isL = k === (o.litWin ?? 16);
      ctx.fillStyle = isL ? rgba(GOLD.lit, win) : on ? rgba('#e9cf98', .5 * win) : rgba(NIGHT.d, .85 * win); ctx.fillRect(wx + r * .03, wy, r * .24, r * .3);
      if (isL) { res.win = [wx + r * .15, wy + r * .15]; ctx.fillStyle = rgba(NIGHT.a, win); ctx.beginPath(); ctx.arc(wx + r * .12, wy + r * .11, r * .04, 0, 7); ctx.fill(); ctx.fillRect(wx + r * .08, wy + r * .15, r * .08, r * .12); ctx.fillRect(wx + r * .02, wy + r * .22, r * .26, r * .025); }
    } }
  // the port: a short cylinder out of the left face, the opening facing the globe
  const g = o.glow ?? .6, feed = o.feed ?? .5, bx = x + r * .45;
  ctx.fillStyle = lin(ctx, 0, y - r, 0, y + r, [[0, STEEL.shade], [.5, mixHex(STEEL.deep, NIGHT.c, .3)], [1, P.night0]]);
  ctx.beginPath(); ctx.ellipse(bx, y, rx * 1.12, r * 1.12, 0, -Math.PI / 2, Math.PI / 2); ctx.lineTo(x, y + r * 1.12); ctx.ellipse(x, y, rx * 1.12, r * 1.12, 0, Math.PI / 2, -Math.PI / 2, true); ctx.closePath(); ctx.fill();
  ctx.fillStyle = mixHex(STEEL.deep, NIGHT.c, .2); ctx.beginPath(); ctx.ellipse(x, y, rx * 1.12, r * 1.12, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rad(ctx, x + rx * .3, y, r, [[0, mixHex(GOLD.core, P.night0, .15 * (1 - g))], [.3, mixHex(GOLD.lit, P.night0, .35 + .4 * (1 - g))], [.75, mixHex(GOLD.shade, P.night0, .65)], [1, P.night0]]);
  ctx.beginPath(); ctx.ellipse(x, y, rx, r, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx, r, 0, 0, 7); ctx.clip();
  for (let i = 0; i < 6; i++) { const ph = ((t * (.1 + .22 * feed) + i / 6) % 1), k = 1 - ph * .85; ctx.strokeStyle = rgba(P.night0, .45 * (1 - ph)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x + rx * .5 * ph, y, rx * k, r * k, 0, 0, 7); ctx.stroke(); }
  ctx.restore();
  if (g > 0) halo(ctx, x + rx * .2, y, r * 1.2, .4 * g, GOLD.lit, GOLD.core);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .75 * (o.cy ?? 1)); ctx.lineWidth = Math.max(2, r * .025); ctx.shadowColor = rgba(CYAN.body, .8); ctx.shadowBlur = r * .1; ctx.beginPath(); ctx.ellipse(x, y, rx * 1.04, r * 1.04, 0, 0, 7); ctx.stroke(); ctx.restore();
  // small running lights on the left face
  for (let i = 0; i < 5; i++) { const ph = (t * .18 + i / 5) % 1; ctx.fillStyle = rgba(CYAN.body, .55 * Math.sin(Math.PI * ph)); ctx.fillRect(fx + r * .2, y + r * 1.5 + ph * r * 2, 3, r * .1); }
  ctx.restore(); return res;
}

// ======================================================================= THE SHARE RING (the solution: one equal slice for every person)
// wedge(k, n, o): screen points of slice k of a ring o { x, y, R, r0, squash, rot, gap (rad), m (points per edge), q (points per arc) }
export function wedge(k, n, o) {
  const m = o.m ?? 12, q = o.q ?? 10, g = o.gap ?? .025, a0 = o.rot + k * Math.PI * 2 / n + g, a1 = o.rot + (k + 1) * Math.PI * 2 / n - g, sq = o.squash ?? 1, sw = o.swell ?? 1, out = [];
  const P0 = (a, rr) => [o.x + Math.cos(a) * rr, o.y + Math.sin(a) * rr * sq];
  const R = o.R * sw;
  for (let i = 0; i <= m; i++) out.push(P0(a0, lerp(o.r0, R, i / m)));
  for (let i = 1; i < q; i++) out.push(P0(lerp(a0, a1, i / q), R));
  for (let i = 0; i <= m; i++) out.push(P0(a1, lerp(R, o.r0, i / m)));
  for (let i = 1; i < q; i++) out.push(P0(lerp(a1, a0, i / q), o.r0));
  return out;
}
// the same point layout on the sphere: meridian k S→N, the north pole (q-1 times), meridian k+1 N→S, the south pole. Screen points + z.
export function luneScreen(k, n, g, m = 12, q = 10) {
  const a0 = k * Math.PI * 2 / n, a1 = (k + 1) * Math.PI * 2 / n, out = [], pr = (lon, lat) => { const v = rotV(sph(lon, lat), g.spin, g.tilt); return [g.x + g.r * v[0], g.y - g.r * v[1], v[2]]; };
  for (let i = 0; i <= m; i++) out.push(pr(a0, (i / m - .5) * Math.PI));
  for (let i = 1; i < q; i++) out.push(pr(lerp(a0, a1, i / q), Math.PI / 2 - 1e-4));
  for (let i = 0; i <= m; i++) out.push(pr(a1, (.5 - i / m) * Math.PI));
  for (let i = 1; i < q; i++) out.push(pr(lerp(a1, a0, i / q), -Math.PI / 2 + 1e-4));
  return out;
}
function slicePath(ctx, pts) { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
// ring(ctx, t, o): o { x, y, R, r0, n, squash, rot, gap, u (appear 0..1: slices fan in one after another), lit (index), litU, swell {i, k},
//   glass 0..1 (outline only, the fund run in the open), dim 0..1, a, col }. Returns the centres of the slices (screen) [[x, y], …]
export function ring(ctx, t, o = {}) {
  const n = o.n ?? 12, u = clamp(o.u ?? 1), a = o.a ?? 1, rot = o.rot ?? (-Math.PI / 2 - Math.PI / n + t * .015), cen = []; if (a <= 0 || u <= 0) return cen;
  const geo = { x: o.x ?? 960, y: o.y ?? 420, R: o.R ?? 260, r0: o.r0 ?? (o.R ?? 260) * .42, squash: o.squash ?? 1, rot, gap: o.gap ?? .03 };
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, geo.x, geo.y, geo.R * 1.9, .16 * u, GOLD.base, GOLD.lit);
  for (let k = 0; k < n; k++) {
    const e = expoOut(clamp((u * (n + 3) - k) / 3)); if (e <= 0) { cen.push(null); continue; }
    const sw = 1 + (o.swell && o.swell.i === k ? o.swell.k : 0), pts = wedge(k, n, { ...geo, R: lerp(geo.r0, geo.R, e), swell: sw });
    const isL = k === o.lit, lu = isL ? clamp(o.litU ?? 1) : 0, gl = clamp(o.glass ?? 0), dim = clamp(o.dim ?? 0);
    slicePath(ctx, pts);
    const mid = Math.PI * 2 * (k + .5) / n + rot, cx = geo.x + Math.cos(mid) * (geo.r0 + geo.R) / 2, cy = geo.y + Math.sin(mid) * (geo.r0 + geo.R) / 2 * geo.squash; cen.push([cx, cy]);
    ctx.fillStyle = rad(ctx, geo.x, geo.y, geo.R * 1.1, [[0, mixHex(GOLD.shade, P.night0, .3 + dim * .4)], [.5, mixHex(o.col || GOLD.base, P.night0, dim * .6)], [1, mixHex(GOLD.lit, P.night0, dim * .5)]]);
    ctx.globalAlpha = a * (1 - gl * .88); ctx.fill(); ctx.globalAlpha = a;
    ctx.strokeStyle = rgba(GOLD.core, .55 + .4 * gl); ctx.lineWidth = gl > 0 ? 2.5 : 1.5; ctx.stroke();
    if (lu > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.core, .55 * lu); ctx.shadowColor = rgba(GOLD.lit, lu); ctx.shadowBlur = 30; ctx.fill(); ctx.restore(); halo(ctx, cx, cy, geo.R * .7, .4 * lu, GOLD.lit, GOLD.core); }
  }
  ctx.restore(); return cen;
}
// openGlobe(ctx, t, o): THE WOW. The globe's orange segments peel open into the flat ring of shares. o { g: {x, y, r, spin, tilt}, ring: {x, y,
//   R, r0, squash, rot}, n, u 0..1, lit, litU, a }. At u = 0 it is exactly the globe with its segments (draw globe() under it and fade
//   that out); at u = 1 exactly ring(). Returns slice centres.
export function openGlobe(ctx, t, o) {
  const n = o.n ?? 12, u = clamp(o.u ?? 0), e = quartIO(u), g = o.g, rg = { gap: .03, ...o.ring }, cen = [];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  const order = [...Array(n).keys()].map((k) => { const L = luneScreen(k, n, g, 12, 10); return { k, L, z: L.reduce((s, p) => s + p[2], 0) / L.length }; }).sort((p, q) => p.z - q.z);
  for (const { k, L, z } of order) {
    const Wp = wedge(k, n, rg), vis = lerp(clamp(z * 4 + .3), 1, smooth(span(u, .15, .7))); if (vis <= .01) continue;
    const pts = L.map((p, i) => [lerp(p[0], Wp[i][0], e), lerp(p[1], Wp[i][1], e)]);
    slicePath(ctx, pts); ctx.save(); ctx.globalAlpha *= vis;
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length; cen[k] = [cx, cy];
    ctx.fillStyle = rad(ctx, lerp(g.x - g.r * .35, rg.x, e), lerp(g.y - g.r * .4, rg.y, e), lerp(g.r * 1.45, rg.R * 1.1, e), [[0, GOLD.lit], [.5, GOLD.base], [1, mixHex(GOLD.shade, GOLD.lit, e * .7)]]);
    ctx.globalAlpha *= lerp(clamp(u * 3), 1, e); ctx.fill();
    ctx.globalAlpha = (o.a ?? 1) * vis; ctx.strokeStyle = rgba(GOLD.core, .85); ctx.lineWidth = 2; ctx.stroke();
    if (k === o.lit && (o.litU ?? 0) > 0) { const lu = clamp(o.litU) * lerp(.45, 1, e); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, .5 * lu); ctx.shadowColor = rgba(GOLD.lit, lu); ctx.shadowBlur = 36; ctx.fill(); ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'source-over'; halo(ctx, cx, cy, rg.R * .7, .45 * lu, GOLD.lit, GOLD.core); }
    ctx.restore();
  }
  ctx.restore(); return cen;
}
// bloomGlobe(ctx, t, o): THE WOW, in 3D. The globe's n orange segments open like the petals of a flower and settle as the flat ring of
//   shares. Every meridian unbends around its south end (curvature 1 → 0) while that end slides out to the ring's inner edge and up to the
//   ring's plane; the view tilts from the globe's tilt to the ring's (squash = sin(elevation)) and the centre moves from the globe to the
//   ring. The tiles (our contributions) ride on the petals' outer skin; when a petal turns its inner side to us they are on its back, so the
//   open ring shows the plain inner gold (the same ring as in chapters 5–7). At u = 0 it is the globe cut into its segments, at u = 1 exactly
//   the ring (rotation = g.spin, so the ring keeps turning). o { g: {x, y, r, spin, tilt}, ring: {x, y, R, r0, squash, gap}, n, u, lit,
//   litU, a, tiles }. Returns the slice centres (screen).
const BLOOM = new Map();
function bloomTiles(N, n) {
  const key = N * 100 + n; if (BLOOM.has(key)) return BLOOM.get(key);
  const pts = fib(N), per = [...Array(n)].map(() => []), da = Math.PI * 2 / n;
  for (const v of pts) { const lat = Math.asin(clamp(v[1], -1, 1)), lon = (Math.atan2(v[0], v[2]) + Math.PI * 4) % (Math.PI * 2), k = Math.min(n - 1, Math.floor(lon / da));
    per[k].push([(lat + Math.PI / 2) / Math.PI, lon / da - k, v[3], v[4]]); }
  BLOOM.set(key, per); return per;
}
export function bloomGlobe(ctx, t, o) {
  const n = o.n ?? 12, u = clamp(o.u ?? 0), g = o.g, rg = o.ring, cen = [], a = o.a ?? 1; if (a <= 0) return cen;
  const eb = sineIO(span(u, 0, .78)), eh = sineIO(span(u, .06, 1)), el = sineIO(span(u, 0, .7)), ev = sineIO(span(u, 0, 1)), eg = smooth(span(u, .02, .3));
  const r = g.r, kap = 1 - eb, rin = rg.r0 / r, rout = rg.R / r, Lam = lerp(Math.PI, rout - rin, el), h0 = lerp(0, rin, eh), h1 = lerp(-1, 0, eh);
  const elev = lerp(g.tilt ?? .32, Math.asin(clamp(rg.squash ?? .52, .05, 1)), ev), ce = Math.cos(elev), se = Math.sin(elev), cx = lerp(g.x, rg.x, ev), cy = lerp(g.y, rg.y, ev);
  const gap = lerp(0, rg.gap ?? .03, eg), da = Math.PI * 2 / n, spin = g.spin ?? 0;
  // the meridian in its half plane: point (rho, y) and the outer normal (nr, ny) at s (0 = south end / hinge, 1 = north end / tip)
  const curve = (sv) => { const L = sv * Lam, th = kap * L; return kap < 1e-4 ? [h0 + L, h1, 0, -1] : [h0 + Math.sin(th) / kap, h1 + (1 - Math.cos(th)) / kap, Math.sin(th), -Math.cos(th)]; };
  const proj = (c, phi) => { const sp = Math.sin(phi), cp = Math.cos(phi), X = c[0] * sp, Z = c[0] * cp, nZ = c[2] * cp;
    return [cx + r * X, cy - r * (c[1] * ce - Z * se), c[1] * se + Z * ce, c[3] * se + nZ * ce, c[2] * sp, c[3] * ce - nZ * se]; };   // x, y, depth, normal z, x, y
  const M = 14, Q = 8, CS = [...Array(M + 1).keys()].map((i) => curve(i / M));
  const petals = [];
  for (let k = 0; k < n; k++) {
    const lo0 = k * da + gap, lo1 = (k + 1) * da - gap, pts = [];
    for (let i = 0; i <= M; i++) pts.push(proj(CS[i], lo0 + spin));
    for (let j = 1; j < Q; j++) pts.push(proj(CS[M], lerp(lo0, lo1, j / Q) + spin));
    for (let i = M; i >= 0; i--) pts.push(proj(CS[i], lo1 + spin));
    for (let j = 1; j < Q; j++) pts.push(proj(CS[0], lerp(lo1, lo0, j / Q) + spin));
    const mid = (lo0 + lo1) / 2 + spin, facing = [.3, .55, .8].reduce((s0, sv) => s0 + proj(curve(sv), mid)[3], 0) / 3;
    petals.push({ k, lo0, lo1, pts, z: pts.reduce((s0, p) => s0 + p[2], 0) / pts.length, facing });
  }
  petals.sort((p, q) => p.z - q.z);
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, cx, cy, lerp(r * 2.4, rg.R * 1.9, ev), lerp(.3, .16, ev), GOLD.base, GOLD.lit);
  const N = o.tiles ?? 2600, TL = bloomTiles(N, n), s0 = r * 2.9 / Math.sqrt(N), tileA = 1 - smooth(span(u, .55, .9));
  const outerFill = rad(ctx, cx - r * .38, cy - r * .42, r * 1.45, [[0, GOLD.lit], [.45, mixHex(GOLD.base, P.night1, .05)], [1, mixHex(GOLD.shade, P.night1, .45)]]);
  const innerFill = rad(ctx, cx, cy, lerp(r, rg.R * 1.1, ev), [[0, mixHex(GOLD.shade, P.night0, .3)], [.5, GOLD.base], [1, GOLD.lit]]);
  for (const pe of petals) {
    const { k, pts } = pe; slicePath(ctx, pts);
    const cxk = pts.reduce((s1, p) => s1 + p[0], 0) / pts.length, cyk = pts.reduce((s1, p) => s1 + p[1], 0) / pts.length; cen[k] = [cxk, cyk];
    const out = smooth(span(pe.facing, -.18, .18));
    ctx.fillStyle = innerFill; ctx.fill(); if (out > 0) { ctx.save(); ctx.globalAlpha *= out; ctx.fillStyle = outerFill; ctx.fill(); ctx.restore(); }
    // the tiles on the outer skin (only where it faces us)
    if (tileA > 0 && pe.facing > -.4) {
      const buckets = TONES.map(() => []);
      for (const [sv, w, q3, q4] of TL[k]) { const c = curve(sv), P = proj(c, lerp(pe.lo0, pe.lo1, w) + spin), nz = P[3]; if (nz < .04) continue;
        const L = Math.max(0, P[4] * LDIR[0] + P[5] * LDIR[1] + nz * LDIR[2]), lv = (.38 + .7 * L) * (.86 + .22 * q3), tone = Math.max(0, Math.min(TONES.length - 1, Math.floor(lv * (TONES.length - .01))));
        const sz = s0 * (.35 + .65 * Math.sqrt(nz)) * (.84 + .2 * q4) * clamp(nz * 8); buckets[tone].push(P[0] - sz / 2, P[1] - sz / 2, sz); }
      ctx.save(); ctx.globalAlpha *= tileA; slicePath(ctx, pts); ctx.clip();
      buckets.forEach((b, i) => { if (!b.length) return; ctx.fillStyle = TONES[i]; ctx.beginPath(); for (let j = 0; j < b.length; j += 3) ctx.rect(b[j], b[j + 1], b[j + 2], b[j + 2]); ctx.fill(); });
      ctx.restore();
    }
    slicePath(ctx, pts); ctx.strokeStyle = rgba(GOLD.core, lerp(.85, .55, ev)); ctx.lineWidth = lerp(2.4, 1.5, ev); ctx.stroke();
    if (k === o.lit && (o.litU ?? 0) > 0) { const lu = clamp(o.litU); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.core, .55 * lu); ctx.shadowColor = rgba(GOLD.lit, lu); ctx.shadowBlur = 30; ctx.fill(); ctx.restore(); halo(ctx, cxk, cyk, rg.R * .7, .4 * lu, GOLD.lit, GOLD.core); }
  }
  ctx.restore(); return cen;
}
// a thread of light from a to b (a slice → you, a window); u draws it from a. o { col, w, sag, a }
export function thread(ctx, a, b, u, o = {}) {
  if (u <= 0 || !a || !b) return; const e = clamp(u), sag = o.sag ?? 60, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + sag, N = 28;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(o.col || GOLD.lit, .85); ctx.lineWidth = o.w ?? 2.2; ctx.shadowColor = rgba(GOLD.lit, .9); ctx.shadowBlur = 10; ctx.beginPath();
  let last = a; for (let i = 0; i <= N * e; i++) { const p = i / N, q = 1 - p, x = q * q * a[0] + 2 * q * p * mx + p * p * b[0], y = q * q * a[1] + 2 * q * p * my + p * p * b[1]; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); last = [x, y]; } ctx.stroke(); ctx.restore();
  if (e < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.core, .9); ctx.beginPath(); ctx.arc(last[0], last[1], (o.w ?? 2.2) * 1.8, 0, 7); ctx.fill(); ctx.restore(); }
}

// ======================================================================= CONTRIBUTIONS: the cards your tiles are made of
// card(ctx, t, o): o { x, y (centre), w, kind 'answer' | 'review' | 'post' | 'photo' | 'profile' | 'ai' | 'q' | 'gen', u (arrive 0..1: rises
//   in), type 0..1 (its text types itself), mine 0..1 (gold edge = yours), label (caps above), rot, a, seed, deg 0..1 (scrambled: model
//   collapse), lab (small caps inside the card) }. Height follows from w (ratio by kind). Returns [x, y, w, h] of the card.
const CARD_H = { answer: .78, review: .62, post: .74, photo: .86, profile: .8, ai: .7, q: .5, gen: .62, plan: 1.25 };
export function card(ctx, t, o) {
  const u = clamp(o.u ?? 1), w = o.w ?? 380, h = w * (CARD_H[o.kind] ?? .7), x = o.x, y = o.y; if (u <= 0) return [x - w / 2, y - h / 2, w, h];
  const e = expoOut(u), r = prng(o.seed || 7), ty = clamp(o.type ?? 1), mine = clamp(o.mine ?? 0), deg = clamp(o.deg ?? 0), ai = o.kind === 'ai' || o.kind === 'gen';
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(x, y + (1 - e) * 60); ctx.rotate((o.rot ?? 0) + drift(t, .004, o.seed || 1)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(8, 12, w, h, 14); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, w, h, ai ? [[0, '#123a56'], [1, '#0b2038']] : [[0, '#1f2c66'], [1, '#121a46']]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 14); ctx.fill();
  ctx.strokeStyle = mine > 0 ? rgba(P.coat, .5 + .5 * mine) : ai ? rgba(CYAN.body, .6) : rgba('#8a9ad8', .45); ctx.lineWidth = mine > 0 ? 2 + 2 * mine : 1.5; ctx.stroke();
  if (mine > 0) halo(ctx, w / 2, h / 2, w * .8, .12 * mine, GOLD.lit, GOLD.core);
  const pad = w * .07, bar = (bx, by, bw, bh, col, k = 1) => { if (k <= 0) return; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(bx, by, bw * k, bh, bh / 2); ctx.fill(); };
  const txt = (n0, y0, maxW, col, step = w * .075) => { for (let i = 0; i < n0; i++) { const k = clamp(ty * n0 - i), jit = deg > 0 ? (r() - .5) * w * .25 * deg : 0, ww = maxW * (i === n0 - 1 ? .55 : .85 + r() * .15) * (1 - deg * r() * .6);
      bar(pad + Math.max(0, jit), y0 + i * step + (deg > 0 ? (r() - .5) * step * .5 * deg : 0), ww, w * .032, deg > .3 && r() < deg * .6 ? rgba('#8a95b8', .55) : col, k); } };
  const avatar = (ax, ay, ar, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(ax, ay, ar, 0, 7); ctx.fill(); };
  const k = o.kind;
  if (k === 'answer') {
    avatar(pad + w * .04, pad + w * .04, w * .04, rgba('#8a9ad8', .7)); bar(pad + w * .11, pad + w * .02, w * .5, w * .035, rgba('#a9b2d8', .55));
    T(ctx, '?', pad + w * .04, pad + w * .065, { size: w * .06, weight: 600, col: P.night0, align: 'center' });
    ctx.fillStyle = rgba('#8a9ad8', .3); ctx.fillRect(pad, pad + w * .13, w - pad * 2, 1.5);
    avatar(pad + w * .04, pad + w * .21, w * .04, mine > 0 ? P.coat : rgba(GOLD.lit, .8));
    ctx.fillStyle = rgba(GOLD.lit, .8); ctx.beginPath(); ctx.moveTo(w - pad - w * .04, pad + w * .19); ctx.lineTo(w - pad, pad + w * .25); ctx.lineTo(w - pad - w * .08, pad + w * .25); ctx.closePath(); ctx.fill();
    txt(5, pad + w * .3, w - pad * 2 - w * .02, rgba(P.cream, .85));
  } else if (k === 'review') {
    for (let i = 0; i < 5; i++) { const sx = pad + w * .035 + i * w * .07, sy = pad + w * .045, sr = w * .028; ctx.fillStyle = i < 4 || ty > .9 ? rgba(GOLD.lit, .95) : rgba('#8a9ad8', .5); ctx.beginPath(); for (let j = 0; j < 10; j++) { const an = -Math.PI / 2 + j * Math.PI / 5, rr = j % 2 ? sr * .45 : sr; ctx.lineTo(sx + Math.cos(an) * rr, sy + Math.sin(an) * rr); } ctx.closePath(); ctx.fill(); }
    txt(4, pad + w * .17, w - pad * 2, rgba(P.cream, .85));
  } else if (k === 'post' || k === 'profile') {
    avatar(pad + w * .055, pad + w * .055, w * .055, mine > 0 ? P.coat : rgba('#8a9ad8', .8)); bar(pad + w * .14, pad + w * .025, w * .34, w * .035, mine > 0 ? rgba(P.coat, .9) : rgba(P.cream, .75)); bar(pad + w * .14, pad + w * .075, w * .22, w * .025, rgba('#a9b2d8', .45));
    if (k === 'post') { txt(3, pad + w * .17, w - pad * 2, rgba(P.cream, .85)); ctx.fillStyle = rgba('#8a9ad8', .3); ctx.fillRect(pad, h - pad - w * .07, w - pad * 2, 1.5); for (let i = 0; i < 3; i++) { ctx.strokeStyle = rgba('#a9b2d8', .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(pad + w * .04 + i * w * .16, h - pad - w * .025, w * .02, 0, 7); ctx.stroke(); } }
    else { ctx.fillStyle = rgba('#8a9ad8', .25); ctx.fillRect(pad, pad + w * .16, w - pad * 2, 1.5); txt(4, pad + w * .24, w - pad * 2, rgba(P.cream, .7)); }
  } else if (k === 'photo') {
    const ph = h - pad * 2 - w * .1, px = pad, py = pad, pw = w - pad * 2;
    ctx.save(); ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 8); ctx.clip();
    ctx.fillStyle = lin(ctx, 0, py, 0, py + ph, [[0, '#3b2f6e'], [.6, '#c47a4a'], [1, '#f0b46a']]); ctx.fillRect(px, py, pw, ph);
    ctx.fillStyle = rgba(GOLD.core, .9); ctx.beginPath(); ctx.arc(px + pw * .66, py + ph * .62, pw * .07, 0, 7); ctx.fill();
    ctx.fillStyle = '#2a2350'; ctx.beginPath(); ctx.moveTo(px, py + ph); ctx.lineTo(px + pw * .28, py + ph * .45); ctx.lineTo(px + pw * .5, py + ph * .75); ctx.lineTo(px + pw * .72, py + ph * .52); ctx.lineTo(px + pw, py + ph * .85); ctx.lineTo(px + pw, py + ph); ctx.fill(); ctx.restore();
    bar(pad, h - pad - w * .045, (w - pad * 2) * .8, w * .032, rgba(P.cream, .85), ty);
    if (ty < 1 && ty > 0) { ctx.fillStyle = rgba(P.cream, Math.sin(t * 8) > 0 ? .9 : .2); ctx.fillRect(pad + (w - pad * 2) * .8 * ty + 4, h - pad - w * .05, 2.5, w * .042); }
  } else if (k === 'ai') {
    B.machine(ctx, pad + w * .05, pad + w * .05, w * .04, t, { pupil: false });
    txt(3, pad + w * .15, w - pad * 2, rgba('#d8f7ff', .8));
    for (let i = 0; i < 2; i++) { const qx = pad + i * (w - pad * 2) * .52, qy = h - pad - w * .2, qw = (w - pad * 2) * .46, qh = w * .17; ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(qx, qy, qw, qh, 8); ctx.stroke(); T(ctx, '“', qx + 10, qy + qh * .78, { size: qh * .8, serif: true, col: GOLD.lit }); bar(qx + qw * .3, qy + qh * .35, qw * .6, w * .022, rgba(P.cream, .7)); bar(qx + qw * .3, qy + qh * .62, qw * .4, w * .022, rgba(P.cream, .5)); }
  } else if (k === 'q') {
    T(ctx, '?', pad + w * .05, pad + w * .09, { size: w * .1, serif: true, col: STEEL.lit, align: 'center' }); txt(2, pad + w * .05, w - pad * 2 - w * .16, rgba(P.cream, .8)); ctx.save(); ctx.translate(w * .14, 0); ctx.restore();
  } else if (k === 'gen') {
    txt(5, pad + w * .04, w - pad * 2, rgba('#d8f7ff', .8), w * .085);
  }
  if (o.lab) T(ctx, o.lab, w - pad, h - pad * .55, { size: Math.max(12, w * .04), weight: 600, col: ai ? CYAN.body : INK.sub, align: 'right', spacing: .14 });
  ctx.restore();
  if (o.label) caps(ctx, o.label, x, y - h / 2 - 22 + (1 - e) * 60, span(u, .3, 1), { size: Math.max(16, w * .05), col: mine > 0 ? P.coat : GOLD.lit, align: 'center', spacing: .22 });
  return [x - w / 2, y - h / 2, w, h];
}

// ======================================================================= THE CHECK (a payment that needs a name) → folds into a slice
// check(ctx, t, o): o { x, y (centre), w, u, rot, payee (string | '' empty line with a blinking caret), amount, fold 0..1 (the paper folds
//   into a wedge: a different kind of payment), a, sign 0..1 }
export function check(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const w = o.w ?? 560, h = w * .44, e = expoOut(u), f = smooth(clamp(o.fold ?? 0));
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(o.x, o.y + (1 - e) * 50); ctx.rotate((o.rot ?? -.03) + drift(t, .006, 3));
  if (f > 0) {   // the fold: rectangle outline → wedge outline (same point count), paper → gold
    const rect = [], wdg = [], M = 40;
    for (let i = 0; i < M; i++) { const p = i / M * 4, s2 = p % 1, side = Math.floor(p); rect.push(side === 0 ? [-w / 2 + w * s2, -h / 2] : side === 1 ? [w / 2, -h / 2 + h * s2] : side === 2 ? [w / 2 - w * s2, h / 2] : [-w / 2, h / 2 - h * s2]); }
    const ws = wedge(0, 12, { x: 0, y: h * .9, R: h * 2.1, r0: h * .55, rot: -Math.PI / 2 - Math.PI / 12, gap: 0, m: 9, q: 11 });
    for (let i = 0; i < M; i++) wdg.push(ws[Math.floor(i / M * ws.length)]);
    ctx.beginPath(); rect.forEach((p, i) => { const q = wdg[i], x = lerp(p[0], q[0], f), y = lerp(p[1], q[1], f); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath();
    ctx.fillStyle = mixHex(PAPER.body, GOLD.base, f); ctx.fill(); ctx.strokeStyle = rgba(f > .5 ? GOLD.core : PAPER.edge, .9); ctx.lineWidth = 2; ctx.stroke();
    if (f > .6) halo(ctx, 0, 0, h * 1.4, .3 * (f - .6) / .4, GOLD.lit, GOLD.core);
    ctx.restore(); return;
  }
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 10, -h / 2 + 14, w, h, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();
  ctx.strokeStyle = rgba(PAPER.ink2, .35); ctx.lineWidth = 1.5; ctx.strokeRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24);
  const p = w * .06, ink = PAPER.ink, s = w * .03;
  T(ctx, 'PAY TO', -w / 2 + p, -h * .08, { size: s, weight: 600, col: PAPER.ink2, spacing: .16 });
  ctx.fillStyle = rgba(ink, .55); ctx.fillRect(-w / 2 + p + w * .16, -h * .06, w * .5, 2);
  if (o.payee) T(ctx, o.payee, -w / 2 + p + w * .18, -h * .1, { size: w * .05, serif: true, col: ink });
  else if (o.payee === '') { ctx.fillStyle = rgba(ink, Math.sin(t * 6) > 0 ? .8 : .1); ctx.fillRect(-w / 2 + p + w * .17, -h * .17, 2.5, w * .05); }
  ctx.strokeStyle = rgba(ink, .55); ctx.lineWidth = 2; ctx.strokeRect(w / 2 - p - w * .22, -h * .2, w * .22, h * .2);
  T(ctx, '$', w / 2 - p - w * .2, -h * .05, { size: w * .045, serif: true, col: PAPER.ink2 });
  if (o.amount) T(ctx, o.amount, w / 2 - p - w * .02, -h * .05, { size: w * .045, serif: true, col: ink, align: 'right' });
  T(ctx, 'AMOUNT', w / 2 - p - w * .22, -h * .25, { size: s * .8, weight: 600, col: PAPER.ink2, spacing: .16 });
  ctx.fillStyle = rgba(ink, .4); ctx.fillRect(w / 2 - p - w * .34, h * .28, w * .34, 2);
  if ((o.sign ?? 0) > 0) { ctx.strokeStyle = rgba(ink, .8); ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= 30 * clamp(o.sign); i++) { const q = i / 30, xx = w / 2 - p - w * .32 + q * w * .3, yy = h * .24 - Math.sin(q * 14) * h * .04 * (1 - q * .5); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.fillStyle = rgba(PAPER.ink2, .28); ctx.fillRect(-w / 2 + p, h * .2, w * .36, h * .05); ctx.fillRect(-w / 2 + p, -h * .34, w * .26, h * .05);
  ctx.restore();
}

// ======================================================================= THE FUND (Alaska's, the public one): a glass reservoir of gold
// fund(ctx, t, o): o { x, y (bottom centre), w, h, level 0..1, inflow 0..1 (a gold pipe pours in from the top left), out 0..1 (the tap),
//   gap 0..1 (the pipe to the payout is broken: the gap), owner 0..1 (a bigger block closes around it: owned by the company), glass 0..1
//   (the walls turn clear: run in the open), label, a }. Returns { tap: [x, y] }
export function fund(ctx, t, o = {}) {
  const x = o.x ?? 960, y = o.y ?? 760, w = o.w ?? 260, h = o.h ?? 300, a = o.a ?? 1, lv = clamp(o.level ?? .6), res = { tap: [x + w * .5 + 40, y - h * .12] }; if (a <= 0) return res;
  ctx.save(); ctx.globalAlpha *= a;
  const own = clamp(o.owner ?? 0);
  if (own > 0) { ctx.save(); ctx.globalAlpha *= own; ctx.fillStyle = rgba(STEEL.deep, .9); ctx.strokeStyle = rgba(STEEL.lit, .55); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(x - w * .95, y - h * 1.45, w * 1.9, h * 1.55, 18); ctx.fill(); ctx.stroke(); ctx.restore(); }
  halo(ctx, x, y - h * lv * .5, w * 1.5, .25 * lv, GOLD.base, GOLD.lit);
  // the tank
  ctx.fillStyle = rgba('#1a2560', .55 * (1 - clamp(o.glass ?? 0) * .6)); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, 26); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, 26); ctx.clip();
  const ly = y - h * lv + Math.sin(t * 1.3) * 3;
  ctx.fillStyle = lin(ctx, 0, ly, 0, y, [[0, GOLD.lit], [.4, GOLD.base], [1, GOLD.shade]]); ctx.beginPath(); ctx.moveTo(x - w, y + 10); ctx.lineTo(x - w, ly); for (let i = 0; i <= 24; i++) ctx.lineTo(x - w / 2 + i / 24 * w, ly + Math.sin(i * .8 + t * 1.6) * 3); ctx.lineTo(x + w, ly); ctx.lineTo(x + w, y + 10); ctx.fill();
  const r = prng(4); for (let i = 0; i < 18; i++) { const ph = (t * .15 + r()) % 1, bx = x - w / 2 + 20 + r() * (w - 40), by = lerp(y - 10, ly + 6, ph); ctx.fillStyle = rgba(GOLD.core, .5 * Math.sin(Math.PI * ph)); ctx.fillRect(bx, by, 4, 4); }
  ctx.restore();
  ctx.strokeStyle = rgba(P.cream, .55 + .3 * clamp(o.glass ?? 0)); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, 26); ctx.stroke();
  ctx.fillStyle = rgba(P.cream, .12); ctx.fillRect(x - w / 2 + 16, y - h + 24, 8, h - 60);
  // inflow pipe (top left) and tap (right)
  const inf = clamp(o.inflow ?? 0);
  if (inf > 0) { ctx.strokeStyle = STEEL.shade; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x - w * 1.4, y - h - 60); ctx.lineTo(x - w * .2, y - h - 60); ctx.lineTo(x - w * .2, y - h + 10); ctx.stroke();
    for (let i = 0; i < 6; i++) { const ph = (t * .5 + i / 6) % 1; drop(ctx, x - w * .2, lerp(y - h - 40, ly - 6, ph), 5 * inf, inf * Math.sin(Math.PI * ph)); } }
  const outU = clamp(o.out ?? 0), gap = clamp(o.gap ?? 0);
  ctx.strokeStyle = STEEL.shade; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x + w / 2, y - h * .12); ctx.lineTo(x + w / 2 + 40, y - h * .12); ctx.stroke();
  res.tap = [x + w / 2 + 40, y - h * .12];
  if (o.label) caps(ctx, o.label, x, y + 44, 1, { size: 22, col: GOLD.lit, align: 'center', spacing: .22 });
  ctx.restore(); return res;
}
// pipe(ctx, a, b, o): a pipe from a to b; o { gap 0..1 (a missing piece in the middle), flow 0..1 (gold drops travel), t, w }
export function pipe(ctx, t, a, b, o = {}) {
  const w = o.w ?? 14, gap = clamp(o.gap ?? 0), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len, gl = len * .16 * gap;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col || STEEL.shade; ctx.lineWidth = w; ctx.lineCap = 'butt';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(mx - ux * gl, my - uy * gl); ctx.moveTo(mx + ux * gl, my + uy * gl); ctx.lineTo(b[0], b[1]); ctx.stroke();
  if (gap > .05) { ctx.strokeStyle = rgba(AMBER.lit, .8 * gap); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(mx - ux * gl, my - uy * gl); ctx.lineTo(mx + ux * gl, my + uy * gl); ctx.stroke(); ctx.setLineDash([]); }
  const fl = clamp(o.flow ?? 0); if (fl > 0) for (let i = 0; i < 5; i++) { const ph = ((t * .35 + i / 5) % 1); if (gap > .05 && ph > .5) continue; drop(ctx, lerp(a[0], b[0], ph), lerp(a[1], b[1], ph) - w * .2, w * .32, fl * Math.sin(Math.PI * ph)); }
  ctx.restore();
}

// ======================================================================= PEOPLE IN NUMBERS: crowd, billions
// crowd(ctx, t, o): a square full of people in perspective rows. o { x0, x1 (near row extent), yN (near row feet), yF (far row), rows, per (per near
//   row), h (near height), seed, lit (fn(i) → 0..1 gold), dim, a, gap (hole for you: index skipped) }. Returns positions [[x, y, h], …]
const CROWD = new Map();
export function crowd(ctx, t, o = {}) {
  const rows = o.rows ?? 7, per = o.per ?? 22, key = `${o.seed || 3}:${rows}:${per}`; if (!CROWD.has(key)) { const r = prng(o.seed || 3), L = []; for (let j = 0; j < rows; j++) for (let i = 0; i < per + j * 2; i++) L.push([j, i, r(), r(), r()]); CROWD.set(key, L); }
  const x0 = o.x0 ?? 80, x1 = o.x1 ?? 1840, yN = o.yN ?? 840, yF = o.yF ?? 560, hN = o.h ?? 90, res = [];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  const L = CROWD.get(key);
  for (let idx = L.length - 1; idx >= 0; idx--) {
    const [j, i, r1, r2, r3] = L[idx], f = 1 - j / Math.max(1, rows - 1), sc = lerp(.35, 1, f * f), n = per + j * 2, cx = (x0 + x1) / 2, half = (x1 - x0) / 2 * lerp(.62, 1, f);
    const px = cx - half + (i + .5 + (r1 - .5) * .5) / n * half * 2, py = lerp(yF, yN, f * f) + (r2 - .5) * 10 * sc, hh = hN * sc * (.85 + r3 * .25);
    res[idx] = [px, py, hh]; if (o.skip && o.skip(idx, px, py)) continue;
    const lit = o.lit ? o.lit(idx, px, py) : 0, dim = o.dim ?? 0;
    mini(ctx, px, py, hh, mixHex(mixHex(NIGHT.d, '#3d4c8e', r3 * .5 * f), P.night0, dim * .5 + (1 - f) * .3), lit);
  }
  ctx.restore(); return res;
}

// ======================================================================= ALASKA: snow, mountains, the oil below, the houses
// alaska(ctx, t, o): o { gy (ground line y), under 0..1 (the cut below the ground: strata and the oil pocket appear), oil 0..1 (its glow),
//   houses (n), lines 0..1 (from the oil to every house), pipe 0..1 (the pipeline on stilts), dusk 0..1, a, dx (pan) }. Returns { houses: [[x, y]], oil: [x, y] }
export function alaska(ctx, t, o = {}) {
  const gy = o.gy ?? 700, a = o.a ?? 1, res = { houses: [], oil: [960 + (o.dx ?? 0), gy + 230] }; if (a <= 0) return res;
  ctx.save(); ctx.globalAlpha *= a; const dx = o.dx ?? 0, r = prng(12);
  // mountains (two ranges with snow caps)
  for (let l = 0; l < 2; l++) { const base = gy - (l ? 0 : 40), hh = l ? 260 : 360, col = l ? '#26305e' : '#1b2350', snow = l ? '#cfd8f0' : '#aeb9dc';
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-200, base); const pk = [];
    for (let x = -200; x <= W + 200; x += 140) { const py = base - hh * (.35 + .65 * Math.abs(Math.sin(x * .0031 + l * 2.1)) * (.7 + .3 * Math.sin(x * .011 + l))); ctx.lineTo(x + dx * (.3 + l * .3), py); pk.push([x + dx * (.3 + l * .3), py]); }
    ctx.lineTo(W + 200, base); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(snow, l ? .55 : .35); for (const [px, py] of pk) { if (py > base - hh * .55) continue; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 46, py + 52); ctx.lineTo(px - 14, py + 40); ctx.lineTo(px + 8, py + 58); ctx.lineTo(px + 44, py + 50); ctx.closePath(); ctx.fill(); } }
  // the snow plain
  ctx.fillStyle = lin(ctx, 0, gy, 0, gy + 200, [[0, '#b8c3e2'], [.05, '#8f9bc6'], [1, '#55608f']]); ctx.fillRect(-W, gy, W * 3, 220);
  // the cut below: strata and the oil pocket
  const un = clamp(o.under ?? 0);
  ctx.fillStyle = lin(ctx, 0, gy + 40, 0, H + 400, [[0, '#2a2a4a'], [1, '#10122a']]); ctx.fillRect(-W, gy + 60, W * 3, 1200);
  for (let i = 0; i < 5; i++) { ctx.fillStyle = rgba('#3a3558', .35 + .1 * i); ctx.fillRect(-W, gy + 110 + i * 70, W * 3, 3); }
  if (un > 0) { const [ox, oy] = res.oil, og = clamp(o.oil ?? 1);
    halo(ctx, ox, oy, 420, .35 * og * un, GOLD.base, GOLD.lit);
    ctx.fillStyle = rad(ctx, ox - 60, oy - 30, 420, [[0, mixHex('#3a2a10', GOLD.lit, .35 * og)], [.6, '#2a1d0c'], [1, '#120c06']]); ctx.beginPath(); ctx.ellipse(ox, oy, 380 * un, 90 * un, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(GOLD.lit, .6 * og * un); ctx.lineWidth = 2; ctx.stroke(); }
  // the houses (lit windows) and the pipeline
  const n = o.houses ?? 7;
  for (let i = 0; i < n; i++) { const hx = 260 + i * (1400 / Math.max(1, n - 1)) + dx * .9 + (r() - .5) * 60, hw = 70 + r() * 30, hh2 = 50 + r() * 16;
    ctx.fillStyle = '#2e3766'; ctx.fillRect(hx - hw / 2, gy - hh2, hw, hh2 + 4); ctx.beginPath(); ctx.moveTo(hx - hw / 2 - 8, gy - hh2); ctx.lineTo(hx, gy - hh2 - 34); ctx.lineTo(hx + hw / 2 + 8, gy - hh2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba('#e9eef9', .7); ctx.beginPath(); ctx.moveTo(hx - hw / 2 - 8, gy - hh2); ctx.lineTo(hx, gy - hh2 - 34); ctx.lineTo(hx + hw / 2 + 8, gy - hh2); ctx.lineTo(hx + hw / 2, gy - hh2 + 6); ctx.lineTo(hx, gy - hh2 - 26); ctx.lineTo(hx - hw / 2, gy - hh2 + 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(hx - 12, gy - hh2 + 16, 24, 20); res.houses.push([hx, gy - hh2 / 2]); }
  const pp = clamp(o.pipe ?? 0); if (pp > 0) { ctx.strokeStyle = rgba('#7d89b8', pp); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-60 + dx, gy - 26); ctx.lineTo(lerp(-60, W + 60, pp) + dx, gy - 26); ctx.stroke(); for (let x = -40; x < lerp(-60, W + 60, pp); x += 90) { ctx.fillStyle = rgba('#7d89b8', pp); ctx.fillRect(x + dx, gy - 26, 4, 26); } }
  const ln = clamp(o.lines ?? 0); if (ln > 0 && un > 0) for (const hp of res.houses) thread(ctx, res.oil, [hp[0], gy - 4], ln, { sag: -40, w: 1.6, a: .8 });
  ctx.restore(); return res;
}

// ======================================================================= institutions, gates, shelves (explainer objects)
// court(ctx, x, y, s, u, o): a court as a plain building sign (pediment, four columns, steps), STEEL; NOT a scale. o { ruling 0..1 (an empty
//   verdict line under it, a caret blinks), label }
export function court(ctx, t, x, y, s, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)); ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - e) * 40);
  ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.moveTo(-s, -s * .62); ctx.lineTo(0, -s * .95); ctx.lineTo(s, -s * .62); ctx.closePath(); ctx.fill();
  ctx.fillRect(-s, -s * .6, s * 2, s * .1); for (let i = 0; i < 4; i++) ctx.fillRect(-s * .82 + i * s * .5, -s * .46, s * .14, s * .62); ctx.fillRect(-s * 1.08, s * .18, s * 2.16, s * .1); ctx.fillRect(-s * 1.18, s * .3, s * 2.36, s * .1);
  if (o.label) caps(ctx, o.label, 0, s * .72, 1, { size: Math.max(16, s * .16), col: STEEL.lit, align: 'center', spacing: .22 });
  ctx.restore();
}
// gate(ctx, t, x, y, h, close 0..1): a barrier gate across a path (two posts, a bar that swings down); o { col }
export function gate(ctx, t, x, y, h, close, o = {}) {
  const k = sineIO(clamp(close)), col = o.col || STEEL.lit; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = col; ctx.fillRect(x - 8, y - h, 16, h); ctx.beginPath(); ctx.arc(x, y - h, 12, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(x, y - h * .85); ctx.rotate(lerp(-1.35, 0, k)); ctx.fillStyle = col; ctx.fillRect(0, -7, h * 1.3, 14); for (let i = 0; i < 4; i++) { ctx.fillStyle = rgba(AMBER.base, .9); ctx.fillRect(h * (.15 + i * .3), -7, h * .13, 14); } ctx.restore();
  ctx.restore();
}
// door(ctx, t, x, y, w, h, bolt 0..1): a door with a sliding bolt (the website with a lock on the door) — not a padlock
export function door(ctx, t, x, y, w, h, bolt, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = STEEL.deep; ctx.fillRect(x - w / 2 - 14, y - h - 14, w + 28, h + 14);
  ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, '#2b3a78'], [1, '#1d2858']]); ctx.fillRect(x - w / 2, y - h, w, h);
  ctx.strokeStyle = rgba(STEEL.lit, .4); ctx.lineWidth = 2; ctx.strokeRect(x - w / 2 + 14, y - h + 14, w - 28, h * .42); ctx.strokeRect(x - w / 2 + 14, y - h * .5, w - 28, h * .42);
  const k = sineIO(clamp(bolt)), by = y - h * .52; ctx.fillStyle = STEEL.lit; ctx.fillRect(x + w / 2 - 70, by - 12, 50, 24); ctx.fillRect(x + w / 2 - 50 + 60 * k - 40, by - 6, 60, 12); ctx.fillRect(x + w / 2 + 6, by - 14, 16, 28);
  ctx.restore();
}
// shelf(ctx, t, x, y, w, o): a shelf of book spines; o { gold (index of the spine on a gold thread), n, a }. Returns that spine's [x, y]
export function shelf(ctx, t, x, y, w, o = {}) {
  const n = o.n ?? 14, r = prng(o.seed || 9); let xx = x - w / 2, res = null; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = NIGHT.edge; ctx.fillRect(x - w / 2 - 10, y, w + 20, 10);
  for (let i = 0; i < n; i++) { const bw = w / n * (.7 + r() * .3), bh = 90 + r() * 50, col = ['#36457e', '#2c3a6e', '#4a4f86', '#3b3170'][i % 4], isG = i === o.gold;
    ctx.fillStyle = isG ? GOLD.base : col; ctx.fillRect(xx, y - bh, bw - 3, bh); ctx.fillStyle = rgba(P.cream, isG ? .6 : .18); ctx.fillRect(xx + 3, y - bh + 14, bw - 9, 3); ctx.fillRect(xx + 3, y - 22, bw - 9, 3);
    if (isG) { halo(ctx, xx + bw / 2, y - bh / 2, 120, .35, GOLD.lit, GOLD.core); res = [xx + bw / 2, y - bh]; } xx += bw; }
  ctx.restore(); return res;
}
// a book (closed, standing a little turned) for $3,000 PER BOOK
export function bookC(ctx, t, x, y, h, o = {}) { const w = h * .7; ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.rotate(o.rot ?? -.06);
  ctx.fillStyle = mixHex(PAPER.edge, P.cream, .4); ctx.fillRect(-w / 2 + 8, -h + 6, w, h - 6); ctx.fillStyle = o.col || '#3a4a8c'; ctx.beginPath(); ctx.roundRect(-w / 2, -h, w, h, 6); ctx.fill();
  ctx.fillStyle = rgba(GOLD.lit, .85); ctx.fillRect(-w / 2 + w * .18, -h * .78, w * .64, h * .05); ctx.fillRect(-w / 2 + w * .26, -h * .68, w * .48, h * .03); ctx.fillStyle = rgba(P.night0, .4); ctx.fillRect(-w / 2, -h, w * .08, h); ctx.restore(); }

// ======================================================================= numbers
// barPair(ctx, t, o): two vertical bars to compare (Stack Overflow 200,000 → 3,862). o { x, y (base), w, H (height of the bigger), v: [a, b],
//   labels: [[top, sub], [top, sub]], u (grow), u2 (the second one), col, col2 }
export function barPair(ctx, t, o) {
  const [va, vb] = o.v, mx = Math.max(va, vb), bw = o.w ?? 160, Hh = o.H ?? 420, gap = o.gap ?? 260, x = o.x ?? 960, y = o.y ?? 780;
  [[va, o.u ?? 1, o.col || STEEL.base, 0], [vb, o.u2 ?? 1, o.col2 || AMBER.base, 1]].forEach(([v, u, col, i]) => {
    if (u <= 0) return; const bx = x + (i ? gap / 2 : -gap / 2 - bw), hh = Math.max(3, Hh * v / mx * sineIO(clamp(u)));
    ctx.fillStyle = lin(ctx, 0, y - hh, 0, y, [[0, mixHex(col, P.cream, .25)], [1, col]]); ctx.fillRect(bx, y - hh, bw, hh);
    const [top, sub] = o.labels[i]; bigNumAt(ctx, top, bx + bw / 2, y - hh - 30, 64, span(u, .3, 1));
    caps(ctx, sub, bx + bw / 2, y + 42, span(u, .2, .8), { size: 19, col: INK.sub, align: 'center', spacing: .16 });
  });
  ctx.fillStyle = rgba(P.cream, .4); ctx.fillRect(x - gap / 2 - bw - 40, y, gap + bw * 2 + 80, 2);
}
const bigNumAt = (ctx, s, x, y, size, u) => { if (u > 0) big(ctx, [[s, .6]], x, y, size, u, { align: 'center' }); };
// pctBar(ctx, t, o): one 100 % bar split in two (machine-written vs human). o { x, y, w, h, p (0..1 of part A), u, colA, colB, labA, labB, title }
export function pctBar(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = o.x, y = o.y, w = o.w ?? 1000, h = o.h ?? 56, pa = o.p * sineIO(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1);
  ctx.fillStyle = rgba(NIGHT.d, .9); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.clip(); ctx.fillStyle = o.colA || CYAN.deep; ctx.fillRect(x, y, w * pa, h); ctx.fillStyle = o.colB || GOLD.base; ctx.fillRect(x + w * pa, y, w * (1 - pa) * clamp(u * 1.5 - .3), h); ctx.restore();
  if (o.title) caps(ctx, o.title, x, y - 22, 1, { size: 21, col: P.cream, spacing: .18 });
  if (o.labA) caps(ctx, o.labA, x + 14, y + h / 2 + 8, span(u, .5, 1), { size: 20, col: P.cream, spacing: .14 });
  if (o.labB) caps(ctx, o.labB, x + w - 14, y + h / 2 + 8, span(u, .6, 1), { size: 20, col: P.night0, align: 'right', spacing: .14 });
  ctx.restore();
}
// arrow(ctx, a, b, u, o): a drawn arrow from a to b (line + head), o { col, w, head }
export function arrow(ctx, a, b, u, o = {}) {
  if (u <= 0) return; const e = sineIO(clamp(u)), x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e), an = Math.atan2(b[1] - a[1], b[0] - a[0]), hd = o.head ?? 18;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col || P.cream; ctx.fillStyle = o.col || P.cream; ctx.lineWidth = o.w ?? 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(x, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * 4, y + Math.sin(an) * 4); ctx.lineTo(x - Math.cos(an - .45) * hd, y - Math.sin(an - .45) * hd); ctx.lineTo(x - Math.cos(an + .45) * hd, y - Math.sin(an + .45) * hd); ctx.closePath(); ctx.fill(); ctx.restore();
}
// loopTrack(ctx, t, o): a closed loop (ellipse) the machine's output travels on back into its own intake. o { x, y, rx, ry, u (drawn),
//   cards (n), deg (0..1: the cards on it scramble), gold 0..1 (one gold tile rides in from outside), speed }
export function loopTrack(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const { x, y, rx, ry } = o, n = o.cards ?? 6;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = rgba(CYAN.body, .55); ctx.lineWidth = 3; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sineIO(u)); ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < n; i++) { const ph = ((t * (o.speed ?? .05) + i / n) % 1), an = -Math.PI / 2 + ph * Math.PI * 2; if (ph > u) continue;
    card(ctx, t, { x: x + Math.cos(an) * rx, y: y + Math.sin(an) * ry, w: o.cw ?? 120, kind: 'gen', deg: clamp((o.deg ?? 0) * (.6 + .4 * Math.sin(i * 2.1) ** 2)), seed: 40 + i, u: 1 }); }
  ctx.restore();
}
// plane(ctx, t, o): a dark surface in perspective (cards land on it: the plans "on the table"). o { y0 (far edge), y1 (near), w0, w1, a }.
// planeAt(o, u, v): u 0..1 across, v 0..1 far→near → screen [x, y, scale]
export function plane(ctx, t, o = {}) {
  const y0 = o.y0 ?? 520, y1 = o.y1 ?? 1080, w0 = o.w0 ?? 1300, w1 = o.w1 ?? 2600, cx = o.cx ?? W / 2; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, mixHex(NIGHT.c, P.night0, .2)], [1, P.night0]]); ctx.beginPath(); ctx.moveTo(cx - w0 / 2, y0); ctx.lineTo(cx + w0 / 2, y0); ctx.lineTo(cx + w1 / 2, y1); ctx.lineTo(cx - w1 / 2, y1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .3); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - w0 / 2, y0); ctx.lineTo(cx + w0 / 2, y0); ctx.stroke();
  ctx.strokeStyle = rgba(STEEL.shade, .18); ctx.lineWidth = 1; for (let i = 1; i < 8; i++) { const v = i / 8, yy = lerp(y0, y1, v * v), ww = lerp(w0, w1, v * v); ctx.beginPath(); ctx.moveTo(cx - ww / 2, yy); ctx.lineTo(cx + ww / 2, yy); ctx.stroke(); }
  ctx.restore();
}
export const planeAt = (o, u, v) => { const y0 = o.y0 ?? 520, y1 = o.y1 ?? 1080, w0 = o.w0 ?? 1300, w1 = o.w1 ?? 2600, cx = o.cx ?? W / 2, vv = v * v, ww = lerp(w0, w1, vv); return [cx + (u - .5) * ww, lerp(y0, y1, vv), lerp(w0, w1, vv) / w1]; };
// planCard(ctx, t, o): a plan on paper: o { x, y, w, u, plate (caps), title (caps, serif), rot, sign 0..1 (signature line), hook 0..1 (an
//   amber catch mark at the edge), shine 0..1, a, lines }
export function planCard(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const w = o.w ?? 300, h = w * 1.25, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(o.x, o.y - (1 - e) * 120); ctx.rotate((o.rot ?? 0) * e + drift(t, .004, o.seed || 2)); ctx.scale(o.k ?? 1, o.k ?? 1);
  if ((o.shine ?? 0) > 0) halo(ctx, 0, 0, w * 1.4, .5 * o.shine, GOLD.lit, GOLD.core);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 12, w, h, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 8); ctx.fill();
  const p = w * .09;
  if (o.plate) { ctx.fillStyle = PAPER.ink; ctx.fillRect(-w / 2 + p, -h / 2 + p, w - p * 2, w * .13); T(ctx, o.plate, 0, -h / 2 + p + w * .092, { size: w * .065, weight: 600, col: P.cream, align: 'center', spacing: .16 }); }
  if (o.title) wrap(o.title, w * .09, w - p * 2).forEach((ln, i) => T(ctx, ln, 0, -h / 2 + p + w * .3 + i * w * .11, { size: w * .09, serif: true, col: PAPER.ink, align: 'center' }));
  const r = prng(o.seed || 3); for (let i = 0; i < (o.lines ?? 4); i++) { ctx.fillStyle = rgba(PAPER.ink2, .3); ctx.fillRect(-w / 2 + p, -h / 2 + w * .62 + i * w * .085, (w - p * 2) * (.6 + r() * .4), w * .028); }
  ctx.strokeStyle = rgba(PAPER.ink, .55); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-w / 2 + p, h / 2 - p * 1.2); ctx.lineTo(-w / 2 + p + w * .45, h / 2 - p * 1.2); ctx.stroke();
  if ((o.sign ?? 0) > 0) { ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 24 * clamp(o.sign); i++) { const q = i / 24; ctx.lineTo(-w / 2 + p + q * w * .42, h / 2 - p * 1.35 - Math.sin(q * 12) * w * .02); } ctx.stroke(); }
  if ((o.hook ?? 0) > 0) { const k = expoOut(clamp(o.hook)); ctx.strokeStyle = AMBER.lit; ctx.lineWidth = w * .03; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(w / 2 - p * .2, -h * .05 - (1 - k) * 40); ctx.lineTo(w / 2 - p * .2, h * .12); ctx.arc(w / 2 - p * .2 - w * .06, h * .12, w * .06, 0, Math.PI * k); ctx.stroke(); }
  ctx.restore();
}
// houses(ctx, t, o): a street of small houses at night (households). o { y (ground), n, x0, x1, lit 0..1, gold (fn(i) → 0..1), a }. Returns roof points
export function houses(ctx, t, o = {}) {
  const n = o.n ?? 9, y = o.y ?? 820, x0 = o.x0 ?? 140, x1 = o.x1 ?? 1780, r = prng(o.seed || 14), out = []; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.fillRect(-W, y, W * 3, 400);
  for (let i = 0; i < n; i++) { const hx = lerp(x0, x1, n > 1 ? i / (n - 1) : .5) + (r() - .5) * 30, hw = 120 + r() * 50, hh = 90 + r() * 40, g = o.gold ? o.gold(i) : 0;
    ctx.fillStyle = mixHex('#2a3468', '#3a3a6e', r()); ctx.fillRect(hx - hw / 2, y - hh, hw, hh); ctx.beginPath(); ctx.moveTo(hx - hw / 2 - 12, y - hh); ctx.lineTo(hx, y - hh - 60); ctx.lineTo(hx + hw / 2 + 12, y - hh); ctx.closePath(); ctx.fill();
    ctx.fillStyle = g > 0 ? rgba(mixHex('#f5dca0', GOLD.lit, g), .95) : rgba('#f5dca0', .6 * (o.lit ?? 1)); ctx.fillRect(hx - hw * .3, y - hh * .7, hw * .22, hh * .3); ctx.fillRect(hx + hw * .08, y - hh * .7, hw * .22, hh * .3);
    if (g > 0) halo(ctx, hx, y - hh * .55, hw, .3 * g, GOLD.lit, GOLD.core); out.push([hx, y - hh - 60]); }
  ctx.restore(); return out;
}

// ======================================================================= THE WORLD OF THE LEITBILD (thumbnail A) as one stage
// world(ctx, t, o): night (or dawn) sky, the city, the machine building with its port, THE GLOBE being eaten, the rooftop with you.
//   o { dawn, cityLit, cityGold, cityY, hull: {…hull opts} | false, globe: {…globe opts} | false, roof: {x0, x1, y} | false,
//   you: {x, h, pose, look, …} | false, stream (0..1), feed }. Returns { g (globe result), h (hull result), you: [x, y] (feet), head: [x, y] }
export const WORLD = { g: { x: 1110, y: 400, r: 300 }, h: { x: 1640, y: 420, r: 190 }, roof: { x0: -40, x1: 700, y: 900 }, you: { x: 470, h: 110 } };
export function world(ctx, t, o = {}) {
  const res = {};
  sky(ctx, t, { dawn: o.dawn ?? 0, hor: 840, stars: o.stars ?? 110 });
  res.win = city(ctx, t, { y: o.cityY ?? 1080, lit: o.cityLit ?? .5, gold: o.cityGold ?? 0, warm: o.dawn ?? 0, seed: o.seed || 21 });
  const hh = o.hull === false ? null : { ...WORLD.h, glow: .8, feed: .6, ...(o.hull || {}) };
  if (hh) res.h = hull(ctx, t, hh);
  const gg = o.globe === false ? null : { ...WORLD.g, bite: .85, stream: o.stream ?? 1, ...(o.globe || {}) };
  if (gg) res.g = globe(ctx, t, { to: hh ? [hh.x + hh.r * .1, hh.y] : undefined, ...gg });
  const rf = o.roof === false ? null : { ...WORLD.roof, ant: true, ...(o.roof || {}) };
  if (rf) rooftop(ctx, t, { ...rf, warm: o.dawn ?? 0 });
  const yo = o.you === false ? null : { ...WORLD.you, ...(o.you || {}) };
  if (yo) { const fy = (rf ? rf.y : 900) - 14; du(ctx, yo.x, fy, yo.h, { pose: 'look', look: .65 + .08 * Math.sin(t * .5), light: 1, back: .5, hood: false, ...yo }); res.you = [yo.x, fy]; res.head = [yo.x, fy - yo.h * .92]; }
  return res;
}

// ======================================================================= more stage pieces (chapters 1–9)
// paperQuote(ctx, t, o): an official statement on cream paper, the exact words in ink, each rising on its spoken time (o.times) or one after
//   another over u. o { x (centre), y (top), w, size, quote, times, name (caps under the paper), src, u, out, rot }. Returns [x, y, w, h]
export function paperQuote(ctx, t, o) {
  const u = clamp(o.u ?? 1), size = o.size ?? 44, w = o.w ?? 1100, pad = size * 1.1, lines = wrap(o.quote, size, w - pad * 2), h = lines.length * size * 1.3 + pad * 2.2;
  const x = o.x ?? W / 2, y = o.y ?? 200, e = expoOut(u), out = clamp(o.out ?? 0); if (u <= 0) return [x - w / 2, y, w, h];
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (1 - out); ctx.translate(x, y + h / 2 + (1 - e) * 60); ctx.rotate((o.rot ?? -.012) + drift(t, .002, 5)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(12, 18, w, h, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 6); ctx.fill();
  ctx.fillStyle = rgba(PAPER.ink, .8); ctx.fillRect(pad, pad * .55, w * .18, 3);
  let n = 0; const N = o.quote.split(' ').length, tw = o.times;
  lines.forEach((ln, i) => { let xx = pad; for (const wd of ln.split(' ')) { const k = tw && tw[n] != null ? span(t, tw[n] - .1, tw[n] + .3) * clamp(u * 3) : span(u, .1 + .7 * n / N, .3 + .7 * n / N);
      if (k > 0) T(ctx, wd, xx, pad + size * .9 + i * size * 1.3 + (1 - rise(k)) * size * .4, { size, serif: true, col: PAPER.ink, a: rise(k) }); xx += measure(wd + ' ', size, true); n++; } });
  ctx.restore();
  if (o.name) caps(ctx, o.name, x, y + h + 56, span(u, .5, .9) * (1 - out), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 });
  if (o.src) caps(ctx, o.src, x, y + h + 90, span(u, .6, 1) * (1 - out), { size: 17, col: INK.sub, align: 'center', spacing: .16 });
  return [x - w / 2, y, w, h];
}
// tunnel(ctx, t, o): inside the machine's port: rings recede to a gold core, tiles stream inward. o { x, y, R, feed, a }
export function tunnel(ctx, t, o = {}) {
  const x = o.x ?? 1100, y = o.y ?? 470, R0 = o.R ?? 900, sp = .06 + .1 * (o.feed ?? .6), r = prng(61);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = rad(ctx, x, y, R0 * 1.3, [[0, GOLD.core], [.06, GOLD.lit], [.2, mixHex(GOLD.shade, P.night0, .35)], [.55, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  for (let i = 0; i < 9; i++) { const ph = ((t * sp + i / 9) % 1), rr = R0 * Math.pow(.04, ph); ctx.strokeStyle = rgba(STEEL.shade, .55 * clamp(ph * 4) * clamp((1 - ph) * 3)); ctx.lineWidth = Math.max(1, 26 * (1 - ph)); ctx.beginPath(); ctx.ellipse(x, y, rr, rr * .92, 0, 0, 7); ctx.stroke(); }
  for (let i = 0; i < 130; i++) { const an = r() * Math.PI * 2, off = r(), ph = ((t * sp * (o.pk ?? 1.6) + off) % 1), rr = R0 * .9 * Math.pow(.03, ph), s = 26 * (1 - ph) + 2;
    ctx.fillStyle = rgba(r() < .3 ? GOLD.core : GOLD.lit, .9 * clamp(ph * 6) * clamp((1 - ph) * 5)); ctx.save(); ctx.translate(x + Math.cos(an) * rr, y + Math.sin(an) * rr * .92); ctx.rotate(an + t * .3); ctx.fillRect(-s / 2, -s / 2, s, s); ctx.restore(); }
  halo(ctx, x, y, R0 * .25, .6, GOLD.lit, GOLD.core);
  ctx.restore();
}
// a card flying from p0 into the tunnel's core at p1: k 0..1 (scale shrinks toward the core)
export function intoCore(ctx, t, o) { const k = clamp(o.k), e = expoIn(k), x = lerp(o.p0[0], o.p1[0], e), y = lerp(o.p0[1], o.p1[1], e); if (k >= 1) return; card(ctx, t, { ...o, x, y, w: (o.w ?? 260) * lerp(1, .05, e), u: 1, a: (o.a ?? 1) * clamp((1 - k) * 6) }); }
// a weight (a heavy block that settles: "a serious argument") — a plain trapezoid, STEEL
export function weight(ctx, t, x, y, s, u) { if (u <= 0) return; const e = clamp(u), yy = y - (1 - expoOut(e)) * 260, sq = 1 + .06 * Math.sin(Math.PI * span(e, .55, .9));
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x, yy); ctx.scale(sq, 1 / sq); ctx.fillStyle = lin(ctx, 0, -s, 0, 0, [[0, STEEL.base], [1, STEEL.shade]]); ctx.beginPath(); ctx.moveTo(-s * .55, 0); ctx.lineTo(-s * .38, -s * .78); ctx.lineTo(s * .38, -s * .78); ctx.lineTo(s * .55, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -s * .86, s * .13, Math.PI, 0); ctx.stroke(); ctx.restore(); }
// an empty verdict line with a blinking caret
export function emptyLine(ctx, t, x, y, w, u, col = STEEL.lit) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.fillStyle = rgba(col, .7); ctx.fillRect(x - w / 2, y, w * sineIO(u), 2.5); ctx.fillStyle = rgba(col, Math.sin(t * 6) > 0 ? .9 : .15); ctx.fillRect(x - w / 2 + 6, y - 40, 3, 34); ctx.restore(); }
// square(ctx, t, o): a night square full of people (the many), the city around it. o { hor (far edge of the square), dawn, cityLit, cityGold,
//   stars, rows, per, h (near figure height), yN (near row feet), lit (i, px, py) → 0..1, dim, skip (i, px, py), seed }. Returns the people
export function square(ctx, t, o = {}) {
  const hor = o.hor ?? 560, d = o.dawn ?? 0;
  sky(ctx, t, { dawn: d, hor: hor + 40, stars: o.stars ?? 80, sunX: o.sunX });
  city(ctx, t, { y: hor + 34, lit: o.cityLit ?? .45, gold: o.cityGold ?? 0, warm: d, seed: o.seed || 33, depth: .62, a: .95 });
  ctx.fillStyle = lin(ctx, 0, hor + 30, 0, H, [[0, mixHex(NIGHT.c, DAWN.mid, d * .4)], [.35, mixHex(NIGHT.a, '#2a2450', d * .5)], [1, P.night0]]); ctx.fillRect(-W, hor + 30, W * 3, H);
  ctx.strokeStyle = rgba(GOLD.lit, .06 + .05 * d); ctx.lineWidth = 1.5; for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(960 + i * 90, hor + 32); ctx.lineTo(960 + i * 520, H + 40); ctx.stroke(); }
  return crowd(ctx, t, { x0: -80, x1: W + 80, yN: o.yN ?? 1010, yF: hor + 60, rows: o.rows ?? 8, per: o.per ?? 26, h: o.h ?? 104, seed: o.seed || 3, lit: o.lit, dim: o.dim, skip: o.skip, a: o.a });
}
