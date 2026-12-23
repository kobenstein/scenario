// Film 113 · parts of package P4 (only scenes/p4.mjs imports this file; the shared kit lib/f113_kit.mjs stays frozen).
// Built from kit pieces: camera helpers, carriers (pan, flood, lightShrink), type helpers, and the package-only props of MOTION §13:
// two houses and three winters (house, snow, rain, drip), the quote sheet, tree rings, the task grid, the ANYTHING shutter and code icon,
// the weekly page (IN · OUT · DUE) with the CHECKED stamp, hands with sleeves, storm clouds, the binder, the phone lying on a desk.
// Rules: ctx.globalAlpha *= only, nothing pops (everything grows, rises or slides in), no Math.random (prng only).
import * as K from './f113_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, rise, prng, halo, dust, lin, rad, GOLD, CYAN, STEEL, AMBER, INK, PAPER, BOX, COAT, WATER } = K;
const TAU = Math.PI * 2;

// ------------------------------------------------------------------ cameras
// look(px, py, z): a camera that puts the design point (px, py) at the screen centre, zoom z (for K.applyCam / K.camPt)
export const look = (px, py, z = 1, dx = 0, dy = 0) => ({ z, fx: px, fy: py, x: 960 - px + dx, y: 540 - py + dy });
// path(t, keys, o): keys [[t, {px, py, z}], …]; sine between keys + a slow continuous creep (never a zero-speed key) + the breath
export function path(t, keys, o = {}) {
  let a = keys[0], b = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) if (t >= keys[i][0] && t <= keys[i + 1][0]) { a = keys[i]; b = keys[i + 1]; break; }
  const u = a === b ? 0 : sineIO(span(t, a[0], b[0])), q = {};
  for (const k of ['px', 'py', 'z']) q[k] = lerp(a[1][k], b[1][k], u);
  const t0 = keys[0][0], cr = o.creep ?? .004;
  const z = q.z * (1 + cr * (t - t0)) * (1 + .005 * Math.sin(t * .41 + 1.3));
  return look(q.px + 6 * Math.sin(t * .23) + (o.cx ?? 0) * (t - t0), q.py + 4 * Math.sin(t * .31 + 2), z);
}
export const scr = (c, x, y) => K.camPt(c, x, y);
// a screen rect around the design rect [x, y, w, h] under camera c
export const rectScr = (c, [x, y, w, h]) => { const [a, b] = K.camPt(c, x, y), [p, q] = K.camPt(c, x + w, y + h); return [a, b, p - a, q - b]; };

// ------------------------------------------------------------------ carriers built from kit pieces
// pan(dx, dy): one continuous camera move from A to B (B lies one frame away in direction (dx, dy)); o.over(ctx, e, t) drawn on top
export const pan = (dx, dy, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const e = (o.ease || sineIO)(clamp(u));
  ctx.save(); ctx.translate(-dx * e, -dy * e); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(dx * (1 - e), dy * (1 - e)); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.over) o.over(ctx, e, t);
}, { lead: .6, dur: 1.3, ...o });
// flood(y0): a water line at screen height y0 (the ground line of A) rises to the top; B lies under the water (colour flood, MOTION §7)
export const flood = (y0, o = {}) => K.out.fn((ctx, u, dA, dB) => {
  const e = quartIO(clamp(u)), y = lerp(y0, -40, e); dA(ctx);
  ctx.save(); ctx.beginPath(); ctx.rect(-10, y, W + 20, H - y + 10); ctx.clip(); dB(ctx); ctx.restore();
  ctx.save(); ctx.fillStyle = lin(ctx, 0, y - 18, 0, y + 18, [[0, rgba(CYAN.body, 0)], [.5, rgba(CYAN.core, .7 * Math.sin(Math.PI * clamp(u)))], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(0, y - 18, W, 36); ctx.restore();
}, { lead: .5, dur: 1.2, ...o });
// light(): A ends in a full-frame gold light (the opened note); the light contracts into a round light of B (the disc on the horizon)
export const lightInto = (c, o = {}) => K.out.fn((ctx, u, dA, dB, t) => {
  const e = clamp(u), [cx, cy, r0] = typeof c === 'function' ? c(t) : c;
  if (e < .08) { dA(ctx); return; }
  dB(ctx); const k = quartIO(span(e, .08, 1)), R = lerp(2300, r0, k), a = 1 - smooth(span(e, .55, 1));
  ctx.save(); ctx.fillStyle = rad(ctx, cx, cy, R, [[0, rgba('#F3E6C8', a)], [.35, rgba('#F4D58E', a)], [.75, rgba('#E9B85A', .9 * a)], [1, rgba('#C98E3A', 0)]]); ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.restore();   // warm cream-gold, no additive grey-white
  ctx.save(); ctx.globalAlpha *= 1 - smooth(span(e, .08, .4)); dA(ctx); ctx.restore();
}, { lead: .2, dur: 1.6, ...o });

// ------------------------------------------------------------------ type helpers (phone-readable: labels ≥ 40 px, keywords big serif)
export function lab(ctx, s, x, y, u, o = {}) { K.label(ctx, s, x, y, u, { col: P.cream, ...o, size: Math.max(40, o.size ?? 42) }); }
export function word(ctx, s, x, y, size, u, o = {}) { if (u <= 0) return; K.big(ctx, s, x, y, size, u, { align: 'center', col: GOLD.lit, ...o }); }
export function scrim(ctx, x, y, w, h, a) { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(w / 200, h / 200); ctx.fillStyle = rad(ctx, 0, 0, 100, [[0, rgba(P.night0, .72 * a)], [.6, rgba(P.night0, .45 * a)], [1, rgba(P.night0, 0)]]); ctx.fillRect(-100, -100, 200, 200); ctx.restore(); }
// a struck label: the text rises, a steel strike runs through it on us
export function struckLab(ctx, s, x, y, u, us, o = {}) {
  if (u <= 0) return; const size = Math.max(40, o.size ?? 42), w = K.capsW(s, size, .16), x0 = o.align === 'center' ? x - w / 2 : x;
  lab(ctx, s, x, y, u, { ...o, size, col: mixHex(o.col || P.cream, STEEL.shade, .5 * clamp(us)) }); K.strike(ctx, x0 - 4, y - size * .36, w + 8, us, { lw: 7, tilt: -.01 });
}

// ------------------------------------------------------------------ ground and sky
export function sky(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, -200, 0, H, [[0, P.night0], [.6, '#0f1850'], [1, '#14205e']]); ctx.fillRect(-W, -H, 3 * W, 3 * H);
  if (o.stars !== false) K.stars(ctx, o.seed ?? 404, o.stars ?? 50, t, [-200, -100, W + 400, 560], .5);
  if (o.moon) { const [mx, my, mr] = o.moon; halo(ctx, mx, my, mr * 4, .4, '#9fb4ff', '#eef2ff'); ctx.fillStyle = '#e9eeff'; ctx.beginPath(); ctx.arc(mx, my, mr, 0, TAU); ctx.fill(); }
}
export function ground(ctx, gy, o = {}) {
  ctx.fillStyle = lin(ctx, 0, gy, 0, gy + 400, [[0, o.top || '#18225e'], [.08, '#0f1748'], [1, '#070b26']]); ctx.fillRect(-W, gy, 3 * W, 2 * H);
  ctx.fillStyle = rgba('#8fa2d8', .35); ctx.fillRect(-W, gy, 3 * W, 2);
}
export function snow(ctx, t, k, rect = [-200, -100, W + 400, H + 200], seed = 77) {
  if (k <= 0) return; const r = prng(seed), [x0, y0, w, h] = rect; ctx.save();
  for (let i = 0; i < 150; i++) { const xx = x0 + r() * w, sp = 40 + r() * 60, ph = r() * 1000, y = y0 + ((ph + t * sp) % h), x = xx + 16 * Math.sin(t * .7 + i), rr = 1.4 + r() * 2.4, al = (.35 + .5 * r()) * k;
    ctx.fillStyle = rgba('#eef2ff', al); ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fill(); }
  ctx.restore();
}
export function rain(ctx, t, k, rect = [-200, -100, W + 400, H + 200], seed = 91) {
  if (k <= 0) return; const r = prng(seed), [x0, y0, w, h] = rect; ctx.save(); ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 170; i++) { const xx = x0 + r() * w, sp = 900 + r() * 500, ph = r() * 3000, y = y0 + ((ph + t * sp) % h), L = 26 + r() * 20;
    ctx.strokeStyle = rgba('#b9c8f0', (.18 + .3 * r()) * k); ctx.beginPath(); ctx.moveTo(xx - (y - y0) * .12, y); ctx.lineTo(xx - (y - y0) * .12 - L * .2, y + L); ctx.stroke(); }
  ctx.restore();
}

// ------------------------------------------------------------------ the house (side elevation; the roofer's work)
// house(ctx, x, gy, s, t, o): (x, gy) = bottom centre; s = scale (1 = 360 px wide). o.snow 0..1 (a cap on the roof), o.light (window),
//   o.gold 0..1 (a gold rim on the roof: tight), o.cut 0..1 (the front wall opens to the room inside), o.drip 0..1 (water drips from a
//   stain in the ceiling into a bucket, repeating), o.sink (y offset), o.tilt, o.a, o.ridgeGlow. Returns { ridge: [x, y], eave, w }.
export function house(ctx, x, gy, s, t, o = {}) {
  const a = o.a ?? 1, w = 360 * s, wh = 220 * s, rh = 150 * s, ov = 34 * s, ey = gy - wh, ry = ey - rh, res = { ridge: [x, ry], eave: ey, w };
  if (a <= 0) return res; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, gy); ctx.rotate(o.tilt ?? 0); ctx.translate(-x, -gy);
  ctx.fillStyle = rgba('#03051a', .5); ctx.beginPath(); ctx.ellipse(x, gy + 4, w * .62, 12 * s, 0, 0, TAU); ctx.fill();
  // the wall
  ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, '#141c50'], [.6, '#1c2766'], [1, '#26337a']]); ctx.fillRect(x - w / 2, ey, w, wh);
  const cut = clamp(o.cut ?? 0);
  if (cut > 0) {   // the room inside (warm), the ceiling stain, the drip, the bucket
    ctx.save(); ctx.globalAlpha *= sineIO(cut); ctx.fillStyle = lin(ctx, 0, ey, 0, gy, [[0, mixHex('#2a2448', AMBER.shade, .45)], [1, mixHex('#1a1a3a', AMBER.shade, .3)]]); ctx.fillRect(x - w / 2 + 12 * s, ey + 10 * s, w - 24 * s, wh - 10 * s);
    halo(ctx, x - w * .25, ey + wh * .35, 160 * s, .35, AMBER.base, AMBER.core);
    const sx = x + w * .18; ctx.fillStyle = rgba('#0a0f2a', .55); ctx.beginPath(); ctx.ellipse(sx, ey + 14 * s, 30 * s, 9 * s, 0, 0, TAU); ctx.fill();
    // bucket
    ctx.fillStyle = mixHex(STEEL.shade, '#1a2358', .3); ctx.beginPath(); ctx.moveTo(sx - 26 * s, gy - 48 * s); ctx.lineTo(sx + 26 * s, gy - 48 * s); ctx.lineTo(sx + 20 * s, gy - 4 * s); ctx.lineTo(sx - 20 * s, gy - 4 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(sx - 26 * s, gy - 48 * s); ctx.lineTo(sx + 26 * s, gy - 48 * s); ctx.stroke();
    const dp = clamp(o.drip ?? 0); if (dp > 0) for (let j = 0; j < 2; j++) { const ph = ((t * .9 + j * .5) % 1), yy = lerp(ey + 18 * s, gy - 50 * s, ph * ph);
      ctx.fillStyle = rgba(WATER.core, .9 * dp); ctx.beginPath(); ctx.ellipse(sx, yy, 5 * s, 8 * s, 0, 0, TAU); ctx.fill();
      if (ph > .92) { ctx.strokeStyle = rgba(WATER.core, .6 * dp); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(sx, gy - 48 * s, 18 * s * (ph - .9) * 10, 4 * s, 0, 0, TAU); ctx.stroke(); } }
    ctx.restore();
  }
  // window and door (fade as the wall opens)
  ctx.save(); ctx.globalAlpha *= 1 - .85 * sineIO(cut);
  const L = clamp(o.light ?? .8); ctx.fillStyle = mixHex('#1a2350', AMBER.lit, L * .85); ctx.fillRect(x - w * .32, ey + wh * .25, w * .22, wh * .32); ctx.strokeStyle = '#0c1442'; ctx.lineWidth = 5 * s; ctx.strokeRect(x - w * .32, ey + wh * .25, w * .22, wh * .32);
  if (L > 0) halo(ctx, x - w * .21, ey + wh * .41, 70 * s, .35 * L, AMBER.base, AMBER.lit);
  ctx.fillStyle = '#0d1440'; ctx.fillRect(x + w * .12, gy - wh * .55, w * .16, wh * .55);
  ctx.restore();
  // the roof (gable seen from the front: a wide triangle of tile rows)
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - w / 2 - ov, ey + 4 * s); ctx.lineTo(x, ry); ctx.lineTo(x + w / 2 + ov, ey + 4 * s); ctx.closePath(); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, ry, 0, ey, [[0, '#33418a'], [1, '#18205a']]); ctx.fillRect(x - w, ry - 10, 2 * w, rh + 20);
  for (let i = 1; i < 6; i++) { const yy = lerp(ry, ey, i / 6); ctx.fillStyle = rgba('#05081e', .35); ctx.fillRect(x - w, yy, 2 * w, 3 * s); ctx.fillStyle = rgba('#8fa2d8', .12); ctx.fillRect(x - w, yy + 3 * s, 2 * w, 1.5 * s); }
  ctx.restore();
  const g = clamp(o.gold ?? 0), sn = clamp(o.snow ?? 0);
  ctx.strokeStyle = mixHex('#8fa2d8', GOLD.lit, g); ctx.lineWidth = (3 + 3 * g) * s; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - w / 2 - ov, ey + 4 * s); ctx.lineTo(x, ry); ctx.lineTo(x + w / 2 + ov, ey + 4 * s); ctx.stroke();
  if (g > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .35 * g); ctx.lineWidth = 16 * s; ctx.stroke(); ctx.restore(); }
  if (sn > 0) { ctx.save(); ctx.fillStyle = rgba('#eef2ff', .92); ctx.beginPath(); const th = 16 * s * sineIO(sn); ctx.moveTo(x - w / 2 - ov, ey + 4 * s); ctx.lineTo(x, ry); ctx.lineTo(x + w / 2 + ov, ey + 4 * s); ctx.lineTo(x + w / 2 + ov - 6 * s, ey + 4 * s + th * .6); ctx.lineTo(x, ry + th); ctx.lineTo(x - w / 2 - ov + 6 * s, ey + 4 * s + th * .6); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore(); return res;
}
// a short time strip with tiles (WINTER 1 · 2 · 3): tiles fill on their u, the current one glows
export function tileStrip(ctx, x, y, labels, us, o = {}) {
  const tw = o.w ?? 230, th = o.h ?? 84, g = o.gap ?? 24, x0 = x - (labels.length * tw + (labels.length - 1) * g) / 2;
  labels.forEach((s, i) => { const k = clamp(us[i] ?? 0); if (k <= 0) return; const xx = x0 + i * (tw + g), yy = y + (1 - expoOut(k)) * 30, hot = o.hot === i;
    ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.fillStyle = hot ? mixHex('#1b2456', o.col || '#c9d6ff', .35) : '#141d52'; ctx.beginPath(); ctx.roundRect(xx, yy, tw, th, 12); ctx.fill();
    ctx.strokeStyle = rgba(hot ? (o.col || '#dfe8ff') : INK.sub, hot ? .95 : .45); ctx.lineWidth = hot ? 3 : 2; ctx.stroke();
    K.T(ctx, s, xx + tw / 2, yy + th * .64, { size: 40, weight: 600, col: P.cream, align: 'center', spacing: .12 }); ctx.restore(); });
}

// ------------------------------------------------------------------ the quote the model writes (a cream sheet; lines written in cyan)
export function quoteSheet(ctx, x, y, w, h, t, u, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || u <= 0) return; const k = expoOut(clamp(u * 2.5));
  ctx.save(); ctx.globalAlpha *= a * clamp(u * 4); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(.02 + .01 * Math.sin(t * .5)); ctx.scale(.9 + .1 * k, .9 + .1 * k); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba('#03051a', .45); ctx.fillRect(12, 14, w, h);
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(0, 0, w, h);
  K.T(ctx, 'QUOTE', 34, 70, { size: 46, serif: true, col: PAPER.ink });
  ctx.fillStyle = rgba(PAPER.edge, .9); ctx.fillRect(30, 92, w - 60, 2);
  const rows = 5, rh = (h - 190) / rows;
  for (let i = 0; i < rows; i++) { const rk = span(u, .15 + i * .13, .28 + i * .13); if (rk <= 0) continue; const ry = 130 + i * rh, wl = (w * .45) * (.6 + .4 * ((i * 37) % 10) / 10);
    ctx.fillStyle = rgba(CYAN.deep, .85); ctx.fillRect(34, ry, wl * rk, 9); ctx.fillRect(w - 120, ry, 80 * span(rk, .5, 1), 9);
    if (rk < 1) halo(ctx, 34 + wl * rk, ry + 4, 24, .8, CYAN.body, CYAN.core); }
  const tk = span(u, .85, 1); if (tk > 0) { ctx.fillStyle = rgba(PAPER.ink, .8 * tk); ctx.fillRect(30, h - 70, w - 60, 2); K.T(ctx, 'TOTAL', 34, h - 28, { size: 26, weight: 600, col: rgba(PAPER.ink, tk), spacing: .16 }); ctx.fillStyle = rgba(CYAN.deep, tk); ctx.fillRect(w - 150, h - 44, 110, 14); }
  ctx.restore();
}

// ------------------------------------------------------------------ tree rings (EXPERIENCE: grows only as fast as time)
export function treeRings(ctx, x, y, R, t, o = {}) {
  const a = o.a ?? 1, n = o.n ?? 16, u = clamp(o.u ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const r0 = R * lerp(.35, 1, sineIO(u)), wob = (ang, i) => 1 + .025 * Math.sin(ang * 3 + i * 1.7) + .018 * Math.sin(ang * 7 + i);
  halo(ctx, x, y, R * 1.6, .35 * (o.glow ?? 1), AMBER.shade, AMBER.base);
  const ring = (rr, i) => { ctx.beginPath(); for (let j = 0; j <= 72; j++) { const ang = j / 72 * TAU, q = rr * wob(ang, i); j ? ctx.lineTo(x + Math.cos(ang) * q, y + Math.sin(ang) * q * (o.squash ?? 1)) : ctx.moveTo(x + Math.cos(ang) * q, y + Math.sin(ang) * q * (o.squash ?? 1)); } ctx.closePath(); };
  ring(r0 * 1.06, 0); ctx.fillStyle = mixHex('#2a1a12', '#3a2416', .5); ctx.fill();   // bark
  ring(r0, 1); ctx.fillStyle = rad(ctx, x, y, r0, [[0, mixHex(AMBER.lit, '#fff0dc', .3)], [.5, AMBER.base], [1, AMBER.shade]]); ctx.fill();
  const shown = n * u;
  for (let i = 1; i <= n; i++) { const k = clamp(shown - (i - 1)); if (k <= 0) break; const rr = r0 * i / (n + .6);
    ring(rr, i + 2); ctx.strokeStyle = rgba(AMBER.deep, (.35 + .25 * (i % 3 === 0)) * k); ctx.lineWidth = 2.2 + (i % 4 === 0 ? 1.4 : 0); ctx.stroke(); }
  ctx.strokeStyle = rgba(AMBER.deep, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + r0 * .1, y - r0 * .05); ctx.lineTo(x + r0 * .7, y - r0 * .25); ctx.stroke();   // one crack
  ctx.restore();
}

// ------------------------------------------------------------------ the code icon </> and the ANYTHING storefront
export function codeIcon(ctx, x, y, s, col, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - s * .45, y - s * .4); ctx.lineTo(x - s, y); ctx.lineTo(x - s * .45, y + s * .4); ctx.moveTo(x + s * .45, y - s * .4); ctx.lineTo(x + s, y); ctx.lineTo(x + s * .45, y + s * .4); ctx.moveTo(x + s * .18, y - s * .55); ctx.lineTo(x - s * .18, y + s * .55); ctx.stroke(); ctx.restore();
}
// shutter(ctx, x, y, w, h, u): steel slats come down over a window (u 0..1), a heavy settle at the bottom
export function shutter(ctx, x, y, w, h, u) {
  if (u <= 0) return; const k = clamp(u), e = k < .85 ? expoIn(k / .85) * .97 : .97 + .03 * back(span(k, .85, 1)), hh = h * e;
  ctx.save(); ctx.beginPath(); ctx.rect(x - 6, y - 4, w + 12, h + 8); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + hh, [[0, STEEL.shade], [1, mixHex(STEEL.shade, STEEL.base, .4)]]); ctx.fillRect(x - 6, y - 4, w + 12, hh + 4);
  for (let yy = y + hh - 4; yy > y; yy -= 18) { ctx.fillStyle = rgba('#0a1036', .45); ctx.fillRect(x - 6, yy, w + 12, 3); ctx.fillStyle = rgba(STEEL.lit, .35); ctx.fillRect(x - 6, yy + 3, w + 12, 2); }
  ctx.fillStyle = STEEL.deep; ctx.fillRect(x - 8, y + hh - 8, w + 16, 10);
  ctx.restore();
}

// ------------------------------------------------------------------ THE WEEKLY PAGE (IN · OUT · DUE), the pencil, the CHECKED stamp
// weeklyPage(ctx, x, y, w, h, t, o): (x, y) top-left. o.rows [u per row] (each row writes in), o.ticks [u per row], o.pencil 0..1 (runs
//   down the rows), o.stamp 0..1, o.a, o.glow (warm halo around the page)
export const PAGE_ROWS = [['IN', '$2,140', GOLD.shade], ['OUT', '$1,380', PAPER.ink], ['DUE', '$260', PAPER.ink]];
export function weeklyPage(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(K.drift(t, 2, 3), K.drift(t, 2, 1));
  if ((o.glow ?? 0) > 0) halo(ctx, x + w / 2, y + h / 2, w * 1.1, .35 * o.glow, GOLD.base, GOLD.lit);
  ctx.fillStyle = rgba('#03051a', .45); ctx.fillRect(x + 14, y + 16, w, h);
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(x, y, w, h);
  K.T(ctx, 'THIS WEEK', x + 44, y + 78, { size: 34, weight: 600, col: PAPER.ink2, spacing: .2 }); ctx.fillStyle = rgba(PAPER.edge, .9); ctx.fillRect(x + 40, y + 104, w - 80, 2);
  const rh = (h - 150) / 3;
  PAGE_ROWS.forEach(([k, v, col], i) => { const u = clamp((o.rows || [])[i] ?? 0); if (u <= 0) return; const ry = y + 150 + i * rh + rh * .5;
    ctx.save(); ctx.beginPath(); ctx.rect(x, ry - rh * .55, w * sineIO(u) + 10, rh); ctx.clip();
    K.T(ctx, k, x + 44, ry + 14, { size: 42, weight: 600, col: PAPER.ink2, spacing: .16 }); K.T(ctx, v, x + w - 150, ry + 22, { size: 74, serif: true, col, align: 'right' }); ctx.restore();
    if (u < 1) halo(ctx, x + w * sineIO(u), ry, 40, .5, GOLD.base, GOLD.core);
    const tk = clamp((o.ticks || [])[i] ?? 0); if (tk > 0) K.Q.tick(ctx, x + w - 80, ry, 46, tk); });
  const pc = clamp(o.pencil ?? 0); if (pc > 0 && pc < 1) { const py = y + 150 + lerp(.3, 2.8, pc) * rh, px = x + w - 200 + 60 * Math.sin(pc * 18); pencil(ctx, px, py, 1); }
  const st = clamp(o.stamp ?? 0); if (st > 0) stamp(ctx, 'CHECKED', x + w * .5, y + h - 70, st);
  ctx.restore();
}
export function pencil(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.7); ctx.fillStyle = rgba('#03051a', .35); ctx.fillRect(4, 8, 180 * s, 22 * s);
  ctx.fillStyle = COAT; ctx.fillRect(20 * s, -11 * s, 160 * s, 22 * s); ctx.fillStyle = '#c9a27a'; ctx.beginPath(); ctx.moveTo(20 * s, -11 * s); ctx.lineTo(0, 0); ctx.lineTo(20 * s, 11 * s); ctx.fill();
  ctx.fillStyle = '#1b2a66'; ctx.beginPath(); ctx.moveTo(6 * s, -3.5 * s); ctx.lineTo(0, 0); ctx.lineTo(6 * s, 3.5 * s); ctx.fill(); ctx.fillStyle = '#a49fc4'; ctx.fillRect(170 * s, -11 * s, 14 * s, 22 * s); ctx.restore();
}
// stamp(ctx, s, x, y, u): a gold stamp lands (back overshoot from big), tilted, a ring of dust
export function stamp(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return; const k = clamp(u), sc = lerp(1.9, 1, expoOut(span(k, 0, .35))) * (1 + .06 * Math.sin(Math.PI * span(k, .35, .6))), size = o.size ?? 54, w = K.capsW(s, size, .16) + 60, h = size * 1.7;
  ctx.save(); ctx.globalAlpha *= clamp(k * 4); ctx.translate(x, y); ctx.rotate(-.12); ctx.scale(sc, sc);
  ctx.strokeStyle = o.col || GOLD.shade; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.stroke();
  K.T(ctx, s, 0, size * .36, { size, weight: 700, col: o.col || GOLD.shade, align: 'center', spacing: .16 }); ctx.restore();
  if (k > .3 && k < .8) dust(ctx, 17, 14, x, y, w * .6, 30, 0, .6 * Math.sin(Math.PI * span(k, .3, .8)), GOLD.lit);
}

// ------------------------------------------------------------------ hands (yours: yellow sleeve; somebody else's: steel sleeve)
// hand(ctx, x, y, ang, s, o): the hand's centre at (x, y), the arm comes from direction ang + π; o.col sleeve colour, o.grip (fingers curl)
export function hand(ctx, x, y, ang, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang);
  const sl = o.col || COAT, skin = mixHex(P.shade0, P.night1, .45);
  ctx.fillStyle = rgba('#03051a', .35); ctx.beginPath(); ctx.roundRect(-900 * s, -30 * s, 860 * s, 84 * s, 30 * s); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -42 * s, 0, 42 * s, [[0, mixHex(sl, '#ffffff', .15)], [.6, sl], [1, mixHex(sl, '#000', .35)]]); ctx.beginPath(); ctx.roundRect(-900 * s, -42 * s, 850 * s, 84 * s, 34 * s); ctx.fill();
  ctx.fillStyle = mixHex(sl, '#000', .3); ctx.fillRect(-90 * s, -44 * s, 22 * s, 88 * s);   // cuff
  ctx.fillStyle = lin(ctx, 0, -36 * s, 0, 36 * s, [[0, mixHex(skin, '#ffffff', .12)], [1, mixHex(skin, '#000', .3)]]);
  ctx.beginPath(); ctx.ellipse(-10 * s, 0, 70 * s, 40 * s, 0, 0, TAU); ctx.fill();
  const gr = clamp(o.grip ?? 0); ctx.beginPath(); ctx.ellipse(52 * s - 18 * s * gr, 6 * s, 34 * s, 26 * s, .2, 0, TAU); ctx.fill();   // fingers
  ctx.beginPath(); ctx.ellipse(10 * s, -36 * s, 30 * s, 14 * s, -.6, 0, TAU); ctx.fill();   // thumb
  ctx.restore();
}
// cloud(ctx, x, y, s, t, o): a steel storm cloud (bad news); o.disc 0..1 a dim cyan disc inside it (the model it came with)
export function cloud(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + K.drift(t, 6, x), y + K.drift(t, 3, y));
  if ((o.disc ?? 0) > 0) { ctx.save(); ctx.globalAlpha *= o.disc; K.disc(ctx, 0, -10 * s, 46 * s, t, { think: .3 }); ctx.restore(); }
  ctx.fillStyle = lin(ctx, 0, -90 * s, 0, 60 * s, [[0, mixHex(STEEL.shade, '#ffffff', .1)], [1, STEEL.deep]]);
  ctx.beginPath(); for (const [cx, cy, r] of [[-110, 10, 60], [-50, -40, 75], [30, -55, 85], [105, -10, 65], [150, 20, 45], [-150, 30, 40]]) { ctx.moveTo((cx + r) * s, cy * s); ctx.arc(cx * s, cy * s, r * s, 0, TAU); } ctx.fill();
  ctx.fillRect(-190 * s, 10 * s, 380 * s, 50 * s);
  ctx.fillStyle = rgba(STEEL.lit, .25); ctx.fillRect(-170 * s, 54 * s, 340 * s, 4 * s);
  ctx.restore();
}
// binder(ctx, x, y, s, t, o): a thick ring binder standing on its edge (x, y = bottom centre): MONTHLY REPORT on the spine
export function binder(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = 300 * s, h = 360 * s, d = 120 * s; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba('#03051a', .4); ctx.beginPath(); ctx.ellipse(x, y + 4 * s, w * .7, 12 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = PAPER.body; ctx.fillRect(x - w / 2 + 10 * s, y - h + 14 * s, w - 10 * s, h - 20 * s);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = rgba(PAPER.edge, .9); ctx.fillRect(x + w / 2 - 6 * s, y - h + 22 * s + i * 36 * s, 6 * s, 26 * s); }
  ctx.fillStyle = lin(ctx, x - w / 2, 0, x - w / 2 + d, 0, [[0, '#2a3a86'], [1, '#1c2766']]); ctx.fillRect(x - w / 2, y - h, d, h);
  ctx.fillStyle = PAPER.lit; ctx.fillRect(x - w / 2 + 16 * s, y - h * .62, d - 32 * s, h * .3);
  ctx.save(); ctx.translate(x - w / 2 + d / 2, y - h * .47); ctx.rotate(-Math.PI / 2); K.T(ctx, 'MONTHLY', 0, -4 * s, { size: 26 * s, weight: 700, col: PAPER.ink, align: 'center', spacing: .1 }); K.T(ctx, 'REPORT', 0, 26 * s, { size: 26 * s, weight: 700, col: PAPER.ink, align: 'center', spacing: .1 }); ctx.restore();
  ctx.restore();
}
// a phone lying on a desk (seen from above at an angle), its screen o.glow (amber = a call), o.rot
export function deskPhone(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? -.25); ctx.scale(1, o.squash ?? .55);
  ctx.fillStyle = rgba('#03051a', .5); ctx.beginPath(); ctx.roundRect(-58 * s + 8, -110 * s + 10, 116 * s, 220 * s, 18 * s); ctx.fill();
  ctx.fillStyle = '#10163a'; ctx.beginPath(); ctx.roundRect(-58 * s, -110 * s, 116 * s, 220 * s, 18 * s); ctx.fill();
  const g = clamp(o.glow ?? 0); ctx.fillStyle = mixHex('#1c2552', o.col || AMBER.base, g * .8); ctx.beginPath(); ctx.roundRect(-50 * s, -100 * s, 100 * s, 200 * s, 12 * s); ctx.fill();
  ctx.strokeStyle = rgba('#8fa2d8', .4); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  if ((o.glow ?? 0) > 0) halo(ctx, x, y, 140 * s, .35 * o.glow, o.col || AMBER.base, AMBER.core);
}
// a little pin (pinned comment)
export function pin(ctx, x, y, s, col = GOLD.lit) { ctx.save(); ctx.translate(x, y); ctx.rotate(.5); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -14 * s, 12 * s, 0, TAU); ctx.fill(); ctx.fillRect(-4 * s, -14 * s, 8 * s, 18 * s); ctx.fillRect(-14 * s, 2 * s, 28 * s, 5 * s); ctx.strokeStyle = col; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(0, 6 * s); ctx.lineTo(0, 26 * s); ctx.stroke(); ctx.restore(); }
// a ringing handset (a call that gets picked up): o.ring 0..1 the waves, o.lift 0..1 the receiver lifts
export function ringPhone(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const rg = clamp(o.ring ?? 0); if (rg > 0) for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1; ctx.strokeStyle = rgba(AMBER.lit, .6 * rg * (1 - ph)); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, (70 + 90 * ph) * s, -2.4, -.7); ctx.stroke(); }
  halo(ctx, x, y, 140 * s, .4, AMBER.base, AMBER.core);
  ctx.fillStyle = lin(ctx, 0, y - 60 * s, 0, y + 80 * s, [[0, AMBER.lit], [1, AMBER.shade]]); ctx.beginPath(); ctx.roundRect(x - 90 * s, y, 180 * s, 80 * s, 16 * s); ctx.fill();   // base
  const lf = sineIO(clamp(o.lift ?? 0)); ctx.save(); ctx.translate(x, y - 14 * s - 60 * s * lf); ctx.rotate(-.35 * lf);
  ctx.fillStyle = lin(ctx, 0, -30 * s, 0, 30 * s, [[0, AMBER.core], [1, AMBER.base]]); ctx.beginPath(); ctx.roundRect(-110 * s, -18 * s, 220 * s, 34 * s, 16 * s); ctx.fill(); ctx.beginPath(); ctx.ellipse(-96 * s, 6 * s, 30 * s, 22 * s, 0, 0, TAU); ctx.ellipse(96 * s, 6 * s, 30 * s, 22 * s, 0, 0, TAU); ctx.fill();
  ctx.restore(); ctx.restore();
}
