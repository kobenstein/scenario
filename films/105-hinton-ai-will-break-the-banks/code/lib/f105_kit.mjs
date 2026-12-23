// Film 105 "Hinton: AI Will Break the Banks" · kit on lib/f102_kit.mjs (→ f103 → f95 → base → f10 editorial) + lib/f102_parts.mjs.
// The leitbild = thumbnail A (/home/user/th105/r2/a-raw.png, $F105_PLATE; not in the repo): the bank temple with the golden crack, you on the
// steps, the city left. Without the file the same picture is drawn in code (leitCode). Everything is a pure function of t; no canvas per frame.
// Colour code: gold = money / savers / light of the crack · cyan = the machine (agents, attacks) · steel = institutions · cream = type.
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import { execFileSync } from 'node:child_process';
import * as K from './f102_kit.mjs';
import * as Q from './f102_parts.mjs';
export * from './f102_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, big, caps, capsW, measure, wrap, maskLine, T, GOLD, CYAN, STEEL, AMBER, INK, NIGHT, PAPER, lin, rad, prng, drift, halo, dust, stars, du, person } = K;

Object.assign(K.SHAPES, JSON.parse(fs.readFileSync(new URL('../data/shapes105.json', import.meta.url), 'utf8')).shapes);   // US states, Ghana + neighbours, Russia

export const STONE = { core: '#6f86d6', lit: '#4058a8', base: '#283b80', shade: '#18255a', deep: '#0c1438' };
export const SKY = (ctx, o = {}) => { ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#050926'], [.55, '#0b1650'], [.8, o.low || '#16297a'], [1, '#0a1240']]); ctx.fillRect(-W, -H, W * 3, H * 3); };

// ======================================================================= the leitbild (plate = thumbnail A, 1920×1080 space)
// the plate file: thumbnail A as a 1920×1080 JPEG ($F105_PLATE), made once with ffmpeg from the raw PNG ($F105_PLATE_SRC; napi-canvas cannot
// decode that PNG). Not in the repo (an image, ~0.4 MB); without both files the leitbild is drawn in code (leitCode).
export const PLATE_FILE = process.env.F105_PLATE || '/tmp/claude-0/f105/plate/a-1920.jpg';
export const PLATE_SRC = process.env.F105_PLATE_SRC || '/home/user/th105/r2/a-raw.png';
let PLATE = null;
export async function loadPlate() {
  if (PLATE !== null) return PLATE; PLATE = false;
  try {
    if (!fs.existsSync(PLATE_FILE) && fs.existsSync(PLATE_SRC)) { fs.mkdirSync(PLATE_FILE.replace(/[^/]+$/, ''), { recursive: true }); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', PLATE_SRC, '-vf', 'scale=1920:1080:flags=lanczos', '-q:v', '2', PLATE_FILE]); }
    if (fs.existsSync(PLATE_FILE)) PLATE = await loadImage(fs.readFileSync(PLATE_FILE));
  } catch (e) { console.warn('[f105] plate not loaded:', e.message); PLATE = false; }
  if (!PLATE) console.warn('[f105] no plate file: the leitbild is drawn in code');
  return PLATE;
}
export const hasPlate = () => !!PLATE;
// measured on the plate (tools: numpy, brightest column per row): the crack from the apex to the steps, you, the temple
export const LEIT = {
  crack: [[1484, 90], [1469, 130], [1461, 160], [1454, 190], [1454, 220], [1458, 250], [1452, 280], [1451, 310], [1436, 340], [1436, 370], [1452, 400], [1449, 430], [1449, 460], [1443, 490], [1460, 520], [1419, 550], [1421, 580], [1433, 610], [1457, 640], [1454, 670], [1448, 700], [1433, 730], [1437, 760], [1437, 790], [1446, 820], [1444, 856]],
  you: [1357, 956, 146], temple: [1436, 962, 900], steps: [[1010, 958], [1880, 958]],
};
function polyAt(pts, u) {   // point at fraction u of a polyline's length
  let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  let r = clamp(u) * L; for (let i = 0; i < seg.length; i++) { if (r <= seg[i]) { const k = r / seg[i]; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } r -= seg[i]; }
  return pts[pts.length - 1];
}
function polyline(ctx, pts, u) { const n = Math.max(2, Math.ceil(pts.length * clamp(u))); ctx.beginPath(); ctx.moveTo(...pts[0]); for (let i = 1; i < n - 1; i++) ctx.lineTo(...pts[i]); ctx.lineTo(...polyAt(pts, u)); }
// the gold seam that fills the crack (kintsugi), u 0..1 drawn from the top down
export function seam(ctx, pts, u, t, o = {}) {
  if (u <= 0) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalCompositeOperation = 'lighter';
  for (const [lw, al] of [[o.w ?? 46, .12], [(o.w ?? 46) * .45, .28]]) { ctx.strokeStyle = rgba(GOLD.base, al * (o.a ?? 1)); ctx.lineWidth = lw; polyline(ctx, pts, u); ctx.stroke(); }
  ctx.globalCompositeOperation = 'source-over';
  ctx.strokeStyle = GOLD.core; ctx.lineWidth = (o.w ?? 46) * .16; polyline(ctx, pts, u); ctx.stroke();
  ctx.strokeStyle = rgba(GOLD.shade, .7); ctx.lineWidth = (o.w ?? 46) * .05; polyline(ctx, pts, u); ctx.stroke();
  const [hx, hy] = polyAt(pts, u); if (u < 1) halo(ctx, hx, hy, 70, .8, GOLD.lit, GOLD.core);
  ctx.restore();
}
// the code version of the plate (no file): sky, stars, city left, the temple with the crack, you on the steps
export function leitCode(ctx, t, o = {}) {
  SKY(ctx); stars(ctx, 105, 140, t, [0, 0, W, 700], .9);
  const r = prng(7); ctx.fillStyle = '#0a1238';
  for (let x = -20; x < 980; x += 38 + r() * 40) { const h = 90 + r() * 230, w = 40 + r() * 60; ctx.fillStyle = mixHex('#0a1238', '#16246a', r() * .5); ctx.fillRect(x, 980 - h, w, h);
    for (let k = 0; k < 3; k++) if (r() < .5) { ctx.fillStyle = rgba(AMBER.lit, .8); ctx.fillRect(x + 8 + r() * (w - 20), 980 - h + 16 + r() * (h - 40), 7, 10); } }
  ctx.fillStyle = lin(ctx, 0, 960, 0, H, [[0, '#121c52'], [1, '#070b26']]); ctx.fillRect(-W, 958, W * 3, H);
  temple(ctx, LEIT.temple[0], LEIT.temple[1], LEIT.temple[2], { crack: 1, lit: .55, glow: .8, tall: .5, seed: 3, crackPts: LEIT.crack });
  du(ctx, LEIT.you[0], LEIT.you[1], LEIT.you[2], { pose: 'look', view: 'back', look: .5, light: 1, back: .8 });
}
// leitbild(ctx, t, o): the plate (or leitCode) under a slow camera; overlays in plate space.
//   o.cam {x, y, z, fx, fy} · o.breath crack light 0..1 (default 1) · o.seam 0..1 kintsugi · o.people 0..1 · o.coins 0..1 (your coin splits
//   in three) · o.shield 0..1 (a gold ring round you) · o.after(ctx) extra overlays in plate space
export function leitbild(ctx, t, o = {}) {
  const c = o.cam || {}, z = Math.max(1, c.z ?? 1), fx = c.fx ?? 1420, fy = c.fy ?? 560;
  ctx.save(); ctx.fillStyle = '#060a24'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.translate(fx + (c.x ?? 0), fy + (c.y ?? 0)); ctx.scale(z, z); ctx.translate(-fx, -fy);
  if (PLATE) ctx.drawImage(PLATE, 0, 0, W, H); else leitCode(ctx, t, o);
  // twinkle: a few stars of the sky breathe
  const r = prng(31); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) { const x = r() * 1250, y = r() * 620, k = .5 + .5 * Math.sin(t * (1 + r() * 1.5) + i * 2.1); ctx.fillStyle = rgba('#dfe8ff', .35 * k * k); ctx.beginPath(); ctx.arc(x, y, 1.6 + r() * 1.2, 0, 7); ctx.fill(); }
  // the crack breathes (light along it), stronger with o.breath
  const br = o.breath ?? 1;
  if (br > 0) for (let i = 0; i < LEIT.crack.length; i += 2) { const [x, y] = LEIT.crack[i], k = .55 + .45 * Math.sin(t * 1.25 - i * .35); ctx.fillStyle = rad(ctx, x, y, 90, [[0, rgba(GOLD.lit, .085 * k * br)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(x - 90, y - 90, 180, 180); }
  ctx.fillStyle = rad(ctx, 1445, 930, 420, [[0, rgba(GOLD.lit, .07 * br * (.7 + .3 * Math.sin(t * .9)))], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(1000, 600, 900, 480);
  ctx.restore();
  dust(ctx, 105, 26, 1450, 600, 300, 330, t, .55, GOLD.lit);
  if (o.seam > 0) seam(ctx, LEIT.crack, o.seam, t, { w: 40 });
  if (o.people > 0) crowdSteps(ctx, t, o.people, o.peopleSeed ?? 5);
  if (o.coins > 0) coinsSplit(ctx, LEIT.you[0] + 4, LEIT.you[1] - 96, t, o.coins);
  if (o.shield > 0) { const [x, y, h] = LEIT.you; ring(ctx, x, y - h * .5, h * .62, o.shield, t); }
  if (o.after) o.after(ctx);
  ctx.restore();
}
// people walk in from both sides and stand on the steps and the ground in front of the bank (S.15, END)
const SPOTS = (() => { const r = prng(21), out = []; for (let i = 0; i < 34; i++) { const row = i % 3, x = 1000 + r() * 880, y = [958, 1006, 1052][row] + r() * 8, h = [118, 132, 146][row] * (.9 + r() * .18); if (Math.abs(x - LEIT.you[0]) < 46 && row === 0) continue; out.push([x, y, h, r(), r() < .5 ? -1 : 1]); } return out.sort((a, b) => a[1] - b[1]); })();
export function crowdSteps(ctx, t, u, seed = 5) {
  for (const [x, y, h, d, side] of SPOTS) {
    const k = sineIO(span(u, d * .6, d * .6 + .4)); if (k <= 0) continue;
    const x0 = side < 0 ? 900 : 1990, xx = lerp(x0, x, k), walking = k < 1;
    person(ctx, xx, y, h, { walk: walking ? t * 7 + d * 9 : undefined, pose: walking ? 'walk' : 'look', dir: walking ? (side < 0 ? 1 : -1) : (x < 1440 ? 1 : -1), look: .45, light: 1, back: .7, view: walking ? 'side' : 'back', rim: GOLD.lit });
  }
}
export function coinsSplit(ctx, x, y, t, u) {
  const k = sineIO(span(u, .15, 1));
  if (k < 1) Q.coin(ctx, x, y, 22 * (1 - k * .4), { a: 1 - span(u, .35, .6) });
  for (let i = 0; i < 3; i++) { const ang = -Math.PI / 2 + (i - 1) * 1.05 + Math.sin(t * .8 + i) * .05, R = 70 * k; if (k > 0) { halo(ctx, x + Math.cos(ang) * R, y + Math.sin(ang) * R * .8, 40, .5 * k, GOLD.base, GOLD.core); Q.coin(ctx, x + Math.cos(ang) * R, y + Math.sin(ang) * R * .8, 15, { a: k }); } }
}
// a thin gold ring (protection) round a point
export function ring(ctx, x, y, r, u, t, o = {}) {
  if (u <= 0) return; const e = expoOut(u), col = o.col || GOLD.lit; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [lw, al] of [[r * .16, .1], [r * .05, .35], [3, .95]]) { ctx.strokeStyle = rgba(col, al); ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * e); ctx.stroke(); }
  ctx.restore();
}

// ======================================================================= the bank temple (any size)
// temple(ctx, cx, yb, w, o) · yb = ground line under the steps. o: cols (6) · tall (.46) · lit 0..1 · dark 0..1 (cyan, attacked, lights out) ·
//   crack 0..1 (gold, from the apex down) · door 0..1 (warm light in the middle) · glow 0..1 (halo behind) · xray 0..1 (software layers inside) ·
//   a · seed · crackPts (fixed polyline, plate space). Returns the geometry.
export function templeGeo(cx, yb, w, o = {}) {   // the geometry of temple() without drawing (door rect for carriers, label anchors)
  const n = o.cols ?? 6, s1 = w * .024, colH = w * (o.tall ?? .46), entH = w * .078, pedH = w * .19, yS = yb - s1 * 3, yC = yS - colH, yE = yC - entH, yP = yE - pedH;
  const cw = w * (o.colW ?? .072), gap = (w * .84 - cw) / (n - 1), dw = gap * .62, dh = colH * .6;
  return { cx, yb, yS, yC, yE, yP, door: [cx - dw / 2, yS - dh, dw, dh], top: yP, mid: [cx, (yP + yb) / 2] };
}
export const bankGeo = (x, yb, w, o = {}) => templeGeo(x, yb, w, { cols: 4, tall: .42, colW: .1, ...o });
export function temple(ctx, cx, yb, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null;
  const n = o.cols ?? 6, s1 = w * .024, colH = w * (o.tall ?? .46), entH = w * .078, pedH = w * .19;
  const x0 = cx - w / 2, x1 = cx + w / 2, yS = yb - s1 * 3, yC = yS - colH, yE = yC - entH, yP = yE - pedH;
  const lit = clamp(o.lit ?? .5), dark = clamp(o.dark ?? 0);
  const face = (k) => mixHex(mixHex(STONE.shade, STONE.lit, clamp(k * .75 + lit * .3)), '#06303d', dark * .55);
  ctx.save(); ctx.globalAlpha *= a;
  if (o.glow > 0) halo(ctx, cx, yC + colH * .2, w * .95, o.glow * .32, dark > .4 ? CYAN.deep : '#2a4fb0', dark > .4 ? CYAN.body : '#8fb0ff');
  for (let i = 0; i < 3; i++) { const ww = w * (1.02 - i * .045), y = yb - (i + 1) * s1; ctx.fillStyle = face(.32 + i * .12); ctx.fillRect(cx - ww / 2, y, ww, s1 + .5); ctx.fillStyle = rgba('#02040f', .35); ctx.fillRect(cx - ww / 2, y + s1 - 2, ww, 2); }
  ctx.fillStyle = face(-.2); ctx.fillRect(x0 + w * .1, yC, w * .8, colH);   // the dark back wall
  const cw = w * (o.colW ?? .072), inner = w * .84, gap = (inner - cw) / (n - 1), cols = [];
  // door between the two middle columns
  const dw = gap * .62, dh = colH * .6, dx = cx - dw / 2, dy = yS - dh;
  if (o.door > 0) { ctx.save(); ctx.fillStyle = rgba(GOLD.lit, .92 * o.door); ctx.fillRect(dx, dy, dw, dh); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, cx, yS - dh * .4, dh * 1.4, [[0, rgba(GOLD.lit, .45 * o.door)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(cx - dh * 1.4, yS - dh * 1.8, dh * 2.8, dh * 2.2); ctx.restore(); }
  else { ctx.fillStyle = rgba('#03061a', .55); ctx.fillRect(dx, dy, dw, dh); }
  if (o.xray > 0) xray(ctx, x0 + w * .1, yC + 6, w * .8, colH - 6, o.xray, o.t ?? 0);
  for (let i = 0; i < n; i++) {
    const x = cx - inner / 2 + i * gap; cols.push(x + cw / 2);
    ctx.fillStyle = lin(ctx, x, 0, x + cw, 0, [[0, face(.85)], [.4, face(.55)], [1, face(.15)]]); ctx.fillRect(x, yC + cw * .2, cw, colH - cw * .38);
    ctx.fillStyle = face(.7); ctx.fillRect(x - cw * .14, yC, cw * 1.28, cw * .22); ctx.fillRect(x - cw * .14, yS - cw * .2, cw * 1.28, cw * .2);
    ctx.fillStyle = rgba('#02040f', .2); for (let f = 1; f < 4; f++) ctx.fillRect(x + cw * f / 4 - .8, yC + cw * .3, 1.6, colH - cw * .6);
  }
  ctx.fillStyle = lin(ctx, 0, yE, 0, yC, [[0, face(.9)], [1, face(.45)]]); ctx.fillRect(x0 + w * .025, yE, w * .95, entH);
  ctx.fillStyle = rgba('#02040f', .3); ctx.fillRect(x0 + w * .025, yE + entH * .62, w * .95, 2);
  ctx.beginPath(); ctx.moveTo(x0 + w * .01, yE + 1); ctx.lineTo(cx, yP); ctx.lineTo(x1 - w * .01, yE + 1); ctx.closePath();
  ctx.fillStyle = lin(ctx, 0, yP, 0, yE, [[0, face(1)], [1, face(.6)]]); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x0 + w * .09, yE - 5); ctx.lineTo(cx, yP + pedH * .28); ctx.lineTo(x1 - w * .09, yE - 5); ctx.closePath(); ctx.fillStyle = face(.38); ctx.fill();
  if (dark > 0) {   // attacked: cyan scan glints run over the facade, the lit parts go out
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const tt = o.t ?? 0;
    for (let i = 0; i < 5; i++) { const yy = yP + ((tt * 90 + i * 97) % (yb - yP)); ctx.fillStyle = rgba(CYAN.body, .16 * dark); ctx.fillRect(x0, yy, w, 3); }
    ctx.restore();
  }
  let crack = null;
  if (o.crack > 0) {
    crack = o.crackPts || (() => { const r = prng(o.seed || 9), pts = [[cx + w * .02, yP + 2]]; const N = 14; for (let i = 1; i <= N; i++) pts.push([cx + (r() - .5) * w * .05 + (i % 2 ? -1 : 1) * w * .012, lerp(yP, yb - s1, i / N)]); return pts; })();
    seam(ctx, crack, o.crack, o.t ?? 0, { w: Math.max(10, w * .05), a: o.crackA ?? 1 });
  }
  if (o.shield > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const u = expoOut(o.shield); ctx.strokeStyle = rgba(STEEL.lit, .55 * u); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, yb - (yb - yP) * .45, w * .7 * u, (yb - yP) * .72 * u, 0, Math.PI, 0); ctx.stroke(); ctx.fillStyle = rgba(STEEL.base, .06 * u); ctx.fill(); ctx.restore(); }
  ctx.restore();
  return { cx, yb, x0, x1, yS, yC, yE, yP, cols, cw, w, door: [dx, dy, dw, dh], crack, mid: [cx, (yP + yb) / 2] };
}
// inside the bank: software layers (rows of code bars), cyan, scrolling
function xray(ctx, x, y, w, h, u, t) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.globalAlpha *= clamp(u);
  ctx.fillStyle = rgba('#041626', .85); ctx.fillRect(x, y, w, h);
  const r = prng(4), rows = 14, rh = h / rows;
  for (let i = 0; i < rows; i++) { let xx = x + 10; const yy = y + i * rh + rh * .3; const sh = ((t * 40 * (i % 2 ? 1 : -1)) % 60 + 60) % 60;
    while (xx < x + w) { const ww = 20 + r() * 70; ctx.fillStyle = rgba(i % 4 === 0 ? CYAN.core : CYAN.body, .25 + r() * .4); ctx.fillRect(xx + sh - 30, yy, ww, rh * .32); xx += ww + 10; } }
  ctx.restore();
}
export function bankIcon(ctx, x, yb, w, o = {}) { return temple(ctx, x, yb, w, { cols: 4, tall: .42, colW: .1, ...o }); }

// ======================================================================= the street of three banks (night) + you
export const BANKS3 = [[520, 800, 360], [960, 800, 400], [1400, 800, 360]];
export function street(ctx, t, o = {}) {
  const cam = o.cam || { x: 0, y: 0, z: 1 };
  SKY(ctx, { low: o.horizon > 0 ? mixHex('#16297a', '#0f5a7a', o.horizon) : undefined });
  K.view(ctx, cam, .12, () => stars(ctx, 51, 110, t, [-100, -60, W + 200, 600], .8));
  if (o.horizon > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 420, 0, 800, [[0, rgba(CYAN.deep, 0)], [.7, rgba(CYAN.body, .4 * o.horizon)], [1, rgba(CYAN.body, .1 * o.horizon)]]); ctx.fillRect(-W, 380, W * 3, 440); ctx.restore(); }
  K.view(ctx, cam, .35, () => skyline(ctx, 760, t, o.seed ?? 3));
  K.view(ctx, cam, 1, () => {
    ctx.fillStyle = lin(ctx, 0, 790, 0, H, [[0, '#141f5c'], [1, '#070b28']]); ctx.fillRect(-W, 796, W * 3, H);
    ctx.fillStyle = rgba('#8fb0ff', .1); ctx.fillRect(-W, 796, W * 3, 2);
    const geo = [];
    (o.banks || []).forEach((b, i) => { if (!b) { geo.push(null); return; } const [x, y, w] = BANKS3[i]; geo.push(temple(ctx, b.x ?? x, b.y ?? y, b.w ?? w, { t, seed: 11 + i, ...b })); });
    o.geo = geo;
    if (o.you) { const y = o.you; du(ctx, y.x ?? 250, y.y ?? 905, y.h ?? 150, { pose: 'stand', look: .3, light: 1, back: .5, ...y }); }
    if (o.after) o.after(ctx, geo);
  });
  return o.geo;
}
export function skyline(ctx, yb, t, seed = 3) {
  const r = prng(seed); for (let x = -260; x < W + 260; x += 30 + r() * 46) { const h = 50 + r() * 170, w = 34 + r() * 56; ctx.fillStyle = mixHex('#0b1440', '#15246a', r() * .6); ctx.fillRect(x, yb - h, w, h + 40);
    for (let k = 0; k < 2; k++) if (r() < .55) { const on = .5 + .5 * Math.sin(t * .3 + x); ctx.fillStyle = rgba(AMBER.lit, .55 * on + .2); ctx.fillRect(x + 6 + r() * (w - 16), yb - h + 12 + r() * (h - 30), 6, 8); } }
}

// ======================================================================= small icons (flat, gold / steel / cyan)
export function shield(ctx, x, y, s, u, o = {}) {
  if (u <= 0) return; const e = K.back ? K.back(clamp(u)) : expoOut(u), col = o.col || GOLD.lit; ctx.save(); ctx.translate(x, y); ctx.scale(e, e);
  ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * .55, -s * .82, s * .82, -s * .78); ctx.lineTo(s * .74, s * .05); ctx.quadraticCurveTo(s * .55, s * .62, 0, s); ctx.quadraticCurveTo(-s * .55, s * .62, -s * .74, s * .05); ctx.lineTo(-s * .82, -s * .78); ctx.quadraticCurveTo(-s * .55, -s * .82, 0, -s); ctx.closePath();
  ctx.fillStyle = rgba(o.fill || GOLD.base, o.fa ?? .22); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = s * .09; ctx.stroke();
  if (o.tick) Q.tick(ctx, 0, 0, s * .9, o.tick, { col });
  ctx.restore();
}
export function lockIcon(ctx, x, y, s, closed, o = {}) {
  const col = o.col || STEEL.lit, c = clamp(closed); ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = col; ctx.lineWidth = s * .14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y - s * .35 - (1 - c) * s * .35, s * .38, Math.PI, 0); ctx.lineTo(x + s * .38, y - s * .05 - (1 - c) * s * .35 + (1 - c) * s * .12); ctx.moveTo(x - s * .38, y - s * .35 - (1 - c) * s * .35); ctx.lineTo(x - s * .38, y - s * .05); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - s * .58, y - s * .1, s * 1.16, s * .9, s * .12); ctx.fill(); ctx.fillStyle = NIGHT.a; ctx.beginPath(); ctx.arc(x, y + s * .3, s * .12, 0, 7); ctx.fill(); ctx.restore();
}
export function pauseIcon(ctx, x, y, s, u, o = {}) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u); ctx.strokeStyle = o.col || STEEL.lit; ctx.lineWidth = s * .08; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.stroke(); ctx.fillStyle = o.col || STEEL.lit; ctx.fillRect(x - s * .38, y - s * .45, s * .24, s * .9); ctx.fillRect(x + s * .14, y - s * .45, s * .24, s * .9); ctx.restore(); }
export function magnifier(ctx, x, y, r, o = {}) { ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col || GOLD.lit; ctx.lineWidth = r * .16; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.lineCap = 'round'; ctx.lineWidth = r * .24; ctx.beginPath(); ctx.moveTo(x + r * .72, y + r * .72); ctx.lineTo(x + r * 1.5, y + r * 1.5); ctx.stroke(); ctx.fillStyle = rgba('#cfe0f4', .08); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
export function sack(ctx, x, y, s, o = {}) {   // money sack with a dollar sign (ROBBERY)
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = lin(ctx, x - s, y - s, x + s, y + s, [[0, '#c9a36a'], [1, '#7a5a30']]);
  ctx.beginPath(); ctx.moveTo(x - s * .3, y - s * .75); ctx.quadraticCurveTo(x - s * 1.05, y - s * .1, x - s * .8, y + s * .7); ctx.quadraticCurveTo(x, y + s * 1.05, x + s * .8, y + s * .7); ctx.quadraticCurveTo(x + s * 1.05, y - s * .1, x + s * .3, y - s * .75); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a4020'; ctx.fillRect(x - s * .36, y - s * .86, s * .72, s * .16);
  T(ctx, '$', x, y + s * .42, { size: s * 1.05, serif: true, col: '#3a2810', align: 'center' }); ctx.restore();
}
export function crashChart(ctx, x, y, w, h, u, o = {}) {   // a line that runs up, then falls off a cliff
  const pts = [[0, .55], [.12, .48], [.22, .52], [.34, .38], [.46, .42], [.58, .3], [.66, .34], [.72, .9], [.84, .95], [1, .92]].map(([a, b]) => [x + a * w, y + b * h]);
  ctx.save(); ctx.strokeStyle = rgba(STEEL.lit, .25); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.stroke();
  ctx.strokeStyle = o.col || STEEL.lit; ctx.lineWidth = 5; ctx.lineJoin = 'round'; polyline(ctx, pts, u); ctx.stroke(); ctx.restore();
}
export function medal(ctx, x, y, r, t, u) {
  if (u <= 0) return; const e = expoOut(u), sq = Math.cos(t * .9) * .12 + .88; ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  ctx.strokeStyle = rgba(STEEL.base, .6); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - r * .5, y - r * 2.1); ctx.lineTo(x, y - r * .95); ctx.lineTo(x + r * .5, y - r * 2.1); ctx.stroke();
  halo(ctx, x, y, r * 2.6, .55 * e, GOLD.base, GOLD.core);
  ctx.translate(x, y); ctx.scale(sq * e, e);
  ctx.fillStyle = GOLD.shade; ctx.beginPath(); ctx.arc(3, 5, r, 0, 7); ctx.fill();
  ctx.fillStyle = rad(ctx, -r * .3, -r * .35, r * 1.3, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .8); ctx.lineWidth = r * .05; ctx.beginPath(); ctx.arc(0, 0, r * .8, 0, 7); ctx.stroke();
  for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(0, r * .1, r * .42, Math.PI * (i ? .15 : .55), Math.PI * (i ? .45 : .85)); ctx.stroke(); }
  ctx.restore();
}
// a small neural network: 3 layers of nodes, edges light left → right with u; returns the node positions
export function network(ctx, x, y, w, h, t, u, o = {}) {
  const layers = o.layers || [4, 6, 6, 3], pts = layers.map((n, i) => Array.from({ length: n }, (_, j) => [x + w * i / (layers.length - 1), y + h * (j + .5) / n]));
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i < pts.length - 1; i++) { const k = clamp(u * (pts.length - 1) - i); for (const p of pts[i]) for (const q of pts[i + 1]) { ctx.strokeStyle = rgba(GOLD.lit, .08 + .3 * k * (.6 + .4 * Math.sin(t * 2 + p[1] * .05 + q[1] * .03))); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(lerp(p[0], q[0], k > 0 ? 1 : 0), lerp(p[1], q[1], k > 0 ? 1 : 0)); if (k > 0) ctx.stroke(); } }
  pts.forEach((L, i) => { const k = clamp(u * (pts.length - 1) - i + 1); for (const [px, py] of L) { if (k > 0) halo(ctx, px, py, 26, .45 * k, GOLD.base, GOLD.core); ctx.fillStyle = k > 0 ? mixHex(STEEL.shade, GOLD.lit, k) : STEEL.shade; ctx.beginPath(); ctx.arc(px, py, 9, 0, 7); ctx.fill(); } });
  ctx.restore(); return pts;
}
// the bank's computer: a server panel with a ledger of account rows; row hi lights (YOUR NAME · amount)
export function ledger(ctx, t, o) {
  const { x, y, w } = o, rows = o.rows ?? 9, rh = o.rh ?? 54, h = rows * rh + 70, u = clamp(o.u ?? 1); if (u <= 0) return null;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  K.panel(ctx, x, y, w, h, 1, { fill: '#08102e', fa: .92, edge: STEEL.base, ea: .35, r: 12 });
  caps(ctx, o.head || 'ACCOUNTS', x + 30, y + 42, 1, { size: 18, col: STEEL.base, spacing: .2 });
  for (let i = 0; i < 6; i++) { ctx.fillStyle = (Math.sin(t * 3 + i * 1.7) > .2) ? rgba(CYAN.body, .8) : rgba(CYAN.deep, .6); ctx.beginPath(); ctx.arc(x + w - 30 - i * 18, y + 36, 4, 0, 7); ctx.fill(); }
  const r = prng(o.seed || 12), hi = o.hi ?? -1, hu = clamp(o.hu ?? 0);
  for (let i = 0; i < rows; i++) {
    const yy = y + 70 + i * rh, k = span(u, i * .05, i * .05 + .4); if (k <= 0) continue;
    const isHi = i === hi && hu > 0;
    if (isHi) { ctx.fillStyle = rgba(GOLD.base, .22 * hu); ctx.fillRect(x + 12, yy - 6, w - 24, rh - 6); ctx.fillStyle = rgba(GOLD.lit, hu); ctx.fillRect(x + 12, yy - 6, 4, rh - 6); }
    ctx.globalAlpha *= 1; const nameW = (w - 60) * (.32 + r() * .2), amtW = 90 + r() * 60;
    if (isHi) { T(ctx, o.name || 'YOUR NAME', x + 34, yy + rh * .5, { size: 26, weight: 600, col: GOLD.lit, spacing: .12, a: hu * k }); T(ctx, o.amount || '12,480.00', x + w - 34, yy + rh * .5, { size: 28, weight: 600, col: P.cream, align: 'right', a: hu * k }); }
    if (!isHi || hu < 1) { ctx.save(); ctx.globalAlpha *= k * (isHi ? 1 - hu : 1); ctx.fillStyle = rgba(INK.sub, .3); ctx.fillRect(x + 34, yy + rh * .25, nameW, rh * .3); ctx.fillStyle = rgba(STEEL.lit, .35); ctx.fillRect(x + w - 34 - amtW, yy + rh * .25, amtW, rh * .3); ctx.restore(); }
  }
  ctx.restore(); return { x, y, w, h, row: (i) => [x + 12, y + 70 + i * rh - 6, w - 24, rh - 6] };
}
export function serverRack(ctx, x, yb, w, h, t, o = {}) {
  const hit = clamp(o.hit ?? 0); ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, '#1b2a66'], [1, '#0d1640']]); ctx.fillRect(x, yb - h, w, h);
  const n = Math.floor(h / 22); for (let i = 0; i < n; i++) { const yy = yb - h + 10 + i * 22; ctx.fillStyle = '#0a1234'; ctx.fillRect(x + 8, yy, w - 16, 14);
    const on = Math.sin(t * (2 + i * .3) + x * .1 + i) > 0; ctx.fillStyle = hit > 0 ? rgba(CYAN.body, (on ? .9 : .4) * hit + .1) : rgba(on ? '#7fe0a8' : '#335', .8); ctx.fillRect(x + w - 22, yy + 4, 8, 6); }
  if (hit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .12 * hit); ctx.fillRect(x, yb - h, w, h); ctx.restore(); }
  ctx.restore();
}
// a long low lab building at night (no logo): o.lit windows 0..1, o.doors 0..1 (closed shutters), o.glow
export function labBuilding(ctx, x, yb, w, h, t, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = lin(ctx, 0, yb - h, 0, yb, [[0, '#1f2f72'], [1, '#121c4c']]); ctx.fillRect(x, yb - h, w, h);
  ctx.fillStyle = '#2a3c86'; ctx.fillRect(x - 10, yb - h - 14, w + 20, 16);
  const cols = Math.floor(w / 70), rows = Math.max(1, Math.floor((h - 60) / 64)), lit = clamp(o.lit ?? 1), r = prng(o.seed || 8);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const wx = x + 24 + i * (w - 48) / cols, wy = yb - h + 30 + j * 64, on = r() < .7 ? lit : lit * .25; ctx.fillStyle = rgba(mixHex('#9db8ff', CYAN.core, .3), .1 + .65 * on * (.85 + .15 * Math.sin(t * .7 + i + j))); ctx.fillRect(wx, wy, (w - 48) / cols - 16, 40); }
  const dw = 130, dx = x + w / 2 - dw / 2; ctx.fillStyle = rgba(GOLD.lit, .55 * lit); ctx.fillRect(dx, yb - 96, dw, 96);
  if (o.doors > 0) { ctx.fillStyle = '#0e1640'; const k = expoOut(o.doors); ctx.fillRect(dx, yb - 96, dw / 2 * k, 96); ctx.fillRect(dx + dw - dw / 2 * k, yb - 96, dw / 2 * k, 96); ctx.fillStyle = rgba(STEEL.lit, .5); ctx.fillRect(dx + dw / 2 - 1, yb - 96, 2, 96 * k); }
  ctx.restore(); return { door: [dx, yb - 96, dw, 96] };
}

// ======================================================================= the sealed test arena (act 1, 4.15/4.16)
// arena(ctx, t, o): box [x, y, w, h] with cols×rows cells. o.seal 0..1 (lock + rim) · o.agents 0..1 · o.scan 0..1 (weak spots) ·
//   o.walls 0..1 · o.board 0..1 (the message board above, lines from the cells) · o.out 0..1 (breakout: the right wall opens, agents stream to o.to)
export function arenaCells(o) { const [x, y, w, h] = o.box, c = o.cols ?? 5, r = o.rows ?? 2, cw = w / c, ch = h / r, out = []; for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) out.push([x + cw * (i + .5), y + ch * (j + .5), cw, ch]); return out; }
export function agent(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = rad(ctx, x, y, s * 3, [[0, rgba(CYAN.body, .4)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(x - s * 3, y - s * 3, s * 6, s * 6); ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = o.col || CYAN.core; ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s * .8, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s * .8, y); ctx.closePath(); ctx.fill(); ctx.restore();
}
export function arena(ctx, t, o) {
  const [x, y, w, h] = o.box, cells = arenaCells(o), seal = clamp(o.seal ?? 1), walls = clamp(o.walls ?? 0), board = clamp(o.board ?? 0), out = clamp(o.out ?? 0);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = rgba('#0a1a3a', .7); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, rgba('#bfe8ff', .06)], [.5, rgba('#bfe8ff', .015)], [1, rgba('#bfe8ff', .05)]]); ctx.fillRect(x, y, w, h);
  // walls between cells
  if (walls > 0) { const e = expoOut(walls); ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 4; const c = o.cols ?? 5, r = o.rows ?? 2;
    for (let i = 1; i < c; i++) { const xx = x + w * i / c; ctx.beginPath(); ctx.moveTo(xx, y + h); ctx.lineTo(xx, y + h - h * e); ctx.stroke(); }
    for (let j = 1; j < r; j++) { const yy = y + h * j / r; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w * e, yy); ctx.stroke(); } }
  // rim (sealed): bright edge, broken on the right when out
  ctx.strokeStyle = rgba(STEEL.lit, .35 + .5 * seal); ctx.lineWidth = 5;
  const gp = .42 * expoOut(out);
  ctx.beginPath(); ctx.moveTo(x + w, y + h * (.5 - gp)); ctx.lineTo(x + w, y); ctx.lineTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h * (.5 + gp)); ctx.stroke();
  if (out > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x + w, y + h / 2, h, [[0, rgba(CYAN.body, .35 * out)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(x + w - h, y - h / 2, h * 2, h * 2); ctx.restore(); }
  if (seal > 0 && o.lock !== false) lockIcon(ctx, x + w - 46, y - 2, 30, 1, { a: seal * (1 - out), col: STEEL.lit });
  // the board above
  if (board > 0) { const bx = x + w * .3, bw = w * .4, by = y - 150; const e = expoOut(board);
    K.panel(ctx, bx, by, bw, 90, e, { fill: '#08223a', edge: CYAN.body, ea: .6 });
    for (let i = 0; i < 4; i++) { ctx.fillStyle = rgba(CYAN.body, .5 * e); ctx.fillRect(bx + 24, by + 18 + i * 17, (bw - 48) * (.4 + .5 * Math.abs(Math.sin(i * 2.3 + Math.floor(t * 2)))), 8); }
    ctx.save(); ctx.setLineDash([6, 8]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = rgba(CYAN.body, .55 * e); ctx.lineWidth = 2;
    for (const [cx, cy] of cells) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(lerp(cx, bx + bw / 2 + (cx - x - w / 2) * .3, e), lerp(cy, by + 90, e)); ctx.stroke(); } ctx.restore(); }
  // agents: one per cell, each moves by itself in its cell
  const ag = clamp(o.agents ?? 0), scan = clamp(o.scan ?? 0), pos = [];
  cells.forEach(([cx, cy, cw, ch], i) => {
    const k = span(ag, i * .06, i * .06 + .4); if (k <= 0) return;
    let px = cx + Math.sin(t * (.9 + i * .13) + i * 2) * cw * .26, py = cy + Math.cos(t * (.7 + i * .11) + i) * ch * .2;
    if (out > 0) { const d = span(out, i * .04, i * .04 + .55), to = o.to || [x + w + 400, y + h / 2]; px = lerp(px, to[0] + Math.sin(i * 3.1) * 60, sineIO(d)); py = lerp(py, to[1] + Math.cos(i * 2.3) * 50, sineIO(d)); }
    if (scan > 0 && out === 0) { // a code block under the agent with gold weak spots
      ctx.save(); ctx.globalAlpha *= scan; for (let l = 0; l < 4; l++) { ctx.fillStyle = rgba(CYAN.deep, .8); ctx.fillRect(cx - cw * .36, cy - ch * .32 + l * ch * .16, cw * (.4 + .3 * ((i + l) % 3) / 2), ch * .07); }
      const sx = cx - cw * .36 + cw * .2 * ((i * 7) % 3), sy = cy - ch * .32 + ch * .16 * ((i * 5) % 4); halo(ctx, sx + 10, sy + 4, 26, .8 * span(scan, .3, 1), GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(sx + 10, sy + 4, 5 * span(scan, .3, 1), 0, 7); ctx.fill(); ctx.restore(); }
    agent(ctx, px, py, 13, t, { a: k }); pos.push([px, py]);
  });
  ctx.restore(); return { cells, agents: pos };
}
// many agents (the swarm of ~700): deterministic positions; o.form 0..1 pulls them into a block; o.to = [x, y] centre of travel
const SW = (() => { const r = prng(700), out = []; for (let i = 0; i < 700; i++) out.push([r(), r(), r(), r()]); return out; })();
export function swarm(ctx, t, o) {
  const n = Math.floor((o.n ?? 700) * clamp(o.u ?? 1)), [cx, cy] = o.c || [960, 450], R = o.R || [520, 260], form = clamp(o.form ?? 0), s = o.s ?? 4.5;
  const cols = 35, bw = o.block?.[0] ?? 700, bh = o.block?.[1] ?? 400;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const [a, b, c, d] = SW[i];
    const fx = cx + (a - .5) * 2 * R[0] + Math.sin(t * (.6 + c) + i) * 14, fy = cy + (b - .5) * 2 * R[1] + Math.cos(t * (.5 + d) + i) * 10;
    const gx = cx - bw / 2 + (i % cols) * bw / (cols - 1) + Math.sin(t * 1.5 + i * .02) * 3, gy = cy - bh / 2 + Math.floor(i / cols) * bh / 19 + Math.sin(t * 1.5) * 4;
    const x = lerp(fx, gx, sineIO(form)), y = lerp(fy, gy, sineIO(form)), al = o.a ?? 1;
    ctx.fillStyle = rgba(c < .1 ? CYAN.core : CYAN.body, (.55 + .45 * Math.sin(t * 2 + i)) * al); ctx.fillRect(x - s / 2, y - s / 2, s, s);
  }
  ctx.restore();
}

// ======================================================================= charts, cards, type
// a grid of day cells: n cells filled (col by col), of total cols×rows; o.col palette, o.lit 0..1 glow of the filled part
export function dayGrid(ctx, x, y, cols, rows, cell, n, u, o = {}) {
  const C = o.col || GOLD, total = cols * rows, k = Math.round(n * clamp(u)), gap = o.gap ?? 3;
  for (let i = 0; i < total; i++) { const cx = x + Math.floor(i / rows) * (cell + gap), cy = y + (i % rows) * (cell + gap); ctx.fillStyle = i < k ? (o.lit > 0 ? mixHex(C.base, C.core, o.lit * .5) : C.base) : rgba(STEEL.shade, .35); ctx.fillRect(cx, cy, cell, cell); }
  if (o.lit > 0 && k > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const w = Math.ceil(k / rows) * (cell + gap); ctx.fillStyle = rgba(C.lit, .12 * o.lit); ctx.fillRect(x - 6, y - 6, w + 12, rows * (cell + gap) + 12); ctx.restore(); }
  return { w: Math.ceil(total / rows) * (cell + gap), h: rows * (cell + gap) };
}
export function card(ctx, x, y, w, h, u, o = {}) { if (u <= 0) return; const e = expoOut(u); ctx.save(); ctx.globalAlpha *= clamp(u * 2.5); ctx.translate(0, (1 - e) * 30); K.panel(ctx, x, y, w, h, 1, { fill: o.fill || '#0a1238', fa: o.fa ?? .82, edge: o.edge || STEEL.base, ea: o.ea ?? .35, r: 18 }); if (o.draw) o.draw(ctx, x, y, w, h); if (o.title) caps(ctx, o.title, x + w / 2, y + h - 34, 1, { size: o.size ?? 30, col: o.col || P.cream, align: 'center', spacing: .2 }); ctx.restore(); }
export const label = (ctx, s, x, y, u, o = {}) => { if (u <= 0) return; if (o.back) Q.backing(ctx, x, y - (o.size ?? 28) * .35, capsW(s, o.size ?? 28, .2) + 120, (o.size ?? 28) * 2.4, u); caps(ctx, s, x, y, u, { size: o.size ?? 28, col: o.col || P.cream, align: o.align ?? 'center', spacing: o.spacing ?? .2 }); };
export function chapter(ctx, t, n, N, title, x, y, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), w = o.w ?? 760; ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(0, (1 - e) * 36);
  K.panel(ctx, x - w / 2, y - 84, w, 168, 1, { fill: NIGHT.a, fa: .82, edge: GOLD.lit, ea: .5, r: 18 });
  caps(ctx, `${n} OF ${N}`, x, y - 30, span(u, .1, 1), { size: 24, col: GOLD.lit, align: 'center', spacing: .3 });
  for (let i = 0; i < N; i++) { ctx.fillStyle = i < n ? GOLD.lit : rgba(GOLD.lit, .25); ctx.beginPath(); ctx.arc(x - (N - 1) * 13 + i * 26, y - 62, 6, 0, 7); ctx.fill(); }
  big(ctx, title, x, y + 42, 58, span(u, .2, 1), { align: 'center' }); ctx.restore();
}
export function checkRow(ctx, x, y, s, u, tk, o = {}) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); const e = expoOut(u); ctx.translate((1 - e) * 40, 0);
  ctx.strokeStyle = rgba(o.col || GOLD.lit, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y - 30, 44, 44, 8); ctx.stroke();
  if (tk > 0) Q.tick(ctx, x + 22, y - 8, 34, tk, { col: o.col || GOLD.lit });
  caps(ctx, s, x + 72, y, 1, { size: o.size ?? 30, col: tk > 0 ? P.cream : INK.sub, spacing: .14 }); ctx.restore();
}
// the narrator's words of a row (timing words with line = id)
export const rowWords = (Tm, id) => Tm.words.filter((w) => w.line === id);
const nrm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
// spoken time of each word of a quote inside row id (in order); words not spoken get the time of the last match (+ a step)
export function wordTimes(Tm, id, quote, fb = 0) {
  const ws = rowWords(Tm, id), q = quote.split(' '), out = []; let j = 0, last = ws.length ? ws[0].s : fb;
  for (const w of q) { const n = nrm(w); let k = j; while (k < ws.length && nrm(ws[k].w) !== n) k++; if (k < ws.length) { last = ws[k].s; j = k + 1; } else last += .18; out.push(last); }
  return out;
}
// a quote in big serif, each word rises on its time; o { quote, times, x, y, size, w, name, src, align, warm: [words] }
export function quoteSync(ctx, t, o) {
  const size = o.size ?? 64, w = o.w ?? 1400, x = o.x ?? W / 2, y0 = o.y ?? 360, lines = wrap(o.quote, size, w), lh = size * 1.22, a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; const t0 = o.times[0];
  T(ctx, '“', x - measure(lines[0], size, true) / 2 - size * .5, y0 + size * .2, { size: size * 1.9, serif: true, col: GOLD.lit, a: .75 * span(t, t0 - .4, t0) });
  let n = 0;
  lines.forEach((ln, i) => { const wds = ln.split(' '), lw = measure(ln, size, true); let xx = x - lw / 2;
    for (const wd of wds) { const tw = o.times[n] ?? t0, k = span(t, tw - .14, tw + .3); if (k > 0) maskLine(ctx, [[wd, (o.warm || []).includes(nrm(wd)) ? .9 : 0]], xx, y0 + i * lh, size, rise(k), { glow: true }); xx += measure(wd + ' ', size, true); n++; } });
  const yb = y0 + lines.length * lh + 6, ku = span(t, t0 + .2, t0 + .8);
  if (o.name) { ctx.fillStyle = rgba(GOLD.lit, .75 * ku); ctx.fillRect(x - 40 * ku, yb - 8, 80 * ku, 2); caps(ctx, o.name, x, yb + 34, ku, { size: 24, col: GOLD.lit, align: 'center', spacing: .2 }); }
  if (o.src) caps(ctx, o.src, x, yb + 70, span(t, t0 + .4, t0 + 1), { size: 18, col: INK.sub, align: 'center', spacing: .16 });
  ctx.restore();
}
// a document page (paper) with head / title / date / lines and gold marks: B.doc
export const page = (ctx, t, o) => K.doc(ctx, t, o);
export function debitCard(ctx, x, y, w, t, o = {}) {
  const h = w * .63; ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.rotate(o.rot ?? -.06);
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, '#3b56b0'], [1, '#1b2a66']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, w * .06); ctx.fill();
  ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.roundRect(-w * .38, -h * .12, w * .16, h * .22, 4); ctx.fill();
  ctx.fillStyle = rgba(P.cream, .55); for (let i = 0; i < 4; i++) ctx.fillRect(-w * .38 + i * w * .19, h * .22, w * .14, h * .07);
  caps(ctx, 'DEBIT', w * .38, -h * .3, 1, { size: w * .07, col: P.cream, align: 'right', spacing: .2 }); ctx.restore();
}
export function bill(ctx, x, y, s, name, u, o = {}) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); const e = expoOut(u); ctx.translate(x, y + (1 - e) * 30); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = PAPER.body; ctx.fillRect(-s * .5, -s * .65, s, s * 1.3); ctx.fillStyle = rgba(PAPER.ink2, .4); for (let i = 0; i < 4; i++) ctx.fillRect(-s * .36, -s * .2 + i * s * .18, s * (.5 + (i % 2) * .2), s * .07);
  caps(ctx, name, 0, -s * .38, 1, { size: s * .17, col: PAPER.ink, align: 'center', spacing: .12 }); ctx.restore(); }
// press room (2.24): lectern with microphones, rows of reporters from behind, a screen behind the lectern; o.flash, o.screen(ctx, rect)
export function pressRoom(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#0a1238'], [1, '#141f5c']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  const sr = [620, 150, 680, 383]; ctx.fillStyle = '#0d1846'; ctx.fillRect(sr[0] - 14, sr[1] - 14, sr[2] + 28, sr[3] + 28); ctx.fillStyle = '#16245e'; ctx.fillRect(...sr);
  if (o.screen) { ctx.save(); ctx.beginPath(); ctx.rect(...sr); ctx.clip(); o.screen(ctx, sr); ctx.restore(); }
  halo(ctx, 960, 470, 420, .3, '#2a4fb0', '#8fb0ff');
  if (o.speaker !== false) person(ctx, 960, 900, 360, { pose: 'stand', light: 1, back: .6 });   // a dark faceless figure behind the lectern
  ctx.fillStyle = lin(ctx, 860, 0, 1060, 0, [[0, '#2a3c86'], [1, '#18255a']]); ctx.beginPath(); ctx.moveTo(870, 640); ctx.lineTo(1050, 640); ctx.lineTo(1030, 860); ctx.lineTo(890, 860); ctx.closePath(); ctx.fill();
  ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.arc(960, 720, 26, 0, 7); ctx.fill(); ctx.fillStyle = '#18255a'; ctx.beginPath(); ctx.arc(960, 720, 18, 0, 7); ctx.fill();
  ctx.strokeStyle = '#0b1030'; ctx.lineWidth = 4; for (const dx of [-40, -14, 14, 40]) { ctx.beginPath(); ctx.moveTo(960 + dx, 640); ctx.lineTo(960 + dx * 1.3, 600); ctx.stroke(); ctx.fillStyle = '#0b1030'; ctx.beginPath(); ctx.arc(960 + dx * 1.3, 596, 7, 0, 7); ctx.fill(); }
  const r = prng(24); for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) { const x = 140 + i * 205 + (row % 2) * 90 + r() * 30, y = 980 + row * 60; person(ctx, x, y, 210 - row * 10, { view: 'back', light: r() < .5 ? 1 : -1, back: .8 }); }
  const f = o.flash ?? 1; for (let i = 0; i < 3; i++) { const ph = (t * .7 + i * .37) % 1; if (ph < .06 && f > 0) { const x = 300 + i * 600, y = 820; halo(ctx, x, y, 140, .9 * f * (1 - ph / .06), '#ffffff', '#ffffff'); } }
  return sr;
}
export function roundTable(ctx, cx, cy, r, t, u, o = {}) {
  ctx.save(); ctx.fillStyle = rgba('#000', .3); ctx.beginPath(); ctx.ellipse(cx, cy + 20, r * 1.05, r * .42, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, cx - r, cy, cx + r, cy, [[0, '#2a3c86'], [1, '#18255a']]); ctx.beginPath(); ctx.ellipse(cx, cy, r, r * .38, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .4); ctx.lineWidth = 2; ctx.stroke();
  const n = o.n ?? 7; for (let i = 0; i < n; i++) { const a = Math.PI * 2 * i / n + .25, k = span(u, i / n * .6, i / n * .6 + .35), x = cx + Math.cos(a) * r * 1.2, y = cy + Math.sin(a) * r * .52;
    halo(ctx, x, y - 50, 70, .5 * k, GOLD.base, GOLD.core); person(ctx, x, y + 50, 110, { pose: 'stand', dir: Math.cos(a) > 0 ? -1 : 1, light: 1, back: .5, view: Math.sin(a) < 0 ? 'back' : undefined, rim: k > .5 ? GOLD.lit : undefined }); }
  ctx.restore();
}
// a parliament dome (S.10)
export function dome(ctx, cx, yb, w, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const c = (k) => mixHex(STONE.shade, STONE.lit, k);
  ctx.fillStyle = c(.35); ctx.fillRect(cx - w / 2, yb - w * .22, w, w * .22);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = c(.6); ctx.fillRect(cx - w * .42 + i * w * .1, yb - w * .2, w * .03, w * .18); }
  ctx.fillStyle = c(.5); ctx.fillRect(cx - w * .2, yb - w * .34, w * .4, w * .12);
  ctx.beginPath(); ctx.ellipse(cx, yb - w * .34, w * .2, w * .22, 0, Math.PI, 0); ctx.fillStyle = lin(ctx, cx - w * .2, 0, cx + w * .2, 0, [[0, c(.9)], [1, c(.3)]]); ctx.fill();
  ctx.fillStyle = c(.8); ctx.fillRect(cx - w * .02, yb - w * .64, w * .04, w * .1); ctx.restore();
}
// a 1963 teletype: a box with a paper roll, the paper comes out with u
export function teletype(ctx, x, y, s, t, u, o = {}) {
  ctx.save(); ctx.fillStyle = lin(ctx, x - s, y, x + s, y, [[0, '#3a4a8a'], [1, '#1d2a66']]); ctx.beginPath(); ctx.roundRect(x - s, y - s * .5, s * 2, s * .8, 12); ctx.fill();
  ctx.fillStyle = '#121a48'; for (let i = 0; i < 4; i++) for (let j = 0; j < 9; j++) ctx.fillRect(x - s * .8 + j * s * .18, y - s * .1 + i * s * .09, s * .13, s * .06);
  ctx.fillStyle = PAPER.body; const ph = s * 1.2 * clamp(u); ctx.fillRect(x - s * .5, y - s * .5 - ph, s, ph);
  ctx.fillStyle = rgba(PAPER.ink, .5); for (let i = 0; i < ph / 16 - 1; i++) ctx.fillRect(x - s * .4, y - s * .5 - ph + 10 + i * 16, s * (.5 + .3 * Math.sin(i * 2.1)), 5);
  ctx.restore();
}
// a map stage: dark sea, all land in steel, shapes [[id, fill, stroke, a]]; returns the frame F (P(lon, lat))
export function mapStage(ctx, t, view, rect, o = {}) {
  const F = K.mapFrame(view, rect);
  K.mapDraw(ctx, F, { land: o.land ?? mixHex(STONE.shade, STONE.base, .5), landA: o.landA ?? .9, shapes: o.shapes || [], lw: o.lw ?? 1.4 });
  return F;
}
export const US_STATES = Object.keys(K.SHAPES).filter((k) => /^US-/.test(k) && k !== 'US-AK' && k !== 'US-HI');
