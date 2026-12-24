// Film 117 "AI Will Make Your Body Age Backwards" · the kit: every RECURRING building block of the film (plan: docs/MOTION.md).
// Builders import ONLY this file in their scenes (import * as K from '../lib/f117_kit.mjs'); it re-exports base_kit (type, carriers, doc,
// nameCard, quoteCard, source, machine …) and adds the film's own parts. All parts are pure functions of t (no state, no canvas per frame),
// multiply globalAlpha (never set it), draw in the 1920×1080 design space and return their geometry where a carrier needs it.
//   NOT in this film: red (no CRIM), clock faces (dial() throws), hourglass, capsule pills (the tablet is flat and round), DNA helix,
//   robots, brains with glowing circuits. Blood is AMBER. The machine is a calm cyan disc (no pupil).
// Index (search "// ===="):
//   palette + night()/dawn ground · loadPlate/LEIT/leitbild · bathroom/mirror/note/ageStamp · ageRuler/organIcon/printout · tube/fundus/ai/
//   scanLine/pcbTrace · book/miniBook/cell/dish · tablet/switches/mouse · bodyMap/thymus · suitcase/figure tags · stamp · pageTurn · helpers
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { loadImage, Path2D } from '@napi-rs/canvas';
import * as B from './base_kit.mjs';
export * from './base_kit.mjs';
export { Path2D };   // B2: scenes build paths through the kit (no direct canvas import)
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, lin, prng, drift, halo, dust, stars, du, person, T, big, caps, capsW, measure, rise, back } = B;
const HERE = new URL('.', import.meta.url).pathname;

// ======================================================================= palette
export const GOLD = { core: '#fff6d6', lit: '#f6dc96', base: '#e2b862', shade: '#9a7038', deep: '#4a3320' };        // the rewind, the young state, "you"
export const AMBER = { core: '#fff0dc', lit: '#ffc988', base: '#ffb35c', shade: '#a8612a', deep: '#4a2410' };       // the human: blood, skin, lamp light
export const CY = { core: '#e8fbff', lit: '#bdf1ff', base: '#8fe6ff', shade: '#3aa9c8', deep: '#0a6f8c' };          // the machines (measure / design)
export const ASH = { lit: '#b9b6ae', base: '#8d8a83', shade: '#5a5a5f', deep: '#2f3040' };                          // the older reading (never red)
export const NIGHT = { top: '#060a24', mid: '#0b1450', low: '#16297a', floor: '#0a1240' };
export const DAWN = { top: '#14205a', mid: '#3b3f86', low: '#d9a46a', sun: '#ffd9a0' };                             // chapter 5 + the close
export const ROOM = { wall: '#101a4a', wall2: '#17245e', tile: '#1c2b6c', counter: '#0c1238', glass: '#0d1846' };
export const PRINT117 = { grain: 11, floor: 3, vig: .5 };
export const STEEL = { lit: '#a9bde8', base: '#7d90c4' };   // source tags of institutions (hud)

// ======================================================================= helpers
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
export const bump = (t, t0, d) => Math.sin(Math.PI * span(t, t0, t0 + d));
export function polyLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
export function polyAt(pts, u) {   // point at fraction u of a polyline's length
  const L = polyLen(pts); let r = clamp(u) * L;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (r <= d) { const k = d ? r / d : 0; return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]; } r -= d; }
  return pts[pts.length - 1];
}
export function polyPath(ctx, pts, u = 1, u0 = 0) {   // the part u0..u of a polyline as the current path
  const L = polyLen(pts), a = clamp(u0) * L, b = clamp(u) * L; let acc = 0, started = false; ctx.beginPath();
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i - 1], q = pts[i], d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (!d) continue;
    const s0 = clamp((a - acc) / d), s1 = clamp((b - acc) / d);
    if (s1 > s0) { const A = [lerp(p[0], q[0], s0), lerp(p[1], q[1], s0)], Bq = [lerp(p[0], q[0], s1), lerp(p[1], q[1], s1)]; if (!started) { ctx.moveTo(...A); started = true; } ctx.lineTo(...Bq); }
    acc += d;
  }
}
// no clock faces in this film (aging film #20 used them): the age is shown on RULERS (ageRuler) and the AGE roller (ageStamp)
export function dial() { throw new Error('film 117: no clock faces. Use K.ageRuler / K.ageStamp'); }
// stamp(): base_kit's stamp with gold as the default colour (base_kit's default is crimson)
export function stamp(ctx, s, x, y, u, o = {}) { return B.stamp(ctx, s, x, y, u, { col: GOLD.lit, ...o }); }

// ======================================================================= grounds
// night(ctx, t, o): the explainer ground. o.dawn 0..1 mixes night → dawn (chapter 5, the close) · o.glow [x, y, r, a] one soft pool ·
// o.col pool colour · o.stars n (fade with dawn) · o.seed · o.horizon y of a faint warm horizon band (dawn only)
export function night(ctx, t, o = {}) {
  const d = clamp(o.dawn ?? 0);
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, mixHex(NIGHT.top, DAWN.top, d)], [.58, mixHex(NIGHT.mid, DAWN.mid, d)], [1, mixHex(NIGHT.floor, DAWN.low, d * .85)]]);
  ctx.fillRect(-W, -H, W * 3, H * 3);
  const [gx, gy, gr, ga] = o.glow || [W * .5, H * .46, 950, .45];
  const gc = o.col || mixHex(P.blue0, AMBER.base, d * .6);
  ctx.fillStyle = rad(ctx, gx + drift(t, 10, 2), gy + drift(t, 6, 5), gr, [[0, rgba(gc, ga)], [.6, rgba(gc, ga * .25)], [1, rgba(gc, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  if (d > 0 && o.horizon) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, o.horizon - 260, 0, o.horizon + 60, [[0, rgba(DAWN.sun, 0)], [.8, rgba(DAWN.sun, .22 * d)], [1, rgba(DAWN.sun, 0)]]); ctx.fillRect(-W, o.horizon - 260, W * 3, 320); ctx.restore(); }
  const n = o.stars ?? 70; if (n > 0 && d < .95) { ctx.save(); ctx.globalAlpha *= 1 - d; stars(ctx, o.seed || 3, n, t, [0, 0, W, H * .78], .5); ctx.restore(); }
}

// ======================================================================= the LEITBILD (plate = thumbnail B without its headline)
// The plate is made from /mnt/project-files/scenario/thumbnails/film-117/f117-b-rewind-2560.png by tools/plate117.py (the headline is
// inpainted away; ~25 s). Not in the repo (an image). loadPlate() runs the tool once if the file is missing; without it the leitbild is
// drawn in code (leitCode), so every build still renders.
export const PLATE_FILE = process.env.F117_PLATE || '/tmp/claude-0/f117/plate/plate-1920.jpg';
let PLATE = null;
export async function loadPlate() {
  if (PLATE !== null) return PLATE; PLATE = false;
  try {
    if (!fs.existsSync(PLATE_FILE) && !process.env.F117_PLATE) { console.warn('[f117] making the leitbild plate (tools/plate117.py) …'); execFileSync('python3', [HERE + '../tools/plate117.py'], { stdio: 'inherit' }); }
    if (fs.existsSync(PLATE_FILE)) PLATE = await loadImage(fs.readFileSync(PLATE_FILE));
  } catch (e) { console.warn('[f117] plate not loaded:', e.message); PLATE = false; }
  if (!PLATE) console.warn('[f117] no plate file: the leitbild is drawn in code');
  return PLATE;
}
export const hasPlate = () => !!PLATE;
// measured on plate-1920 (see docs/MOTION.md "Leitbild"): the two triangles of the button, the circuit traces (each from its OUTER end to the
// button, so a pulse with dir +1 runs INTO the button), the five round nodes, you (feet x, y, height) and your raised hand on the glass
export const LEIT = {
  triL: [[1075, 480], [1440, 215], [1440, 785]], triR: [[1452, 480], [1740, 148], [1740, 828]],
  you: [1355, 848, 214], hand: [1433, 632], ground: 850,
  lines: [
    [[993, 478], [1076, 478]], [[965, 528], [1110, 528]], [[1016, 590], [1176, 582]],
    [[1500, -10], [1500, 92], [1475, 120], [1475, 300]], [[1555, -10], [1555, 80], [1515, 125], [1515, 290]],
    [[1872, 195], [1872, 282], [1810, 342], [1745, 342]], [[1930, 370], [1745, 370]], [[1852, 466], [1852, 516], [1838, 530], [1745, 530]],
    [[1830, 714], [1830, 640], [1782, 590], [1745, 590]],
  ],
  nodes: [[993, 478], [1016, 590], [1872, 195], [1852, 466], [1830, 714]],
  sky: [80, 120, 900, 620],   // the empty sky left of the button: the thesis / Kernsatz lines live here
};
const triPath = (pts, r = 26) => { const p = new Path2D(); const n = pts.length; for (let i = 0; i < n; i++) { const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n]; const d1 = Math.hypot(a[0] - b[0], a[1] - b[1]), d2 = Math.hypot(c[0] - b[0], c[1] - b[1]); const p1 = [b[0] + (a[0] - b[0]) * r / d1, b[1] + (a[1] - b[1]) * r / d1], p2 = [b[0] + (c[0] - b[0]) * r / d2, b[1] + (c[1] - b[1]) * r / d2]; if (i === 0) p.moveTo(...p1); else p.lineTo(...p1); p.quadraticCurveTo(b[0], b[1], ...p2); } p.closePath(); return p; };
export const BUTTON = { L: triPath(LEIT.triL), R: triPath(LEIT.triR) };
// the code version of the plate (no file): sky, hills, the two glowing triangles, the traces, you
export function leitCode(ctx, t) {
  night(ctx, t, { glow: [1450, 480, 900, .55], col: '#3d52b0', stars: 90, seed: 117 });
  ctx.fillStyle = lin(ctx, 0, 850, 0, H, [[0, '#121c52'], [1, '#070b26']]); ctx.fillRect(-W, 850, W * 3, H);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 1450, 480, 700, [[0, rgba(GOLD.lit, .5)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(700, -200, 1400, 1300); ctx.restore();
  for (const p of [BUTTON.L, BUTTON.R]) { ctx.fillStyle = lin(ctx, 1100, 200, 1740, 820, [[0, GOLD.core], [1, GOLD.lit]]); ctx.fill(p); }
  ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; for (const l of LEIT.lines) { polyPath(ctx, l); ctx.stroke(); }
  for (const [x, y] of LEIT.nodes) { ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fill(); }
  du(ctx, LEIT.you[0], LEIT.you[1], LEIT.you[2], { pose: 'reach', view: 'back', light: -1, back: .9 });
}
// drift time with a reversal: the dust drifts right→left (forward) until o.flip, then turns and drifts back (the R signature of the hook)
const flipTime = (t, t0) => (t0 == null || t < t0 ? t : t0 + (t - t0) * (1 - 2 * smooth(span(t, t0, t0 + 1.2))));
// leitbild(ctx, t, o): the plate under a slow camera; all overlays in plate space.
//   o.cam {z, fx, fy, x, y} · o.breath 0..1 the button's light breathes (default 1) · o.pulses 0..1 light pulses along the traces ·
//   o.pulseDir +1 into the button (default) / -1 out of it · o.press 0..1 bump of the press (flash over the glass + a ring from your hand) ·
//   o.flip time when the drifting dust reverses (the rewind) · o.touch 0..1 glow under your hand · o.people 0..1 people walk in and stand
//   in the light (S.30) · o.flood 0..1 warm light floods the frame (end) · o.after(ctx) extra overlays in plate space
export function leitbild(ctx, t, o = {}) {
  const c = o.cam || {}, z = Math.max(1, c.z ?? 1), fx = c.fx ?? 1400, fy = c.fy ?? 520;
  ctx.save(); ctx.fillStyle = NIGHT.top; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.translate(fx + (c.x ?? 0), fy + (c.y ?? 0)); ctx.scale(z, z); ctx.translate(-fx, -fy);
  if (PLATE) ctx.drawImage(PLATE, 0, 0, W, H); else leitCode(ctx, t);
  // twinkle: a few stars of the left sky breathe
  const r = prng(31); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 24; i++) { const x = r() * 1000, y = r() * 640, k = .5 + .5 * Math.sin(t * (1 + r() * 1.5) + i * 2.1); ctx.fillStyle = rgba('#dfe8ff', .32 * k * k); ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 1.2, 0, 7); ctx.fill(); }
  // the glass breathes
  const br = o.breath ?? 1;
  if (br > 0) for (const [p, ph] of [[BUTTON.L, 0], [BUTTON.R, 1.3]]) { ctx.fillStyle = rgba(GOLD.core, .07 * br * (.55 + .45 * Math.sin(t * 1.1 + ph))); ctx.fill(p); }
  ctx.fillStyle = rad(ctx, 1420, 520, 640, [[0, rgba(GOLD.lit, .06 * br * (.7 + .3 * Math.sin(t * .9)))], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(700, -100, 1300, 1200);
  // pulses along the traces
  const pu = o.pulses ?? 0, dir = o.pulseDir ?? 1;
  if (pu > 0) LEIT.lines.forEach((l, i) => {
    let ph = (t * .42 + i * .37) % 1; if (dir < 0) ph = 1 - ph; const [x, y] = polyAt(l, ph), k = pu * Math.sin(Math.PI * ph);
    ctx.strokeStyle = rgba(GOLD.core, .55 * k); ctx.lineWidth = 5; ctx.lineCap = 'round'; polyPath(ctx, l, dir > 0 ? ph : Math.min(1, ph + .12), dir > 0 ? Math.max(0, ph - .12) : ph); ctx.stroke();
    halo(ctx, x, y, 34, .7 * k, GOLD.lit, GOLD.core);
  });
  for (const [x, y] of LEIT.nodes) { const k = (.5 + .5 * Math.sin(t * 1.7 + x * .01)) * (.35 + .65 * pu); ctx.fillStyle = rad(ctx, x, y, 40, [[0, rgba(GOLD.lit, .3 * k)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(x - 40, y - 40, 80, 80); }
  // the press: a flash over the glass and a ring out of your hand
  const pr = clamp(o.press ?? 0);
  if (pr > 0) { for (const p of [BUTTON.L, BUTTON.R]) { ctx.fillStyle = rgba(GOLD.core, .38 * pr); ctx.fill(p); }
    const [hx, hy] = LEIT.hand; ctx.strokeStyle = rgba(GOLD.core, .8 * pr); ctx.lineWidth = 3 + 6 * pr; ctx.beginPath(); ctx.arc(hx, hy, 30 + 380 * (1 - pr), 0, 7); ctx.stroke(); }
  if ((o.touch ?? 0) > 0) { const [hx, hy] = LEIT.hand; halo(ctx, hx, hy, 60, .8 * o.touch * (.8 + .2 * Math.sin(t * 3)), GOLD.lit, GOLD.core); }
  ctx.restore();
  // dust in the light (the R signature: it drifts back after o.flip)
  const ft = flipTime(t, o.flip), rd = prng(117);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 46; i++) { const x0 = 900 + rd() * 1100, y0 = 120 + rd() * 760, v = 14 + rd() * 26, x = 900 + ((((x0 - 900 - v * ft) % 1100) + 1100) % 1100), y = y0 + Math.sin(ft * .5 + i) * 10, k = .5 + .5 * Math.sin(t * 1.3 + i * 1.7);
    ctx.fillStyle = rgba(GOLD.core, .5 * k); ctx.beginPath(); ctx.arc(x, y, 1.2 + rd() * 1.6, 0, 7); ctx.fill(); }
  ctx.restore();
  if ((o.people ?? 0) > 0) crowd(ctx, t, o.people);
  if (o.after) o.after(ctx);
  ctx.restore();
  if ((o.flood ?? 0) > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 1420, 520, 1500, [[0, rgba(GOLD.lit, .55 * o.flood)], [1, rgba(GOLD.base, .12 * o.flood)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore(); }
}
// people walk in from both sides and stand in the light on the ground in front of the button (S.30: it is not only you)
const SPOTS = (() => { const r = prng(21), out = []; for (let i = 0; i < 26; i++) { const row = i % 3, x = 860 + r() * 1000, y = [858, 930, 1010][row] + r() * 10, h = [150, 176, 204][row] * (.9 + r() * .18); if (Math.abs(x - LEIT.you[0]) < 60 && row === 0) continue; out.push([x, y, h, r(), r() < .5 ? -1 : 1]); } return out.sort((a, b) => a[1] - b[1]); })();
export function crowd(ctx, t, u) {
  for (const [x, y, h, d, side] of SPOTS) {
    const k = sineIO(span(u, d * .6, d * .6 + .4)); if (k <= 0) continue;
    const x0 = side < 0 ? 700 : 2000, xx = lerp(x0, x, k), walking = k < 1;
    person(ctx, xx, y, h, { walk: walking ? t * 7 + d * 9 : undefined, pose: walking ? 'walk' : 'look', dir: walking ? (side < 0 ? 1 : -1) : 1, look: .5, light: -1, back: .8, view: walking ? 'side' : 'back', rim: GOLD.lit });
  }
}

// ======================================================================= the BATHROOM (Durchgangslinie 1: the morning at 60)
// One fixed room, seen from behind you: a window strip on the left (first light), the oval mirror under a small lamp (the hero light), the
// counter with the basin, you in the yellow coat from behind (upper body), your dim reflection in the glass, three paper NOTES on the right
// edge of the frame (top → bottom: cut, cold, case). The window is on the RIGHT: the left third (x < 760) stays a plain wall for the words.
export const BATH = { mirror: [1180, 410, 236, 300], lamp: [1180, 62], counter: 812, you: [960, 1190, 600], window: [1660, 130, 150, 540],   // B1 23.12.: you stand at the mirror's left edge, so your reflection shows in the glass
  notes: { cut: [1452, 214, .07], cold: [1494, 452, -.05], case: [1446, 690, .06] } };   // the left third stays plain wall: the text column
// bathroom(ctx, t, o): o.dawn 0..1 the window light (and the room warms) · o.lamp 0..1 · o.you 0..1 (figure; 0 = empty room) · o.reflect 0..1 ·
//   o.notes {cut, cold, case: {u, heal, peel, lit, label}} (see note()) · o.fog 0..1 the mirror fogs · o.write (ctx, mirrorRect) draws into
//   the fog (list on the mirror, 5.24) · o.inMirror(ctx, rect) draws INSIDE the glass instead of the reflection (carrier: the camera dives
//   into the glass at H.09) · o.age 0.. a younger posture (5.x: straighter back). Returns { mirror: [x, y, w, h], notes: {kind: [x, y]} }.
export function bathroom(ctx, t, o = {}) {
  const d = clamp(o.dawn ?? .25), lamp = o.lamp ?? 1, [mx, my, mrx, mry] = BATH.mirror, [wx, wy, ww, wh] = BATH.window;
  // wall + tiles
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, mixHex(ROOM.wall, '#2a2f6e', d * .5)], [.7, mixHex(ROOM.wall2, '#3a3a78', d * .45)], [1, ROOM.wall]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  // B1 23.12.: tiles from the dado down (each tile a touch lighter at its top edge), a dado rail, and the wall darkens away from the lamp
  { const y0 = 560; ctx.fillStyle = rgba('#0a1238', .35); ctx.fillRect(-W, y0, W * 3, BATH.counter - y0);
    const tr = prng(55); for (let y = y0; y < BATH.counter; y += 64) for (let x = -60 + ((y - y0) / 64 % 2) * 48; x < W + 60; x += 96) { const v = tr(); ctx.fillStyle = rgba(v < .5 ? '#22337a' : '#1a2a6a', .22 + .1 * v); ctx.fillRect(x + 2, y + 2, 92, 60); ctx.fillStyle = rgba('#8fa3e0', .05); ctx.fillRect(x + 2, y + 2, 92, 3); }
    ctx.fillStyle = rgba('#05081e', .5); ctx.fillRect(-W, y0 - 10, W * 3, 10); ctx.fillStyle = rgba(AMBER.lit, .12 * lamp); ctx.fillRect(-W, y0 - 12, W * 3, 2); }
  ctx.fillStyle = rad(ctx, BATH.lamp[0], BATH.lamp[1] + 260, 1500, [[0, rgba('#05081e', 0)], [.45, rgba('#05081e', 0)], [1, rgba('#05081e', .55)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  // the window strip: first light (dawn) falls in a slanted shaft over the wall
  ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, mixHex('#1a2462', DAWN.mid, d)], [.75, mixHex('#22306e', DAWN.low, d)], [1, mixHex('#1a2462', DAWN.sun, d)]]); ctx.beginPath(); ctx.roundRect(wx, wy, ww, wh, 10); ctx.fill();
  ctx.strokeStyle = rgba('#0a1030', .8); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh * .45); ctx.lineTo(wx + ww, wy + wh * .45); ctx.stroke();
  if (d > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, wx, 0, wx - 1100, 0, [[0, rgba(DAWN.sun, .2 * d)], [1, rgba(DAWN.sun, 0)]]); ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx - 900, wy + 330); ctx.lineTo(wx - 1050, BATH.counter); ctx.lineTo(wx, wy + wh); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // the lamp (hero light) and its pool on the wall
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, BATH.lamp[0], BATH.lamp[1] + 80, 720, [[0, rgba(AMBER.lit, .42 * lamp)], [.45, rgba(AMBER.base, .13 * lamp)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(BATH.lamp[0] - 800, -100, 1600, 1100);
  ctx.fillStyle = lin(ctx, 0, BATH.lamp[1], 0, BATH.counter, [[0, rgba(AMBER.lit, .1 * lamp)], [1, rgba(AMBER.lit, .03 * lamp)]]); ctx.beginPath(); ctx.moveTo(BATH.lamp[0] - 90, BATH.lamp[1]); ctx.lineTo(BATH.lamp[0] + 90, BATH.lamp[1]); ctx.lineTo(BATH.lamp[0] + 430, BATH.counter); ctx.lineTo(BATH.lamp[0] - 430, BATH.counter); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle = GOLD.shade; ctx.fillRect(BATH.lamp[0] - 3, -20, 6, BATH.lamp[1] + 10); ctx.fillStyle = mixHex('#2a2f60', AMBER.core, lamp); ctx.beginPath(); ctx.roundRect(BATH.lamp[0] - 80, BATH.lamp[1] - 9, 160, 18, 9); ctx.fill();
  halo(ctx, BATH.lamp[0], BATH.lamp[1], 130, .55 * lamp, AMBER.lit, AMBER.core);
  // the mirror: frame, glass, reflection (or the dive into the glass)
  const glass = new Path2D(); glass.ellipse(mx, my, mrx, mry, 0, 0, 7);
  ctx.fillStyle = rgba('#05081e', .55); ctx.beginPath(); ctx.ellipse(mx + 10, my + 16, mrx + 16, mry + 16, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, mx - mrx, my - mry, mx + mrx, my + mry, [[0, GOLD.shade], [.5, GOLD.deep], [1, GOLD.shade]]); ctx.beginPath(); ctx.ellipse(mx, my, mrx + 14, mry + 14, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, mx, my - mry, mx, my + mry, [[0, mixHex(ROOM.glass, '#2a3474', .4 + .3 * d)], [1, ROOM.glass]]); ctx.fill(glass);
  const rect = [mx - mrx, my - mry, mrx * 2, mry * 2];
  ctx.save(); ctx.clip(glass);
  if (o.inMirror) o.inMirror(ctx, rect);
  else {
    ctx.fillStyle = rad(ctx, mx, my - mry * .9, mry * 1.1, [[0, rgba(AMBER.lit, .22 * lamp)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(...rect);
    // your reflection: smaller and further in than you (the mirror image stands behind the glass), lit by the lamp from above
    const rf = o.reflect ?? 1; if (rf > 0 && (o.you ?? 1) > 0) { ctx.save(); ctx.globalAlpha *= .55 * rf * (o.you ?? 1); const [yx] = BATH.you; du(ctx, lerp(yx, mx, .62), my + 520, 400, { view: 'front', hood: false, look: .1, light: -1, back: .35, rim: AMBER.lit }); ctx.restore();
      ctx.fillStyle = rgba(ROOM.glass, .28 * rf); ctx.fillRect(...rect); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, mx - mrx, my - mry, mx + mrx * .2, my + mry * .3, [[0, rgba('#cfe0ff', .10)], [.45, rgba('#cfe0ff', 0)]]); ctx.fillRect(...rect); ctx.restore();   // a glint
  }
  const fog = clamp(o.fog ?? 0);
  if (fog > 0) { ctx.fillStyle = rgba('#c9d3ee', .38 * fog); ctx.fillRect(...rect); for (let i = 0; i < 40; i++) { const r = prng(i + 9); const x = mx - mrx + r() * mrx * 2, y = my - mry + r() * mry * 2; ctx.fillStyle = rgba('#e6ecff', .12 * fog); ctx.beginPath(); ctx.arc(x, y, 6 + r() * 26, 0, 7); ctx.fill(); }
    if (o.write) o.write(ctx, rect); }
  ctx.restore();
  ctx.strokeStyle = rgba(GOLD.lit, .55 * (.6 + .4 * lamp)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(mx, my, mrx + 14, mry + 14, 0, Math.PI * 1.1, Math.PI * 1.7); ctx.stroke();
  // the counter and the basin
  ctx.fillStyle = lin(ctx, 0, BATH.counter, 0, H, [[0, mixHex(ROOM.counter, '#2a2c5c', .5 + .3 * d)], [.08, ROOM.counter], [1, '#070b26']]); ctx.fillRect(-W, BATH.counter, W * 3, H);
  ctx.fillStyle = rgba(AMBER.lit, .25 * lamp); ctx.fillRect(-W, BATH.counter, W * 3, 3);
  ctx.fillStyle = '#080c2a'; ctx.beginPath(); ctx.ellipse(mx, BATH.counter + 70, 250, 40, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#8fa3e0', .35); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(mx, BATH.counter + 70, 250, 40, 0, Math.PI, Math.PI * 2); ctx.stroke();
  // the notes on the frame
  const pos = {};
  for (const k of ['cut', 'cold', 'case']) { const [x, y, rot] = BATH.notes[k], n = (o.notes || {})[k]; pos[k] = [x, y]; if (n) note(ctx, t, k, x, y, { rot, ...n }); }
  // you, from behind (upper body), lit by the lamp from the front-right and the window from the left
  const yu = o.you ?? 1;
  if (yu > 0) { ctx.save(); ctx.globalAlpha *= yu; const [x, y, h] = BATH.you; du(ctx, x, y + (1 - yu) * 60, h, { view: 'back', hood: false, look: .15, light: 1, back: .55, lean: (1 - clamp(o.age ?? 0)) * .025, rim: mixHex(GOLD.lit, DAWN.sun, d) }); ctx.restore(); }
  return { mirror: rect, notes: pos };
}
// note(ctx, t, kind, x, y, o): a paper note taped to the mirror frame. kind 'cut' (your hand with the cut that will not close) · 'cold'
//   (your chest, the cold that stays) · 'case' (the suitcase that got heavy). o.u 0..1 sticks on · o.rot · o.label caps under the icon ·
//   o.heal 0..1 the trouble goes (cut closes, breath clears, the case floats up) · o.peel 0..1 the note curls off and drops (R moment S.4x) ·
//   o.lit 0..1 a gold glow round it (H.18 / 5.x) · o.ink 0..1 the drawing on it appears (H.05: blank notes, H.06–H.08: filled) · o.w size (176) ·
//   o.draw 0..1 (B1) the drawing is DRAWN ON left → right (a wipe) instead of fading in; the label follows in the last 40 %
export function note(ctx, t, kind, x, y, o = {}) {
  const u = clamp(o.u ?? 1), pe = clamp(o.peel ?? 0); if (u <= 0 || pe >= 1) return;
  const w = o.w ?? 176, h = w * .92, e = back(u), hl = clamp(o.heal ?? 0);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (1 - smooth(span(pe, .6, 1)));
  ctx.translate(x + pe * 40, y + expoIn(pe) * 420); ctx.rotate((o.rot ?? 0) + pe * .9 + drift(t, .006, x)); ctx.scale(e, e);
  if ((o.lit ?? 0) > 0) halo(ctx, 0, 0, w * 1.1, .55 * o.lit, GOLD.lit, GOLD.core);
  ctx.fillStyle = rgba('#03061a', .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 10, w, h, 4); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, B.PAPER.lit], [.7, B.PAPER.body], [1, B.PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 4); ctx.fill();
  if (pe > 0) { ctx.fillStyle = rgba(B.PAPER.edge, .8); ctx.beginPath(); ctx.moveTo(w / 2, h / 2 - h * .5 * pe); ctx.lineTo(w / 2 - w * .45 * pe, h / 2); ctx.lineTo(w / 2, h / 2); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = rgba('#e9e2c8', .75); ctx.save(); ctx.rotate(-.06); ctx.fillRect(-w * .2, -h / 2 - 12, w * .4, 26); ctx.restore();   // tape
  const ink = B.PAPER.ink, s = w * .5; ctx.save(); if (o.draw != null) { ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w * sineIO(clamp(o.draw)), h); ctx.clip(); } else ctx.globalAlpha *= clamp(o.ink ?? 1); ctx.translate(0, -h * .1); ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineWidth = w * .03; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (kind === 'cut') {   // an open hand; the cut across the palm shortens to nothing with heal
    handIcon(ctx, s); const L = (1 - hl) * s * .36; if (L > 1) { ctx.strokeStyle = AMBER.shade; ctx.lineWidth = w * .035; ctx.beginPath(); ctx.moveTo(-L / 2, s * .14 - L * .2); ctx.lineTo(L / 2, s * .14 + L * .2); ctx.stroke(); }
  } else if (kind === 'cold') {   // a chest outline (lungs) + breath puffs that clear with heal
    organIcon(ctx, 'lung', 0, 0, s * .9, { col: ink, lw: w * .028 }); for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1, k = (1 - hl) * Math.sin(Math.PI * ph); if (k > .02) { ctx.strokeStyle = rgba(ink, .45 * k); ctx.lineWidth = w * .02; ctx.beginPath(); ctx.arc(s * .12 + ph * s * .3, -s * .5 - ph * s * .14, s * (.04 + ph * .05), 0, 7); ctx.stroke(); } }
  } else {   // the suitcase, a heavy arrow down that turns into a light arrow up with heal
    suitcase(ctx, 0, s * .05, s * .78, { col: ink, flat: true });
    const up = hl > .5, k = up ? span(hl, .5, 1) : 1 - span(hl, 0, .5); ctx.strokeStyle = up ? GOLD.shade : rgba(ink, .8); ctx.globalAlpha *= k; ctx.beginPath(); const ax = s * .55; if (up) { ctx.moveTo(ax, s * .2); ctx.lineTo(ax, -s * .25); ctx.moveTo(ax - s * .1, -s * .13); ctx.lineTo(ax, -s * .25); ctx.lineTo(ax + s * .1, -s * .13); } else { ctx.moveTo(ax, -s * .25); ctx.lineTo(ax, s * .2); ctx.moveTo(ax - s * .1, s * .08); ctx.lineTo(ax, s * .2); ctx.lineTo(ax + s * .1, s * .08); } ctx.stroke();
  }
  ctx.restore();
  if (o.label && (o.draw != null ? o.draw > .6 : (o.ink ?? 1) > 0)) { ctx.globalAlpha *= o.draw != null ? span(o.draw, .6, 1) : clamp(o.ink ?? 1); const sz = Math.min(15, (w - 24) / Math.max(1, capsW(o.label, 15, .12)) * 15); T(ctx, o.label, 0, h * .38, { size: sz, weight: 600, col: B.PAPER.ink2, align: 'center', spacing: .12 }); }
  ctx.restore();
}
// a plain open hand (palm), unit ≈ s, centred
export function handIcon(ctx, s) {
  ctx.beginPath(); ctx.moveTo(-s * .28, s * .45); ctx.bezierCurveTo(-s * .34, s * .2, -s * .32, 0, -s * .3, -s * .02);
  const f = [[-.22, -.34], [-.08, -.46], [.07, -.44], [.2, -.32]];
  ctx.lineTo(-s * .3, -s * .02); for (const [fx, fy] of f) { ctx.lineTo(s * fx - s * .04, s * -.02); ctx.lineTo(s * fx - s * .04, s * fy); ctx.arc(s * fx, s * fy, s * .04, Math.PI, 0); ctx.lineTo(s * fx + s * .04, s * -.02); }
  ctx.lineTo(s * .27, s * .05); ctx.lineTo(s * .42, -s * .08); ctx.arc(s * .45, -s * .05, s * .045, -2.4, .7); ctx.lineTo(s * .3, s * .3); ctx.bezierCurveTo(s * .26, s * .42, s * .2, s * .46, s * .14, s * .46); ctx.closePath(); ctx.stroke();
}
// ageStamp(ctx, t, x, y, o): the AGE roller (no clocks): AGE + a big number that rolls like a counter from o.from to o.to with o.k 0..1
//   (rolling DOWN = the rewind). o.u 0..1 appears · o.size (number, default 120) · o.col · o.align 'left'|'center' · o.unit '' (e.g. ' YRS')
export function ageStamp(ctx, t, x, y, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const size = o.size ?? 120, from = o.from ?? 60, to = o.to ?? from, k = quartIO(clamp(o.k ?? 1)), v = lerp(from, to, k), col = o.col || P.cream;
  const lo = Math.floor(v), fr = v - lo, s0 = String(lo), s1 = String(lo + 1), wN = measure(String(Math.max(Math.round(from), Math.round(to))), size, true) + 8;
  const x0 = o.align === 'center' ? x - wN / 2 : x, dy = size * 1.05;
  ctx.save(); ctx.globalAlpha *= rise(u);
  caps(ctx, o.label ?? 'AGE', x0 + 4, y - size * .86, 1, { size: Math.round(size * .2), col: GOLD.lit, spacing: .3 });
  ctx.beginPath(); ctx.rect(x0 - 20, y - size * .95, wN + 40, size * 1.15); ctx.clip();
  // a counter: the lower number slides up and out while the next comes from below (and the other way round when the age rolls back)
  if (fr > .001 && fr < .999) { T(ctx, s0, x0, y - dy * fr, { size, serif: true, col, a: 1 - fr * .6 }); T(ctx, s1, x0, y + dy * (1 - fr), { size, serif: true, col, a: .4 + fr * .6 }); }
  else T(ctx, String(Math.round(v)), x0, y, { size, serif: true, col });
  ctx.restore();
  if (o.unit) caps(ctx, o.unit, x0 + wN + 6, y, u, { size: Math.round(size * .22), col: P.cream });
  return { w: wN, v };
}

// ======================================================================= AGE RULERS · ORGAN ICONS · THE PRINTOUT (Durchgangslinie 3)
// ageRuler(ctx, t, x, y, w, o): one age as a marker on a ruler (left = young, right = old). o.min 20 · o.max 90 · o.v the reading ·
//   o.ref your age in years (a thin vertical line, cyan = what the calendar says) · o.u 0..1 draws in · o.col marker colour (default:
//   GOLD if v <= ref else ASH) · o.ghost an earlier value: a trail from there to v (the R signature when ghost > v) · o.ticks (default 10) ·
//   o.nums show the decade numbers · o.label caps on the marker (default the number) · o.h track height. Returns { x(v), mx, y }.
export function ageRuler(ctx, t, x, y, w, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null; const min = o.min ?? 20, max = o.max ?? 90, X = (v) => x + (clamp((v - min) / (max - min))) * w;
  const e = expoOut(u), a = clamp(u * 2), hT = o.h ?? 6;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(o.track || '#8fa3e0', .28); ctx.beginPath(); ctx.roundRect(x, y - hT / 2, w * e, hT, hT / 2); ctx.fill();
  const step = o.ticks ?? 10; for (let v = Math.ceil(min / step) * step; v <= max; v += step) { const xx = X(v); if (xx > x + w * e) break; ctx.fillStyle = rgba('#8fa3e0', .5); ctx.fillRect(xx - 1, y + hT, 2, 10); if (o.nums !== false) T(ctx, String(v), xx, y + hT + 30, { size: o.numSize ?? 16, weight: 600, col: rgba('#a9b2d8', .7), align: 'center' }); }
  if (o.ref != null) { const xr = X(o.ref); ctx.fillStyle = rgba(CY.base, .85); ctx.fillRect(xr - 1.5, y - 26, 3, 52); }
  if (o.v != null) {
    const mv = span(u, .35, 1); if (mv > 0) {
      const v = o.v, xm = X(v), col = o.col || (o.ref != null && v > o.ref ? ASH.lit : GOLD.lit);
      if (o.ghost != null && Math.abs(o.ghost - v) > .2) { const xg = X(o.ghost); ctx.fillStyle = lin(ctx, xg, 0, xm, 0, [[0, rgba(col, 0)], [1, rgba(col, .55)]]); ctx.fillRect(Math.min(xg, xm), y - 3, Math.abs(xg - xm), 6);
        if (o.ghost > v) { ctx.strokeStyle = rgba(GOLD.lit, .75); ctx.lineWidth = 2.5; ctx.lineCap = 'round'; const cx = (xg + xm) / 2; for (let i = 0; i < 2; i++) { const q = cx + (i - .5) * 14; ctx.beginPath(); ctx.moveTo(q + 5, y - 22); ctx.lineTo(q - 3, y - 15); ctx.lineTo(q + 5, y - 8); ctx.stroke(); } } }
      const k = back(mv), r = (o.r ?? 11) * k;
      if (col === GOLD.lit) halo(ctx, xm, y, r * 4, .5 * mv, GOLD.base, GOLD.core);
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(xm, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = rgba('#05081e', .6); ctx.lineWidth = 2; ctx.stroke();
      const lab = o.label ?? String(Math.round(v)); if (lab) T(ctx, lab, xm, y - r - 12, { size: o.labSize ?? 22, weight: 600, col, align: 'center', a: span(mv, .3, 1) });
    }
  }
  ctx.restore();
  return { X, mx: o.v != null ? X(o.v) : null, y };
}
// the eleven organs of the blood test (Oh et al., Nature 2023) + the extra body parts of the film
export const ORGANS = ['heart', 'lung', 'liver', 'kidney', 'brain', 'intestine', 'pancreas', 'artery', 'immune', 'muscle', 'fat'];
export const ORGAN_LABEL = { heart: 'HEART', lung: 'LUNGS', liver: 'LIVER', kidney: 'KIDNEYS', brain: 'BRAIN', intestine: 'INTESTINE', pancreas: 'PANCREAS', artery: 'ARTERIES', immune: 'IMMUNE SYSTEM', muscle: 'MUSCLE', fat: 'FAT TISSUE', eye: 'EYES', skin: 'SKIN', thymus: 'THYMUS' };
// organIcon(ctx, name, x, y, s, o): a calm line icon in a box of size s. o.col (default cream) · o.lw · o.a · o.fill 0..1 a soft inner fill
export function organIcon(ctx, name, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const p = new Path2D(), M = (px, py) => p.moveTo(px, py), L = (px, py) => p.lineTo(px, py), C = (...q) => p.bezierCurveTo(...q);
  switch (name) {
    case 'heart': M(0, .38); C(-.55, .02, -.42, -.42, -.12, -.36); C(-.04, -.34, 0, -.26, 0, -.2); C(0, -.26, .04, -.34, .12, -.36); C(.42, -.42, .55, .02, 0, .38); p.closePath(); break;
    case 'lung': M(0, -.45); L(0, -.12); L(-.12, 0); M(0, -.12); L(.12, 0); for (const sd of [-1, 1]) { M(sd * .07, -.22); C(sd * .3, -.3, sd * .45, .1, sd * .4, .36); C(sd * .3, .42, sd * .12, .38, sd * .07, .28); p.closePath(); } break;
    case 'liver': M(-.45, -.15); C(-.2, -.32, .35, -.3, .45, -.18); C(.4, 0, .1, .25, -.15, .3); C(-.4, .2, -.5, 0, -.45, -.15); p.closePath(); break;
    case 'kidney': M(.1, -.4); C(-.4, -.45, -.45, .45, .1, .4); C(.3, .38, .32, .12, .12, .05); C(.02, 0, .02, -.1, .12, -.15); C(.32, -.2, .3, -.38, .1, -.4); p.closePath(); break;
    case 'brain': M(-.4, .05); C(-.48, -.25, -.25, -.42, 0, -.34); C(.25, -.42, .48, -.25, .4, .05); C(.42, .25, .2, .32, .05, .26); L(-.05, .26); C(-.2, .32, -.42, .25, -.4, .05); p.closePath();
      M(0, -.34); C(-.06, -.15, .06, 0, 0, .26); M(-.25, -.2); C(-.14, -.1, -.26, .02, -.15, .1); M(.25, -.2); C(.14, -.1, .26, .02, .15, .1); break;
    case 'intestine': { M(-.3, -.3); for (let k = 0; k < 4; k++) { const yy = -.3 + k * .2, sd = k % 2 ? -1 : 1; L(sd * .3, yy); if (k < 3) p.arc(sd * .3, yy + .1, .1, -Math.PI / 2, Math.PI / 2, sd < 0); } break; }
    case 'pancreas': M(-.45, .05); C(-.4, -.2, -.1, -.12, .1, -.1); C(.3, -.1, .45, -.05, .45, .05); C(.45, .15, .3, .12, .1, .1); C(-.1, .12, -.3, .3, -.45, .05); p.closePath(); break;
    case 'artery': M(-.05, -.45); C(-.15, -.1, .15, .1, 0, .45); M(-.03, -.05); p.quadraticCurveTo(.2, -.15, .38, -.3); break;
    case 'immune': M(0, .42); L(0, .02); L(-.3, -.3); M(0, .02); L(.3, -.3); M(-.1, .02); L(-.36, -.24); M(.1, .02); L(.36, -.24); break;
    case 'muscle': M(-.42, .3); L(-.1, .3); C(.25, .32, .42, .1, .35, -.15); L(.28, -.38); L(.12, -.34); L(.16, -.12); C(.05, -.05, -.1, .05, -.42, .08); p.closePath(); break;
    case 'fat': M(0, -.42); C(.2, -.12, .34, .05, .34, .16); C(.34, .36, .18, .44, 0, .44); C(-.18, .44, -.34, .36, -.34, .16); C(-.34, .05, -.2, -.12, 0, -.42); p.closePath(); break;
    case 'eye': M(-.45, 0); C(-.2, -.32, .2, -.32, .45, 0); C(.2, .32, -.2, .32, -.45, 0); p.closePath(); p.moveTo(.16, 0); p.arc(0, 0, .16, 0, 7); break;
    case 'skin': for (let k = 0; k < 3; k++) { const yy = -.22 + k * .22; M(-.42, yy); C(-.2, yy - .1, .2, yy + .1, .42, yy); } break;
    case 'thymus': M(0, -.3); C(-.35, -.3, -.4, .35, -.08, .36); L(0, .1); L(.08, .36); C(.4, .35, .35, -.3, 0, -.3); p.closePath(); break;
    default: p.arc(0, 0, .35, 0, 7);
  }
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  if ((o.fill ?? 0) > 0) { ctx.fillStyle = rgba(o.fillCol || o.col || P.cream, .22 * o.fill); ctx.fill(p); }
  ctx.strokeStyle = o.col || P.cream; ctx.lineWidth = (o.lw ?? s * .07) / s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(p);
  if (name === 'artery') { ctx.lineWidth = (o.lw ?? s * .07) / s * 2.6; ctx.strokeStyle = rgba(o.col || P.cream, .25); ctx.stroke(p); }
  ctx.restore();
}
// printout(ctx, t, o): the long paper of ONE blood test with a row per organ: icon · name · ruler. The paper unrolls downward (o.u) out of a
//   slot at (o.x, o.y). o.w (default 760) · o.head caps line · o.rows [{organ, v}] (default the eleven, all at o.ref) · o.ref your age ·
//   o.rowU(i) → 0..1 reveal of row i (default all with the paper) · o.sel index of the row in focus (gold rim, others dim) · o.min/o.max ·
//   o.rowH (default 52) · o.tilt (rad) · o.frac 0..1 overrides the unrolled height (row by row reveals). Returns { rows: [{x, y, w, h, X}], h }.
export function printout(ctx, t, o = {}) {
  const rows = o.rows || ORGANS.map((organ) => ({ organ, v: o.ref ?? 60 })), rowH = o.rowH ?? 52, head = o.head ? 74 : 26, w = o.w ?? 760, full = head + rows.length * rowH + 30;
  const u = clamp(o.u ?? 1); if (u <= 0) return { rows: [], h: 0 }; const h = full * (o.frac != null ? clamp(o.frac) : expoOut(u)), x = o.x ?? 580, y = o.y ?? 150;
  const out = { rows: [], h };
  ctx.save(); if (o.tilt) { ctx.translate(x + w / 2, y); ctx.rotate(o.tilt); ctx.translate(-x - w / 2, -y); }
  ctx.fillStyle = rgba('#03061a', .5); ctx.fillRect(x + 12, y + 18, w, h);
  ctx.save(); ctx.beginPath(); ctx.rect(x - 4, y, w + 8, h); ctx.clip();
  ctx.fillStyle = lin(ctx, x, y, x + w, y + full, [[0, B.PAPER.lit], [.7, B.PAPER.body], [1, B.PAPER.edge]]); ctx.fillRect(x, y, w, full);
  ctx.fillStyle = rgba(B.PAPER.ink2, .25); for (let yy = y + 14; yy < y + full; yy += 6) ctx.fillRect(x + 8, yy, 2, 2);   // the tractor holes, as a quiet edge
  if (o.head) { T(ctx, o.head, x + 40, y + 46, { size: 18, weight: 600, col: B.PAPER.ink2, spacing: .14 }); ctx.fillStyle = rgba(B.PAPER.ink, .45); ctx.fillRect(x + 40, y + 60, w - 80, 2); }
  if (o.ref != null && o.refLabel !== false) { const X0 = x + (o.labelW ?? 320), RW = w - (o.labelW ?? 320) - 40, xr = X0 + clamp((o.ref - (o.min ?? 20)) / ((o.max ?? 90) - (o.min ?? 20))) * RW; T(ctx, o.refLabel || `CALENDAR ${o.ref}`, xr, y + head - 6, { size: 13, weight: 600, col: CY.deep, align: 'center', spacing: .14 }); }
  rows.forEach((r, i) => {
    const yy = y + head + i * rowH + rowH / 2, k = o.rowU ? clamp(o.rowU(i)) : 1, sel = o.sel == null || o.sel === i, dim = sel ? 1 : .38;
    const X0 = x + (o.labelW ?? 320), RW = w - (o.labelW ?? 320) - 40;
    if (k > 0) {
      ctx.save(); ctx.globalAlpha *= dim;
      if (o.sel === i) { ctx.fillStyle = rgba(GOLD.base, .22); ctx.fillRect(x + 22, yy - rowH / 2 + 4, w - 44, rowH - 8); }
      organIcon(ctx, r.organ, x + 64, yy, 36, { col: B.PAPER.ink, lw: 2.8, a: clamp(k * 2) });
      T(ctx, ORGAN_LABEL[r.organ] || r.organ.toUpperCase(), x + 100, yy + 7, { size: o.labelSize ?? 19, weight: 600, col: B.PAPER.ink, spacing: .12, a: clamp(k * 2) });
      paperRuler(ctx, X0, yy, RW, { min: o.min ?? 20, max: o.max ?? 90, v: r.v, ref: o.ref, u: k, ghost: r.ghost });
      ctx.restore();
    }
    out.rows.push({ x, y: yy - rowH / 2, w, h: rowH, X: (v) => X0 + clamp((v - (o.min ?? 20)) / ((o.max ?? 90) - (o.min ?? 20))) * RW });
  });
  ctx.restore();
  ctx.fillStyle = rgba(B.PAPER.edge, .9); ctx.fillRect(x, y + h - 2, w, 2);
  ctx.restore();
  return out;
}
// the ruler as printed on paper (ink, the marker gold-brown when younger than ref, grey when older)
export function paperRuler(ctx, x, y, w, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const min = o.min ?? 20, max = o.max ?? 90, X = (v) => x + clamp((v - min) / (max - min)) * w, e = expoOut(u);
  ctx.fillStyle = rgba(B.PAPER.ink2, .45); ctx.fillRect(x, y - 1.5, w * e, 3);
  for (let v = Math.ceil(min / 10) * 10; v <= max; v += 10) { const xx = X(v); if (xx > x + w * e) break; ctx.fillRect(xx - 1, y - 6, 2, 12); }
  if (o.ref != null) { ctx.fillStyle = rgba(CY.deep, .9); ctx.fillRect(X(o.ref) - 1.5, y - 16, 3, 32); }
  const mv = span(u, .4, 1); if (o.v != null && mv > 0) {
    const xm = X(o.v), old = o.ref != null && o.v > o.ref + .5, col = old ? ASH.shade : GOLD.shade;
    if (o.ghost != null) { ctx.fillStyle = rgba(col, .35); ctx.fillRect(Math.min(X(o.ghost), xm), y - 3, Math.abs(X(o.ghost) - xm), 6); }
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(xm, y, 9 * back(mv), 0, 7); ctx.fill();
    T(ctx, String(Math.round(o.v)), xm, y - 16, { size: 16, weight: 600, col, align: 'center', a: span(mv, .3, 1) });
  }
}

// ======================================================================= the LAB: blood tube · eye photo · the machine · scan · PCB trace
// tube(ctx, t, x, y, h, o): the blood tube standing (x = centre, y = bottom). AMBER blood (never red). o.fill 0..1 · o.glow 0..1 light from
//   inside · o.rot · o.u appears · o.label caps on the label strip · o.w width (default h * .22)
export function tube(ctx, t, x, y, h, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const w = o.w ?? h * .22, fill = o.fill ?? .62, g = o.glow ?? .6;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - expoOut(u)) * 40); ctx.rotate(o.rot ?? 0);
  if (g > 0) halo(ctx, 0, -h * .3, h * .7, .45 * g, AMBER.base, AMBER.lit);
  const body = new Path2D(); body.moveTo(-w / 2, -h * .86); body.lineTo(-w / 2, -w / 2); body.arc(0, -w / 2, w / 2, Math.PI, 0, true); body.lineTo(w / 2, -h * .86); body.closePath();
  ctx.fillStyle = rgba('#cfe0ff', .08); ctx.fill(body);
  ctx.save(); ctx.clip(body); const fy = -h * .86 * fill;
  ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, AMBER.shade], [.45, AMBER.base], [.8, AMBER.lit], [1, AMBER.shade]]); ctx.fillRect(-w, fy, w * 2, h);
  ctx.fillStyle = rgba(AMBER.core, .8); ctx.beginPath(); ctx.ellipse(0, fy, w / 2, w * .09, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(AMBER.core, .25 * g * (.7 + .3 * Math.sin(t * 1.6))); ctx.fillRect(-w * .15, fy, w * .1, h); ctx.restore();
  ctx.restore();
  ctx.strokeStyle = rgba('#dfe8ff', .55); ctx.lineWidth = 2.5; ctx.stroke(body);
  ctx.fillStyle = rgba('#ffffff', .18); ctx.fillRect(-w * .36, -h * .8, w * .08, h * .62);
  if (o.label !== false) { ctx.fillStyle = rgba(B.PAPER.body, .92); ctx.fillRect(-w / 2 - 1, -h * .66, w + 2, h * .22); if (o.label) { ctx.save(); ctx.translate(0, -h * .55); ctx.rotate(-Math.PI / 2); T(ctx, o.label, 0, 5, { size: Math.min(14, w * .2), weight: 600, col: B.PAPER.ink, align: 'center', spacing: .1 }); ctx.restore(); } }
  ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, '#1e2a6a'], [.5, '#3a4a9a'], [1, '#1e2a6a']]); ctx.beginPath(); ctx.roundRect(-w * .62, -h, w * 1.24, h * .16, 6); ctx.fill();   // cap
  ctx.restore();
}
// fundus(ctx, t, x, y, r, o): the photo of the back of your eye (retina): a warm disc, the bright optic disc, vessels branching from it.
//   o.u appears · o.scan 0..1 a cyan scan line passes · o.read 0..1 the vessels light up as the machine reads them · o.seed
export function fundus(ctx, t, x, y, r, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const rd = prng(o.seed || 7), od = [x + r * .32, y - r * .05];
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.beginPath(); ctx.arc(x, y, r * expoOut(u), 0, 7); ctx.clip();
  ctx.fillStyle = rad(ctx, x - r * .1, y, r * 1.05, [[0, AMBER.base], [.65, AMBER.shade], [1, AMBER.deep]]); ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.fillStyle = rad(ctx, x - r * .25, y + r * .02, r * .22, [[0, rgba(AMBER.deep, .7)], [1, rgba(AMBER.deep, 0)]]); ctx.fillRect(x - r, y - r, r * 2, r * 2);   // the macula
  ctx.lineCap = 'round';
  const vessel = (x0, y0, ang, len, wd, depth) => { if (depth > 4 || len < r * .06) return; const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len, cx = (x0 + x1) / 2 + (rd() - .5) * len * .3, cy = (y0 + y1) / 2 + (rd() - .5) * len * .3;
    ctx.strokeStyle = mixHex(AMBER.deep, GOLD.lit, clamp(o.read ?? 0) * .8); ctx.lineWidth = wd; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke();
    vessel(x1, y1, ang + .35 + rd() * .3, len * .66, wd * .7, depth + 1); vessel(x1, y1, ang - .35 - rd() * .3, len * .62, wd * .7, depth + 1); };
  for (const a of [-2.3, -1.9, 2.2, 1.8, -.2, .3]) vessel(od[0], od[1], a, r * .45, r * .03, 0);
  ctx.fillStyle = rad(ctx, od[0], od[1], r * .13, [[0, AMBER.core], [.7, AMBER.lit], [1, rgba(AMBER.lit, 0)]]); ctx.beginPath(); ctx.arc(od[0], od[1], r * .13, 0, 7); ctx.fill();
  const sc = o.scan ?? -1; if (sc >= 0 && sc <= 1) scanLine(ctx, x - r, y - r + sc * r * 2, r * 2);
  ctx.restore();
  ctx.strokeStyle = rgba(AMBER.lit, .3 * u); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r * expoOut(u), 0, 7); ctx.stroke();
}
// scanLine(ctx, x, y, w, o): the cyan reading line of a machine (horizontal), with a soft glow above it
export function scanLine(ctx, x, y, w, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, 0, y - 60, 0, y, [[0, rgba(CY.base, 0)], [1, rgba(CY.base, .35)]]); ctx.fillRect(x, y - 60, w, 60);
  ctx.fillStyle = rgba(CY.core, .9); ctx.fillRect(x, y - 1.5, w, 3); ctx.restore();
}
// ai(ctx, x, y, r, t, o): THE machine of this film (measures / designs): a calm cyan disc, never an eye. o.a · o.think 0..1 faster rings ·
//   o.label caps under it (MEASURES / DESIGNS)
export function ai(ctx, x, y, r, t, o = {}) {
  B.machine(ctx, x, y, r, t, { ...o, pupil: false });
  if (o.label) caps(ctx, o.label, x, y + r * 2.1 + 26, o.a ?? 1, { size: 20, col: CY.lit, align: 'center', spacing: .2 });
}
// pcbTrace(ctx, pts, u, t, o): a circuit trace like the leitbild's (it belongs to the button): drawn to u, round nodes at both ends,
//   o.col (GOLD.lit; CY.base for the machines' loop) · o.w · o.pulse 0..1 a light runs along it (o.speed, o.dir) · o.nodes false
export function pcbTrace(ctx, pts, u, t, o = {}) {
  if (u <= 0) return; const col = o.col || GOLD.lit, w = o.w ?? 4;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .18); ctx.lineWidth = w * 4; polyPath(ctx, pts, u); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = col; ctx.lineWidth = w; polyPath(ctx, pts, u); ctx.stroke();
  if (o.nodes !== false) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(...pts[0], w * 2.4, 0, 7); ctx.fill(); if (u >= .999) { ctx.beginPath(); ctx.arc(...pts[pts.length - 1], w * 2.4, 0, 7); ctx.fill(); } }
  const pu = o.pulse ?? 0; if (pu > 0 && u >= .999) { let ph = (t * (o.speed ?? .35) + (o.phase ?? 0)) % 1; if ((o.dir ?? 1) < 0) ph = 1 - ph; const [px, py] = polyAt(pts, ph); halo(ctx, px, py, w * 9, .8 * pu, col, '#ffffff'); }
  if (u < .999) { const [hx, hy] = polyAt(pts, u); halo(ctx, hx, hy, w * 8, .7, col, '#ffffff'); }
  ctx.restore();
}

// ======================================================================= THE BOOK OF YOUR DNA (Durchgangslinie 2)
// book(ctx, t, x, y, s, o): the book stands open on its spine at (x, y); its leaves fan out above it. An OPEN leaf stands up and is lit (that
//   gene is read); a SHUT leaf lies flat and dark. o.n leaves (default 11) · o.open(i) → 0..1 per leaf (default all open) · o.clips [i…]
//   gold clips holding leaves open (the readers' marks) · o.weights [i…] small dark weights pressing leaves shut · o.ribbon {at, slip}
//   the bookmark ribbon on leaf `at` (float); slip moves it (R: it slides back) · o.u 0..1 the book builds up · o.lit 0..1 light from the
//   open pages · o.text 0..1 lines of writing on the open pages · o.wrong [i…] leaves that are open but should not be (cold, pale light). Returns { leaf(i) → [tipX, tipY], spine: [x, y] }.
export function book(ctx, t, x, y, s, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null; const n = o.n ?? 11, L = s, op = o.open || (() => 1), lit = o.lit ?? 1;
  const ang = (i) => lerp(-1.32, 1.32, n === 1 ? .5 : i / (n - 1)) * expoOut(u);
  const st = [...Array(n).keys()].map((i) => { const k = clamp(op(i)), a = ang(i), len = L * lerp(.5, 1, k); return { i, k, a, len, tip: [x + Math.sin(a) * len, y - Math.cos(a) * len] }; });
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  if (lit > 0) { const sum = st.reduce((q, l) => q + l.k, 0) / n; halo(ctx, x, y - L * .55, L * 1.4, .45 * lit * sum, GOLD.base, GOLD.core); }
  // leaves, back to front from the outside in (the middle leaves in front)
  // o.boards 0..1 (B2, optional, default off): the two hard covers lie open left and right under the leaves and the spine gets a headband,
  //   so the fan reads as ONE bound book (MOTION.md self-critique: "leaves look like a fan / petals")
  const bo = clamp(o.boards ?? 0);
  if (bo > 0) for (const sd of [-1, 1]) {
    const a = sd * 1.5 * expoOut(u), len = L * 1.06 * lerp(.6, 1, expoOut(bo)), wd = L * .2, ca = Math.cos(a), sa = Math.sin(a);
    const q = (f, w) => [x + sa * len * f + ca * w, y - ca * len * f + sa * w];
    const pb = new Path2D(); pb.moveTo(...q(0, -wd * .35)); pb.lineTo(...q(1, -wd * .5)); pb.lineTo(...q(1.02, wd * .5)); pb.lineTo(...q(0, wd * .35)); pb.closePath();
    ctx.save(); ctx.globalAlpha *= bo; ctx.fillStyle = rgba('#03061a', .4); ctx.save(); ctx.translate(8, 12); ctx.fill(pb); ctx.restore();
    ctx.fillStyle = lin(ctx, x, y, ...q(1, 0), [[0, '#121a4e'], [1, '#1f2a6e']]); ctx.fill(pb);
    ctx.strokeStyle = rgba(GOLD.shade, .9); ctx.lineWidth = 2.5; ctx.stroke(pb);
    ctx.strokeStyle = rgba(GOLD.lit, .35); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(...q(.12, -wd * .18)); ctx.lineTo(...q(.94, -wd * .26)); ctx.stroke();   // a tooled gold line on the cover
    const ep = new Path2D(); ep.moveTo(...q(.02, wd * .3)); ep.lineTo(...q(.98, wd * .42)); ep.lineTo(...q(.97, wd * .2)); ep.lineTo(...q(.02, wd * .12)); ep.closePath();   // the page block's edge lying on the board
    ctx.fillStyle = mixHex(B.PAPER.edge, '#1a2460', .35); ctx.fill(ep); ctx.restore();
  }
  const order = [...st].sort((p, q) => Math.abs(q.a) - Math.abs(p.a));
  for (const l of order) {
    const { k, a, len } = l, wd = L * .15, ca = Math.cos(a), sa = Math.sin(a), nx = ca, ny = sa;
    const p = new Path2D(); p.moveTo(x - nx * wd * .1, y - ny * wd * .1);
    const tx = x + sa * len, ty = y - ca * len, bow = wd * (.55 + .2 * k);
    p.quadraticCurveTo(x + sa * len * .5 - nx * bow, y - ca * len * .5 - ny * bow, tx - nx * wd * .25, ty - ny * wd * .25);
    p.quadraticCurveTo(tx, ty, tx + nx * wd * .25, ty + ny * wd * .25);
    p.quadraticCurveTo(x + sa * len * .5 + nx * bow * .6, y - ca * len * .5 + ny * bow * .6, x + nx * wd * .1, y + ny * wd * .1); p.closePath();
    ctx.fillStyle = rgba('#03061a', .35); ctx.save(); ctx.translate(6, 8); ctx.fill(p); ctx.restore();
    const wr = (o.wrong || []).includes(l.i), pl = wr ? ['#9fb0c8', '#c3cedd', '#dde6f0'] : [B.PAPER.edge, B.PAPER.body, B.PAPER.lit];
    ctx.fillStyle = k > .02 ? lin(ctx, x, y, tx, ty, [[0, mixHex('#1a2460', pl[0], k)], [.5, mixHex('#1c2766', pl[1], k)], [1, mixHex('#212c70', pl[2], k)]]) : '#1a2460'; ctx.fill(p);
    ctx.strokeStyle = k > .5 ? rgba(GOLD.lit, .6 * k) : rgba('#5d6db0', .45); ctx.lineWidth = 1.6; ctx.stroke(p);
    if (k > .3 && (o.text ?? 1) > 0) { ctx.save(); ctx.clip(p); ctx.strokeStyle = rgba(B.PAPER.ink2, .2 * k * (o.text ?? 1)); ctx.lineWidth = 1.5; for (let j = 2; j < 7; j++) { const f = .3 + j * .09, cx = x + sa * len * f, cy = y - ca * len * f, hw = wd * .5 * Math.sin(Math.PI * f); ctx.beginPath(); ctx.moveTo(cx - nx * hw * .8, cy - ny * hw * .8); ctx.lineTo(cx + nx * hw * (.2 + .5 * ((j * 7) % 3) / 3), cy + ny * hw * (.2 + .5 * ((j * 7) % 3) / 3)); ctx.stroke(); } ctx.restore(); }
    if (k > .5 && lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(wr ? CY.lit : GOLD.core, .16 * k * lit * (.8 + .2 * Math.sin(t * 1.3 + l.i))); ctx.fill(p); ctx.restore(); }
  }
  // the spine
  ctx.fillStyle = lin(ctx, x - L * .2, y, x + L * .2, y, [[0, GOLD.deep], [.5, GOLD.shade], [1, GOLD.deep]]); ctx.beginPath(); ctx.roundRect(x - L * .22, y - 6, L * .44, 22, 8); ctx.fill();
  // clips, weights, ribbon
  for (const i of o.clips || []) { const l = st[i]; if (!l) continue; const [cx, cy] = l.tip; clip(ctx, cx, cy, L * .07, l.a, o.clipU ? o.clipU(i) : 1); }
  for (const i of o.weights || []) { const l = st[i]; if (!l) continue; const f = .62, cx = x + Math.sin(l.a) * l.len * f, cy = y - Math.cos(l.a) * l.len * f; weight(ctx, cx, cy, L * .075, l.a, o.weightU ? o.weightU(i) : 1); }
  if (bo > 0) { ctx.save(); ctx.globalAlpha *= bo; ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(x - L * .2, y - 9, L * .4, 5, 3); ctx.fill(); ctx.fillStyle = rgba(GOLD.core, .5); ctx.fillRect(x - L * .14, y + 4, L * .28, 2); ctx.restore(); }
  if (o.ribbon) { const at = clamp(o.ribbon.at ?? n / 2, 0, n - 1), a = lerp(-1.32, 1.32, at / (n - 1)) * expoOut(u), len = L * .95; ribbon(ctx, t, x, y, a, len, o.ribbon.slip ?? 0); }
  ctx.restore();
  return { leaf: (i) => st[i] && st[i].tip, spine: [x, y], angle: (i) => st[i] && st[i].a };
}
// a gold clip on a leaf tip (holds the page open: a reader's mark)
export function clip(ctx, x, y, s, a, u = 1) {
  if (u <= 0) return; const e = back(u); ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(e, e);
  halo(ctx, 0, 0, s * 2.4, .5, GOLD.base, GOLD.core); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = s * .22; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-s * .3, s * .9); ctx.lineTo(-s * .3, -s * .3); ctx.arc(0, -s * .3, s * .3, Math.PI, 0); ctx.lineTo(s * .3, s * .6); ctx.arc(s * .05, s * .6, s * .25, 0, Math.PI); ctx.lineTo(-s * .2, -s * .1); ctx.stroke(); ctx.restore();
}
// a small dark weight pressing a leaf shut (a methyl mark: the page cannot be read)
export function weight(ctx, x, y, s, a, u = 1) {
  if (u <= 0) return; ctx.save(); ctx.translate(x, y - (1 - expoOut(u)) * 60); ctx.rotate(a); ctx.globalAlpha *= clamp(u * 2);
  ctx.fillStyle = lin(ctx, -s, -s, s, s, [[0, ASH.lit], [.6, ASH.base], [1, ASH.shade]]); ctx.beginPath(); ctx.moveTo(-s * .8, s * .5); ctx.lineTo(-s * .55, -s * .5); ctx.lineTo(s * .55, -s * .5); ctx.lineTo(s * .8, s * .5); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(ASH.deep, .8); ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = ASH.shade; ctx.beginPath(); ctx.arc(0, -s * .62, s * .18, 0, 7); ctx.fill(); ctx.restore();
}
// the bookmark ribbon: hangs from the top of the spine and lies along a leaf; slip 0..1 lets it slide off sideways (it lost its place)
export function ribbon(ctx, t, x, y, a, len, slip = 0) {
  const a2 = a + slip * .55, w = len * .05, sway = Math.sin(t * .9) * .015;
  ctx.save(); ctx.translate(x, y + 2); ctx.rotate(a2 + sway);
  ctx.fillStyle = lin(ctx, -w, 0, w, 0, [[0, AMBER.shade], [.5, AMBER.base], [1, AMBER.shade]]);
  ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.bezierCurveTo(-w, -len * .4, w, -len * .7, -w / 2 + slip * w, -len); ctx.lineTo(w / 2 + slip * w, -len); ctx.lineTo(slip * w, -len * .96); ctx.bezierCurveTo(w * 1.6, -len * .7, -w * .2, -len * .4, w / 2, 0); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// miniBook(ctx, t, x, y, s, o): the same book tiny (inside a cell, H.10 / 5.x): fewer leaves, same states. o as book(); o.dim 0..1 all pages dim
export function miniBook(ctx, t, x, y, s, o = {}) { const dim = clamp(o.dim ?? 0); return book(ctx, t, x, y, s, { n: 7, text: 0, ...o, open: (i) => (o.open ? o.open(i) : 1) * (1 - dim), lit: (o.lit ?? 1) * (1 - dim * .8) }); }
// cell(ctx, t, x, y, r, o): one cell as a soft lit room (membrane, a few organelles); o.kind 'skin'|'nerve'|'muscle'|'embryo' (shape + tint) ·
//   o.u appears · o.book {…} draws a miniBook in its centre (o.book.s size) · o.glow 0..1 · o.seed
export function cell(ctx, t, x, y, r, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const rd = prng(o.seed || 3), kind = o.kind || 'skin', e = expoOut(u);
  const tint = { skin: AMBER.lit, nerve: '#b9c6ff', muscle: '#e7b59a', embryo: GOLD.lit }[kind] || AMBER.lit;
  const p = new Path2D(); const N = 48; for (let i = 0; i <= N; i++) { const q = i / N * Math.PI * 2, wob = 1 + .018 * Math.sin(q * 3 + t * .7 + (o.seed || 3)) + .01 * Math.sin(q * 5 - t * .5), sx = kind === 'muscle' ? 1.5 : 1, sy = kind === 'muscle' ? .62 : 1, rr = r * e * wob; const px = x + Math.cos(q) * rr * sx, py = y + Math.sin(q) * rr * sy; if (i) p.lineTo(px, py); else p.moveTo(px, py); }
  if (kind === 'nerve') for (const a of [-2.4, -.7, .9, 2.6]) { p.moveTo(x + Math.cos(a) * r * .9 * e, y + Math.sin(a) * r * .9 * e); p.lineTo(x + Math.cos(a) * r * 1.9 * e, y + Math.sin(a + .15) * r * 1.9 * e); }
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  halo(ctx, x, y, r * 1.6, .35 * (o.glow ?? 1), tint, P.core1);
  ctx.fillStyle = rad(ctx, x - r * .2, y - r * .25, r * 1.2, [[0, rgba(tint, .3)], [1, rgba(tint, .08)]]); ctx.fill(p);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(tint, .16); ctx.lineWidth = Math.max(6, r * .05); ctx.stroke(p); ctx.restore();
  ctx.strokeStyle = rgba(tint, .62); ctx.lineWidth = Math.max(1.5, r * .008); ctx.stroke(p);
  for (let i = 0; i < 9; i++) { const q = rd() * 7, rr = r * (.55 + rd() * .35) * e; ctx.fillStyle = rgba(tint, .16); ctx.beginPath(); ctx.ellipse(x + Math.cos(q + t * .05) * rr, y + Math.sin(q + t * .05) * rr * .8, r * .07, r * .04, q, 0, 7); ctx.fill(); }
  ctx.restore();
  if (o.book) miniBook(ctx, t, x, y + r * .32, o.book.s ?? r * .5, { u, ...o.book });
}
// dish(ctx, t, x, y, r, o): a petri dish seen at an angle (cells live in it). o.u · o.tilt (y squash, default .42) · o.fill tint
export function dish(ctx, t, x, y, r, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const k = o.tilt ?? .42;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - expoOut(u)) * 30);
  ctx.fillStyle = rgba('#03061a', .45); ctx.beginPath(); ctx.ellipse(10, 24, r, r * k, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(o.fill || AMBER.lit, .14); ctx.beginPath(); ctx.ellipse(0, 0, r, r * k, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#dfe8ff', .6); ctx.lineWidth = 3; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -r * .08, r, r * k, 0, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = rgba('#ffffff', .1); ctx.beginPath(); ctx.ellipse(-r * .35, -r * k * .3, r * .3, r * k * .15, -.2, 0, 7); ctx.fill();
  ctx.restore();
}

// ======================================================================= TABLET · SWITCHES · MOUSE
// tablet(ctx, t, x, y, r, o): the drug as a FLAT ROUND tablet (never a capsule), seen from the front: cream disc, score line, a fine gold
//   circuit engraved (it was designed by a machine). o.u · o.side 0..1 turns to the side profile (the MR3 rhyme: a thin horizontal bar) ·
//   o.circuit 0..1 · o.label caps under it
export function tablet(ctx, t, x, y, r, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const sd = clamp(o.side ?? 0), ry = r * lerp(1, .16, sineIO(sd)), e = back(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y); ctx.scale(e, e);
  halo(ctx, 0, 0, r * 2.2, .35, GOLD.base, GOLD.core);
  ctx.fillStyle = '#b8ab8c'; ctx.beginPath(); ctx.ellipse(0, r * .1 * (1 - sd) + sd * r * .05, r, ry, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rad(ctx, -r * .3, -ry * .4, r * 1.3, [[0, '#fffaf0'], [.6, B.PAPER.body], [1, B.PAPER.edge]]); ctx.beginPath(); ctx.ellipse(0, 0, r, ry, 0, 0, 7); ctx.fill();
  if (sd < .8) { ctx.globalAlpha *= 1 - span(sd, .3, .8); ctx.strokeStyle = rgba(B.PAPER.edge, .9); ctx.lineWidth = r * .05; ctx.beginPath(); ctx.moveTo(-r * .8, 0); ctx.lineTo(r * .8, 0); ctx.stroke();
    const c = o.circuit ?? 0; if (c > 0) { const s = ry / r; pcbTrace(ctx, [[-r * .6, -r * .3 * s], [-r * .2, -r * .3 * s], [0, -r * .55 * s], [r * .45, -r * .55 * s]], c, t, { col: GOLD.shade, w: r * .03, nodes: true }); pcbTrace(ctx, [[-r * .5, r * .35 * s], [r * .1, r * .35 * s], [r * .3, r * .55 * s]], c, t, { col: GOLD.shade, w: r * .03 }); } }
  ctx.restore();
  if (o.label) caps(ctx, o.label, x, y + r + 48, u, { size: 22, col: GOLD.lit, align: 'center', spacing: .22 });
}
// switches(ctx, t, x, y, o): the four reset switches (Yamanaka): toggles in a row. o.n 4 · o.on(i) → 0..1 (flipped up + lit) · o.gap ·
//   o.s size · o.u appears · o.labels [..] caps under each. Returns the switch centres.
export function switches(ctx, t, x, y, o = {}) {
  const n = o.n ?? 4, s = o.s ?? 70, gap = o.gap ?? s * 1.7, u = clamp(o.u ?? 1); if (u <= 0) return []; const x0 = x - (n - 1) * gap / 2, out = [];
  for (let i = 0; i < n; i++) {
    const cx = x0 + i * gap, k = clamp(o.on ? o.on(i) : 0), a = clamp(u * 2 - i * .2); out.push([cx, y]); if (a <= 0) continue;
    ctx.save(); ctx.globalAlpha *= a;
    if (k > 0) halo(ctx, cx, y - s * .4, s * 1.6, .55 * k, GOLD.base, GOLD.core);
    ctx.fillStyle = lin(ctx, cx, y - s, cx, y + s, [[0, '#1d2866'], [1, '#0d143e']]); ctx.beginPath(); ctx.roundRect(cx - s * .45, y - s * .8, s * .9, s * 1.6, s * .2); ctx.fill(); ctx.strokeStyle = rgba('#8fa3e0', .5); ctx.lineWidth = 2; ctx.stroke();
    const ang = lerp(.5, -.5, back(k)); ctx.save(); ctx.translate(cx, y); ctx.rotate(ang); ctx.fillStyle = k > .5 ? GOLD.lit : ASH.base; ctx.beginPath(); ctx.roundRect(-s * .12, -s * .65, s * .24, s * .65, s * .1); ctx.fill(); ctx.beginPath(); ctx.arc(0, -s * .62, s * .17, 0, 7); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#05081e'; ctx.beginPath(); ctx.arc(cx, y, s * .14, 0, 7); ctx.fill();
    if (o.labels && o.labels[i]) caps(ctx, o.labels[i], cx, y + s * 1.25, a, { size: 18, col: k > .5 ? GOLD.lit : '#a9b2d8', align: 'center', spacing: .16 });
    ctx.restore();
  }
  return out;
}
// mouse(ctx, t, x, y, s, o): a lab mouse in profile (y = feet). o.age 0..1 grey, thin, hunched → 0 dark, round, alert · o.dir ±1 · o.walk phase
export function mouse(ctx, t, x, y, s, o = {}) {
  const ag = clamp(o.age ?? 0), dir = o.dir ?? 1, hunch = ag * .18, col = mixHex('#2f3c86', ASH.base, ag), lit = mixHex('#5d6fc4', ASH.lit, ag), wph = o.walk;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = rgba('#03061a', .4); ctx.beginPath(); ctx.ellipse(0, 0, .55, .05, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = .04; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-.45, -.18); ctx.bezierCurveTo(-.75, -.1, -.85, -.3, -1.05, -.2); ctx.stroke();   // tail
  const bw = lerp(.5, .42, ag), bh = lerp(.27, .22, ag);
  ctx.fillStyle = lin(ctx, 0, -.5, 0, 0, [[0, lit], [1, col]]); ctx.beginPath(); ctx.ellipse(-.05, -.22 - hunch * .4, bw, bh + hunch * .3, -hunch, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(.42, -.26 + hunch * .25, .2, .14, .25 + hunch, 0, 7); ctx.fill();   // head
  ctx.beginPath(); ctx.ellipse(.36, -.42 + hunch * .25, .08, .1, -.3, 0, 7); ctx.fill(); ctx.fillStyle = rgba(AMBER.lit, .35 * (1 - ag)); ctx.beginPath(); ctx.ellipse(.36, -.42 + hunch * .25, .045, .06, -.3, 0, 7); ctx.fill();   // ear
  ctx.fillStyle = '#05081e'; ctx.beginPath(); ctx.arc(.5, -.3 + hunch * .25, .025, 0, 7); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = .05; for (const [lx, ph] of [[-.3, 0], [.2, Math.PI]]) { const sw = wph != null ? Math.sin(wph + ph) * .06 : 0; ctx.beginPath(); ctx.moveTo(lx, -.1); ctx.lineTo(lx + sw, 0); ctx.stroke(); }
  ctx.restore();
}

// ======================================================================= THE BODY MAP · THYMUS
// body points in unit height (feet 0, crown -1), front view
export const BODY_PT = { brain: [0, -.94], eye: [.025, -.915], thymus: [0, -.755], heart: [.03, -.7], lung: [-.07, -.69], liver: [-.06, -.61], pancreas: [.04, -.585], kidney: [.06, -.56], intestine: [0, -.5], artery: [.11, -.62], immune: [-.02, -.79], muscle: [.07, -.3], fat: [-.07, -.5], skin: [.2, -.5] };
// bodyMap(ctx, t, x, y, h, o): a calm front outline of a body (x = centre, y = feet) with organ points. o.u draws the outline ·
//   o.points {name: 0..1} lit points (gold) · o.old {name: 0..1} grey points · o.thymus 0..1 (see thymus()) · o.labels true/[names] caps beside ·
//   o.col outline colour. Returns { at(name) → [x, y] }.
export function bodyMap(ctx, t, x, y, h, o = {}) {
  const u = clamp(o.u ?? 1); const at = (nm) => { const p = BODY_PT[nm] || [0, -.5]; return [x + p[0] * h, y + p[1] * h]; }; if (u <= 0) return { at };
  const p = new Path2D(), sx = h;   // the outline (simple, symmetric, no face)
  p.ellipse(x, y - .925 * h, .062 * sx, .075 * sx, 0, 0, 7);
  const side = (sd) => { const X = (v) => x + sd * v * h; return [[X(.035), y - .845 * h], [X(.04), y - .82 * h], [X(.17), y - .79 * h], [X(.2), y - .74 * h], [X(.215), y - .56 * h], [X(.235), y - .43 * h], [X(.205), y - .43 * h], [X(.175), y - .56 * h], [X(.16), y - .66 * h], [X(.145), y - .5 * h], [X(.14), y - .46 * h], [X(.11), y - .03 * h], [X(.11), y], [X(.035), y], [X(.025), y - .45 * h], [0 + x, y - .48 * h]]; };
  const R = side(1), Lp = side(-1).reverse(); p.moveTo(...Lp[Lp.length - 1]); for (const q of [...R]) p.lineTo(...q); for (const q of Lp) p.lineTo(...q); p.closePath();
  ctx.save(); ctx.globalAlpha *= clamp(u * 1.5);
  ctx.fillStyle = rgba(o.fill || '#2a3a8a', .35); ctx.fill(p); ctx.strokeStyle = o.col || rgba('#a9b8f0', .7); ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.stroke(p);
  if ((o.thymus ?? -1) >= 0) { const [tx, ty] = at('thymus'); thymus(ctx, t, tx, ty, h * .06, o.thymus); }
  for (const [nm, k] of Object.entries(o.old || {})) if (k > 0) { const [px, py] = at(nm); ctx.fillStyle = rgba(ASH.lit, .85 * k); ctx.beginPath(); ctx.arc(px, py, h * .012 * (1 + k * .4), 0, 7); ctx.fill(); }
  for (const [nm, k] of Object.entries(o.points || {})) if (k > 0) { const [px, py] = at(nm); halo(ctx, px, py, h * .06 * k, .7 * k, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(px, py, h * .012, 0, 7); ctx.fill();
    if (o.labels === true || (Array.isArray(o.labels) && o.labels.includes(nm))) { const right = (BODY_PT[nm] || [0])[0] >= 0; ctx.strokeStyle = rgba(GOLD.lit, .6 * k); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x + (right ? 1 : -1) * h * .32, py); ctx.stroke(); caps(ctx, ORGAN_LABEL[nm] || nm.toUpperCase(), x + (right ? 1 : -1) * h * .34, py + 7, k, { size: 18, col: GOLD.lit, align: right ? 'left' : 'right', spacing: .16 }); } }
  ctx.restore();
  return { at };
}
// thymus(ctx, t, x, y, s, fill): the small gland behind the breastbone that trains the immune cells; fill 0..1 (it shrinks with age and
//   is replaced by fat: 0 = a pale empty outline, 1 = full and lit; the TRIIM moment 5.16 fills it back)
export function thymus(ctx, t, x, y, s, fill = 1) {
  const f = clamp(fill), sc = lerp(.72, 1, f);
  ctx.save(); ctx.translate(x, y); ctx.scale(s * sc * 2, s * sc * 2);
  const p = new Path2D(); p.moveTo(0, -.3); p.bezierCurveTo(-.35, -.3, -.4, .35, -.08, .36); p.lineTo(0, .1); p.lineTo(.08, .36); p.bezierCurveTo(.4, .35, .35, -.3, 0, -.3); p.closePath();
  if (f > 0) { halo(ctx, 0, 0, .9, .5 * f, GOLD.base, GOLD.core); ctx.fillStyle = mixHex('#8a8670', GOLD.lit, f); ctx.globalAlpha *= .35 + .65 * f; ctx.fill(p); ctx.globalAlpha /= (.35 + .65 * f); }
  ctx.strokeStyle = f > .5 ? GOLD.lit : rgba(ASH.lit, .8); ctx.lineWidth = .04; ctx.stroke(p);
  ctx.restore();
}

// ======================================================================= SUITCASE · AGE TAGS OVER PEOPLE
// suitcase(ctx, x, y, s, o): a small suitcase (x centre, y centre). o.col outline only (flat icon, in notes) or filled indigo with a gold
//   handle · o.lift 0..1 it rises (arms up) · o.flat icon style · o.fill [lit, shade] body colours of the filled case (B3)
export function suitcase(ctx, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y - (o.lift ?? 0) * s * .6); ctx.globalAlpha *= o.a ?? 1;
  const w = s, h = s * .7;
  if (o.flat) { ctx.strokeStyle = o.col || P.cream; ctx.lineWidth = s * .07; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, s * .08); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-w * .16, -h / 2 - s * .16, w * .32, s * .18, s * .05); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-w * .22, -h / 2); ctx.lineTo(-w * .22, h / 2); ctx.moveTo(w * .22, -h / 2); ctx.lineTo(w * .22, h / 2); ctx.stroke(); }
  else { const fc = o.fill || ['#33409a', '#141c52']; ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, fc[0]], [1, fc[1]]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, s * .08); ctx.fill(); ctx.strokeStyle = rgba('#8fa3e0', .5); ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = GOLD.shade; ctx.lineWidth = s * .05; ctx.beginPath(); ctx.roundRect(-w * .16, -h / 2 - s * .16, w * .32, s * .18, s * .05); ctx.stroke(); ctx.fillStyle = rgba('#05081e', .4); ctx.fillRect(-w * .25, -h / 2, s * .05, h); ctx.fillRect(w * .2, -h / 2, s * .05, h); }
  ctx.restore();
}
// ageTag(ctx, x, y, v, o): a small round tag with an age over a person's head (Dunedin 28 … 61, Kaeberlein's nine readings). o.u · o.old
//   (grey) · o.size · o.ghost (rolls from ghost to v with o.k) · o.col
export function ageTag(ctx, x, y, v, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const size = o.size ?? 28, val = o.ghost != null ? Math.round(lerp(o.ghost, v, quartIO(clamp(o.k ?? 1)))) : v, col = o.col || (o.old ? ASH.lit : GOLD.lit), e = back(u);
  ctx.save(); ctx.translate(x, y); ctx.scale(e, e); const w = measure(String(val), size, false, 600) + size * .9;
  ctx.fillStyle = rgba('#070b2a', .82); ctx.beginPath(); ctx.roundRect(-w / 2, -size * .9, w, size * 1.3, size * .65); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-6, size * .4); ctx.lineTo(0, size * .4 + 9); ctx.lineTo(6, size * .4); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  T(ctx, String(val), 0, size * .12, { size, weight: 600, col, align: 'center' }); ctx.restore();
}

// ======================================================================= the PAGE TURN (ch. 3 and the close only)
// pageTurn(ctx, u, drawA, drawB, o): A turns away like a page (right edge first, o.dir -1) and B lies under it. Use as out: { k: 'fn',
//   fn: (ctx, u, dA, dB) => K.pageTurn(ctx, u, dA, dB) } — the paper back of the turning page is cream with a soft shadow.
export function pageTurn(ctx, u, drawA, drawB, o = {}) {
  const e = quartIO(clamp(u)), x = lerp(W + 60, -260, e), bend = 220 * Math.sin(Math.PI * e);
  drawB(ctx);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-10, -10); ctx.lineTo(x, -10); ctx.quadraticCurveTo(x - bend, H / 2, x, H + 10); ctx.lineTo(-10, H + 10); ctx.closePath(); ctx.clip(); drawA(ctx); ctx.restore();
  ctx.save(); ctx.fillStyle = lin(ctx, x, 0, x + 140, 0, [[0, rgba('#03061a', .5 * Math.sin(Math.PI * e))], [1, rgba('#03061a', 0)]]); ctx.fillRect(x - 40, 0, 220, H); ctx.restore();
  const fw = 120 * Math.sin(Math.PI * e); if (fw > 1) { ctx.save(); ctx.beginPath(); ctx.moveTo(x, -10); ctx.quadraticCurveTo(x - bend, H / 2, x, H + 10); ctx.lineTo(x - fw, H + 10); ctx.quadraticCurveTo(x - fw - bend * .8, H / 2, x - fw, -10); ctx.closePath(); ctx.fillStyle = lin(ctx, x - fw, 0, x, 0, [[0, B.PAPER.edge], [1, B.PAPER.lit]]); ctx.fill(); ctx.restore(); }
}

// ======================================================================= B2 additions (c07–c11; additive, nothing above changed)
// bookCover(ctx, t, x, y, s, o): the book of your DNA CLOSED, standing upright, seen from the front (bottom centre x, y; height s). Spine
//   on the left with gold bands, page edges on the right and top. o.u 0..1 it rises in · o.title 'YOUR DNA' (o.title2 caps line under it) ·
//   o.open 0..1 the front cover swings open about the spine (squashes to the left, the cream first page shows) · o.lit 0..1 warm glow.
//   Returns { x0, y0, w, h } of the cover.
export function bookCover(ctx, t, x, y, s, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null; const w = s * .7, h = s, e = expoOut(u), op = sineIO(clamp(o.open ?? 0)), x0 = x - w / 2, y0 = y - h;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - e) * 50); ctx.scale(lerp(.92, 1, e), lerp(.92, 1, e)); ctx.translate(-x, -y);
  if ((o.lit ?? 0) > 0) halo(ctx, x, y - h * .5, h * .95, .45 * o.lit, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba('#03061a', .45); ctx.beginPath(); ctx.roundRect(x0 + 14, y0 + 18, w, h, 10); ctx.fill();
  // the page block (visible right + top, and fully once the cover opens)
  ctx.fillStyle = lin(ctx, x0, y0, x0 + w, y0 + h, [[0, B.PAPER.lit], [.7, B.PAPER.body], [1, B.PAPER.edge]]); ctx.beginPath(); ctx.roundRect(x0 + w * .06, y0 + h * .02, w * .97, h * .97, 6); ctx.fill();
  ctx.strokeStyle = rgba(B.PAPER.ink2, .25); ctx.lineWidth = 1; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x0 + w * 1.02 - i * 2.5, y0 + h * .05); ctx.lineTo(x0 + w * 1.02 - i * 2.5, y0 + h * .97); ctx.stroke(); }
  if (op > 0) { ctx.save(); ctx.globalAlpha *= op; ctx.strokeStyle = rgba(B.PAPER.ink2, .28); ctx.lineWidth = 3; for (let j = 0; j < 9; j++) { const yy = y0 + h * (.2 + j * .075); ctx.beginPath(); ctx.moveTo(x0 + w * .2, yy); ctx.lineTo(x0 + w * (.55 + .3 * ((j * 5) % 3) / 3), yy); ctx.stroke(); } ctx.restore(); }
  // the front cover, hinged at the spine (x0): its width squashes as it opens
  const cw = w * (1 - op * .96);
  if (cw > 1) {
    ctx.fillStyle = lin(ctx, x0, y0, x0 + cw, y0 + h, [[0, '#1b2668'], [.6, '#141d55'], [1, mixHex('#0e1544', '#2a3680', op)]]); ctx.beginPath(); ctx.roundRect(x0, y0, cw, h, 10); ctx.fill();
    ctx.strokeStyle = rgba(GOLD.shade, .9); ctx.lineWidth = 3; ctx.stroke();
    const k = 1 - op; if (k > .05) { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, cw, h); ctx.clip(); ctx.translate(x0, 0); ctx.scale(cw / w, 1); ctx.translate(-x0, 0);
      ctx.strokeStyle = rgba(GOLD.lit, .55); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x0 + w * .16, y0 + h * .07, w * .76, h * .86, 6); ctx.stroke();
      if (o.title) { const sz = Math.min(h * .12, w * .6 / Math.max(1, measure(o.title, 100, true)) * 100); T(ctx, o.title, x0 + w * .54, y0 + h * .44, { size: sz, serif: true, col: GOLD.lit, align: 'center' }); }
      if (o.title2) caps(ctx, o.title2, x0 + w * .54, y0 + h * .52, 1, { size: Math.round(h * .032), col: rgba(GOLD.lit, .8), align: 'center', spacing: .24 });
      ctx.fillStyle = rgba(GOLD.lit, .7); ctx.fillRect(x0 + w * .42, y0 + h * .6, w * .24, 2); ctx.restore(); }
  }
  // the spine
  ctx.fillStyle = lin(ctx, x0 - w * .07, 0, x0 + w * .07, 0, [[0, '#0b1240'], [.5, '#232f7a'], [1, '#0f1648']]); ctx.beginPath(); ctx.roundRect(x0 - w * .06, y0 - 2, w * .12, h + 4, 8); ctx.fill();
  ctx.fillStyle = GOLD.shade; for (const f of [.1, .14, .86, .9]) ctx.fillRect(x0 - w * .06, y0 + h * f, w * .12, 3);
  ctx.restore();
  return { x0, y0, w, h };
}
// pullRound(ctx, u, [cx, cy, r], drawA, drawB, o): the camera pulls back and A shrinks into a ROUND object of B at (cx, cy, r) (a cell
//   becomes the moon, a reading room becomes one cell in a dish). o.from [ax, ay, ar]: the round object of A that lands exactly on B's
//   (default: the whole frame); A outside it is trimmed away as the camera pulls. Use as out: { k: 'fn', fn: (ctx, u, dA, dB) =>
//   K.pullRound(ctx, u, [cx, cy, r], dA, dB, { from }) }. o.ease (sineIO) · o.fadeFrom/.fadeTo when A dissolves into B's object (.55/.95)
export function pullRound(ctx, u, [cx, cy, r], drawA, drawB, o = {}) {
  const e = (o.ease || sineIO)(clamp(u)), [ax, ay, ar] = o.from || [W / 2, H / 2, Math.hypot(W / 2, H / 2) * 1.02];
  const z = Math.pow(ar / r, 1 - e), px = lerp(ax, cx, e), py = lerp(ay, cy, e), kA = r * z / ar;
  ctx.save(); ctx.transform(z, 0, 0, z, px - cx * z, py - cy * z); drawB(ctx); ctx.restore();
  const a = 1 - smooth(span(u, o.fadeFrom ?? .55, o.fadeTo ?? .95)); if (a <= 0) return;
  const Rbig = Math.max(Math.hypot(ax, ay), Math.hypot(W - ax, ay), Math.hypot(ax, H - ay), Math.hypot(W - ax, H - ay)) * 1.02, rc = r * z * lerp(Math.max(1, Rbig / ar), 1, smooth(span(e, 0, .45)));
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(px, py, rc, 0, 7); ctx.clip(); ctx.transform(kA, 0, 0, kA, px - ax * kA, py - ay * kA); drawA(ctx); ctx.restore();
}
// echo(ctx, t, t0, t1, line, sub, o): the SATZ-ECHO (left column x 110–760): a serif line (or [line1, line2]) rising at t0 with a gold caps
//   line under it, gone by t1. No glow (the warm glow of maskLine was clipped into a visible box): o.warm 0..1 colours the line gold
//   instead. o.x (110) · o.y baseline of the last serif line (470) · o.size (92) · o.capSize (26) · o.col caps colour · o.a
export function echo(ctx, t, t0, t1, line, sub, o = {}) {
  const u = span(t, t0 - .1, t0 + .5) * (1 - span(t, t1 - .45, t1 - .05)) * (o.a ?? 1); if (u <= 0) return 0;
  const x = o.x ?? 110, y = o.y ?? 470, size = o.size ?? 92, lines = line ? (Array.isArray(line) ? line : [line]) : [], col = mixHex(P.cream, GOLD.lit, clamp(o.warm ?? 0));
  lines.forEach((ln, i) => big(ctx, ln, x, y - (lines.length - 1 - i) * size * 1.02, size, span(u, i * .12, 1), { glow: false, col }));
  if (sub) caps(ctx, sub, x + 4, y + size * .7, span(u, .3, 1), { size: o.capSize ?? 26, col: o.col || GOLD.lit, spacing: .2 });
  return u;
}

// ---- the READING ROOM of chapter 3 (B2: c07, c09 3.33; free for the close S.22–S.26): one cell as a round reading room, the bound book
// of your DNA open on a lectern. ROOM3 = the cell + book of the big shot (design space) · OPEN3 = the leaves a skin cell keeps open
export const ROOM3 = { cx: 1230, cy: 560, r: 450, bx: 1230, by: 790, bs: 470 };
export const OPEN3 = [1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0];
// lectern(ctx, x, y, s, a): the stand under the book's spine (x, y = spine, s = book size)
export function lectern(ctx, x, y, s, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, 0, y, 0, y + s * .34, [[0, '#1d2768'], [1, '#0b1140']]);
  ctx.beginPath(); ctx.moveTo(x - s * .3, y + 10); ctx.lineTo(x + s * .3, y + 10); ctx.lineTo(x + s * .16, y + s * .06); ctx.lineTo(x + s * .05, y + s * .06); ctx.lineTo(x + s * .07, y + s * .3); ctx.lineTo(x - s * .07, y + s * .3); ctx.lineTo(x - s * .05, y + s * .06); ctx.lineTo(x - s * .16, y + s * .06); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .8); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = rgba(GOLD.lit, .35); ctx.fillRect(x - s * .28, y + 10, s * .56, 2);
  ctx.restore();
}
// roomCell(ctx, t, x, y, r, o): cell() + a faint ring of shelves round the inside of the membrane (o.kind, o.u, o.seed, o.glow, o.shelves)
export function roomCell(ctx, t, x, y, r, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return;
  cell(ctx, t, x, y, r, { kind: o.kind || 'skin', glow: o.glow ?? .8, seed: o.seed ?? 5, u });
  const sh = (o.shelves ?? 1) * clamp(u * 1.5 - .3); if (sh <= 0) return;
  ctx.save(); ctx.globalAlpha *= sh; const tint = o.kind === 'nerve' ? '#b9c6ff' : AMBER.lit, e = expoOut(u);
  ctx.strokeStyle = rgba(tint, .2); ctx.lineWidth = Math.max(1, r * .012); ctx.beginPath(); ctx.arc(x, y, r * .8 * e, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r * .7 * e, 0, 7); ctx.stroke();
  const n = 44; ctx.strokeStyle = rgba(tint, .16); for (let i = 0; i < n; i++) { const q = i / n * Math.PI * 2 + .03; ctx.beginPath(); ctx.moveTo(x + Math.cos(q) * r * .7 * e, y + Math.sin(q) * r * .7 * e); ctx.lineTo(x + Math.cos(q) * r * .8 * e, y + Math.sin(q) * r * .8 * e); ctx.stroke(); }
  ctx.restore();
}
// cellBook(ctx, t, x, y, s, o): the book open on its lectern, with boards (o as book())
export function cellBook(ctx, t, x, y, s, o = {}) { lectern(ctx, x, y, s, o.a ?? 1); return book(ctx, t, x, y, s, { boards: 1, n: 11, ...o }); }
// reachHand(ctx, x, y, s, ang, o): a flat amber hand + sleeve (the human hand that acts: turns a page, a switch, holds the tablet).
//   (x, y) = the fingertip (pose 'point') or the centre of the palm (pose 'open', palm up, seen from the side); ang = the direction the
//   arm points INTO the picture (0 = down, PI/2 = to the left, -PI/2 = to the right); s ≈ hand length. o.a · o.sleeve colour · o.pose 'point' | 'open'
export function reachHand(ctx, x, y, s, ang, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const skin = AMBER.shade, lit = mixHex(AMBER.shade, AMBER.lit, .45), sl = o.sleeve || '#27337e';
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.fillStyle = rgba('#02040f', .35); ctx.save(); ctx.translate(10, 14);
  const body = () => { ctx.beginPath(); ctx.roundRect(-s * .32, -s * 3.2, s * .62, s * 2.35, s * .16); };
  body(); ctx.fill(); ctx.restore();
  ctx.fillStyle = lin(ctx, -s * .3, 0, s * .3, 0, [[0, mixHex(sl, '#000', .3)], [.5, sl], [1, mixHex(sl, '#000', .25)]]); body(); ctx.fill();
  ctx.fillStyle = rgba(GOLD.lit, .5); ctx.fillRect(-s * .32, -s * .9, s * .62, s * .05);   // cuff
  if ((o.pose || 'point') === 'point') {
    ctx.fillStyle = lin(ctx, -s * .25, -s * .9, s * .25, 0, [[0, skin], [.6, lit], [1, skin]]);
    ctx.beginPath(); ctx.roundRect(-s * .27, -s * .88, s * .5, s * .5, s * .2); ctx.fill();                 // the back of the hand
    ctx.beginPath(); ctx.roundRect(-s * .07, -s * .52, s * .14, s * .52, s * .07); ctx.fill();               // the index finger to the tip
    for (const [fx, fl] of [[-.2, .26], [-.12, .3], [.09, .26]]) { ctx.beginPath(); ctx.roundRect(s * fx, -s * .5, s * .12, s * fl, s * .06); ctx.fill(); }   // curled fingers
    ctx.beginPath(); ctx.ellipse(s * .22, -s * .62, s * .07, s * .2, -.6, 0, 7); ctx.fill();                  // thumb
  } else {   // open palm, cupped, seen edge-on (the tablet lies on it)
    ctx.fillStyle = lin(ctx, 0, -s * .9, 0, s * .1, [[0, skin], [1, lit]]);
    ctx.beginPath(); ctx.moveTo(-s * .3, -s * .88); ctx.quadraticCurveTo(-s * .42, -s * .2, -s * .1, s * .05); ctx.quadraticCurveTo(s * .25, s * .12, s * .52, -s * .02); ctx.quadraticCurveTo(s * .62, -s * .1, s * .5, -s * .14);
    ctx.quadraticCurveTo(s * .2, -s * .1, s * .1, -s * .3); ctx.quadraticCurveTo(s * .3, -s * .7, s * .3, -s * .88); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

// ======================================================================= the STORYBOARD CARD (stubs only: builders replace it)
// card(ctx, t, s, o): what a not-yet-built shot shows, so the whole film always renders: the ground of the chapter, the row id, the
// German picture note from docs/shots.md (o.pic) and the sentence (o.text). Never in the final film (film.mjs prints how many stub shots are left; the render gate needs 0).
export function storyCard(ctx, t, o = {}) {
  night(ctx, t, { dawn: o.dawn ?? 0, glow: [960, 480, 900, .35], stars: 40 });
  caps(ctx, `STORYBOARD · ${o.id || ''} · ${o.chunk || ''}`, 120, 200, 1, { size: 20, col: GOLD.lit, spacing: .2 });
  const lines = B.wrap(o.text || '', 46, 1500); lines.slice(0, 3).forEach((ln, i) => T(ctx, ln, 120, 290 + i * 58, { size: 46, serif: true, col: P.cream }));
  const pl = B.wrap(o.pic || '', 24, 1600, false, 500); pl.slice(0, 9).forEach((ln, i) => T(ctx, ln, 120, 500 + i * 34, { size: 24, weight: 500, col: '#a9b2d8' }));
}
// stubShot(id, chunk, o): one storyboard shot for row id (the stubs of scenes/cNN.mjs return these until the builder replaces them).
//   o.dawn ground · o.pre / o.out passed through (mid-roll shots keep their hard cut even as stubs)
export function stubShot(id, chunk, o = {}) {
  return { id, stub: true, pre: o.pre, out: o.out || { k: 'cut' }, draw(ctx, t, s) { const r = s.row(id) || {}; storyCard(ctx, t, { id, chunk, text: r.text, pic: r.picture, dawn: o.dawn }); } };
}

// ======================================================================= B1 additions (builder B1, 23.12.): the MICRO world of the hook,
// the "?" → flask line morph (H.18 → 1.01) and the illustrative reading of one 60-year-old (c05, c06; reusable at 5.42 with own values)
// MICRO: the round microscope disc the bathroom mirror turns into at H.09 (screen centre + radius; the mirror oval sits almost on it)
export const MICRO = { x: 1170, y: 450, r: 390 };
// SKIN: a jittered hex tessellation of skin cells in local units (centre spacing 1; cell 0 in the middle, sorted outward). Shared vertices jitter
// identically, so neighbours meet without gaps. Each cell: c centre, v six vertices, d distance from 0, ph phase, nu nucleus offset.
export const SKIN = (() => {
  const out = [], N = 7, S3 = Math.sqrt(3), key = (x, y) => (Math.round(x * 1000) * 73856093) ^ (Math.round(y * 1000) * 19349663);
  const jit = (x, y) => { const r = prng((Math.abs(key(x, y)) % 2147483645) + 1); r(); return [x + (r() - .5) * .36, y + (r() - .5) * .36]; };
  for (let q = -N; q <= N; q++) for (let r = -N; r <= N; r++) {
    if (Math.abs(q + r) > N) continue; const cx = q + r / 2, cy = r * S3 / 2, vs = [];
    for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; vs.push(jit(cx + Math.cos(a) / S3, cy + Math.sin(a) / S3)); }
    const rr = prng(Math.abs(q * 131 + r * 17) + 999); out.push({ c: [cx, cy], v: vs, d: Math.hypot(cx, cy), ph: rr() * 6.28, nu: [(rr() - .5) * .16, (rr() - .5) * .12], tone: rr(), nr: .75 + rr() * .3 });
  }
  return out.sort((a, b) => a.d - b.d);
})();
// which leaves of a cell's 7-leaf book stay lit when the cell "stopped reading most of it" (2 of 7)
const KEEP = [0, 0, 1, 0, 0, 1, 0];
// skinField(ctx, t, o): skin cells under the microscope (flat amber plates, a dark nucleus, a tiny book of your DNA in each nucleus).
//   o.x, o.y screen point of the focus · o.fx, o.fy local focus point (default 0, 0) · o.s px per unit (cell spacing) · o.squash y scale (the
//   dish seen at an angle) · o.u 0..1 the cells grow from the centre out · o.read(i) → 0..1 (1 = every page open and lit; 0 = most shut, 2 of 7
//   still lit) · o.books 0..1 the books show · o.focus i the cell in focus, the others dim by o.dim (0..1) · o.glow 0..1 warm light from below ·
//   o.shape(i) → {sx, sy, a} extra per-cell deformation (H.16 the cell tries other shapes). Returns { at(i) → [x, y] } screen centre of cell i.
export function skinField(ctx, t, o = {}) {
  const s = o.s ?? 120, sq = o.squash ?? 1, fx = o.fx ?? 0, fy = o.fy ?? 0, X0 = o.x ?? MICRO.x, Y0 = o.y ?? MICRO.y, u = o.u ?? 1;
  const at = (i) => { const c = SKIN[i].c; return [X0 + (c[0] - fx) * s, Y0 + (c[1] - fy) * s * sq]; };
  const bg = o.bg || '#170f34';
  ctx.save(); ctx.fillStyle = rad(ctx, X0, Y0, Math.max(400, s * 6), [[0, mixHex(bg, AMBER.deep, .55)], [1, bg]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  const vis = []; const pad = s * 1.2;
  SKIN.forEach((c, i) => { const [x, y] = at(i); if (x < -pad || x > W + pad || y < -pad || y > H + pad) return; const g = clamp((u * 8.5 - c.d) / 1.2); if (g > 0) vis.push([i, x, y, g]); });
  for (const [i, x, y, g] of vis) {
    const c = SKIN[i], br = 1 + .012 * Math.sin(t * .8 + c.ph), sh = o.shape ? o.shape(i) : null, foc = o.focus == null || o.focus === i ? 1 : 1 - (o.dim ?? 0) * .7;
    const sc = expoOut(g) * br;
    ctx.save(); ctx.translate(x, y); if (sh) { ctx.rotate(sh.a || 0); ctx.scale(sh.sx ?? 1, sh.sy ?? 1); } ctx.scale(sc, sc * sq); ctx.globalAlpha *= clamp(g * 2) * foc;
    const p = new Path2D(); c.v.forEach(([vx, vy], k) => { const px = (vx - c.c[0]) * s, py = (vy - c.c[1]) * s; if (k) p.lineTo(px, py); else p.moveTo(px, py); }); p.closePath();
    const tl = mixHex(AMBER.base, AMBER.lit, .15 + .35 * c.tone), ts = mixHex(AMBER.shade, AMBER.deep, .55 - .35 * c.tone);
    ctx.fillStyle = lin(ctx, -s * .55, -s * .6, s * .45, s * .55, [[0, tl], [.6, mixHex(tl, ts, .6)], [1, ts]]); ctx.globalAlpha *= .92; ctx.fill(p); ctx.globalAlpha /= .92;
    ctx.strokeStyle = bg; ctx.lineWidth = s * .07; ctx.lineJoin = 'round'; ctx.stroke(p);
    ctx.strokeStyle = rgba(AMBER.lit, .35); ctx.lineWidth = Math.max(1, s * .012); ctx.stroke(p);
    const [nx, ny] = [c.nu[0] * s, c.nu[1] * s];
    const nr = c.nr; ctx.fillStyle = rad(ctx, nx - s * .04, ny - s * .05, s * .22 * nr, [[0, mixHex(AMBER.shade, '#3a1d2a', .35)], [.8, mixHex(AMBER.deep, '#2a1530', .3)], [1, mixHex(AMBER.shade, AMBER.lit, .2)]]); ctx.beginPath(); ctx.ellipse(nx, ny, s * .2 * nr, s * .16 * nr, c.ph, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(AMBER.lit, .55); ctx.lineWidth = Math.max(1, s * .012); ctx.stroke();
    ctx.restore();
  }
  // the books (upright, not squashed): drawn after all plates
  const bk = o.books ?? 1;
  if (bk > 0 && s > 60) for (const [i, x, y, g] of vis) {
    const c = SKIN[i], rd = clamp(o.read ? o.read(i) : 1), foc = o.focus == null || o.focus === i ? 1 : 1 - (o.dim ?? 0) * .8;
    const bx = x + c.nu[0] * s, by = y + c.nu[1] * s * sq, bw = s * .3 * (o.bookScale ?? 1);
    ctx.save(); ctx.globalAlpha *= bk * clamp(g * 2 - 1) * foc;
    nucleusBook(ctx, t, bx, by, bw, { read: rd, ...(o.bookOpt ? o.bookOpt(i) : {}) });
    ctx.restore();
  }
  if ((o.glow ?? 0) > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, X0, Y0, s * 4, [[0, rgba(GOLD.lit, .35 * o.glow)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore(); }
  ctx.restore();
  return { at };
}
// nucleusBook(ctx, t, x, y, w, o): the book of your DNA as it lies open in a nucleus, seen from above: two pages, five lines of writing each.
//   A line that is READ glows gold; an unread line is dark ink. o.read 0..1 (1 = all lines lit; 0 = only 2 of 10 still lit) · o.line(j) → 0..1
//   overrides line j (0..9, left page first) · o.slip 0..1 the amber ribbon slides off its place (0 = in the gutter) · o.ribbon false
export function nucleusBook(ctx, t, x, y, w, o = {}) {
  const h = w * .62, rd = clamp(o.read ?? 1), KEEP10 = [0, 0, 1, 0, 0, 0, 0, 1, 0, 0];
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = rgba('#05030f', .45); ctx.beginPath(); ctx.ellipse(w * .04, h * .62, w * .55, h * .16, 0, 0, 7); ctx.fill();
  for (const sd of [-1, 1]) {
    const p = new Path2D(); p.moveTo(0, -h * .42); p.quadraticCurveTo(sd * w * .25, -h * .52, sd * w * .5, -h * .44); p.lineTo(sd * w * .5, h * .46); p.quadraticCurveTo(sd * w * .25, h * .38, 0, h * .5); p.closePath();
    ctx.fillStyle = lin(ctx, 0, 0, sd * w * .5, 0, [[0, mixHex(B.PAPER.edge, '#6a5a6a', .25)], [.25, B.PAPER.body], [1, B.PAPER.lit]]); ctx.fill(p);
    ctx.strokeStyle = rgba(GOLD.shade, .6); ctx.lineWidth = Math.max(.8, w * .012); ctx.stroke(p);
  }
  for (let j = 0; j < 10; j++) {
    const sd = j < 5 ? -1 : 1, r = j % 5, k = clamp(o.line ? o.line(j) : (KEEP10[j] ? 1 : rd)), yy = -h * .26 + r * h * .15, x0 = sd * w * .08, x1 = sd * w * (r === 4 ? .3 : .43);
    ctx.strokeStyle = mixHex('#4a4060', GOLD.base, k); ctx.lineWidth = Math.max(1, h * .055); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke();
    if (k > .05) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .45 * k); ctx.lineWidth = Math.max(2, h * .12); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke(); ctx.restore(); }
  }
  if (o.ribbon !== false) { const sl = clamp(o.slip ?? 0), rx = lerp(0, w * .3, sl); ctx.fillStyle = AMBER.base; ctx.beginPath(); ctx.moveTo(-w * .025, -h * .46); ctx.lineTo(w * .025, -h * .46); ctx.quadraticCurveTo(rx * .6 + w * .03, h * .1, rx + w * .025, h * .62); ctx.lineTo(rx, h * .56); ctx.lineTo(rx - w * .025, h * .62); ctx.quadraticCurveTo(rx * .6 - w * .03, h * .1, -w * .025, -h * .46); ctx.fill(); }
  const lit = (o.line ? [...Array(10).keys()].reduce((q, j) => q + clamp(o.line(j)), 0) / 10 : .2 + .8 * rd);
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 0, 0, w * .9, [[0, rgba(GOLD.lit, .22 * lit)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(-w, -w, w * 2, w * 2); ctx.restore(); }
  ctx.restore();
}
// microRim(ctx, x, y, rx, ry, o): the dark microscope body round a lens (an ellipse hole); o.a darkness · o.rim 0..1 the cool metal ring
export function microRim(ctx, x, y, rx, ry, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; const hole = new Path2D(); hole.rect(-W, -H, W * 3, H * 3); hole.ellipse(x, y, rx, ry, 0, 0, 7);
  ctx.fillStyle = rad(ctx, x, y, Math.max(rx, ry) * 2.4, [[0, '#0c1236'], [.5, '#070b26'], [1, '#04061a']]); ctx.fill(hole, 'evenodd');
  const rim = o.rim ?? 1; if (rim > 0) { ctx.strokeStyle = rgba('#8fa3e0', .45 * rim); ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(x, y, rx + 6, ry + 6, 0, 0, 7); ctx.stroke(); ctx.strokeStyle = rgba(GOLD.lit, .55 * rim); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(x, y, rx + 13, ry + 13, 0, Math.PI * 1.05, Math.PI * 1.75); ctx.stroke(); }
  ctx.restore();
}
// "?" → flask (H.18 → 1.01): two open polylines resampled to the same count, so one can morph into the other (morphLine).
export function qmarkPts(x, y, s) {   // a question mark, one stroke: from the left end of the hook round over the top and down the stem (dot apart)
  const pts = []; for (let i = 0; i <= 30; i++) { const a = lerp(Math.PI * 1.08, Math.PI * 2.42, i / 30); pts.push([x + Math.cos(a) * s * .32, y - s * .62 + Math.sin(a) * s * .3]); }
  const e = pts[pts.length - 1]; for (let i = 1; i <= 10; i++) { const k = i / 10; pts.push([lerp(e[0], x, k), lerp(e[1], y - s * .12, k)]); }
  pts.push([x, y + s * .06]); return pts;
}
export function flaskPts(x, y, s) {   // a lab flask, one stroke: top of the neck left → down → round the bulb → up the right side (neck at the "?" stem)
  const pts = [[x - s * .09, y - s * .95], [x - s * .09, y - s * .45]];
  for (let i = 0; i <= 34; i++) { const a = lerp(Math.PI * .58, Math.PI * 2.42, i / 34); pts.push([x + Math.cos(a) * s * .36, y - s * .06 - Math.sin(a) * s * .36]); }
  pts.push([x + s * .09, y - s * .45], [x + s * .09, y - s * .95]); return pts;
}
export function resample(pts, n = 90) { const out = []; for (let i = 0; i < n; i++) out.push(polyAt(pts, i / (n - 1))); return out; }
export function morphLine(ctx, A, B, k, o = {}) {
  const a = resample(A, 90), b = resample(B, 90), e = quartIO(clamp(k)); const pts = a.map((p, i) => [lerp(p[0], b[i][0], e), lerp(p[1], b[i][1], e)]);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(o.col || GOLD.lit, .22); ctx.lineWidth = (o.w ?? 10) * 3.2; polyPath(ctx, pts, o.u ?? 1); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = o.col || GOLD.lit; ctx.lineWidth = o.w ?? 10; polyPath(ctx, pts, o.u ?? 1); ctx.stroke(); ctx.restore();
  return pts;
}
// READING60: an ILLUSTRATIVE blood reading of one 60-year-old (not data): most organs near 60, the kidneys well ahead (2.19), the brain and the
// immune system young (2.22–2.23)
export const READING60 = [['heart', 57], ['liver', 63], ['brain', 52], ['lung', 61], ['kidney', 71], ['intestine', 59], ['pancreas', 60], ['artery', 64], ['immune', 50], ['muscle', 62], ['fat', 58]];
// GOLDT: the gold for big serif words (GOLD.lit reads as cream at 90+ px). say(ctx, t, o): B1's variant of the SATZ-ECHO (object form) of a row, left column (x 110–760):
//   a serif line (o.big: string, or [[text, col|null], …] for coloured words; o.big2 a second line) rising on o.a, the caps line under it
//   (o.caps, gold) 0.2 s later, both sinking away before o.b. o.x 110 · o.y baseline (560) · o.size 92 · o.lh line height · o.capsCol · o.ca
//   time of the caps line (default o.a + .2) · o.out false keeps it standing
export const GOLDT = '#f2c56b';
export function say(ctx, t, o) {
  const a = o.a, b = o.b ?? 1e9, x = o.x ?? 110, y = o.y ?? 560, size = o.size ?? 92, lh = o.lh ?? size * 1.02, outU = o.out === false ? 1 : 1 - span(t, b - .45, b - .05);
  const u = span(t, a - .12, a + .45) * outU; if (u <= 0) return;
  const line = (segs, yy, uu) => { if (uu <= 0 || !segs) return; let xx = x; const arr = typeof segs === 'string' ? [[segs, null]] : segs; for (const [txt, col] of arr) { big(ctx, txt, xx, yy, size, uu, { glow: false, col: col || P.cream }); xx += measure(txt, size, true); } };
  line(o.big, y, u); if (o.big2) line(o.big2, y + lh, span(t, (o.a2 ?? a + .15) - .12, (o.a2 ?? a + .15) + .45) * outU);
  if (o.caps) { const ca = o.ca ?? a + .22, yc = y + (o.big2 ? lh : 0) + Math.round(size * .66); caps(ctx, o.caps, x + 4, yc, span(t, ca - .1, ca + .45) * outU, { size: o.capsSize ?? 26, col: o.capsCol || GOLD.lit, spacing: .2 }); }
}
// sayAll(ctx, t, list): several say() echoes of one shot in order (critic c12–c16, 24.12.; additive). Each echo's end b is clamped so it has
//   faded out (b − .05) before the next one starts to rise (a − .12): two echo lines never stand on top of each other.
export function sayAll(ctx, t, list, gap = .08) {
  const L = list.filter(Boolean).slice().sort((p, q) => p.a - q.a);
  L.forEach((o, i) => { const n = L[i + 1]; say(ctx, t, n ? { ...o, b: Math.min(o.b ?? 1e9, n.a - gap) } : o); });
}
// QFLASK: where the "?" over you stands at the end of the hook (H.18, wide bathroom) = where the lab flask of 1.01 stands (x, y foot, size)
export const QFLASK = [960, 520, 150];
// camKeys(KEYS): a keyed 2.5D camera. KEYS = [[t, z, cx, cy, sx, sy], …]: at time t the world point (cx, cy) sits on the screen point (sx, sy)
//   at zoom z; between keys quart in-out, the zoom interpolated in log space (big push-ins keep an even pace). withCam(ctx, c, fn) applies it;
//   camPt(c, x, y) maps a world point to the screen.
export function camKeys(KEYS) {
  return (t) => { let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++; const A = KEYS[i], Bk = KEYS[i + 1], e = (A[6] || quartIO)(span(t, A[0], Bk[0]));
    return { z: Math.exp(lerp(Math.log(A[1]), Math.log(Bk[1]), e)), cx: lerp(A[2], Bk[2], e), cy: lerp(A[3], Bk[3], e), sx: lerp(A[4], Bk[4], e), sy: lerp(A[5], Bk[5], e) }; };
}
export function withCam(ctx, c, fn) { ctx.save(); ctx.translate(c.sx, c.sy); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy); fn(ctx); ctx.restore(); }
export const camPt = (c, x, y) => [c.sx + (x - c.cx) * c.z, c.sy + (y - c.cy) * c.z];
// lineGlint(ctx, t, a): the reading pulse that runs down the vertical cyan line at x 960 (y 300–840) across the MR1 cut (c04 T3 → c05 P1),
//   a pure function of t, so both sides of the cut show the same glints (nothing stands still at the seam)
export function lineGlint(ctx, t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 3; k++) { const y = 300 + ((t * 240 + k * 180) % 540); const g = ctx.createRadialGradient(960, y, 0, 960, y, 26); g.addColorStop(0, rgba(CY.core, .9 * a)); g.addColorStop(1, rgba(CY.base, 0)); ctx.fillStyle = g; ctx.fillRect(930, y - 26, 60, 52); }
  ctx.restore();
}

// ======================================================================= B3 additions (builder B3, 24.12.; additive, nothing above changed)
// strike(ctx, x, y, w, u, o): a hand-drawn strike line through a word (left → right with u). o.col (cream) · o.lw (5) · o.tilt (-.04)
export function strike(ctx, x, y, w, u, o = {}) {
  const k = sineIO(clamp(u)); if (k <= 0) return; ctx.save(); ctx.strokeStyle = o.col || P.cream; ctx.lineWidth = o.lw ?? 5; ctx.lineCap = 'round';
  const tl = o.tilt ?? -.04; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x - 6 + (w + 12) * k, y + (w + 12) * k * tl); ctx.stroke(); ctx.restore();
}
// tick / cross: a check mark (gold) or a cross (ash, never red), drawn with u. (x, y) centre, s size
export function tick(ctx, x, y, s, u, col = GOLD.lit) {
  const k = clamp(u); if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * .16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const pts = [[x - s * .42, y + s * .02], [x - s * .12, y + s * .32], [x + s * .45, y - s * .36]]; polyPath(ctx, pts, expoOut(k)); ctx.stroke(); ctx.restore();
}
export function cross(ctx, x, y, s, u, col = ASH.lit) {
  const k = clamp(u); if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * .15; ctx.lineCap = 'round';
  const a = expoOut(span(k, 0, .55)), b = expoOut(span(k, .45, 1)), r = s * .38;
  ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } ctx.stroke(); ctx.restore();
}
// mailKit(ctx, x, y, s, o): the mail-in age test (6.09, 6.17, S.12): a small flat box with a tube window and a printed "AGE ?" label,
//   (x, y) bottom centre, s width. o.u 0..1 drops in · o.rot · o.label ('BIO AGE TEST') · o.num a number printed on its slip (6.17: the rumor) · o.dim
export function mailKit(ctx, x, y, s, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const w = s, h = s * .62, e = back(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (1 - (o.dim ?? 0) * .6); ctx.translate(x, y - (1 - expoOut(u)) * 60); ctx.rotate(o.rot ?? 0); ctx.scale(e, e);
  ctx.fillStyle = rgba('#03061a', .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h + 10, w, h, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, -h, w / 2, 0, [[0, '#e9e1cc'], [1, '#bfb394']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h, w, h, 6); ctx.fill();
  ctx.fillStyle = rgba('#8a7f66', .5); ctx.fillRect(-w / 2, -h * .72, w, 2);   // the lid line
  ctx.fillStyle = rgba(CY.base, .55); ctx.beginPath(); ctx.roundRect(w * .16, -h * .6, w * .22, h * .46, 4); ctx.fill();   // the window with the swab tube
  ctx.fillStyle = rgba('#ffffff', .6); ctx.fillRect(w * .25, -h * .56, w * .04, h * .36);
  T(ctx, o.label ?? 'BIO AGE TEST', -w * .4, -h * .42, { size: Math.round(w * .085), weight: 700, col: '#3a3550', spacing: .1 });
  T(ctx, 'MAIL-IN KIT', -w * .4, -h * .25, { size: Math.round(w * .06), weight: 600, col: '#6a6080', spacing: .14 });
  if (o.num != null) T(ctx, String(o.num), -w * .4, -h * .04, { size: Math.round(w * .14), serif: true, col: '#3a3550' });
  ctx.restore();
}
// calSheet(ctx, x, y, s, o): a tear-off calendar sheet (5.30 TODAY, 6.15 ONE DAY): header band + big word, (x, y) centre, s width.
//   o.u drops in · o.word ('TODAY') · o.head ('DAY') · o.rot
export function calSheet(ctx, x, y, s, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const w = s, h = s * 1.08, e = back(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x, y + (1 - expoOut(u)) * 40); ctx.rotate(o.rot ?? 0); ctx.scale(e, e);
  ctx.fillStyle = rgba('#03061a', .5); ctx.fillRect(-w / 2 + 12, -h / 2 + 16, w, h);
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, B.PAPER.lit], [1, B.PAPER.body]]); ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = GOLD.shade; ctx.fillRect(-w / 2, -h / 2, w, h * .24);
  ctx.fillStyle = '#05081e'; for (const dx of [-.28, .28]) { ctx.beginPath(); ctx.arc(dx * w, -h / 2 + 6, w * .035, 0, 7); ctx.fill(); }
  T(ctx, o.head ?? 'CALENDAR', 0, -h / 2 + h * .16, { size: Math.round(w * .085), weight: 700, col: B.PAPER.lit, align: 'center', spacing: .2 });
  const word = o.word ?? 'TODAY', sz = Math.min(w * .3, w * .8 / Math.max(1, measure(word, 100, true)) * 100);
  T(ctx, word, 0, h * .18, { size: sz, serif: true, col: B.PAPER.ink, align: 'center' });
  ctx.restore();
}
// camPath(KEYS): a keyed camera like camKeys, but each segment eases sineIO and may DIP (zooms out in the middle of a truck, an arc in
//   depth, so a long truck along one world never reads as a flat slide). KEYS = [[t, z, cx, cy, sx, sy, dip], …]; dip (0..1) belongs to the
//   segment that STARTS at this key (sin² profile: no kink at the keys). Use with withCam / camPt.
export function camPath(KEYS) {
  return (t) => { let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++; const A = KEYS[i], Bk = KEYS[i + 1], u = span(t, A[0], Bk[0]), e = sineIO(u), d = (A[6] || 0) * Math.sin(Math.PI * u) ** 2;
    return { z: Math.exp(lerp(Math.log(A[1]), Math.log(Bk[1]), e)) * (1 - d), cx: lerp(A[2], Bk[2], e), cy: lerp(A[3], Bk[3], e), sx: lerp(A[4], Bk[4], e), sy: lerp(A[5], Bk[5], e) }; };
}
// snow(ctx, t, box, n, o): falling snow in a box [x, y, w, h] (seeded, a pure function of t). o.a · o.wind px/s · o.seed · o.size
export function snow(ctx, t, [x, y, w, h], n = 120, o = {}) {
  const r = prng(o.seed || 77), a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) { const x0 = r() * w, v = 30 + r() * 50, s = (o.size ?? 2.2) * (.6 + r() * .9), ph = r() * 7, yy = ((r() * h + t * v) % h), xx = ((x0 + (o.wind ?? 12) * t + 14 * Math.sin(t * .7 + ph)) % w + w) % w;
    ctx.fillStyle = rgba('#eef2ff', .35 + .4 * r()); ctx.beginPath(); ctx.arc(x + xx, y + yy, s, 0, 7); ctx.fill(); }
  ctx.restore();
}
