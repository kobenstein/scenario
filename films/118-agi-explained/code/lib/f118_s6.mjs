// Film 118 · station 6 · what the finale draws. Everything is a pure function of time.
// ---------------------------------------------------------------------------------------------------------------------
// END SCREEN, 1002.84 to 1017.84 s: these three areas are quiet, nothing that matters lies behind them (x, y, width, height in px of 1920 × 1080)
//   left   { x: 56,   y: 664, w: 640, h: 360 }   floor boards in the morning light
//   right  { x: 1224, y: 664, w: 640, h: 360 }   floor boards
//   round  { x: 960,  y: 868, r: 110 }           floor boards between the two (sign for subscribing)
export const ENDSCREEN = { left: { x: 56, y: 664, w: 640, h: 360 }, right: { x: 1224, y: 664, w: 640, h: 360 }, round: { x: 960, y: 868, r: 110 } };
// ---------------------------------------------------------------------------------------------------------------------
import { canvas } from '../../../../bausatz/base.mjs';
import * as K from './f118_kit.mjs';
import * as S2 from './f118_s2.mjs';
import * as S3 from './f118_s3.mjs';
import * as S4 from './f118_s4.mjs';
import * as S5 from './f118_s5.mjs';

const { E, seg, lerp, clamp, sway, breath, fill, clipTo, line, wire, poly, blob, circ, ell, rrect, join, solid, curveOpen, limb, speckR, glow, grad, gradR, rgba, mixc, type, textW, xf } = K;
const { face, speck, settle, plate, ease, rn, wash, haze, dust, tone, step, stillHand, TAU } = S4;
/** solid with its light given apart: light = where it comes from, w = how far it reaches into the form */
const solid4 = (ctx, shape, m, { light, w }) => solid(ctx, shape, { ...m, light, litW: w, shadeW: 1.5 * w });

// =====================================================================================================================
// THREE PLACES THAT STAY THE SAME from 6.45 to the end: where she stands, where you stand, where the sun is
// =====================================================================================================================
export const HER = { x: 800, y: 858, h: 457 }, YOU = { x: 1130, y: 905, h: 646 }, SUN = [480, 345], HORIZON = 383;
/** The hallway seen from this place (world of S3.cam) */
export const HALLCAM = [745, 665.3, 0.95];

/** Your daughter in the warmest morning of the film: the same jacket and trousers as in station 3, in full light */
Object.assign(K.WEAR, { e6kid: { m: { fill: '#e2705f', lit: '#ffc39c', shade: '#a2465c', dark: '#6f2f4a', seam: '#95405a' }, hem: 40, leg: { ...K.WEAR.d3kid.leg } } });

// ---------- sheets of our own, emptied with reset() ----------
const FULL = [-60, -60, 2040, 1200];
const OWN = [];
const RINGS = new Map(); let turnOf = 0;
/** A pair of sheets; they go round, so that no picture of this frame is still waiting to be read when it is painted over */
const pair = (w, h) => { const key = `${w} ${h}`; if (!RINGS.has(key)) RINGS.set(key, Array.from({ length: 4 }, () => [canvas(w, h), canvas(w, h)])); return RINGS.get(key)[turnOf++ % 4]; };
/** A box [x0, y0, x1, y1] of the drawing as whole pixels of the picture, and the size of a sheet that holds it (few sizes, so that few sheets are kept) */
const boxOf = (ctx, [x0, y0, x1, y1], more = 0) => { const m = ctx.getTransform(), w = ctx.canvas.width, h = ctx.canvas.height, bx = Math.max(0, Math.floor(m.a * x0 + m.e) - more), by = Math.max(0, Math.floor(m.d * y0 + m.f) - more), bw = Math.min(w, Math.ceil(m.a * x1 + m.e) + more) - bx, bh = Math.min(h, Math.ceil(m.d * y1 + m.f) + more) - by; return { m, bx, by, bw, bh, W: Math.ceil(bw / 240) * 240, H: Math.ceil(bh / 270) * 270 }; };
/** draw(ctx) on a sheet of its own, then cut(ctx) may take something away from it, then it is laid over the picture. box = [x0, y0, x1, y1]: nothing is painted outside of it, a small sheet is enough */
export function onSheet(ctx, draw, cut, n = 0, box = null) {
  if (box) {
    const { m, bx, by, bw, bh, W, H } = boxOf(ctx, box, 2); if (bw < 2 || bh < 2) return; const [[im, x]] = pair(W, H); m.e -= bx; m.f -= by;
    x.reset(); x.setTransform(m); x.save(); draw(x); x.restore(); if (cut) { x.save(); x.setTransform(m); cut(x); x.restore(); }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(im, 0, 0, bw, bh, bx, by, bw, bh); ctx.restore(); return;
  }
  const m = ctx.getTransform(), w = ctx.canvas.width, h = ctx.canvas.height;
  if (!OWN[n] || OWN[n][0].width !== w || OWN[n][0].height !== h) OWN[n] = canvas(w, h);
  const [im, x] = OWN[n];
  x.reset(); x.setTransform(m); x.save(); draw(x); x.restore();
  if (cut) { x.save(); x.setTransform(m); cut(x); x.restore(); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(im, 0, 0); ctx.restore();
}

/** The own sheet n as an image: what onSheet has painted there last */
export const ownSheet = (n) => OWN[n][0];
const SPARE = new Map();
/** The picture im averaged along a straight way of (dx, dy) px: every round lays it over itself, half as far on as the round before, so there are no steps and no tones get lost. at = where the way begins, round = a wall that closes: what leaves on one side comes in on the other. What comes back is good until the next call. (Only read the two sheets here, never settle() them: a sheet that takes back a picture of itself stays empty after it) */
export function streak(im, dx, dy, { at: [ax, ay] = [0, 0], round = false } = {}) {
  const w = im.width, h = im.height, key = `${w} ${h}`, N = Math.max(1, Math.ceil(Math.log2(Math.max(2, Math.hypot(dx, dy))))); if (!SPARE.has(key)) SPARE.set(key, [canvas(w, h), canvas(w, h)]); let from = im;
  for (let j = 1; j <= N; j++) {
    const [to, x] = SPARE.get(key)[j % 2], ox = j < 2 ? ax : 0, oy = j < 2 ? ay : 0; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h); x.globalCompositeOperation = 'lighter'; x.globalAlpha = 0.5;
    for (const [a, b] of [[ox, oy], [ox + Math.round(dx / 2 ** j), oy + Math.round(dy / 2 ** j)]]) { x.drawImage(from, a, b); if (round && a) x.drawImage(from, a > 0 ? a - w : a + w, b); }
    x.getImageData(0, 0, 1, 1); from = to;
  }
  return from;
}
/** A whole sheet, smeared along (dx, dy) px of the picture and laid over it, moved by (x, y) */
export function smeared(ctx, im, x, y, dx, dy) { const out = streak(im, dx, dy); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(out, x, y); ctx.restore(); }
/**
 * Somebody in the light of ONE source, whatever the drawing itself does: draw(ctx) goes on a sheet, shade = [x0, y0, x1, y1, colour, amount] lays the side away from the light in shadow,
 * rim = [dx, dy, colour, amount] leaves a line of light on the edge that looks to the source (dx, dy = its width in px, away from the light). box = [x0, y0, x1, y1] where it happens
 */
export function inLight(ctx, draw, { shade = null, tint = null, rim = null, box = FULL, a = 1 } = {}) {
  if (a <= 0.004) return;
  const { m, bx, by, bw, bh, W, H } = boxOf(ctx, box), q = m.a, [x0, y0, x1, y1] = box; if (bw < 2 || bh < 2) return; m.e -= bx; m.f -= by;
  const [[A, ax], [B, rx]] = pair(W, H);
  ax.reset(); ax.setTransform(m); ax.save(); draw(ax); ax.restore();
  if (rim) { rx.reset(); const ox = -Math.sign(rim[0]) * 1.1 * q, oy = -Math.sign(rim[1]) * 0.7 * q; rx.drawImage(A, 0, 0, bw, bh, ox, oy, bw, bh); rx.globalCompositeOperation = 'destination-out'; rx.drawImage(A, 0, 0, bw, bh, rim[0] * q, rim[1] * q, bw, bh); rx.globalCompositeOperation = 'source-in'; rx.fillStyle = rgba(rim[2], rim[3] ?? 1); rx.fillRect(0, 0, bw, bh); }
  ax.save(); ax.setTransform(m); ax.globalCompositeOperation = 'source-atop';
  if (tint) { ax.fillStyle = rgba(tint[0], tint[1]); ax.fillRect(x0, y0, x1 - x0, y1 - y0); }
  if (shade) for (const sh of Array.isArray(shade[0]) ? shade : [shade]) { ax.fillStyle = grad(ax, sh[0], sh[1], sh[2], sh[3], [0, rgba(sh[4], 0)], [1, rgba(sh[4], sh[5])]); ax.fillRect(x0, y0, x1 - x0, y1 - y0); }
  ax.restore();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha *= a; ctx.drawImage(A, 0, 0, bw, bh, bx, by, bw, bh); if (rim) ctx.drawImage(B, 0, 0, bw, bh, bx, by, bw, bh); ctx.restore();
}
/** Points of two outlines mixed */
export const mixPts = (A, B, u) => A.map((p, i) => [lerp(p[0], B[i][0], u), lerp(p[1], B[i][1], u), ...(p[2] ? [p[2]] : [])]);
const HEADBACK = [[-7.6, -96], [-4.4, -100.2], [0.4, -101], [5.4, -99], [8, -94.6], [7.8, -89], [4.8, -84.6], [0, -83.2], [-3.4, -84], [-6, -86.4], [-7.8, -89.6], [-8.4, -92.6]];
const HEADTURN = [[-6.8, -96.6], [-4.2, -100], [0.2, -101], [5.2, -98.8], [7.4, -94.4], [6.8, -88.8], [4.2, -84.8], [1, -83.6], [-0.8, -85], [-1.6, -88], [-3.2, -90.6], [-5.4, -92.8]];
const FACE0 = [[-4, -96], [-6, -92.6], [-6.4, -90], [-6, -88], [-5, -85.4], [-1, -83.6], [2, -84.4], [2, -94]], FACE1 = [[-6.8, -96.4], [-8.2, -92.8], [-9.6, -90.2], [-8.3, -88.8], [-7.7, -85.6], [-3.6, -83.6], [0.6, -84.6], [0, -94]];
/** You from behind in your coat, light comes from the left; head 0…1 turns to the left until one sees the edge of your cheek. shadeA: how deep the side towards us lies in shadow */
/** Two legs seen from behind that take steps: the same shapes as the standing ones, m = how much they walk */
function steps(c, x, y, k, p, m, LG) {
  for (const s of [-1, 1]) {
    const u = (((p + (s > 0 ? 0.5 : 0)) % 1) + 1) % 1, sw = u > 0.55 ? Math.sin((Math.PI * (u - 0.55)) / 0.45) * m : 0, up = 8.5 * sw, hx = s * 6.6, fx = s * 8.1 - s * 0.9 * sw, M = (q) => q.map(([a, b, e]) => [x + a * k, y + (b - up) * k, ...(e ? [e] : [])]), so = { soft: 0.85, grain: 0.3 };
    solid(c, blob([[x + (hx - 4.9) * k, y - 30 * k, 1], [x + (hx + 4.9) * k, y - 30 * k, 1], ...M([[fx + 3.5, -3, 1], [fx - 3.5, -3, 1]])], 0.4), { fill: LG.fill, light: [-0.9, -0.2], lit: LG.lit, litW: 3.2 * k, litA: 0.45, shade: LG.shade, shadeW: 7 * k, ...so });
    solid(c, blob(M([[fx - 3.8, -4.2], [fx + 3.8, -4.2], [fx + (s > 0 ? 6.9 : 4.1), -1.8 + sw], [fx + (s > 0 ? 6.6 : 3.9), 2.2 * sw, 1], [fx - (s < 0 ? 6.6 : 3.9), 2.2 * sw, 1], [fx - (s < 0 ? 6.9 : 4.1), -1.8 + sw]]), 0.8), { fill: '#070a28', lit: '#22336f', litW: 1.4 * k, light: [0, -1], litA: 0.6, ...so });
    if (sw > 0.2) fill(c, blob(M([[fx - 3.4, -2.6 + sw], [fx + 3.4, -2.6 + sw], [fx + 4, 1.7 * sw], [fx - 4, 1.7 * sw]]), 0.9), rgba('#3c3f86', 0.8 * sw));
  }
}
/** You so close to the lens that you are out of focus: painted at half size */
const NEARYOU = [];
export function youNear(ctx, x, y, h, t, o) {
  const m = ctx.getTransform(), w = ctx.canvas.width >> 1, g = ctx.canvas.height >> 1; if (!NEARYOU[0] || NEARYOU[0].width !== w || NEARYOU[0].height !== g) [NEARYOU[0], NEARYOU[1]] = canvas(w, g);
  const [im, c] = NEARYOU; c.reset(); c.setTransform(m.a / 2, m.b / 2, m.c / 2, m.d / 2, m.e / 2, m.f / 2); youBack(c, x, y, h, t, o); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingQuality = 'medium'; ctx.drawImage(im, 0, 0, 2 * w, 2 * g); ctx.restore();
}
export function youBack(ctx, x, y, h, t, { head = 0, light = 1, wind = 0.35, look = 0, rim = '#fff0c0', rimW = 5, shadeA = 0.5, turn = 0, tilt = 0, a = 1, wear = 'coat', skin = K.SKIN.you, hairM = K.HAIRM, neck = 0, walk = null, tint = null, shadeC = '#7a3a62' } = {}) {
  const k = h / 100, gm = walk?.m ?? 0, gx = 1.3 * Math.sin(TAU * (walk?.p ?? 0)) * gm * k, gy = -1.1 * (Math.cos(2 * TAU * (walk?.p ?? 0)) + 1) * 0.5 * gm * k, up = -breath(t, 0) * 0.55, hx = -1.3 * head + turn * 1.2;
  const figure = (c) => {
    if (gm > 0) { steps(c, x, y, k, walk.p, gm, K.WEAR[wear].leg); c.save(); c.beginPath(); c.rect(x - 60 * k, y - 130 * k, 120 * k, 110.6 * k + gy); c.clip(); c.translate(gx, gy); }
    c.save(); if (light > 0) { c.translate(2 * x, 0); c.scale(-1, 1); } K.standBack(c, x, y, h, t, { wear, skin: skin.fill, light: light > 0 ? [1, -0.4] : [0.35, -0.9], turn: light > 0 ? -turn + 1.1 * head : turn, wind, look, rim: light > 0 ? null : undefined }); c.restore();
    if (gm > 0) c.restore();
    if (head <= 0.01) return;
    c.save(); c.translate(x + hx * 0.15 * k + gx, y + (up * 1.2 + look * 2.6) * k + gy); if (tilt) { c.translate(0, -83 * k); c.rotate(-tilt); c.translate(0, 83 * k); } const M = (p) => p.map(([u, v, w]) => [u * k, v * k, ...(w ? [w] : [])]), piv = (p) => p;
    if (neck) solid(c, blob(M([[-5.2, -87], [4.4, -87], [4.8, -76.4], [7.4, -72.6], [-7.6, -72.6], [-5.6, -76.6]]), 0.7), { fill: mixc(skin.fill, skin.shade, 0.35), light: [-1, -0.2], lit: skin.lit, litW: 3 * k, shade: skin.shade, shadeW: 6 * k });
    solid(c, blob(M(piv(mixPts(FACE0, FACE1, head))), 0.9), { fill: skin.fill, light: [-1, -0.3], lit: skin.lit, litW: 4 * k, shade: skin.shade, shadeW: 5 * k });
    solid(c, blob(M(mixPts(HEADBACK, HEADTURN, head)), 0.95), { fill: hairM.fill, light: [-1, -0.6], lit: hairM.lit, litW: 5 * k, litA: 0.7, shade: '#04061a', shadeW: 7 * k });
    if (head > 0.5) solid(c, blob(M([[-3.4, -91.2], [-1.6, -92], [-0.6, -90], [-1.4, -87.8], [-2.8, -87.4]]), 1), { fill: skin.fill, light: [-1, -0.5], lit: skin.lit, litW: 1.4 * k, shade: skin.shade, shadeW: 1.6 * k });
    c.restore();
  };
  if (light <= 0) { figure(ctx); return; }
  inLight(ctx, figure, { a, tint, box: [x - 32 * k, y - 104 * k, x + 32 * k, y + 3 * k], shade: [x - 10 * k, y - 60 * k, x + 24 * k, y - 40 * k, shadeC, shadeA * light], rim: [rimW, rimW * 0.25, rim, 0.95 * light] });
}

// =====================================================================================================================
// Q · THE MORNING BEHIND THE SHEET (6.47 to 6.49)
// =====================================================================================================================
/** The morning sky: the horizon is the lower edge of the plate, the sun stands 38 px above it. Two hours of it: early (the first light under the night) and day */
const SKYW = 2760, SKYH = 1240, SKYX = 540;
const SKIES = {
  early: { sky: [[0, '#ffe39a'], [0.045, '#ffc26a'], [0.11, '#f9925a'], [0.22, '#cf5f6c'], [0.38, '#7f4688'], [0.58, '#3c3482'], [0.8, '#1c2362'], [1, '#101848']], cloud: ['#8f4a84', '#3a2f78', '#ffb469', '#a4527c'], ridges: [['#b0567a', '#f0905e', '#ffc074'], ['#7d3f7c', '#c96668', '#ff9f62'], ['#4a2c70', '#8a4a78', '#e8805c']], grain: '#141a50', haze: '255,170,96' },
  day: { sky: [[0, '#fff3cf'], [0.05, '#ffe9ae'], [0.15, '#ffd684'], [0.29, '#ffbd70'], [0.47, '#ffa26e'], [0.66, '#fb8a78'], [0.85, '#e87d92'], [1, '#cc7fb0']], cloud: ['#ff9d7e', '#e47e96', '#fff0c8', '#ffb79a'], ridges: [['#fab98f', '#ffdca6', '#fff0c4'], ['#ee9f86', '#ffd09a', '#ffe4a8'], ['#dc8c86', '#fdbf90', '#ffd89a']], grain: '#f2708a', haze: '255,228,170' },
};
const skyPlate = (kind) => plate(`6.48 sky ${kind}`, SKYW, SKYH, (x, w, h) => {
  const S = SKIES[kind], sx = SUN[0] + SKYX, sy = h - (HORIZON - SUN[1]);
  x.fillStyle = gradR(x, sx, sy, 1950, ...S.sky); x.fillRect(0, 0, w, h);
  speckR(x, sx, sy, 620, 1800, S.grain, kind === 'day' ? 0.24 : 0.36, { soft: 0.35, grain: 0.6 });
  // long thin clouds, lit from below
  for (let i = 0; i < 17; i++) {
    const cy = h - 74 - 640 * (i / 17) ** 1.2 - 26 * rn(i * 3), cx = 100 + 2560 * rn(i * 7 + 2), L = 260 + 620 * rn(i * 5 + 1), H = 8 + 13 * rn(i * 11) + i * 0.7, d = Math.hypot(cx - sx, cy - sy) / 1500;
    const top = [], bot = []; for (let j = 0; j <= 14; j++) { const u = j / 14, X = cx + (u - 0.5) * L, e = Math.sin(Math.PI * u) ** 0.8; top.push([X, cy - H * e * (0.7 + 0.5 * rn(i * 31 + j))]); bot.push([X, cy + H * 0.34 * e]); }
    const sh = blob([...top, ...bot.reverse()], 0.9); x.save(); x.globalAlpha *= 0.42 + 0.3 * rn(i); fill(x, sh, grad(x, 0, cy - H, 0, cy + H * 0.4, mixc(S.cloud[0], S.cloud[1], clamp(d * 1.2)), mixc(S.cloud[2], S.cloud[3], clamp(d)))); x.restore();
  }
  // the hills of the hallway window, three ridges in the haze
  const ridge = (y0, amp, f, ph, [c0, c1, lit]) => { const p = []; for (let i = 0; i <= 160; i++) { const X = (i / 160) * w; p.push([X, h - y0 - amp * (0.5 + 0.5 * Math.sin(X * f + ph)) - amp * 0.35 * Math.sin(X * f * 2.7 + ph * 2)]); } const sh = poly([...p, [w, h + 4], [0, h + 4]]); fill(x, sh, grad(x, 0, h - y0 - amp, 0, h, c0, c1)); clipTo(x, sh, () => speckR(x, sx, h - y0, 0, 620, lit, 0.75, { soft: 0.7, grain: 0.5 })); };
  ridge(20, 58, 0.0061, 1.2, S.ridges[0]); ridge(8, 40, 0.0083, 4.1, S.ridges[1]); ridge(0, 22, 0.0127, 2.2, S.ridges[2]);
  x.fillStyle = grad(x, 0, h - 90, 0, h, `rgba(${S.haze},0)`, `rgba(${S.haze},.92)`); x.fillRect(0, h - 90, w, 90);
});
/** The ground from the horizon down to our feet: mist, then warm earth, the light of the sun runs over it towards us */
const GRH = 780, GROUNDS = { early: [[0, '#ffb26a'], [0.03, '#f0875c'], [0.12, '#a8506e'], [0.3, '#5a3676'], [0.6, '#2b2460'], [1, '#141643']], day: [[0, '#ffe5aa'], [0.1, '#ffd699'], [0.3, '#fbb886'], [0.52, '#e59580'], [0.76, '#b3728c'], [1, '#6e4884']] };
const groundPlate = (kind) => plate(`6.48 ground ${kind}`, SKYW, GRH, (x, w, h) => {
  const day = kind === 'day', sx = SUN[0] + SKYX; x.fillStyle = grad(x, 0, 0, 0, h, ...GROUNDS[kind]); x.fillRect(0, 0, w, h);
  // the path of the sun
  for (const [k, a, c] of [[0.62, 0.3, '#ffdf9c'], [0.36, 0.4, '#ffe9b4'], [0.17, 0.46, '#fff3cc']]) { x.save(); x.globalAlpha *= day ? a : a * 0.5; fill(x, poly([[sx - 40, 0], [sx + 40, 0], [sx + h * 1.15 * k + 560, h], [sx - h * 0.7 * k - 40 + 180, h]]), grad(x, 0, 0, 0, h, c, [0.75, rgba(c, 0.35)], rgba(c, 0))); x.restore(); }
  // furrows and grass run from the sun to us
  const r = K.prng(648); for (let i = 0; i < 620; i++) { const u = r() ** 0.62, y = 18 + u * (h - 18), a = (r() - 0.5) * 3.4, X = sx + (y + 20) * a * 1.5, len = 6 + 60 * u * r(), q = r(), b = r(); if (X < -40 || X > w + 40) continue; line(x, [[X, y], [X + len * a * 0.55, y + len * 0.36]], q < 0.5 ? '#7a4a80' : '#ffe1a4', 0.8 + 2.4 * u * b, { a: (day ? 1 : 0.5) * (0.1 + 0.22 * b) }); }
  speck(x, 0, h, 0, h * 0.46, day ? '#54367a' : '#0e1038', 0.55, { soft: 0.5, grain: 0.8 }); speckR(x, sx + 40, 0, 0, 760, day ? '#fff0c0' : '#ffb068', 0.5, { sy: 0.5, soft: 0.5, grain: 0.5 });
  // mist lies on it in long bands
  for (let i = 0; i < 9; i++) { const y = 10 + 24 * i + 10 * rn(i), rx = 380 + 520 * rn(i * 3 + 1), X = w * rn(i * 5 + 2), c = SKIES[kind].haze; x.save(); x.translate(X, y); x.scale(1, 0.035 + 0.012 * i); x.fillStyle = gradR(x, 0, 0, rx, [0, `rgba(${c},.5)`], [0.6, `rgba(${c},.22)`], [1, `rgba(${c},0)`]); x.fillRect(-rx, -rx, 2 * rx, 2 * rx); x.restore(); }
});
/** Morning over a plain. hz = height of the horizon on the screen, sun = its place, up 0…1: the first light grows from the horizon upwards, day 0…1: then it is day */
export function plain(ctx, t, { hz = HORIZON, sun = SUN, up = 1, day = 1 } = {}) {
  const dx = sun[0] - SUN[0], put = (kind) => (c) => { const g = groundPlate(kind); c.drawImage(skyPlate(kind), dx - SKYX, hz - SKYH); c.drawImage(g, 0, 0, g.width, 4, dx - SKYX, hz - 2, g.width, 4); c.drawImage(g, dx - SKYX, hz); }; // the ground begins a little above its edge: with a slow camera the two edges would leave a dark line between them
  if (up <= 0) return;
  if (day < 1) { if (up >= 1) put('early')(ctx); else { const h0 = 1300 * up; onSheet(ctx, put('early'), (c) => { c.globalCompositeOperation = 'destination-in'; const top = hz - h0, end = 1200, at = (y) => clamp((y - top) / (end - top)), k = clamp(up * 2.4), full = E.sio(seg(up, 0.42, 1)); c.fillStyle = grad(c, 0, top, 0, end, [0, `rgba(0,0,0,${full})`], [at(lerp(top, hz, 0.55)), `rgba(0,0,0,${lerp(0.7 * k, 1, full)})`], [at(hz), `rgba(0,0,0,${k})`], [1, `rgba(0,0,0,${clamp(up * 1.5)})`]); c.fillRect(-300, -300, 2600, 1700); }, 1); } }
  if (day > 0) { ctx.save(); ctx.globalAlpha *= day; if (day < 1) onSheet(ctx, put('day'), null, 1); else put('day')(ctx); ctx.restore(); }
}
/** Soft light that fans out from a low sun, painted once: broad and narrow beams, no edges */
const beamPlate = () => plate('6.48 beams', 1600, 1600, (x) => {
  const [im, c] = canvas(800, 800); c.translate(400, 400);
  for (let i = 0; i < 40; i++) { const an = (i / 40) * TAU + 0.22 * rn(i * 5 + 660), w = 0.012 + 0.085 * rn(i * 3 + 661) ** 1.6, L = 400 * (0.5 + 0.48 * rn(i * 7 + 662)), a = 0.22 + 0.5 * rn(i * 11 + 663); c.fillStyle = gradR(c, 0, 0, L, [0, 'rgba(255,240,206,0)'], [0.12, `rgba(255,240,206,${a})`], [0.45, `rgba(255,232,186,${a * 0.5})`], [1, 'rgba(255,220,166,0)']); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(an - w) * L, Math.sin(an - w) * L); c.lineTo(Math.cos(an + w) * L, Math.sin(an + w) * L); c.closePath(); c.fill(); }
  x.filter = 'blur(13px)'; x.drawImage(im, 0, 0, 1600, 1600); x.filter = 'none';
});
/** The disc of the low sun and its shine: the disc is the brightest thing, its light is gold and never burns out */
export function lowSun(ctx, t, [x, y] = SUN, r = 44, a = 1, { beams = 0.85 } = {}) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = gradR(ctx, x, y, r * 12, [0, 'rgba(255,222,140,.9)'], [0.085, 'rgba(255,218,136,.8)'], [0.16, 'rgba(255,216,138,.55)'], [0.32, 'rgba(255,210,134,.3)'], [0.58, 'rgba(255,204,128,.11)'], [1, 'rgba(255,196,120,0)']); ctx.fillRect(x - r * 12, y - r * 12, r * 24, r * 24);
  if (beams > 0) { const B = beamPlate(), R = r * 17; for (const [j, v, k] of [[0, 0.011, 1], [1, -0.008, 0.82]]) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= beams * (0.82 + 0.18 * sway(t, j * 5, 0.5)); ctx.translate(x, y); ctx.rotate(j * 1.9 + v * t); ctx.drawImage(B, -R * k, -R * k, 2 * R * k, 2 * R * k); ctx.restore(); } }
  fill(ctx, circ(x, y, r), gradR(ctx, x, y, r, [0, '#fffdf0'], [0.8, '#fffbe2'], [1, '#fff4c4'])); ctx.restore();
}
/** The long shadow of somebody who stands in a low sun: it runs from the feet towards us. Half figures as [height 0…100, left, right] in units of the figure */
const LONGYOU = [[[0.2, -12.4, -1.6], [8, -11.8, -2.6], [30, -12, -2.4], [40, -20, 0.4]], [[0.2, 7.4, 18.2], [8, 5.6, 14], [30, 2.4, 12], [40, -0.4, 20]], [[36, -21, 21], [52, -19, 19], [66, -16, 16], [80, -9, 9], [100, -8, 8]]], LONGHER = [[[0.2, -3.4, 14.2], [7, -3.6, 8.6], [30, -5.6, 6.4], [44, -7, 8]], [[40, -15, 9], [52, -17, 9], [70, -16, 8], [78, -8, 8], [100, -9, 9]]];
export function longShadow(ctx, { x, y, h }, sun, hz, a, { who = 'you', colour = '#5f3a7e', reach = 1.35 } = {}) {
  if (a <= 0) return;
  const k = h / 100, parts = who === 'you' ? LONGYOU : LONGHER, gx = sun[0], dx = x - gx, dy = y - hz, at = (v, side) => { const m = 1 + (Math.max(-3, v) / 100) * reach; return [gx + dx * m + side * k * m, hz + dy * m]; };
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= a; ctx.fillStyle = grad(ctx, 0, y - 10, 0, 1090, rgba(colour, 0.95), [0.5, rgba(colour, 0.8)], rgba(colour, 0.55));
  ctx.beginPath(); for (const p of parts) { const L = p.map(([v, l]) => at(v, l)), R = p.map(([v, , r]) => at(v, r)).reverse(); poly([...L, ...R])(ctx); } ctx.fill('nonzero'); ctx.restore();
}

// ---------- the sheet of the key picture, seen against the light ----------
const PAGE = K.LB.page, PX0 = 625, PY0 = 284, PW = 660, PH = 642, PQ = 2.3; // world of the key picture → plate
/** The heading as in the first second of the film: a little narrower, so that it keeps clear of the folded corner */
const heading6 = (c, col = '#1c2257') => { const { x, w, l1, l2, rule } = K.LB.head, k = 0.966; line(c, [[x - 3, rule], [x - 4 + w * k, rule]], col, 2.6, { a: 0.55, cap: 'butt' }); type(c, l1[0], x - 4, l1[1], { size: l1[2] * k, col }); type(c, l2[0], x - 3, l2[1], { size: l2[2] * k, col }); };
/** Fibres and clouds of the paper: what one sees when light comes through */
const skinPlate = () => plate('6.48 skin', PW * PQ, PH * PQ, (x, w, h) => {
  const r = K.prng(6480);
  for (let i = 0; i < 190; i++) { const X = r() * w, Y = r() * h, R = 34 + 150 * r(), dark = r() < 0.55; x.fillStyle = gradR(x, X, Y, R, [0, dark ? 'rgba(186,72,60,.2)' : 'rgba(255,240,196,.22)'], [1, dark ? 'rgba(186,72,60,0)' : 'rgba(255,240,196,0)']); x.fillRect(X - R, Y - R, 2 * R, 2 * R); }
  for (let i = 0; i < 1700; i++) {
    const X = r() * w, Y = r() * h, L = 24 + 130 * r() ** 2, a = (r() - 0.5) * 2.6 + (r() < 0.3 ? 1.5 : 0), b = (r() - 0.5) * 1.6, dark = r() < 0.62, p = []; let A = a, qx = X, qy = Y; for (let j = 0; j < 7; j++) { p.push([qx, qy]); qx += Math.cos(A) * L / 6; qy += Math.sin(A) * L / 6; A += b / 6 + (r() - 0.5) * 0.35; }
    line(x, curveOpen(p, 4), dark ? '#9c3f3c' : '#fff6d6', 0.6 + 1.5 * r() ** 3 * (dark ? 1 : 1.2), { a: dark ? 0.1 + 0.2 * r() : 0.14 + 0.3 * r() });
  }
  for (let i = 0; i < 90; i++) { const X = r() * w, Y = r() * h; fill(x, ell(X, Y, 1.5 + 4 * r(), 1 + 1.6 * r(), r() * 3), rgba('#8a3a40', 0.2 + 0.25 * r())); }
});
/** Lines, boxes and checks as shadows in the paper */
const inkPlate = () => plate('6.48 ink', PW * PQ, PH * PQ, (x) => {
  const [im, c] = canvas(PW * PQ, PH * PQ); c.scale(PQ, PQ); c.translate(-PX0, -PY0); const col = '#8a3f50';
  for (let i = 0; i < 4; i++) { wire(c, poly(K.LB.box[i]), col, i === 3 ? 8.6 : 7); const b = K.LB_BOX[i], bar = K.LB.bar[i]; fill(c, rrect(bar[0], bar[2], bar[1] - bar[0], bar[3] - bar[2], 2), col); if (i < 3) K.check(c, b.x + 1, b.y, (b.w + b.h) / 2, 1, { col }); }
  heading6(c, col);
  x.filter = 'blur(2.6px)'; x.drawImage(im, 0, 0); x.filter = 'none';
});
/** From the key picture (u = 0) down and up to you (u = 1): camera of the sheet, horizon, sun, you */
const CAMA = [980, 614, 1.098], CAMB = [908.1, 818, 3.4];
export function pathQ(u, push = 0) {
  const cam = u <= 0 ? [...CAMA] : u >= 1 ? [...CAMB] : K.camMix(CAMA, CAMB, u); cam[2] *= 1 + push; const z = cam[2], p = (x, y) => [(x - cam[0]) * z + 960, (y - cam[1]) * z + 540], w = (z / (1 + push) - 1.098) / (3.4 - 1.098), q0 = K.lbDu({ cam: CAMA, par: 1.26 });
  const you = { x: lerp(q0.x, YOU.x, w), y: lerp(q0.y, YOU.y, w), h: lerp(q0.h, YOU.h, w) }, box = K.LB_BOX[3], hz = lerp(872.7, HORIZON, w), foot = p(948.7, 918);
  return { u, w, cam, z, p, you, hz, foot: foot[1], sun: p(box.x, box.y), her: { x: you.x - (330 * you.h) / YOU.h, y: Math.min(you.y - (47 * you.h) / YOU.h, foot[1] - 3), h: (you.h * HER.h) / YOU.h } };
}
/** The outline of the sheet as the camera of pathQ sees it: … [3] and [4] are its lower corners */
export const pageOf = (Q) => PAGE.map((v) => Q.p(...v));
/** The hole that the light makes in the paper: a cloud with a frayed edge, painted once and drawn larger and larger */
const HOLER = 380, holePlate = () => plate('6.48 hole', 1200, 1200, (x) => {
  const R = HOLER; x.translate(600, 600); x.fillStyle = gradR(x, 0, 0, R, [0, '#000'], [0.72, '#000'], [1, 'rgba(0,0,0,0)']); x.fillRect(-600, -600, 1200, 1200);
  for (let i = 0; i < 54; i++) { const a = (i / 54) * TAU, d = R * (0.76 + 0.2 * rn(i * 7 + 90)), r = 44 + 74 * rn(i * 3 + 91), X = Math.cos(a) * d, Y = Math.sin(a) * d; x.fillStyle = gradR(x, X, Y, r, [0, 'rgba(0,0,0,.95)'], [0.5, 'rgba(0,0,0,.55)'], [1, 'rgba(0,0,0,0)']); x.fillRect(X - r, Y - r, 2 * r, 2 * r); }
});
const lightHole = (c, sx, sy, R) => { const k = R / HOLER; c.globalCompositeOperation = 'destination-out'; c.drawImage(holePlate(), sx - 600 * k, sy - 600 * k, 1200 * k, 1200 * k); };
/** Light round an outline that dies away without a step: reach = how far it goes, a = its strength on the line */
const softRim = (ctx, path, col, reach, a, n = 18) => { const A = (d) => (a * (Math.exp((-3.6 * d) / reach) - Math.exp(-3.6))) / (1 - Math.exp(-3.6)), D = (i) => reach * (i / n) ** 1.45, M = (i) => (i > n ? 0 : A((D(i - 1) + D(i)) / 2)); ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 1; i <= n; i++) wire(ctx, path, col, 2 * D(i), M(i) - M(i + 1)); ctx.restore(); };
/** The sheet at night with its own light out, painted once */
const darkPage = () => plate('6.48 dark page', PW * PQ, PH * PQ, (x) => clipTo(x, poly(PAGE.map(([X, Y]) => [(X - PX0) * PQ, (Y - PY0) * PQ])), () => K.leitbild(x, 0, { cam: [PX0 + 960 / PQ, PY0 + 540 / PQ, PQ], du: false, head: 0, rule: false, disc: 0, starA: 0, dust: 0, page: (c) => { heading6(c); outLight(c, 1); } })));
const outLight = (c, a) => { c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha *= 0.93 * a; fill(c, poly(PAGE), grad(c, 0, 292, 0, 918, '#2a2564', '#4a2c66')); c.restore(); };
const INKLOW = 0.4;
/** Light in the paper, from the empty box outwards; then fibres and ink, only where light is */
function paperLight(c, Q, all, put, inkA) {
  const [sx, sy] = Q.sun, rr = 60 + 2500 * E.in(all) + 420 * all;
  c.save(); if (all < 1) { c.globalAlpha *= clamp(all * 5); c.fillStyle = gradR(c, sx, sy, rr, [0, 'rgba(0,0,0,1)'], [0.42, 'rgba(0,0,0,.95)'], [1, 'rgba(0,0,0,0)']); c.fillRect(-100, -100, 2120, 1280); c.globalAlpha /= clamp(all * 5); c.globalCompositeOperation = 'source-atop'; } c.fillStyle = gradR(c, sx, sy, 1700, [0, '#fff1c4'], [0.06, '#ffe6a8'], [0.18, '#ffca7c'], [0.36, '#fb9d5c'], [0.58, '#e36f5a'], [0.8, '#b0517a'], [1, '#74418a']); c.fillRect(-100, -100, 2120, 1280);
  // through the paper one feels the ground behind it
  c.globalCompositeOperation = 'source-atop'; c.globalAlpha *= 0.5 * all; c.fillStyle = grad(c, 0, Q.hz - 60 * Q.w, 0, Q.foot, 'rgba(214,104,92,0)', [0.25, 'rgba(214,104,92,.3)'], 'rgba(160,70,90,.75)'); c.fillRect(-100, Q.hz - 60, 2120, 1280); c.restore();
  put(skinPlate(), 0.95); put(inkPlate(), inkA * 0.86);
}
/** The paper at the end of the way, before it goes: painted once */
const paperPlate = () => plate('6.48 paper', 2120, 1180, (x) => { x.translate(100, 50); const Q = pathQ(1), [X, Y] = Q.p(PX0, PY0); paperLight(x, Q, 1, (im, a) => { x.save(); x.globalAlpha *= a; x.drawImage(im, X, Y, PW * Q.z, PH * Q.z); x.restore(); }, INKLOW); });
function emptyBox(c, { p, z, sun: [sx, sy] }, first, all, inkA) {
  const bx = poly(K.LB.box[3].map((v) => p(...v))), B = K.LB_BOX[3], inner = poly(K.LB.box[3].map(([x, y]) => p(x - 4 * Math.sign(x - B.x), y - 4 * Math.sign(y - B.y)))); // the light ends at the inner side of the line, so the line has one tone
  clipTo(c, inner, () => { c.save(); c.globalAlpha *= first * (1 - 0.35 * all); c.fillStyle = gradR(c, sx, sy, 56 * z, [0, '#fffbe6'], [0.42, '#fff2c6'], [1, '#ffd887']); c.fillRect(sx - 80 * z, sy - 80 * z, 160 * z, 160 * z); c.restore(); });
  wire(c, bx, all > 0 ? '#a5553f' : '#7a3b3a', 8.6 * z, first * (1 - 0.5 * (1 - inkA)));
}
/**
 * 6.47 to 6.49 in one picture. o: { u: way of the camera, disc, scan, out 0…1: the light of the sheet itself goes out, up: first light outside 0…1, day 0…1, edge: its rim glows, first: light in the empty box, all: light through the whole sheet,
 * child: how dark her outline stands in the paper, near 0…1: how close she is to the paper (sharp), gone 0…1: the paper is only light, her: options of herInLight }
 */
export function behindTheSheet(ctx, t, o) {
  const Q = pathQ(o.u, o.push ?? 0), { p, z, cam } = Q, page = poly(PAGE.map((v) => p(...v))), [sx, sy] = Q.sun, g = o.gone ?? 0, R = g > 0 ? 2450 * (0.38 * g + 0.62 * g * g) : 0, all = o.all ?? 0, first = o.first ?? 0;
  // 1 · the night of the first second; the sheet's own light goes out; then the morning grows from the horizon
  if (o.out >= 1 && o.up >= 1) { if (all < 1) { const [X, Y] = p(PX0, PY0); ctx.drawImage(darkPage(), X, Y, PW * z, PH * z); } }
  else K.leitbild(ctx, t, { cam, par: 1.26, du: false, head: 0, rule: false, disc: o.disc, discO: { on: 1 - 0.75 * o.out, a: 1 - 0.55 * o.up }, scan: o.scan, scanA: o.scanA ?? 1, starA: 1 - o.up, dust: 1 - o.out, ink: o.ink ?? 1, page: (c) => { c.save(); c.globalAlpha *= o.ink ?? 1; heading6(c); c.restore(); if (o.out > 0) outLight(c, o.out); } });
  if (o.out > 0 && o.up < 1) { ctx.save(); ctx.globalAlpha *= 0.62 * o.out * (1 - o.up); ctx.fillStyle = grad(ctx, 0, Q.foot - 4, 0, 1090, '#0b0f38', '#080b2a'); ctx.fillRect(-100, Q.foot, 2120, 400); ctx.restore(); }
  if (o.up > 0) {
    ctx.save(); if (R <= 0) { ctx.beginPath(); ctx.rect(-200, -200, 2320, 1480); page(ctx); ctx.clip('evenodd'); }
    plain(ctx, t, { hz: Q.hz, sun: [sx, sy], up: o.up, day: o.day }); if (o.day > 0) lowSun(ctx, t, [sx, sy], 56 * Math.min(1, z / 3.2), o.day);
    ctx.restore();
    // the sheet keeps the light from the ground in front of it
    const sh = (1 - 0.94 * all) * o.up * (1 - seg(g, 0, 0.4)); if (sh > 0.01) { const [a, b] = [p(...PAGE[4]), p(...PAGE[3])], f = (q, m) => [sx + (q[0] - sx) * m, 1160], m = (1160 - Q.hz) / Math.max(14, a[1] - Q.hz); ctx.save(); ctx.globalAlpha *= 1 - (1 - 0.8 * sh) ** 0.2; for (let j = -2; j <= 2; j++) { const A2 = f(a, m), B2 = f(b, m), w = j * 0.045 * (m - 1) * 60; fill(ctx, poly([[a[0] - j, a[1]], [b[0] + j, b[1]], [B2[0] + w, B2[1]], [A2[0] - w, A2[1]]]), grad(ctx, 0, a[1], 0, 1090, '#1c1a52', '#120f3a')); } ctx.restore(); }
  }
  // 2 · she stands there, in colour, as far as the paper has gone
  if (R > 0) { longShadow(ctx, Q.her, [sx, sy], Q.hz, 0.8 * E.sio(clamp(g / 0.42)), { who: 'her' }); herInLight(ctx, t, Q.her, o.her); }
  // 3 · the paper with the light in it: mask of the light first, everything else only where it is
  if ((first > 0 || all > 0) && g < 1) onSheet(ctx, (c) => clipTo(c, page, () => {
    const still = o.u >= 1 && all >= 1, put = (im, a) => { if (a > 0) { c.save(); c.globalCompositeOperation = 'source-atop'; c.globalAlpha *= a; const [X, Y] = p(PX0, PY0); c.drawImage(im, X, Y, PW * z, PH * z); c.restore(); } };
    if (still && (o.inkA ?? 1) <= INKLOW + 0.001) { const k = 1 + (o.push ?? 0); c.drawImage(paperPlate(), 960 - 1060 * k, 540 - 590 * k, 2120 * k, 1180 * k); }
    else if (all > 0) paperLight(c, Q, all, put, o.inkA ?? 1);
    if (all > 0 && o.child > 0) { c.save(); childShadow(c, t, Q.her, { child: o.child, near: o.near, out: o.her?.out ?? 0 }); c.restore(); }
    // the empty box is the first to let the light through
    if (first > 0) emptyBox(c, Q, first, all, o.inkA ?? 1);
  }), R > 0 ? (c) => lightHole(c, sx, sy, R) : null, 0);
  if (first > 0 && g < 0.5) wash(ctx, sx, sy, (130 + 160 * all) * z ** 0.8, '#ffc46c', 0.55 * first * (1 - 2 * g) * (1 - 0.6 * all), { core: 0.35 });
  // the glowing front in which the paper goes: thin, she is there in colour at once
  if (R > 0 && g < 1) { ctx.save(); const a = 0.2 * (1 - seg(g, 0.3, 0.8)), r0 = Math.max(1, R * 0.72), r1 = R * 1.26 + 40, gr = ctx.createRadialGradient(sx, sy, r0, sx, sy, r1); for (let j = 0; j <= 8; j++) gr.addColorStop(j / 8, `rgba(255,206,122,${(a * Math.sin((Math.PI * j) / 8) ** 2).toFixed(3)})`); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(sx, sy, r1, 0, TAU); ctx.fill(); ctx.restore(); }
  // 4 · its rim glows first
  if (o.edge > 0 && g < 1) { const e = o.edge * (1 - seg(g, 0, 0.5)), q = PAGE.map((v) => p(...v)), wide = 0.6 + 0.4 * z / 3.4; if (e > 0) { softRim(ctx, page, '#ff9f4e', 54 * wide, 0.52 * e); line(ctx, [...q, q[0]], '#ffeab4', 3.2 * wide, { a: e }); } }
  return Q;
}
/** Her outline in the paper: soft while she is far behind it, sharp when only the paper lies between you */
export function childShadow(ctx, t, her, { child = 1, near = 0, out = 0 } = {}) {
  const b = lerp(24, 4.4, near), col = tone('#c2606a', '#74305e', near);
  S4.blurred(ctx, b, (c) => S3.silhouette(c, col, (q) => S3.kid3(q, her.x, her.y, her.h, t, { dir: 1, look: 0.35, light: [-1, -0.3], pack: true, hand: herHand(t, out), handF: [6, -41] }), 0.94 * child));
}
/** She herself, the sun low behind her: colour in front, a line of light along her back */
/** Where her near hand is: it hangs, it is held out to you (out 0…1), it tells (tell 0…1); close 0…1 = you are down with her, so her hands tell in the space between the two of you */
export const herHand = (t, out = 0, tell = 0, close = 0) => { const w = Math.sin(t * 5.2), a = E.sio(out); return [lerp(lerp(4, 25.6, a) + 1.5 * Math.sin(Math.PI * a), lerp(17 + 6 * w, 14.5 + 3.2 * w, close), tell), lerp(lerp(-41, -59, a) + 2.5 * Math.sin(Math.PI * a), lerp(-62 - 13 * w, -57 - 9 * w, close), tell)]; };
/** Her far hand answers the near one */
export const herFar = (t, tell = 0, close = 0) => { const w = Math.sin(t * 5.2 + 1.9); return [lerp(6, lerp(21 + 7 * w, 14.5 + 3 * w, close), tell), lerp(-41, lerp(-66 - 15 * w, -61 - 10 * w, close), tell)]; };
/** The strap of her satchel: from its upper edge over the shoulder, round the arm and back to its lower edge. J = the pose the kit has drawn, with its elbow and wrist: her near sleeve lies over the strap again, all but the edge of the shoulder */
const strapOver = (c, her, J) => {
  const k = her.h / 100, [sx, sy] = J.sh, V = ([a, b]) => [her.x + a * k, her.y + b * k], P = curveOpen([[-8.8, 3.4], [-5.2, -0.6], [-1.4, -2.9], [2.4, -2.5], [5.2, 1.4], [6.3, 7.4], [5, 13.2], [1, 17.6], [-4.4, 20.2], [-9.4, 21.4]].map(([a, b]) => V([sx + a, sy + b])), 8);
  line(c, P, '#5b4fa0', 2.5 * k); line(c, P.map(([x, y]) => [x - 0.35 * k, y - 0.2 * k]), '#8d82cf', 1.7 * k);
  const W = K.WEAR.e6kid.m, dx = J.wN[0] - J.eN[0], dy = J.wN[1] - J.eN[1], d = Math.hypot(dx, dy) || 1, A = [V([sx, sy + 1.6]), V(J.eN), V([J.wN[0] - (dx / d) * 0.6, J.wN[1] - (dy / d) * 0.6])], R = [5.4, 5, 4.9].map((r) => r * 0.82 * k);
  clipTo(c, limb(A, [R[0] - 1.9 * k, R[1], R[2]], { capB: 0.25 }), () => solid(c, limb(A, R, { capB: 0.25 }), { fill: W.fill, light: [-1, -0.35], lit: W.lit, litW: 4.2 * k * 0.85, litA: 0.7, shade: W.shade, shadeW: 6 * k * 0.85, shadeA: 0.85, soft: 0.85, grain: 0.3 }));
};
/** Her satchel, as the kit draws it, but without the piece of strap that lay on her chest like a slit: her strap is strapOver */
const satchel = (c, her, [sx, sy]) => { const k = her.h / 100, px = sx - 10, py = sy + 13; solid(c, blob([[px - 6.4, py - 10], [px + 3, py - 12], [px + 6, py], [px + 4.6, py + 13], [px - 5, py + 13.4], [px - 9, py + 3]].map(([a, b]) => [her.x + a * k, her.y + b * k]), 0.85), { fill: '#7f74c0', light: [-1, -0.35], lit: '#d3cbf6', litW: 4.2 * k, litA: 0.7, shade: '#463c86', shadeW: 6 * k, shadeA: 0.85, soft: 0.85, grain: 0.3 }); };
export function herInLight(ctx, t, her, { out = 0, tell = 0, look = 0.35, close = 0 } = {}) {
  const hand = herHand(t, out, tell, close), far = herFar(t, tell, close), k = her.h / 100; let J = null;
  inLight(ctx, (c) => { satchel(c, her, K.POSES.stand(t, { ph: 0 }).sh); S3.kid3(c, her.x, her.y, her.h, t, { wear: 'e6kid', pose: (tt, o) => (J = K.POSES.stand(tt, o)), dir: 1, look, light: [-1, -0.35], rim: null, pack: false, hand, handF: far }); strapOver(c, her, J); }, { box: [her.x - 34 * k, her.y - 106 * k, her.x + 40 * k, her.y + 3 * k], shade: [her.x - 4 * k, her.y - 60 * k, her.x + 26 * k, her.y - 40 * k, '#8a2f66', 0.16], rim: [5 * her.h / 457, 2.6, '#fff2c4', 1] });
}
const mote = () => plate('6.49 mote', 64, 64, (x) => { x.fillStyle = gradR(x, 32, 32, 32, [0, 'rgba(255,253,240,1)'], [0.2, 'rgba(255,251,230,.96)'], [0.34, 'rgba(255,240,190,.34)'], [1, 'rgba(255,232,170,0)']); x.fillRect(0, 0, 64, 64); });
/** The dust of the paper that floats on in the light when the sheet has gone: small round lights, no lines. None crosses her: round her figure they are gone */
export function floatingFibres(ctx, t, t0, [sx, sy], a = 1) {
  const s = t - t0; if (s <= 0 || a <= 0) return;
  for (let i = 0; i < 46; i++) {
    const r0 = 260 + 1250 * rn(i * 7 + 300), an = -0.75 + 2.1 * rn(i * 5 + 301), born = 0.1 + r0 / 2600, q = s - born; if (q <= 0) continue; const life = 1.7 + 2.3 * rn(i * 3 + 302), v = clamp(q / 0.25) * (1 - E.sio(clamp(q / life))); if (v <= 0) continue;
    const d = r0 + 70 * (1 - Math.exp(-q * 1.5)) + 9 * q, x = sx + Math.cos(an) * d + 14 * sway(t, i), y = sy + Math.sin(an) * d - 7 * q + 10 * sway(t, i + 9), free = clamp((Math.hypot((x - HER.x - 8) / 118, (y - HER.y + 0.52 * HER.h) / 268) - 1) * 4), L = (15 + 25 * rn(i * 11 + 303) ** 2) * (1 + 0.12 * sway(t, i * 2, 1.4)); // the diameter of its glow
    ctx.save(); ctx.globalAlpha *= clamp((0.5 + 0.4 * rn(i * 17 + 305)) * v * a * free); ctx.drawImage(mote(), x - L / 2, y - L / 2, L, L); ctx.restore();
  }
}

/** Grass in front of the lens, dark against the light, out of focus. Three tufts a side are painted once and lean in the wind. rise 0…1: it comes up as the camera goes down; sides: 0 = left corner, 1 = right corner */
const GRW = 760, GRT = 520, tuft = (side, j, col, lit, light, blur) => plate(`6.48 grass ${side} ${j} ${col} ${lit} ${light} ${blur}`, GRW, GRT, (x, w, h) => {
  const [im, c] = canvas(w, h), s = side * 40 + j * 131;
  for (let i = 0; i < 10; i++) {
    const v = rn(i * 7 + 700 + s) ** 1.5, X = side ? w - 70 - 520 * v : 70 + 520 * v, H = (150 + 260 * rn(i * 5 + 701 + s)) * (1 - 0.5 * v), lean = (0.36 * (rn(i * 3 + 702 + s) - 0.5) + (side ? -0.16 : 0.16)) * H, W = 7 + 9 * rn(i * 11 + 703 + s), y = h, tip = [X + lean, y - H], mid = [X + lean * 0.3, y - H * 0.55];
    fill(c, blob([[X - W / 2, y + 20], [mid[0] - W * 0.36, mid[1]], [...tip, 1], [mid[0] + W * 0.36, mid[1]], [X + W / 2, y + 20]], 0.8), col);
    if (rn(i * 13 + 704 + s) > 0.5) for (let q = 0; q < 6; q++) { const u = 0.72 + q * 0.052, a = X + lean * (0.3 + 0.7 * ((u - 0.55) / 0.45)), g = q % 2 ? 1 : -1; fill(c, ell(a + g * W * 0.42, y - H * u, W * 0.36, W * 0.95, g * 0.45 + lean / H), col); }
    line(c, curveOpen([[X + light * W * 0.3, y], [mid[0] + light * W * 0.34, mid[1]], tip], 6), lit, 2, { a: 0.6 });
  }
  x.filter = `blur(${blur}px)`; x.drawImage(im, 0, 0); x.filter = 'none';
});
export function nearGrass(ctx, t, { rise = 1, col = '#3b2152', lit = '#ffd08a', light = -1, y = 1104, wind = 1, sides = [0, 1], blur = 3, a = 1, k = 1 } = {}) {
  if (rise <= 0 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, 340 * (1 - rise));
  for (const s of sides) for (let j = 0; j < 3; j++) { const lean = wind * (0.045 * sway(t, j * 2.7 + s, 0.9) + 0.02 * Math.sin(t * 1.9 + j * 1.3 + s)); ctx.save(); ctx.translate(s ? 1990 : -70, y); ctx.transform(1, 0, -lean, 1, 0, 0); ctx.scale(k, k); ctx.drawImage(tuft(s, j, col, lit, light, blur), s ? -GRW : 0, -GRT); ctx.restore(); }
  ctx.restore();
}

// =====================================================================================================================
// R · THE HALLWAY IN THE WARMEST LIGHT OF THE FILM (6.46 and 6.50 to the end screen). World and camera are those of S3.HALL / S3.cam
// =====================================================================================================================
export const ENDCAM = [702, 922, 1.07], HERW = [576.6, 1000, 481], SUNW = [239.7, 460];
/** The field of light on the wall: it has the form of the last empty box (world of the hall) */
export const BOXW = [[956, 464], [1340, 456], [1347, 818], [948, 815]];
const WH = { x: -340, y: 20, w: 2180, h: 1480, q: 1.1 };
const warmPlate = () => plate('6.50 warm hall', WH.w * WH.q, WH.h * WH.q, (x) => {
  x.scale(WH.q, WH.q); x.translate(-WH.x, -WH.y);
  const H = S3.HALL, F = H.floor, X = H.corner, x0 = WH.x, y0 = WH.y, w = WH.w, h = WH.h, [vx, vy] = H.vp, f = S3.onLeftWall, q = (a, b) => f(a, b);
  // back wall: apricot at the bottom, violet far up on the right
  x.fillStyle = grad(x, 0, -40, 0, F, [0, '#5b4a9a'], [0.36, '#9a6fa6'], [0.68, '#e09490'], [1, '#ffc08a']); x.fillRect(X, y0, w, F - y0);
  x.save(); x.beginPath(); x.rect(X, y0, w, F - y0); x.clip();
  x.fillStyle = gradR(x, X - 80, 500, 1250, [0, 'rgba(255,214,150,.7)'], [0.36, 'rgba(255,200,142,.34)'], [1, 'rgba(255,190,140,0)']); x.fillRect(X, y0, w, F - y0);
  speck(x, 1960, -120, 1060, 420, '#3b2f86', 0.85, { soft: 0.5, grain: 0.8 }); speck(x, 960, F, 960, F - 340, '#ffdba0', 0.4); x.restore();
  x.fillStyle = grad(x, 0, F - 36, 0, F, '#ffe6cc', '#dba3a2'); x.fillRect(X, F - 36, w, 36); line(x, [[X, F - 36], [x0 + w, F - 36]], '#fffaf0', 2, { a: 0.8 }); line(x, [[X, F - 1], [x0 + w, F - 1]], '#7a4260', 3, { a: 0.6 });
  // floor boards run towards us
  x.fillStyle = grad(x, 0, F, 0, F + 560, [0, '#f2b184'], [0.12, '#d8937a'], [0.34, '#9c6480'], [0.66, '#613c6e'], [1, '#38255a']); x.fillRect(x0, F, w, h);
  x.save(); x.beginPath(); x.rect(x0, F, w, h); x.clip();
  for (let i = -44; i < 40; i++) { const r = rn(i * 9 + 6500); if (r > 0.5) continue; const a = vx + i * 92, b = a + 92, c = r < 0.22 ? '255,196,140' : '60,24,70', m = r < 0.22 ? 0.1 : 0.14; fill(x, poly([[a, F], [b, F], [vx + (b - vx) * 4.2, vy + (F - vy) * 4.2], [vx + (a - vx) * 4.2, vy + (F - vy) * 4.2]]), grad(x, 0, F, 0, F + 420, `rgba(${c},${m})`, `rgba(${c},0)`)); }
  for (let i = -44; i < 40; i++) { const bx = vx + i * 92; line(x, [[bx, F], [vx + (bx - vx) * 4.2, vy + (F - vy) * 4.2]], '#45244c', 2.4, { a: 0.5 }); }
  for (let i = 0; i < 60; i++) { const s = 1.12 + 3 * rn(i * 3) ** 1.6, c = Math.floor((rn(i) - 0.5) * 60), a = vx + c * 92 * s, y = vy + (F - vy) * s; line(x, [[a, y], [a + 92 * s, y]], '#45244c', 2 * Math.min(2, s), { a: 0.4 }); }
  // the polished floor gives back a little of the field of light
  x.save(); x.globalCompositeOperation = 'screen'; x.translate(1160, F); x.scale(1, 0.62); x.fillStyle = gradR(x, 0, 0, 420, [0, 'rgba(255,214,140,.6)'], [0.5, 'rgba(255,196,130,.24)'], [1, 'rgba(255,190,130,0)']); x.fillRect(-420, 0, 840, 420); x.restore();
  speck(x, 900, F, 900, F + 230, '#ffcf98', 0.42); speck(x, 960, F + 660, 960, F + 220, '#241847', 0.6, { soft: 0.6 }); x.restore();
  // the wall with the window lies in its own shade
  const lw = poly([[X, y0], [x0, y0], f(x0, F), [X, F]]);
  fill(x, lw, grad(x, X, 0, -340, 0, [0, '#b0769a'], [0.4, '#7c5592'], [1, '#3d2f6c']));
  clipTo(x, lw, () => { x.fillStyle = gradR(x, 222, 440, 520, [0, 'rgba(255,200,140,.5)'], [0.6, 'rgba(255,190,140,.16)'], [1, 'rgba(255,190,140,0)']); x.fillRect(-340, 0, 830, 1300); speck(x, X, 500, X - 360, 500, '#ffb58c', 0.35); speck(x, -200, 1300, 60, 520, '#2a2058', 0.6); });
  fill(x, poly([f(x0, F - 36), [X, F - 36], [X, F], f(x0, F)]), grad(x, X, 0, -300, 0, '#e8b3a8', '#6a4c86')); line(x, [f(x0, F - 36), [X, F - 36]], '#fff0e0', 2, { a: 0.6 });
  line(x, [[X, y0], [X, F - 36]], '#6a3f72', 3, { a: 0.5 }); line(x, [[X + 2.4, y0], [X + 2.4, F - 36]], '#ffdfc0', 1.6, { a: 0.6 });
  // the front door, closed, in the shade: the dark edge of the picture
  const { far, near, top } = H.door, R = (xa, ya, xb, yb) => poly([q(xa, ya), q(xb, ya), q(xb, yb), q(xa, yb)]), fr = 40;
  fill(x, poly([q(near - 90, top - 26), q(far + fr, top - 22), q(far + fr, F), q(far, F), q(far, top), q(near, top), q(near, F), q(near - 90, F)]), '#a5779c'); line(x, [q(far + fr, top - 22), q(far + fr, F)], '#ffe6cf', 3, { a: 0.8 });
  const leaf = R(near, top, far, F); fill(x, leaf, '#4a3568'); clipTo(x, leaf, () => { const a = q(far, 500), b = q(near, 500); speck(x, b[0], b[1], a[0], a[1], '#1f1746', 0.85); for (const [ya, yb] of [[290, 520], [560, 830]]) { const xa = lerp(far, near, 0.14), xb = lerp(far, near, 0.86); fill(x, R(xa, ya, xb, yb), 'rgba(40,26,76,.9)'); line(x, [q(xa, ya), q(xa, yb), q(xb, yb)], '#8a6aa8', 3, { a: 0.6 }); } });
  const k = q(lerp(far, near, 0.09), 590); fill(x, circ(k[0], k[1], 17), '#d9a65a'); fill(x, circ(k[0] - 5, k[1] - 5, 6), '#fff0c4');
});
/** What one sees through the window: exactly the morning behind the sheet, at the same place on the screen when the camera is HALLCAM */
const morningOutside = (ctx, t, C) => { const s = C.z / 0.95, [sx, y0] = C.p(...SUNW), sy = y0 + 0.2 * (C.cy - HALLCAM[1]) * C.z, sun = [sx, sy]; plain(ctx, t, { hz: sy + 38 * s, sun, up: 1, day: 1 }); lowSun(ctx, t, sun, 56 * s, 1, { beams: 0 }); };
export const windowQuad = (C) => S3.HALL.window.map((q) => C.p(...q));
/** The frame of the window alone round any quad: it closes round the sun in 6.49 to 6.50 */
export function windowFrameQ(ctx, q, z = 1, { a = 1 } = {}) {
  const M = K.persp(q), fu = 0.07, fv = 0.05, R = (u0, v0, u1, v1) => poly([M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)]);
  ctx.save(); ctx.globalAlpha *= a;
  for (const [u0, v0, u1, v1, c] of [[-fu, -fv, 1 + fu, 0, '#e9cdd2'], [-fu, 0, 0, 1, '#dcb9c6'], [1, 0, 1 + fu, 1, '#fff0dc'], [-fu, 1, 1 + fu, 1 + fv, '#fff4e2'], [-fu * 1.7, 1 + fv, 1 + fu * 1.7, 1 + fv * 2.1, '#f6d8cc']]) fill(ctx, R(u0, v0, u1, v1), c);
  // the reveal of the far side catches the sun
  const j = R(0.93, 0, 1, 1); fill(ctx, j, grad(ctx, M(0.93, 0.5)[0], 0, M(1, 0.5)[0], 0, '#fff8e6', '#ffd7a2'));
  for (const [p0, p1] of [[[-fu, -fv], [1 + fu, -fv]], [[1 + fu, -fv], [1 + fu, 1 + fv]], [[-fu * 1.7, 1 + fv], [1 + fu * 1.7, 1 + fv]]]) line(ctx, [M(...p0), M(...p1)], '#fffdf2', 2.6 * z, { a: 0.95, cap: 'butt' });
  line(ctx, [M(-fu * 1.7, 1 + fv * 2.1), M(1 + fu * 1.7, 1 + fv * 2.1)], '#8a5478', 3 * z, { a: 0.6, cap: 'butt' }); ctx.restore();
}
/** A thin curtain that breathes in the open window */
export function curtain(ctx, q, t, z, { a = 1, blow = 1 } = {}) {
  const M = K.persp(q), n = 6, W = (v) => v ** 1.7 * blow * (0.13 + 0.075 * Math.sin(t * 0.83) + 0.03 * Math.sin(t * 1.9 + 1.3)), at = (i, v) => { const u = -0.075 + (i / n) * (0.27 - 0.05 * v) + W(v) * (0.55 + 0.75 * (i / n)) + 0.011 * Math.sin(v * 5 + i * 1.7 + t * 1.1) * v; return M(u, -0.035 + v * (0.985 - 0.05 * W(1) * (i / n) * 3)); };
  const V = [0, 0.12, 0.25, 0.4, 0.55, 0.7, 0.85, 1], col = (i) => curveOpen(V.map((v) => at(i, v)), 6), left = col(0), right = col(n), hem = Array.from({ length: 13 }, (_, j) => at((j / 12) * n, 1 + 0.012 * Math.sin(j * 1.9 + t * 1.3)));
  const sh = poly([...left, ...hem, ...right.slice().reverse()]), [x0] = at(0, 0.5), [x1] = at(n, 0.5);
  ctx.save(); ctx.globalAlpha *= a; ctx.save(); ctx.globalAlpha *= 0.86; fill(ctx, sh, grad(ctx, x0, 0, x1, 0, [0, '#f2c3b0'], [0.45, '#ffe6c6'], [0.85, '#fff6de'], [1, '#fffbea'])); ctx.restore();
  clipTo(ctx, sh, () => { for (let i = 0; i < n; i++) { const A = col(i + 0.18), B = col(i + 0.62); ctx.save(); ctx.globalAlpha *= 0.42; fill(ctx, poly([...A, ...B.slice().reverse()]), '#e9a58c'); ctx.restore(); line(ctx, col(i + 0.9), '#fffdf0', 2.4 * z, { a: 0.7 }); } });
  line(ctx, right, '#fffdf2', 2.6 * z, { a: 0.95 }); ctx.restore();
}
/** The field of window light in the form of the last empty box. inside(ctx): shadows in it, drawn in the world of the hall */
export function boxOfLight(ctx, C, t, { a = 1, frame = 1, inside = null } = {}) {
  if (a <= 0) return;
  const q = BOXW.map((p) => C.p(...p)), z = C.z, sh = poly(q), cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2;
  wash(ctx, cx, cy, 620 * z, '#ffc98a', 0.3 * a);
  ctx.save(); ctx.globalAlpha *= a;
  fill(ctx, sh, gradR(ctx, q[0][0] + 90 * z, q[0][1] + 60 * z, 640 * z, [0, '#fffae2'], [0.45, '#fff0c0'], [0.8, '#ffdf9e'], [1, '#ffcf8a']));
  clipTo(ctx, sh, () => { speck(ctx, q[2][0], q[2][1], cx, cy - 60 * z, '#f7b06e', 0.42, { soft: 0.4, grain: 0.7 }); if (inside) { ctx.save(); ctx.translate(960 - C.cx * z, 540 - C.cy * z); ctx.scale(z, z); inside(ctx); ctx.restore(); } });
  // its rim: the line of the empty box on the sheet, one stroke of the same thickness, here the shadow of the window frame
  if (frame > 0) { ctx.save(); ctx.lineJoin = 'round'; wire(ctx, sh, '#4b2f70', 19 * z, 0.94 * frame); ctx.restore(); }
  ctx.restore();
}
/** The clock of the hallway in the warm light. o: { hands: [h, m], sec 0…1, glint 0…1 } */
export function warmClock(ctx, x, y, r, o = {}) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= 0.4; fill(ctx, circ(x + r * 0.15, y + r * 0.17, r * 1.09), '#7d4a7c'); ctx.restore();
  const rim = circ(x, y, r * 1.08); solid(ctx, rim, { fill: '#96648f', light: [-0.8, -0.35], lit: '#ffdcbc', litW: r * 0.1, shade: '#4f3168', shadeW: r * 0.14 });
  const f = circ(x, y, r * 0.95); fill(ctx, f, gradR(ctx, x - r * 0.35, y - r * 0.25, r * 1.6, [0, '#fffdf2'], [0.55, '#fff3d8'], [1, '#f2c79c'])); clipTo(ctx, f, () => { speck(ctx, x + r, y + r * 0.7, x + r * 0.1, y, '#d98f74', 0.5, { soft: 0.4, grain: 0.7 }); if (o.glint > 0) { const g = lerp(-1.5, 1.5, o.glint); ctx.save(); ctx.globalAlpha *= 0.75 * Math.sin(Math.PI * o.glint); fill(ctx, poly([[x + (g - 0.2) * r, y - r], [x + (g + 0.2) * r, y - r], [x + (g - 0.3) * r, y + r], [x + (g - 0.7) * r, y + r]]), '#ffffff'); ctx.restore(); } });
  K.clock(ctx, x, y, r, o.hands?.[0] ?? 8, o.hands?.[1] ?? 47, { faceless: true, sec: o.sec, ink: '#2b2257' });
}
/** The hallway tomorrow morning. o: { window: false leaves the window out, cross 0 | 1, curtain 0…1, box 0…1, frame 0…1, inside(ctx), sec, hands: [h, m], shaft 0…1, dust } */
export function warmHall(ctx, C0, t, o = {}) {
  const C = { ...S3.cam(C0), cx: C0[0], cy: C0[1] }, { z, X, Y } = C, wq = windowQuad(C);
  ctx.drawImage(warmPlate(), X(WH.x), Y(WH.y), WH.w * z, WH.h * z);
  if (o.window !== false) {
    clipTo(ctx, poly(wq), () => morningOutside(ctx, t, C)); windowFrameQ(ctx, wq, z);
    if (o.cross > 0) { const M = K.persp(wq), bar = (u0, v0, u1, v1) => fill(ctx, poly([M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)]), '#f3d9d6'); bar(0.478, 0, 0.522, 1); bar(0, 0.402, 1, 0.438); line(ctx, [M(0.522, 0), M(0.522, 1)], '#fffdf2', 2.4 * z); line(ctx, [M(0, 0.402), M(1, 0.402)], '#fffdf2', 2.4 * z); }
    if ((o.curtain ?? 1) > 0) curtain(ctx, wq, t, z, { a: o.curtain ?? 1 });
    wash(ctx, ...C.p(330, 440), 760 * z, '#ffb878', 0.1);
  }
  if (o.wall) o.wall(ctx, C);
  if ((o.box ?? 1) > 0) boxOfLight(ctx, C, t, { a: o.box ?? 1, frame: o.frame ?? 1, inside: o.inside });
  if (o.clock !== false) { const [cx0, cy, r] = S3.HALL.clock, cx = cx0 + 118; /* a little further to the right than in 3.x: over the box, and beside your head, not round it */ if (Y(cy) + r * z * 1.1 > 0) warmClock(ctx, X(cx), Y(cy), r * z, o); }
  if ((o.shaft ?? 1) > 0) K.shaft(ctx, wq, (o.patchAt ?? [BOXW[0], BOXW[0], BOXW[3], BOXW[3]]).map((p) => C.p(...p)), t, 0.8 * (o.shaft ?? 1), { n: o.dust ?? 34, col: '#ffdca0' });
  return C;
}
/** The shadow of a figure on the floor, from its feet to the foot of the wall: a = where it stands, b = where the shadow meets the wall (world of the hall) */
export function floorShadow(ctx, C, a, b, w0, w1, dark = 0.5) {
  const A = C.p(...a), B = C.p(...b), z = C.z; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= dark;
  fill(ctx, poly([[A[0] - w0 * z, A[1] + 4 * z], [A[0] + w0 * 0.6 * z, A[1] + 7 * z], [B[0] + w1 * z, B[1]], [B[0] - w1 * z, B[1]]]), grad(ctx, A[0], A[1], B[0], B[1], '#5a2f66', [0.7, '#8a4f7a'], '#a8688a')); ctx.restore();
}

// ---------- her new story: a whale that carries your house, a ladder from its roof up to the moon ----------
/** Units: 100 = height of the house. u = [whale, house, ladder, moon] 0…1, sink 0…1: everything goes down again */
export function whaleTale(ctx, x, y, s, t, [w, h, l, m], { colour = '#5a3473', light = '#fff0c2', sink = 0 } = {}) {
  ctx.save(); ctx.translate(x, y + 330 * s * E.in(sink)); ctx.scale(s, s);
  const bob = 3 * Math.sin(t * 1.5), roll = 0.022 * Math.sin(t * 1.5 + 0.9);
  if (w > 0) {
    ctx.save(); ctx.translate(120, 60 * (1 - E.back(clamp(w))) * 2.2 + bob); ctx.rotate(roll - 0.16 * (1 - clamp(w))); ctx.translate(-120, 0);
    // tail beats slowly
    const tw = 7 * Math.sin(t * 1.5 + 2.2);
    fill(ctx, blob([[-6, -34], [2, -66], [34, -88], [82, -92], [130, -80], [172, -52], [204, -40 + tw * 0.4], [222, -56 + tw], [214, -86 + tw * 1.4], [240, -74 + tw * 1.4], [264, -88 + tw * 1.4], [258, -56 + tw], [238, -34 + tw * 0.6], [204, -12], [150, 8], [80, 14], [20, 6], [0, -12]], 0.9), colour);
    fill(ctx, blob([[64, -6], [84, 2], [96, 26 + tw * 0.6], [74, 22 + tw * 0.6]], 0.9), colour);
    line(ctx, curveOpen([[-3, -22], [16, -14], [40, -18], [54, -28]], 8), light, 3.4, { a: 0.9 }); fill(ctx, circ(38, -44, 5), light);
    // the house on its back
    if (h > 0) { ctx.save(); ctx.translate(112, -86); const g = E.back(clamp(h)); ctx.scale(0.6 + 0.4 * g, g);
      fill(ctx, poly([[-32, 6], [-32, -44], [32, -44], [32, 6]]), colour); fill(ctx, poly([[-42, -40], [0, -82], [42, -40]]), colour); fill(ctx, rrect(14, -92, 11, 30, 1.5), colour);
      for (const [a, b] of [[-22, -32], [-8, -32]]) fill(ctx, rrect(a, b, 11, 13, 1), light); fill(ctx, (c) => { c.moveTo(8, 5); c.lineTo(8, -18); c.arc(16, -18, 8, Math.PI, 0); c.lineTo(24, 5); }, light);
      for (let i = 0; i < 4; i++) { const f = (t * 0.32 + i / 4) % 1; ctx.save(); ctx.globalAlpha *= 0.85 * Math.sin(Math.PI * f) * clamp(h * 2 - 1); fill(ctx, circ(20 - 34 * f + 5 * Math.sin(f * 7 + i), -96 - 44 * f, 4 + 8 * f), colour); ctx.restore(); }
      // the ladder and the moon it leads to
      if (l > 0) { const L = E.sio(clamp(l)), A = [-6, -78], B = [66, -196], at = (k, o) => [lerp(A[0], B[0], k) + o * 0.85, lerp(A[1], B[1], k) + o * 0.52]; for (const o of [-7, 7]) line(ctx, [at(0, o), at(L, o)], colour, 3.6); for (let i = 1; i < 12; i++) if (i / 12 < L) line(ctx, [at(i / 12, -7), at(i / 12, 7)], colour, 2.8);
        // she climbs
        const c = clamp((l - 0.55) / 0.45); if (c > 0) { const k = lerp(0.2, 0.34, c) + 0.03 * Math.sin(t * 1.2), [a, b] = at(k, 0), st = Math.sin(t * 4.4); ctx.save(); ctx.globalAlpha *= clamp(c * 3); ctx.translate(a - 5, b); ctx.rotate(0.2); fill(ctx, circ(3, -31, 6), colour); fill(ctx, blob([[-2, -33], [-9, -31], [-12, -22 + st], [-7, -24]], 0.9), colour); fill(ctx, blob([[-4, -25], [6, -25], [8, -10], [-6, -10]], 0.7), colour); for (const o of [-1, 1]) { line(ctx, [[2, -22], [9 + 2 * o * st, -30 - 3 * o * st]], colour, 3); line(ctx, [[o * 2.4, -11], [3 + o * 2.4, -5 + o * 1.6 * st], [1 + o * 2, 1 + 2.4 * o * st]], colour, 3.2); } ctx.restore(); } }
      if (m > 0) { const g2 = E.back(clamp(m)); ctx.save(); ctx.translate(84, -214); ctx.rotate(-0.35 + 0.04 * Math.sin(t * 0.8)); ctx.scale(g2, g2); fill(ctx, (c) => { c.arc(0, 0, 30, 0.75, Math.PI * 2 - 0.75); c.quadraticCurveTo(-13, 0, 30 * Math.cos(0.75), 30 * Math.sin(0.75)); }, colour); ctx.restore(); }
      ctx.restore(); }
    // its breath goes up
    ctx.save(); ctx.globalAlpha *= clamp(w * 2 - 1); const f = 1 + 0.08 * Math.sin(t * 3); for (const o of [-1, 1]) line(ctx, curveOpen([[30, -86], [30 + o * 3, -112 * f], [30 + o * 14, -126 * f], [30 + o * 24, -116 * f]], 8), colour, 4.4); for (let i = 0; i < 6; i++) { const q = (t * 0.9 + i / 6) % 1, o = i % 2 ? 1 : -1; fill(ctx, circ(30 + o * (6 + 26 * q), -116 - 20 * Math.sin(Math.PI * q) + 26 * q * q, 2.6 * (1 - 0.5 * q)), colour); } ctx.restore();
    ctx.restore();
  }
  // the sea: waves along the lower edge of the light
  const wv = clamp(w * 1.6), top = []; for (let i = 0; i <= 50; i++) { const X = -90 + i * 9; top.push([X, 14 - wv * (12 + 5 * Math.sin(X * 0.075 + t * 2.1) + 3 * Math.sin(X * 0.03 - t * 1.3))]); } fill(ctx, poly([...top, [370, 90], [-90, 90]]), colour);
  ctx.restore();
}

// ---------- YOU GO DOWN TO HER HEIGHT ----------
const mixJ = (a, b, w) => (a == null ? b : b == null ? a : Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], w)) : typeof a === 'number' && typeof b === 'number' ? lerp(a, b, w) : w < 0.5 ? a : b);
/** Two poses of the kit mixed joint by joint */
export const poseMix = (A, B, w) => (w <= 0 ? A : w >= 1 ? B : Object.fromEntries([...new Set([...Object.keys(A), ...Object.keys(B)])].map((k) => [k, mixJ(A[k], B[k], w)])));
/** The crouch of the kit, dressed like somebody who stands: so that the coat can go down with you in one piece */
export const lowPose = (t, o) => { const { crouch, ...J } = K.POSES.crouch(t, o); return { ...J, back: [-12.2, -29], hemB: [-14.6, -2.6], hemF: [15.4, -13.8], belly: [19.6, -22.6] }; };
/** The flat shadow of whatever draw(ctx) paints */
export const flatShade = (ctx, colour, draw, a = 1, n = 2, box = null) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; onSheet(ctx, draw, (c) => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = colour; c.fillRect(0, 0, c.canvas.width, c.canvas.height); }, n, box); ctx.restore(); }; // (in whole pixels: the library reckons 'source-in' only as far as the sheet is wide, counted from the origin)

/** You tomorrow, seen from the side, facing left: way = where you stand in the world of the hall { x, y, h }, pose, the hand with the key. Light from the left */
export function youTomorrow(ctx, C, t, { x, y, h }, { pose = 'stand', look = 0, hand = [18, -46], handF = null, keyA = 0, keys = 1, glint = 0, shade = 0.42 } = {}) {
  const [X, Y] = C.p(x, y), H = h * C.z, k = H / 100; let at = [0, 0];
  inLight(ctx, (c) => { at = K.du(c, X, Y, H, t, { pose, dir: -1, look, light: [-1, -0.4], hand, handF }).hand; }, { box: [X - 34 * k, Y - 106 * k, X + 26 * k, Y + 5 * k], shade: [X - 5 * k, Y - 60 * k, X + 20 * k, Y - 42 * k, '#7d3560', shade], rim: [Math.max(2, 0.62 * k), 0.36 * k, '#fff0bc', 0.95] });
  if (keys > 0) { const s = 0.056 * k, hx = at[0] - 1.6 * k, hy = at[1] + 1.4 * k; S3.keys3(ctx, hx, hy, s, keyA); if (glint > 0.01) { const gx = hx + 6 * s + 60 * s * Math.sin(-keyA), gy = hy + 96 * s; wash(ctx, gx, gy, 120 * s * 1.7, '#ffe6a8', 0.8 * glint); for (const r of [0.2, 0.2 + Math.PI / 2]) { const l = 92 * s * glint; line(ctx, [[gx - Math.cos(r) * l, gy - Math.sin(r) * l], [gx + Math.cos(r) * l, gy + Math.sin(r) * l]], '#fffbe8', 5 * s, { a: glint }); } } }
  return at;
}
/** The second hand jumps, and trembles after the jump */
export const secondHand = (t) => { const n = Math.floor(t), f = t - n; return (n + 1 - Math.exp(-f * 16) * Math.cos(f * 60)) / 60; };

// =====================================================================================================================
// I · BEYOND THE SHEET (6.20 to 6.25): one camera over an endless plain. Unit = width of the sheet; the sheet stands at Z = 0 and is 2.5 high, Z < 0 is towards us
// =====================================================================================================================
export const TALLH = 2.5, plainCam = ({ D, H, hz, x0 = 0, f = 1000 }) => ({ D, H, hz, x0, f, g: (X, Z, Y = 0) => { const k = f / Math.max(0.02, D + Z); return [960 + (X - x0) * k, hz + (H - Y) * k, k]; } });
export const camOver = (a, b, u) => ({ D: a.D * (b.D / a.D) ** u, H: lerp(a.H, b.H, u), hz: lerp(a.hz, b.hz, u), x0: lerp(a.x0 ?? 0, b.x0 ?? 0, u) });
const TSW = 1200, TSH = 3000;
/** The whole page, every line checked: heading, ten rows */
const tallPlate = (small) => plate(`6.20 full page ${small ? 'far' : 'near'}`, small ? 240 : TSW, small ? 600 : TSH, (x) => {
  if (small) { x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(tallPlate(false), 0, 0, 240, 600); return; }
  const w = TSW, h = TSH, r = K.prng(620); x.fillStyle = grad(x, 0, 0, 0, h, [0, '#ffe7a2'], [0.4, '#ffd98a'], [0.8, '#f4bf66'], [1, '#e9a94f']); x.fillRect(0, 0, w, h);
  speck(x, 0, h * 0.5, 230, h * 0.5, '#c98a3c', 0.5, { soft: 0.5, grain: 0.7 }); speck(x, w, h * 0.5, w - 260, h * 0.5, '#c98a3c', 0.55, { soft: 0.5, grain: 0.7 });
  for (let i = 0; i < 900; i++) { const X = r() * w, Y = r() * h, L = 14 + 60 * r(), a = r() * 3.2; line(x, curveOpen([[X, Y], [X + Math.cos(a) * L * 0.5, Y + Math.sin(a) * L * 0.5 + 6 * (r() - 0.5)], [X + Math.cos(a + 0.4) * L, Y + Math.sin(a + 0.4) * L]], 4), r() < 0.5 ? '#c78a40' : '#fff4cf', 1 + r(), { a: 0.16 + 0.16 * r() }); }
  type(x, 'EVERYTHING', 600, 262, { size: 196, col: '#1c2257', align: 'center' }); type(x, 'YOUR MIND CAN DO', 600, 402, { size: 128, col: '#1c2257', align: 'center' }); line(x, [[110, 462], [1090, 462]], '#1c2257', 6, { a: 0.6, cap: 'butt' });
  const L = [760, 650, 810, 560, 720, 640, 790, 600, 700, 740]; for (let i = 0; i < 10; i++) { const y = 610 + i * 235; K.tickbox(x, 200, y, 124, 1, { col: '#1c2257', w: 13, seed: i + 3 }); K.check(x, 202, y, 124, 1, { col: i % 3 === 2 ? '#1f5fa8' : '#1c2257' }); K.inkBar(x, 320, y, L[i], 66, 1, { col: '#1c2257', lit: '#2f3f80', seed: i + 2 }); }
});
const BR = 700;
/** The great disc, painted once; its rings are drawn on top because they move */
const bigDisc = () => plate('6.21 great disc', 1500, 1500, (x) => {
  x.translate(750, 750); const d = circ(0, 0, BR); fill(x, d, gradR(x, -110, -190, BR * 1.42, [0, '#ffffff'], [0.26, '#ecfcff'], [0.5, '#a9e9fa'], [0.74, '#5cc6e8'], [1, '#2b93c6']));
  clipTo(x, d, () => { speck(x, 520, 560, -60, -40, '#1c6fa8', 0.5, { soft: 0.4, grain: 0.75 }); speck(x, -520, -520, -120, -120, '#ffffff', 0.4); for (let i = 1; i < 9; i++) wire(x, circ(0, 0, BR * (0.12 + i * 0.105)), i % 2 ? '#ffffff' : '#2b8fc0', 2 + i * 0.5, 0.26); const r = K.prng(621); for (let i = 0; i < 90; i++) { const R = BR * (0.15 + 0.82 * r()), a = r() * TAU, l = 0.05 + 0.35 * r(); x.beginPath(); x.arc(0, 0, R, a, a + l); x.strokeStyle = r() < 0.6 ? 'rgba(255,255,255,.5)' : 'rgba(30,120,176,.45)'; x.lineWidth = 2 + 6 * r() ** 3; if (R * l > 64) x.stroke(); } }); wire(x, circ(0, 0, BR - 5), '#f2feff', 9, 0.9);
});
export function greatDisc(ctx, t, { x, y, r }, hz, a = 1, { halo = 1, spin = 1 } = {}) {
  if (a <= 0 || y - r > hz + 4) return; const k = r / BR;
  ctx.save(); ctx.globalAlpha *= a;
  if (halo > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = gradR(ctx, x, y, r * 2.4, [0, `rgba(120,220,245,${0.85 * halo})`], [0.41, `rgba(86,196,232,${0.7 * halo})`], [0.55, `rgba(52,142,206,${0.36 * halo})`], [0.78, `rgba(40,100,190,${0.12 * halo})`], [1, 'rgba(40,90,180,0)']); ctx.fillRect(-100, -100, 2120, 1280); ctx.restore(); }
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.02 * t * spin); ctx.drawImage(bigDisc(), -750 * k, -750 * k, 1500 * k, 1500 * k); ctx.restore();
  for (let i = 0; i < 3; i++) { const u = (t * 0.16 + i / 3) % 1; wire(ctx, circ(x, y, r * (1.02 + 0.55 * u)), '#c9f4ff', 2 + 3 * (1 - u), 0.42 * Math.sin(Math.PI * u) * halo); }
  ctx.restore();
}
/** Clouds, painted once: banks of round heads over a flat, misty base. dark = night cloud in front of the light; 'flat': its base is a clear, slightly hollow line that catches the light from below */
const cloudPlate = (i, dark) => plate(`6.20 cloud ${i} ${dark}`, 1400, 520, (x, w, h) => {
  const r = K.prng(630 + i * 7), [im, c] = canvas(w, h), P1 = [];
  for (let j = 0; j < 15; j++) { const u = j / 14, e = Math.sin(Math.PI * (0.06 + 0.88 * u)) ** 0.8; P1.push([110 + u * 1180, 372 - 150 * e * (0.35 + 0.65 * r()), (54 + 92 * r()) * (0.45 + 0.55 * e)]); }
  const flat = dark === 'flat', base = [[40, 384], [380, 378], [700, 374], [1020, 378], [1360, 384]]; if (flat) { c.beginPath(); poly([[0, 0], [w, 0], [w, 384], ...curveOpen(base, 8).reverse(), [0, 384]])(c); c.clip(); }
  const body = (g) => { for (const [X, Y, R] of P1) { g.moveTo(X + R, Y); g.arc(X, Y, R, 0, TAU); } g.moveTo(1240, 364); g.ellipse(700, 364, 540, 64, 0, 0, TAU); }; // the ends of the base run out to a point
  c.beginPath(); body(c); c.fillStyle = grad(c, 0, 120, 0, 430, ...(dark ? ['#4c64b8', [0.45, '#2a3a86'], '#141d58'] : ['#ffe9ba', [0.45, '#d8a5b0'], '#5a549c'])); c.fill(); c.save(); c.clip();
  for (const [X, Y, R] of [...P1].sort((m, n) => m[1] - n[1])) { c.save(); c.beginPath(); c.arc(X, Y, R, 0, TAU); c.clip(); speck(c, X - R * 0.3, Y - R, X + R * 0.1, Y - R * 0.1, dark ? '#9fd0f6' : '#fffbe6', 0.7, { soft: 0.4 }); speck(c, X + R * 0.3, Y + R * 1.05, X - R * 0.1, Y + R * 0.1, dark ? '#10184e' : '#8a5f98', 0.5, { soft: 0.4 }); c.restore(); } if (flat) { c.fillStyle = grad(c, 0, 270, 0, 384, 'rgba(18,26,86,0)', 'rgba(18,26,86,.72)'); c.fillRect(0, 270, w, 120); line(c, curveOpen(base, 8), grad(c, 60, 0, 1340, 0, 'rgba(159,226,248,0)', [0.25, 'rgba(159,226,248,.8)'], [0.75, 'rgba(159,226,248,.8)'], 'rgba(159,226,248,0)'), 9, { cap: 'butt' }); } c.restore();
  if (!flat) { c.globalCompositeOperation = 'destination-out'; c.fillStyle = grad(c, 0, 300, 0, 418, 'rgba(0,0,0,0)', [0.55, 'rgba(0,0,0,.62)'], 'rgba(0,0,0,1)'); c.fillRect(0, 300, w, 230); for (const X of [40, 1360]) { c.save(); c.translate(X, 452); c.scale(1, 0.4); c.fillStyle = gradR(c, 0, 0, 400, [0, '#000'], [0.42, 'rgba(0,0,0,.94)'], [1, 'rgba(0,0,0,0)']); c.fillRect(-400, -400, 800, 800); c.restore(); } } // and dissolve in mist, without an edge
  x.drawImage(im, 0, 0);
});
export const cloud = (ctx, i, x, y, k, a = 1, dark = true) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(cloudPlate(i % 3, dark), x - 700 * k, y - 270 * k, 1400 * k, 520 * k); ctx.restore(); };
/** The plain: night, and by lit 0…1 the light of the disc runs over it from the horizon towards us. Small hills and roads give it its size */
const FAR = Array.from({ length: 330 }, (_, i) => { const z = (i / 330) ** 1.15, c = Math.floor(rn(i * 17) * 9); return { X: (c - 4) * (0.55 + 5 * z * z) * 1.5 + (rn(i * 7 + 640) - 0.5) * (1.6 + 40 * z * z), Z: -7.2 + 62 * z * z, h: 0.045 + 0.06 * rn(i * 3 + 642), house: rn(i * 11 + 643) < 0.32, ph: rn(i) }; }).sort((p, q) => q.Z - p.Z);
const crisp = (ctx, im, x, y, w, h) => { ctx.save(); ctx.imageSmoothingEnabled = false; if (w) ctx.drawImage(im, x, y, w, h); else ctx.drawImage(im, x, y); ctx.restore(); }; // grain needs no smoothing, and without it a large plate costs a third
const landGrain = () => plate('6.20 grain of the land', 2060, 760, (x) => speck(x, 1030, 790, 1030, 60, '#0d1c58', 0.5, { soft: 0.6 }));
export function landUnder(ctx, V, lit, disc, { curve = 12, low = 1 } = {}) {
  const { hz, g } = V, edge = Array.from({ length: 25 }, (_, i) => [-60 + i * 85, hz + curve * ((i - 12) / 12) ** 2]), land = poly([...edge, [2040, 1200], [-120, 1200]]);
  fill(ctx, land, grad(ctx, 0, hz, 0, 1100, [0, '#33509c'], [0.08, '#22367e'], [0.4, '#121c56'], [1, '#090e34']));
  if (lit > 0) clipTo(ctx, land, () => {
    ctx.save(); ctx.globalAlpha *= clamp(lit * 1.4); const u = clamp(lit); ctx.fillStyle = grad(ctx, 0, hz, 0, hz + (1130 - hz) * (0.35 + 0.65 * u), [0, '#f0fdff'], [0.04, '#bdeefa'], [0.15, '#6fcdea'], [0.36, '#2f86c0'], [0.62, '#1d5a9c'], [0.85, 'rgba(26,68,138,.92)'], [1, 'rgba(22,54,122,.7)']); ctx.fillRect(-120, hz - 4, 2160, 1200);
    ctx.globalCompositeOperation = 'screen'; ctx.translate(disc.x, hz); ctx.scale(1, 0.62); ctx.fillStyle = gradR(ctx, 0, 0, 1100, [0, 'rgba(236,252,255,.95)'], [0.25, 'rgba(150,226,246,.5)'], [1, 'rgba(90,190,230,0)']); ctx.fillRect(-1100, 0, 2200, 1100); ctx.restore();
    if (low > 0) { ctx.save(); ctx.globalAlpha *= low; crisp(ctx, landGrain(), -70, Math.max(hz, 372)); ctx.restore(); }
  });
  // trees and houses, no bigger than grains, each with a shadow that runs away from the disc: they give the plain its size
  const dark = mixc('#0a1140', '#0c2358', lit), rim = mixc('#3a58a8', '#d2f4ff', lit);
  ctx.save(); ctx.strokeStyle = mixc('#0a1140', '#1a5a98', lit); ctx.lineCap = 'butt';
  for (const q of FAR) { const d = V.D + q.Z; if (d < 1.25 || Math.abs(q.X) < 0.75 && q.Z > -5 && q.Z < 0.8 || Math.abs(q.X) < 3 && q.Z > -6.3 && q.Z < -1) continue; const [x, y, k] = g(q.X, q.Z); if (x < -80 || x > 2000 || y > 1120 || y < hz + 5) continue; const h = q.h * k, m = 1 + 0.9 * h / Math.max(8, y - hz), a = clamp((y - hz) / 40) * clamp((d - 1.25) / 0.9);
    if (lit > 0.02) { ctx.globalAlpha = a * 0.7 * lit; ctx.lineWidth = Math.max(0.8, h * (q.house ? 0.75 : 0.45)); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(disc.x + (x - disc.x) * m, hz + (y - hz) * (1 + 1.5 * h / Math.max(8, y - hz))); ctx.stroke(); }
    ctx.globalAlpha = a; ctx.fillStyle = dark; ctx.beginPath(); if (q.house) { const w = h * 0.62; ctx.moveTo(x - w, y); ctx.lineTo(x - w, y - h * 0.6); ctx.lineTo(x, y - h * 1.05); ctx.lineTo(x + w, y - h * 0.6); ctx.lineTo(x + w, y); } else { ctx.ellipse(x, y - h * 0.72, h * 0.32, h * 0.58, 0, 0, TAU); } ctx.fill();
    if (h > 3) { ctx.globalAlpha = a * 0.6; ctx.strokeStyle = rim; ctx.lineWidth = Math.max(0.8, h * 0.07); ctx.beginPath(); if (q.house) { const w = h * 0.62; ctx.moveTo(x - w, y - h * 0.6); ctx.lineTo(x, y - h * 1.05); ctx.lineTo(x + w, y - h * 0.6); } else ctx.ellipse(x, y - h * 0.72, h * 0.32, h * 0.58, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.strokeStyle = mixc('#0a1140', '#1a5a98', lit); if (q.house && lit < 0.9) { ctx.globalAlpha = a * (1 - lit) * (0.6 + 0.4 * q.ph); ctx.fillStyle = '#ffd68a'; ctx.fillRect(x - h * 0.16, y - h * 0.42, h * 0.3, h * 0.26); } }
  } ctx.restore();
  line(ctx, edge, mixc('#5c84d8', '#ffffff', lit), 2 + 2 * lit, { a: 0.5 + 0.5 * lit });
}
/** The full page standing on the plain. back 0…1: the light is behind it, then it is a dark slip of paper with a bright rim */
export function fullPage(ctx, V, { back = 0, glowA = 1 } = {}) {
  const [x0, yb, k] = V.g(-0.5, 0), yt = V.g(0, 0, TALLH)[1], w = k, h = yb - yt, small = w < 260; if (yb < -10 || yt > 1200) return;
  if (glowA > 0 && back < 1) wash(ctx, x0 + w / 2, (yb + yt) / 2, Math.max(w, h * 0.5) * 1.05, '#b8792e', 0.26 * glowA * (1 - back));
  const ear = 0.13 * w, sh = poly([[x0, yt], [x0 + w - ear, yt], [x0 + w, yt + ear], [x0 + w, yb], [x0, yb]]);
  clipTo(ctx, sh, () => { ctx.imageSmoothingQuality = 'high'; ctx.drawImage(tallPlate(small), x0, yt, w, h); if (back > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= back; ctx.fillStyle = '#8f9ce0'; ctx.fillRect(x0, yt, w, h); ctx.restore(); ctx.save(); ctx.globalAlpha *= 0.74 * back; ctx.fillStyle = grad(ctx, 0, yt, 0, yb, '#26357e', '#141c56'); ctx.fillRect(x0, yt, w, h); ctx.restore(); } });
  fill(ctx, poly([[x0 + w - ear, yt], [x0 + w, yt + ear], [x0 + w - ear, yt + ear]]), mixc('#fff4cc', '#9fe4f8', back)); line(ctx, [[x0 + w - ear, yt], [x0 + w - ear, yt + ear], [x0 + w, yt + ear]], '#1c2257', Math.max(1, 0.004 * w), { a: 0.35 });
  line(ctx, [[x0, yb], [x0, yt], [x0 + w - ear, yt], [x0 + w, yt + ear], [x0 + w, yb]], mixc('#fff6d2', '#dffaff', back), Math.max(1.6, Math.min(7, 0.012 * w)), { a: 0.95 });
}
/** What the page keeps from the light: a long shadow towards us. Returns its left and right edge at a height y of the screen */
export const pageShadow = (V, disc) => { const [xl, yb] = V.g(-0.5, 0), [xr] = V.g(0.5, 0), m = (y) => (y - V.hz) / Math.max(1, yb - V.hz); return { yb, l: (y) => disc.x + (xl - disc.x) * m(y), r: (y) => disc.x + (xr - disc.x) * m(y) }; };
export function castShadow(ctx, V, disc, a, col = ['#16276a', '#0a1240']) { if (a <= 0) return; const S = pageShadow(V, disc), sh = poly([[S.l(S.yb), S.yb], [S.r(S.yb), S.yb], [S.r(1120), 1120], [S.l(1120), 1120]]); ctx.save(); ctx.globalAlpha *= a; fill(ctx, sh, grad(ctx, 0, S.yb, 0, 1100, ...col)); clipTo(ctx, sh, () => { ctx.globalAlpha *= 0.7; crisp(ctx, landGrain(), -70, 372); }); ctx.restore(); }
const WS = 300, WPAD = 30, WCAP = 0.75, wordX = (str, track) => { let x = WPAD; return [...str].map((c) => { const w = (textW(c, { size: 100 }) / 100) * WS, r = [x, x + w, c]; x += w + track * WS; return r; }); };
const wordPlate = (str, track, key, paint) => { const L = wordX(str, track), w = L[L.length - 1][1] + WPAD, h = WCAP * WS + 2 * WPAD; return plate(`6.22 word ${str} ${track} ${key}`, w, h, (x) => paint(x, L, h - WPAD, w, h)); };
const wordFill = (str, track, col, low) => wordPlate(str, track, `${col} ${low}`, (x, L, y, w, h) => { const [im, c] = canvas(w, h); for (const [a, b, ch] of L) type(c, ch, (a + b) / 2, y, { size: WS, align: 'center', col: '#fff' }); c.globalCompositeOperation = 'source-in'; c.fillStyle = low ? grad(c, 0, WPAD, 0, y, col, low) : col; c.fillRect(0, 0, w, h); x.drawImage(im, 0, 0); });
const wordEdge = (str, track, col, lw) => wordPlate(str, track, `edge ${col} ${lw}`, (x, L, y) => { x.font = `${WS}px "Instrument Serif"`; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round'; x.lineWidth = lw; x.strokeStyle = col; for (const [a, b, ch] of L) x.strokeText(ch, a, y); });
/** Lays a flat plate on the plain, row by row. q = { X middle, Z of the baseline, W width of the word, deep: height of the capitals along the ground, vy: the uprights run together this many px above the horizon, so the outer letters lean less }
 *  up = height above the ground; part = [x0, x1] of the plate */
export function layFlat(ctx, V, im, { X, Z, W, deep, vy = 0 }, up = 0, { part = null, st = 2, base = im.height - WPAD } = {}) {
  const w = im.width, h = im.height, ux = W / (w - 2 * WPAD), uz = deep / (WCAP * WS), HH = V.H - up, yAt = (z) => V.hz + (HH * V.f) / Math.max(0.05, V.D + z), y0 = Math.max(V.hz + 1, yAt(Z + base * uz)), y1 = Math.min(1130, yAt(Z - (h - base) * uz)), [a, b] = part ?? [0, w], yb = yAt(Z), top = V.hz - vy, ks = (yb - V.hz) / HH / (yb - top);
  const src = (y) => (y - V.hz < 0.5 ? 0 : base - ((HH * V.f) / (y - V.hz) - V.D - Z) / uz);
  // the rows lie exactly on the rows of pixels: so they need no overlap, and a letter that is still coming up shows no stripes
  const m = ctx.getTransform(), n = Math.max(1, Math.round(st * m.d)), row = (q) => (q - m.f) / m.d, end = Math.ceil(y1 * m.d + m.f), lap = m.b || m.c ? 0.6 : 0;
  for (let q = Math.floor(y0 * m.d + m.f); q < end; q += n) { const y = row(q), g = row(q + n), s0 = clamp(src(y), 0, h), s1 = clamp(src(g), 0, h); if (s1 - s0 < 0.01) continue; const c = (y + g) / 2, k = (c - top) * ks; ctx.drawImage(im, a, s0, b - a, s1 - s0, 960 + (X - V.x0) * ((c - V.hz) / HH) + (-W / 2 + (a - WPAD) * ux) * k, y, (b - a) * ux * k, g - y + lap); }
}
/** The shadow of the slabs on the ground, drawn out towards us, painted once */
const wordShadow = (str, track, long, col) => { const L = wordX(str, track), w = L[L.length - 1][1] + WPAD, h = WCAP * WS + 2 * WPAD, y = h - WPAD; return plate(`6.22 shadow ${str} ${long}`, w, h + long + 20, (x) => { const [im, c] = canvas(w, h + long + 20); for (let j = Math.ceil(long / 3); j >= 0; j--) { const u = (j * 3) / long; c.save(); c.translate(w / 2, u * long); c.scale(1 + 0.03 * u, 1); c.translate(-w / 2, 0); for (const [a, b, ch] of L) type(c, ch, (a + b) / 2, y, { size: WS, align: 'center', col: '#fff' }); c.restore(); } c.globalCompositeOperation = 'source-in'; c.fillStyle = col; c.fillRect(0, 0, w, h + long + 20); x.drawImage(im, 0, 0); }); };
/** A word as heavy slabs on the plain: long shadows towards us, dark sides, faces and edges in the light. show(i) 0…1 = light on letter i, a = the slabs themselves */
export function slabWord(ctx, V, str, q, { track = 0.03, th = 0.05, len = 0.5, show = () => 1, a = 1 } = {}) {
  if (a <= 0 || V.D + q.Z + q.deep < 0.2) return; const L = wordX(str, track), d = Math.max(V.D + q.Z, 1.2), px = (V.f / d) * th, N = clamp(Math.round(px / 3), 2, 8), lit = L.map((_, i) => clamp(show(i))), mean = lit.reduce((m, v) => m + v, 0) / L.length;
  ctx.save(); ctx.globalAlpha *= a;
  if (len > 0 && mean > 0.02) { ctx.save(); ctx.globalAlpha *= mean; layFlat(ctx, V, wordShadow(str, track, Math.round((len / q.deep) * WCAP * WS), '#123f82'), q, 0, { base: WCAP * WS + WPAD, st: 1.5 }); ctx.restore(); }
  const side = wordFill(str, track, '#0b2360', '#15387e'); for (let j = 0; j < N; j++) layFlat(ctx, V, side, q, (th * j) / N, { st: 1 });
  layFlat(ctx, V, wordFill(str, track, '#2f4f9e', '#22397f'), q, th, { st: 1 }); layFlat(ctx, V, wordEdge(str, track, '#6f9ae6', 5), q, th, { st: 1 });
  const A = wordFill(str, track, '#ffffff', '#d3f6ff'), B = wordEdge(str, track, '#ffffff', 7), whole = lit.every((v) => v > 0.995);
  if (whole) { layFlat(ctx, V, A, q, th, { st: 1 }); layFlat(ctx, V, B, q, th, { st: 1 }); } else L.forEach(([x0, x1], i) => { if (lit[i] < 0.01) return; ctx.save(); ctx.globalAlpha *= lit[i]; const part = [Math.max(0, x0 - 10), x1 + 10]; layFlat(ctx, V, A, q, th, { part, st: 1 }); layFlat(ctx, V, B, q, th, { part, st: 1 }); ctx.restore(); });
  ctx.restore();
}
/** A word painted on the ground, pale in the light, blue in the shadow of the page */
export function groundWord(ctx, V, str, q, { track = 0.03, a = 1, disc, show = () => 1, ink = null } = {}) {
  if (a <= 0 || V.D + q.Z + q.deep < 0.2) return; const S = pageShadow(V, disc), sh = poly([[S.l(S.yb), S.yb], [S.r(S.yb), S.yb], [S.r(1130), 1130], [S.l(1130), 1130]]), L = wordX(str, track), fat = (c, col, low) => { put(c, wordEdge(str, track, low ?? col, 9)); put(c, wordFill(str, track, col, low)); }, put = (c, im) => { if (L.every((_, i) => show(i) > 0.995)) layFlat(c, V, im, q, 0, { st: 1 }); else L.forEach(([x0, x1], i) => { const v = clamp(show(i)); if (v > 0.01) { c.save(); c.globalAlpha *= v; layFlat(c, V, im, q, 0, { part: [Math.max(0, x0 - 10), x1 + 10], st: 1 }); c.restore(); } }); };
  if (ink) { ctx.save(); ctx.globalAlpha *= a; fat(ctx, ink); ctx.restore(); return; }
  ctx.save(); ctx.globalAlpha *= a; fat(ctx, '#ffffff', '#f2fdff'); clipTo(ctx, sh, () => { ctx.save(); ctx.globalCompositeOperation = 'source-over'; fat(ctx, '#7f9fee', '#8fb0f6'); ctx.restore(); }); ctx.restore();
}

/** People in the shadow of the page: old and young, tall and small, close together. [X, Z] on the plain, h = height in widths of the page */
const FOLK = [
  { X: -0.33, Z: -2.47, h: 0.47, wear: 'slate', hair: 'short', ph: 1 }, { X: -0.15, Z: -2.38, h: 0.43, wear: 'plum', hair: 'long', ph: 2 }, { X: 0.03, Z: -2.42, h: 0.5, wear: 'indigo', hair: 'curly', ph: 5 }, { X: 0.21, Z: -2.36, h: 0.44, wear: 'slate', hair: 'round', ph: 8 }, { X: 0.37, Z: -2.44, h: 0.47, wear: 'plum', hair: 'short', ph: 4 }, { X: 0.53, Z: -2.38, h: 0.44, wear: 'indigo', hair: 'bun', ph: 11 },
  { X: -0.235, Z: -2.585, h: 0.38, wear: 'plum', hair: 'bun', ph: 3, old: true }, { X: -0.055, Z: -2.6, h: 0.28, wear: 'indigo', hair: 'pony', ph: 6, kid: true }, { X: 0.095, Z: -2.57, h: 0.22, wear: 'slate', hair: 'short', ph: 7, kid: true }, { X: 0.275, Z: -2.585, h: 0.42, wear: 'indigo', hair: 'round', ph: 9, wheel: true },
];
const CLOTHS = { indigo: [['#1f2f78', '#6fb4ee', '#111b52', '#0a1036'], ['#4a5fb4', '#ffdca6', '#2a3474', '#1b2150']], plum: [['#3a2c74', '#8fa6ee', '#201a52', '#140f38'], ['#8c5596', '#ffd3a6', '#553063', '#3a2047']], slate: [['#32447f', '#92c8f0', '#1a2858', '#10183c'], ['#77819e', '#ffe6ba', '#454b6b', '#2c3150']] };
for (const [n, [a, b]] of Object.entries(CLOTHS)) for (let i = 0; i <= 8; i++) { const m = (j) => mixc(a[j], b[j], i / 8); K.WEAR[`i6${n}${i}`] = { m: { fill: m(0), lit: m(1), shade: m(2), dark: m(3), seam: m(2) }, hem: { indigo: 30, plum: 21, slate: 40 }[n], leg: { fill: mixc('#101a4c', '#2f3566', i / 8), lit: mixc('#3a5cae', '#c79f8a', i / 8), shade: '#0a1036', dark: '#070b28' } }; }
const SKINS = Array.from({ length: 9 }, (_, i) => ['#c98a5e #ffdcaa #84503f', '#a86c4a #f2bd8a #633a34', '#dba27a #ffe6c2 #96604c', '#7d4f3c #d99c70 #4a2c2c'].map((c) => { const [f, l, s] = c.split(' '); return { fill: mixc(mixc(f, '#26397f', 0.72), f, i / 8), lit: mixc('#86c4ee', l, i / 8), shade: mixc('#141f58', s, i / 8), dark: mixc('#0d1440', s, i / 8) }; }));
const FK = 890, folkPlate = (i, w) => { const q = FOLK[i], h = q.h * FK; return plate(`6.23 person ${i} ${w}`, h * 0.96, h * 1.16, (g) => onePerson(g, q, h * 0.48, h * 1.1, h, w)); };
function onePerson(ctx, q, x, y, h, w) {
  const u = w, rim = mixc('#a8ebff', '#fff0c8', u), o = { wear: `i6${q.wear}${w * 8}`, hair: q.hair, dir: -1, look: q.old ? 0.02 : 0.12 + 0.1 * (rn(q.ph) - 0.3), ph: q.ph, kid: q.kid, light: [lerp(0.15, -0.9, u), lerp(-1, -0.25, u)], rim, rimA: 0.85, skin: SKINS[w * 8][q.ph % 4] }, wood = mixc('#16235c', '#8a5a3c', u), glint = mixc('#7fc6ee', '#ffd79a', u);
  if (q.old) { line(ctx, [[x - 0.175 * h, y - 0.45 * h], [x - 0.2 * h, y]], wood, 0.026 * h); K.person(ctx, x, y, h, 0, { ...o, hand: [17, -44], pose: (tt, oo) => { const J = K.POSES.stand(tt, oo); return { ...J, sh: [J.sh[0] + 4, J.sh[1] + 5], neck: [J.neck[0] + 7, J.neck[1] + 6.5], head: [J.head[0] + 9.5, J.head[1] + 9], back: [J.back[0] - 1.5, J.back[1] - 4] }; } }); }
  else if (q.wheel) { const s = h / 100, W = [x + 4 * s, y - 19 * s]; K.person(ctx, x + 2 * s, y - 3 * s, h * 0.96, 0, { ...o, pose: 'sit' }); wire(ctx, circ(W[0], W[1], 18 * s), wood, 3 * s); wire(ctx, circ(W[0], W[1], 18 * s), glint, 0.9 * s, 0.8); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; line(ctx, [[W[0] - Math.cos(a) * 17 * s, W[1] - Math.sin(a) * 17 * s], [W[0] + Math.cos(a) * 17 * s, W[1] + Math.sin(a) * 17 * s]], wood, 0.8 * s); } line(ctx, [[W[0] + 10 * s, W[1] - 13 * s], [W[0] + 11 * s, W[1] - 44 * s], [W[0] + 16 * s, W[1] - 46 * s]], wood, 2.6 * s); wire(ctx, circ(x - 18 * s, y - 5 * s, 5 * s), wood, 2 * s); }
  else K.person(ctx, x, y, h, 0, o);
}
const FOLKORDER = FOLK.map((_, i) => i).sort((a, b) => FOLK[b].Z - FOLK[a].Z);
/** warm(q) 0…1 per person: the light of your mirror on them. Each is painted once in the blue of the shadow and once in warm light; they sway a little and breathe */
export function folk(ctx, V, t, { warm = () => 0 } = {}) {
  for (const i of FOLKORDER) {
    const q = FOLK[i], [x, y, k] = V.g(q.X, q.Z), h = q.h * k; if (h < 5 || x < -200 || x > 2120) continue; const u = clamp(warm(q)), w0 = h * 0.96, h0 = h * 1.16;
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.007 * sway(t, q.ph, 0.4) * (q.wheel ? 0.3 : 1)); ctx.scale(1, 1 + 0.004 * breath(t, q.ph) + 0.012 * E.outC(u) * (q.kid ? 1.6 : 0.6)); if (h < 200) ctx.imageSmoothingQuality = 'high';
    if (u < 1) ctx.drawImage(folkPlate(i, 0), -h * 0.48, -h * 1.1, w0, h0); if (u > 0) { ctx.globalAlpha *= u; ctx.drawImage(folkPlate(i, 1), -h * 0.48, -h * 1.1, w0, h0); } ctx.restore();
  }
}
/** A patch of light with round corners on the plain: { X, Z: middle, w, d } in widths of the page, r = roundness 0…1, vy as in layFlat */
export const groundPatch = (V, { X, Z, w, d, r = 0.5, vy = 0 }) => {
  const R = (r * Math.min(w, d)) / 2, out = [], y0 = V.g(0, Z - d / 2)[1], top = V.hz - vy, k0 = V.g(0, Z - d / 2)[2] / (y0 - top);
  for (const [sx, sz, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= 10; i++) { const a = ((a0 + i / 10) * Math.PI) / 2, y = V.g(0, Z + sz * (d / 2 - R) + R * Math.sin(a))[1]; out.push([960 + (X - V.x0) * ((y - V.hz) / V.H) + (sx * (w / 2 - R) + R * Math.cos(a)) * k0 * (y - top), y]); } return poly(out);
};
/** The hand mirror: brass frame with round corners, glass in which the disc stands. (x, y) = middle of the glass, a = turn, hot 0…1 = it throws the light */
export function handMirror(ctx, t, x, y, s, a, hot) {
  const W = 250, H = 170, p = (u, v) => [x + (u * Math.cos(a) * 0.9 - v * Math.sin(a)) * s, y + (u * Math.sin(a) * 0.9 + v * Math.cos(a)) * s], rr = (w, h, r, du = 0) => { const o = []; for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= 10; i++) { const b = ((a0 + i / 10) * Math.PI) / 2; o.push(p(du + sx * (w / 2 - r) + r * Math.cos(b), sy * (h / 2 - r) + r * Math.sin(b))); } return poly(o); };
  const brass = { fill: '#9a5f38', lit: '#ffdf9a', shade: '#50303a', dark: '#38202e' };
  solid4(ctx, poly([p(-13, H / 2 + 14), p(13, H / 2 + 14), p(11, H / 2 + 60), p(17, H / 2 + 110), p(21, H / 2 + 262), p(-21, H / 2 + 262), p(-17, H / 2 + 110), p(-11, H / 2 + 60)]), brass, { light: [1, -0.4], w: 20 * s });
  fill(ctx, rr(W + 44, H + 44, 66, -9), '#38202e'); solid4(ctx, rr(W + 44, H + 44, 66), brass, { light: [0.7, -0.9], w: 34 * s }); wire(ctx, rr(W + 22, H + 22, 54), '#5a3636', 3 * s, 0.7); for (const u of [-1, 1]) { const [bx, by] = p(0, (u * (H + 33)) / 2); fill(ctx, circ(bx, by, 6 * s), '#ffe3a4'); }
  const g = rr(W, H, 44), A = p(0, -H / 2), B = p(0, H / 2); fill(ctx, g, grad(ctx, A[0], A[1], B[0], B[1], mixc('#12306e', '#ffe9b0', hot), [0.62, mixc('#2f76b4', '#fff6da', hot)], [0.64, mixc('#6fd0ee', '#fffdf2', hot)], mixc('#1f5a9c', '#ffd58a', hot)));
  clipTo(ctx, g, () => { const [cx, cy] = p(26, 20); clipTo(ctx, poly([p(-W, -H), p(W, -H), p(W, 22), p(-W, 22)]), () => { fill(ctx, circ(cx, cy, 78 * s), gradR(ctx, cx - 14 * s, cy - 24 * s, 100 * s, [0, '#ffffff'], [0.6, '#d9f8ff'], [1, '#6fd0ee'])); wire(ctx, circ(cx, cy, 78 * s), '#f4feff', 3 * s); }); for (const [u0, u1, al] of [[-104, -62, 0.5], [-48, -34, 0.4], [92, 104, 0.35]]) fill(ctx, poly([p(u0 + 46, -H), p(u1 + 46, -H), p(u1 - 46, H), p(u0 - 46, H)]), `rgba(255,255,255,${al})`); });
  wire(ctx, g, mixc('#0f2a5e', '#fff6d6', hot), 4 * s, 0.9); return p(20, 0);
}
/** A star of light on glass or metal: two long rays, two short ones */
export function starFlare(ctx, x, y, r, a, col = '#fffdf0') { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; for (const [R, w, an] of [[r, 0.045, 0.12], [r, 0.045, 0.12 + Math.PI / 2], [r * 0.42, 0.075, 0.12 + Math.PI / 4], [r * 0.42, 0.075, 0.12 - Math.PI / 4]]) { const c = Math.cos(an), s = Math.sin(an); for (const f of [-1, 1]) fill(ctx, poly([[x + f * c * R, y + f * s * R], [x - s * R * w, y + c * R * w], [x + s * R * w, y - c * R * w]]), grad(ctx, x, y, x + f * c * R, y + f * s * R, col, rgba(col, 0))); } fill(ctx, circ(x, y, r * 0.09), col); ctx.restore(); }
/** Dark ground right in front of the lens: two ridges with trees and a house, lit only along their upper edge. drop = px they have sunk */
export function nearRidge(ctx, t, drop, lit) {
  if (drop > 420) return; const im = plate('6.22 ridge', 1980, 420, (x) => { const R = (pts, seed) => { const c = curveOpen(pts, 12); fill(x, poly([...c, [pts[pts.length - 1][0], 440], [pts[0][0], 440]]), grad(x, 0, 60, 0, 420, '#0c1a52', '#050924')); line(x, c, '#a9eaff', 4, { a: 0.85 }); return c; };
    const tree = (X, Y, h) => { for (const [dx, dy, r] of [[0, -0.62, 0.26], [-0.14, -0.46, 0.2], [0.15, -0.44, 0.21], [0.02, -0.84, 0.17]]) { const q = circ(X + dx * h, Y + dy * h, r * h); fill(x, q, '#081343'); } for (const [dx, dy, r] of [[-0.14, -0.46, 0.2], [0.02, -0.84, 0.17], [0, -0.62, 0.26]]) { x.beginPath(); x.arc(X + dx * h, Y + dy * h, r * h, X < 990 ? -1.35 : -2.7, X < 990 ? -0.1 : -1.5); x.strokeStyle = 'rgba(180,240,255,.8)'; x.lineWidth = 3; x.stroke(); } line(x, [[X, Y - 0.3 * h], [X, Y + 8]], '#081343', 0.07 * h); };
    tree(80, 172, 150); tree(196, 206, 104); const L1 = R([[-40, 150], [120, 176], [300, 226], [470, 318], [600, 430]], 1); void L1;
    const HX = 1716, HY = 232; fill(x, poly([[HX - 46, HY + 20], [HX - 46, HY - 44], [HX, HY - 84], [HX + 46, HY - 44], [HX + 46, HY + 20]]), '#081343'); line(x, [[HX - 54, HY - 38], [HX, HY - 86], [HX + 50, HY - 42]], '#a9eaff', 4, { a: 0.85 }); fill(x, poly([[HX - 14, HY - 26], [HX + 14, HY - 26], [HX + 14, HY + 2], [HX - 14, HY + 2]]), '#ffd383'); tree(1862, 196, 176); R([[1400, 430], [1540, 316], [1690, 236], [1850, 186], [2010, 160]], 2); });
  ctx.save(); ctx.globalAlpha *= 1; ctx.drawImage(im, -30, 742 + drop + 2 * sway(t, 4, 0.3)); ctx.restore(); void lit;
}
/** The light of the mirror on the plain. knob 0…1: from a soft patch to a button with a clean edge */
export function mirrorSpot(ctx, V, spot, hot, knob, t) {
  const g = groundPatch(V, spot), [x, y] = [960 + (spot.X - V.x0) * V.g(0, spot.Z)[2], V.g(0, spot.Z)[1]], k = V.g(0, spot.Z)[2];
  ctx.save(); ctx.globalAlpha *= hot; wash(ctx, x, y - 30, spot.w * k * 0.95, '#ff9e52', 0.42, { op: 'screen', sy: 0.5 });
  for (let i = 14; i > 0; i--) { const s = (i / 14) ** 1.5; ctx.save(); ctx.globalAlpha *= 0.042 * (1 - 0.35 * knob); fill(ctx, groundPatch(V, { ...spot, w: spot.w + 0.13 * s, d: spot.d + 0.092 * s }), '#ffd189'); ctx.restore(); } // the glow round it dies away without a step
  fill(ctx, g, gradR(ctx, x - 80, y - 30, spot.w * k * 0.62, [0, '#fffdf2'], [0.6, '#fff0c8'], [1, '#ffdd98'])); clipTo(ctx, g, () => speck(ctx, x + spot.w * k * 0.5, y + 90, x + 40, y, '#f2b867', 0.35)); wire(ctx, g, '#ffffff', 3 + knob, 0.9); ctx.restore();
}
/** Your hand with the mirror, from below left; beam: the light on its way to them */
export function mirrorHand(ctx, t, x, y, { a = 0, hot = 0, to, beam = 0, flareAt = 0 } = {}) {
  const s = 1.18, gx = x + Math.sin(a) * 262 * s, gy = y - Math.cos(a) * 262 * s;
  if (beam > 0 && to) { const n = Math.hypot(to[0] - gx, to[1] - gy), dx = (to[0] - gx) / n, dy = (to[1] - gy) / n; const w0 = 44, w1 = 214; ctx.save(); ctx.globalAlpha *= beam; S4.blurred(ctx, 30, (c) => fill(c, poly([[gx + dy * w0, gy - dx * w0], [to[0] + w1, to[1] - 42], [to[0] - w1 * 0.9, to[1] + 30], [gx - dy * w0, gy + dx * w0]]), grad(c, gx, gy, to[0], to[1], 'rgba(255,238,194,.85)', [0.55, 'rgba(255,230,176,.55)'], 'rgba(255,220,156,.2)'))); ctx.restore(); } // one soft shape: no step and no stripe
  const arm = { m: K.SKIN.you, sl: K.SLEEVE.coat, light: [0.8, -0.7], flip: -1, r: -0.86, sleeveLen: 900 };
  handMirror(ctx, t, gx, gy, s, a, hot); stillHand(ctx, '6.24 hand', 'grip', x + 6, y + 6, s * 1.02, 1.3, arm);
  if (hot > 0) { ctx.save(); ctx.globalAlpha *= hot; wash(ctx, gx, gy, 360, '#ffdc96', 0.7, { op: 'screen' }); ctx.restore(); starFlare(ctx, gx + 30, gy - 20, 300 * (0.72 + 0.28 * flareAt) * (1 + 0.04 * sway(t, 9, 3)), hot * (0.55 + 0.45 * flareAt)); }
}

// =====================================================================================================================
// K · THE ENVELOPE OPENS (6.29 to 6.34): candlelight, a seal breaks, and inside stands his slate. Every question on it is a small fire, a checkmark puts it out, his sponge lights it again.
// Then the slate is the night sky and the questions are its stars
// =====================================================================================================================
const LW = 700, LH = 437, LV = 52; // half width and half height of the envelope in px, lowest point of its opening under the flap
export const LETTER = { x: 960, y: 500, r: -0.03, fix: [960, 92] };
/** Front of the envelope without its flap */
const pocket = () => plate('6.29 pocket', 1480, 960, (x) => {
  x.translate(740, 480); const sh = poly([[-LW, -LH], [-26, LV - 14], [0, LV], [26, LV - 14], [LW, -LH], [LW, LH], [-LW, LH]]);
  fill(x, sh, grad(x, -LW, LH, LW, -LH * 0.4, '#fff4d4', [0.45, '#f6dca8'], [0.8, '#d6a878'], '#a87a6a'));
  clipTo(x, sh, () => {
    speck(x, LW, LH * 0.2, 120, 0, '#8a4a54', 0.55, { soft: 0.4, grain: 0.7 }); speck(x, -LW, LH, -200, 60, '#fffdf0', 0.5, { soft: 0.4, grain: 0.6 }); const r = K.prng(629); for (let i = 0; i < 420; i++) { const X = (r() - 0.5) * 1400, Y = (r() - 0.5) * 874, a = r() * 3.1, l = 8 + 30 * r(); line(x, [[X, Y], [X + Math.cos(a) * l, Y + Math.sin(a) * l * 0.6]], r() < 0.5 ? '#b57f4c' : '#fffdf0', 1.2, { a: 0.2 }); }
    for (const s of [-1, 1]) { for (const [d, a] of [[14, 0.1], [8, 0.14], [4, 0.18]]) line(x, [[s * LW, LH + d], [s * 190, 98 + d], [0, 74 + d]], '#7a3d46', d, { a }); line(x, curveOpen([[s * LW, LH], [s * 260, 138], [s * 120, 82], [0, 74]], 10), '#94603f', 3, { a: 0.75 }); line(x, curveOpen([[s * LW, LH - 5], [s * 260, 133], [s * 120, 77], [0, 69]], 10), '#fffdf0', 2.4, { a: 0.75 }); }
    type(x, 'HIS REASON', 6, 354, { size: 166, align: 'center', track: 0.03, col: '#241a52' });
  });
  line(x, [[-LW, -LH], [-26, LV - 14], [0, LV], [26, LV - 14], [LW, -LH]], '#fffbe8', 5, { a: 0.95 }); line(x, [[LW, -LH], [LW, LH], [-LW, LH]], '#8a5a44', 4, { a: 0.7 });
});
/** The big flap: turn 0 closed … 1 thrown right back. Seen from the front its tip runs up; past half way we see its lining */
function letterFlap(ctx, turn, half) {
  const a = Math.PI * 0.985 * turn, L = LH + 40, pz = 1 / (1 - (Math.sin(a) * L) / 1900), ty = -LH + L * Math.cos(a) * pz, tw = 30 * pz, back = Math.cos(a) < 0, side = 12 * clamp((ty + LH) / 60, -1, 1), sh = poly([[-LW, -LH], [LW, -LH], [tw, ty - side], [0, ty], [-tw, ty - side]]);
  if (!back) { ctx.save(); ctx.globalAlpha *= 0.5 * lerp(1, 0.4, E.sio(seg(turn, 0.2, 0.45))) * clamp(Math.cos(a) * 6); fill(ctx, poly([[-LW + 14, -LH], [LW + 14, -LH], [16 + tw, ty + 22 + 60 * Math.sin(a)], [16 - tw, ty + 22 + 60 * Math.sin(a)]]), 'rgba(90,40,60,.55)'); ctx.restore(); }
  fill(ctx, sh, back ? grad(ctx, 0, -LH, 0, ty, '#8a5a78', '#d9a9a0') : grad(ctx, -400, ty, 300, -LH, mixc('#fff6da', '#ffffff', Math.sin(a)), mixc('#eec58c', '#ffe6b4', Math.sin(a))));
  clipTo(ctx, sh, () => { if (back) { for (let i = -9; i <= 9; i++) line(ctx, [[i * 84, -LH], [i * 84 * 0.4, ty]], '#5a3560', 5, { a: 0.4 }); } else speck(ctx, 0, ty, 0, ty - (ty + LH) * 0.5, '#c98a54', 0.6, { soft: 0.4, grain: 0.7 }); });
  line(ctx, [[-LW, -LH], [-tw, ty - side], [0, ty], [tw, ty - side], [LW, -LH]], mixc('#94643f', '#ffd9b0', E.sio(seg(-Math.cos(a), -0.18, 0.18))), 4, { a: 0.85 });
  return half?.(ctx, 0, ty - 66 * Math.cos(a) * pz, Math.cos(a) * pz, back);
}
const WAXCUT = [[-108, 14], [-62, -12], [-34, 20], [-6, -8], [24, 24], [50, 0], [78, 18], [110, -6]];
/** One half of the broken seal: side −1 upper, 1 lower */
function waxHalf(ctx, x, y, side, sy = 1, r = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(1, sy); clipTo(ctx, poly([...WAXCUT, [130, side * 130], [-130, side * 130]]), () => S3.seal(ctx, 0, 0, 92, {})); line(ctx, WAXCUT.filter(([X]) => Math.abs(X) < 104), side < 0 ? '#7a3324' : '#ffe2a0', 5, { a: 0.9 }); ctx.restore(); }
const CHIPS = Array.from({ length: 26 }, (_, i) => { const a = rn(i * 5 + 700) * TAU, v = 380 + 1150 * rn(i * 5 + 701) ** 1.4; return { a, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 420, s: 7 + 24 * rn(i * 5 + 702) ** 2, w: (rn(i * 5 + 703) - 0.5) * 16, p: Array.from({ length: 5 }, (_, j) => [Math.cos(j * 1.256 + rn(i + j) * 0.7) * (0.6 + 0.6 * rn(i * 3 + j)), Math.sin(j * 1.256 + rn(i + j) * 0.7) * (0.6 + 0.6 * rn(i * 3 + j))]), near: rn(i * 5 + 704) > 0.72 }; });
/**
 * The envelope by candlelight. crack 0…1 a line runs through the wax, T = seconds since it broke (< 0: whole), turn 0…1 the flap, z = zoom towards the opening, inside(ctx) draws what stands in it.
 */
export function openingLetter(ctx, t, { crack = 0, T = -1, turn = 0, z = 1, inside = null, shake = 0, veil = 0 } = {}) {
  const near = 1 - E.sio(seg(z, 1.6, 2.7)); // when we are through the opening, the light of the room has stayed outside
  const [fx, fy] = LETTER.fix, fl = K.flick(t, 3), R = (p) => { const c = Math.cos(LETTER.r), s = Math.sin(LETTER.r); return p.map(([a, b]) => [LETTER.x + a * c - b * s, LETTER.y + a * s + b * c]); };
  ctx.save(); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy);
  ctx.drawImage(plate('6.29 room', 2160, 1240, (x) => { fill(x, poly([[0, 0], [2160, 0], [2160, 1240], [0, 1240]]), grad(x, 200, 900, 1900, 100, '#7a3f3c', [0.3, '#4a2648'], [0.65, '#251742'], '#120c2c')); speck(x, 200, 760, 1150, 500, '#c9743e', 0.55, { soft: 0.7, grain: 0.7 }); fill(x, poly([[0, 1130], [2160, 1130], [2160, 1240], [0, 1240]]), '#1a0f2a'); }), -120, -80);
  ctx.save(); ctx.globalAlpha *= 0.16 + 0.2 * fl; wash(ctx, 170, 520, 900, '#ff9a48', 0.7, { op: 'screen' }); ctx.restore();
  ctx.save(); ctx.translate(LETTER.x + shake * 5 * Math.sin(t * 71), LETTER.y + shake * 3 * Math.sin(t * 57)); ctx.rotate(LETTER.r);
  for (let i = 14; i > 0; i--) { const d = 4.6 * i; fill(ctx, poly([[-LW + d, -LH + d * 0.6], [LW + d, -LH + d * 0.6], [LW + d, LH + d * 0.6], [-LW + d, LH + d * 0.6]]), 'rgba(14,6,30,.05)'); }
  if (turn > 0) { fill(ctx, poly([[-LW, -LH], [LW, -LH], [0, LV + 6]]), grad(ctx, 0, -LH, 0, LV, '#2a1a40', '#150d2c')); }
  ctx.restore();
  if (inside && turn > 0) clipTo(ctx, poly(R([[-LW, -LH - 90 * (1 - near)], [LW, -LH - 90 * (1 - near)], [LW, -LH], [26, LV - 14], [0, LV], [-26, LV - 14], [-LW, -LH]])), () => { inside(ctx); if (veil > 0) { ctx.save(); ctx.globalAlpha *= veil; ctx.translate(LETTER.x, LETTER.y); ctx.rotate(LETTER.r); fill(ctx, poly([[-LW, -LH - 4], [LW, -LH - 4], [0, LV + 6]]), grad(ctx, 0, -LH, 0, LV, '#2a1a40', '#150d2c')); ctx.restore(); } });
  ctx.save(); ctx.translate(LETTER.x + shake * 5 * Math.sin(t * 71), LETTER.y + shake * 3 * Math.sin(t * 57)); ctx.rotate(LETTER.r);
  if (turn > 0 && turn < 1) { ctx.save(); ctx.globalAlpha *= 0.5 * (1 - turn); fill(ctx, poly([[-LW, -LH], [LW, -LH], [0, LV]]), '#1a0f2e'); ctx.restore(); }
  ctx.drawImage(pocket(), -740, -480);
  const broke = T >= 0, kick = E.outC(clamp(T / 0.1)), light = (c) => { if (broke && T < 0.4) wash(c, 0, -31, 380 + 900 * T, '#ffd890', 0.7 * (1 - T / 0.4), { op: 'screen' }); }, lower = () => { if (broke) waxHalf(ctx, 5 * kick, -31 + 11 * kick, 1, 1, 0.1 * kick); }; // it cracks in two: the halves jump apart, the light falls on the paper behind them, the wax itself stays solid
  if (turn > 0.3) light(ctx); if (turn > 0.3) lower(); if (near > 0) { ctx.save(); ctx.globalAlpha *= near; letterFlap(ctx, turn, (c, X, Y, sy, back) => { if (turn <= 0.3) light(c); if (broke && !back && sy > 0.012) waxHalf(c, X - 4 * kick, Y - 9 * kick * sy, -1, sy, -0.07 * kick); }); ctx.restore(); }
  if (turn <= 0.3) lower(); // the lower half sticks to the pocket and lies over the tip of the flap, which is drawn out from under it
  if (!broke) { S3.seal(ctx, 0, -31, 92, { heat: 0 }); if (crack > 0) { const n = WAXCUT.length - 1, m = crack * n, pts = WAXCUT.slice(0, Math.floor(m) + 1); line(ctx, pts.map(([a, b]) => [a, b - 31]), '#5a2020', 7); line(ctx, pts.map(([a, b]) => [a + 2, b - 28]), '#ffe6a8', 3.4); } }
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= (0.1 + 0.16 * (1 - fl)) * near; ctx.fillStyle = '#4a2a5a'; ctx.fillRect(-100, -100, 2160, 1300); ctx.restore();
  if (broke && T < 1.5) { for (const c of CHIPS) { const dr = 1 - Math.exp(-T * 2.2), x = 960 + (c.vx * dr) / 1.5, y = 470 + (c.vy * dr) / 1.5 + 980 * T * T, k = c.s * (c.near ? 1 + 3.4 * T : 1), a = c.a + c.w * T; const p = poly(c.p.map(([u, v]) => [x + (u * Math.cos(a) - v * Math.sin(a)) * k, y + (u * Math.sin(a) + v * Math.cos(a)) * k * (0.55 + 0.45 * Math.cos(c.w * T))])); solid4(ctx, p, { fill: '#e08535', lit: '#ffe2a0', shade: '#8f3f28' }, { light: [-0.6, -0.6], w: k * 0.5 }); } }
  ctx.restore();
  const zz = z ** 1.5; ctx.save(); ctx.translate(fx, fy); ctx.scale(zz, zz); ctx.translate(-fx, -fy); if (near > 0) { wash(ctx, 128, 452, 1900, '#ff9a48', 0.34 * near * (0.9 + 0.1 * fl), { op: 'screen', core: 0.22 }); S2.candle(ctx, 128, 1150, 4.5, t, 1, 0); } ctx.restore();
}

// ---------- his slate from close by: three columns of six questions. K0 = px per unit of his board, middle of the picture at (-36, 381) ----------
/** While we are inside, the paper of its opening still stands in front of the lens, dark against the slate */
export function pocketFrame(ctx, z, a = 1) { if (z > 7 || a <= 0) return; const [fx, fy] = LETTER.fix; ctx.save(); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); ctx.translate(LETTER.x, LETTER.y); ctx.rotate(LETTER.r); ctx.drawImage(pocket(), -740, -480); ctx.restore(); }
const K0 = 4.7, QC = [-36, 381], FIELD = [1, 2, 3].flatMap((c) => [4, 5, 6, 7, 8, 9].map((r) => c * 17 + r));
const fieldAt = (i) => ({ u: -340 + ((i / 17) | 0) * 118, v: 609 - (i % 17) * 35 }); // the slate of 2.x: 17 questions in a column
const at0 = (u, v) => [960 + (u - QC[0]) * K0, 540 - (v - QC[1]) * K0], FQ = FIELD.map((i) => { const q = fieldAt(i); return { i, col: ((i / 17) | 0) - 1, row: (i % 17) - 4, q: at0(q.u + 70.5, q.v), box: at0(q.u + 89, q.v), sk: at0(q.u + 29, q.v) }; });
export const SLATE = FQ;
const PM = [150, 120]; // margin of the painted slate round the picture
const slatePlate = (lit) => plate(`6.30 slate ${lit}`, 1920 + 2 * PM[0], 1080 + 2 * PM[1], (x, w, h) => {
  fill(x, poly([[0, 0], [w, 0], [w, h], [0, h]]), lit ? grad(x, 0, 0, w, h, '#a07a42', [0.5, '#97743f'], '#86693f') : grad(x, 0, 0, w, h, '#112527', [0.5, '#0c1c22'], '#08131c'));
  const r = K.prng(630); for (let i = 0; i < 16; i++) { const X = r() * w, Y = r() * h, R = 240 + 300 * r(), a = r() * 0.8 - 0.4; x.save(); x.translate(X, Y); x.rotate(a); x.scale(1, 0.34); x.globalAlpha = lit ? 0.16 : 0.07; x.fillStyle = gradR(x, 0, 0, R, [0, '#e9f0d0'], [0.6, 'rgba(214,226,190,.6)'], [1, 'rgba(214,226,190,0)']); x.fillRect(-R, -R, 2 * R, 2 * R); x.restore(); }
  speck(x, 0, h * 0.5, w, h * 0.5, lit ? '#d3a456' : '#1a3636', 0.4, { soft: 1, top: 0.9 });
  const [im, c] = canvas(w, h), P = (u, v) => { const [a, b] = at0(u, v); return [a + PM[0], b + PM[1]]; }; S2.questions(c, 0, P, K0, { col: () => (lit ? '#fff3d0' : '#5d837c'), mark: () => 0, only: [...FIELD, ...FIELD.filter((i) => i % 17 === 4).map((i) => i - 1)] });
  c.globalCompositeOperation = 'destination-out'; for (const i of [...FIELD, ...FIELD.filter((k) => k % 17 === 4).map((k) => k - 1)]) { const q = fieldAt(i), [a, b] = P(q.u + 61, q.v + 15), [a1, b1] = P(q.u + 80, q.v - 15); c.fillRect(a, b, a1 - a, b1 - b); }
  x.save(); x.globalAlpha = lit ? 1 : 0.26; x.drawImage(im, 0, 0); x.restore();
});
const LITMAP = [];
/** Only the chalk on it: in the light of the candle it stands out clearly */
const slateChalk = () => plate('6.30 chalk', 1920 + 2 * PM[0], 1080 + 2 * PM[1], (x, w, h) => {
  const P = (u, v) => { const [a, b] = at0(u, v); return [a + PM[0], b + PM[1]]; }, all = [...FIELD, ...FIELD.filter((i) => i % 17 === 4).map((i) => i - 1)];
  S2.questions(x, 0, P, K0, { col: () => '#e6f2ea', mark: () => 0, only: all }); x.globalCompositeOperation = 'destination-out'; for (const i of all) { const q = fieldAt(i), [a, b] = P(q.u + 61, q.v + 15), [a1, b1] = P(q.u + 80, q.v - 15); x.fillRect(a, b, a1 - a, b1 - b); }
});
/** The slate and what the fires show of it. f(j) 0…1 = how strong fire j burns, amb = light of the candle that comes in with us, a = the slate itself */
export function slateByFire(ctx, t, f, { amb = 0, a = 1, k = K0, mid = QC } = {}) {
  if (a <= 0) return; const z = k / K0, X = (x) => 960 + (x - 960 - (mid[0] - QC[0]) * K0) * z, Y = (y) => 540 + (y - 540 + (mid[1] - QC[1]) * K0) * z, box = [X(-PM[0]), Y(-PM[1]), (1920 + 2 * PM[0]) * z, (1080 + 2 * PM[1]) * z];
  ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(slatePlate(false), ...box);
  if (!LITMAP.length) LITMAP.push(...canvas(280, 168)); const [im, m] = LITMAP; m.reset(); m.scale(1 / 8, 1 / 8); m.translate(160, 132);
  for (let j = 0; j < FQ.length; j++) { const v = f(j) * (0.74 + 0.26 * K.flick(t, j * 1.7)); if (v < 0.01) continue; const [x, y] = FQ[j].q, R = 330 * (0.75 + 0.25 * v); m.fillStyle = gradR(m, X(x) - 20, Y(y), R * z, [0, `rgba(0,0,0,${0.95 * v})`], [0.35, `rgba(0,0,0,${0.6 * v})`], [0.7, `rgba(0,0,0,${0.2 * v})`], [1, 'rgba(0,0,0,0)']); m.fillRect(X(x) - 20 - R * z, Y(y) - R * z, 2 * R * z, 2 * R * z); }
  if (amb > 0) { m.fillStyle = gradR(m, -120, 640, 1700, [0, `rgba(0,0,0,${0.98 * amb})`], [0.26, `rgba(0,0,0,${0.74 * amb})`], [0.52, `rgba(0,0,0,${0.3 * amb})`], [0.8, `rgba(0,0,0,${0.06 * amb})`], [1, 'rgba(0,0,0,0)']); m.fillRect(-160, -132, 2240, 1344); }
  onSheet(ctx, (c) => c.drawImage(slatePlate(true), ...box), (c) => { c.globalCompositeOperation = 'destination-in'; c.imageSmoothingQuality = 'low'; c.drawImage(im, -160, -132, 2240, 1344); c.globalCompositeOperation = 'source-over'; }, 5);
  if (amb > 0) { wash(ctx, -120, 640, 1500, '#ff7a34', 0.34 * amb, { op: 'screen' }); ctx.save(); ctx.globalAlpha *= 0.42 * amb; ctx.drawImage(slateChalk(), ...box); ctx.restore(); }
  ctx.restore();
}
const QM = (x, y, h) => S2.QMARK.map((p) => p.map(([a, b]) => [x + (a - 0.27) * h, y + (b - 0.5) * h]));
/** A question that burns: a small flame, and in it the mark. f 0…1; dead: how much of the cold mark is left when it is out */
export function burning(ctx, t, x, y, h, f, ph, { dead = 1, flare = 0, bare = 0 } = {}) {
  if (bare > 0) glow(ctx, x, y, h * 1.9, '#ffbe55', 0.42 * bare * f * (0.8 + 0.2 * sway(t, ph, 1.6)));
  if (f > 0.01 && bare < 1) {
    const fl = K.flick(t, ph), H = h * (1.02 + 0.36 * fl + 0.5 * flare) * f ** 0.6, w = h * (0.52 + 0.1 * sway(t, ph, 5)) * f ** 0.5, lean = h * 0.14 * sway(t, ph + 1, 3.1), by = y + h * 0.66, tongue = (s, col, a, dx = 0) => { ctx.save(); ctx.globalAlpha *= a * f * (1 - bare); fill(ctx, blob([[x + dx - w * s * 0.72, by - H * 0.3 * s], [x + dx - w * s * 0.42, by], [x + dx + w * s * 0.42, by], [x + dx + w * s * 0.72, by - H * 0.32 * s], [x + dx + w * s * 0.36 + lean * 0.5, by - H * 0.72 * s], [x + dx + lean, by - H * 1.12 * s, 1], [x + dx - w * s * 0.3 + lean * 0.3, by - H * 0.7 * s]], 0.9), col); ctx.restore(); };
    tongue(1.25, '#ff7a2c', 0.3); tongue(1, '#ff9f3a', 0.55); tongue(0.66, '#ffd070', 0.75);
    for (let i = 0; i < 4; i++) { const u = (t * (0.5 + 0.2 * rn(i + ph * 7)) + rn(i * 3 + ph * 11)) % 1; ctx.save(); ctx.globalAlpha *= f * (1 - u) * 0.9 * (1 - bare); fill(ctx, circ(x + (rn(i * 5 + ph * 3) - 0.5) * h * 0.7 + 14 * sway(t, i + ph, 2), by - H * (0.7 + 1.1 * u), 1.4 + 2 * rn(i + ph)), '#ffd98a'); ctx.restore(); }
  }
  const c = mixc('#3f6660', '#fffbe4', E.outC(f)), A = Math.max(f > 0.02 ? 1 : 0, dead * 0.45); if (A > 0.01) S2.chalk(ctx, QM(x, y, h), h * 0.12, c, A);
}
/** What rises from a question that has just gone out. T = seconds since */
export function smoke(ctx, x, y, h, T, ph) { if (T <= 0 || T > 1.5) return; const u = T / 1.5; ctx.save(); for (const [d, w, a] of [[0, 5, 0.5], [7, 3, 0.35]]) { const p = Array.from({ length: 12 }, (_, i) => { const v = i / 11; return [x + d + (10 + 26 * v) * Math.sin(v * 5 + ph + T * 3) * v, y - h * 0.3 - v * h * (0.7 + 2.4 * u)]; }); line(ctx, curveOpen(p, 4), '#b9d2d8', w * (1 + u), { a: a * (1 - u) ** 1.5 * Math.min(1, T * 8) }); } ctx.restore(); }
const TICKS = [[-0.36, 0.02], [-0.12, 0.32], [0.5, -0.52]];
/** A checkmark in chalk, written in one stroke: cold and clear. u 0…1 */
export function chalkMark(ctx, x, y, s, u, a = 1, col = '#eaf7ff', w = 0.13) { if (u <= 0 || a <= 0) return; const L1 = 0.384, L2 = 1.044, d = u * (L1 + L2), p = [TICKS[0]]; const q = (A, B, v) => [lerp(A[0], B[0], v), lerp(A[1], B[1], v)]; p.push(d < L1 ? q(TICKS[0], TICKS[1], d / L1) : TICKS[1]); if (d > L1) p.push(q(TICKS[1], TICKS[2], (d - L1) / L2)); S2.chalk(ctx, [p.map(([X, Y]) => [x + X * s, y + Y * s])], s * w, col, a); }

/** The tip of a checkmark catches the light for a moment */
export function tickGlint(ctx, x, y, s, a) { wash(ctx, x - 0.4 * s, y + 0.4 * s, 1.5 * s, '#ffe2a8', 0.5 * a, { op: 'screen' }); starFlare(ctx, x, y, s * (0.5 + 0.35 * a), Math.min(1, a)); }

// ---------- his hand with the sponge ----------
const TWEEDSLEEVE = { fill: '#7a5348', lit: '#e8b07c', shade: '#3d2838', dark: '#291a2a', seam: '#351f2e' }, HISSKIN = { fill: '#c08b70', lit: '#ffd9a6', shade: '#6f4358', dark: '#3d2640', line: '#573449', nail: '#f3cfae', cuff: '#7a5348' };
const spongePlate = () => plate('6.31 sponge', 620, 420, (x) => { x.translate(310, 210); const b = blob([[-270, -120], [-140, -150], [60, -142], [250, -128], [282, -20], [266, 120], [90, 150], [-120, 142], [-262, 126], [-286, 0]], 0.8); solid4(x, b, { fill: '#a8763f', lit: '#ffd38a', shade: '#5a3440', dark: '#3d2333' }, { light: [-0.6, -0.8], w: 90 }); clipTo(x, b, () => { const r = K.prng(6310); for (let i = 0; i < 130; i++) { const X = (r() - 0.5) * 560, Y = (r() - 0.5) * 300, s = 3 + 13 * r() ** 2; fill(x, ell(X, Y, s * 1.2, s), r() < 0.7 ? '#6b4038' : '#e2b06a'); } }); });

// ---------- he wipes himself: one arm from his shoulder to the sponge ----------
const HIM31 = { m: { fill: '#3f2c33', lit: '#b0754c', shade: '#180f20', line: '#1c1220' }, skin: { fill: '#8a5a4a', lit: '#ffc98e', shade: '#2a1a2c' }, hair: { fill: '#1d1626', lit: '#6a4a4a', shade: '#0c0914', line: '#3a2a38' } }, ARM31 = { fill: '#4a343a', lit: '#c4854f', shade: '#1b1122' }, HAND31 = { fill: '#a87660', lit: '#ffd9a6', shade: '#5c3850', dark: '#33203a', line: '#4a2c42', nail: '#e6bd9c' };
/** The outline of a sleeve that bends: joints, radii → points for K.form, which shades along the edge and so also behind a bend. The two ends stay without shading */
const tube = (J, R, k = 0.62) => {
  const S = K.spine(J, R, 9, k), m = S.length, side = (sg) => S.map((p, i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(m - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (sg * (b[1] - a[1]) * p[2]) / d, p[1] + (sg * (b[0] - a[0]) * p[2]) / d, Math.min(1, i / 3, (m - 1 - i) / 2 + 0.3)]; }).filter((q) => S.every((p) => Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.95 * p[2])); // points that a tight bend pushes into the sleeve are left out
  const A = S[0], a0 = Math.atan2(S[1][1] - A[1], S[1][0] - A[0]), cap = Array.from({ length: 7 }, (_, i) => { const a = a0 - Math.PI / 2 - (Math.PI * (i + 1)) / 8; return [A[0] + Math.cos(a) * A[2], A[1] + Math.sin(a) * A[2], 0]; });
  return [...side(1), ...side(-1).reverse(), ...cap];
};
/** The way of the sponge over the whole slate, in one go: up at his left side (never over his own shoulder, there the arm would turn over), across to the top of the right column, along the top, down the left one, back and up through the middle. u 0…1 → [x, y] */
const SPONGEWAY = (() => { const p = curveOpen([[1250, 1150], [1296, 760], [1420, 430], [1580, 218], [1440, 150], [1059, 178], [604, 214], [492, 520], [560, 836], [850, 934], [1104, 790], [1080, 486]], 14), d = [0]; for (let i = 1; i < p.length; i++) d[i] = d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return { p, d, all: d.at(-1) }; })();
export const spongeAt = (u) => { const { p, d, all } = SPONGEWAY, s = clamp(u) * all; let i = 1; while (i < d.length - 1 && d[i] < s) i++; const v = clamp((s - d[i - 1]) / (d[i] - d[i - 1])); return [lerp(p[i - 1][0], p[i][0], v), lerp(p[i - 1][1], p[i][1], v)]; };
/** One sleeve from the shoulder A over the elbow B to the wrist C, w = half its width; inner = to which side the folds of the elbow run. g 0…1 = light of the fires */
const sleeve31 = (ctx, s, g, A, B, C, w, inner) => K.form(ctx, tube([A, B, C], [w * s, 0.9 * w * s, 0.66 * w * s]), { fill: ARM31.fill, light: [-0.8, -0.6], lit: ARM31.lit, litW: 17 * s, litA: step(0.3 + 0.6 * g), shade: ARM31.shade, shadeW: 24 * s, shadeA: 0.9, rim: '#ffc574', rimW: 1.9 * s, rimA: step(0.95 * g), inside: () => { if (!inner) return; const R = 0.9 * w * s, base = Math.atan2(inner[1], inner[0]); for (const [q, l, o] of [[-0.62, 1.05, -0.3], [0.02, 1.35, 0], [0.6, 0.95, 0.34]]) { const e = [B[0] + Math.cos(base + o) * R, B[1] + Math.sin(base + o) * R], z = [e[0] - Math.cos(base + q) * R * l, e[1] - Math.sin(base + q) * R * l], c = [(e[0] + z[0]) / 2 + inner[1] * R * 0.16, (e[1] + z[1]) / 2 - inner[0] * R * 0.16]; line(ctx, curveOpen([e, c, z], 6), HIM31.m.line, 1.9 * s, { a: 0.62 }); line(ctx, curveOpen([e, c, [lerp(c[0], z[0], 0.5), lerp(c[1], z[1], 0.5)]], 6), HIM31.m.line, 3.4 * s, { a: 0.3 }); } } });
/** His right arm only hangs: painted once in the dark and once by the fire, g mixes the two */
const RIGHT31 = (g) => plate(`6.31 right sleeve ${g}`, 300, 860, (x) => { const at = (u, v) => [(u - 56) * 2.15, (v - 16) * 2.15]; sleeve31(x, 2.15, g, at(103, 60), at(124, 200), at(126, 340), 31); });
/** His back, neck and head, 100 ms a picture when painted live. So: 13 attitudes, 0 … 4 his head turns to the slate, 4 … 12 his left shoulder goes up, each painted once in the dark and once by the fire. back31 mixes the neighbours exactly */
const TURN31 = 4, UP31 = 8, AT31 = [330, 380], backPlate = (j, lit) => plate(`6.31 back ${j} ${lit}`, 660, 860, (x) => { const up = Math.max(0, j - TURN31) / UP31; S2.manBack(x, ...AT31, 2.15, 0, { ...HIM31, arms: false, raise: up, tilt: -0.05 - 0.05 * up, turn: -0.75 * Math.min(1, j / TURN31), lights: [[-1, -0.5, '#ffb95e', lit ? 1 : 0.05]] }); });
function back31(ctx, t, x, y, s, { up, turn, g, r }) {
  const k = clamp(turn) * TURN31 + clamp(up) * UP31, j = Math.min(TURN31 + UP31 - 1, Math.floor(k)), f = k - j, dy = (breath(t, 0) - breath(0, 0)) * 2.2 * 2.15;
  onSheet(ctx, (c) => { c.translate(x, y); c.rotate(r); c.scale(s / 2.15, s / 2.15); c.globalCompositeOperation = 'lighter'; for (const [i, a] of [[j, 1 - f], [j + 1, f]]) for (const [l, q] of [[0, 1 - g], [1, g]]) if (a * q > 0.002) { c.globalAlpha = a * q; c.drawImage(backPlate(i, l), -AT31[0], -AT31[1] - dy); } }, null, 0, [x - 0.17 * s * 1000, y - 0.19 * s * 1000, x + 0.17 * s * 1000, y + 0.24 * s * 1000]);
}
/**
 * Thomas Bloom from behind at the slate, brown tweed. (x, y) = as in S2.manBack, s = 2.15. sponge = [x, y] on the slate (null: his arm hangs down), up 0…1 = how high the left shoulder is, lift 0…1 = how far his head has turned to the slate, g 0…1 = light of the fires in front of him
 */
export function himWiping(ctx, t, x, y, s, { sponge = null, up = 0, g = 1, lift = 0, r = 0 } = {}) {
  const at = (u, v) => { const c = Math.cos(r), n = Math.sin(r); return [x + (u * c - v * n) * s, y + (u * n + v * c) * s]; }, b = breath(t, 0) * 2.2;
  const sleeve = (...a) => sleeve31(ctx, s, g, ...a);
  {
    const [hx, hy] = sponge ?? at(-128, 392), S = at(-98, 52 - 13 * up - b), H = 0.86, tip = 118, D = Math.hypot(hx - S[0], hy - S[1]) || 1, w0 = [(hx - S[0]) / D, (hy - S[1]) / D];
    let W = [hx - w0[0] * tip, hy - w0[1] * tip]; const d = Math.max(20, D - tip), full = 306 * s, k = clamp((1.3 * d) / full, 0.56, 1), hgt = Math.sqrt(Math.max(0, ((full * k) / 2) ** 2 - (d / 2) ** 2)), q = w0[0] * -0.8 + w0[1] * 0.6, side = [-0.8 - q * w0[0], 0.6 - q * w0[1]]; // the elbow hangs to the left and down, a folded arm looks shorter
    const el = [lerp(S[0], W[0], 0.52) + side[0] * hgt, lerp(S[1], W[1], 0.52) + side[1] * hgt], dir = Math.atan2(W[1] - el[1], W[0] - el[0]) + Math.PI / 2, a = dir > 2.36 ? dir - 2 * Math.PI : dir, lay = a * (1 - 0.34 * (1 - E.sio(clamp((Math.abs(a) - 1) / (Math.PI - 1))))); // a = where the lower arm points: 0 up, −90° left, −180° down, without a jump. The hand follows it and stays a little more upright
    W = [hx - Math.sin(lay) * tip, hy + Math.cos(lay) * tip];
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(lay * 0.7 - 0.12); ctx.scale(0.64, 0.64); ctx.save(); ctx.globalAlpha *= 0.42; fill(ctx, ell(22, 48, 330, 205), '#050d12'); ctx.restore(); ctx.drawImage(spongePlate(), -310, -210); ctx.restore();
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(lay); stillHand(ctx, '6.31 left hand', 'open', 0, 8, H, 1, { m: HAND31, light: [-0.55, -0.8], sleeve: false, spread: 0.3, flip: -1 }); ctx.restore();
    const sl = Math.hypot(...side) || 1; sleeve(S, el, W, 33, [-side[0] / sl, -side[1] / sl]); const n = [Math.cos(lay), Math.sin(lay)], cuff = (k1, w, col, a) => line(ctx, [[W[0] - n[0] * w - n[1] * k1, W[1] - n[1] * w + n[0] * k1], [W[0] + n[0] * w - n[1] * k1, W[1] + n[1] * w + n[0] * k1]], col, 1.6 * s, { a }); cuff(12 * s, 21 * s, HIM31.m.line, 0.6);
  }
  ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s / 2.15, s / 2.15); for (const [l, a] of [[0, 1], [1, step(g)]]) if (a > 0) { ctx.globalAlpha = a * ctx.globalAlpha; ctx.drawImage(RIGHT31(l), 56 * 2.15, (16 - b) * 2.15); } ctx.restore();
  back31(ctx, t, x, y, s, { up, turn: lift, g, r });
}
/** Chalk that falls from the sponge: born on its way between w0 and w1 */
export function chalkFall(ctx, t, w0, w1, way) { for (let i = 0; i < 34; i++) { const b = lerp(w0, w1, (i + rn(i * 3 + 1)) / 34), T = t - b; if (T <= 0 || T > 0.95) continue; const [x, y] = way(b); ctx.save(); ctx.globalAlpha *= 0.75 * (1 - T / 0.95) * Math.min(1, T * 12); fill(ctx, circ(x + (rn(i * 5 + 2) - 0.5) * 330 + 20 * Math.sin(i + T * 4), y + 90 * rn(i + 9) + 60 * T + 460 * T * T, 1.6 + 3.2 * rn(i * 7 + 3)), '#f3ead2'); ctx.restore(); } }

// ---------- the sky of questions ----------
const QLOW = [S2.QMARK[0].filter((_, i, a) => i % 5 === 0 || i === a.length - 1), S2.QMARK[1]];
const SKYC = [960, 400], STARS6 = (() => { const r = K.prng(6320), o = []; for (let i = 0; i < 470; i++) { const band = i < 270; let x, y; if (band) { const u = r() * 1.16 - 0.08, w = (r() + r() + r() - 1.5) * 190; x = 60 + u * 1800 + w * 0.36; y = 700 - u * 640 + w; } else { x = -40 + 2000 * r(); y = -30 + 860 * r(); } o.push({ x, y, s: 9 + 9 * r() + 27 * r() ** 5, c: r() < 0.5 ? 0 : r() < 0.55 ? 1 : 2, g: (r() * 5) | 0, r: (r() - 0.5) * 0.7, d: 0.86 + 0.28 * r() }); } return o; })();
const STARC = ['#fff3d2', '#bcd2ff', '#ffd68a'];
/** Where the eighteen fires stand when they have become the brightest stars */
export const FIRESKY = [[300, 250], [520, 118], [408, 420], [700, 300], [176, 540], [620, 566], [860, 150], [1010, 372], [826, 470], [1180, 214], [930, 636], [1130, 560], [1370, 116], [1500, 330], [1300, 420], [1690, 190], [1620, 520], [1430, 640]];
const PAGE6 = ['SMALL TALK', 'MENTAL MATH', 'TRANSLATE', 'A NEW GAME', 'WRITE A LETTER', 'COMFORT A CHILD', 'PLAN A TRIP', 'FOLD A TOWEL'], DONE6 = [1, 1, 1, 1, 1, 0, 1, 0]; // PLAN A TRIP has its mark since station 1
export const SKYROW = PAGE6.map((name, j) => { const u = j / 7, y = 128 + j * 77.5 + j * (j - 1) * 1.2; return { name, y, bx: lerp(666, 596, u), bs: lerp(42, 54, u), tx: lerp(738, 684, u), ts: lerp(52, 66, u) }; });
const SKYSHEET = [[601, 72], [1240, 72], [1334, 166], [1412, 790], [508, 790]]; // it stays in the picture although the camera comes closer
const TARGETS = (() => { const o = []; SKYROW.forEach((R, j) => { const b = R.bs / 2; for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) o.push({ x: R.bx + a * b, y: R.y + c * b, row: j, ch: null }); let x = R.tx; for (const ch of R.name) { const w = (textW(ch, { size: 100 }) / 100) * R.ts; if (ch !== ' ') o.push({ x: x + w / 2, y: R.y, row: j, ch, s: R.ts }); x += w + 0.05 * R.ts; } }); for (const [x, y] of SKYSHEET) o.push({ x, y, row: 8, ch: null }); const used = new Set(); for (const T of o) { let best = -1, bd = 1e9; STARS6.forEach((s, i) => { if (used.has(i)) return; const d = (s.x - T.x) ** 2 + 1.6 * (s.y - T.y) ** 2; if (d < bd) { bd = d; best = i; } }); used.add(best); T.star = best; } return o; })();
const TARGETOF = new Map(TARGETS.map((T) => [T.star, T]));
const skyLetters = () => plate('6.33 names', 1000, 860, (x) => { for (const T of TARGETS) if (T.ch) type(x, T.ch, T.x - 480, T.y + T.s * 0.36, { size: T.s, align: 'center', col: '#fff6dc' }); });
/** Night over the meadow with the band of the Milky Way, painted once */
const nightPlate = () => plate('6.32 night', 2060, 1180, (x) => { fill(x, poly([[0, 0], [2060, 0], [2060, 1180], [0, 1180]]), grad(x, 0, 0, 0, 1000, '#060a2a', [0.45, '#0f1c5a'], [0.8, '#24459a'], '#3f6fc0')); x.save(); x.translate(1030, 440); x.rotate(-0.35); for (const [w, h, c, a] of [[1500, 270, '#5a62c8', 0.42], [1300, 170, '#b59ad0', 0.3], [1100, 96, '#ffe3b8', 0.24]]) { x.save(); x.scale(1, h / w); x.globalAlpha = a; x.fillStyle = gradR(x, 0, 0, w, [0, c], [0.5, rgba(c, 0.5)], [1, rgba(c, 0)]); x.fillRect(-w, -w, 2 * w, 2 * w); x.restore(); } { const q = K.prng(6329); for (let i = 0; i < 34; i++) { const X = (q() - 0.5) * 2100, Y = (q() + q() - 1) * 150, R = 60 + 150 * q(), dk = i % 3 === 0; x.save(); x.translate(X, Y); x.scale(1, 0.42); x.globalAlpha = dk ? 0.3 : 0.2 + 0.1 * q(); const c = dk ? '#0e1650' : ['#ffe9c8', '#c9a6da', '#8fa6f0'][(q() * 3) | 0]; x.fillStyle = gradR(x, 0, 0, R, [0, c], [0.5, rgba(c, 0.45)], [1, rgba(c, 0)]); x.fillRect(-R, -R, 2 * R, 2 * R); x.restore(); } } x.restore(); const r = K.prng(6321); for (let i = 0; i < 900; i++) { const b = r() < 0.6, u = r(), X = b ? 40 + u * 1960 : r() * 2060, Y = b ? 800 - u * 700 + (r() + r() - 1) * 230 : r() * 900; x.globalAlpha = 0.2 + 0.6 * r(); fill(x, circ(X, Y, 0.7 + 1.3 * r() ** 3), r() < 0.6 ? '#dfe8ff' : '#ffe9c0'); } x.globalAlpha = 1; speck(x, 1030, 1000, 1030, 500, '#6f9be0', 0.35, { soft: 1 }); });
/**
 * The sky. out 0…1: from the slate to the wide sky, order 0…: seconds since the stars begin to line up (< 0: not yet), tick: { j: row, u } the one mark that is just written
 * fires(j) → { x, y, h } of the eighteen while they still burn on the slate
 */
export function questionSky(ctx, t, { out = 1, a = 1, order = -1, tick = null, lines = 1 } = {}) {
  if (a <= 0) return; const kk = 8.6 ** (1 - out), page = order >= 0;
  ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(nightPlate(), -70, -60);
  const batches = new Map(), letters = [], add = (s, x, y, h, al, dim) => { if (x < -60 || x > 1980 || y < -60 || y > 1000 || al < 0.02) return; const w = h < 14 ? 0 : h < 26 ? 1 : 2, key = `${s.c}|${s.g}|${w}|${Math.round(al * 8)}`; if (!batches.has(key)) batches.set(key, []); batches.get(key).push([x, y, h, s.r * (1 - dim)]); };
  STARS6.forEach((s, i) => {
    const m = kk ** s.d, x = SKYC[0] + (s.x - SKYC[0]) * m, y = SKYC[1] + (s.y - SKYC[1]) * m, h = s.s * m ** 0.42, T = page ? TARGETOF.get(i) : null;
    if (T) { const u = E.io(seg(order, T.row * 0.075 + 0.16 * rn(i), T.row * 0.075 + 0.16 * rn(i) + 1.05)), arc = Math.sin(Math.PI * u) * 46 * (rn(i + 9) - 0.5), X = lerp(x, T.x, u) + arc, Y = lerp(y, T.y, u) - Math.abs(arc) * 0.4; if (T.ch) { add(s, X, Y, lerp(h, T.s * 0.7, u), 1 - seg(u, 0.88, 1), u); if (u > 0.86) letters.push([T, seg(u, 0.86, 1)]); } else { add(s, X, Y, lerp(h, 13, u), 1, u); if (u > 0.9) glow(ctx, X, Y, 16, '#ffe9b0', 0.5 * seg(u, 0.9, 1)); } return; }
    const inside = page && s.x > 520 && s.x < 1400 && s.y < 790 ? 1 : 0, dim = page ? E.sio(seg(order, 0, 0.9)) : 0; add(s, x, y, h * (1 - 0.3 * dim * inside), 1 - dim * (inside ? 0.92 : 0.45), 0);
  });
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [key, L] of batches) { const [c, g, w, al] = key.split('|').map(Number); ctx.save(); ctx.globalAlpha *= (al / 8) * (0.72 + 0.28 * sway(t, g * 1.9 + c, 1.7)); ctx.strokeStyle = STARC[c]; ctx.lineWidth = [1.7, 2.6, 4.6][w]; ctx.beginPath(); for (const [x, y, h, r] of L) { const co = Math.cos(r) * h, si = Math.sin(r) * h; for (const P1 of QLOW) P1.forEach(([u, v], i) => { const X = x + (u - 0.27) * co - (v - 0.5) * si, Y = y + (u - 0.27) * si + (v - 0.5) * co; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); } ctx.stroke(); ctx.restore(); }
  if (page) {
    if (letters.length && letters.every(([, v]) => v >= 1) && letters.length === TARGETS.filter((T) => T.ch).length) ctx.drawImage(skyLetters(), 480, 0); else for (const [T, v] of letters) { ctx.save(); ctx.globalAlpha *= v; type(ctx, T.ch, T.x, T.y + T.s * 0.36, { size: T.s, align: 'center', col: mixc('#ffffff', '#fff6dc', v) }); ctx.restore(); }
    SKYROW.forEach((R, j) => { const u = E.sio(seg(order, 1.0 + j * 0.07, 1.42 + j * 0.07)) * lines; if (u <= 0) return; const b = R.bs / 2, c = [[-b, -b], [b, -b], [b, b], [-b, b], [-b, -b]].map(([x, y]) => [R.bx + x, R.y + y]); line(ctx, partOf(c, u), '#ffe7ae', 3, { a: 0.9 }); const w = DONE6[j] ? E.sio(seg(order, 1.3 + j * 0.09, 1.62 + j * 0.09)) : tick && tick.j === j ? tick.u : 0; if (w > 0) goldTick(ctx, t, R.bx, R.y, R.bs, w, tick && tick.j === j ? tick.glow ?? 0 : 0, tick && tick.j === j ? tick.fresh ?? 0 : 0); });
    const sh = E.sio(seg(order, 1.15, 2.1)) * lines; if (sh > 0) line(ctx, partOf([...SKYSHEET, SKYSHEET[0]], sh), '#cfdcff', 2, { a: 0.5 });
  }
  ctx.restore();
}
const partOf = (p, u) => { if (u >= 1) return p; const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const at = u * L[L.length - 1], o = [p[0]]; for (let i = 1; i < p.length; i++) { if (L[i] <= at) o.push(p[i]); else { const f = (at - L[i - 1]) / (L[i] - L[i - 1] || 1); o.push([lerp(p[i - 1][0], p[i][0], f), lerp(p[i - 1][1], p[i][1], f)]); break; } } return o; };
export const tickAt = (x, y, s, u) => { const p = partOf(TICKS.map(([a, b]) => [x + a * s * 1.25, y + b * s * 1.25]), u); return p[p.length - 1]; };
/** fresh 1…0: the machine has only just set it, for a moment it still has the machine's cyan */
function goldTick(ctx, t, x, y, s, u, hot = 0, fresh = 0) { const f = Math.round(fresh * 12) / 12, P3 = TICKS.map(([a, b]) => [x + a * s * 1.25, y + b * s * 1.25]), p = partOf(P3, u); if (hot > 0) glow(ctx, x, y, s * 3.2, mixc('#ffc65a', '#58c8ff', f), 0.7 * hot); line(ctx, p, mixc('#a8691e', '#1f6f9e', f), s * 0.2, { a: 0.35 }); line(ctx, p, mixc('#ffcf62', '#74dcff', f), s * 0.13); line(ctx, p, mixc('#fff4c8', '#e8fbff', f), s * 0.05); P3.forEach(([a, b], i) => { if (u > [0, 0.28, 0.98][i]) { fill(ctx, circ(a, b, s * 0.1), '#fff9e0'); } }); }
// ---------- the meadow and those who look up ----------
const turnBy = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
/** Sitting in the grass and leaning back, the face to the sky. Everything in units of the standing height, seen from the hip; lean in radians. arm 0…1: from the ground up to a star; hug: arms round the knees */
const gazePose = (lean, { arm = 0, hug = 0, coat = false } = {}) => () => {
  const B = (p) => { const [x, y] = turnBy(p, lean); return [x, y - 46]; }, near = hug ? [[14.5, -15.5], [17.6, 4]] : [[16.2, -13.4], [28.6, 3.4]], far = hug ? [[17.6, -12.6], [22, 4]] : [[19.4, -7.8], [38, 4]];
  const sh = turnBy([-1, -27.4], -lean), reach = (to, l = 0.5, out = [0, 0]) => [B([lerp(sh[0], to[0], l) + out[0], lerp(sh[1], to[1], l) + out[1]]), B(to)], ground = [-21.5, 6.6], star = [sh[0] + 20.5, sh[1] - 24.5], N = hug ? reach([18, -7], 0.5, [-1.5, 5]) : reach([lerp(ground[0], star[0], arm) + 7 * Math.sin(Math.PI * arm), lerp(ground[1], star[1], arm)], 0.52, [-2.6 * (1 - arm) + 1.6 * arm + 3 * Math.sin(Math.PI * arm), 1.5 * arm]), F = hug ? reach([20, -5], 0.5, [0, 5]) : reach([-14, 7], 0.52, [-1.6, 0]);
  return { hip: [0, -46], sh: [-1, -75], neck: [0, -79], head: [1.8, -91.4], kN: B(near[0]), aN: B(near[1]), rN: lean, kF: B(far[0]), aF: B(far[1]), rF: lean, eN: N[0], wN: N[1], eF: F[0], wF: F[1], hemF: coat ? B([13, -4]) : [12.6, -23.6], hemB: coat ? B([-9.5, 7]) : [-14.6, -24.4], back: [-9.6, -57], belly: [9, -50] };
};
/** You, your daughter in front of you, and others who came: they sit in the grass and look up. The small ones sit further away */
const GAZERS = [{ x: 1246, y: 893, h: 196, dir: -1, wear: 'd3tweed', hair: 'short', lean: 0.4, far: 1, ph: 4 }, { x: 1318, y: 896, h: 184, dir: -1, wear: 'd3lilac', hair: 'bun', lean: 0.12, hug: 1, far: 1, ph: 5 }, { x: 1806, y: 938, h: 560, dir: -1, wear: 'd3lilac', hair: 'long', lean: 0.1, hug: 1, ph: 2 }, { x: 1618, y: 962, h: 606, dir: -1, wear: 'd3tweed', hair: 'short', lean: 0.44, ph: 1 }, { x: 262, y: 936, h: 640, dir: 1, wear: 'coat', hair: 'round', lean: 0.42, you: true, ph: 0 }, { x: 420, y: 972, h: 424, dir: 1, wear: 'e6kid', hair: 'pony', kid: true, lean: 0.3, arm: true, ph: 3 }];
let GAZESHEET = null;
function gazers(ctx, t, point) {
  const [im, x] = (GAZESHEET ??= canvas(1920, 560)), Y0 = 520; x.reset(); x.translate(0, -Y0);
  for (const q of GAZERS) {
    const k = q.h / 100, lean = q.lean + 0.012 * sway(t, q.ph * 1.7, 0.8) + 0.008 * breath(t, q.ph * 1.9), look = 1 + 0.05 * sway(t, q.ph + 2, 0.5);
    x.save(); x.globalAlpha = 0.55; fill(x, ell(q.x + 8 * k * q.dir, q.y - 1.5 * k, 33 * k, 2.6 * k), '#040720'); x.restore();
    x.save(); x.translate(q.x, q.y - 7.6 * k); x.rotate(-lean * q.dir); const L0 = turnBy([0.42 * q.dir, -1], lean * q.dir);
    K.person(x, 0, 46 * k, q.h, t, { ph: q.ph, wear: q.wear, hair: q.hair, kid: q.kid, dir: q.dir, skin: q.you ? K.SKIN.night ?? K.SKIN.you : { fill: '#6a6296', lit: '#f3dccb', shade: '#2a2a62' }, pose: gazePose(lean, { arm: q.arm ? point : 0, hug: q.hug, coat: q.you }), look, light: L0, rim: '#ffedc0', rimA: q.far ? 0.8 : 1 }); x.restore();
  }
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = grad(x, 0, 620, 0, 990, 'rgba(12,20,74,.12)', 'rgba(8,12,52,.78)'); x.fillRect(0, Y0, 1920, 560); x.globalCompositeOperation = 'source-over'; ctx.drawImage(im, 0, Y0);
}
export function nightMeadow(ctx, t, { up = 1, point = 0 } = {}) {
  if (up <= 0) return; const dy = 360 * (1 - up); ctx.save();
  ctx.translate(0, dy * 0.6); ctx.drawImage(plate('6.32 far hills', 2060, 420, (x) => { const e = curveOpen([[0, 150], [300, 96], [640, 150], [1000, 176], [1360, 132], [1700, 80], [2060, 130]], 14); fill(x, poly([...e, [2060, 420], [0, 420]]), grad(x, 0, 80, 0, 340, '#1d3a86', '#0b1547')); line(x, e, '#7fa8ec', 3, { a: 0.6 }); for (let i = 0; i < 46; i++) { const u = rn(i + 40), X = u * 2060, j = Math.min(e.length - 1, Math.round(u * (e.length - 1))), Y = e[j][1], h = 14 + 30 * rn(i + 90); fill(x, ell(X, Y - h * 0.4, h * 0.42, h * 0.62), '#0e1d5a'); } speck(x, 1030, 420, 1030, 180, '#060b30', 0.5); }), -70, 712); ctx.translate(0, dy * 0.7);
  ctx.drawImage(plate('6.32 meadow', 2060, 420, (x) => { const e = curveOpen([[0, 190], [380, 130], [800, 108], [1240, 112], [1680, 128], [2060, 176]], 14); fill(x, poly([...e, [2060, 420], [0, 420]]), grad(x, 0, 100, 0, 420, '#14286c', [0.4, '#0b1648'], '#060a2a')); const r = K.prng(6322); for (let i = 0; i < 1500; i++) { const X = r() * 2060, Y = 116 + 300 * r() ** 0.8, h = 9 + 34 * (Y / 420) * r(), b = (r() - 0.5) * 16; const j = Math.min(e.length - 1, Math.round((X / 2060) * (e.length - 1))); if (Y < e[j][1]) { if (r() < 0.6) line(x, [[X, e[j][1] + 3], [X + b, e[j][1] - h * 0.8]], '#2c4fa6', 2); continue; } line(x, [[X, Y], [X + b, Y - h]], r() < 0.3 ? '#3f68c0' : '#0d1a56', 2.2, { a: 0.7 }); } }), -70, 770);
  gazers(ctx, t, point);
  ctx.drawImage(plate('6.32 near grass', 2060, 260, (x) => { const r = K.prng(6323); for (let i = 0; i < 620; i++) { const X = r() * 2060, h = 40 + 130 * r() * (0.45 + 0.55 * Math.abs(X - 1030) / 1030), b = (r() - 0.5) * 60; fill(x, poly([[X - 4, 262], [X + b * 0.4 - 1.5, 262 - h * 0.6], [X + b, 262 - h], [X + b * 0.4 + 2, 262 - h * 0.6], [X + 4, 262]]), r() < 0.2 ? '#16286c' : '#050920'); } }), -70 + 3 * sway(t, 3, 0.4), 850); ctx.restore();
}
/** A shooting star: head at h, tail along the points behind it */
export function shootingStar(ctx, pts, a, w = 9) { if (a <= 0 || pts.length < 2) return; ctx.save(); ctx.globalAlpha *= a; const n = pts.length, L = [], R1 = []; pts.forEach(([x, y], i) => { const A = pts[Math.max(0, i - 1)], B = pts[Math.min(n - 1, i + 1)], d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, q = (w * (i / (n - 1)) ** 1.4) / 2; L.push([x - ((B[1] - A[1]) / d) * q, y + ((B[0] - A[0]) / d) * q]); R1.unshift([x + ((B[1] - A[1]) / d) * q, y - ((B[0] - A[0]) / d) * q]); }); const [hx, hy] = pts[n - 1]; fill(ctx, poly([...L, ...R1]), grad(ctx, pts[0][0], pts[0][1], hx, hy, 'rgba(255,214,130,0)', [0.6, 'rgba(255,222,150,.7)'], '#fffbe8')); glow(ctx, hx, hy, 90, '#ffd98a', 0.8); starFlare(ctx, hx, hy, 74, 0.95); ctx.restore(); }

/** The one shooting star of the finale: from above right into the box of FOLD A TOWEL, there it writes the mark. COMFORT A CHILD stays empty: that is where the next picture goes. Its trace stays in the sky as a fine line. s0 … s1 flight, s2 mark written */
export const WISH = (() => { const R = SKYROW[7], [tx, ty] = tickAt(R.bx, R.y, R.bs, 0), A = [2080, -90], B = [1500, 96], C = [1010, 420]; return (u) => { const v = 1 - u, b = [v ** 3, 3 * v * v * u, 3 * v * u * u, u ** 3]; return [A[0] * b[0] + B[0] * b[1] + C[0] * b[2] + tx * b[3], A[1] * b[0] + B[1] * b[1] + C[1] * b[2] + ty * b[3]]; }; })();
export const NOTRACE = { on: false };
export function wishStar(ctx, t, s0, s1, s2, end) {
  const u = E.sio(seg(t, s0, s1)) ** 0.9, R = SKYROW[7], pts = Array.from({ length: 61 }, (_, i) => WISH((i / 60) * u)), left = 1 - 0.55 * E.sio(seg(t, s1 + 0.2, s1 + 1.1));
  if (u > 0.02 && !NOTRACE.on) line(ctx, pts, '#ffdc98', 2.6, { a: 0.62 * left });
  if (t < s1 + 0.02) { const from = Math.max(0, u - 0.34); shootingStar(ctx, Array.from({ length: 24 }, (_, i) => WISH(lerp(from, u, i / 23))), 1, 13); }
  else if (t < s2 + 0.5) { const v = E.sio(seg(t, s1, s2)), [x, y] = tickAt(R.bx, R.y, R.bs, v), a = 1 - seg(t, s2, s2 + 0.5); glow(ctx, x, y, 80, '#ffd98a', 0.8 * a); starFlare(ctx, x, y, 70 + 60 * (1 - a), a); }
}

// =====================================================================================================================
// L · THE NURSERY (6.35 to 6.37): a night light, blue depth. You sing, and the melody is five golden lines that float through the room and lie down on her as a blanket. Beside it runs a second voice in cyan
// =====================================================================================================================
const FLOOR35 = 905, BED = { x0: 1050, x1: 1722, top: 716 }, KID35 = { x: 1384, h: 404 }, YOU35 = 716, MOUTH = [YOU35 + 71, 437]; // you sit so far from the bed that the song has room for a wide arch
Object.assign(K.WEAR, { e6night: { m: { fill: '#b9a6de', lit: '#fff0d8', shade: '#5a4a92', dark: '#3b2f6c', seam: '#54458a' }, hem: 41, leg: { fill: '#8f7fc4', lit: '#d9ccf2', shade: '#463a7a', dark: '#2f2760' } } });
const nursery = () => plate('6.35 room', 2060, 1200, (x) => {
  x.translate(70, 60); fill(x, poly([[-70, -60], [1990, -60], [1990, 860], [-70, 860]]), grad(x, 1800, 640, 200, 100, '#6a4a7a', [0.28, '#3b3a80'], [0.6, '#22296a'], '#141a4c'));
  for (let i = 0; i < 24; i++) line(x, [[-60 + i * 88, -60], [-60 + i * 88, 812]], '#0f1547', 2, { a: 0.35 }); speck(x, 1810, 600, 1250, 420, '#ffb36a', 0.55, { soft: 0.7, grain: 0.7 }); speck(x, 0, 200, 700, 300, '#0b1040', 0.5, { soft: 0.8 });
  fill(x, poly([[-70, 812], [1990, 812], [1990, 1140], [-70, 1140]]), grad(x, 1800, 820, 200, 1000, '#5a3f66', [0.35, '#2b2a64'], '#11153f')); line(x, [[-70, 812], [1990, 812]], '#8a80c8', 3, { a: 0.5 }); fill(x, poly([[-70, 790], [1990, 790], [1990, 812], [-70, 812]]), '#1c2462'); for (const y of [856, 916, 1000]) line(x, [[-70, y], [1990, y]], '#0c1140', 2.5, { a: 0.5 });
  fill(x, ell(1300, 964, 560, 70), '#4b3a86'); wire(x, ell(1300, 964, 530, 62), '#8f7fd0', 4, 0.5); wire(x, ell(1300, 964, 470, 52), '#8f7fd0', 3, 0.35); // rug
  // window with the sky of questions
  const [a, b, c, d] = [1010, 96, 1350, 470]; fill(x, poly([[a - 16, b - 16], [c + 16, b - 16], [c + 16, d + 16], [a - 16, d + 16]]), '#2f3a8a'); clipTo(x, poly([[a, b], [c, b], [c, d], [a, d]]), () => { fill(x, poly([[a, b], [c, b], [c, d], [a, d]]), grad(x, 0, b, 0, d, '#0a1146', '#2c56b0')); const r = K.prng(6350); for (let i = 0; i < 46; i++) { const X = a + r() * (c - a), Y = b + r() * (d - b), h = 7 + 12 * r() ** 2; x.save(); x.strokeStyle = ['#fff3d2', '#bcd2ff', '#ffd68a'][(r() * 3) | 0]; x.globalAlpha = 0.5 + 0.5 * r(); x.lineWidth = 1.6; x.beginPath(); for (const P1 of QLOW) P1.forEach(([u, v], j) => { const px = X + (u - 0.27) * h, py = Y + (v - 0.5) * h; j ? x.lineTo(px, py) : x.moveTo(px, py); }); x.stroke(); x.restore(); } fill(x, poly([[a, d - 40], [a + 120, d - 62], [c, d - 30], [c, d], [a, d]]), '#0d1650'); });
  line(x, [[a - 16, d + 16], [c + 16, d + 16]], '#8fa0ea', 5, { a: 0.7 });
  for (const s of [-1, 1]) { const X = s < 0 ? a - 60 : c + 60; const cur = poly([[X - 62, b - 44], [X + 62, b - 44], [X + 50, d + 60], [X - 50, d + 60]]); fill(x, cur, grad(x, X - 62, 0, X + 62, 0, '#4a3f8e', [0.5, '#6a5ab0'], '#352f78')); for (let i = -1; i < 2; i++) line(x, [[X + i * 30, b - 40], [X + i * 25, d + 58]], '#2a2566', 4, { a: 0.6 }); } line(x, [[a - 140, b - 44], [c + 140, b - 44]], '#1a2058', 10);
  // shelf above you: books, a wooden boat, the place where the small disc stands
  const SY = 300; fill(x, poly([[300, SY], [690, SY], [690, SY + 14], [300, SY + 14]]), '#4d4a9a'); line(x, [[300, SY], [690, SY]], '#8f9ae8', 3, { a: 0.8 }); fill(x, poly([[300, SY + 14], [690, SY + 14], [676, SY + 30], [314, SY + 30]]), '#121848');
  let X = 318; for (const [w, h, col] of [[24, 96, '#3d4aa0'], [18, 84, '#7a5a9a'], [28, 104, '#2f5a9a'], [20, 90, '#5a4a92'], [26, 78, '#3a6a9a']]) { fill(x, poly([[X, SY], [X, SY - h], [X + w, SY - h], [X + w, SY]]), col); line(x, [[X + w, SY - h], [X + w, SY]], '#a9b6f2', 2, { a: 0.4 }); X += w + 3; } solid4(x, poly([[470, SY - 6], [478, SY - 26], [548, SY - 26], [536, SY - 6]]), { fill: '#6a4a72', lit: '#d9a08a', shade: '#33265a' }, { light: [1, -0.5], w: 8 }); fill(x, poly([[508, SY - 30], [508, SY - 92], [546, SY - 36]]), '#8f8fd0');
  // mobile over the bed: whale, moon, star
  line(x, [[1560, -60], [1560, 120]], '#6f7cc8', 2.4); line(x, [[1450, 132], [1560, 118], [1676, 136]], '#6f7cc8', 5);
});
const bedPlate = () => plate('6.35 bed', 860, 560, (x) => {
  x.translate(-BED.x0 + 90, -430); const w = { fill: '#6a5590', lit: '#f4c79a', shade: '#2c2560', dark: '#1c1a4a' }, T = BED.top;
  solid4(x, rrect(BED.x1 - 14, 540, 34, FLOOR35 - 540, 12), w, { light: [0.8, -0.6], w: 16 }); solid4(x, rrect(BED.x0 - 18, 636, 32, FLOOR35 - 636, 12), w, { light: [0.8, -0.6], w: 16 }); solid4(x, poly([[BED.x0, T + 48], [BED.x1, T + 48], [BED.x1, T + 104], [BED.x0, T + 104]]), w, { light: [0.4, -1], w: 20 });
  const m = rrect(BED.x0 + 6, T - 4, BED.x1 - BED.x0 - 20, 66, 15); solid4(x, m, { fill: '#a9a6e0', lit: '#fff1da', shade: '#4d4a98', dark: '#3a387f' }, { light: [0.5, -1], w: 26 });
  const p = blob([[1500, T + 2], [1494, T - 34], [1530, T - 62], [1640, T - 70], [1702, T - 46], [1706, T - 4], [1690, T + 6]], 0.9); solid4(x, p, { fill: '#cfc8f2', lit: '#fff6e2', shade: '#6a64b0', dark: '#4d4892' }, { light: [0.7, -0.9], w: 34 });
});
const kidPlate = () => plate('6.35 child', KID35.h * 1.3, KID35.h * 0.66, (x, w, h) => { const k = KID35.h / 100; x.translate(w / 2, h - 10); x.scale(-1, 1); x.rotate(-Math.PI / 2); K.person(x, 9.6 * k, 50 * k, KID35.h, 0, { wear: 'e6night', hair: 'pony', kid: true, skin: { fill: '#e6a878', lit: '#ffe6c0', shade: '#8a5a72' }, pose: () => ({ hip: [-1, -46], sh: [-1, -75], neck: [0, -79], head: [1.8, -91.4], kN: [-2.8, -25], aN: [-4.6, -4], rN: 0.2, kF: [-1.2, -25], aF: [-2.8, -4], rF: 0.2, eN: [6, -62], wN: [9, -52], eF: [-6, -92], wF: [-5, -98], hemF: [9, -25], hemB: [-9, -25], back: [-9.4, -56], belly: [9, -50] }), look: 0, light: [1, -0.6], rim: '#ffe2b0', rimA: 1 }); x.translate(0, 50 * k); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.fillRect(0, 0, w / 2 - 40.6 * k, h); x.restore(); /* no shoes in bed. In the turned frame the library does not erase */ const sk = { fill: '#e6a878', lit: '#ffe6c0', shade: '#8a5a72' }; for (const [fx, d] of [[6.4, 0.9], [3.6, 0]]) solid4(x, blob([[(fx - 2.6) * k, -11 * k], [(fx + 2.2) * k, -11 * k], [(fx + 2.6) * k, -7 * k], [(fx + 9.5) * k, (-5.6 + d) * k], [(fx + 10.4) * k, (-3.4 + d) * k], [(fx + 7) * k, (-2.6 + d) * k], [(fx - 1.6) * k, (-3.2 + d) * k]], 0.9), sk, { light: [1, -0.6], w: 1.6 * k }); });
/** The blanket as it lies on her: flat at the foot of the bed, then her toes, shins, hands and shoulder. In front it hangs over the edge of the mattress */
const TOP35 = curveOpen([[1056, 717], [1110, 716], [1150, 709], [1178, 668], [1197, 639], [1219, 645], [1252, 662], [1296, 665], [1336, 655], [1376, 632], [1420, 624], [1462, 629], [1498, 643], [1540, 668]], 10);
const bodyTop = (x, t = 0) => { let i = 1; while (i < TOP35.length - 1 && TOP35[i][0] < x) i++; const [a, b] = [TOP35[i - 1], TOP35[i]]; return lerp(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0] || 1))) - 7 - 3.4 * breath(t, 0.6) * Math.exp(-(((x - 1430) / 70) ** 2)); };
const HEM = (x, t) => 836 + 7 * Math.sin(x * 0.05 + 0.6) + 3.5 * Math.sin(x * 0.113) + 1.2 * sway(t, 1, 0.7);
/** A point on the blanket: v 0 = on her, 1 = lower hem */
const onCloth = (x, v, t) => lerp(bodyTop(x, t) + 5, HEM(x, t) - 9, v ** 0.9) + 5 * Math.sin(x * 0.05 + 0.6 + 1.4 * v) * v * (1 - v);
const FOLDS35 = [[1190, 668, 1150, 15], [1206, 672, 1238, 17], [1262, 690, 1286, 13], [1366, 664, 1338, 16], [1392, 660, 1406, 15], [1452, 664, 1470, 14]];
/** The blanket out of light. X1 = how far it is drawn up, wide 0…1 = warmer */
function blanket(ctx, t, X1, a, wide) {
  if (a <= 0 || X1 < 1096) return; const A = 1068, n = 46, xs = Array.from({ length: n }, (_, i) => lerp(A, X1, i / (n - 1))), T = (x) => bodyTop(x, t), yr = (v) => lerp(T(X1), HEM(X1, t), v);
  const edge = (o) => [[X1 + 3 + o, yr(0) + 5], [X1 + 15 + o, yr(0.26)], [X1 + 13 + o, yr(0.55)], [X1 + 4 + o, yr(0.82)], [X1 + 1 + o, yr(1) - 5]], sh = poly([...xs.map((x) => [x, T(x)]), ...curveOpen(edge(0), 6), ...xs.map((x) => [x, HEM(x, t)]).reverse(), [A - 3, 780]]);
  ctx.save(); ctx.globalAlpha *= a; ctx.save(); ctx.globalAlpha *= 0.4; fill(ctx, poly([...xs.map((x) => [x, HEM(x, t) - 20]), [X1 + 18, yr(0.7)], [X1 + 16, HEM(X1, t) + 8], ...xs.map((x) => [x - 4, HEM(x, t) + 13]).reverse()]), '#1a1546'); ctx.restore();
  fill(ctx, sh, grad(ctx, 0, 630, 0, 846, mixc('#f3b765', '#ffcb74', wide), [0.36, mixc('#e39c4e', '#f0ac56', wide)], [0.6, mixc('#c97c46', '#d98b4a', wide)], mixc('#a45f44', '#b56e48', wide)));
  clipTo(ctx, sh, () => {
    speck(ctx, A, 760, 1240, 720, '#7a3a50', 0.6, { soft: 0.5, grain: 0.7 }); speck(ctx, 0, 850, 0, 742, '#7c3c4c', 0.5, { soft: 0.6, grain: 0.7 }); speck(ctx, X1 + 20, 660, 1290, 720, '#fff0c0', 0.5, { soft: 0.6, grain: 0.7 });
    speckR(ctx, 1160, 704, 0, 46, '#7a3a4e', 0.75, { soft: 0.7, grain: 0.7 }); speckR(ctx, 1216, 664, 0, 40, '#fff1c4', 0.8, { soft: 0.7, grain: 0.7 }); speckR(ctx, 1300, 700, 0, 62, '#8c4a48', 0.42, { soft: 0.7, grain: 0.7, sy: 0.7 }); speckR(ctx, 1436, 646, 0, 74, '#fff1c4', 0.7, { soft: 0.7, grain: 0.7, sy: 0.6 });
    for (const [x0, y0, x1, w] of FOLDS35) { if (x0 > X1 - 8) continue; const y1 = HEM(x1, t) + 4, m = (x0 + x1) / 2 + (x1 - x0) * 0.16, ym = lerp(y0, y1, 0.55); fill(ctx, blob([[x0 - 1, y0, 1, 1], [m + 2, ym], [x1 + w * 0.5, y1, 1, 1], [x1 - w, y1, 1, 1], [m - w * 0.62, ym]], 0.9), grad(ctx, 0, y0, 0, y1, 'rgba(122,56,70,0)', [0.4, 'rgba(122,56,70,.36)'], 'rgba(104,44,68,.5)')); line(ctx, curveOpen([[x0 + 3, y0 + 14], [m + 7, ym], [x1 + w * 0.5 + 5, y1]], 7), '#ffe2a4', 3.4, { a: 0.42 }); }
    line(ctx, xs.map((x) => [x, T(x) + 3]), '#fff4d2', 6, { a: 0.75 }); line(ctx, xs.map((x) => [x, HEM(x, t) - 8]), '#ffdf9a', 4, { a: 0.5 });
  });
  // the sheet that is turned down over it, soft at her chin
  const band = poly([[X1 - 30, T(X1 - 30) - 2], [X1 - 12, T(X1 - 12) - 6], ...curveOpen([[X1 + 4, yr(0) - 3], ...edge(4).slice(1)], 6), ...curveOpen(edge(-32).map(([x, y], i) => [x + [0, 3, -2, 1, 0][i], y]).reverse(), 6)]); solid4(ctx, band, { fill: '#ece2f4', lit: '#fffaf0', shade: '#8f7cb4', dark: '#6a5a96' }, { light: [0.9, -0.55], w: 13 });
  line(ctx, curveOpen(edge(-31).map(([x, y], i) => [x + [0, 3, -2, 1, 0][i], y]), 6), '#7a3a4e', 3, { a: 0.45 }); ctx.restore();
}
const NOTE = (ctx, x, y, s, col, a, tail) => { ctx.save(); ctx.globalAlpha *= a; fill(ctx, blob(xf([[-9, 1], [-5, -6], [4, -7], [9, -1], [5, 6], [-4, 7]], { x, y, s, r: -0.35 }), 1), col); line(ctx, [[x + 7.6 * s, y - 2 * s], [x + 7.6 * s, y - 42 * s]], col, 2.6 * s); if (tail) line(ctx, curveOpen([[x + 7.6 * s, y - 42 * s], [x + 12 * s, y - 32 * s], [x + 22 * s, y - 26 * s], [x + 19 * s, y - 13 * s]], 6), col, 3.2 * s); ctx.restore(); };
/** A voice begins a little way from the lips, out of nothing, and its end fades. late: the outer lines come in later than the middle one */
const voiceFade = (ctx, col, x0, x1, soft, late) => { const L = Math.max(230, x1 - x0); return grad(ctx, x0, 0, x0 + L, 0, [0, rgba(col, 0)], [(late ? 34 : 4) / L, rgba(col, 0)], [(late ? 96 : 60) / L, rgba(col, 0.6)], [(late ? 168 : 130) / L, col], [0.8, col], [1, rgba(col, 1 - soft)]); };
const fadeEnd = (ctx, col, x0, x1, soft) => (soft <= 0.01 ? col : grad(ctx, x0, 0, x1, 0, col, [0.72, col], [1, rgba(col, 1 - soft)]));
/** A line whose width grows from its beginning: w(i) in px */
const thread = (ctx, p, w, style, a = 1) => { const n = p.length, A = [], B = []; for (let i = 0; i < n; i++) { const q = p[Math.max(0, i - 1)], r = p[Math.min(n - 1, i + 1)], d = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1, h = w(i) / 2, nx = (-(r[1] - q[1]) / d) * h, ny = ((r[0] - q[0]) / d) * h; A.push([p[i][0] + nx, p[i][1] + ny]); B.unshift([p[i][0] - nx, p[i][1] - ny]); } ctx.save(); ctx.globalAlpha *= a; fill(ctx, poly([...A, ...B]), style); ctx.restore(); };
/** Each point moved sideways by d(i): a line beside a line, also where it falls steeply */
const beside = (p, d) => p.map((q, i) => { const a = p[Math.max(0, i - 2)], b = p[Math.min(p.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = d(i); return [q[0] - ((b[1] - a[1]) / L) * k, q[1] + ((b[0] - a[0]) / L) * k]; });
/**
 * The melody. end = how far it reaches (x), lines 0…1 = the four other lines have come out from under the first, sink 0…1 = it lies down on her, wide 0…1 = broader and warmer; second 0…1 = the other voice; bend(i, n, p) may bend the first line (the way in from the sky)
 */
export function melody(ctx, t, { end = 1400, lines = 1, sink = 0, wide = 0, second = 0, a = 1, bend = null, notes = 1 } = {}) {
  const N = 96, X0 = MOUTH[0] + 26, XL = 1310, spread = E.sio(clamp(lines)), xAt = (i) => lerp(X0, end, i / N), open = (x) => E.sio(clamp((x - X0 - 14) / 150));
  const air = (x) => { const u = (x - X0) / 720; return MOUTH[1] - 6 - 168 * E.sio(clamp(u * 2.2)) + 70 * E.sio(clamp((u - 0.42) * 1.8)) - 24 * u + 13 * Math.sin(x * 0.011 - t * 1.5) * clamp(u * 4); };
  // lying down: from your lips up into an arch, over her feet and down on the blanket
  const fall = (x) => { const u = clamp((x - X0) / (XL - X0)), e = E.sio(clamp((u - 0.2) / 0.8)); return lerp(MOUTH[1] - 6, onCloth(XL, 0.5, t), e) - 96 * E.sio(clamp(u / 0.4)) * (1 - E.sio(clamp((u - 0.4) / 0.55))) + 5 * Math.sin(x * 0.02 - t * 1.6) * Math.sin(Math.PI * u); };
  const sk = (x) => E.sio(clamp(sink * 1.55 - 0.55 * clamp((end - x) / 560))), C = Array.from({ length: N + 1 }, (_, i) => { const x = xAt(i); return [x, x < XL ? fall(x) : onCloth(x, 0.5, t)]; }), half = (onCloth(XL, 1, t) - onCloth(XL, 0, t)) / 4;
  const pts = (n) => { const lie = beside(C, (i) => { const u = clamp((C[i][0] - X0) / (XL - X0)); return (n - 2) * spread * lerp(1.6, lerp(18, half, E.sio(clamp((u - 0.45) / 0.55))), open(C[i][0])); }).map((q, i) => { const x = C[i][0], v = E.sio(clamp((x - XL + 60) / 110)); return v > 0 ? [lerp(q[0], x, v), lerp(q[1], onCloth(x, lerp(0.5, n / 4, spread), t), v)] : q; });
    return lie.map((q, i) => { const x = xAt(i), k = sk(x), p = [lerp(x, q[0], k), lerp(air(x) + (n - 2) * spread * lerp(1.6, 22, open(x)), q[1], k)]; return bend ? bend(i / N, n, p) : p; }); };
  const P5 = [0, 1, 2, 3, 4].map(pts), at = (u, n) => { const f = clamp(u) * N, i = Math.min(N - 1, Math.floor(f)), p = P5[n]; return [lerp(p[i][0], p[i + 1][0], f - i), lerp(p[i][1], p[i + 1][1], f - i)]; };
  ctx.save(); ctx.globalAlpha *= a; const drawn = E.sio(seg(sink, 0.36, 1)), soft = 1 - E.sio(seg(sink, 0.5, 1)); blanket(ctx, t, lerp(1086, end, drawn), Math.min(1, drawn * 8), wide); const warm = mixc('#ffe6a4', '#ffeeb8', wide);
  if (drawn > 0.1) { const x1 = Math.min(XL + 8, lerp(1086, end, drawn) - 34); if (x1 > 1090) for (let n = 0; n < 5; n++) line(ctx, Array.from({ length: 26 }, (_, i) => { const x = lerp(1076, x1, i / 25); return [x, onCloth(x, n / 4, t)]; }), warm, 3 + 1.5 * wide, { a: 0.85 * clamp((drawn - 0.1) * 3) }); } // the same five lines are woven into it down to her feet
  if (second > 0) { // the voice of the disc: over your head, then beside yours, all the way
    const far = beside(P5[0], () => -64), over = (x) => far.reduce((b, q) => (Math.abs(q[0] - x) < Math.abs(b[0] - x) ? q : b)), way = [[634, 262], [742, 246], over(886), over(980), over(1080), over(1176), [1290, bodyTop(1290, t) - 72], [1384, bodyTop(1384, t) - 66], [1480, bodyTop(1440, t) - 74]], o0 = curveOpen(way, 12), m = Math.max(3, Math.round(lerp(4, o0.length - 1, second))), o = o0.slice(0, m + 1), to = o[m][0], g = (i) => lerp(1.6, 11.5, E.sio(clamp(i / 18)));
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.4; S4.blurred(ctx, 24, (c) => line(c, o, fadeEnd(c, '#2fb6ea', 600, to, 1), 54)); ctx.restore();
    for (let n = 0; n < 5; n++) line(ctx, beside(o, (i) => (n - 2) * g(i)), fadeEnd(ctx, '#9beaff', 600, to, 0.9), 2.8);
    for (let k = 0; k < 11; k++) { const f = ((k / 11 + t * 0.03) % 1) * (o0.length - 1), i = Math.floor(f), show = clamp((i - 14) / 8) * clamp((m - i) / 9); if (show > 0) { const L5 = beside(o0.slice(Math.max(0, i - 3), i + 5), () => ([3, 1, 2, 0, 2, 3, 1, 2, 3, 0, 2][k] - 2) * g(i)), q = L5[Math.min(3, i)], r = L5[Math.min(4, i + 1)] ?? q; NOTE(ctx, lerp(q[0], r[0], f - i), lerp(q[1], r[1], f - i), 0.66 + 0.07 * Math.sin(t * 2.3 + k * 1.7), '#dcfaff', show, k % 3 !== 1); } }
  }
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  { const s = lerp(0.4, 1, spread) * (1 + 0.25 * wide), from = Math.ceil((86 / (end - X0)) * N); ctx.globalAlpha *= 0.24 * (1 + 0.8 * wide); S4.blurred(ctx, 36 * s, (c) => line(c, P5[2].slice(from), fadeEnd(c, '#ff9a3a', X0, end, 1), 92 * s)); } ctx.restore();
  for (let n = 0; n < 5; n++) { if (n !== 2 && lines <= 0.02) continue; const W = 3 + 1.5 * wide; thread(ctx, P5[n], (i) => W * lerp(0.35, 1, clamp((xAt(i) - X0) / 190)), voiceFade(ctx, warm, X0, end, soft * 0.95, n !== 2), n === 2 ? 1 : clamp(lines * 1.6)); }
  if (notes > 0) for (let i = 0; i < 15; i++) { const u = (i / 15 + t * 0.03 * (1 - 0.55 * sink)) % 1, n = [3, 1, 2, 0, 3, 2, 4, 1, 3, 2, 0, 2, 1, 3, 2][i], [x, y] = at(u, n), show = notes * clamp(lines * 1.5 - u * 0.5) * clamp((x - X0 - 74) / 70) * clamp((end - 40 - x) / 50); if (show > 0) NOTE(ctx, x, y, (0.98 + 0.12 * Math.sin(t * 2.3 + i * 1.7)) * (1 + 0.16 * wide), '#fff8dc', show, i % 3 !== 1); }
  ctx.restore(); return P5;
}
/** The pane of her window; the way in from the sky draws the song itself (NOSONG35.on) */
export const PANE35 = [1010, 96, 1350, 470], NOSONG35 = { on: false };
/** The five lines as they lie on her at the end of the song, for the way into the next morning */
export const clothLines = (t, end) => [0, 1, 2, 3, 4].map((n) => Array.from({ length: 30 }, (_, i) => { const x = lerp(1112, end - 26, i / 29); return [x, onCloth(x, n / 4, t)]; }));
export function nightNursery(ctx, t, { mel = {}, disc = 0, hum = 1, front = (d) => d(ctx) } = {}) {
  ctx.drawImage(nursery(), -70, -60); const f = 0.94 + 0.06 * sway(t, 2, 0.8);
  for (const [X, y, k, i] of [[1450, 190, 1, 0], [1560, 214, 0.9, 1], [1676, 188, 1, 2]]) { const r = 0.12 * sway(t, i * 2, 0.6), x = X + 10 * sway(t, i * 2, 0.6); line(ctx, [[X, 132], [x, y - 22]], '#6f7cc8', 2); if (i === 0) fill(ctx, blob(xf([[-34, 0], [-14, -15], [16, -13], [30, 2], [44, -12], [46, 6], [30, 14], [-6, 17]], { x, y, s: k, r }), 0.95), '#7f92e6'); else if (i === 1) { fill(ctx, (() => { const g = circ(x, y + 10, 20); return g; })(), '#ffe2a6'); fill(ctx, circ(x + 9, y + 5, 16), '#2f3a86'); } else fill(ctx, poly(Array.from({ length: 10 }, (_, j) => { const a = -Math.PI / 2 + (j * Math.PI) / 5 + r, R = j % 2 ? 9 : 22; return [x + Math.cos(a) * R, y + 6 + Math.sin(a) * R]; })), '#ffd98c'); }
  // small disc on the shelf: asleep, then it sings along
  const D = [596, 262]; ctx.save(); if (disc > 0) glow(ctx, D[0], D[1], 200, '#38c0ee', 0.55 * disc); fill(ctx, circ(D[0], D[1], 34), gradR(ctx, D[0] - 8, D[1] - 10, 44, [0, mixc('#4a64b0', '#f2feff', disc)], [0.55, mixc('#2f4690', '#7fdcf6', disc)], [1, mixc('#1c2c6e', '#1f8fc4', disc)])); wire(ctx, circ(D[0], D[1], 22), mixc('#5f7cc4', '#ffffff', disc), 2.2, 0.8); wire(ctx, circ(D[0], D[1], 34), mixc('#6f8ad0', '#d6f8ff', disc), 2.6, 0.9); if (disc > 0) for (let i = 0; i < 2; i++) { const u = (t * 0.45 + i / 2) % 1; wire(ctx, circ(D[0], D[1], 34 + 52 * u), '#a9efff', 2.4, 0.6 * (1 - u) * disc); } ctx.restore();
  // night light at her head: a small moon on the table
  const NL = [1826, 640]; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= f; ctx.fillStyle = gradR(ctx, NL[0], NL[1], 720, [0, 'rgba(255,190,110,.72)'], [0.3, 'rgba(240,140,90,.3)'], [1, 'rgba(150,80,110,0)']); ctx.fillRect(1000, -60, 1000, 1200); ctx.restore();
  solid4(ctx, rrect(1762, 716, 150, 26, 8), { fill: '#7a5a86', lit: '#ffd9a4', shade: '#33265a', dark: '#241c4c' }, { light: [0, -1], w: 12 }); for (const x of [1782, 1884]) line(ctx, [[x, 742], [x, FLOOR35]], '#4a3a72', 13, { cap: 'butt' });
  fill(ctx, rrect(NL[0] - 20, 700, 40, 18, 6), '#5a4478'); fill(ctx, circ(NL[0], NL[1] + 12, 46), gradR(ctx, NL[0] - 10, NL[1], 60, [0, '#fffdf0'], [0.6, '#ffe6ae'], [1, '#ffc470'])); fill(ctx, circ(NL[0] + 12, NL[1] + 24, 8), 'rgba(236,170,100,.5)'); fill(ctx, circ(NL[0] - 16, NL[1] - 4, 6), 'rgba(236,170,100,.5)');
  ctx.drawImage(bedPlate(), BED.x0 - 90, 430); { const b = 1 + 0.02 * breath(t, 0.6), w = KID35.h * 1.3, h = KID35.h * 0.66; ctx.drawImage(kidPlate(), KID35.x - w / 2, BED.top + 6 - h * b + 6, w, h * b); }
  // you on the stool, head raised, swaying a little with the song
  ctx.save(); ctx.globalAlpha *= 0.5; fill(ctx, ell(YOU35 + 54, FLOOR35 + 2, 190, 16), '#080b30'); ctx.restore(); const st = { fill: '#5a4680', lit: '#e0a98c', shade: '#241e54', dark: '#17143e' }; for (const [a, b] of [[-36, -54], [40, 60]]) line(ctx, [[YOU35 + a, 716], [YOU35 + b, FLOOR35]], '#2f285e', 13); solid4(ctx, rrect(YOU35 - 70, 702, 146, 22, 10), st, { light: [0.6, -1], w: 10 });
  const s = 0.9 * hum * sway(t, 1, 1.5); K.du(ctx, YOU35 + 5 * hum * sway(t, 2, 1.5), FLOOR35, 640, t, { pose: 'sit', dir: 1, look: 0.2 + 0.07 * hum * sway(t, 3, 1.5), light: [1, -0.1], rim: '#ffd9a0', rimA: 1, hand: [23, -40 + s], handF: [25, -42 + s] }); if (!NOSONG35.on) melody(ctx, t, mel);
  // dark in front of the lens: the door we look through, toys on the floor
  front((c) => c.drawImage(plate('6.35 door', 420, 1200, (x) => { fill(x, poly([[0, 0], [176, 0], [150, 1200], [0, 1200]]), grad(x, 0, 0, 176, 0, '#060821', [0.8, '#0b0f38'], '#1a2160')); line(x, [[176, 0], [150, 1200]], '#5f70c8', 4, { a: 0.7 }); const g = (X, Y, r, c) => fill(x, circ(X, Y, r), c); g(238, 1016, 46, '#070a2a'); g(290, 1052, 30, '#070a2a'); fill(x, poly([[176, 1200], [186, 1040], [330, 1066], [340, 1200]]), '#070a2a'); x.beginPath(); x.arc(238, 1016, 46, -1.3, 0.2); x.strokeStyle = 'rgba(255,196,130,.6)'; x.lineWidth = 3; x.stroke(); g(212, 974, 16, '#070a2a'); g(266, 976, 16, '#070a2a'); }), -70, -60));
}

// =====================================================================================================================
// M · 1859 (6.38 to 6.41). First her first steps on morning boards, wet prints behind her. The prints are dots on a line, and Riemann's quill sets the last one
// =====================================================================================================================
export const LOW38 = S4.view({ x: 0, y: 0.8, z: 0, F: 1100, cx: 960, cy: 318, near: 0.3 });
const DOOR38 = { x0: -0.62, x1: 0.42, h: 2.05, z: 6.2 }, SIDE38 = 1.62;
/** Where the joints between the boards run, for the way in from the golden lines */
export const joint38 = (X, z) => { const p = LOW38.p(X, 0, z); return [p[0], p[1]]; };
const hall38 = () => plate('6.38 hall', 2060, 1200, (x) => {
  x.translate(70, 60); const V = LOW38, D = DOOR38, q = (X, Y, Z) => V.p(X, Y, Z).slice(0, 2), face = (c) => poly(c.map((p) => q(...p)));
  fill(x, poly([[-70, -60], [1990, -60], [1990, 1140], [-70, 1140]]), '#4b438f');
  for (const s of [-1, 1]) { const wall = face([[s * SIDE38, -0.1, 0.4], [s * SIDE38, -0.1, D.z], [s * SIDE38, 3, D.z], [s * SIDE38, 3, 0.4]]); fill(x, wall, grad(x, 960 + s * 1000, 0, 960 + s * 260, 0, s < 0 ? '#2c2b70' : '#34317a', [0.55, s < 0 ? '#544a99' : '#5c4f9c'], s < 0 ? '#a583b4' : '#b48db6')); const e = q(s * SIDE38, 1.1, D.z), f = q(s * SIDE38, 0.9, 2.0); clipTo(x, wall, () => { speck(x, e[0], e[1], f[0], f[1], '#ffd9c0', 0.5, { soft: 0.35, grain: 0.7 }); const n = q(s * SIDE38, 1, 1.0); speck(x, n[0], n[1], f[0], f[1], '#1f1c58', 0.6, { soft: 0.5, grain: 0.7 }); }); fill(x, face([[s * SIDE38, 0, 0.4], [s * SIDE38, 0, D.z], [s * SIDE38, 0.13, D.z], [s * SIDE38, 0.13, 0.4]]), s < 0 ? '#3b387f' : '#4a4288'); line(x, [q(s * SIDE38, 0.13, 0.4), q(s * SIDE38, 0.13, D.z)], '#d9b6d2', 2.4, { a: 0.6 }); }
  // pictures and hooks along the walls, a radiator, a small chair
  for (const [s, z0, z1, y0, y1] of [[-1, 2.0, 2.7, 1.12, 1.6], [-1, 3.2, 3.8, 1.2, 1.64], [1, 2.4, 3.1, 1.16, 1.62], [1, 3.9, 4.6, 1.2, 1.6]]) { fill(x, face([[s * SIDE38, y0, z0], [s * SIDE38, y0, z1], [s * SIDE38, y1, z1], [s * SIDE38, y1, z0]]), '#38347c'); fill(x, face([[s * SIDE38, y0 + 0.05, z0 + 0.07], [s * SIDE38, y0 + 0.05, z1 - 0.07], [s * SIDE38, y1 - 0.05, z1 - 0.07], [s * SIDE38, y1 - 0.05, z0 + 0.07]]), s < 0 ? '#8f7cba' : '#a184bb'); }
  // back wall with the open door of the bathroom, full of morning
  fill(x, face([[-SIDE38, 0, D.z], [SIDE38, 0, D.z], [SIDE38, 3, D.z], [-SIDE38, 3, D.z]]), '#8d78b8'); fill(x, face([[-SIDE38, 0, D.z], [SIDE38, 0, D.z], [SIDE38, 0.13, D.z], [-SIDE38, 0.13, D.z]]), '#6a5ca2');
  const floor = face([[-SIDE38, 0, 0.5], [SIDE38, 0, 0.5], [SIDE38, 0, D.z], [-SIDE38, 0, D.z]]); fill(x, floor, grad(x, 0, q(0, 0, D.z)[1], 0, 1140, '#b98fae', [0.18, '#94749f'], [0.5, '#62508f'], '#372f70'));
  clipTo(x, floor, () => {
    for (let i = -9; i < 9; i++) { const a = i * 0.2, b = a + 0.2, r = rn(i + 60); fill(x, face([[a, 0, 0.5], [b, 0, 0.5], [b, 0, D.z], [a, 0, D.z]]), r < 0.5 ? rgba('#2a2466', 0.05 + 0.2 * r) : rgba('#ffd8c8', 0.12 * (r - 0.4))); }
    const lit = face([[D.x0 - 0.1, 0, D.z], [D.x1 + 0.1, 0, D.z], [D.x1 + 0.72, 0, 1.0], [D.x0 - 0.52, 0, 1.0]]); clipTo(x, lit, () => { const [a, b] = [q(0, 0, D.z), q(0, 0, 1.15)]; x.fillStyle = grad(x, 0, a[1], 0, b[1], rgba('#ffe6cf', 0.8), [0.22, rgba('#f8c4b0', 0.5)], [0.6, rgba('#d995a4', 0.3)], rgba('#b87aa0', 0)); x.fillRect(-70, 0, 2060, 1140); });
    for (let i = -9; i <= 9; i++) { const X = i * 0.2, z0 = 0.62; const [a, b] = [q(X, 0, z0), q(X, 0, D.z)]; fill(x, poly([[a[0] - 3.4, a[1]], [a[0] + 3.4, a[1]], [b[0] + 0.5, b[1]], [b[0] - 0.5, b[1]]]), '#3a2d68'); for (let j = 0; j < 4; j++) { const z = 0.9 + 1.5 * j + 1.4 * rn(i * 7 + j); if (z < D.z) line(x, [q(X, 0, z), q(X + 0.2, 0, z)], '#3a2d68', 1.2 * V.p(0, 0, z)[2] / 300, { a: 0.8 }); } }
    speck(x, 960, 420, 960, 900, '#ffe2cc', 0.3, { soft: 0.4, grain: 0.8 }); speck(x, 960, 1140, 960, 720, '#241f5c', 0.75, { soft: 0.4, grain: 0.7 });
  });
  const dr = face([[D.x0, 0, D.z], [D.x1, 0, D.z], [D.x1, D.h, D.z], [D.x0, D.h, D.z]]); wire(x, dr, '#d9bfe0', 13, 1); const [a, b] = [q(D.x0, D.h, D.z), q(D.x1, 0, D.z)]; fill(x, dr, grad(x, 0, a[1], 0, b[1], '#fff6e6', [0.6, '#ffe2c4'], '#ffcfae')); // the tub behind it
  clipTo(x, dr, () => { fill(x, poly([[a[0], b[1] - 74], [b[0], b[1] - 74], [b[0], b[1]], [a[0], b[1]]]), '#f3b9a6'); fill(x, rrect(a[0] + 26, b[1] - 92, 150, 60, 18), '#fff9ef'); fill(x, rrect(a[0] + 18, b[1] - 98, 166, 13, 6), '#ffffff'); });
  wash(x, (a[0] + b[0]) / 2, 330, 640, '#e8a690', 0.42, { op: 'screen' }); wash(x, (a[0] + b[0]) / 2, 320, 330, '#ffdcb8', 0.5, { op: 'screen' });
  x.fillStyle = grad(x, 0, 760, 0, 1140, rgba('#1a1750', 0), rgba('#1a1750', 0.8)); x.fillRect(-70, 760, 2060, 380);
});
/** One wet bare foot on the boards. s -1 left, 1 right; seen in the plane of the floor. Returns outline of the sole and the five toes on the screen */
const SOLE38 = [[-0.3, -0.96], [-0.5, -0.5], [-0.42, 0.06], [-0.5, 0.42], [-0.44, 0.66], [0, 0.76], [0.4, 0.62], [0.5, 0.3], [0.3, -0.1], [0.32, -0.6], [0.16, -0.98]];
const TOES38 = [[-0.42, 0.93, 0.17], [-0.12, 1.06, 0.135], [0.12, 1.04, 0.12], [0.32, 0.94, 0.11], [0.48, 0.78, 0.095]];
export function footprint(V, X, Z, side, turn = 0, L = 0.088) { // toes point towards us (small z)
  const c = Math.cos(turn), s = Math.sin(turn), P1 = ([u, v]) => { const a = u * side * L * 0.92, b = v * L; return V.p(X + a * c + b * s, 0, Z - b * c + a * s); };
  return { sole: curveClosed(SOLE38.map(P1).map((p) => [p[0], p[1]])), toes: TOES38.map(([u, v, r]) => { const p = P1([u, v]), e = P1([u, v + r]), w = P1([u + r, v]); return [p[0], p[1], Math.abs(w[0] - p[0]) / 0.92, Math.abs(e[1] - p[1])]; }), at: P1([0, 0]) };
}
const curveClosed = (p) => K.curve(p.map(([x, y]) => [x, y, 1, 0]), 1, 7).map(([x, y]) => [x, y]);
export function wetPrint(ctx, t, F, a, i = 0) { if (a <= 0) return; const [x, y, k] = F.at, w = k * 0.088; ctx.save(); ctx.globalAlpha *= a; wash(ctx, x, y, w * 2.4, '#ffc890', 0.3 * a, { op: 'screen', sy: 0.45 }); const sole = poly(F.sole), g = grad(ctx, 0, y - w * 0.7, 0, y + w * 0.7, '#ffffff', [0.5, '#fff0d0'], '#ffcf98'); wire(ctx, sole, '#4f3a7c', Math.max(2.4, w * 0.13), 0.55); for (const [tx, ty, rx, ry] of F.toes) wire(ctx, ell(tx, ty, rx, ry), '#4f3a7c', Math.max(1.6, w * 0.08), 0.5); fill(ctx, sole, g); for (const [tx, ty, rx, ry] of F.toes) fill(ctx, ell(tx, ty, rx, ry), '#fff3dc'); const s = 0.5 + 0.5 * sway(t, i * 1.7, 2.1), X = F.sole.map((p) => p[0]), Y = F.sole.map((p) => p[1]), x0 = Math.min(...X), y0 = Math.min(...Y), W = Math.max(...X) - x0, H = Math.max(...Y) - y0; clipTo(ctx, sole, () => line(ctx, [[x0 + 0.2 * W, y0 + 0.24 * H], [x0 + 0.42 * W, y0 + 0.2 * H]], '#ffffff', H * 0.1, { a: 0.4 + 0.6 * s })); ctx.restore(); }

const BABYSKIN = { fill: '#d8957a', lit: '#fff0d6', shade: '#8a5576', dark: '#5d3a66' }, ONESIE = { fill: '#d8695f', lit: '#ffd9b4', shade: '#93406a', dark: '#6a2f5c' };
/** One year old, on her feet, towards us, looking down at what they do. feet = [[x, y], [x, y]] on the screen relative to (x, y); r = she sways, look 0…1 = she lifts her head */
export function toddler(ctx, x, y, h, t, { feet, r = 0, look = 0, arms = 0 }) {
  const k = h / 100, up = [Math.sin(r), -Math.cos(r)], P1 = (p, by = 1) => p.map((q) => { const a = r * by, c = Math.cos(a), s = Math.sin(a); return [x + (q[0] * c - q[1] * s) * k, y + (q[0] * s + q[1] * c) * k, ...q.slice(2)]; }), back = { light: [0, -1] }, W = (n) => n * k;
  feet.forEach(([fx, fy], i) => { const s = i ? 1 : -1, hip = P1([[s * 7.6, -31]])[0], f = [x + fx, y + fy], knee = [(hip[0] + f[0]) / 2 + s * W(2.4), (hip[1] + f[1]) / 2 - W(1)]; solid4(ctx, limb([hip, knee, [f[0], f[1] - W(4)]], [W(7.4), W(6.1), W(4.3)]), BABYSKIN, { light: [s * 0.9, -0.3], w: W(3.4) }); solid4(ctx, blob([[f[0] - W(5.6), f[1] - W(0.6)], [f[0] - W(4.4), f[1] - W(5)], [f[0], f[1] - W(6.6)], [f[0] + W(4.4), f[1] - W(5)], [f[0] + W(5.6), f[1] - W(0.6)], [f[0] + W(3.4), f[1] + W(1.8)], [f[0] - W(3.4), f[1] + W(1.8)]], 1), { fill: '#dd9c80', lit: '#f4c6a4', shade: '#a86a78' }, { light: [0, -1], w: W(1.6) }); for (let j = -2; j < 3; j++) fill(ctx, ell(f[0] + W(j * 1.95), f[1] + W(1.1 - Math.abs(j) * 0.45), W(1.15), W(1.05)), '#e8ab8c'); });
  const wob = 1.6 * sway(t, 3, 5.2) + 1.2 * sway(t, 5, 3.4); for (const s of [-1, 1]) { const J = P1([[s * 12.5, -63], [s * (25 + 1.2 * arms), -63.5 + s * wob - 2 * arms], [s * (33.5 - 3 * arms), -74 - s * wob * 1.7 - 3 * arms]]); solid4(ctx, limb(J, [W(5.6), W(4.7), W(3.7)]), BABYSKIN, { light: [s * 0.4, -1], w: W(2.6) }); const [hx, hy] = J[2]; for (const [a, b, q] of [[-2.8, -3.6, 1.35], [-0.6, -4.9, 1.45], [1.7, -4.5, 1.4], [3.6, -2.9, 1.25]]) fill(ctx, circ(hx + W(a), hy + W(b), W(q)), '#e8ab8c'); fill(ctx, circ(hx - s * W(4.2), hy - W(0.4), W(1.5)), '#e8ab8c'); fill(ctx, circ(hx, hy, W(3.9)), '#e0a084'); solid4(ctx, limb([J[0], [lerp(J[0][0], J[1][0], 0.62), lerp(J[0][1], J[1][1], 0.62)]], [W(6.9), W(6.3)]), ONESIE, { light: [s * 0.4, -1], w: W(3) }); }
  const body = blob(P1([[-7, -71], [7, -71], [14, -63.5], [16.4, -50], [18, -37], [14.5, -27.5], [6, -24.8], [0, -27], [-6, -24.8], [-14.5, -27.5], [-18, -37], [-16.4, -50], [-14, -63.5]]), 0.95); solid4(ctx, body, ONESIE, { light: [0.1, -1], w: W(5) }); for (const s of [-1, 1]) { const e = P1([[s * 15.6, -60], [s * 17.4, -48], [s * 17.6, -35]]); line(ctx, curveOpen(e, 6), '#ffe0b8', W(1.5), { a: 0.85 }); }
  line(ctx, curveOpen(P1([[-5.4, -69.6], [0, -66.4], [5.4, -69.6]]), 6), '#ffc9a6', W(1.3)); for (const v of [-60, -52, -44]) fill(ctx, circ(...P1([[0, v]])[0], W(0.95)), '#ffd9b4');
  const hy = -84 + 1.4 * look, Q = (p) => P1(p, 1.35); fill(ctx, ell(...Q([[0, hy + 13.6]])[0], W(9.5), W(4.6)), 'rgba(120,44,88,.42)'); /* her head throws a shadow on her collar, her face itself stays clear: grain on a chin would be a beard */ solid4(ctx, blob(Q([[-13.6, hy + 1], [-12.6, hy - 8], [-7, hy - 13.6], [0, hy - 15], [7, hy - 13.6], [12.6, hy - 8], [13.6, hy + 1], [11, hy + 9], [5, hy + 13.4], [0, hy + 14.2], [-5, hy + 13.4], [-11, hy + 9]]), 1), { fill: '#eaaa8a', lit: '#fff0d6', shade: '#e39a80', dark: '#c97f72' }, { light: [0, -1], w: W(3.4) }); for (const s of [-1, 1]) { solid4(ctx, circ(...Q([[s * 13.7, hy + 2.6]])[0], W(2.9)), BABYSKIN, { light: [s, -0.4], w: W(1.4) }); fill(ctx, ell(...Q([[s * 7.4, hy + 7.4 - 1.8 * look]])[0], W(3.7), W(2.8)), 'rgba(236,92,86,.5)'); } solid4(ctx, ell(...Q([[0, hy + 5.4 - 2 * look]])[0], W(1.9), W(1.5)), { fill: '#e49a7e', lit: '#ffe0c4', shade: '#c9786c' }, { light: [0, -1], w: W(0.7) });
  const c = lerp(3.4, -3.2, look), HM = { fill: '#20205c', lit: '#ffdcae', shade: '#12123f', dark: '#0d0d30' };
  // her hair: soft at the temples, a fringe of three locks, under it the bare round face
  solid4(ctx, blob(Q([[-14.3, hy + 2.4], [-13.6, hy - 8.4], [-7.6, hy - 14.8], [0, hy - 16.4], [7.6, hy - 14.8], [13.6, hy - 8.4], [14.3, hy + 2.4], [12.7, hy + 1.2 + 0.4 * c], [11.8, hy + c - 3.2], [9.6, hy + c - 3.4], [7.2, hy + c - 1.7], [5, hy + c - 4.6], [1.2, hy + c - 3.2], [-2.6, hy + c - 1.5], [-4.6, hy + c - 5], [-8.4, hy + c - 5.4], [-11.4, hy + c - 3], [-12.7, hy + 1.2 + 0.4 * c]]), 0.9), HM, { light: [0, -1], w: W(2.8) });
  const w1 = 1.3 * sway(t, 7, 4.4); for (const [a, b] of [[-7, -7.6], [-2.6, -11], [2.4, -11.4], [7, -7]]) { const T1 = Q([[-0.9, hy - 15.4], [a * 0.55 + w1 * 0.4, hy - 16 + b * 0.62], [a + w1, hy - 15.6 + b], [a * 0.62 + w1 * 0.4, hy - 15.2 + b * 0.36], [0.9, hy - 15.4]]); solid4(ctx, blob(T1, 0.7), HM, { light: [0, -1], w: W(1.1) }); } fill(ctx, ell(...Q([[0, hy - 15.6]])[0], W(2.6), W(1.5)), '#ffb08a'); void up; void back;
}
/** Where she sets her feet: [x, z, side, second]. She comes from the bathtub, a little crooked, and gets better at it */
export function firstSteps(ctx, t, steps, { hands = 1, near = 0 } = {}) {
  const V = LOW38; ctx.drawImage(hall38(), -70, -60); dust(ctx, t, [560, 60, 1300, 700], 26, '#fff2dc', 0.55, 38);
  steps.forEach(([X, Z, s, at], i) => { if (t > at + 0.04 && i < steps.length) wetPrint(ctx, t, footprint(V, X, Z, s, 0.1 * s), E.outC(seg(t, at + 0.04, at + 0.2)), i); });
  // where the two feet are now: each flies from its last place to the next
  const foot = (s) => { const own = steps.filter((q) => q[2] === s); let i = own.findIndex((q) => t < q[3]); if (i < 0) i = own.length; const to = own[Math.min(i, own.length - 1)], from = own[Math.max(0, i - 1)], u = i >= own.length ? 1 : E.sio(seg(t, to[3] - 0.36, to[3])); return { x: lerp(from[0], to[0], u), z: lerp(from[1], to[1], u), up: Math.sin(Math.PI * u) * 0.075, s }; };
  const A = foot(-1), B = foot(1), X = (A.x + B.x) / 2, Z = (A.z + B.z) / 2, p = V.p(X, 0, Z), h = 0.76 * p[2], lean = clamp((A.up - B.up) / 0.075, -1, 1), feet = [A, B].map((f) => { const q = V.p(f.x, f.up, f.z); return [q[0] - p[0], q[1] - p[1]]; });
  wash(ctx, p[0] + 0.11 * h, p[1] + 0.27 * h, 0.44 * h, '#120c3a', 0.5, { op: 'source-over', sy: 0.8 }); wash(ctx, p[0] + 0.02 * h, p[1] + 0.02 * h, 0.27 * h, '#120c3a', 0.72, { op: 'source-over', sy: 0.26 });
  toddler(ctx, p[0], p[1], h, t, { feet, r: 0.085 * lean + 0.02 * sway(t, 2, 3.1), look: 0.25 + 0.75 * near, arms: near });
  if (hands > 0) { const o = { m: { ...K.SKIN.you, fill: '#c9855f', shade: '#7d4a62' }, sl: K.SLEEVE.coat, palmUp: 1, curl: 0.28, spread: 0.35, sleeveLen: 900, light: [0, -1], rim: '#ffe9c8', rimA: 1 }, b = 9 * sway(t, 1, 1.3), dn = 520 * (1 - hands); stillHand(ctx, '6.38 left', 'open', 404 + 40 * near, 796 + b + dn, 1.8, 1.8, { ...o, r: 0.42 }); stillHand(ctx, '6.38 right', 'open', 1516 - 40 * near, 796 - b * 0.7 + dn, 1.8, 1.8, { ...o, flip: -1, r: -0.42 }); }
  return p;
}

export const BAREDOTS = { on: false, pen: 1 }, farStar = (ctx, x, y, r, t, star = 1) => S2.riemannStar(ctx, x, y, r * (0.3 + 0.7 * star), t, { on: 0.4 + 0.6 * star, flare: 0, a: Math.min(1, star * 1.4) });
// ---------- his room in 1859, over his shoulder: the sheet, the candle, the window ----------
const PANE59 = [930, 40, 1370, 520], STAR59 = [1262, 120], DESK59 = 606, CANDLE59 = [1668, 716];
export const STARPLACE = STAR59, NOSTAR59 = { on: false }, PANESTAR = PANE59;
const SHEET59 = [[742, 636], [1500, 636], [1770, 962], [470, 962]], M59 = K.persp(SHEET59);
/** Place on his sheet: x 0…1000, y 0…430 */
export const on59 = (x, y) => M59(x / 1000, y / 430);
export const DOTS59 = Array.from({ length: 9 }, (_, i) => [118 + i * 38, 236 - i * 13.5 - 1.6 * (i % 2 ? 1 : -1) * (i % 3)]);
const room59 = (warm) => plate(`6.39 room ${warm}`, 2060, 1200, (x) => {
  x.translate(70, 60); const [a, b, c, d] = PANE59, C1 = CANDLE59, W2 = (k, w) => (warm ? w : k);
  fill(x, poly([[-70, -60], [1990, -60], [1990, 700], [-70, 700]]), warm ? gradR(x, C1[0], C1[1] - 260, 1750, [0, '#c87a4c'], [0.22, '#8f5254'], [0.5, '#4f3560'], [1, '#1f1d50']) : grad(x, 0, 0, 0, 640, '#0c1140', '#0a0e36'));
  for (let i = 0; i < 15; i++) { const X = -60 + i * 148; line(x, [[X, -60], [X, 700]], W2('#0a0e34', '#2c2354'), 2, { a: 0.45 }); } // panels
  if (warm) speck(x, C1[0], C1[1] - 260, C1[0] - 1100, 260, '#ffb765', 0.6, { soft: 0.35, grain: 0.8 });
  // shelf with his books at the right, a frame at the left
  const S = [1500, 214, 1990, 236]; for (let r = 0; r < 2; r++) { const y = 214 + r * 236; fill(x, poly([[1492, y], [1990, y], [1990, y + 16], [1492, y + 16]]), W2('#0d1240', '#6d4042')); if (warm) line(x, [[1492, y], [1990, y]], '#ffbe7a', 3, { a: 0.5 }); let X = 1504, i = 0; while (X < 1980) { const w = 22 + 22 * rn(i + r * 40 + 5), h = 96 + 74 * rn(i * 3 + r * 17), tilt = rn(i + 90 + r) > 0.86 ? 10 : 0, base = [['#141a52', '#4a3566'], ['#101648', '#6b4048'], ['#181f5c', '#3a3a72'], ['#0f1444', '#7d5444']][(rn(i * 5 + r) * 4) | 0][warm]; const sh = poly([[X, y], [X + tilt, y - h], [X + w + tilt, y - h], [X + w, y]]); fill(x, sh, base); if (warm) { line(x, [[X + w * 0.5 + tilt * 0.8, y - h * 0.8], [X + w * 0.5 + tilt * 0.5, y - h * 0.62]], '#d9a25c', 3, { a: 0.7 }); line(x, [[X + w + tilt, y - h], [X + w, y]], '#1c1540', 2.4, { a: 0.6 }); } X += w + 3 + tilt; i++; } }
  // window: deep reveal, six panes, the sill
  const wood = W2('#161d5c', '#8b5a58'), hi = W2('#3b4a9c', '#ffc890'); fill(x, poly([[a - 46, b - 46], [c + 46, b - 46], [c + 46, d + 20], [a - 46, d + 20]]), W2('#10164c', '#6a4258')); fill(x, poly([[a - 24, b - 24], [c + 24, b - 24], [c + 24, d + 20], [a - 24, d + 20]]), wood); fill(x, poly([[c, b], [c + 24, b - 24], [c + 24, d + 20], [c, d]]), W2('#0e1444', '#54344e')); fill(x, poly([[a - 24, b - 24], [a, b], [a, d], [a - 24, d + 20]]), W2('#1a2268', '#b5785c'));
  const sky = poly([[a, b], [c, b], [c, d], [a, d]]); fill(x, sky, grad(x, 0, b, 0, d, '#080d3c', [0.55, '#11206a'], '#23459c')); clipTo(x, sky, () => { const r = K.prng(1859); for (let i = 0; i < 70; i++) { const X = a + r() * (c - a), Y = b + r() * (d - b), q = 0.8 + 1.3 * r() ** 3; if (Math.hypot(X - STAR59[0], Y - STAR59[1]) > 84) fill(x, circ(X, Y, q), rgba('#cfdcff', 0.35 + 0.5 * r())); } fill(x, poly([[a, d - 34], [a + 70, d - 58], [a + 130, d - 40], [a + 190, d - 40], [a + 190, d - 92], [a + 206, d - 112], [a + 222, d - 92], [a + 222, d - 40], [a + 320, d - 50], [c, d - 30], [c, d], [a, d]]), '#070b30'); });
  for (const X of [a + (c - a) / 2]) line(x, [[X, b], [X, d]], wood, 15, { cap: 'butt' }); for (const Y of [b + (d - b) / 3, b + (2 * (d - b)) / 3]) line(x, [[a, Y], [c, Y]], wood, 12, { cap: 'butt' }); for (const X of [a + (c - a) / 2]) line(x, [[X + 6, b], [X + 6, d]], hi, 2.4, { a: 0.6 });
  fill(x, poly([[a - 76, d + 18], [c + 76, d + 18], [c + 96, d + 50], [a - 96, d + 50]]), W2('#1a2268', '#a56a58')); line(x, [[a - 76, d + 18], [c + 76, d + 18]], hi, 3, { a: 0.75 }); fill(x, poly([[a - 96, d + 50], [c + 96, d + 50], [c + 96, d + 62], [a - 96, d + 62]]), W2('#090d32', '#3a2448'));
  // desk
  const y0 = DESK59, desk = poly([[-70, y0], [1990, y0], [1990, 1140], [-70, 1140]]); fill(x, desk, warm ? gradR(x, C1[0], C1[1] + 20, 1500, [0, '#d98a50'], [0.24, '#a35f48'], [0.55, '#5e3a50'], [1, '#2a1f48']) : grad(x, 0, y0, 0, 1100, '#121850', '#070a2c')); clipTo(x, desk, () => { for (let i = 0; i < 13; i++) { const Y = y0 + 10 + 460 * (i / 12) ** 1.6; line(x, Array.from({ length: 12 }, (_, j) => [-70 + j * 190, Y + 5 * Math.sin(j * 1.3 + i * 2.1)]), W2('#0a0e38', '#2f1f3e'), 2 + i * 0.25, { a: 0.55 }); } if (warm) { speck(x, C1[0], C1[1] + 10, C1[0] - 900, C1[1] + 160, '#ffc67c', 0.65, { soft: 0.4, grain: 0.8 }); speck(x, -60, 1130, 500, 700, '#17123c', 0.7, { soft: 0.4 }); } }); line(x, [[-70, y0], [1990, y0]], W2('#33409a', '#ffc98c'), 3, { a: 0.75 });
  // ink bottle and a pile of written sheets
  for (let i = 0; i < 6; i++) fill(x, poly([[560 - i * 2, 640 - i * 5], [700 + i, 638 - i * 5], [690 + i, 664 - i * 5], [530 - i, 668 - i * 5]]), W2(i % 2 ? '#1c256a' : '#161e5a', i % 2 ? '#e2b487' : '#b98468'));
  const ib = rrect(1552, 660, 62, 58, 14); fill(x, ell(1586, 720, 50, 10), W2('#060928', '#2c1a38')); solid4(x, ib, warm ? { fill: '#2c2a62', lit: '#ffcf8c', shade: '#141340' } : { fill: '#0d1244', lit: '#3a4aa0', shade: '#070a2c' }, { light: [1, -0.6], w: 12 }); fill(x, rrect(1566, 646, 34, 18, 5), W2('#0a0e38', '#1c1a4c'));
});
const page59 = (warm) => plate(`6.39 page ${warm}`, 2060, 1200, (x) => { x.translate(70, 60); const sh = poly(SHEET59), C1 = CANDLE59; x.save(); x.shadowColor = 'rgba(8,6,32,.7)'; x.shadowBlur = 26; x.shadowOffsetX = -14; x.shadowOffsetY = 14; fill(x, sh, '#1b1a4a'); x.restore(); fill(x, sh, warm === 2 ? grad(x, 1200, 636, 1000, 962, '#fffdf2', [0.5, '#fbeecb'], '#c9bcd6') : warm ? gradR(x, C1[0], C1[1], 1250, [0, '#fff3cf'], [0.35, '#f8dda6'], [0.7, '#d9a878'], [1, '#96667a']) : grad(x, 1200, 636, 900, 962, '#4a5bb4', [0.5, '#3a489c'], '#232b6c')); clipTo(x, sh, () => { if (warm === 1) speck(x, 480, 960, 1000, 700, '#7a4a62', 0.55, { soft: 0.3, grain: 0.7 }); if (warm === 2) speck(x, 1240, 640, 700, 900, '#ffffff', 0.5, { soft: 0.4, grain: 0.7 }); }); line(x, [SHEET59[3], SHEET59[2]], warm ? '#fff6dc' : '#6f80d4', 3, { a: 0.8 }); });
const chair59 = (warm) => plate(`6.39 chair ${warm}`, 760, 640, (x) => { const w = warm ? { fill: '#3a2440', lit: '#f0a662', shade: '#1a1236' } : { fill: '#0d1242', lit: '#5a6cc8', shade: '#060928' }; for (const X of [186, 566]) solid4(x, limb([[X + (X < 300 ? 16 : -16), 60], [X, 640]], [15, 18]), w, { light: [1, -0.4], w: 9 }); solid4(x, blob([[150, 92], [200, 44], [376, 20], [552, 44], [602, 92], [560, 122], [376, 98], [192, 122]], 0.9), w, { light: [0.7, -1], w: 14 }); for (let i = 0; i < 5; i++) solid4(x, limb([[250 + i * 63, 108], [246 + i * 65, 640]], [8, 9]), w, { light: [1, -0.4], w: 5 }); });
/** What is left of a flame: a thread of smoke that climbs, sways and gets wide. T = seconds since it went out, s = light of the star on it */
function wickSmoke(ctx, x, y, T, s = 0) {
  const a = E.sio(clamp(T / 0.35)) * (1 - E.sio(seg(T, 0.55, 1.3))); if (a <= 0) return;
  const H = 470 * (1 - Math.exp(-T * 1.05)), n = 26, mid = Array.from({ length: n + 1 }, (_, i) => { const u = i / n, w = u ** 1.25; return [x + 46 * w * Math.sin(5.2 * u - 2.3 * T) + 26 * w * Math.sin(2.1 * u - 1.1 * T + 1) - 40 * u * u, y - H * u]; });
  const wide = mid.map((_, i) => 2.2 + 17 * (i / n) ** 1.3), col = mixc('#8fa2ee', '#fff0d2', 0.7 * s);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const [k, b] of [[2.2, 0.16], [1, 0.42]]) fill(ctx, limb(mid, wide.map((w) => w * k)), grad(ctx, 0, y, 0, y - H - 1, rgba(col, b * a), [0.55, rgba(col, 0.62 * b * a)], rgba(col, 0))); ctx.restore();
}
/** Two nights go by between a and b, the second one faster */
export function nightsBy(t, a, b) { if (t <= a || t >= b) return null; const m = lerp(a, b, 0.56), u = t < m ? seg(t, a, m) : seg(t, m, b); return { u, a: Math.sin(Math.PI * u) ** 0.7 }; }
/** One night over the empty desk, u 0…1: the moon runs through his window, and the light of the panes swings the other way across the desk. a = how strong */
function night59(ctx, u, a) {
  const [x0, y0, x1, y1] = PANE59, mid = (x0 + x1) / 2, hill = [[x1, y1 - 30], [x0 + 320, y1 - 50], [x0 + 222, y1 - 40], [x0 + 222, y1 - 92], [x0 + 206, y1 - 112], [x0 + 190, y1 - 92], [x0 + 190, y1 - 40], [x0 + 130, y1 - 40], [x0 + 70, y1 - 58], [x0, y1 - 34]];
  const h = Math.sin(Math.PI * u), mx = lerp(x0 - 40, x1 + 40, u), my = y1 - 20 - 380 * h;
  clipTo(ctx, poly([[x0, y0], [x1, y0], ...hill]), () => { wash(ctx, mx, my, 330, '#8fa8ff', 0.6 * a, { op: 'screen' }); ctx.save(); ctx.globalAlpha *= clamp(a * 1.6); fill(ctx, circ(mx, my, 27), '#f3f0e6'); fill(ctx, circ(mx - 8, my - 6, 7), 'rgba(150,156,200,.45)'); fill(ctx, circ(mx + 9, my + 5, 5), 'rgba(150,156,200,.4)'); fill(ctx, circ(mx + 2, my + 14, 4), 'rgba(150,156,200,.35)'); ctx.restore(); });
  const wood = mixc('#161d5c', '#4a56a8', 0.6 * a); line(ctx, [[mid, y0], [mid, y1]], wood, 15, { cap: 'butt' }); for (const Y of [200, 360]) line(ctx, [[x0, Y], [x1, Y]], wood, 12, { cap: 'butt' });
  // where the panes fall on the desk: the lower ones near the wall, the upper ones far into the room; the lower the moon, the longer
  const deep = lerp(620, 400, h), lean = lerp(2.5, -2.5, u), at = (w, k) => on59(538 + w * 262 + k * deep * lean, -14 + k * deep);
  for (const soft of [0, 0.02]) { const panes = (c) => { for (const [p, q] of [[-1, -0.05], [0.05, 1]]) for (const [k, l] of [[0.1, 0.38], [0.42, 0.68], [0.72, 1]]) { [at(p - soft, k - soft), at(q + soft, k - soft), at(q + soft, l + soft), at(p - soft, l + soft)].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); } };
    clipTo(ctx, poly([[-70, DESK59], [1990, DESK59], [1990, 1140], [-70, 1140]]), () => clipTo(ctx, panes, () => { ctx.save(); ctx.globalAlpha *= 0.36 * a; ctx.drawImage(page59(2), -70, -60); ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = rgba('#7f98ff', 0.13 * a); ctx.fillRect(-80, DESK59, 2080, 560); ctx.restore(); })); }
}
/**
 * His room. c 0…1 light of the candle, burn 0…1 how far it has burnt down, s 0…1 light of the new star, he: { a: is he there, up: looks up 0…1 }, dots = how many dots stand on the sheet, last 0…1 = the one he is setting,
 * year / date 0…1 = 1859 and the month of the star, pen: { x, y, a } on the sheet, thread 0…1 = the line of light from his last dot up to the star
 */
export function room1859(ctx, t, { c = 1, burn = 0, s = 0, he = 1, up = 0, dots = 9, year = 0, date = 0, pen = null, thread = 0, flare = 0, smoke = 0, night = null } = {}) {
  const f = 0.9 + 0.1 * K.flick(t, 3), cc = c * f, two = (P0, x, y, a) => { if (a > 0.004) { ctx.save(); ctx.globalAlpha *= Math.min(1, a); ctx.drawImage(P0, x, y); ctx.restore(); } };
  ctx.drawImage(room59(0), -70, -60); two(room59(1), -70, -60, cc);
  // the star of November
  if (s > 0) { const [a, b, x1, d] = PANE59; if (!NOSTAR59.on) clipTo(ctx, poly([[a, b], [x1, b], [x1, d], [a, d]]), () => { wash(ctx, ...STAR59, 420, '#9fc4ff', 0.75 * s, { op: 'screen' }); wash(ctx, ...STAR59, 170, '#ffeec2', 0.9 * s, { op: 'screen' }); }); const mid = (PANE59[0] + PANE59[2]) / 2; line(ctx, [[mid, 40], [mid, 520]], mixc('#161d5c', '#5a64b0', s), 15, { cap: 'butt' }); for (const Y of [200, 360]) line(ctx, [[a, Y], [x1, Y]], mixc('#161d5c', '#5a64b0', s), 12, { cap: 'butt' }); }
  ctx.drawImage(page59(0), -70, -60); two(page59(1), -70, -60, cc); two(page59(2), -70, -60, s * 0.96);
  if (night && night.a > 0.004) night59(ctx, night.u, night.a);
  if (s > 0) { // its light comes in through the window: a shaft and a bright field on the desk
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.42 * s; fill(ctx, poly([[930, 520], [1370, 520], [1760, 1010], [560, 1010]]), grad(ctx, 0, 480, 0, 1010, rgba('#cfe0ff', 0.55), [0.5, rgba('#ffeccb', 0.4)], rgba('#ffe6c0', 0))); ctx.restore();
  }
  // the dots of the line and what is written under it
  const ink = mixc('#241d52', '#2a2050', cc); DOTS59.slice(0, Math.ceil(dots)).forEach(([x, y], i) => { const [X, Y] = on59(x, y), a = clamp(dots - i), k = on59(x + 9, y)[0] - X, L = seg(thread, 0, 0.35) * 1.4 - i * 0.05; if (i) line(ctx, [on59(...DOTS59[i - 1]), [X, Y]], ink, 1.8, { a: 0.55 * a * BAREDOTS.pen }); fill(ctx, ell(X, Y, k * a, k * 0.62 * a), ink); if (L > 0) { wash(ctx, X, Y, 40, '#ffc95e', 0.7 * clamp(L), { op: 'screen' }); fill(ctx, ell(X, Y, k * 1.1, k * 0.72), rgba('#ffdf8c', clamp(L))); } });
  const W3 = (str, x, y, size, u, col) => { if (u <= 0) return; const w = textW(str, { size, track: 0.02 }) + 0.02 * size * str.length; ctx.save(); const e = x - 10 + (w + 30) * u, q = [on59(x - 20, y - size), on59(e, y - size), on59(e, y + size * 0.4), on59(x - 20, y + size * 0.4)]; clipTo(ctx, poly(q), () => S4.typeOn(ctx, on59, str, x, y, { size, col, track: 0.02 })); ctx.restore(); };
  W3('1859', 300, 282, 94, year, '#2a2052'); W3('NOVEMBER 2026', 508, 280, 70, date, '#b06a12'); // so high that the subtitles stay below
  // the thread of light
  if (thread > 0) { const A = on59(...DOTS59[8]); S2.riemannString(ctx, { from: A, to: STAR59, size: 8.5, depth: 34 }, t, { drawn: E.io(seg(thread, 0.0, 1)), lit: () => 1, glow: 0.8, width: 0.24 }); }
  if (s > 0 && !NOSTAR59.on) S2.riemannStar(ctx, ...STAR59, 15 + 5 * flare, t, { on: s, flare, a: 1 });
  // candle: it sinks into its holder
  const [cx, cy] = CANDLE59; if (c > 0) wash(ctx, cx, cy - 250 + 200 * burn, 760, '#ff9a3c', 0.34 * cc, { op: 'screen' }); clipTo(ctx, poly([[cx - 400, -200], [cx + 400, -200], [cx + 400, cy - 6], [cx - 400, cy - 6]]), () => { S2.candle(ctx, cx, cy + 236 * burn, 2, t, 0, 0); const fl = Math.sqrt(clamp(c / 0.8)), a = 0.07 * sway(t, 2, 3), fy = cy + 236 * burn - 276; if (fl > 0.03) for (const [k, col] of [[1.25, '#ffb43c'], [0.8, '#fff3c4']]) { const q = 2 * k * (0.92 + 0.1 * K.flick(t, 3)) * fl; fill(ctx, blob([[0, -46], [9, -22], [10, -6], [0, 4], [-10, -6], [-8, -22]].map(([x, y]) => [cx + q * (x * Math.cos(a) - y * Math.sin(a)), fy + q * (x * Math.sin(a) + y * Math.cos(a))]), 1), col); } }); if (c <= 0.98 && c > 0) { ctx.save(); ctx.globalAlpha *= 0.75 * (1 - c); clipTo(ctx, poly([[cx - 60, -200], [cx + 60, -200], [cx + 60, cy - 6], [cx - 60, cy - 6]]), () => fill(ctx, rrect(cx - 34, cy - 256 + 236 * burn, 68, 300, 8), '#0c1140')); ctx.restore(); }
  solid4(ctx, ell(cx, cy, 116, 25), { fill: mixc('#141a50', '#8a6236', cc), lit: mixc('#4a5cb8', '#ffcf7a', cc), shade: mixc('#070a2c', '#3c2838', cc) }, { light: [0, -1], w: 16 }); if (burn > 0.2) solid4(ctx, blob([[cx - 52 * burn, cy - 2], [cx - 34 * burn, cy - 14 * burn], [cx + 6, cy - 22 * burn], [cx + 40 * burn, cy - 12 * burn], [cx + 56 * burn, cy - 1], [cx, cy + 7]], 1), { fill: mixc('#3a478f', '#f2dcae', cc), lit: mixc('#6f80d4', '#fffbe6', cc), shade: mixc('#20296a', '#b98a62', cc) }, { light: [0, -1], w: 6 });
  if (smoke > 0) wickSmoke(ctx, cx, cy + 236 * burn - 264, smoke, s);
  // he, the pen in his hand, the chair
  if (pen) { const [X, Y] = on59(pen.x, pen.y), l = pen.lift ?? 0; clipTo(ctx, poly([[372, -200], [2200, -200], [2200, 1300], [372, 1300]]), () => { S2.quill(ctx, X, Y - 46 * l, 0.42 + 0.05 * sway(t, 4, 2) + (pen.wr ?? 0), 300, 1, {}); stillHand(ctx, '6.39 writer', 'pinch', X + 34, Y - 9 - 46 * l, 0.5, 0.82, { flip: -1, m: { fill: '#b97f62', lit: '#ffd9a0', shade: '#5f3a50', dark: '#33203e', line: '#4f2f44', nail: '#f0c8a0' }, sl: { fill: '#191f52', lit: '#e0955a', shade: '#080b2a', dark: '#060922', seam: '#0a0e33', cuff: '#e9d6b8' }, light: [1, -0.35], sleeveLen: 900, r: 0.22 }); }); }
  if (he > 0) { const m = { x: 372 + 10 * up, y: 566 - 24 * up }, man = (c2) => S2.man1859(c2, m.x, m.y, 1.62, t, { tilt: 0.1 - 0.22 * up, lights: [[0.88, -0.36, '#ffc070', 1.2 * cc + 0.05], [-0.8, -0.5, '#6f7fd8', 0.35]] }); if (he >= 1) man(ctx); else { ctx.save(); ctx.globalAlpha *= he; onSheet(ctx, man, null, 5); ctx.restore(); } }
  ctx.drawImage(chair59(0), 0, 742); two(chair59(1), 0, 742, cc);
}

// ---------- the first morning: over your house the star dissolves, and none comes for today ----------
export const STAR641 = [1096, 168];
const sky641 = (day) => plate(`6.41 sky ${day}`, 2060, 1700, (x) => { fill(x, poly([[0, 0], [2060, 0], [2060, 1700], [0, 1700]]), day ? grad(x, 0, 0, 0, 1500, '#5f7fd6', [0.3, '#8f97dc'], [0.55, '#c9a5cf'], [0.74, '#f3b8b2'], [0.9, '#ffd6b4'], '#ffe3c0') : grad(x, 0, 0, 0, 1500, '#080d3c', [0.4, '#122270'], [0.75, '#24449a'], '#4a5fb0')); const r = K.prng(641); if (!day) for (let i = 0; i < 420; i++) { const X = r() * 2060, Y = r() * 1250; fill(x, circ(X, Y, 0.8 + 1.7 * r() ** 4), rgba('#dbe6ff', 0.25 + 0.6 * r())); } else { for (let i = 0; i < 16; i++) { const X = r() * 2060, Y = 820 + 460 * r(), w = 190 + 420 * r(), h = 9 + 20 * r(); fill(x, blob([[X - w, Y], [X - w * 0.4, Y - h], [X + w * 0.3, Y - h * 0.7], [X + w, Y - 1], [X + w * 0.4, Y + h * 0.4], [X - w * 0.5, Y + h * 0.5]], 1), rgba(r() < 0.6 ? '#fff0dc' : '#e8a0b4', 0.34)); } speck(x, 1400, 1500, 1200, 500, '#ffe9cf', 0.4, { soft: 0.3, grain: 0.7 }); } });
const WIN41 = [520, 566, 756, 868];
const town641 = (day) => plate(`6.41 town ${day}`, 2060, 760, (x) => {
  x.translate(70, -400); const r = K.prng(6411), W2 = (n, d) => (day ? d : n);
  for (let i = 0, X = 980; X < 2000; i++) { const w = 120 + 110 * r(), h = 110 + 120 * r(), y = 930 - h * 0.55; const pk = 62 + 30 * r(), col = W2(['#101a55', '#0e174e', '#131e5e'][i % 3], ['#8d80bd', '#8277b6', '#988ac3'][i % 3]); fill(x, poly([[X + w * 0.68, y - pk * 0.2], [X + w * 0.68, y - pk - 26], [X + w * 0.8, y - pk - 26], [X + w * 0.8, y]]), col); fill(x, poly([[X - 8, y + 6], [X + w * 0.5, y - pk], [X + w + 8, y + 6], [X + w, y + 6], [X + w, 1160], [X, 1160], [X, y + 6]]), col); line(x, [[X - 8, y + 6], [X + w * 0.5, y - pk], [X + w + 8, y + 6]], W2('#26327e', '#f0d3dc'), 5, { a: 0.8 }); fill(x, rrect(X + w * 0.36, y + 14, w * 0.2, 30, 3), W2('#1c2a78', i % 3 === 1 ? '#ffd9a8' : '#6a60a4')); if (i % 2) for (const [tx, tr] of [[X + w + 4, 34], [X + w - 18, 24]]) fill(x, circ(tx, y + 34, tr), W2('#0d1550', '#7a70b2')); X += w + 26; } fill(x, poly([[860, 960], [1200, 912], [1600, 934], [1990, 900], [1990, 1160], [860, 1160]]), W2('#0c1547', '#6f68ae'));
  // your house: gable, boards, chimney, the roof with frost
  const wall = poly([[120, 1160], [120, 690], [520, 430], [920, 690], [920, 1160]]); fill(x, wall, day ? grad(x, 920, 500, 120, 1100, '#7d74bc', [0.5, '#5a559f'], '#3d3c84') : grad(x, 0, 430, 0, 1100, '#141d5e', '#0b1244')); clipTo(x, wall, () => { for (let y = 450; y < 1160; y += 27) line(x, [[100, y], [940, y]], W2('#0c1346', '#45438c'), 2.6, { a: 0.7 }); if (day) speck(x, 930, 560, 420, 900, '#ffcdb4', 0.55, { soft: 0.4, grain: 0.8 }); });
  fill(x, poly([[690, 520], [690, 400], [752, 400], [752, 562]]), W2('#0d1448', '#5b4f94')); fill(x, poly([[682, 392], [760, 392], [760, 410], [682, 410]]), W2('#1b2670', '#a08ac4')); const roof = poly([[78, 716], [520, 412], [962, 716], [942, 748], [520, 458], [98, 748]]); fill(x, roof, day ? grad(x, 960, 0, 80, 0, '#fff0e6', [0.45, '#e3cbe0'], '#8f8ccb') : grad(x, 0, 412, 0, 748, '#3a4ba6', '#1f2d7c')); line(x, [[98, 748], [520, 458], [942, 748]], W2('#070b30', '#37357c'), 5, { a: 0.7 });
  const [a, b, c, d] = WIN41; fill(x, poly([[a - 20, b - 20], [c + 20, b - 20], [c + 20, d + 12], [a - 20, d + 12]]), W2('#2a3890', '#f4e4ea')); fill(x, poly([[a - 34, d + 12], [c + 34, d + 12], [c + 34, d + 30], [a - 34, d + 30]]), W2('#33429c', '#fff4ec')); fill(x, poly([[a - 34, d + 30], [c + 34, d + 30], [c + 34, d + 40], [a - 34, d + 40]]), W2('#070b30', '#3a3880'));
});
const near641 = () => plate('6.41 near', 2060, 1560, (x) => { x.translate(70, 420); const r = K.prng(6412), dark = '#0b0f3a'; const br = (X, Y, a, L, w, n) => { const e = [X + Math.cos(a) * L, Y + Math.sin(a) * L], m = [X + Math.cos(a - 0.12) * L * 0.5, Y + Math.sin(a - 0.12) * L * 0.5], way = curveOpen([[X, Y], m, e], 12); if (n > 0) for (let i = 0; i < 3; i++) { const P0 = way[Math.round((0.4 + 0.3 * i) * (way.length - 1))]; br(P0[0], P0[1], a + (i % 2 ? 1 : -1) * (0.34 + 0.4 * r()), L * (0.42 + 0.2 * r()), w * 0.5, n - 1); } solid4(x, limb([[X, Y], m, e], [w, w * 0.78, w * 0.55]), { fill: dark, lit: '#e8a0a8', shade: '#070a28' }, { light: [-0.6, 0.7], w: Math.max(1.5, w * 0.7) }); }; /* twigs first: every one starts inside its branch */ br(1990, 470, Math.PI + 0.5, 620, 24, 3); br(2010, 700, Math.PI + 0.18, 420, 17, 2);
  const hedge = curveOpen([[-70, 960], [140, 930], [360, 964], [620, 950], [900, 984], [1240, 960], [1560, 990], [1990, 940]], 12); fill(x, poly([...hedge, [1990, 1140], [-70, 1140]]), dark); for (let i = 0; i < 520; i++) { const u = r(), j = Math.min(hedge.length - 1, Math.floor(u * hedge.length)), [hx, hy] = hedge[j]; fill(x, ell(hx + (r() - 0.5) * 30, hy + (r() - 0.3) * 30, 6 + 9 * r(), 4 + 6 * r()), r() < 0.24 ? '#3a3576' : dark); } line(x, hedge, '#c08aa8', 2, { a: 0.35 }); });
/** Where the star stands on the screen while we come down to the house */
export const star641 = (pan) => [STAR641[0] - 136 * (1 - pan), STAR641[1] + 0.55 * 620 * (1 - pan) + 3];
/** u 0…1 = it gets light, star 0…1 = how much of the star is left, pan 0…1 = we have come down from the star to the house */
export function firstMorning(ctx, t, { u = 1, star = 0, pan = 1, look = 1 } = {}) {
  const dy = 620 * (1 - pan), dx = -136 * (1 - pan), put = (P0, x, y, a) => { if (a > 0.004) { ctx.save(); ctx.globalAlpha *= Math.min(1, a); ctx.drawImage(P0, x, y); ctx.restore(); } };
  ctx.drawImage(sky641(0), -70, -500 + 0.55 * dy); put(sky641(1), -70, -500 + 0.55 * dy, u);
  if (star > 0 && !NOSTAR59.on) { const [sx, sy] = star641(pan); wash(ctx, sx, sy, 520, '#9fc4ff', 0.75 * star * (1 - 0.7 * u), { op: 'screen' }); wash(ctx, sx, sy, 200, '#ffeec2', 0.9 * star, { op: 'screen' }); S2.riemannStar(ctx, sx, sy, 20 * (0.3 + 0.7 * star), t, { on: 0.4 + 0.6 * star, flare: 0, a: Math.min(1, star * 1.4) }); }
  ctx.save(); ctx.translate(0.3 * dx, dy); ctx.drawImage(town641(0), -70, 400); put(town641(1), -70, 400, u);
  const [a, b, c, d] = WIN41, W3 = poly([[a, b], [c, b], [c, d], [a, d]]); fill(ctx, W3, grad(ctx, a, b, c, d, mixc('#7a4a3a', '#c98a62', u), [0.6, mixc('#a8643a', '#e8ae78', u)], mixc('#5a3444', '#a87468', u))); clipTo(ctx, W3, () => { for (let i = 0; i < 4; i++) { const X = a + 22 + i * 34; fill(ctx, circ(X, b + 78, 5), '#4a2f4a'); } line(ctx, [[a, b + 74], [a + 150, b + 74]], '#6a4048', 6); fill(ctx, blob([[a + 8, b + 80], [a + 34, b + 78], [a + 42, b + 150], [a + 36, b + 212], [a + 4, b + 210]], 0.8), '#5a3a58'); wash(ctx, a + 110, b + 30, 210, '#ffbe70', 0.5, { op: 'screen' });
    K.du(ctx, 628, 966, 352, t, { pose: 'stand', dir: 1, look: 0.24 + 0.34 * look, light: [0.7, -0.8], rim: mixc('#a9c0ff', '#ffe2cc', u), rimA: 1, hand: [15, -63 + 0.6 * breath(t)], handF: [4, -44] }); fill(ctx, poly([[a, b], [a + 96, b], [a - 0, b + 190]]), rgba('#ffffff', 0.1 + 0.12 * u)); fill(ctx, poly([[c, d - 150], [c, d], [c - 92, d]]), rgba('#ffffff', 0.05 + 0.08 * u)); const f0 = 0.5 + 0.5 * Math.sin(t * 1.1); wash(ctx, 716, 676, 34, '#ffffff', 0.2 * f0, { op: 'screen' }); });
  for (const p of [[[(a + c) / 2 - 58, b], [(a + c) / 2 - 58, d]]]) line(ctx, p, mixc('#2a3890', '#f4e4ea', u), 9, { cap: 'butt' }); line(ctx, [[a, b + 96], [c, b + 96]], mixc('#2a3890', '#f4e4ea', u), 8, { cap: 'butt' }); ctx.restore();
  ctx.drawImage(near641(), -70 + 1.15 * dx + 3 * sway(t, 3, 0.5), -420 + 1.4 * dy);
}

// =====================================================================================================================
// A · THE LAKE (6.01, 6.02): a sea of cyan light, still as glass. Ten cards fall on it and it does not mind. On its shore stands your bed, and the sun rises for you alone
// =====================================================================================================================
Object.assign(K.WEAR, { e6pyja: { m: { fill: '#eeb23a', lit: '#fff3c2', shade: '#b0702c', dark: '#7c4a2a', seam: '#a4682a' }, hem: 40, leg: { fill: '#d99c34', lit: '#ffe6a0', shade: '#8a5628', dark: '#5f3a28' } } });
const lakeSky = () => plate('6.01 sky', 2400, 900, (x) => { fill(x, poly([[0, 0], [2400, 0], [2400, 900], [0, 900]]), grad(x, 0, 0, 0, 900, '#04061f', [0.45, '#070d38'], [0.8, '#0d2262'], [0.95, '#1a5ea6'], '#3bbdea')); const r = K.prng(601); for (let i = 0; i < 360; i++) { const X = r() * 2400, Y = 820 * r() ** 1.3; fill(x, circ(X, Y, 0.7 + 1.5 * r() ** 4), rgba('#d6ecff', (0.2 + 0.6 * r()) * (1 - Y / 1000))); } speck(x, 1200, 900, 1200, 640, '#5fd0f4', 0.4, { soft: 0.3, grain: 0.7 }); });
const lakeWater = () => plate('6.01 water', 2400, 900, (x) => { fill(x, poly([[0, 0], [2400, 0], [2400, 900], [0, 900]]), grad(x, 0, 0, 0, 900, '#8fe9ff', [0.03, '#4cc6ee'], [0.14, '#2590c8'], [0.4, '#155a9c'], [0.75, '#0c2f70'], '#081a4c')); const r = K.prng(602); x.save(); x.globalCompositeOperation = 'screen'; for (let i = 0; i < 150; i++) { const v = r() ** 1.9, Y = 6 + 860 * v, X = r() * 2400, w = (60 + 340 * r()) * (0.35 + v), h = 0.8 + 3.2 * v; fill(x, ell(X, Y, w, h), rgba(r() < 0.7 ? '#4fc4ee' : '#b8f4ff', 0.1 + 0.16 * (1 - v))); } x.restore(); speck(x, 1200, 0, 1200, 380, '#a8f2ff', 0.42, { soft: 0.2, grain: 0.7 }); });
/** Where the disc stands over the lake and where the horizon runs. back 0 = as at the end of station 5, 1 = we have gone back to the shore */
export const lakeAt = (back) => ({ x: lerp(960, 1416, back), y: lerp(540, 344, back), r: lerp(63, 57, back), hz: lerp(662, 496, back) });
export function glassLake(ctx, t, back = 0, hot = 0) {
  const L = lakeAt(back), sx = L.x - 960; ctx.drawImage(lakeSky(), -240 + 0.35 * sx, L.hz - 900 + 2); ctx.drawImage(lakeWater(), -240 + 0.35 * sx, L.hz);
  wash(ctx, L.x, L.y, 620, '#1f86d0', 0.55, { op: 'screen' }); wash(ctx, L.x, L.y, 260, '#59d6ff', 0.55, { op: 'screen' });
  // its light on the water: a calm column of short strokes, the same picture upside down
  const my = 2 * L.hz - L.y; wash(ctx, L.x, my, 420, '#46c8f4', 0.5, { op: 'screen', sy: 1.1 }); ctx.save(); ctx.globalAlpha *= 0.62; fill(ctx, ell(L.x, my, L.r * 1.02, L.r * 1.02), gradR(ctx, L.x, my, L.r * 1.05, [0, '#f4ffff'], [0.4, '#b9f4ff'], [0.75, '#57cdf2'], [1, 'rgba(70,196,240,0)'])); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 26; i++) { const v = i / 25, y = L.hz + 5 + (1010 - L.hz) * v ** 1.35, w = (34 + 120 * v) * (0.7 + 0.5 * rn(i + 3)) * (1 + 0.12 * sway(t, i, 0.8)); fill(ctx, ell(L.x + (rn(i + 50) - 0.5) * 46 * v + 5 * sway(t, i * 1.3, 0.7), y, w, 1.5 + 4.2 * v), rgba('#c9f8ff', 0.5 * (1 - 0.72 * v))); } ctx.restore();
  line(ctx, [[-60, L.hz], [1980, L.hz]], '#d9fbff', 2.4, { a: 0.55 }); K.machine(ctx, L.x, L.y, L.r, t, { think: 0, on: 1 }); if (hot > 0) wash(ctx, L.x, L.y, 118, '#f2ffff', 0.8 * hot, { op: 'screen', core: 0.35 });
}
const CARDS601 = Array.from({ length: 10 }, (_, i) => { const r = K.prng(6100 + i), v = [0.16, 0.5, 0.08, 0.3, 0.72, 0.2, 0.42, 0.11, 0.6, 0.27][i]; return { X: [300, 610, 1290, 1560, 1180, 820, 1420, 560, 330, 1070][i] + 30 * (r() - 0.5), v, sw: 70 + 70 * r(), ph: r() * 6, spin: (r() - 0.5) * 1.4, k: 0.42 + 0.95 * v }; });
/** Ten cards sail down like leaves. land(i) = second at which card i touches the water */
export function tenCards(ctx, t, land, back = 0) {
  const hz = lakeAt(back).hz; CARDS601.map((c, i) => ({ ...c, i })).sort((a, b) => a.v - b.v).forEach((c) => {
    const T = t - land(c.i), yW = hz + 26 + 330 * c.v, wide = 118 * c.k;
    if (T > 0) { const u = T / 1.25; for (const d of [0, 0.16]) { const w = u - d; if (w > 0 && w < 1) wire(ctx, ell(c.X, yW, (14 + 150 * E.outC(w)) * c.k, (14 + 150 * E.outC(w)) * c.k * 0.24), '#e9fdff', (3.4 - 2.4 * w) * c.k, 0.85 * (1 - w) ** 1.4); } }
    const sink = E.sio(seg(T, 0.05, 0.5)); if (T > -3 && sink < 1) {
      const u = Math.min(0, T), h = -u * 330 * (0.62 + 0.5 * c.k), s = Math.sin(u * 2.7 + c.ph), k0 = Math.sin(c.ph), x = c.X + (s - k0) * c.sw * Math.min(1, -u * 1.4), y = yW - h - 16 * Math.abs(s) * Math.min(1, -u * 2), tilt = Math.cos(u * 2.7 + c.ph) * 0.62 * Math.min(1, -u * 1.6) + c.spin * u * 0.5, flat = lerp(0.24, 0.5 + 0.32 * Math.abs(Math.cos(u * 2.1 + c.ph)), Math.min(1, -u * 2.2)), H = wide * 0.68 * flat; if (y < -160) return;
      ctx.save(); ctx.globalAlpha *= 1 - sink; ctx.translate(x, y + 7 * sink * c.k); ctx.rotate(tilt); const sh = poly([[-wide / 2, -H / 2], [wide / 2, -H / 2 + 0.06 * wide * s], [wide / 2, H / 2], [-wide / 2, H / 2 - 0.06 * wide * s]]); fill(ctx, sh, grad(ctx, 0, -H / 2, 0, H / 2, '#a8c6ee', [0.55, '#dff3ff'], '#ffffff')); for (let j = 0; j < 3; j++) line(ctx, [[-wide * 0.36, H * (-0.24 + j * 0.22)], [wide * (0.32 - 0.16 * (j % 2)), H * (-0.24 + j * 0.22)]], '#4f78b8', Math.max(1.4, 4.4 * c.k * flat), { a: 0.75 }); fill(ctx, rrect(-wide * 0.36, -H * 0.42, wide * 0.3, H * 0.1, 1), '#1b2a66'); wire(ctx, sh, '#ffffff', 1.4, 0.7); ctx.restore();
      if (T < 0 && h < 210) { ctx.save(); ctx.globalAlpha *= 0.3 * (1 - h / 210); fill(ctx, ell(c.X + (x - c.X) * 0.5, yW, wide * 0.5, wide * 0.09), '#0a2a66'); ctx.restore(); }
    }
  });
}
export const SUN602 = [330, 372, 74];
// ---------- the shore, painted in daylight; the night is laid over it as far as the sun has not come yet ----------
const SHORE = curveOpen([[1216, 1150], [1150, 1010], [1010, 880], [972, 770], [1010, 690], [980, 610], [890, 552], [800, 508], [700, 494]], 14);
const shoreDay = () => plate('6.02 shore', 1500, 1200, (x) => {
  x.translate(70, 60); const land = poly([...SHORE, [-70, 470], [-70, 1140]]);
  // hills far away on the side of the sun
  fill(x, poly([...curveOpen([[-70, 436], [120, 404], [330, 446], [520, 424], [700, 470], [900, 492], [1040, 497]], 12), [1040, 498], [600, 600], [-70, 600]]), '#b0709a'); fill(x, poly([...curveOpen([[-70, 486], [170, 452], [420, 490], [600, 482], [760, 497]], 12), [760, 500], [600, 620], [-70, 620]]), '#8f5a90');
  fill(x, land, grad(x, -70, 520, 1100, 1000, '#f7c46c', [0.35, '#d99a52'], [0.7, '#a9764a'], '#6d5a52')); clipTo(x, land, () => { const r = K.prng(620); for (let i = 0; i < 2600; i++) { const Y = 500 + 640 * r(), X = -70 + 1300 * r(), k = (Y - 480) / 600, h = 8 + 44 * k * (0.5 + 0.5 * r()), b = 4 + 16 * k * r(); fill(x, poly([[X - 1.4 - 2 * k, Y], [X + b, Y - h], [X + 1.4 + 2 * k, Y]]), ['#ffdd8c', '#e6a955', '#b77c44', '#8a6a4c', '#ffe9ac'][(r() * 5) | 0]); } speck(x, -40, 560, 500, 760, '#fff0b8', 0.5, { soft: 0.4, grain: 0.8 }); }); line(x, SHORE, '#ffe6b0', 5, { a: 0.8 });
});
const BED6 = { x0: 218, x1: 868, top: 712, foot: 866 };
const bedDay = () => plate('6.02 bed', 900, 620, (x) => {
  x.translate(-120, -340); const B = BED6, w = { fill: '#9a6244', lit: '#ffe0a4', shade: '#5a3448', dark: '#3a2440' }, L1 = { light: [-1, -0.45], w: 16 };
  fill(x, ell(560, B.foot + 6, 380, 20), 'rgba(74,44,60,.5)'); solid4(x, rrect(B.x0 - 16, 520, 34, B.foot - 520, 12), w, L1); solid4(x, rrect(B.x1 - 10, 628, 32, B.foot - 628, 12), w, L1); solid4(x, poly([[B.x0, B.top + 54], [B.x1, B.top + 54], [B.x1, B.top + 104], [B.x0, B.top + 104]]), w, L1);
  solid4(x, rrect(B.x0 + 8, B.top - 6, B.x1 - B.x0 - 22, 72, 16), { fill: '#f2e2d0', lit: '#fffaf0', shade: '#b88f9c', dark: '#8a6a86' }, { light: [-0.7, -1], w: 30 }); solid4(x, blob([[B.x0 + 16, B.top], [B.x0 + 12, B.top - 40], [B.x0 + 46, B.top - 66], [B.x0 + 150, B.top - 60], [B.x0 + 190, B.top - 26], [B.x0 + 180, B.top + 4]], 0.95), { fill: '#fff0dc', lit: '#ffffff', shade: '#c99aa0', dark: '#96708a' }, { light: [-0.9, -0.6], w: 34 });
});
const quilt = (x, sit) => { const B = BED6, m = { fill: '#d88a78', lit: '#ffe6b4', shade: '#8a4c6a', dark: '#5f3558' }, k = 26 * sit, sh = blob([[438 - 14 * sit, 716], [440 - 10 * sit, 668 - 14 * sit], [500, 646 - 4 * sit], [600, 640 - k], [690, 636 - k * 1.6], [764, 652 - k * 0.6], [832, 668], [858, 700], [852, 812], [760, 826], [640, 814], [520, 828], [436, 812], [430, 760]], 0.95); solid4(x, sh, m, { light: [-0.8, -0.8], w: 46 }); clipTo(x, sh, () => { for (let i = 0; i < 7; i++) line(x, curveOpen([[452 + i * 62, 640 - k], [444 + i * 64, 720], [452 + i * 62, 830]], 6), '#a85c70', 3, { a: 0.55 }); for (let j = 0; j < 3; j++) line(x, curveOpen([[420, 694 + j * 44], [600, 680 + j * 46 - k * 0.6], [860, 700 + j * 44]], 8), '#a85c70', 3, { a: 0.55 }); }); line(x, curveOpen([[438 - 14 * sit, 712], [440 - 10 * sit, 668 - 14 * sit], [500, 646 - 4 * sit]], 6), '#fff4d8', 14, { a: 0.9 }); };
const STRETCH = (arms) => (t, o) => { const P0 = K.POSES.stand(t, o), a = (u, s) => { const A = lerp(1.35, s ? -2.02 : -1.12, u), B = lerp(0.6, s ? -1.12 : -2.0, u); return [[17 * Math.cos(A), 17 * Math.sin(A)], [16.5 * Math.cos(B), 16.5 * Math.sin(B)]]; }; const sh = [0, -75]; const S = (u, s) => { const [p, q] = a(u, s), e = [sh[0] + p[0], sh[1] + p[1]]; return [e, [e[0] + q[0], e[1] + q[1]]]; }, [eN, wN] = S(arms, 0), [eF, wF] = S(arms, 1); return { ...P0, hip: [0, -46], sh, neck: [0.4 - 1.6 * arms, -79.4], head: [1.4 - 4.4 * arms, -91.4 + 0.8 * arms], eN, wN, eF, wF, back: [-8.6, -56], belly: [8.6, -52] }; };
/** The bank with your bed. day 0…1 how far the sun has come, up 0…1 you sit up, arms 0…1 you stretch; back = the camera, see lakeAt */
export function yourShore(ctx, t, { day = 0, up = 0, arms = 0, back = 1, front = null } = {}) {
  const X = -1330 * (1 - back), z = 1 + 0.24 * (1 - back); if (back <= 0.001) return;
  // the morning over this side only
  if (day > 0) { // the light grows out of the sun, it does not fade in: a small warm pool behind the hill first, then the whole half of the sky
    const g = E.sio(day), up6 = E.outC(clamp(day * 1.12)), sy = SUN602[1] + 200 * (1 - up6), r = lerp(330, 1120, g), warm = seg(day, 0, 0.2);
    ctx.save(); ctx.beginPath(); ctx.rect(-60, -60, 1560, 558); ctx.clip(); ctx.save(); ctx.globalAlpha *= warm;
    ctx.fillStyle = gradR(ctx, 330 + X, lerp(sy, 420, g), r, [0, '#ffe7a4'], [0.1, '#ffd184'], [0.24, '#ffab69'], [0.4, 'rgba(240,130,122,.97)'], [0.56, 'rgba(196,102,154,.82)'], [0.74, 'rgba(112,80,168,.5)'], [0.9, 'rgba(50,52,130,.18)'], [1, 'rgba(20,30,90,0)']); ctx.fillRect(-60, -60, 1560, 620); speck(ctx, 330 + X, 420, 330 + X + 0.72 * r, 200, '#ffe9b0', 0.34 * g, { soft: 0.3, grain: 0.7 }); ctx.restore();
    wash(ctx, SUN602[0] + X, sy, 420, '#ffc46a', 0.62 * warm, { op: 'screen' }); wash(ctx, SUN602[0] + X, sy, 170, '#fff0b8', 0.6 * warm, { op: 'screen' }); fill(ctx, circ(SUN602[0] + X, sy, SUN602[2]), mixc('#ffcf78', '#fffbe4', g)); ctx.restore();
  }
  const F = front ?? lerp(-240, 1300, day);
  onSheet(ctx, (c) => {
    c.translate(960, 900); c.scale(z, z); c.translate(-960 + X / z, -900); c.drawImage(shoreDay(), -70, -60);
    // long shadow of bed and you over the grass, it ends where the lake begins
    const sh = E.sio(seg(day, 0.35, 1)); if (sh > 0) clipTo(c, poly([...SHORE, [-70, 470], [-70, 1140]]), () => { c.save(); c.globalAlpha *= 0.55 * sh; const L = 420 * lerp(1.5, 1, day); fill(c, poly([[250, 868], [860, 866], [860 + L * 1.1, 866 + L * 0.34], [560 + L * 1.3, 900 + L * 0.42], [360, 900]]), '#5a3350'); fill(c, blob([[700, 866], [840, 866], [860 + L * 1.5, 860 + L * 0.2], [900 + L * 1.62, 846 + L * 0.13], [860 + L * 1.5, 838 + L * 0.12]], 0.8), '#5a3350'); c.restore(); });
    c.drawImage(bedDay(), 120, 340);
    const H = 5.9, v = E.sio(up), a = -1.44 * (1 - v) - 0.08 * E.sio(arms) * v; c.save(); c.beginPath(); c.rect(-300, -300, 1106, 300 + 730); c.clip(); c.translate(lerp(604, 474, v), lerp(664, 700, v)); c.rotate(a); K.person(c, 0, 46 * H, 100 * H, t, { wear: 'e6pyja', hair: 'round', skin: K.SKIN.you, dir: 1, pose: STRETCH(E.sio(arms)), look: 0.1 + 0.35 * arms, light: [-0.9 * Math.cos(a) - 0.4 * Math.sin(a), -0.4], rim: '#fff1c0', rimA: 1 }); c.restore(); quilt(c, v);
  }, (c) => { // as far as the sun has not come it is still night, lit a little by the lake from the right
    c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = grad(c, F - 330, 0, F + 60, 120, 'rgba(10,18,74,0)', [0.45, 'rgba(66,40,96,.5)'], 'rgba(12,24,92,.78)'); c.fillRect(-60, -60, 2040, 1200); c.fillStyle = grad(c, 500 + X, 0, 1120 + X, 0, 'rgba(60,190,240,0)', `rgba(70,200,244,${(0.3 * (1 - 0.7 * day)).toFixed(3)})`); c.fillRect(-60, -60, 2040, 1200); c.restore();
  }, 6);
}

/** Dark grass right in front of the lens; on your side it turns gold with the morning */
export function lakeGrass(ctx, t, back, day) { const N = { col: '#04092a', lit: '#46b9ea', light: 1, wind: 0.8, y: 1130, blur: 3 }; nearGrass(ctx, t, { ...N, sides: [1], a: 1 - 0.0 * day }); if (day < 1) nearGrass(ctx, t, { ...N, sides: [0], a: 1 - E.sio(seg(day, 0.5, 1)) }); if (day > 0) nearGrass(ctx, t, { ...N, col: '#5a2f4a', lit: '#ffe39a', light: -1, sides: [0], a: day }); }


// =====================================================================================================================
// D · THE PAGE, HALF FULL (6.07 to 6.10): one wall of paper, first from far, then close and slanted, then at its foot a table for one
// =====================================================================================================================
export const MPX = 152 / 1.7;
const PGX = (x) => (x - 948.7) / MPX, PGY = (y) => (918 - y) / MPX; // the key picture in metres: in it you are 1.70 m tall
const WALL = { x0: 600, x1: 1310, y0: -140, y1: 922, k: 3.6 };
/** Which line of the page has a box, and which one its checkmark: from the clouds down to the middle they are done, and some of the others have no box at all */
export const LINES07 = (i) => (i < 0 ? { check: 1 } : i === 1 || i === 3 ? { box: 0 } : {});
const wallPlate = () => plate('6.08 wall of paper', (WALL.x1 - WALL.x0) * WALL.k, (WALL.y1 - WALL.y0) * WALL.k, (x) => {
  x.scale(WALL.k, WALL.k); x.translate(-WALL.x0, -WALL.y0);
  const l = (y) => 716 - 0.13259 * (y - 292), r = (y) => 1210 + 0.11775 * (y - 366), sheet = poly([[l(-140), -140], [r(-140), -140], [r(918), 918], [l(918), 918]]);
  fill(x, sheet, grad(x, 0, -140, 0, 918, '#fbe5b0', [0.4, '#ffecbe'], [0.8, '#fde2a8'], '#f6cf8a'));
  clipTo(x, sheet, () => {
    const q = K.prng(608);
    // the paper seen close: dents, fibres with a light and a dark side (the candle stands on the right), short hairs
    for (let i = 0; i < 90; i++) { const X = 640 + 640 * q(), Y = -130 + 1040 * q(), R = 14 + 34 * q(); x.save(); x.translate(X, Y); x.rotate(q() * 3); x.scale(1, 0.3); x.globalAlpha *= 0.16; x.fillStyle = gradR(x, 0, 0, R, [0, '#c98f56'], [1, 'rgba(201,143,86,0)']); x.fillRect(-R, -R, 2 * R, 2 * R); x.restore(); }
    for (let i = 0; i < 1500; i++) {
      const X = 632 + 650 * q(), Y = -136 + 1052 * q(), big = i % 5 === 0, L = big ? 10 + 22 * q() : 3 + 9 * q(), a = q() * Math.PI, bend = (q() - 0.5) * 0.9, w = big ? 0.75 + 0.55 * q() : 0.45 + 0.4 * q(), dx = Math.cos(a) * L / 2, dy = Math.sin(a) * L / 2, hair = (ox, oy, v) => { const at = (k) => [X - 2 * dy * (bend + k / L) + ox, Y + 2 * dx * (bend + k / L) + oy]; x.beginPath(); x.moveTo(X - dx + ox, Y - dy + oy); x.quadraticCurveTo(...at(v), X + dx + ox, Y + dy + oy); x.quadraticCurveTo(...at(-v), X - dx + ox, Y - dy + oy); x.fill(); };
      x.fillStyle = `rgba(150,88,58,${big ? 0.34 : 0.24})`; hair(-0.6 * w - 0.2, 0.5 * w, w * 1.5); x.fillStyle = `rgba(255,250,222,${big ? 0.8 : 0.66})`; hair(0, 0, w); // thin at both ends
    }
    for (const [e, s] of [[l, 1], [r, -1]]) for (let y = -140; y < 918; y += 6) { x.fillStyle = grad(x, e(y), 0, e(y) + 120 * s, 0, 'rgba(232,162,74,.62)', [0.3, 'rgba(236,172,84,.3)'], 'rgba(240,184,96,0)'); x.fillRect(s > 0 ? e(y) - 4 : e(y) - 120, y, 124, 6.4); }
  });
  for (let i = -7; i < 4; i++) {
    const R = K.LB_ROW ? K.LB_ROW(i) : null, box = R.box, bar = i < 0 ? R.bar : K.LB.bar[i], o = LINES07(i), bx = (box[0][0] + box[2][0]) / 2, size = (box[1][0] - box[0][0] + box[2][1] - box[0][1]) / 2;
    if (o.box !== 0) wire(x, poly(box), '#1a2150', 7);
    K.inkBar(x, bar[0], (bar[2] + bar[3]) / 2, bar[1] - bar[0], bar[3] - bar[2], 1, { col: '#1a2150', seed: i + 2, lit: '#2f3f80' });
    if (o.check) K.check(x, bx + 1, R.y, size, 1, { col: '#1a2150' });
  }
  for (const e of [l, r]) line(x, [[e(-140), -140], [e(918), 918]], '#fff3c4', 2.6, { a: 0.8, cap: 'butt' });
});
/** The page as a wall (Z = 0) before a camera that only turns sideways: every column of the screen is one upright line of the paper */
function paperWall(ctx, V, step = 3) {
  if (V.still) { crisp(ctx, plate(`6.09 wall ${V.still}`, 2060, 1200, (x) => { x.translate(70, 60); paperWall(x, { ...V, still: null }, 2); }), -70, -60); return; } // the camera stands: one picture is enough
  const im = wallPlate(), c = Math.cos(V.yaw), s = Math.sin(V.yaw), d = -V.z, m = WALL.k * MPX, top = PGY(WALL.y0), low = PGY(WALL.y1), left = PGX(WALL.x0);
  if (Math.abs(V.yaw) < 5e-4) { const k = V.F / d; ctx.drawImage(im, V.cx + (left - V.x) * k, V.cy - (top - V.y) * k, (PGX(WALL.x1) - left) * k, (top - low) * k); return; }
  const at = (sx) => { const u = (sx - V.cx) / V.F, q = c - s * u; return q < 0.04 ? null : [V.x + (d * (c * u + s)) / q, (V.F * q) / d]; };
  for (let sx = -72; sx < 1992; sx += step) {
    const a = at(sx), b = at(sx + step); if (!a || !b) break;
    const u0 = (a[0] - left) * m, u1 = (b[0] - left) * m; if (u1 < 0) continue; if (u0 > im.width) break;
    const k = (a[1] + b[1]) / 2; ctx.drawImage(im, u0, 0, Math.max(0.5, u1 - u0), im.height, sx, V.cy - (top - V.y) * k, step + 0.7, (top - low) * k);
  }
}
/** Frontal camera of the wall that shows the same as the key picture under cam = [cx, cy, z] */
export const wallCam = ([cx, cy, z], F = 1300) => ({ x: PGX(cx), y: PGY(cy), z: -F / (MPX * z), yaw: 0, F, cx: 960, cy: 540 });
/** Where the box of line i is on the screen: [left, top, right, bottom] */
export const boxOnWall = (V, i) => { const b = K.LB_ROW(i).box, p = V.p(PGX(b[3][0]), PGY(b[0][1]), 0), q = V.p(PGX(b[1][0]), PGY(b[2][1]), 0); return [p[0], p[1], q[0], q[1]]; };

/** 6.07 · you in the pool of light before the page that gets lost in the clouds; its checkmarks come down to the middle. glint: how far the light has run up over them (0…1) */
export function halfPage(ctx, t, { cam, a = 1, glint = 0, clouds = 1, pool = 0, poolCol = '#ffdf9a', over = null } = {}) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  const run = (j) => clamp(glint * 1.9 - j * 0.13), up = Array.from({ length: 7 }, (_, j) => ({ check: 1, glint: run(j), glintCol: '#0d86b8' })), [cx, cy, z] = cam, X = (x) => 960 + (x - cx) * z, Y = (y) => 540 + (y - cy) * z;
  K.night(ctx, t, { starA: 0.7 });
  K.leitbild(ctx, t, { cam, top: 1, rows: [0, 1, 2, 3].map(LINES07), up, starA: 1, du: { shadow: 3.4 } , page: (c) => { if (pool > 0) wash(c, 948.7, 966, 215, poolCol, 0.75 * pool, { op: 'screen', sy: 0.2 }); } });
  if (over) over(ctx);
  if (clouds > 0) {
    // over the end of the page lie the clouds, lit from below by it
    const far = (i, x, y, k, v, al = 1) => cloud(ctx, i, X(x + v * (t - 850)), Y(y), k * z, al * clouds, true);
    fill(ctx, (c) => c.rect(-80, -80, 2080, Y(-96) + 80), '#0a1040');
    for (const [i, x, y, k, v] of [[0, 380, -70, 0.62, 4], [1, 1560, -60, 0.68, -3], [2, 960, -96, 0.8, 5], [1, 640, -30, 0.5, -4], [0, 1290, -14, 0.56, 3], [2, 250, 24, 0.44, 5]]) far(i, x, y, k, v);
    ctx.save(); ctx.globalAlpha *= clouds; wash(ctx, X(965), Y(20), 620 * z, '#ffcf82', 0.34, { op: 'screen', sy: 0.42 }); ctx.restore();
    far(0, 830, 34, 0.42, -6); far(2, 1130, 48, 0.36, 5);
  }
  ctx.restore();
}
/** Dark clouds quite near, they pass before the lens while we look up */
export function nearClouds(ctx, t, y, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.filter = 'none'; const im = plate('6.07 near cloud', 1500, 560, (x) => { x.filter = 'blur(9px)'; x.drawImage(cloudPlate(1, true), 50, 20); x.filter = 'none'; x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(8,12,48,.72)'; x.fillRect(0, 0, 1500, 560); x.globalCompositeOperation = 'destination-out'; for (const [a, b] of [[60, 460], [1440, 1040]]) { x.fillStyle = grad(x, a, 0, b, 0, 'rgba(0,0,0,1)', 'rgba(0,0,0,0)'); x.fillRect(a < b ? 0 : b, 0, 460, 560); } x.fillStyle = grad(x, 0, 250, 0, 440, 'rgba(0,0,0,0)', 'rgba(0,0,0,1)'); x.fillRect(0, 250, 1500, 310); }); ctx.drawImage(im, -560 + 5 * (t - 852), y - 120, 1500, 560); ctx.drawImage(im, 1130 - 6 * (t - 852), y - 40, 1500, 560); ctx.restore(); }

/** The night sky down to a horizon that moves with the camera, its glow 0…1: always the same two pictures, stretched to it (K.night would keep a new one for every new number) */
export function nightTo(ctx, t, hz, { glowA = 1, starA = 1, most = 1, base = 560 } = {}) {
  const k = (hz + 140) / (base + 140), sky = (g, a) => { if (a <= 0.003) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, 140 * (k - 1)); ctx.scale(1, k); K.night(ctx, t, { horizon: base, glowA: g, starA: 0 }); ctx.restore(); };
  if (glowA < most) sky(0, 1); sky(most, glowA / most);
  if (starA > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-1920, -1080, 5760, 1080 + hz - 14); ctx.clip(); K.stars(ctx, t, { a: starA, par: 1.12, dx: 0, dy: 0 }); ctx.restore(); }
}
const paperOutline = (V) => V.cut([[PGX(772), PGY(-140), 0], [PGX(1151.6), PGY(-140), 0], [PGX(1276.4), 0, 0], [PGX(631.6), 0, 0]]);
/** We rush towards the page: its light floods the dark lines, so that they do not flicker past the eye. a 0…1 */
export function pageGlare(ctx, V, a) { const p = paperOutline(V); if (a <= 0 || p.length < 3) return; clipTo(ctx, poly(p), () => { ctx.globalCompositeOperation = 'lighten'; ctx.globalAlpha *= a; ctx.fillStyle = '#7d6290'; ctx.fillRect(-80, -80, 2080, 1240); }); }
/** The place at the foot of the page. V: S4.view with pitch 0. dusk 0…1: only the candle still lights the paper, from the side */
export function footOfPage(ctx, t, V, { a = 1, dusk = 0, candle = 1, at = TABLE, bare = false } = {}) {
  ctx.save(); ctx.globalAlpha *= a;
  if (bare) { paperWall(ctx, V); ctx.restore(); return; } // the paper alone, over the key picture
  nightTo(ctx, t, V.cy, { starA: 0.8, glowA: 0.5, most: 0.5 });
  const flat = poly([[-80, V.cy], [2000, V.cy], [2000, 1200], [-80, 1200]]); fill(ctx, flat, grad(ctx, 0, V.cy, 0, 1120, '#27327c', [0.3, '#161d5a'], '#0a0e36'));
  // the paper lights the floor before it
  const X0 = PGX(640), X1 = PGX(1272), warmA = 1 - 0.45 * dusk;
  { // its edge of light runs parallel to the foot of the wall
    const m = clamp(V.x + 0.6, X0 + 0.6, X1 - 0.6), p0 = V.p(m - 0.5, 0, 0), p1 = V.p(m + 0.5, 0, 0), dx = p1[0] - p0[0], dy = p1[1] - p0[1], n = Math.hypot(dx, dy) || 1, zz = Math.max(V.z + 0.5, -3.6), f = V.p(m, 0, zz), A = V.p(m, 0, 0), far = Math.max(60, ((f[0] - A[0]) * -dy + (f[1] - A[1]) * dx) / n), B = [A[0] - (dy / n) * far, A[1] + (dx / n) * far];
    for (const [w, al] of [[0.55, 0.42], [0.12, 0.42]]) { const q = V.cut([[X0, 0, 0], [X1, 0, 0], [X1 - zz * w, 0, zz], [X0 + zz * w, 0, zz]]); if (q.length > 2) { S4.trace(ctx, q); ctx.fillStyle = grad(ctx, A[0], A[1], B[0], B[1], rgba('#ffc878', al * 1.5 * warmA), [0.18, rgba('#f0b066', al * warmA)], [0.55, rgba('#c98a6a', al * 0.4 * warmA)], [1, rgba('#c98a6a', 0)]); ctx.fill(); } }
  }
  paperWall(ctx, V);
  const L = V.p(X0, 0, 0), wall = paperOutline(V); // so that the sky beside it keeps its colour
  if (wall.length > 2) clipTo(ctx, (c) => { wall.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); }, () => {
    if (dusk > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= dusk; ctx.fillStyle = grad(ctx, -40, 0, 1650, 0, '#8d7ab8', [0.3, '#b79dc6'], [0.58, '#e6bfae'], [0.82, '#ffe2b4'], '#fff4d2'); ctx.fillRect(-80, -80, 2080, 1240); ctx.restore(); }
    const f = V.p(at.X, 1.05, 0); if (candle > 0 && f[3] > 0.2) wash(ctx, f[0], f[1], 2.3 * f[2], '#ffd8b4', (0.32 + 0.2 * dusk + 0.03 * sway(t, 5, 4)) * candle, { op: 'screen' });
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = grad(ctx, 0, L[1] - 0.55 * L[2], 0, L[1] + 4, 'rgba(214,150,96,0)', 'rgba(196,128,96,.55)'); ctx.fillRect(-80, L[1] - 700, 2080, 760); ctx.restore();
  });
  ctx.restore();
}

// ---------- the table for one ----------
export const TABLE = { X: 1.4, Z: -1.2 };
/** (x, y) = floor under the middle of the table, k = px per metre, eye = how much we look down on it. lit: the candle burns, sign: the card has been set down */
export function smallTable(ctx, x, y, k, t, { lit = 1, sign = 1, eye = 0.12 } = {}) {
  const top = y - 0.76 * k, rx = 0.46 * k, ry = rx * eye, hem = y - 0.36 * k, fl = K.flick(t, 3);
  fill(ctx, ell(x, y + 0.02 * k, 0.5 * k, 0.07 * k), 'rgba(6,8,40,.5)');
  solid(ctx, poly([[x - 0.035 * k, hem - 4], [x + 0.035 * k, hem - 4], [x + 0.03 * k, y - 0.02 * k], [x - 0.03 * k, y - 0.02 * k]]), { fill: '#1b1f58', light: [-1, 0], lit: '#5a62b0', litW: 0.02 * k }); fill(ctx, ell(x, y - 0.01 * k, 0.2 * k, 0.03 * k), '#141846');
  // the white cloth hangs in folds; the page shines from behind, so that its front lies in the violet shade
  const n = 11, low = Array.from({ length: n }, (_, i) => { const u = i / (n - 1), an = Math.PI * (1 - u); return [x + Math.cos(an) * rx * 1.05, hem + Math.sin(an) * ry * 1.6 + (i % 2 ? 0.018 : -0.012) * k]; }), cloth = (c) => { c.moveTo(x - rx, top); c.quadraticCurveTo(x - rx * 1.03, lerp(top, hem, 0.5), low[0][0], low[0][1]); for (let i = 1; i < n; i++) { const p = low[i - 1], q = low[i]; c.quadraticCurveTo((p[0] + q[0]) / 2, Math.max(p[1], q[1]) + 0.014 * k, q[0], q[1]); } c.quadraticCurveTo(x + rx * 1.03, lerp(top, hem, 0.5), x + rx, top); c.closePath(); };
  fill(ctx, cloth, grad(ctx, 0, top, 0, hem + 0.06 * k, '#d9c9e6', [0.5, '#b3a2d2'], '#8274b4'));
  clipTo(ctx, cloth, () => { for (let i = 1; i < n; i += 2) { const [X, Y] = low[i], w = 0.05 * k; ctx.fillStyle = grad(ctx, X - w, 0, X + w, 0, 'rgba(74,62,140,0)', [0.5, 'rgba(74,62,140,.42)'], 'rgba(74,62,140,0)'); ctx.beginPath(); ctx.moveTo(lerp(x, X, 0.92) - w * 0.2, top + ry); ctx.lineTo(X + w, Y + 10); ctx.lineTo(X - w, Y + 10); ctx.closePath(); ctx.fill(); } speck(ctx, x + rx, top, x - rx * 0.3, top + 0.3 * k, '#5a4a9a', 0.45, { soft: 0.6 }); if (lit > 0) speck(ctx, x - rx * 0.1, top - 4, x - rx * 0.1, top + 0.2 * k, '#ffe2a4', 0.7 * lit, { soft: 0.6 }); });
  solid(ctx, ell(x, top, rx, ry), { fill: mixc('#cbb9da', '#fff0cd', step(lit)), light: [0, -1], lit: '#fffdf0', litW: 0.02 * k, shade: '#a58cc0', shadeW: 0.05 * k, shadeA: 0.5 });
  if (lit > 0) { ctx.save(); ctx.globalAlpha *= lit; ctx.fillStyle = gradR(ctx, x + 0.12 * k, top, rx * 0.8, [0, 'rgba(255,222,140,.75)'], [1, 'rgba(255,214,130,0)']); clipTo(ctx, ell(x, top, rx, ry), () => ctx.fillRect(x - rx, top - ry, 2 * rx, 2 * ry)); ctx.restore(); }
  // plate, glass, candle
  fill(ctx, ell(x + 0.2 * k, top + ry * 0.4, 0.105 * k, 0.105 * k * eye), '#a99ccc'); fill(ctx, ell(x + 0.2 * k, top + ry * 0.4 - 0.008 * k, 0.1 * k, 0.1 * k * eye), '#fffaf0'); fill(ctx, ell(x + 0.2 * k, top + ry * 0.4 - 0.009 * k, 0.062 * k, 0.062 * k * eye), '#efe2e4');
  const gx = x + 0.34 * k, gy = top - ry * 0.25; line(ctx, [[gx, gy], [gx, gy - 0.085 * k]], '#e8f0ff', Math.max(1.6, 0.007 * k), { a: 0.9 }); fill(ctx, ell(gx, gy, 0.032 * k, 0.007 * k), 'rgba(232,240,255,.85)'); const cup = blob([[gx - 0.034 * k, gy - 0.19 * k, 1], [gx + 0.034 * k, gy - 0.19 * k, 1], [gx + 0.037 * k, gy - 0.13 * k], [gx + 0.012 * k, gy - 0.088 * k], [gx - 0.012 * k, gy - 0.088 * k], [gx - 0.037 * k, gy - 0.13 * k]], 0.8); fill(ctx, cup, 'rgba(214,226,255,.34)'); wire(ctx, cup, '#f4f8ff', Math.max(1.2, 0.004 * k), 0.8);
  S2.candle(ctx, x + 0.06 * k, top - ry * 0.35, 0.00165 * k, t, lit, 0.3);
  if (sign > 0) { // the card: set down with a small hop
    const s = E.outC(clamp(sign)), hop = Math.abs(Math.sin(Math.PI * clamp((sign - 0.55) / 0.45))) * 0.02 * k * (sign < 1 ? 1 : 0), w = 0.5 * k, h = 0.17 * k, X = x - 0.17 * k, Y = top + ry * 0.62 - hop - (1 - s) * 0.5 * k;
    ctx.save(); ctx.globalAlpha *= clamp(sign * 4); ctx.translate(X, Y); ctx.rotate(-0.05 * (1 - s)); fill(ctx, ell(0, 3, w * 0.52, 0.02 * k), 'rgba(60,40,110,.4)');
    solid(ctx, poly([[-w / 2, 0], [-w / 2 + 0.012 * k, -h], [w / 2 - 0.012 * k, -h], [w / 2, 0]]), { fill: '#fffaf0', light: [0.6, -0.6], lit: '#ffffff', litW: 0.02 * k, shade: '#c9b6dc', shadeW: 0.05 * k, shadeA: 0.5 }); line(ctx, [[-w / 2 + 0.012 * k, -h], [w / 2 - 0.012 * k, -h]], '#ffffff', Math.max(1.5, 0.005 * k)); wire(ctx, rrect(-w / 2 + 0.03 * k, -h + 0.022 * k, w - 0.06 * k, h - 0.044 * k, 2), '#c79a4a', Math.max(1, 0.0035 * k), 0.9);
    const size = 0.074 * k; if (size > 9) type(ctx, 'RESERVED', 0, -h * 0.5 + size * 0.36, { size, font: 'sans', weight: 600, col: '#20235c', align: 'center', track: 0.03 }); ctx.restore();
  }
}
/** A head without a face that can turn: v = −1 away from us, 0 seen from the side, 1 towards us. Units of the kit (facing right, middle of the head = 0) */
const HEADS = {
  face: [[[-1, -7.4], [4.8, -6.4], [7, -2.6], [7.3, -0.2], [8.7, 1.7], [7.5, 2.7], [7.1, 5], [5, 7.3], [1, 7.4], [-2, 4]], [[-3, -7.4], [3.4, -7], [6.8, -3.4], [7.2, -0.6], [7.5, 1.6], [7.2, 3], [6.2, 5.6], [3, 7.9], [-1.4, 7.4], [-5.4, 3.6]], [[1.4, -7], [4.8, -6.2], [6.6, -2.8], [6.9, -0.4], [7.5, 1.4], [6.7, 2.6], [6, 4.8], [4.2, 6.9], [1.8, 7.1], [0.6, 4]]],
  hair: [[[5.8, -6.4], [1.6, -8.5], [-4.6, -7.4], [-8, -2.6], [-7.6, 2.6], [-5.2, 6.2], [-2, 7], [-0.8, 3.4], [0.8, 0.4], [3.6, -2.8]], [[6.9, -4.6], [2.2, -8.6], [-4.4, -7.8], [-7.9, -3], [-7.8, 1.8], [-6.8, 4.6], [-5.6, 4.8], [-4.9, 1.8], [-3.6, -1.6], [1.6, -4.2]], [[5.4, -6.7], [1.4, -8.5], [-4.7, -7.3], [-8, -2.4], [-7.5, 3], [-4.4, 7], [1, 7.7], [3.4, 4], [4.4, 0.4], [5.2, -3]]],
  ear: [[0.1, 1.2, 1.5, 2.2], [-4.3, 1.4, 1.2, 2.2], [3.5, 1.2, 1.3, 2.1]],
};
export function turnedHead(ctx, [x, y], k, { v = 0, dir = 1, tilt = 0, skin = K.SKIN.you, light = [-1, -0.35], rim = '#ffd9a6', neck = null } = {}) {
  const w = (o) => mixPts(o[0], o[v > 0 ? 1 : 2], Math.abs(v)), M = (p) => xf(p, { x, y, s: k, r: tilt * dir, flip: dir }), put = (sh, m, e = 1, more = {}) => solid(ctx, sh, { fill: m.fill, light, lit: m.lit, litW: 4.2 * k * e, litA: 0.7, shade: m.shade, shadeW: 6 * k * e, shadeA: 0.85, soft: 0.85, grain: 0.3, rim, rimW: Math.max(1, 0.5 * k), rimA: 0.8, ...more });
  if (neck) put(limb([neck, [x - 0.6 * k * dir, y + 4 * k]], [3.5 * k, 3.3 * k]), skin, 0.5, { shadeA: 1 });
  put(blob(M(w(HEADS.face)), 0.9), skin, 0.7); put(blob(M(w(HEADS.hair)), 0.95), { fill: '#0f1540', lit: '#2b3c86', shade: '#05081e' }, 0.8);
  const e = w([HEADS.ear.slice(0, 1), HEADS.ear.slice(1, 2), HEADS.ear.slice(2, 3)])[0], g = HEADS.ear, u = Math.abs(v), b = g[v > 0 ? 1 : 2], ex = lerp(g[0][0], b[0], u), ey = lerp(g[0][1], b[1], u), rx = lerp(g[0][2], b[2], u), ry = lerp(g[0][3], b[3], u);
  put(blob(M([[ex - rx, ey - ry * 0.4], [ex - rx * 0.2, ey - ry], [ex + rx, ey - ry * 0.6], [ex + rx * 0.7, ey + ry * 0.5], [ex - rx * 0.2, ey + ry]]), 1), skin, 0.25); return e;
}
/** He sits at the table and looks up the page. (x, y) = floor under his hip, h = his height standing. look 0…1, shake −1…1 */
export function manAtTable(ctx, x, y, h, t, { look = 0.5, shake = 0, warm = 1, hand = [19.5, -46.6] } = {}) {
  const k = h / 100, skin = K.SKIN.tan ?? S3.SK4.tan, dir = -1, J = K.POSES.sit(t, { ph: 2 }), n = J.neck, hc = J.head, hp = [x + (n[0] + (hc[0] - n[0]) * (1 - look * 0.35) - look * 1.4) * k * dir, y + (hc[1] + look * 1.2) * k];
  fill(ctx, ell(x + 2 * k, y + 1.5 * k, 26 * k, 3.6 * k), 'rgba(6,8,40,.5)');
  K.chair(ctx, x + 2.5 * k, y - 26.4 * k, 0.176 * k, { view: 'side', dir: 1, m: { fill: '#3a2a62', lit: '#a47fb0', shade: '#1a1240', rim: '#ffd9a0' }, light: [-0.8, -0.6] });
  ctx.save(); ctx.beginPath(); ctx.rect(x - 70 * k, y - 120 * k, 140 * k, 130 * k); ctx.arc(hp[0], hp[1], 9.6 * k, 0, TAU, true); ctx.clip('evenodd');
  K.person(ctx, x, y, h, t, { pose: 'sit', dir, wear: 'd3navy', hair: 'short', skin, look, light: [-1, -0.35], rim: '#ffd9a6', rimA: 1, hand, handF: [23.5, -47.4], ph: 2 }); ctx.restore();
  turnedHead(ctx, [hp[0] + 0.5 * k * shake, hp[1]], k, { v: shake, dir, tilt: -look * 0.5 + 0.03 * shake, skin, neck: [x + (n[0] - 0.4) * k * dir, y + (n[1] - 0.6) * k] });
  return hp;
}
/** A straggler from the flight of checkmarks looks for a box. (x, y), size in px, r = turned, flap −1…1 */
export function strayTick(ctx, x, y, size, r, flap = 0, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(r); ctx.transform(1, 0.12 * flap, 0, 1 - 0.28 * Math.abs(flap), 0, 0); ctx.save(); ctx.globalAlpha *= 0.32; K.check(ctx, -size * 0.05, size * 0.06, size, 1, { col: '#7a3f2e', w: 1.3 }); ctx.restore(); wash(ctx, size * 0.05, -size * 0.05, size * 0.75, '#ffd873', 0.4, { op: 'screen' }); K.check(ctx, 0, 0, size, 1, { col: '#c97c14', w: 1.32 }); K.check(ctx, -size * 0.006, -size * 0.014, size, 1, { col: '#ffb92e', w: 1.12 }); K.check(ctx, -size * 0.014, -size * 0.03, size, 1, { col: '#ffe58c', w: 0.4 }); ctx.restore(); }

// =====================================================================================================================
// E · THE HOPSCOTCH (6.11 and 6.12): chalk on asphalt in the last flat sun, then rain, and the ground is a mirror. x, Z in metres, the eye 1.35 m above the ground
// =====================================================================================================================
export const HOP = plainCam({ D: 0, H: 1.35, hz: 330, x0: 0, f: 900 }), HOPUP = -100, SUN611 = [1010, 306]; // HOPUP = where the picture stands (px) before the camera looks down: the horizon is at 230
/** Hopscotch as every child draws it: an empty box in front, one box, two boxes side by side, one box, and at the end a half circle just as wide as the last box. The middle, the width of a box, the edges of the rows in Z */
const PATHX = 0.46, HOPBOXW = 1.1, ROWZ = [1.2, 1.953, 2.682, 3.693, 5.306, 7.275];
/** The rows: size of the painted picture, boxes side by side, how thick the line across is at the far and at the near edge (it lies flat, so it has to be thicker further away) */
const HOPROWS = [{ w: 900, h: 560, n: 1 }, { w: 900, h: 420, n: 1, near: 20 }, { w: 1500, h: 380, n: 2, far: 27, near: 19 }, { w: 700, h: 330, n: 1 }];
/** The words: middle, row, size of the painted picture */
const HOPW = [['A', PATHX, 1, 900, 420], ['FEW', PATHX - HOPBOXW / 2, 2, 750, 380], ['SHORT', PATHX + HOPBOXW / 2, 2, 750, 380], ['YEARS', PATHX, 3, 700, 330]];
/** Rows that lie exactly on the rows of pixels, from y0 to y1, each about st high: they need no overlap, so nothing half transparent shows stripes. f(y, height, lap) */
const pixelRows = (ctx, y0, y1, st, f) => { const m = ctx.getTransform(), n = Math.max(1, Math.round(st * m.d)), row = (q) => (q - m.f) / m.d, end = Math.ceil(y1 * m.d + m.f), lap = m.b || m.c ? 0.6 : 0; for (let q = Math.floor(y0 * m.d + m.f); q < end; q += n) f(row(q), row(q + n) - row(q), lap); };
/** Anything painted flat from above, laid on the ground: im covers X ± W / 2 and reaches from Z0 (its lower edge) to Z1. part = [a, b] share of its width, wave(y) = px to the side */
export function layGround(ctx, V, im, { X, W, Z0, Z1 }, { st = 1, part = null, wave = null, low = 1130 } = {}) {
  const w = im.width, h = im.height, y0 = V.hz + (V.H * V.f) / (V.D + Z1), y1 = V.D + Z0 <= 0.05 ? low : Math.min(low, V.hz + (V.H * V.f) / (V.D + Z0)), src = (y) => ((Z1 - ((V.H * V.f) / (y - V.hz) - V.D)) / (Z1 - Z0)) * h, [a, b] = part ?? [0, 1];
  pixelRows(ctx, Math.max(y0, -60), y1, st, (y, g, lap) => { const s0 = clamp(src(y), 0, h), s1 = clamp(src(y + g), 0, h); if (s1 - s0 < 0.004) return; const k = (y + g / 2 - V.hz) / V.H, x0 = 960 + (X - W / 2 - V.x0) * k + (wave ? wave(y) : 0); ctx.drawImage(im, a * w, s0, (b - a) * w, s1 - s0, x0 + a * W * k, y, (b - a) * W * k, g + lap); });
}
/** Chalk is never closed: the asphalt shows through in grains */
const chalky = (x, w, h, seed, n = 1) => { const r = K.prng(seed); x.save(); x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < (w * h * n) / 95; i++) { const s = 0.8 + 2.6 * r() ** 2; x.globalAlpha = 0.35 + 0.6 * r(); x.beginPath(); x.ellipse(r() * w, r() * h, s * 1.2, s * 1.7, 0, 0, 7); x.fill(); } x.restore(); };
const roughLine = (x, a, b, w, col, seed) => { const r = K.prng(seed), n = Math.max(6, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 26)); x.save(); x.strokeStyle = col; x.lineCap = 'round'; for (let k = 0; k < 3; k++) { x.lineWidth = w * (0.45 + 0.35 * r()); x.beginPath(); for (let i = 0; i <= n; i++) { const u = i / n, ox = (r() - 0.5) * w * 0.55, oy = (r() - 0.5) * w * 0.55, X = lerp(a[0], b[0], u) + ox, Y = lerp(a[1], b[1], u) + oy; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); } x.restore(); };
const hopRow = (i) => plate(`6.11 row ${i}`, HOPROWS[i].w, HOPROWS[i].h, (x, w, h) => { const q = HOPROWS[i], c = '#fff2dc', lw = (0.034 * w) / (q.n * HOPBOXW), m = lw * 0.8; for (let j = 0; j <= q.n; j++) { const X = lerp(m, w - m, j / q.n); roughLine(x, [X + 3 * (j - 1), -6], [X, h + 6], lw, c, 611 + 10 * i + j); } if (q.far) roughLine(x, [4, q.far * 0.62], [w - 4, q.far * 0.62], q.far, c, 615 + 10 * i); if (q.near) roughLine(x, [4, h - q.near * 0.62], [w - 4, h - q.near * 0.62], q.near, c, 616 + 10 * i); chalky(x, w, h, 641 + i); });
const chalkWord = (i) => plate(`6.11 word ${i}`, HOPW[i][3], HOPW[i][4], (x, w, h) => { const s = HOPW[i][0], size = 300, o = { size, font: 'sans', weight: 700, track: 0.04 }, fit = Math.min(1.35, (w * 0.76) / textW(s, o)), cap = (h * 0.6) / (size * 0.727); x.save(); x.translate(w / 2, h * 0.553 + (size * 0.727 * cap) / 2); x.scale(fit, cap); for (const [dx, dy, a] of [[0, 0, 0.95], [5, -3, 0.4], [-4, 4, 0.4]]) type(x, s, dx, dy, { ...o, align: 'center', col: '#fff6e4', a }); x.restore(); chalky(x, w, h, 651 + i, 1.3); });
/** The golden half circle at the end lies flat on the ground like the boxes: scribbled full with yellow chalk */
const heaven = () => plate('6.11 heaven', 760, 420, (x, w, h) => { const cx = w / 2, by = h - 14, R = cx - 16, Q = h - 34, half = (c) => { c.moveTo(cx - R, by); c.ellipse(cx, by, R, Q, 0, Math.PI, 0); c.closePath(); }; clipTo(x, half, () => { x.fillStyle = 'rgba(255,186,48,.9)'; x.fillRect(0, 0, w, h); for (let i = -6; i < 15; i++) roughLine(x, [i * 52, by], [i * 52 + 150, 0], 21, i % 3 ? '#ffd45f' : '#fff0ac', 700 + i); }); x.lineWidth = 22; x.strokeStyle = '#fff4c6'; x.beginPath(); x.ellipse(cx, by, R, Q, 0, Math.PI, 0); x.stroke(); roughLine(x, [cx - R - 4, by - 6], [cx + R + 4, by - 6], 22, '#fff4c6', 790); chalky(x, w, h, 791, 0.5); });

const eveningSky = () => plate('6.11 evening', 2060, 470, (x, w, h) => { // y = -90 to 380
  const sx = SUN611[0] + 70, sy = SUN611[1] + 90; x.fillStyle = gradR(x, sx, sy, 1250, [0, '#fff0b4'], [0.07, '#ffd987'], [0.2, '#ffab62'], [0.36, '#ec7468'], [0.56, '#a24c86'], [0.78, '#553690'], [1, '#2a2470']); x.fillRect(0, 0, w, h); speckR(x, sx, sy, 330, 1200, '#2b1f66', 0.34, { soft: 0.4, grain: 0.6 });
  for (let i = 0; i < 13; i++) { const cy = 60 + 250 * (i / 13) + 20 * rn(i * 3 + 1), cx = 40 + 1980 * rn(i * 7 + 5), L = 260 + 520 * rn(i * 5 + 2), H = 8 + 15 * rn(i * 11 + 1), top = [], bot = []; for (let j = 0; j <= 12; j++) { const u = j / 12, X = cx + (u - 0.5) * L, e = Math.sin(Math.PI * u) ** 0.8; top.push([X, cy - H * e * (0.6 + 0.6 * rn(i * 31 + j))]); bot.push([X, cy + H * 0.35 * e]); } const d = clamp(Math.hypot(cx - sx, cy - sy) / 1100); x.save(); x.globalAlpha *= 0.5 + 0.3 * rn(i); fill(x, blob([...top, ...bot.reverse()], 0.9), grad(x, 0, cy - H, 0, cy + H * 0.4, mixc('#ee8a72', '#5a3a8e', d), mixc('#ffe7a6', '#d86f86', d))); x.restore(); }
});
/** The street behind the yard: houses, trees, two lamps, dark before the sun */
const skyline = () => plate('6.11 skyline', 2060, 300, (x, w, h) => { // foot = 250 = the horizon
  const r = K.prng(6113), sx = SUN611[0] + 70, near = (X) => 1 - clamp(Math.abs(X - sx) / 420), shade = (X, a, b) => mixc(a, b, near(X)); let X = -30;
  while (X < 2100) { const W0 = 120 + 120 * r(), H0 = 70 + 80 * r(), gap = r() < 0.3 ? 40 + 60 * r() : 4; if (Math.abs(X + W0 / 2 - sx) > 190) { const c = shade(X + W0 / 2, '#4a2a68', '#a85a62'), roof = 26 + 34 * r(); fill(x, poly([[X, 250], [X, 250 - H0], [X + W0 / 2, 250 - H0 - roof], [X + W0, 250 - H0], [X + W0, 250]]), grad(x, 0, 250 - H0 - roof, 0, 250, c, mixc(c, '#c9707a', 0.35))); const s = X + W0 / 2 < sx ? 1 : -1; line(x, s > 0 ? [[X + W0 / 2, 250 - H0 - roof], [X + W0, 250 - H0], [X + W0, 250]] : [[X + W0 / 2, 250 - H0 - roof], [X, 250 - H0], [X, 250]], '#ffcf8c', 2.4, { a: 0.75 }); for (let k = 0; k < 4; k++) if (r() < 0.45) { x.fillStyle = 'rgba(255,214,128,.8)'; x.fillRect(X + 18 + (k % 2) * (W0 - 60), 250 - H0 + 14 + (k >> 1) * 34, 15, 19); } if (r() < 0.6) fill(x, poly([[X + W0 * 0.68, 250 - H0 - 6], [X + W0 * 0.68, 250 - H0 - roof - 8], [X + W0 * 0.78, 250 - H0 - roof - 8], [X + W0 * 0.78, 250 - H0 + 2]]), c); } X += W0 + gap; }
  for (const [tx, R] of [[120, 62], [430, 48], [700, 40], [1420, 46], [1700, 70], [1980, 58]]) { const c = shade(tx, '#3a2160', '#8a4660'); line(x, [[tx, 252], [tx, 250 - R]], c, 9); fill(x, blob([[tx - R, 250 - R * 1.3], [tx - R * 0.6, 250 - R * 2.1], [tx + R * 0.2, 250 - R * 2.4], [tx + R * 0.9, 250 - R * 1.8], [tx + R, 250 - R * 1.1], [tx + R * 0.3, 250 - R * 0.6], [tx - R * 0.5, 250 - R * 0.6]], 1), c); }
  for (const lx of [560, 1560]) { line(x, [[lx, 252], [lx, 74], [lx + 34, 60]], '#3a2160', 6); fill(x, ell(lx + 40, 62, 16, 7), '#ffe0a0'); }
  x.fillStyle = grad(x, 0, 170, 0, 254, 'rgba(255,190,110,0)', 'rgba(255,196,116,.55)'); x.globalCompositeOperation = 'source-atop'; x.fillRect(0, 160, w, 100);
});
const YARDH = 1330; // from the horizon to 330 px under the picture, so that the camera can look down
const yard = (wet) => plate(`6.11 yard ${wet}`, 2060, YARDH, (x, w, h) => {
  const sx = SUN611[0] + 70, r = K.prng(6114);
  if (!wet) {
    x.fillStyle = gradR(x, sx, -10, 1500, [0, '#ffd894'], [0.07, '#f9ae6c'], [0.17, '#d98674'], [0.34, '#985f85'], [0.58, '#5b4286'], [0.8, '#3a2f74'], [1, '#262260']); x.fillRect(0, 0, w, h); speckR(x, sx, 0, 260, 1500, '#20184e', 0.42, { soft: 0.3, grain: 0.75 });
    x.save(); x.globalCompositeOperation = 'screen'; for (const [k, a] of [[0.9, 0.16], [0.42, 0.2], [0.16, 0.22]]) fill(x, poly([[sx - 60, 0], [sx + 60, 0], [sx + 60 + h * k, h], [sx - 60 - h * k * 0.9, h]]), grad(x, 0, 0, 0, h * 0.8, rgba('#ffcf86', a), rgba('#ff9d6a', 0))); x.restore();
    for (let i = 0; i < 2600; i++) { const u = r() ** 1.5, y = 6 + u * h, s = 0.5 + 5.2 * u * r(), X = r() * w; x.fillStyle = r() < 0.55 ? 'rgba(34,20,72,.5)' : 'rgba(255,214,160,.42)'; x.beginPath(); x.ellipse(X, y, s * 1.5, s * 0.6, 0, 0, 7); x.fill(); }
    for (const [X, y0, L, d] of [[260, 120, 700, 1], [1700, 60, 620, -1], [1260, 420, 480, 1]]) { const p = []; for (let i = 0; i <= 16; i++) { const u = i / 16; p.push([X + d * L * u * 0.8 + 40 * (r() - 0.5), y0 + L * u * 0.7 + 18 * (r() - 0.5)]); } line(x, p, '#2a1c54', 4, { a: 0.5 }); line(x, p.map(([a, b]) => [a + 2, b + 4]), '#ffcf96', 1.5, { a: 0.3 }); }
    // every pebble throws a shadow ten times as long as itself
    for (let i = 0; i < 520; i++) { const u = r() ** 1.35, y = 14 + u * (h - 20), X = r() * w, s = (1.1 + 10 * u) * (0.45 + 0.75 * r() ** 2), dx = X - sx, dy = y + 8, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, L = s * (6 + 7 * r()); fill(x, poly([[X - uy * s * 0.85, y + ux * s * 0.4], [X + ux * L, y + uy * L], [X + uy * s * 0.85, y - ux * s * 0.4]]), 'rgba(28,16,66,.62)'); fill(x, blob([[X - s, y], [X - s * 0.5, y - s * 0.8], [X + s * 0.5, y - s * 0.85], [X + s, y - s * 0.1], [X + s * 0.4, y + s * 0.4], [X - s * 0.6, y + s * 0.35]], 1), '#5c3f74'); x.lineWidth = Math.max(0.8, s * 0.24); x.strokeStyle = '#ffe2a8'; x.beginPath(); x.arc(X, y - s * 0.15, s * 0.78, Math.atan2(-uy, -ux) - 1, Math.atan2(-uy, -ux) + 1); x.stroke(); }
  } else {
    x.fillStyle = grad(x, 0, 0, 0, h, [0, '#f0bd92'], [0.03, '#c793a2'], [0.1, '#8a7ab4'], [0.24, '#4e5aa6'], [0.45, '#2c3a86'], [0.72, '#1a2464'], [1, '#121a4e']); x.fillRect(0, 0, w, h);
    x.save(); x.translate(0, 0); x.scale(1, -1.15); x.globalAlpha = 0.5; x.drawImage(skyline(), 0, -250); x.restore(); x.fillStyle = grad(x, 0, 60, 0, 300, 'rgba(78,90,166,0)', 'rgba(70,80,156,1)'); x.fillRect(0, 60, w, 240); x.fillStyle = grad(x, 0, 300, 0, h, [0, '#4650a0'], [0.3, '#2c3a86'], [0.65, '#1a2464'], [1, '#121a4e']); x.fillRect(0, 299, w, h);
    for (let i = 0; i < 9; i++) { const X = w * rn(i * 13 + 3), y = 200 + 1000 * rn(i * 17 + 4), R = 220 + 260 * rn(i * 19 + 5); x.save(); x.translate(X, y); x.scale(1, 0.24); x.fillStyle = gradR(x, 0, 0, R, [0, 'rgba(126,136,206,.3)'], [1, 'rgba(126,136,206,0)']); x.fillRect(-R, -R, 2 * R, 2 * R); x.restore(); }
    // the last light runs over the water towards us
    for (let i = 0; i < 150; i++) { const u = r() ** 1.3, y = 4 + u * h * 0.86, W0 = (26 + 210 * u) * (0.3 + r()), X = sx + (r() - 0.5) * (70 + 330 * u); x.fillStyle = `rgba(255,${206 - 40 * r()},${140 + 40 * r()},${(0.42 * (1 - u) ** 1.2 + 0.04) * (0.4 + 0.6 * r())})`; x.beginPath(); x.ellipse(X, y, W0, 1 + 4.6 * u * r(), 0, 0, 7); x.fill(); }
    for (let i = 0; i < 260; i++) { const u = r(), y = 10 + u * h, X = r() * w; x.fillStyle = r() < 0.6 ? 'rgba(170,182,240,.16)' : 'rgba(12,16,60,.3)'; x.beginPath(); x.ellipse(X, y, 20 + 110 * u * r(), 0.8 + 2.4 * u, 0, 0, 7); x.fill(); }
    speck(x, 0, h, 0, h * 0.3, '#0b1040', 0.5, { soft: 0.4, grain: 0.7 });
  }
});
/** Sky, street and ground. dy = how far the picture has slid up while the camera looks down, wet 0…1 */
export function schoolyard(ctx, t, { dy = 0, wet = 0 } = {}) {
  const top = 330 + dy;
  if (top > -60) {
    ctx.drawImage(eveningSky(), -70, -90 + dy * 0.86);
    if (wet > 0) { ctx.save(); ctx.globalAlpha *= 0.82 * wet; ctx.fillStyle = grad(ctx, 0, -60, 0, 330 + dy, '#1c2056', [0.6, '#4c4684'], '#b58a94'); ctx.fillRect(-70, -90, 2060, 430 + Math.max(0, dy)); ctx.restore(); }
    lowSun(ctx, t, [SUN611[0], SUN611[1] + dy], 46, 1 - 0.9 * wet, { beams: 0.8 });
    ctx.drawImage(skyline(), -70, 82 + dy);
  }
  if (wet < 1) crisp(ctx, yard(0), -70, top); if (wet > 0) { ctx.save(); ctx.globalAlpha *= wet; crisp(ctx, yard(1), -70, top); ctx.restore(); }
}
/** The chalk: words(i) 0…1 how far word i is written, gone(i) 0…1 how far box i has run away (4 = the golden half circle) */
export function hopscotch(ctx, t, V, { words = () => 0, gone = () => 0, glow: g = 0 } = {}) {
  const put = (im, q, i, opt) => { const w = gone(i); if (w >= 1) return; ctx.save(); ctx.globalAlpha *= 1 - E.sio(clamp(w * 1.25)); layGround(ctx, V, im, q, opt); ctx.restore(); if (w > 0) { const v = E.sio(w); ctx.save(); ctx.globalAlpha *= 0.5 * Math.sin(Math.PI * Math.min(1, w)) ** 0.8; layGround(ctx, V, im, { ...q, Z0: q.Z0 - 0.34 * v * (q.Z0 / 2), Z1: q.Z1 - 0.12 * v }, { ...opt, wave: (y) => 14 * v * Math.sin(y * 0.045 + i * 2) }); ctx.restore(); } };
  const at = (row) => ({ X: PATHX, W: HOPBOXW * (HOPROWS[row]?.n ?? 1), Z0: ROWZ[row], Z1: ROWZ[row + 1] });
  { const [hx, hy] = V.g(PATHX, 6.14), a = (0.5 + 0.12 * sway(t, 3, 0.7) + 0.6 * g) * (1 - gone(4)); if (a > 0.01) wash(ctx, hx, hy, 330, '#ffc85a', 0.62 * a, { op: 'screen', sy: 0.3 }); }
  put(heaven(), at(4), 4, {});
  for (const [row, i] of [[3, 3], [2, 1], [1, 0], [0, -1]]) { ctx.save(); if (!row) ctx.globalAlpha *= 0.7; put(hopRow(row), at(row), i, {}); ctx.restore(); }
  HOPW.forEach(([, X, row], i) => { const u = clamp(words(i)); if (u > 0) put(chalkWord(i), { ...at(row), X, W: HOPBOXW }, i, { part: [0, 0.1 + 0.9 * u] }); });
}
/** Where the chalk lands: on the four boxes, then in the golden half circle, where its shadow covers no word */
export const boxMid = (i) => [[PATHX, 2.28], [PATHX - HOPBOXW / 2, 3.12], [PATHX + HOPBOXW / 2, 3.12], [PATHX, 4.36], [PATHX + 0.02, 6.2]][i];
/** The piece of chalk that he throws: it hops from box to box and writes the words. X, Z, Y = height, L = length in metres */
export const chalkPiece = (ctx, x, y, L, r = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); solid(ctx, rrect(-L / 2, -L * 0.13, L, L * 0.26, L * 0.08), { fill: '#fff1d8', light: [0.6, -1], lit: '#ffffff', litW: L * 0.1, shade: '#c892a4', shadeW: L * 0.14, rim: '#ffe7ad', rimW: Math.max(1, L * 0.03), rimA: 1 }); ctx.restore(); };
export function hopChalk(ctx, V, X, Z, Y, L, { spin = 0 } = {}) {
  const [gx, gy, k] = V.g(X, Z), s = L * k * 0.5, dx = gx - SUN611[0], dy = gy - V.hz, d = Math.hypot(dx, dy) || 1;
  const flat = Math.abs(Math.cos(spin)), n = s * (1.3 + 5.2 * Y + 1.8 * (1 - flat)), w = s * (0.3 + 0.62 * flat), sx = gx + (dx / d) * n, sy = gy + (dy / d) * n; // the shadow turns with it
  fill(ctx, poly([[gx - w, gy - s * 0.1], [gx + w, gy - s * 0.1], [sx + w * 1.14, sy], [sx - w * 1.14, sy]]), grad(ctx, gx, gy, sx, sy, `rgba(28,16,66,${0.56 / (1 + 1.6 * Y)})`, 'rgba(28,16,66,0)'));
  chalkPiece(ctx, gx, gy - Y * k - s * 0.3, L * k, spin);
}
/** He with the chalk: dark blue pullover, no face. back 0…1 the arm swings back, reach 0…1 it points along the boxes, idle 0…1 it hangs down (his hand is empty). The hand runs on a circle round the shoulder, the elbow stays behind it */
export function himWithChalk(ctx, x, y, h, t, { back = 0, reach = 0, idle = 0, look = 0, shadow = 1, light = [1, -0.35], toss = -1 } = {}) {
  const k = h / 100; if (shadow > 0) { const dx = x - SUN611[0], dy = 700, L = 6.4 * k; ctx.save(); ctx.globalAlpha *= 0.62 * shadow; fill(ctx, poly([[x - 9 * k, y - 0.5 * k], [x + 11 * k, y - 1.5 * k], [x + 6 * k + dx * 1.7, y + dy], [x - 44 * k + dx * 1.7, y + dy]]), grad(ctx, 0, y, 0, y + L * 60, '#1d1450', 'rgba(29,20,80,0)')); ctx.restore(); }
  const dip = toss > 0 && toss < 1 ? 1.6 * Math.cos(Math.PI * 2 * toss) : 0, a = E.sio(back), b = E.sio(reach), [sx, sy] = K.POSES.stand(t, { ph: 1.4 }).sh, ang = lerp(lerp(lerp(0.62, 1.42, idle), 2.12, a), 0.36, b), len = lerp(lerp(lerp(25.5, 32.4, idle), 32.8, a), 33.2, b), hand = [sx + len * Math.cos(ang), sy + 2 + len * Math.sin(ang) + dip * (1 - b)];
  const m = K.person(ctx, x, y, h, t, { pose: 'stand', dir: 1, wear: 'e6him', hair: 'round', skin: S3.SK4.tan, look, light, rim: '#ffe0a4', rimA: 1, hand, bend: 1, ph: 1.4 });
  if (toss > -2) { const u = clamp(toss), g = ang - 0.62; chalkPiece(ctx, m.hand[0] + (5.2 * Math.cos(g) + 1.4 * Math.sin(g)) * k, m.hand[1] + (5.2 * Math.sin(g) - 2.6 * Math.cos(g)) * k - 4 * u * (1 - u) * 19 * k, 7.4 * k, -0.62 + g - TAU * u); } return m; // −2: his hand is empty
}
Object.assign(K.WEAR, { e6him: { m: { fill: '#24346f', lit: '#6f86d0', shade: '#111a4a', dark: '#0b1138', seam: '#111a4a' }, hem: 41, leg: { fill: '#3a3458', lit: '#8a7a9c', shade: '#1c1838', dark: '#141030' } } });
const himMirror = () => plate('6.12 him in the water', 520, 760, (x) => { x.translate(0, 40); x.scale(1, -1); himWithChalk(x, 230, 0, 640, 3, { shadow: 0, idle: 1, light: [1, 0.2], toss: -2 }); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(40,46,120,.55)'; x.fillRect(0, 0, 520, 760); x.globalCompositeOperation = 'destination-out'; x.fillStyle = grad(x, 0, 60, 0, 740, 'rgba(0,0,0,.1)', [0.6, 'rgba(0,0,0,.5)'], 'rgba(0,0,0,.95)'); x.fillRect(0, 0, 520, 760); });
/** What stands behind him in the wet ground, broken by the water: rough = px of the waves */
export function inTheWater(ctx, t, x, y, h, a, rough) { if (a <= 0) return; const im = himMirror(), k = h / 640; ctx.save(); ctx.globalAlpha *= a; const y0 = y - 40 * k; pixelRows(ctx, Math.max(-60, y0), Math.min(1130, y0 + 760 * k), 1, (Y, g, lap) => { const j0 = clamp((Y - y0) / k, 0, 760), j1 = clamp((Y + g - y0) / k, 0, 760), j = (j0 + j1) / 2; if (j1 - j0 > 0.01) ctx.drawImage(im, 0, j0, 520, j1 - j0, x - 230 * k + rough * Math.sin(j * 0.07 + t * 5) * (0.3 + j / 500), Y, 520 * k, g + lap); }); ctx.restore(); }

// ---------- rain ----------
/** Rings on the ground. n per second, r = radius in metres. calm = [x0, y0, x1, y1, share]: there the rain has almost stopped */
export function rainRings(ctx, t, V, amount, { calm = null, seed = 0 } = {}) {
  if (amount <= 0) return; const N = 84; ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < N; i++) { const per = 0.95 + 0.5 * rn(i * 3 + seed), c = Math.floor(t / per + rn(i * 5 + seed)), u = (t / per + rn(i * 5 + seed)) % 1, id = i * 131 + c * 17 + seed; if (rn(id + 3) > amount) continue; const v = rn(id + 1) ** 0.62, y = Math.max(V.hz + 40, -40) + v * (1120 - Math.max(V.hz + 40, -40)), x = -20 + 1960 * rn(id + 2), k = (y - V.hz) / V.H; if (calm && x > calm[0] && x < calm[2] && y > calm[1] && y < calm[3] && rn(id + 4) < calm[4]) continue;
    const R = (0.03 + 0.2 * E.outQ(u)) * k, f = 0.34, al = (1 - u) ** 1.4; ctx.strokeStyle = '#d6def8'; ctx.globalAlpha = 0.75 * al; ctx.lineWidth = Math.max(0.8, 0.006 * k * (1 - 0.5 * u)); ctx.beginPath(); ctx.ellipse(x, y, R, R * f, 0, 0, 7); ctx.stroke(); if (u > 0.2) { ctx.globalAlpha = 0.4 * al; ctx.beginPath(); ctx.ellipse(x, y, R * 0.56, R * 0.56 * f, 0, 0, 7); ctx.stroke(); }
    if (u < 0.16) { const s = Math.sin((u / 0.16) * Math.PI) * 0.055 * k; ctx.globalAlpha = 0.85; ctx.lineWidth = Math.max(1, 0.007 * k); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - s); ctx.stroke(); } }
  ctx.restore();
}
export function rainFall(ctx, t, amount) { if (amount <= 0) return; ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 90; i++) { if (rn(i * 7 + 2) > amount) continue; const z = rn(i * 11 + 1), v = 1500 + 1900 * z, L = 40 + 120 * z, y = ((t * v + 1400 * rn(i * 3 + 4)) % 1500) - 180, x = -40 + 2000 * rn(i * 5 + 1 + 3 * Math.floor((t * v + 1400 * rn(i * 3 + 4)) / 1500)) - 0.06 * y; ctx.strokeStyle = '#dfe6ff'; ctx.globalAlpha = 0.1 + 0.26 * z; ctx.lineWidth = 0.9 + 1.9 * z; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 0.06 * L, y + L); ctx.stroke(); } ctx.restore(); }
/** One single drop: falls, bursts, leaves a dark wet spot */
export function oneDrop(ctx, V, t, t0, X, Z, wet = 1) { const [x, y, k] = V.g(X, Z), d = t - t0; if (d < -0.22) return; if (d < 0) { const u = (d + 0.22) / 0.22; line(ctx, [[x + 6, lerp(-200, y, u) - 70], [x, lerp(-200, y, u)]], '#eaf0ff', 0.012 * k, { a: 0.9 }); return; } const s = E.outC(seg(d, 0, 0.3)); fill(ctx, ell(x, y, 0.085 * k * s, 0.03 * k * s), `rgba(30,18,70,${0.6 * wet})`); const u = seg(d, 0, 0.75); if (u < 1) { ctx.save(); ctx.globalAlpha *= (1 - u) ** 1.3; ctx.strokeStyle = '#fff0d8'; ctx.lineWidth = Math.max(1, 0.012 * k * (1 - 0.6 * u)); ctx.beginPath(); ctx.ellipse(x, y, (0.03 + 0.26 * E.outQ(u)) * k, (0.03 + 0.26 * E.outQ(u)) * k * 0.34, 0, 0, 7); ctx.stroke(); for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.12 + 0.76 * (i / 6)), v = (0.5 + 0.4 * rn(i * 3 + X * 100)) * k, w = d * 1.6; fill(ctx, circ(x + Math.cos(a) * v * w * 0.42, y + Math.sin(a) * v * w * 0.62 + 1.9 * k * w * w * 0.62, Math.max(0.6, 0.012 * k * (1 - u))), '#fff4e2'); } ctx.restore(); } }

/** 6.12 · the sentence in the water: three lines, each word comes up on its own time and grows calm. rough(i) = px of its waves, show(i) 0…1 */
const SURE = [['“NOBODY'], ['IN', 'THE', 'WORLD'], ['KNOWS', 'FOR', 'SURE”']];
const SUREW = 1520, sureLine = (i) => plate(`6.12 line ${i}`, SUREW, 260, (x, w, h) => { const s = SURE[i].join(' '), size = 210; x.shadowColor = 'rgba(255,206,120,.55)'; x.shadowBlur = 26; type(x, s, 40, 192, { size, col: '#fff2cc' }); x.shadowBlur = 0; type(x, s, 40, 192, { size, col: '#fffaea' }); });
export function sentenceInWater(ctx, t, { show, rough, a = 1, x = 640, ys = [392, 566, 768], sizes = [142, 146, 152] } = {}) {
  if (a <= 0 || NOSURE.on) return; let n = 0; ctx.save(); ctx.globalAlpha *= a;
  SURE.forEach((words, i) => { const k = sizes[i] / 210, im = sureLine(i), full = words.join(' '); let from = 0; words.forEach((w, j) => { const v = show(n), R = rough(n); n++; const a0 = from ? textW(full.slice(0, from), { size: 210 }) : 0, a1 = textW(full.slice(0, from + w.length), { size: 210 }); from += w.length + 1; if (v <= 0.005) return; const s0 = (j ? 40 + a0 : 0) , s1 = j === words.length - 1 ? SUREW : 40 + a1 + 12;
    ctx.save(); ctx.globalAlpha *= v; const top = ys[i] - 192 * k, X = x + (s0 - 40) * k, W = (s1 - s0) * k, r = R - 0.7; if (r < 0.05) ctx.drawImage(im, s0, 0, s1 - s0, 260, X, top, W, 260 * k); else pixelRows(ctx, top, top + 260 * k, 1, (y, g, lap) => { const q0 = clamp((y - top) / k, 0, 260), q1 = clamp((y + g - top) / k, 0, 260), q = (q0 + q1) / 2; if (q1 - q0 > 0.01) ctx.drawImage(im, s0, q0, s1 - s0, q1 - q0, X + r * (Math.sin(q * 0.05 + t * 6 + i) + 0.5 * Math.sin(q * 0.115 - t * 8 + j)), y, W, g + lap); }); ctx.restore(); }); }); ctx.restore();
}
/** Quite near, out of focus: grass at the edge of the yard. It leaves the picture faster than the ground when the camera looks down */
export function yardFront(ctx, t, dy = 0) {
  if (dy < -330) return; const im = plate('6.11 near things', 2060, 520, (x) => { const [im, c] = canvas(2060, 520), r = K.prng(6119);
    for (const [x0, x1, n, H0] of [[1660, 2080, 130, 470], [-20, 210, 70, 400]]) for (let i = 0; i < n; i++) { const X = lerp(x0, x1, r()), side = x0 > 0 ? (X - x0) / (x1 - x0) : 1 - (X - x0) / (x1 - x0), h = H0 * (0.35 + 0.65 * r()) * (0.18 + 0.82 * side), b = (r() - 0.5) * 120 + (x0 > 0 ? -30 : 30), w = 5 + 6 * r(); c.beginPath(); c.moveTo(X - w, 524); c.quadraticCurveTo(X + b * 0.15 - w * 0.4, 524 - h * 0.6, X + b, 524 - h); c.quadraticCurveTo(X + b * 0.15 + w * 0.8, 524 - h * 0.55, X + w, 524); c.fillStyle = r() < 0.2 ? '#6a3a70' : r() < 0.6 ? '#1d1144' : '#2a1854'; c.fill(); }
    x.filter = 'blur(4px)'; x.drawImage(im, 0, 0); x.filter = 'none'; }), w = 3 * sway(t, 4, 0.4);
  ctx.drawImage(im, 0, 0, 900, 520, -70 + w + 1.6 * dy, 620 + 0.25 * dy, 900, 520); ctx.drawImage(im, 900, 0, 1160, 520, 830 + w - 1.7 * dy, 620 + 0.25 * dy, 1160, 520);
}

// =====================================================================================================================
// F · THE PARTY GAME (6.13 and 6.14): a long bright wall, the garland is only a shadow on it. Blindfolded, everybody pins a different year. x, y in px of the wall, pan = how far the camera has gone to the right
// =====================================================================================================================
const PARTYW = 3990, FOOT13 = 896;
const partyWall = () => plate('6.13 wall', PARTYW, 1200, (x, w, h) => { // from (-70, -60)
  x.translate(70, 60); x.fillStyle = grad(x, 0, 0, 2600, 900, '#f1b490', [0.4, '#eaa58e'], [0.75, '#dd9490'], '#cf8896'); x.fillRect(-70, -60, w, h);
  speck(x, 1400, -80, 1400, 520, '#b8687e', 0.32, { soft: 0.6 });
  // two tall windows somewhere on the left throw their light on it
  const pane = (X, n, W0) => { for (let i = 0; i < n; i++) for (const [a, b] of [[-90, 330], [368, 838]]) { const x0 = X + i * (W0 + 34), s = (y) => 0.27 * (y + 60); fill(x, poly([[x0 + s(a), a], [x0 + W0 + s(a), a], [x0 + W0 + s(b), b], [x0 + s(b), b]]), grad(x, x0, a, x0 + W0, b, '#fff3d0', [0.6, '#ffe7ba'], '#ffd9a6')); } };
  pane(-250, 4, 400); pane(1880, 3, 400); pane(3260, 2, 420); speckR(x, 420, 300, 200, 1200, '#f0a07e', 0.2, { soft: 0.4, grain: 0.7 }); speckR(x, 2400, 300, 200, 1100, '#f0a07e', 0.2, { soft: 0.4, grain: 0.7 });
  for (let i = 0; i < 260; i++) { x.fillStyle = rn(i) < 0.5 ? 'rgba(160,90,100,.12)' : 'rgba(255,250,226,.35)'; x.fillRect(-70 + w * rn(i * 3 + 1), -60 + 940 * rn(i * 7 + 2), 2 + 9 * rn(i * 5), 1.4); }
  // skirting board, then the floor
  x.fillStyle = grad(x, 0, 846, 0, FOOT13, '#fff0dc', [0.2, '#f6d8c4'], '#c99a9c'); x.fillRect(-70, 846, w, FOOT13 - 846); x.fillStyle = 'rgba(150,84,104,.55)'; x.fillRect(-70, 841, w, 5); x.fillStyle = grad(x, 0, FOOT13, 0, 1140, '#8f5670', [0.08, '#c07a72'], [0.5, '#a8627a'], '#6c3f72'); x.fillRect(-70, FOOT13, w, 260);
  for (let i = 0; i < 46; i++) { const X = -400 + i * 96; line(x, [[X, FOOT13], [X - 0.55 * (1700 - X) * 0.3, 1150]], '#6c3f68', 3, { a: 0.4 }); } for (let i = 0; i < 8; i++) { const X = 60 + i * 440; x.save(); x.globalAlpha = 0.34; fill(x, poly([[X, FOOT13 + 4], [X + 230, FOOT13 + 4], [X + 330, 1150], [X + 40, 1150]]), '#ffd9a0'); x.restore(); }
});
/** The garland: 52 little flags on a line, one sees only their shadow */
const FLAGN = 57, FLAGDX = 71.5, stringY = (x) => { const L = 858, u = (((x + 40) % L) + L) % L / L; return 44 + 150 * 4 * u * (1 - u) + 10 * Math.sin(x * 0.004); };
export const flagAt = (i, t) => { const x = -34 + i * FLAGDX; return { x, y: stringY(x), r: 0.05 * Math.sin(t * 1.5 + i * 0.6) + 0.03 * Math.sin(t * 2.3 + i * 1.7), s: 1 }; };
const flagShape = ([x, y, r, s]) => poly(xf([[-27, 0], [27, 0], [0, 74]], { x, y, s, r }));
export const FLAGCOL = '#b9747c', NOFLAGS = { on: false }, NOSURE = { on: false };
export const oneFlag = (ctx, x, y, r, s, col = FLAGCOL, a = 0.62) => { if (s < 0.03 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a; fill(ctx, flagShape([x, y, r, s]), col); ctx.restore(); };
export function partyRoom(ctx, t, pan) {
  ctx.drawImage(partyWall(), -70 - pan, -60);
  const pts = []; for (let x = -80; x < PARTYW; x += 26) if (x - pan > -80 && x - pan < 2020) pts.push([x - pan, stringY(x)]); line(ctx, pts, FLAGCOL, 4, { a: 0.6 });
  if (NOFLAGS.on) NOFLAGS.draw?.(ctx); else for (let i = 0; i < FLAGN; i++) { const f = flagAt(i, t); if (f.x - pan > -60 && f.x - pan < 1990) oneFlag(ctx, f.x - pan, f.y, f.r, f.s); }
}
/** Quite near and dark: a cake on the corner of a table, and paper streamers that hang down. They pass faster than the wall */
const ribbon = (key, len, front, back) => plate(`6.13 ribbon ${key}`, 200, len + 30, (x) => { // a curled strip of paper: the half turns behind are darker and narrower
  const [m, c] = canvas(200, len + 30), n = len / 92, P = (u) => { const a = u * n * TAU, R = 34 * (0.55 + 0.45 * Math.min(1, u * 3)); return [100 + R * Math.sin(a) + 12 * Math.sin(u * 5), u * len, Math.cos(a)]; };
  for (const side of [-1, 1]) for (let i = 0; i < 400; i++) { const [x0, y0, z0] = P(i / 400), [x1, y1] = P((i + 1.6) / 400); if (Math.sign(z0) !== side) continue; const w = 9 + 15 * Math.abs(z0); fill(c, poly([[x0, y0 - w * 0.2], [x1, y1 - w * 0.2], [x1, y1 + w], [x0, y0 + w]]), side < 0 ? back : mixc(front, '#ffc7a0', 0.34 * clamp(-Math.sin((i / 400) * n * TAU)))); }
  x.filter = 'blur(2.4px)'; x.drawImage(m, 0, 0); x.filter = 'none'; });
const RIBBONS = [[70, 470, '#7a3f86', '#34184e', 0], [196, 300, '#a45a86', '#5a2c62', 2], [1830, 380, '#7a3f86', '#34184e', 4], [2720, 330, '#a45a86', '#5a2c62', 5], [2850, 520, '#7a3f86', '#34184e', 1], [4400, 420, '#7a3f86', '#34184e', 3], [4520, 260, '#a45a86', '#5a2c62', 6]];
export function partyFront(ctx, t, pan) {
  const im = plate('6.13 cake', 760, 470, (x) => { const [m, c] = canvas(760, 470); fill(c, poly([[40, 330], [760, 330], [760, 470], [70, 470]]), '#4a2560'); fill(c, rrect(20, 306, 760, 34, 10), '#6a3872'); fill(c, ell(330, 304, 230, 20), '#5a2f68'); solid(c, rrect(150, 170, 360, 130, 22), { fill: '#6c3a74', light: [-0.6, -0.8], lit: '#e79a8c', litW: 26, shade: '#3a1c52', shadeW: 60 }); for (let i = 0; i < 9; i++) fill(c, ell(168 + i * 41, 186, 24, 26 + 10 * rn(i * 3)), '#8a4a80'); for (let i = 0; i < 6; i++) { solid(c, rrect(196 + i * 52, 96, 12, 78, 3), { fill: '#7a4486', light: [-1, 0], lit: '#ffc99a', litW: 5 }); } x.filter = 'blur(5px)'; x.drawImage(m, 0, 0); x.filter = 'none'; });
  const gifts = plate('6.14 gifts', 700, 420, (x) => { const [m, c] = canvas(700, 420), box = (X, Y, w, h, f, band) => { solid(c, rrect(X, Y, w, h, 8), { fill: f, light: [-0.6, -0.8], lit: '#e79a8c', litW: 24, shade: '#2c1446', shadeW: 60 }); fill(c, rrect(X - 8, Y - 6, w + 16, 40, 8), mixc(f, '#ffb48c', 0.16)); fill(c, rrect(X + w * 0.42, Y - 6, w * 0.16, h + 6, 0), band); for (const d of [-1, 1]) solid(c, blob([[X + w / 2, Y - 8], [X + w / 2 + d * 34, Y - 52], [X + w / 2 + d * 82, Y - 46], [X + w / 2 + d * 70, Y - 12]], 0.9), { fill: band, light: [-0.6, -0.8], lit: '#ffd0a0', litW: 8 }); };
    box(60, 90, 300, 330, '#5a2c6a', '#8a4a86'); box(300, 210, 260, 210, '#6c3568', '#a8627e'); x.filter = 'blur(5px)'; x.drawImage(m, 0, 0); x.filter = 'none'; });
  const near = 1.45 * pan; if (near < 2000) ctx.drawImage(im, 1390 - near, 690); if (near > 700) ctx.drawImage(gifts, 2560 - near, 720);
  for (const [X, L, f, b, ph] of RIBBONS) { const x0 = X - near; if (x0 < -160 || x0 > 2060) continue; ctx.save(); ctx.translate(x0, -34); ctx.rotate(0.035 * sway(t, ph, 0.9)); ctx.drawImage(ribbon(ph, L, f, b), -100, 0); ctx.restore(); }
}
/** Somebody before a wall that is lit from the left: painted once, laid down twice, first as a shadow on the wall */
export function beforeWall(ctx, draw, [x0, y0, x1, y1], { dx = 74, dy = 14, col = '#a65f74', a = 0.42 } = {}) {
  const m = ctx.getTransform(), q = m.a, w = ctx.canvas.width, h = ctx.canvas.height, bx = Math.max(0, Math.floor(m.a * x0 + m.e)), by = Math.max(0, Math.floor(m.d * y0 + m.f)), bw = Math.min(w, Math.ceil(m.a * x1 + m.e)) - bx, bh = Math.min(h, Math.ceil(m.d * y1 + m.f)) - by; if (bw < 2 || bh < 2) return;
  const [[A, ax], [B, rx]] = pair(w, h); ax.reset(); ax.setTransform(m); ax.save(); draw(ax); ax.restore();
  rx.reset(); rx.drawImage(A, bx, by, bw, bh, bx, by, bw, bh); rx.globalCompositeOperation = 'source-in'; rx.fillStyle = col; rx.fillRect(bx, by, bw, bh);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(B, bx, by, bw, bh, bx + dx * q, by + dy * q, bw, bh); ctx.restore(); ctx.drawImage(A, bx, by, bw, bh, bx, by, bw, bh); ctx.restore();
}
/** The blindfold on a head of the kit. down 0…1: from the eyes to the neck */
const blindfold = (c, [hx, hy], k, D, tilt, t, ph, down = 0) => { const M = (p) => xf(p, { x: hx - 1.2 * k * D * down, y: hy + 11.6 * k * down, s: k * (1 - 0.1 * down), r: (tilt * (1 - down) - 0.1 * down) * D, flip: D }), w = 1.6 * sway(t, ph, 1.6), m = { fill: '#fff1d6', light: [-0.8, -0.5], lit: '#ffffff', litW: 1.4 * k, shade: '#c293a4', shadeW: 2.4 * k }; solid(c, blob(M([[-7.8, -1.6], [-11.6, 0.4 + w * 0.3], [-13.4, 5 + w], [-11.4, 5.6 + w], [-9.6, 2.2], [-7.4, 0.2]]), 0.9), m); solid(c, blob(M([[-7.6, -1.2], [-9.6, 3 + w * 0.4], [-10.2, 8.4 + w], [-8.2, 8.4 + w], [-7.4, 3.6], [-6.4, 0.4]]), 0.9), m); solid(c, blob(M([[-8.3, -3.8], [-2, -4.6], [5.4, -4], [7.5, -2.9], [7.8, -0.3], [5, 0.3], [-1, 0.2], [-8, 0.6]]), 0.55), m); fill(c, circ(...M([[-8.2, -1.4]])[0], 1.5 * k), '#e6c4b8'); };
const partyHat = (c, [hx, hy], k, D, tilt) => { const M = (p) => xf(p, { x: hx, y: hy, s: k, r: (tilt - 0.12) * D, flip: D }), cone = poly(M([[-6.6, -6.6], [5.2, -7.4], [0.4, -22]])); solid(c, cone, { fill: '#8a5ac0', light: [-0.8, -0.4], lit: '#d6b4f4', litW: 2.6 * k, shade: '#4a2a86', shadeW: 3.4 * k }); clipTo(c, cone, () => { for (let i = 0; i < 3; i++) line(c, M([[-8, -9 - i * 4.4], [7, -12.4 - i * 4.4]]), '#ffd97a', 1.5 * k); }); fill(c, circ(...M([[0.4, -22]])[0], 2 * k), '#ffe9a8'); };
/** A guest. x, y = between the feet, hand/handF in units, band −1 (none) or 0 (on the eyes) … 1 (round the neck) */
/** Between standing (0) and walking (1), joint by joint */
const amble = (w) => (t, o) => { const a = K.POSES.stand(t, o); if (w <= 0) return a; const b = K.POSES.walk(t, o); if (w >= 1) return b; const m = {}; for (const k of Object.keys(b)) m[k] = Array.isArray(b[k]) && Array.isArray(a[k]) ? b[k].map((v, i) => lerp(a[k][i], v, w)) : typeof b[k] === 'number' ? b[k] * w : b[k]; return m; };
export function guest(ctx, t, x, y, h, { dir = 1, wear = 'i6plum4', hair = 'short', skin = S3.SK4.tan, phase = 0, stride = 0, look = 0, hand = null, handF = null, band = 0, hat = 0, ph = 0, reach = 40, extra = null } = {}) {
  const k = h / 100; let out;
  beforeWall(ctx, (c) => { out = K.person(c, x, y, h, t, { pose: amble(E.sio(clamp(stride / 5))), dir, wear, hair, skin, phase, stride, look, hand, handF, light: [-0.9, -0.5], rim: '#fff4d2', rimA: 1, ph }); if (hat) partyHat(c, out.head, k, dir, -look * 0.5); if (band >= 0) blindfold(c, out.head, k, dir, -look * 0.5, t, ph + 1, band); if (extra) extra(c, out, k); }, [x - 46 * k, y - 126 * k, x + 46 * k, y + 6 * k]);
  return out;
}
/** A card on a pin: (x, y) = the pin. lines of text, a = angle, pinned 0…1 */
export function pinCard(ctx, x, y, lines, { w = 290, h = 150, size = 112, a = 0, off = 0.32, face = 1 } = {}) { // off: how far the middle of the card is from the pin, in widths; face −1 … 1: turned round, one sees its blank back below 0
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(Math.max(0.03, Math.abs(face)), 1); ctx.save(); ctx.translate(off * w, 0);
  ctx.save(); ctx.globalAlpha *= 0.4; fill(ctx, poly([[-w / 2 + 18, -10], [w / 2 + 18, -10], [w / 2 + 24, h - 4], [-w / 2 + 24, h - 4]]), '#a05a70'); ctx.restore();
  const card = poly([[-w / 2, -20], [w / 2, -20], [w / 2 + 1, h - 20], [-w / 2 - 1, h - 20]]); solid(ctx, card, { fill: '#fffaf0', light: [-0.6, -0.8], lit: '#ffffff', litW: 14, shade: '#ecc9bc', shadeW: 40, shadeA: 0.6 }); wire(ctx, card, '#d9a89c', 1.6, 0.7);
  if (face < 0) clipTo(ctx, card, () => speck(ctx, w / 2, h, -w / 2, 0, '#d9a99f', 0.6, { soft: 0.3 })); else lines.forEach((s, i) => type(ctx, s, 0, h / 2 - 18 + size * 0.34 + (i - (lines.length - 1) / 2) * size * 0.98, { size, col: '#23235e', align: 'center' })); ctx.restore();
  fill(ctx, ell(5, 7, 9, 6), 'rgba(120,60,80,.4)'); solid(ctx, circ(0, 0, 10), { fill: '#e9a72c', light: [-0.6, -0.8], lit: '#fff2b8', litW: 6, shade: '#9a5a1c', shadeW: 6 }); ctx.restore();
}
/** Swings out after it has been pinned: T = seconds since then */
export const dangle = (T, a0, rest) => rest + (a0 - rest) * Math.exp(-3.1 * Math.max(0, T)) * Math.cos(10.5 * Math.max(0, T));
/** Letters of the sentence in the water, where they stand: [letter, x, y (base line), size] */
export const sureLetters = ({ x = 640, ys = [392, 566, 768], sizes = [142, 146, 152] } = {}) => SURE.flatMap((words, i) => { const s = words.join(' '), k = sizes[i] / 210; return [...s].map((ch, j) => ({ ch, j })).filter(({ ch }) => ch !== ' ').map(({ ch, j }) => ({ ch, x: x + textW(s.slice(0, j), { size: 210 }) * k + (textW(ch, { size: 210 }) * k) / 2, y: ys[i], size: sizes[i] })); });
/** 6.12 → 6.13 · every letter becomes one little flag of the garland. u 0…1, lit = how far the light of the wall has come (0…1 at a place) */
export function lettersToFlags(ctx, t, u, lit, pan = 0) {
  const A = sureLetters().sort((p, q) => p.x - q.x), n = A.length, first = 0;
  A.forEach((c, i) => { const f = flagAt(first + i, t), v = E.sio(seg(u, 0.24 + 0.16 * rn(i * 3 + 5), 0.86 + 0.14 * rn(i * 7 + 1))), cx = c.x, cy = c.y - c.size * 0.34, X = lerp(cx, f.x - pan, v), Y = lerp(cy, f.y + 30, v) - 70 * Math.sin(Math.PI * v) * (0.4 + rn(i)), L = lit(X, Y), g = E.sio(seg(v, 0.12, 0.5)), col = mixc('#fffaea', FLAGCOL, step(L));
    if (g < 1) { ctx.save(); ctx.globalAlpha *= (1 - g) * lerp(1, 0.85, L) * E.sio(seg(u, 0, 0.12)); ctx.translate(X, Y); ctx.rotate(0.5 * g * (rn(i) - 0.5)); ctx.scale(1 - 0.5 * g, 1 - 0.5 * g); type(ctx, c.ch, 0, c.size * 0.34, { size: c.size, col, align: 'center' }); ctx.restore(); }
    if (g > 0) oneFlag(ctx, X, Y - 30 * (0.4 + 0.6 * g), lerp(0.9 * (rn(i * 5) - 0.5), f.r, v), 0.4 + 0.6 * g, col, g * lerp(0.95, 0.62, L)); });
  for (let i = first + n; i < first + n + 3; i++) { const f = flagAt(i, t), v = seg(u, 0.6, 0.95); oneFlag(ctx, f.x - pan, f.y, f.r, E.outC(v), FLAGCOL, 0.62); }
}
/** Your hand from below on the right, the golden dot on its finger. press 0…1 */
export const { stick5, dot5 } = S5;

// =====================================================================================================================
// G · THE PARADE (6.15, 6.16): a street like a canyon, seen from below. The disc comes as a balloon, as big as a house, on ropes. AGI HAS ARRIVED. You put your hand up, as at school
// =====================================================================================================================
const FV15 = () => S4.view({ x: 0, y: 1.3, z: 0, pitch: -0.3, F: 900, cx: 1030, cy: 600 }), ZB = 24;
const HOUSES15 = { '-1': [[4, 13, 20, '#5a3f8c'], [13, 18.5, 17, '#3f3c86'], [18.5, 26, 21.5, '#6b4691'], [26, 33, 16, '#46408c'], [33, 43, 19, '#5d458f'], [43, 55, 15.5, '#4c478f'], [55, 72, 18, '#7a5a9a']], 1: [[4, 11.5, 18.5, '#46408c'], [11.5, 19, 22.5, '#6b4691'], [19, 24.5, 16.5, '#403d88'], [24.5, 34, 20.5, '#5a3f8c'], [34, 42, 16.5, '#6d4b94'], [42, 56, 20, '#4a458e'], [56, 72, 16, '#7a5a9a']] };
const festStreet = () => plate('6.15 street', 2060, 1200, (x, w, h) => {
  const V = FV15(), near = (Z) => 1 / (1 + ((Z - ZB) / 13) ** 2), far = (Z) => clamp((Z - 26) / 60) ** 0.8, tint = (c, Z, k = 0.62) => mixc(mixc(c, '#46b4dc', k * near(Z)), '#f0b4a6', 0.8 * far(Z));
  x.fillStyle = grad(x, 0, 0, 0, 900, '#514fae', [0.36, '#9a84cc'], [0.68, '#eeb0aa'], '#ffdfa8'); x.fillRect(0, 0, w, h); speck(x, 1030, 860, 1030, 260, '#fff0c8', 0.5, { soft: 0.5, grain: 0.6 });
  // street and pavements
  face(x, V, [[-9, 0, 2], [9, 0, 2], [9, 0, 90], [-9, 0, 90]], [[0, 0, 3], [0, 0, 80], '#332a72', '#4a5aa8', '#e8a89c']);
  for (const s of [-1, 1]) for (const [z0, z1, H, c] of [...HOUSES15[s]].reverse()) {
    const X = 9 * s, n = Math.max(1, Math.round((z1 - z0) / 2.3)), dz = (z1 - z0) / n, r = K.prng(Math.round(z0 * 10 + 50 + s * 7));
    face(x, V, [[X, 0, z0], [X, H, z0], [X, H, z1], [X, 0, z1]], [[X, 6, z0], [X, 6, z1], tint(c, z0), tint(c, (z0 + z1) / 2), tint(c, z1)], [[[X, 0, (z0 + z1) / 2], [X, 7, (z0 + z1) / 2], '#1a1250', 0.75]]);
    for (let fl = 0; 4.6 + fl * 3.5 + 2 < H - 0.6; fl++) for (let i = 0; i < n; i++) { const Z = z0 + dz * (i + 0.24), Zz = z0 + dz * (i + 0.76), y0 = 4.6 + fl * 3.5, y1 = y0 + 2.1, on = r(), zm = (Z + Zz) / 2;
      face(x, V, [[X, y0 - 0.2, Z - 0.16], [X, y1 + 0.24, Z - 0.16], [X, y1 + 0.24, Zz + 0.16], [X, y0 - 0.2, Zz + 0.16]], tint(mixc(c, '#ffe6d8', 0.4), zm, 0.7));
      const gl = on < 0.3 ? ['#fff0b8', '#ffb768'] : [mixc('#2b2768', '#8fe6fa', 0.85 * near(zm) + 0.06), mixc('#221e5a', '#3d94c8', 0.75 * near(zm))]; face(x, V, [[X, y0, Z], [X, y1, Z], [X, y1, Zz], [X, y0, Zz]], [[X, y1, zm], [X, y0, zm], tint(gl[0], zm, 0), tint(gl[1], zm, 0)]);
      const [a, b] = [V.p(X, y0, zm), V.p(X, y1, zm)]; line(x, [a, b], tint(mixc(c, '#ffe6d8', 0.4), zm, 0.7), Math.max(0.8, 0.05 * a[2])); face(x, V, [[X, y0 - 0.2, Z - 0.3], [X, y0 - 0.2, Zz + 0.3], [X - 0.35 * s, y0 - 0.2, Zz + 0.3], [X - 0.35 * s, y0 - 0.2, Z - 0.3]], tint(mixc(c, '#140e48', 0.55), zm, 0.3));
      if (on > 0.8 && fl < 4) { const cl = on > 0.9 ? '#f2b04a' : '#b78fe4', q = X - 0.36 * s, m0 = lerp(Z, Zz, 0.2), m1 = lerp(Z, Zz, 0.8), L0 = 1.15 + 0.5 * r(); face(x, V, [[q, y0 - 0.2, m0], [q, y0 - 0.2, m1], [q, y0 - 0.2 - L0, m1], [q, y0 + 0.12 - L0, zm], [q, y0 - 0.2 - L0, m0]], [[q, y0, zm], [q, y0 - L0, zm], tint(mixc(cl, '#20185c', 0.35), zm, 0.35), tint(cl, zm, 0.3)]); } }
    // cornice from below, and the shop fronts with their awnings
    face(x, V, [[X, H, z0], [X, H, z1], [X - 0.7 * s, H + 0.1, z1], [X - 0.7 * s, H + 0.1, z0]], tint(mixc(c, '#120c42', 0.6), (z0 + z1) / 2, 0.4)); face(x, V, [[X - 0.7 * s, H + 0.1, z0], [X - 0.7 * s, H + 0.1, z1], [X - 0.7 * s, H + 0.6, z1], [X - 0.7 * s, H + 0.6, z0]], tint(mixc(c, '#ffe0d0', 0.35), (z0 + z1) / 2, 0.8));
    face(x, V, [[X, 0.7, z0 + 0.4], [X, 3, z0 + 0.4], [X, 3, z1 - 0.4], [X, 0.7, z1 - 0.4]], [[X, 3, z0], [X, 0.7, z0], tint('#ffd890', z0, 0), tint('#e88a5c', z0, 0)]); face(x, V, [[X, 3.5, z0 + 0.2], [X, 3.5, z1 - 0.2], [X - 1.5 * s, 2.8, z1 - 0.2], [X - 1.5 * s, 2.8, z0 + 0.2]], tint(r() < 0.5 ? '#b06a9c' : '#7c62b8', (z0 + z1) / 2, 0.5));
  }
  // low warm haze where the street ends
  wash(x, 1030, 850, 420, '#ffe0a4', 0.85, { op: 'source-over', sy: 0.7, core: 0.3 }); wash(x, 1030, 850, 900, '#ffb890', 0.35, { op: 'screen', sy: 0.5 });
});
/** A garland right across the street: drawn in space, in front of the balloon */
const garland15 = (ctx, t, Z, Y, sag, n, cols) => { const V = FV15(), P = (u) => { const [a, b, k] = V.p(lerp(-9, 9, u), Y - sag * 4 * u * (1 - u), Z); return [a - 70, b - 60, k]; }, pts = []; for (let i = 0; i <= 30; i++) pts.push(P(i / 30)); line(ctx, pts, '#d9c6ea', 2.2, { a: 0.8 }); for (let i = 1; i < n; i++) { const [a, b, k] = P(i / n), s = 0.0125 * k, r = 0.12 * Math.sin(t * 2 + i * 0.8); fill(ctx, poly(xf([[-27, 0], [27, 0], [0, 74]], { x: a, y: b, s, r })), cols[i % cols.length]); } };
/** The machine as a balloon: the disc of the film, with seams and a knot. Painted once, radius 400 */
const balloonDisc = () => plate('6.15 balloon', 1000, 1040, (x) => {
  x.translate(500, 480); const R = 400, d = circ(0, 0, R); solid(x, poly([[-22, R - 6], [22, R - 6], [34, R + 34], [-34, R + 34]]), { fill: '#2f86b4', light: [-0.6, -0.6], lit: '#a6ecfb', litW: 10, shade: '#123f74', shadeW: 16 });
  fill(x, d, gradR(x, -70, -130, R * 1.4, [0, '#ffffff'], [0.22, '#e8fbff'], [0.46, '#9ee6f8'], [0.72, '#4ab8de'], [1, '#1d78b0']));
  clipTo(x, d, () => { speck(x, 330, 360, -40, -20, '#14588f', 0.62, { soft: 0.45, grain: 0.75 }); for (const q of [0.3, 0.66, 0.92]) for (const s of [-1, 1]) { const p = []; for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 + (Math.PI * i) / 40; p.push([s * q * R * Math.cos(a), R * Math.sin(a)]); } line(x, p, '#1f7fb4', 5, { a: 0.4 }); line(x, p.map(([a, b]) => [a - 4, b - 1]), '#ffffff', 3, { a: 0.5 }); } line(x, [[0, -R], [0, R]], '#1f7fb4', 5, { a: 0.35 }); for (const q of [0.3, 0.56, 0.8]) wire(x, circ(0, 0, R * q), '#ffffff', 5, 0.42); speckR(x, -150, -190, 10, 190, '#ffffff', 0.9, { soft: 0.6 }); }); wire(x, circ(0, 0, R - 4), '#effdff', 8, 0.95);
});
export function festBalloon(ctx, t, x, y, r) { // ropes first, they lead down to the people who hold it
  for (const [a, X, Y] of [[2.3, 210, 846], [2.02, 408, 826], [1.8, 640, 818], [1.34, 1290, 818], [1.12, 1512, 826], [0.84, 1716, 846]]) { const p = [x + r * Math.cos(a), y + r * Math.sin(a)], m = [(p[0] + X) / 2 + (X - 960) * 0.06, (p[1] + Y) / 2 + 26 + 5 * sway(t, a * 3, 0.8)], q = []; for (let i = 0; i <= 14; i++) { const u = i / 14; q.push([(1 - u) ** 2 * p[0] + 2 * u * (1 - u) * m[0] + u * u * X, (1 - u) ** 2 * p[1] + 2 * u * (1 - u) * m[1] + u * u * Y]); } line(ctx, q, '#1b1450', 5, { a: 0.6 }); line(ctx, q, '#ffe2b0', 2.4, { a: 0.9 }); }
  const k = r / 400; ctx.save(); ctx.translate(x, y); ctx.rotate(0.016 * Math.sin(t * 0.9)); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(balloonDisc(), -500 * k, -480 * k, 1000 * k, 1040 * k); ctx.restore();
  for (let i = 0; i < 2; i++) { const u = (t * 0.22 + i / 2) % 1; wire(ctx, circ(x, y, r * (1.03 + 0.4 * u)), '#c9f4ff', 3 * (1 - u) + 1, 0.36 * Math.sin(Math.PI * u)); }
}
/** The cloth under it. open 0 … 1: it unrolls from its bar */
const BANW = 1130, BANH = 178, BANQ = 1.4;
const bannerCloth = () => plate('6.15 cloth', BANW * BANQ, BANH * BANQ, (x) => { const w = BANW, h = BANH; x.scale(BANQ, BANQ); x.fillStyle = grad(x, 0, 0, 0, h, '#fff8e6', [0.7, '#fbe6c8'], '#e9bfa8'); x.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { const X = 60 + i * 126; x.fillStyle = grad(x, X - 34, 0, X + 34, 0, 'rgba(150,90,130,0)', [0.5, 'rgba(150,90,130,.17)'], 'rgba(150,90,130,0)'); x.fillRect(X - 34, 0, 68, h); } speck(x, 0, h, 0, h * 0.4, '#c98a94', 0.4, { soft: 0.4 }); x.fillStyle = '#e9a72c'; x.fillRect(0, h - 13, w, 7); type(x, 'AGI HAS ARRIVED', w / 2, 132, { size: 150, col: '#23235e', align: 'center' }); });
export function festBanner(ctx, t, x, y, k, open) {
  const w = BANW, h = BANH * open, im = bannerCloth(), n = 330, wave = (u) => u * 9 + t * 2.1; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(0.011 * Math.sin(t * 0.9 + 0.3));
  for (const s of [-1, 1]) for (const q of [0.36, 0.9]) line(ctx, [[s * w * 0.5 * q, 0], [s * 190 * q, -120]], '#ffe2b0', 3, { a: 0.9 });
  if (h > 2) { const ov = 0.35; for (let i = 0; i < n; i++) { const u = i / n, X = -w / 2 + u * w, W = Math.min(w / n + ov, w - u * w), dy = 5 * Math.sin(wave(u)) * open; ctx.drawImage(im, u * w * BANQ, 0, W * BANQ, BANH * BANQ * clamp(open), X, 4 + dy * 0.5, W, h + dy * 0.5); } // narrow strips: the wave runs through the letters without a step
    const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); for (let j = 0; j <= 36; j++) g.addColorStop(j / 36, `rgba(120,70,130,${(0.15 * Math.max(0, -Math.cos(wave(j / 36))) * clamp(open)).toFixed(3)})`); ctx.fillStyle = g; ctx.fillRect(-w / 2, 4, w, h + 2); }
  const R = 7 + 17 * (1 - clamp(open)); solid(ctx, rrect(-w / 2 - 6, h - R * 0.3, w + 12, 2 * R, R), { fill: '#f6dcbc', light: [0, -1], lit: '#fffdf2', litW: 7, shade: '#a86f86', shadeW: 12 }); solid(ctx, rrect(-w / 2 - 34, -9, w + 68, 17, 8), { fill: '#e2a234', light: [0, -1], lit: '#fff0ba', litW: 6, shade: '#8a4c2a', shadeW: 8 }); ctx.restore();
}
/** The people along the street. They look to the middle and jump. Each is painted once with the arms up, once with the arms down */
const FANS = (() => { const r = K.prng(6151), H = ['short', 'bun', 'pony', 'round', 'long', 'curly'], S = ['deep', 'brown', 'tan', 'light'], out = []; for (let i = 0; i < 46; i++) { const row = i < 22 ? 0 : i < 36 ? 1 : 2, n = [22, 14, 10][row], j = i - [0, 22, 36][row], side = j % 2 ? 1 : -1, m = Math.floor(j / 2) / (n / 2), x = 960 + side * lerp([170, 250, 330][row], [980, 1010, 1040][row], m + 0.06 * r()); out.push({ x, y: [862, 940, 1064][row] + 26 * m * (row + 1) * 0.6 + 12 * r(), h: [118, 188, 300][row] * (0.92 + 0.22 * r()), dir: -side, row, v: Math.floor(r() * 12), ph: r() * 6, kid: r() < 0.14 }); } return out.sort((a, b) => a.y - b.y); })();
const FANUP = 6, mix2 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const fanPlate = (v, up) => plate(`6.15 fan ${v} ${up}`, 300, 480, (x) => { const H = ['short', 'bun', 'pony', 'round', 'long', 'curly'], S = ['deep', 'brown', 'tan', 'light'], w = ['i6indigo1', 'i6plum1', 'i6slate1', 'i6indigo2', 'i6plum2', 'i6slate2'][v % 6]; K.person(x, 150, 470, 300, v, { pose: 'stand', wear: w, hair: H[(v * 5 + 1) % 6], skin: S3.SK4[S[v % 4]], look: 0.5, hand: mix2([20, -84], [[13, -112], [9, -117], [17, -106]][v % 3], up / FANUP), handF: mix2([21, -88], [[19, -106], [3, -115], [22, -100]][(v + 1) % 3], up / FANUP), light: [0.75, -0.65], rim: '#a9eefc', rimA: 1, ph: v }); const m = x.getTransform(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = grad(x, 0, 60, 0, 470, 'rgba(20,16,78,.1)', [0.4, 'rgba(20,16,78,.3)'], 'rgba(20,14,70,.72)'); x.fillRect(0, 0, 300, 480); x.globalCompositeOperation = 'source-over'; });
/** joy 0…1: how high they jump, and how many have their arms up */
export function festCrowd(ctx, t, rows, joy) {
  ctx.save(); ctx.imageSmoothingQuality = 'high'; for (const f of FANS) { if (!rows.includes(f.row)) continue; const k = f.h / 300, hop = Math.abs(Math.sin(t * (2.5 + 0.5 * rn(f.v)) + f.ph)), up = E.sio(clamp((joy - 0.1 - 0.6 * rn(f.v * 3 + f.row)) / 0.2)), y = f.y - hop * f.h * 0.07 * (0.35 + 0.65 * joy) * lerp(0.4, 1, up); ctx.save(); ctx.translate(f.x, y); ctx.rotate(0.03 * Math.sin(t * 1.7 + f.ph)); ctx.scale(f.dir * k, k); ctx.drawImage(fanPlate(f.v, Math.round(up * FANUP)), -150, -470); ctx.restore(); } ctx.restore();
}
/** Heads and shoulders right in front of us, dark, with an edge of cyan light */
export function festHeads(ctx, t, dy = 0, out = 0) { // out 0…1: they leave to the sides when we look down between them
  const dark = { fill: '#1a1350', lit: '#3a3c98', shade: '#0c0830', dark: '#080522', line: '#241b60' };
  for (const [x, y, s, hair, m, ph] of [[1392, 1172, 1.55, 'curly', '#241858', 2.2], [150, 1150, 2.7, 'short', '#1c1450', 0.4], [1760, 1190, 2.5, 'pony', '#1a1350', 1.4]]) { const key = `6.15 head ${x}`, im = plate(key, 900, 1500, (g) => { const [p, c] = canvas(900, 1500); K.bustBack(c, 450, 640, s, 0, { hair, m: { ...dark, fill: m }, hairM: { fill: '#0d0a34', lit: '#2c3a8c', shade: '#05041a', line: '#16124a' }, skin: S3.SK4.brown, lights: [[x < 960 ? 0.8 : -0.8, -0.6, '#9beafc', 1.1]] }); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(12,8,48,.28)'; c.fillRect(0, 0, 900, 1500); c.fillStyle = grad(c, 0, 760, 0, 1200, 'rgba(14,9,52,0)', 'rgba(14,9,52,1)'); c.fillRect(0, 760, 900, 740); g.filter = 'blur(3px)'; g.drawImage(p, 0, 0); g.filter = 'none'; }); ctx.drawImage(im, x - 450 + 5 * sway(t, ph, 0.9) + (x < 960 ? -1 : 1) * (x < 960 || x > 1500 ? 1000 : 1250) * out, y - 640 + dy - 9 * Math.abs(Math.sin(t * 2.2 + ph))); }
}
/** You at the kerb, one hand up. u 0…1 */
export function youAtParade(ctx, t, x, y, h, u) { const w = 1.6 * Math.sin(t * 5.4) * seg(u, 0.8, 1); K.du(ctx, x, y, h, t, { pose: 'stand', dir: 1, look: 0.42, light: [0.8, -0.6], rim: '#c8f6ff', rimA: 1, handF: [lerp(5, 9 + w, u), lerp(-46, -121, u)], bendF: 1 }); }
/** Confetti: n pieces that tumble down for ever. wind and fall in px/s; size = [least, most]; dots = share of golden dots */
const CONCOL = ['#ffd45a', '#fff3d8', '#c9a2f2', '#ff9d84', '#8ee9fb', '#f7b13c'];
export function confetti(ctx, t, { n = 90, seed = 1, fall = 150, size = [7, 17], a = 1, y0 = -60, y1 = 1140, dots = 0.3, sway: sw = 34, from = null, amount = 1 } = {}) {
  const H = y1 - y0; for (let i = 0; i < n * amount; i++) { const q = rn(seed * 131 + i * 7 + 1), v = fall * (0.65 + 0.7 * rn(seed * 17 + i * 3)), y = y0 + ((((rn(seed + i * 11 + 2) * H + v * t) % H) + H) % H), x = -60 + 2040 * rn(seed * 7 + i * 13 + 5) + sw * Math.sin(t * (0.9 + q) + i), s = lerp(size[0], size[1], rn(seed * 3 + i * 5) ** 1.6), th = t * (2.2 + 3.4 * q) + i * 2.1, sy = Math.cos(th), sh = Math.abs(sy), col = CONCOL[(i * 5 + seed) % 6], c = sy > 0 ? col : mixc(col, '#3a2a78', 0.34); if (from && y < from(x)) continue; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(0.7 * Math.sin(t * (0.8 + q) + i * 1.3)); if (rn(i * 3 + seed) < dots) fill(ctx, ell(0, 0, s * 0.62, Math.max(0.09, sh) * s * 0.62), sy > 0 ? '#ffcf4e' : '#e0a03a'); else { const hh = Math.max(0.1, sh) * s * 0.5; ctx.fillStyle = c; ctx.fillRect(-s * 0.72, -hh, s * 1.44, 2 * hh); } ctx.restore(); }
}
/** The golden dot of the party bursts: pieces fly from (x, y), slow down and begin to fall. T = seconds since */
export function dotBurst(ctx, T, x, y, { n = 120, reach = 1500, seed = 5 } = {}) { const e = 1 - Math.exp(-3.4 * T); for (let i = 0; i < n; i++) { const a = TAU * rn(seed + i * 3), R = reach * (0.22 + 0.9 * rn(seed * 5 + i * 7) ** 0.7) * e, s = 13 + 26 * rn(i * 11 + seed) ** 2, th = T * (7 + 8 * rn(i)) + i, sy = Math.cos(th), px = x + R * Math.cos(a), py = y + R * Math.sin(a) * 0.86 + 230 * T * T, col = CONCOL[i % 6]; if (px < -60 || px > 1980 || py > 1140 || py < -80) continue; ctx.save(); ctx.globalAlpha *= clamp((T - 0.03) * 8); ctx.translate(px, py); ctx.rotate(a + T * 3 * (rn(i + 4) - 0.5)); const hh = Math.max(0.1, Math.abs(sy)); if (i % 3 === 0) fill(ctx, ell(0, 0, s * 0.7, hh * s * 0.7), sy > 0 ? '#ffcf4e' : '#e0a03a'); else { ctx.fillStyle = sy > 0 ? col : mixc(col, '#3a2a78', 0.34); ctx.fillRect(-s * 0.75, -hh * s * 0.5, s * 1.5, hh * s); } ctx.restore(); } }
/** The street picture. s = size of the balloon 0…1.2, open = banner, joy, hand = yours, dy = how far the camera has dipped down */
export function festival(ctx, t, { near = 1, open = 1, joy = 1, hand = 1, dy = 0 } = {}) {
  if (dy > -1500) {
    const y = dy, x0 = 960 + 15 * Math.sin(t * 0.8), y0 = 318 + 9 * Math.sin(t * 1.25) - 26 * (1 - near) + y, r = lerp(150, 274, near), drop = E.sio(clamp(near));
    if (y > -1160) ctx.drawImage(festStreet(), -70, -60 + y * 0.86); wash(ctx, x0, y0, r * 3.6, '#4fc8ee', 0.62, { op: 'screen', core: 0.32 });
    festBalloon(ctx, t, x0, y0, r); festBanner(ctx, t, x0, y0 + r * 0.985, 0.62 + 0.38 * drop, open); if (y > -200) garland15(ctx, t, 14.5, 13.6, 1.1, 17, ['#ffd45a', '#e58ab0', '#fff0d8', '#a98af0']);
  }
}

/** Under the street: we look down, between dark coats, and there are your hands. Two slips of paper come down with the confetti */
const coats15 = () => plate('6.16 ground', 2060, 1260, (x, w, h) => { // cobbles, the light of the balloon lies on them, confetti too, round it the shoes of the others
  const [im, c] = canvas(w, h), r = K.prng(6161); c.fillStyle = '#1d1758'; c.fillRect(0, 0, w, h);
  let y = -30; for (let i = 0; y < h; i++) { const H = lerp(30, 104, clamp(y / h)), W = H * 1.62; for (let X = -W + (i % 2) * W * 0.5; X < w + W; X += W) { const cx = X + W / 2, cy = y + H / 2, d = Math.hypot((cx - 1030) / 760, (cy - 420) / 360), L = clamp(1.32 - d) ** 1.3, q = (r() - 0.5) * 0.12, col = mixc(mixc('#2b2470', '#1a1350', clamp(cy / h)), '#7fdcf4', clamp(0.86 * L + q * (0.4 + L))); fill(c, rrect(X + 3, y + 3, W - 6, H - 6, H * 0.26), col); c.fillStyle = rgba('#e9fcff', 0.1 + 0.4 * L); c.fillRect(X + H * 0.3, y + 4, W - H * 0.6, 2.4); } y += H; }
  for (let i = 0; i < 150; i++) { const X = w * r(), Y = 40 + (h - 60) * r(), z = lerp(7, 17, Y / h), k = CONCOL[i % 6]; c.save(); c.translate(X, Y); c.rotate(r() * 3); if (r() < 0.35) fill(c, ell(0, 0, z * 0.8, z * 0.5), k); else { c.fillStyle = k; c.fillRect(-z, -z * 0.35, 2 * z, z * 0.7); } c.restore(); }
  for (const [X, col] of [[150, '#1b1450'], [420, '#2a1c60'], [1650, '#251a5c'], [1900, '#18124a']]) for (const s of [-1, 1]) { const fx = X + s * 52 + 20 * r(); solid(c, blob([[fx - 34, -80], [fx + 34, -80], [fx + 26, 120], [fx - 26, 120]], 0.6), { fill: col, light: [X < 1030 ? 1 : -1, 0], lit: '#5aa8d8', litW: 16, shade: '#0c0834', shadeW: 30 }); solid(c, blob([[fx - 34, 96], [fx + 34, 96], [fx + 42, 190], [fx, 214], [fx - 42, 190]], 0.9), { fill: '#120c3c', light: [X < 1030 ? 0.7 : -0.7, -0.6], lit: '#7cc8ea', litW: 12, shade: '#070420', shadeW: 24 }); }
  x.filter = 'blur(5px)'; x.drawImage(im, 0, 0); x.filter = 'none'; speck(x, 0, 700, 760, 520, '#0f0a3c', 0.55, { soft: 0.7 }); speck(x, w, 700, 1300, 520, '#0f0a3c', 0.55, { soft: 0.7 }); speck(x, 1030, h, 1030, 760, '#0f0a3c', 0.75, { soft: 0.7 }); wash(x, 1030, 420, 760, '#9feafc', 0.3, { op: 'screen', sy: 0.5 }); });
const slip = (key, lines, w, h, size) => plate(`6.16 slip ${key}`, w + 40, h + 40, (x) => { x.translate(20, 20); const c = poly([[0, 6], [w * 0.5, 0], [w, 4], [w - 3, h * 0.5], [w, h - 3], [w * 0.46, h], [4, h - 2], [0, h * 0.5]]); solid(x, c, { fill: '#fff8e8', light: [-0.3, -0.9], lit: '#ffffff', litW: 26, shade: '#dcb7c4', shadeW: 70, shadeA: 0.75 }); wire(x, c, '#c9a0b4', 2, 0.6); lines.forEach((str, i) => type(x, str, w / 2, h / 2 + size * 0.34 + (i - (lines.length - 1) / 2) * size * 0.94, { size, col: '#23235e', align: 'center' })); });
export const NOSLIPS = { on: false }, slipRest = (i, t) => [SLIPS[i].at[0], SLIPS[i].at[1] + (i ? -1 : 1) * 5 * sway(t, 2, 1.2) + 16, SLIPS[i].r];
export const SLIPS = [{ lines: ['WHICH', 'LINE?'], w: 430, h: 262, size: 124, at: [548, 560], r: -0.07 }, { lines: ['WHO', 'CHECKED IT?'], w: 540, h: 262, size: 102, at: [1364, 566], r: 0.055 }];
export function oneSlip(ctx, i, x, y, r, { sy = 1, s = 1, shadow = 0 } = {}) { const q = SLIPS[i], im = slip(i, q.lines, q.w, q.h, q.size); if (shadow > 0) { ctx.save(); ctx.globalAlpha *= 0.4 * shadow; ctx.translate(x + 12, y + 26); ctx.rotate(r); ctx.scale(s, s * sy); fill(ctx, rrect(-q.w / 2, -q.h / 2, q.w, q.h, 12), '#3a1444'); ctx.restore(); } ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s * sy); ctx.drawImage(im, -q.w / 2 - 20, -q.h / 2 - 20); if (Math.abs(sy) < 0.96) { ctx.globalAlpha *= 0.5 * (1 - Math.abs(sy)); fill(ctx, rrect(-q.w / 2, -q.h / 2, q.w, q.h, 6), '#8a7ac0'); } ctx.restore(); }
/** Falls like a leaf: u 0 … 1, at 1 it lies in the hand */
export function fallingSlip(ctx, i, u) { if (u <= 0) return; const q = SLIPS[i], d = i ? -1 : 1, v = 1 - u, sw = Math.sin(v * 7.4) * v, x = q.at[0] + d * (290 * sw + 160 * v * v), y = q.at[1] - 900 * v ** 1.25 - 40 * Math.abs(Math.cos(v * 7.4)) * v; oneSlip(ctx, i, x, y, q.r + d * 0.75 * Math.cos(v * 7.4 + 1.57) * clamp(v * 1.6), { sy: 1 - 0.62 * Math.abs(Math.sin(v * 7.4)) * clamp(v * 1.5), s: 1 + 0.2 * v, shadow: E.sio(seg(u, 0.86, 1)) }); }
/** dy = 0: we are down here. sink: how far each hand gives way under its slip */
export function handsWithSlips(ctx, t, dy, u, { rise = 1, a = 1 } = {}) {
  if (dy > 1180) return; const soft = 1 - seg(dy, 960, 1170); if (soft > 0 && dy > 20) { ctx.save(); ctx.globalAlpha *= soft; ctx.fillStyle = grad(ctx, 0, dy - 330, 0, dy - 56, 'rgba(29,23,88,0)', [0.55, 'rgba(29,23,88,.55)'], 'rgba(29,23,88,1)'); ctx.fillRect(-80, dy - 330, 2080, 280); ctx.restore(); } ctx.drawImage(coats15(), -70, -60 + dy); confetti(ctx, t, { n: 60, seed: 4, size: [8, 20], fall: 210 });
  const o = { m: K.SKIN.you, sl: K.SLEEVE.coat, palmUp: 1, curl: 0.3, spread: 0.34, sleeveLen: 900, light: [0, -1], rim: '#c9f5ff', rimA: 1 }, sink = (i) => 15 * Math.sin(Math.PI * seg(u[i], 0.96, 1)) + 16 * E.sio(seg(u[i], 0.95, 1)), b = 5 * sway(t, 2, 1.2), up = 620 * (1 - rise);
  stillHand(ctx, '6.16 left', 'open', 470, 716 + b + up + sink(0) + dy, 1.95, 1.95, { ...o, r: 0.42 }); stillHand(ctx, '6.16 right', 'open', 1450, 716 - b + up + sink(1) + dy, 1.95, 1.95, { ...o, flip: -1, r: -0.42 });
  if (!NOSLIPS.on) for (const i of [0, 1]) { if (u[i] < 1) fallingSlip(ctx, i, u[i]); else oneSlip(ctx, i, SLIPS[i].at[0], SLIPS[i].at[1] + (i ? -b : b) + 16, SLIPS[i].r, { shadow: 1 }); }
}

// =====================================================================================================================
// H · ONE SINGLE SHELF (6.17 – 6.19): on the left it is the chalk ledge under his empty list, on the right the key shelf in your hallway. Light lies only on the wood. A stub of chalk rolls all the way.
// World px at zoom 1: the upper edge of the ledge is y = 742. Bloom stands at 40, the envelope at 640, the slate ends at 1330, keys 1820, clock 2290, you 2790
// =====================================================================================================================
export const LEDGE = 742, ENV17 = { x: 640, w: 520, y: 742 - 142, r: -0.03 }, KEY17 = [1838, 452], CLOCK17 = [2290, 246, 166], EMPTY17 = [0, 1, 2, 3].map((i) => [1196, 172 + i * 158]);
const W17 = { x0: -660, x1: 3560, y0: -400, y1: 1660 }, EDGE17 = 1330;
const shelfWall = () => plate('6.17 wall', W17.x1 - W17.x0, W17.y1 - W17.y0, (x) => {
  x.translate(-W17.x0, -W17.y0); const { x0, x1, y0, y1 } = W17;
  // left: the slate. Half dark, wiped again and again
  x.fillStyle = grad(x, x0, 0, EDGE17, 0, '#0c1b2c', [0.5, '#15303c'], '#122838'); x.fillRect(x0, y0, EDGE17 - x0, LEDGE - y0); const r = K.prng(617);
  clipTo(x, poly([[x0, y0], [EDGE17, y0], [EDGE17, LEDGE], [x0, LEDGE]]), () => { for (let i = 0; i < 26; i++) { const X = lerp(x0, EDGE17, r()), Y = lerp(y0, LEDGE, r()), R = 200 + 260 * r(); x.save(); x.translate(X, Y); x.rotate(r() * 0.9 - 0.45); x.scale(1, 0.3); x.globalAlpha = 0.07; x.fillStyle = gradR(x, 0, 0, R, [0, '#e4f0e2'], [0.6, 'rgba(210,226,216,.6)'], [1, 'rgba(210,226,216,0)']); x.fillRect(-R, -R, 2 * R, 2 * R); x.restore(); }
    speck(x, 300, LEDGE, 300, 240, '#6fa08e', 0.34, { soft: 0.7 });
    // his list: a figure of points and lines, a question mark, an empty box. Nothing is ticked
    const ch = (p, w = 6, a = 0.8) => S2.chalk(x, p, w, '#b9d2c4', a), QM = (X, Y, h) => S2.QMARK.map((p) => p.map(([a, b]) => [X + a * h, Y - h / 2 + b * h]));
    for (const X of [-560, 760]) for (let i = -2; i < 4; i++) { const Y = 172 + i * 158, X0 = X, sk = (i + (X > 0 ? 3 : 5)) % 4, L = []; if (X < 0 && i > 3) continue;
      if (sk === 0) { L.push([[X0, Y + 44], [X0 + 240, Y + 44]]); for (let j = 0; j < 7; j++) L.push([[X0 + 16 + j * 34, Y + 44], [X0 + 16 + j * 34, Y + 8 - 46 * rn(j * 3 + i + 5)]]); } else if (sk === 1) { L.push([[X0, Y - 42], [X0 + 240, Y - 42]], [[X0, Y + 44], [X0 + 240, Y + 44]], Array.from({ length: 9 }, (_, j) => [X0 + j * 30, Y + (j % 2 ? -42 : 44)])); } else if (sk === 2) { for (const R of [46, 27]) for (const c of [60, 176]) L.push(Array.from({ length: 25 }, (_, j) => [X0 + c + R * Math.cos((j / 24) * TAU), Y + R * Math.sin((j / 24) * TAU)])); } else { L.push([[X0 + 10, Y + 44], [X0 + 120, Y - 48], [X0 + 230, Y + 44], [X0 + 10, Y + 44]], [[X0 + 65, Y - 2], [X0 + 175, Y - 2], [X0 + 120, Y + 44], [X0 + 65, Y - 2]]); }
      ch(L); ch(QM(X0 + 286, Y, 92), 8, 0.95); const bx = X0 + 436, h = 41; ch([[[bx - h, Y - h], [bx + h, Y - h + 2], [bx + h - 1, Y + h], [bx - h + 1, Y + h - 1], [bx - h, Y - h]]], 7, 1);
      // where a mark was, only the smear of the sponge is left
      x.save(); x.translate(bx, Y); x.scale(1, 0.5); x.rotate(-0.5); x.globalAlpha = 0.12; x.fillStyle = gradR(x, 0, 0, 130, [0, '#e4f0e2'], [0.6, 'rgba(210,226,216,.5)'], [1, 'rgba(210,226,216,0)']); x.fillRect(-130, -130, 260, 260); x.restore(); }
  });
  // below the ledge: panels, on the left dark wood, on the right the panelling of the hallway
  x.fillStyle = grad(x, 0, LEDGE, 0, y1, '#241a3e', [0.4, '#1c1336'], '#110b28'); x.fillRect(x0, LEDGE, EDGE17 - x0, y1 - LEDGE); for (let i = 0; i < 9; i++) { const X = x0 + 40 + i * 226; solid(x, rrect(X, LEDGE + 150, 186, 620, 6), { fill: '#20173c', light: [-0.4, -0.9], lit: '#4a3560', litW: 12, shade: '#0d0822', shadeW: 26 }); }
  // right: the wall of your hallway
  x.fillStyle = grad(x, EDGE17, 0, x1, 0, '#332c74', [0.4, '#40388a'], [0.75, '#372f7a'], '#261f5c'); x.fillRect(EDGE17, y0, x1 - EDGE17, LEDGE - y0); speck(x, 2200, 200, 1500, -200, '#1d1753', 0.5, { soft: 0.8 }); speck(x, 2200, LEDGE, 2200, 320, '#8c6ab0', 0.4, { soft: 0.7 }); for (let i = 0; i < 24; i++) { x.fillStyle = 'rgba(150,132,214,.1)'; x.fillRect(EDGE17 + 40 + i * 94, y0, 34, LEDGE - y0); }
  x.fillStyle = grad(x, 0, LEDGE, 0, y1, '#453a86', [0.5, '#2f2768'], '#1c1648'); x.fillRect(EDGE17, LEDGE, x1 - EDGE17, y1 - LEDGE); for (let i = 0; i < 10; i++) { const X = EDGE17 + 74 + i * 226; solid(x, rrect(X, LEDGE + 150, 186, 620, 6), { fill: '#3b3178', light: [-0.4, -0.9], lit: '#7a68b8', litW: 12, shade: '#1c1550', shadeW: 26 }); }
  x.fillStyle = grad(x, 0, y0, 0, y1, 'rgba(7,5,32,.66)', [0.24, 'rgba(7,5,32,.42)'], [0.46, 'rgba(7,5,32,.08)'], [0.56, 'rgba(7,5,32,.0)'], [0.66, 'rgba(7,5,32,.42)'], 'rgba(7,5,32,.8)'); x.fillRect(x0, y0, x1 - x0, y1 - y0);
  // the slate has a frame: a beam above and a post at its end
  solid(x, poly([[x0, y0], [EDGE17 + 34, y0], [EDGE17 + 34, y0 + 66], [x0, y0 + 66]]), { fill: '#6a3f3c', light: [0, -1], lit: '#d99a6a', litW: 16, shade: '#2c1730', shadeW: 30 }); solid(x, poly([[EDGE17 - 28, y0], [EDGE17 + 34, y0], [EDGE17 + 34, LEDGE], [EDGE17 - 28, LEDGE]]), { fill: '#5c3438', light: [-1, 0], lit: '#c98a62', litW: 14, shade: '#24122c', shadeW: 26 });
});
/** The ledge itself, one plank from end to end: 40 px of its upper side, 62 px of its edge */
const plank = () => plate('6.17 plank', W17.x1 - W17.x0, 210, (x, w) => {
  x.fillStyle = grad(x, 0, 100, 0, 210, 'rgba(10,6,34,.75)', [0.5, 'rgba(10,6,34,.3)'], 'rgba(10,6,34,0)'); x.fillRect(0, 100, w, 110); x.fillStyle = grad(x, 0, 0, 0, 42, '#8a5746', [0.5, '#a96e4e'], '#d9995e'); x.fillRect(0, 0, w, 42); x.fillStyle = grad(x, 0, 42, 0, 106, '#b5744c', [0.3, '#93573f'], '#54303c'); x.fillRect(0, 42, w, 64);
  for (let i = 0; i < 300; i++) { const X = w * rn(i * 3), Y = 3 + 100 * rn(i * 7 + 1), L = 120 + 520 * rn(i * 5); line(x, [[X, Y], [X + L * 0.5, Y + 2.4 * (rn(i) - 0.5)], [X + L, Y + 1.5 * (rn(i * 9) - 0.5)]], rn(i * 11) < 0.55 ? '#5c3038' : '#efb479', 0.8 + 1.4 * rn(i * 13), { a: 0.2 + 0.2 * rn(i * 17) }); } for (let i = 0; i < 9; i++) { const X = 260 + i * 470, Y = 72 + 8 * rn(i); for (let j = 0; j < 4; j++) wire(x, ell(X, Y, 10 + j * 9, 3 + j * 4), '#4c2632', 1.6, 0.4); }
  x.fillStyle = 'rgba(255,232,186,.85)'; x.fillRect(0, 40, w, 3.4); x.fillStyle = 'rgba(40,18,40,.5)'; x.fillRect(0, 0, w, 3); speck(x, w / 2, 106, w / 2, 58, '#2c1530', 0.55, { soft: 0.6 });
  // chalk dust, only as far as the slate goes
  const e = EDGE17 - W17.x0; for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(236,244,236,${(0.15 + 0.5 * rn(i * 3)).toFixed(2)})`; const X = e * rn(i * 7), Y = 6 + 34 * rn(i * 5); x.fillRect(X, Y, 1 + 3 * rn(i), 1.3); }
});
/** Warm light along the wood: pools = [[X, half length, strength], …] in world px */
export function lightOnWood(ctx, pools) {
  for (const [X, L, a] of pools) { if (a <= 0.01) continue; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.save(); ctx.beginPath(); ctx.rect(X - L, LEDGE, 2 * L, 104); ctx.clip(); ctx.translate(X, LEDGE + 40); ctx.scale(1, 0.2); ctx.globalAlpha *= a; ctx.fillStyle = gradR(ctx, 0, 0, L, [0, '#ffc878'], [0.5, 'rgba(255,170,96,.62)'], [1, 'rgba(255,140,80,0)']); ctx.fillRect(-L, -L, 2 * L, 2 * L); ctx.restore(); ctx.restore(); wash(ctx, X, LEDGE - 20, L * 0.85, '#ffb067', 0.3 * a, { op: 'screen', sy: 0.42, core: 0.3 }); }
}
/** (x, y) → where the camera has it. C = { x, y, z } */
export const at17 = (C, x, y) => [960 + (x - C.x) * C.z, 540 + (y - C.y) * C.z];
const still17 = (key, w, h, draw) => plate(`6.17 ${key}`, w, h, draw);
/** Bloom from behind, and you from behind: painted once, they breathe */
const bloomTurned = () => still17('bloom', 860, 1560, (x) => { const [im, c] = canvas(860, 1560); youBack(c, 430, 1540, 1500, 0, { head: 1, light: 1, wind: 0, look: 0, rim: '#ffd09a', rimW: 8, shadeA: 0.8, wear: 'd3tweed', neck: 1, skin: { fill: '#b9775a', lit: '#ffcb96', shade: '#5a3048' }, hairM: { fill: '#2a2036', lit: '#8a6a6a', shade: '#0e0a1c' } }); x.save(); x.translate(860, 0); x.scale(-1, 1); x.drawImage(im, 0, 0); x.restore(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = grad(x, 0, 300, 0, 1560, 'rgba(14,9,44,.12)', [0.45, 'rgba(14,9,44,.4)'], 'rgba(14,9,44,.78)'); x.fillRect(0, 0, 860, 1560); });
export function bloomBack(ctx, t, { nod = 0 } = {}) { ctx.save(); ctx.translate(40, 1765 + 5 * nod); ctx.rotate(0.004 * sway(t, 1, 0.3)); ctx.scale(1, 1 + 0.0022 * breath(t, 1)); ctx.drawImage(bloomTurned(), -430, -1540); ctx.restore(); }
const youTurned = () => still17('you', 860, 1560, (x) => { youBack(x, 430, 1540, 1500, 0, { head: 1, light: 1, wind: 0, look: 0.55, rim: '#ffe0a8', rimW: 9, shadeA: 0.75 }); x.globalCompositeOperation = 'source-atop'; x.fillStyle = grad(x, 0, 500, 0, 1560, 'rgba(24,12,60,0)', [0.5, 'rgba(24,12,60,.34)'], 'rgba(24,12,60,.72)'); x.fillRect(0, 0, 860, 1560); });
export function youBefore(ctx, t) { ctx.save(); ctx.translate(2810, 1765); ctx.rotate(-0.004 * sway(t, 2, 0.3)); ctx.scale(1, 1 + 0.0022 * breath(t, 2)); ctx.drawImage(youTurned(), -430, -1540); ctx.restore(); }
/** The stub of chalk lies across the ledge and rolls: X = where it is */
export function rollingChalk(ctx, X, { r = 23 } = {}) { const a = X / r, y = LEDGE + 32 - r; fill(ctx, ell(X + 14, LEDGE + 33, r * 1.7, 6), 'rgba(40,16,40,.5)'); solid(ctx, rrect(X - r, y - r - 17, 2 * r, 2 * r + 17, r), { fill: '#d5cfda', light: [-0.6, -0.8], lit: '#fffdf4', litW: 13, shade: '#83739a', shadeW: 16 }); solid(ctx, circ(X, y, r), { fill: '#fbf7ea', light: [-0.6, -0.8], lit: '#ffffff', litW: 9, shade: '#c3afb6', shadeW: 11 }); line(ctx, [[X - Math.cos(a) * r * 0.62, y - Math.sin(a) * r * 0.62], [X + Math.cos(a) * r * 0.2, y + Math.sin(a) * r * 0.2]], '#9a8ca8', 3.4, { a: 0.8 }); }
/** Everything on, over and under the ledge. o: env (draw the envelope), sway = angle of the keys, sec = second hand, m = minute (47), glow(i) of the empty boxes, pools, chalk = its X, tap 0…1 */
export function oneShelf(ctx, t, C, o = {}) {
  const { env = 1, shade = 1, swing = 0, sec = 0, minute = 47, glow = () => 0, pools = [], chalk = null, glint = 0, lamp = 0 } = o;
  ctx.save(); ctx.translate(960, 540); ctx.scale(C.z, C.z); ctx.translate(-C.x, -C.y);
  ctx.imageSmoothingQuality = 'low'; ctx.drawImage(shelfWall(), W17.x0, W17.y0);
  EMPTY17.forEach(([X, Y], i) => { const g = glow(i); if (g <= 0.01) return; wash(ctx, X, Y, 170, '#fff0c8', 0.42 * g, { op: 'screen' }); ctx.save(); ctx.globalAlpha *= g; const h = 41; S2.chalk(ctx, [[[X - h, Y - h], [X + h, Y - h + 2], [X + h - 1, Y + h], [X - h + 1, Y + h - 1], [X - h, Y - h]]], 9, '#fff6da', 1); ctx.restore(); });
  if (lamp > 0) wash(ctx, 2360, 420, 1000, '#ffbf88', 0.42 * lamp, { op: 'screen', core: 0.3 });
  // clock and hook
  ctx.save(); ctx.translate(CLOCK17[0] - 960, 0); S3.hallClock(ctx, 960, CLOCK17[1], CLOCK17[2], { h: 8, m: minute, second: sec, u: 0.86 }); ctx.restore();
  solid(ctx, rrect(KEY17[0] - 74, KEY17[1] - 44, 148, 48, 10), { fill: '#7a4a48', light: [-0.4, -0.9], lit: '#e2a272', litW: 12, shade: '#34193a', shadeW: 18 }); line(ctx, [[KEY17[0], KEY17[1] - 20], [KEY17[0], KEY17[1] + 8]], '#e8c890', 9);
  ctx.save(); ctx.globalAlpha *= 0.34; ctx.translate(26, 14); S3.silhouette(ctx, '#120c3c', (c) => S3.keys3(c, KEY17[0], KEY17[1], 1.86, swing * 0.9), 1); ctx.restore(); S3.keys3(ctx, KEY17[0], KEY17[1], 1.86, swing); if (glint > 0.01) { wash(ctx, KEY17[0] - 26, KEY17[1] + 150, 150, '#fff3c8', 0.75 * glint, { op: 'screen', core: 0.12 }); }
  ctx.drawImage(plank(), W17.x0, LEDGE);
  lightOnWood(ctx, pools);
  if (shade > 0) { ctx.save(); ctx.globalAlpha *= shade; fill(ctx, poly([[ENV17.x + 200, LEDGE - 250], [ENV17.x + 292, LEDGE - 230], [ENV17.x + 330, LEDGE + 2], [ENV17.x + 200, LEDGE + 2]]), 'rgba(8,8,34,.34)'); fill(ctx, poly([[ENV17.x - 244, LEDGE + 26], [ENV17.x + 256, LEDGE + 14], [ENV17.x + 340, LEDGE + 24], [ENV17.x + 250, LEDGE + 38], [ENV17.x - 220, LEDGE + 38]]), 'rgba(50,16,40,.55)'); ctx.restore(); }
  if (env) envelope17(ctx, ENV17.x, ENV17.y, ENV17.w, ENV17.r);
  if (chalk !== null) rollingChalk(ctx, chalk);
  bloomBack(ctx, t); youBefore(ctx, t);
  ctx.restore();
}
const envPlate17 = () => plate('6.17 envelope', 1100, 720, (x) => { S3.envelopeAt(x, 550, 360, 1000, 0, { dark: 0, shadow: 0 }); x.globalCompositeOperation = 'source-atop'; x.fillStyle = grad(x, 0, 40, 0, 690, 'rgba(56,34,104,.46)', [0.45, 'rgba(56,34,104,.2)'], 'rgba(56,34,104,0)'); x.fillRect(0, 0, 1100, 720); });
export function envelope17(ctx, x, y, w, r, { sy = 1 } = {}) { const s = w / 1000; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s * sy); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(envPlate17(), -550, -360); ctx.restore(); }
/** Near the lens, out of focus: the edge of a door. X in world px, it goes by faster than the wall */
export function doorEdge17(ctx, C, X = 1560) { const x = 960 + (X - C.x) * C.z * 1.55; if (x < -260 || x > 2180 || C.z < 0.8) return; ctx.drawImage(plate('6.17 door edge', 420, 1240, (g) => { const [im, c] = canvas(420, 1240); solid(c, rrect(90, -20, 230, 1280, 4), { fill: '#150e38', light: [-1, 0], lit: '#6a4a78', litW: 22, shade: '#090520', shadeW: 60 }); g.filter = 'blur(9px)'; g.drawImage(im, 0, 0); g.filter = 'none'; }), x - 210, -80); }

// =====================================================================================================================
// B · THE DUMMY (6.03, 6.04): a dark workshop, one round lamp. The machine is a tailor's dummy, as big as a monument. Your trade pins test after test on it, and the cards are half a coat. Then the pins take off, they are checkmarks
// =====================================================================================================================
export const LAMP03 = [330, 372, 74], HEAD03 = [1150, 206, 90];
const DX = 1150, DY = 340; // base of the neck of the dummy
const workshop = () => plate('6.03 workshop', 2060, 1200, (x, w, h) => {
  x.translate(70, 60); x.fillStyle = grad(x, 0, -60, 0, 1140, '#120f3c', [0.45, '#241a56'], [0.8, '#2f1f58'], '#1a1240'); x.fillRect(-70, -60, w, h);
  // boards with rolls of cloth and spools, half in the dark on the right
  const r = K.prng(603); for (const [Y, X0, X1] of [[300, 1390, 1990], [520, 1470, 1990], [740, 1520, 1990]]) { for (let X = X0 + 30; X < X1 - 40;) { const k = r(); if (k < 0.6) { const R = 34 + 20 * r(), c = ['#4a3a86', '#6b3f7c', '#3d4a94', '#7a4a78'][Math.floor(r() * 4)]; solid(x, circ(X + R, Y - R, R), { fill: c, light: [-0.9, -0.3], lit: mixc(c, '#ffc890', 0.5), litW: R * 0.4, shade: '#150f3a', shadeW: R }); for (let i = 1; i < 4; i++) wire(x, circ(X + R, Y - R, (R * i) / 4), '#1c1448', 2, 0.6); X += 2 * R + 6; } else { const H = 50 + 26 * r(), c = r() < 0.4 ? '#c98a3c' : '#5a4a9a'; solid(x, rrect(X + 6, Y - H, 38, H, 8), { fill: c, light: [-0.9, 0], lit: mixc(c, '#ffe0a8', 0.5), litW: 12, shade: '#1a1240', shadeW: 18 }); fill(x, rrect(X, Y - H - 6, 50, 9, 4), '#7a5a7c'); fill(x, rrect(X, Y - 9, 50, 9, 4), '#4a3560'); X += 62; } } solid(x, rrect(X0, Y, X1 - X0, 20, 3), { fill: '#4a3058', light: [-0.6, -0.8], lit: '#b27a72', litW: 8, shade: '#180e36', shadeW: 12 }); }
  // paper patterns on a string
  line(x, [[560, 60], [1000, 96], [1440, 66], [1900, 30]], '#6a5a94', 3, { a: 0.7 }); for (const [X, Y, q, p] of [[640, 66, -0.05, [[-60, 0], [58, 4], [84, 150], [40, 232], [-46, 226], [-80, 140]]], [812, 82, 0.04, [[-46, 0], [46, 0], [70, 70], [44, 270], [-52, 262], [-70, 80]]], [1560, 58, 0.06, [[-70, 0], [66, 0], [40, 90], [74, 250], [-78, 250], [-44, 96]]]]) { const s = poly(xf(p, { x: X, y: Y, r: q })); solid(x, s, { fill: '#6a5a8c', light: [-0.9, 0.2], lit: '#d8ab98', litW: 34, shade: '#33265c', shadeW: 60 }); const c = p.map(([a, b]) => [a * 0.86, b * 0.86 + 16]); x.save(); x.setLineDash([9, 8]); line(x, [...xf(c, { x: X, y: Y, r: q }), xf([c[0]], { x: X, y: Y, r: q })[0]], '#2a1f54', 2.4, { a: 0.6 }); x.restore(); }
  // floor and what stands on it at the back: a table with a sewing machine
  x.fillStyle = grad(x, 0, 960, 0, 1140, '#3d2454', [0.3, '#2c1a48'], '#140c30'); x.fillRect(-70, 960, w, 200); line(x, [[-70, 960], [1990, 960]], '#8a5a72', 3, { a: 0.5 }); for (let i = 0; i < 24; i++) { const X = -500 + i * 130; line(x, [[lerp(1000, X, 0.62), 960], [X, 1140]], '#140c30', 3, { a: 0.6 }); }
  const T = '#2c1c4c'; fill(x, rrect(1600, 872, 420, 20, 4), '#5a3a5e'); fill(x, rrect(1630, 892, 20, 90, 2), T); fill(x, rrect(1950, 892, 20, 90, 2), T); solid(x, blob([[1690, 872], [1690, 800], [1702, 772], [1880, 768], [1896, 800], [1896, 872], [1850, 872], [1846, 812], [1742, 812], [1740, 872]], 0.5), { fill: '#33265c', light: [-0.9, -0.4], lit: '#c98a78', litW: 12, shade: '#120c30', shadeW: 24 }); solid(x, circ(1908, 804, 25), { fill: '#3d2c68', light: [-0.9, -0.4], lit: '#c98a78', litW: 8, shade: '#120c30', shadeW: 14 });
  speck(x, 330, 372, 1240, 640, '#ff9f5c', 0.3, { soft: 0.7 }); wash(x, 330, 372, 900, '#ff9a55', 0.36, { op: 'screen', core: 0.24 });
});
const TORSO = [[-46, -10], [-54, 22], [-120, 44], [-184, 74], [-192, 128], [-166, 208], [-136, 322], [-168, 430], [-198, 540], [-200, 600], [200, 600], [198, 540], [168, 430], [136, 322], [166, 208], [192, 128], [184, 74], [120, 44], [54, 22], [46, -10]];
const dummyPlate = () => plate('6.03 dummy', 1000, 1000, (x) => {
  x.translate(500, 120); // (500, 120) = base of the neck
  solid(x, rrect(-15, 590, 30, 130, 6), { fill: '#7a4a4e', light: [-1, 0], lit: '#e8a878', litW: 10, shade: '#2c1738', shadeW: 14 }); solid(x, ell(0, 606, 60, 16), { fill: '#6a4048', light: [-0.8, -0.6], lit: '#e8a878', litW: 10, shade: '#2c1738', shadeW: 18 }); for (const [a, b] of [[-150, 784], [150, 784], [30, 800]]) solid(x, limb([[0, 690], [a * 0.5, 700], [a, b]], [15, 14, 11]), { fill: '#6a4048', light: [-0.6, -0.8], lit: '#d99a72', litW: 8, shade: '#24122e', shadeW: 12 });
  const body = blob(TORSO.map(([a, b], i) => (i === 0 || i === 9 || i === 10 || i === 19 ? [a, b, 1] : [a, b])), 0.9);
  solid(x, body, { fill: '#a98494', light: [-0.95, -0.25], lit: '#ffd9b8', litW: 90, shade: '#3d2a5e', shadeW: 150, inside: () => { speck(x, 200, 300, -40, 300, '#2f2054', 0.6, { soft: 0.6 }); for (const p of [[[0, 14], [2, 300], [0, 600]], [[-92, 60], [-70, 300], [-110, 600]], [[92, 60], [70, 300], [110, 600]]]) line(x, curveOpen(p, 8), '#4a3260', 2.6, { a: 0.55 }); line(x, curveOpen([[-136, 322], [0, 338], [136, 322]], 8), '#4a3260', 2.6, { a: 0.5 }); } });
  // neck and the socket for the head
  solid(x, blob([[-46, -8, 1], [-40, -48, 1], [40, -48, 1], [46, -8, 1], [0, 4]], 0.4), { fill: '#a98494', light: [-0.95, -0.2], lit: '#ffd9b8', litW: 22, shade: '#3d2a5e', shadeW: 40 }); solid(x, ell(0, -50, 46, 12), { fill: '#7a4a4e', light: [-0.8, -0.6], lit: '#f0b888', litW: 10, shade: '#2c1738', shadeW: 16 });
});
/** The bare arm: wood, with balls for joints. (0, 0) = the base of the neck */
const WOODARM = [[196, 92], [296, 262], [322, 440], [318, 520]];
const woodArm = () => plate('6.03 wooden arm', 420, 700, (x) => { x.translate(-100, 40); const m = (o = {}) => ({ fill: '#b07448', light: [-0.95, -0.3], lit: '#ffd59a', litW: 16, shade: '#4a2844', shadeW: 26, ...o }), [A, B, C, D] = WOODARM;
  solid(x, limb([A, [lerp(A[0], B[0], 0.5) + 4, lerp(A[1], B[1], 0.5)], B], [31, 35, 24]), m()); solid(x, limb([B, [lerp(B[0], C[0], 0.4) + 4, lerp(B[1], C[1], 0.4)], C], [25, 29, 17]), m()); for (const [p, R] of [[A, 38], [B, 29], [C, 20]]) { solid(x, circ(...p, R), m({ fill: '#8a5440', litW: R * 0.5 })); wire(x, circ(...p, R * 0.5), '#4a2844', 2.4, 0.6); }
  solid(x, blob([[C[0] - 17, C[1] + 14], [C[0] + 17, C[1] + 14], [C[0] + 27, D[1] - 4], [C[0] + 20, D[1] + 52], [C[0], D[1] + 66], [C[0] - 22, D[1] + 46], [C[0] - 27, D[1] - 6]], 0.9), m()); solid(x, limb([[C[0] - 20, C[1] + 34], [C[0] - 42, C[1] + 62], [C[0] - 38, C[1] + 92]], [10, 11, 8]), m({ litW: 6 })); for (const d of [-9, 5]) line(x, [[C[0] + d, D[1] + 8], [C[0] + d * 1.1, D[1] + 50]], '#5a3040', 2.4, { a: 0.6 }); for (let i = 0; i < 26; i++) { const u = rn(i), Q = i % 2 ? [A, B] : [B, C]; const p = [lerp(Q[0][0], Q[1][0], u) + 20 * (rn(i * 3) - 0.5), lerp(Q[0][1], Q[1][1], u)]; line(x, [p, [p[0] + 5, p[1] + 26]], '#6a3c40', 1.4, { a: 0.4 }); } });
const darkArm = () => plate('6.03 arm in the dark', 420, 700, (x) => { x.drawImage(woodArm(), 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(22,14,54,.86)'; x.fillRect(0, 0, 420, 700); });
/** Half of your coat, as the cards become it. Same origin */
const halfCoat = () => plate('6.03 half coat', 560, 900, (x) => { x.translate(480, 100); const C = K.WEAR.coat.m, o = { fill: C.fill, light: [-0.95, -0.3], lit: C.lit, litW: 34, shade: C.shade, shadeW: 70 };
  solid(x, limb([[-172, 100], [-282, 270], [-322, 470]], [56, 60, 50], { capB: 0.2 }), o); line(x, [[-368, 440], [-276, 462]], C.dark, 4, { a: 0.5 });
  solid(x, blob([[-58, 6, 1], [-128, 34], [-206, 74], [-214, 150], [-190, 260], [-196, 420], [-252, 640, 1], [-120, 668], [14, 664, 1], [14, 6, 1]], 0.7), { ...o, litW: 60, shadeW: 120, inside: () => { line(x, [[-20, 24], [-22, 664]], C.dark, 3.4, { a: 0.55 }); line(x, curveOpen([[-190, 130], [-168, 260], [-176, 420], [-206, 650]], 8), C.dark, 3, { a: 0.4 }); speck(x, -120, 668, -120, 470, C.dark, 0.5, { soft: 0.6 }); solid(x, rrect(-164, 430, 104, 24, 7), { fill: C.fill, light: [0, -1], lit: C.lit, litW: 7, shade: C.dark, shadeW: 9 }); } });
  solid(x, blob([[-62, -34], [-110, 6], [-128, 60], [-70, 92], [8, 62], [10, -4], [-30, -36]], 0.9), { ...o, litW: 26, shadeW: 40 }); for (let i = 0; i < 5; i++) solid(x, circ(-4, 130 + i * 112, 10), { fill: '#7a4420', light: [-0.6, -0.8], lit: '#ffdca0', litW: 6, shade: '#3a1c24', shadeW: 6 }); });
const CARDS03 = (() => { const out = [], r = K.prng(6033), S = [[-172, 100], [-282, 270], [-322, 470]]; for (let i = 0; i < 8; i++) { const u = i / 7, a = u < 0.5 ? S[0] : S[1], b = u < 0.5 ? S[1] : S[2], v = u < 0.5 ? u * 2 : u * 2 - 1; out.push([lerp(a[0], b[0], v) - 6, lerp(a[1], b[1], v), 0.7 * (r() - 0.5) - 0.3]); }
  for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) { const y = 20 + j * 76, w = y < 80 ? 0.72 : y > 480 ? 1.12 : 1; out.push([-30 - i * 78 * w + 12 * (r() - 0.5) + (j % 2 ? -10 : 8), y + 14 * (r() - 0.5), 0.34 * (r() - 0.5)]); } return out.map(([x, y, a], i) => ({ x, y, a, i, at: 0, lift: false })); })();
{ const q = [...CARDS03].map((c, i) => [c, rn(i * 7 + 3) * 0.55 + (c.y < 200 ? 0.35 : 0) + (c.x < -200 ? 0.1 : 0)]).sort((a, b) => a[1] - b[1]); q.forEach(([c], n) => { c.at = n / (q.length - 1); }); [2, 5, 8, 10, 12, 13, 15, 18, 20, 23, 26, 28, 31, 34].forEach((i) => { if (CARDS03[i]) CARDS03[i].lift = true; }); }
export const PINS03 = CARDS03.filter((c) => c.lift).map((c) => [DX + c.x, DY + c.y - 26]);
const testCard = (n) => plate(`6.03 card ${n}`, 150, 110, (x) => { const c = rrect(10, 10, 124, 86, 4); fill(x, rrect(15, 17, 124, 86, 4), 'rgba(30,12,50,.4)'); solid(x, c, { fill: '#fff4dc', light: [-0.8, -0.5], lit: '#ffffff', litW: 12, shade: '#d9b0a4', shadeW: 34, shadeA: 0.7 }); for (let i = 0; i < 3; i++) { x.fillStyle = '#2b2a72'; x.globalAlpha = 0.85; x.fillRect(50, 34 + i * 19, [66, 48, 58, 40][(i + n) % 4], 7); x.globalAlpha = 1; wire(x, rrect(26, 31 + i * 19, 13, 13, 2), '#2b2a72', 2.4, 0.85); } });
const pinHead = (ctx, x, y, r = 8) => { fill(ctx, ell(x + 3, y + 4, r, r * 0.8), 'rgba(60,24,40,.45)'); solid(ctx, circ(x, y, r), { fill: '#f0b030', light: [-0.6, -0.8], lit: '#fff6c8', litW: r * 0.7, shade: '#a05c1c', shadeW: r * 0.7 }); };
/** put(c) 0…1 card c has been pinned, sew(c) 0…1 it has become cloth, gone(c) = its pin has left */
export function dummyDressed(ctx, t, { put = () => 1, sew = () => 1, arm = 1, pins = true } = {}) {
  ctx.drawImage(dummyPlate(), DX - 500, DY - 120); ctx.save(); ctx.translate(DX + 196, DY + 92); ctx.rotate(0.012 * sway(t, 2, 0.5)); if (arm < 1) ctx.drawImage(darkArm(), -96, -132); if (arm > 0) { ctx.globalAlpha *= arm; ctx.drawImage(woodArm(), -96, -132); } ctx.restore();
  const cloth = CARDS03.filter((c) => sew(c) > 0); if (cloth.length) { onSheet(ctx, (k) => { for (const c of cloth) { const u = E.outC(clamp(sew(c))), W = lerp(62, 74, u), H = lerp(43, 58, u); fill(k, poly(xf([[-W, -H], [W, -H], [W, H], [-W, H]], { x: DX + c.x, y: DY + c.y, r: c.a * (1 - 0.5 * u) })), '#000'); } k.globalCompositeOperation = 'source-in'; k.save(); k.drawImage(halfCoat(), DX - 480, DY - 100); k.restore(); k.globalCompositeOperation = 'source-over'; }, null, 5); }
  for (const c of CARDS03) { const p = put(c), s = sew(c); if (p <= 0) continue; if (s < 1) { const e = E.outC(p), z = lerp(1.7, 1, e); ctx.save(); ctx.globalAlpha *= clamp(p * 4) * (1 - E.sio(clamp(s * 1.6))); ctx.translate(DX + c.x, DY + c.y - 60 * (1 - e)); ctx.rotate(c.a + 0.5 * (1 - e)); ctx.scale(z, z); ctx.drawImage(testCard(c.i % 4), -72, -53); ctx.restore(); } }
  if (pins !== false) for (const c of CARDS03) if (put(c) > 0.9 && !(pins === 'left' && c.lift)) pinHead(ctx, DX + c.x, DY + c.y - 26);
}
/** The round lamp on its cord */
export function lamp03(ctx, t, [x, y, r], { cord = 1, on = 1 } = {}) { if (cord > 0) { ctx.save(); ctx.globalAlpha *= cord; line(ctx, [[x, -80], [x, y - r - 14]], '#0c0828', 7); solid(ctx, rrect(x - 26, y - r - 22, 52, 34, 9), { fill: '#7a4a40', light: [0, 1], lit: '#ffd090', litW: 9, shade: '#24122c', shadeW: 12 }); ctx.restore(); } wash(ctx, x, y, r * 5.4, '#ffb463', 0.55 * on, { op: 'screen' }); fill(ctx, circ(x, y, r), gradR(ctx, x, y, r * 1.05, [0, '#fffdf2'], [0.6, '#fff3cc'], [0.88, '#ffdf98'], [1, '#f7bd6c'])); }
/** PARTLY, on a string from the armhole. T = seconds since it fell */
export function partlyTag(ctx, T, a = 1) { if (T < 0) return; const px = DX + 184, py = DY + 88, r = -1.2 * Math.exp(-3.2 * T) * Math.cos(6.4 * T) + 0.03, tag = poly([[-196, 92], [-166, 62], [112, 62], [112, 196], [-196, 196]]); ctx.save(); ctx.globalAlpha *= a * clamp(T * 12); ctx.translate(px, py); ctx.rotate(r); line(ctx, [[0, 0], [-78, 34], [-162, 88]], '#f7dca8', 4); ctx.save(); ctx.translate(14, 16); ctx.globalAlpha *= 0.4; fill(ctx, tag, '#1a0c34'); ctx.restore(); solid(ctx, tag, { fill: '#fff1d2', light: [-0.8, -0.5], lit: '#ffffff', litW: 14, shade: '#d9a894', shadeW: 44, shadeA: 0.7 }); fill(ctx, circ(-164, 92, 8), '#5a3044'); type(ctx, 'PARTLY', -30, 162, { size: 92, col: '#23235e', align: 'center' }); ctx.restore(); pinHead(ctx, px, py, 10); }
/** Your trade: on ladders and stools, pinning. busy 0…1 */
export function tradesPeople(ctx, t, busy = 1, look = 0) {
  const lad = (x0, y0, x1, y1, w) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = (-dy / L) * w, ny = (dx / L) * w * 0.35; for (let i = 1; i < 9; i++) { const u = i / 9; line(ctx, [[x0 + dx * u - nx, y0 + dy * u - ny], [x0 + dx * u + nx, y0 + dy * u + ny]], '#8a5a52', 9); line(ctx, [[x0 + dx * u - nx, y0 + dy * u - ny - 3], [x0 + dx * u + nx, y0 + dy * u + ny - 3]], '#f0b27c', 2.4, { a: 0.7 }); } for (const s of [-1, 1]) { line(ctx, [[x0 + s * nx, y0 + s * ny], [x1 + s * nx, y1 + s * ny]], '#5a3448', 14); line(ctx, [[x0 + s * nx - 4, y0 + s * ny], [x1 + s * nx - 4, y1 + s * ny]], '#e0a070', 3, { a: 0.8 }); } };
  const reach = (ph, hi, lo) => { const u = 0.5 + 0.5 * Math.sin(t * 7.2 + ph), v = E.sio(u) * busy; return [lerp(lo[0], hi[0], v), lerp(lo[1], hi[1], v)]; }, P = (x, y, h, o) => K.person(ctx, x, y, h, t, { pose: 'stand', light: [-0.9, -0.4], rim: '#ffd9a0', rimA: 1, ...o });
  lad(560, 1090, 800, 452, 40); P(652, 846, 300, { dir: 1, wear: 'i6indigo3', hair: 'bun', skin: S3.SK4.brown, look: 0.2 + 0.2 * look, hand: reach(0, [33, -92], [20, -76]), handF: [28, -70], ph: 1 });
  solid(ctx, rrect(822, 952, 112, 18, 5), { fill: '#7a4a4e', light: [-0.8, -0.6], lit: '#f0b27c', litW: 7, shade: '#2c1738', shadeW: 10 }); for (const d of [-40, 40]) line(ctx, [[878 + d * 0.8, 968], [878 + d * 1.2, 1066]], '#4a2c40', 12);
  P(866, 954, 318, { dir: 1, wear: 'i6plum3', hair: 'short', skin: S3.SK4.tan, look: 0.35 + 0.1 * look, hand: reach(2.4, [31, -96], [22, -72]), handF: [24, -62], ph: 2 });
  P(1604, 1052, 330, { dir: -1, wear: 'i6slate2', hair: 'long', skin: S3.SK4.deep, look: 0.4, hand: [lerp(20, 34, clamp(look)), lerp(-48, -60, clamp(look)) + 0.8 * Math.sin(t * 1.9)], handF: [18, -50], ph: 3, light: [-0.7, -0.5] });
}
/** You, quite near, from behind, dark against the lamp */
const youNear03 = () => plate('6.03 you', 760, 1000, (x) => { const [im, c] = canvas(760, 1000); youBack(c, 380, 1090, 1060, 0, { head: 1, light: 1, wind: 0, look: 0.7, rim: '#ffdca0', rimW: 8, shadeA: 0.85 }); x.save(); x.translate(760, 0); x.scale(-1, 1); x.drawImage(im, 0, 0); x.restore(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = grad(x, 720, 0, 60, 0, 'rgba(12,8,44,.06)', [0.34, 'rgba(12,8,44,.4)'], 'rgba(12,8,44,.84)'); x.fillRect(0, 0, 760, 1000); });
export function youAtWorkshop(ctx, t) { ctx.save(); ctx.translate(86, 1190); ctx.rotate(0.005 * sway(t, 3, 0.3)); ctx.drawImage(youNear03(), -380, -860); ctx.restore(); }
export function workshopScene(ctx, t, o = {}) {
  const { arm = 0, tag = -1, busy = 1, gaze = 0, put, sew, pins, on = 1, disc = 1, sink = 0 } = o;
  ctx.drawImage(workshop(), -70, -60); wash(ctx, HEAD03[0], HEAD03[1], 620, '#2f9fd6', 0.4, { op: 'screen', core: 0.3 }); // the head lights the wall behind it
  dummyDressed(ctx, t, { put, sew, pins, arm });
  if (tag >= 0) partlyTag(ctx, tag);
  if (disc) { wash(ctx, HEAD03[0], HEAD03[1] + 130, 250, '#7fe0ff', 0.5, { op: 'screen', sy: 0.34 }); K.machine(ctx, HEAD03[0], HEAD03[1], HEAD03[2], t, { think: 0.5, on: 1 }); }
  tradesPeople(ctx, t, busy, Math.max(arm, 2.4 * gaze)); lamp03(ctx, t, LAMP03, { on }); if (sink < 900) { ctx.save(); ctx.translate(0, sink); youAtWorkshop(ctx, t); ctx.restore(); }
}

// ---- 6.04 · the evening over the wide land, seen as the camera rises through the roof
export const HZ04 = 806, YOU04 = [610, 884, 440];
const eveLand = () => plate('6.04 evening', 2060, 1200, (x, w, h) => {
  x.translate(70, 60); x.fillStyle = grad(x, 0, -60, 0, HZ04, '#151a5e', [0.3, '#2c2a80'], [0.55, '#5f3d92'], [0.76, '#b4557f'], [0.9, '#f58a5f'], '#ffd08a'); x.fillRect(-70, -60, w, HZ04 + 70); const SX = 1240; wash(x, SX, HZ04, 760, '#ffd48a', 0.7, { op: 'screen', sy: 0.42, core: 0.2 }); stars(x);
  const r = K.prng(604); for (const [X, Y, L, H, c, lit] of [[420, 640, 560, 26, '#8a4a86', '#ff9f74'], [1500, 676, 620, 22, '#a85078', '#ffbf86'], [880, 716, 420, 14, '#c4606e', '#ffd39a'], [1780, 560, 460, 30, '#6a3f8c', '#f08a7a'], [180, 520, 420, 28, '#553a8c', '#d3719a'], [1180, 600, 300, 14, '#7c4488', '#ff9a78'], [1040, 752, 640, 10, '#e07a62', '#ffe2a8'], [260, 742, 420, 10, '#c4606e', '#ffcf96']]) { const n = 9, top = [], low = []; for (let i = 0; i <= n; i++) { const u = i / n, e = Math.sin(Math.PI * u) ** 0.7; top.push([X - L / 2 + L * u, Y - H * e * (0.6 + 0.5 * r())]); low.push([X + L / 2 - L * u, Y + H * 0.34 * e * (0.7 + 0.4 * r())]); } solid(x, blob([...top, ...low], 0.8), { fill: c, light: [(SX - X) / 900, 1], lit, litW: H * 0.8, litA: 0.9, shade: mixc(c, '#2c2a80', 0.6), shadeW: H }); }
  const ridge = (y0, amp, seed, c, lit, sh) => { const q = K.prng(seed), P = [[-80, 1150, 1]]; for (let i = 0; i <= 26; i++) { const u = i / 26; P.push([-80 + 2080 * u, y0 - amp * (0.5 + 0.34 * Math.sin(seed + u * 9) + 0.2 * Math.sin(seed * 2 + u * 23) + 0.12 * (q() - 0.5))]); } P.push([2000, 1150, 1]); solid(x, blob(P, 0.7), { fill: c, light: [0, -1], lit, litW: 16, litA: 0.8, shade: sh, shadeW: 90 }); };
  ridge(812, 74, 3, '#a05a88', '#ffb07c', '#7a4486'); ridge(828, 50, 5, '#74427f', '#f0906f', '#4f3078'); ridge(850, 34, 8, '#553276', '#d9796c', '#3a2468');
  const river = (d) => join(curveOpen([[1262, 842], [1330, 856], [1300, 872], [1120, 892], [1040, 920], [1180, 966], [1500, 1030], [1700, 1140]], 8), curveOpen([[1900, 1140], [1640, 1020], [1330, 950], [1180, 918], [1230, 896], [1390, 874], [1390, 856], [1290, 842]], 8)); void river;
  x.fillStyle = grad(x, 0, 850, 0, 1140, '#4a2c70', [0.4, '#33215c'], '#1b1340'); x.fillRect(-70, 852, w, 300); const L = curveOpen([[1262, 851], [1330, 860], [1300, 874], [1120, 894], [1040, 922], [1180, 968], [1500, 1032], [1700, 1140]], 8), R = curveOpen([[1900, 1140], [1640, 1022], [1330, 952], [1180, 920], [1230, 898], [1390, 876], [1390, 860], [1292, 851]], 8); fill(x, poly([...L, ...R]), grad(x, 0, 850, 0, 1140, '#ffd592', [0.3, '#f39a6c'], [0.7, '#a8568a'], '#4b3590')); line(x, L, '#ffe9b4', 3, { a: 0.6 });
  for (let i = 0; i < 46; i++) { const u = r(), Y = 862 + 210 * u * u, X = r() * 1920, S = 5 + 34 * u * u; if (Math.abs(X - 1300) < 260 && Y > 850) continue; solid(x, blob([[X - S, Y], [X - S * 0.8, Y - S * 0.9], [X, Y - S * 1.5], [X + S * 0.9, Y - S * 0.8], [X + S, Y]], 0.9), { fill: '#33205a', light: [(SX - X) / 700, -0.8], lit: '#e8806a', litW: S * 0.3, litA: 0.7, shade: '#1b1340', shadeW: S * 0.7 }); }
  for (const [X, Y] of [[1520, 872], [1538, 878], [1562, 870], [1584, 880], [1496, 884], [1610, 874], [860, 868], [882, 874]]) { solid(x, poly([[X - 9, Y], [X - 9, Y - 8], [X, Y - 15], [X + 9, Y - 8], [X + 9, Y]]), { fill: '#2a1c50', lit: '#ff9f74', litW: 4, light: [-0.6, -0.8] }); fill(x, rrect(X - 3, Y - 7, 6, 6, 1), '#ffe08a'); wash(x, X, Y - 4, 34, '#ffc870', 0.6, { op: 'screen' }); }
  speck(x, 0, 1150, 0, 940, '#120c34', 0.5, { soft: 0.7 });
  function stars(c) { const q = K.prng(77); for (let i = 0; i < 70; i++) { const X = q() * 1920, Y = q() ** 1.6 * 420 - 30; fill(c, circ(X, Y, 1 + 1.5 * q()), rgba('#dfe6ff', 0.25 + 0.5 * q())); } }
});
const eveHill = () => plate('6.04 hill', 2060, 460, (x) => { x.translate(70, -740); const top = curveOpen([[-90, 908], [240, 880], [610, 880], [900, 916], [1240, 990], [1600, 1070], [2010, 1140]], 10), s = poly([...top, [2010, 1260], [-90, 1260]]); solid(x, s, { fill: '#221748', light: [0.3, -1], lit: '#c9606e', litW: 20, litA: 0.75, shade: '#0c0828', shadeW: 150 }); const r = K.prng(641); for (let i = 0; i < 520; i++) { const u = r(), j = Math.min(top.length - 2, Math.floor(u * (top.length - 1))), v = u * (top.length - 1) - j, X = lerp(top[j][0], top[j + 1][0], v), Y = lerp(top[j][1], top[j + 1][1], v) + 4, H = 12 + 30 * r() ** 2, b = 9 * (r() - 0.5) + 5; line(x, curveOpen([[X, Y + 8], [X + b * 0.3, Y - H * 0.5], [X + b, Y - H]], 5), i % 3 ? '#221748' : '#d9716c', 2 + 1.4 * r(), { a: i % 3 ? 1 : 0.75 }); } });
/** Up through the roof: the band between the lamp and the sky. y = its lower edge */
const roofBeams = () => plate('6.04 roof', 2060, 420, (x) => { x.translate(70, 0); fill(x, rrect(-70, 40, 2060, 340, 0), grad(x, 0, 40, 0, 380, '#0d0a2c', '#1a1140')); for (let i = 0; i < 9; i++) { const X = -40 + i * 250; solid(x, poly([[X, 60], [X + 70, 60], [X + 86, 400], [X - 16, 400]]), { fill: '#241650', light: [0, 1], lit: '#c98a68', litW: 26, litA: 0.7, shade: '#0a0726', shadeW: 80 }); } solid(x, rrect(-70, 330, 2060, 54, 0), { fill: '#33205a', light: [0, 1], lit: '#e0a070', litW: 14, shade: '#0d0a2c', shadeW: 24 }); for (let i = 0; i < 64; i++) solid(x, rrect(-70 + i * 33, 6 + 5 * rn(i), 31, 60, 12), { fill: i % 2 ? '#2a1a56' : '#241650', light: [0.4, -1], lit: '#f0906f', litW: 9, litA: 0.85, shade: '#0a0726', shadeW: 24 }); });
/** You on the hill from behind. arm 0…1 raised, wave = angle of the hand, gust 0…1 */
var HILLSHEET;
export function youOnHill(ctx, t, { arm = 0, wave = 0, look = 0, gust = 0 } = {}) {
  const [x, y, h] = YOU04, k = h / 100, W = K.WEAR.coat, C = W.m, wind = 0.5 + 1.5 * gust, figure = (c) => K.standBack(c, x, y, h, t, { wear: 'coat', light: [0.75, -0.6], rim: '#ffd9a0', rimA: 1, look, wind });
  fill(ctx, ell(x - 20, y + 8, 76, 10), 'rgba(8,5,30,.6)'); if (arm < 0.001) { figure(ctx); return; } const own = E.sio(clamp(arm / 0.2)); // 0…1: from the hanging sleeve of the figure to the arm drawn here
  const S = [9.8, -72], a1 = lerp(0.24, 2.3, E.io(arm)), a2 = lerp(0.2, 3.02, E.io(clamp(arm * 1.15 - 0.1))) + wave, P = (p) => p.map(([u, v, c]) => (c ? [x + u * k, y + v * k, 1] : [x + u * k, y + v * k])), El = [S[0] + 17.5 * Math.sin(a1), S[1] + 17.5 * Math.cos(a1)], Hd = [El[0] + 18 * Math.sin(a2), El[1] + 18 * Math.cos(a2)], e = P([[Hd[0] + 3 * Math.sin(a2), Hd[1] + 3 * Math.cos(a2)]])[0];
  const sheet = (HILLSHEET ??= canvas(1000, 1100)), c = sheet[1]; c.save(); c.clearRect(0, 0, 1000, 1100); c.translate(-(x - 500), 0); figure(c); c.globalAlpha = own;
  const sw = sway(t, 1.3) * wind * 1.6, st = 0.25 * sway(t, 2.2, 0.6), up = -breath(t, 0) * 0.55, H0 = -W.hem, right = P([[8.6 + st * 0.7, -77 + up], [12.4 + st * 0.6, -71 + up], [15, -52], [18, Math.min(-36, H0 - 9)], [20.6 + sw * 0.6, H0 - 0.6 + sw * 0.18]]), edge = curveOpen(right, 8);
  c.save(); clipTo(c, poly([...edge, ...P([[60, H0], [60, -80]])]), () => { c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.fillRect(x, y - 82 * k, 60 * k, (82 + H0 + 1) * k); }); clipTo(c, poly([...P([[4, -76.6 + up]]), ...edge, ...P([[4, H0 + 1]])]), () => { const s = poly([...edge, ...P([[-40, H0 + 1], [-40, -90]])]); c.save(); clipTo(c, poly(P([[7.4, -74], [60, -80], [60, H0 + 0.6], [7.4, H0 + 0.6]])), () => solid(c, s, { fill: C.fill, light: [0.75, -0.6], lit: C.lit, litW: 9 * k, litA: 0.75 })); c.restore(); }); c.restore(); c.restore();
  ctx.save(); ctx.globalAlpha *= own; solid(ctx, ell(e[0], e[1], 2.7 * k, 3.5 * k), { fill: K.SKIN.you.fill, light: [0.8, -0.5], lit: K.SKIN.you.lit, litW: 1.6 * k }); solid(ctx, limb(P([S, El, Hd]), [5.2 * k, 5.4 * k, 4.6 * k], { capB: 0.3 }), { fill: C.fill, light: [0.8, -0.5], lit: C.lit, litW: 3 * k, shade: C.shade, shadeW: 6 * k, shadeA: 0.7 }); ctx.restore(); ctx.drawImage(sheet[0], x - 500, 0);
}
/** One wedge: slot 0 leads, then two by two */
const SLOTS04 = [[0, 0]]; for (let i = 1; i <= 6; i++) SLOTS04.push([-i, i], [i, i]);
const PIN2SLOT = (() => { const q = PINS03.map((p, i) => [i, ...p]), lead = q.reduce((a, b) => (b[2] < a[2] ? b : a)), low = q.reduce((a, b) => (b[2] > a[2] ? b : a)), rest = q.filter((p) => p !== lead && p !== low).sort((a, b) => a[1] - b[1]), out = []; out[lead[0]] = 0; out[low[0]] = 13; rest.forEach((p, n) => { out[p[0]] = n < 6 ? 1 + 2 * (5 - n) : 2 + 2 * (n - 6); }); return out; })();
const SKY04 = S4.view({ x: 0, y: 1.7, z: 0, F: 1400, cx: 960, cy: HZ04, near: 0.5 });
/** Bird n of the wedge. T = seconds until (−) and after (+) the leader is over the lens */
export function wedgeAt(n, T) {
  if (n === 13) return lastTick(T); const [s, row] = SLOTS04[n], ZL = -37 * T, Z = ZL + row * 5.2, X = 0.2 * Z + s * 2.35 + 0.22 * Math.sin(T * 3 + n * 2.1), Y = 1.7 + 1.15 + 0.3 * Math.max(0, ZL) + 0.22 * Math.sin(T * 2.3 + n * 1.7); const p = SKY04.p(X, Y, Z); return { x: p[0], y: p[1], z: Z, size: 1.5 * p[2], r: -0.05 * s + 0.08 * Math.sin(T * 4 + n), flap: Math.sin(T * 15 + n * 1.3) };
}
/** The straggler: it comes straight at the lens, 0.92 s after the leader */
export function lastTick(T) { const d = 0.92 - T, Z = d > 0.4 ? 37 * d : 1.15 * (14.8 / 1.15) ** clamp(d / 0.4), e = clamp(1 - Z / 34), g = e ** 2.2; return { x: lerp(1236, 950, g), y: lerp(lerp(760, 690, e), 560, g), z: Z, size: 2100 / Z, r: 0.1 * Math.sin(T * 4) * (1 - g), flap: Math.sin(T * 13) * (1 - g) }; }
export var NOLAST = { on: false };
const TICK = (flap) => { const V = [-0.13, 0.2], turn = (P, w) => { const dx = P[0] - V[0], dy = P[1] - V[1], c = Math.cos(w), s = Math.sin(w); return [V[0] + dx * c - dy * s, V[1] + dx * s + dy * c]; }, L = turn([-0.5, -0.14], 0.2 * flap), R = turn([0.54, -0.44], -0.17 * flap), nrm = (A, B) => { const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; }, nl = nrm(L, V), nr = nrm(V, R), m = [nl[0] + nr[0], nl[1] + nr[1]], q = 1 / Math.hypot(...m), M = [m[0] * q, m[1] * q], w = 0.084 / (M[0] * nl[0] + M[1] * nl[1]), at = (P, n, d) => [P[0] + n[0] * d, P[1] + n[1] * d]; return [at(L, nl, -0.05), at(V, M, -w), at(R, nr, -0.046), at(R, nr, 0.046), at(V, M, w), at(L, nl, 0.05)]; };
/** The six corners of the flying checkmark on the screen: short arm, joint, long arm, joint */
export const tickCorners = (x, y, size, r, flap = 0) => TICK(flap).map(([a, b]) => { const c = Math.cos(r), s = Math.sin(r); return [x + size * (a * c - b * s), y + size * (a * s + b * c)]; });
/** A golden checkmark in flight, two clean faces and an edge that catches the light */
export function wingTick(ctx, x, y, size, r, flap = 0, a = 1) {
  if (a <= 0 || size < 1.5) return; const P = tickCorners(x, y, size, r, flap), d = 0.05 * size, body = poly(P); ctx.save(); ctx.globalAlpha *= a; if (size < 900) wash(ctx, x, y, size * 0.85, '#ffc860', 0.34, { op: 'screen' });
  ctx.lineJoin = 'round'; for (const [q, c] of [[1, '#8a4418'], [0.5, '#c5761a']]) { ctx.save(); ctx.translate(0, d * q); fill(ctx, body, c); wire(ctx, body, c, size * 0.03); ctx.restore(); }
  const g = grad(ctx, P[0][0], P[0][1], P[2][0], P[2][1], '#ffd257', [0.38, '#f9a825'], [0.75, '#ffc63e'], '#ffe58a'); fill(ctx, body, g); wire(ctx, body, g, size * 0.03); line(ctx, [P[0], P[1], P[2]], '#fff4c4', Math.max(1, size * 0.02), { a: 0.9 }); ctx.restore();
}
const SHUT04 = 0.07; // s, how long a hook is seen on its way
/** The pins that left the coat. up(n) 0…1 of the way from the coat (moved down by dy) into the wedge */
export function flockOfTicks(ctx, t, T, up, dy = 0) {
  const all = PINS03.map(([px, py], i) => { const n = PIN2SLOT[i], w = wedgeAt(n, T), u = up(i), e = E.sio(u), pop = seg(u, 0, 0.16), x = lerp(px, w.x, e) + 150 * Math.sin(Math.PI * e) * (rn(i * 3 + 1) - 0.35), y = lerp(py + dy * (1 - pop * 0.5), w.y, e) - 120 * Math.sin(Math.PI * Math.min(1, e * 1.4)) * (1 - e), size = lerp(lerp(8, 40, pop), w.size, e) + 74 * Math.sin(Math.PI * e) ** 1.4 * (0.35 + 0.9 * rn(i * 5 + 2)); return { ...w, n, u, x, y, size, r: w.r * e + 0.5 * (1 - e) * Math.sin(t * 9 + i) * pop, z: e < 1 ? 60 : w.z, pin: 1 - pop, last: n === 13 }; }).filter((b) => b.z > 1.2 && !(b.last && NOLAST.on)).sort((a, b) => b.z - a.z);
  for (const b of all) { if (b.u <= 0) { pinHead(ctx, b.x, b.y); continue; } if (b.pin > 0) pinHead(ctx, b.x, b.y, 8 * b.pin + 0.1); if (b.x < -b.size || b.x > 1920 + b.size || b.y < -b.size) continue; const near = clamp((14 - b.z) / 9); if (near > 0.05 && b.u >= 1) { const o = wedgeAt(b.n, T - SHUT04), N = Math.round(clamp(Math.hypot(b.x - o.x, b.y - o.y, b.size - o.size) / 7, 4, 40)); for (let j = N; j > 0; j--) { const q = wedgeAt(b.n, T - (SHUT04 * j) / N); ctx.save(); ctx.globalAlpha *= (2 * near / N) * (1 - (j - 0.5) / N); fill(ctx, poly(tickCorners(q.x, q.y, q.size, q.r, q.flap)), '#ffc552'); ctx.restore(); } } wingTick(ctx, b.x, b.y, b.size, b.r, b.flap * clamp(b.u * 4), 1); }
}
export function eveningScene(ctx, t, { lift = 1, ...you } = {}) { ctx.save(); ctx.translate(0, -300 * (1 - lift)); ctx.drawImage(eveLand(), -70, -60); ctx.restore(); ctx.save(); ctx.translate(0, 360 * (1 - lift)); ctx.drawImage(eveHill(), -70, 740); youOnHill(ctx, t, you); ctx.restore(); nearGrass(ctx, t, { rise: lift, col: '#140d34', lit: '#d9716c', light: -1, wind: 1 + 3.2 * (you.gust ?? 0), sides: [0, 1], k: 0.8, y: 1130 }); }
export function roofPasses(ctx, y) { if (y > -420 && y < 1100) ctx.drawImage(roofBeams(), -70, y); }

// =====================================================================================================================
// C · THE NIGHT SHIFT (6.05, 6.06): the corridor of station 4. You go ahead, the disc follows and draws a straight line of light. Without you the line bends and closes to a ring. Metres, the floor is Y = 0
// =====================================================================================================================
export const LINE05 = -0.62, RING06 = [0.2, 7.0, 0.82], NODISC05 = { on: false, you: 0 }; // NODISC05: the way out of 6.06 draws the disc itself, and there you have gone by then (you 0…1)
/** Where the disc is after s metres: straight on, then round and round */
export const track05 = (s) => { const [cx, cz, R] = RING06; if (s <= cz) return [LINE05, s, 0, 1]; const a = (s - cz) / R; return [cx - R * Math.cos(a), cz + R * Math.sin(a), Math.sin(a), Math.cos(a)]; };
/** A band of light on the floor from s0 to s1 metres along the way */
function lightWay(ctx, V, s0, s1, w, col, a, gone = 0) {
  if (s1 - s0 < 0.02 || a <= 0) return; const [cx, cz, R] = RING06, end = Math.min(s1, cz + TAU * R + 0.02), step = 0.12, L = [], Q = []; for (let s = s0; ; s = Math.min(end, s + step)) { const [X, Z, dx, dz] = track05(s), A = V.p(X - dz * w / 2, 0.004, Z + dx * w / 2), B = V.p(X + dz * w / 2, 0.004, Z - dx * w / 2); if (A[3] > 0.45) { L.push(A); Q.push(B); } if (s >= end) break; } if (L.length > 1) fill(ctx, poly([...L, ...Q.reverse()]), rgba(col, a * (1 - gone)));
}
const LEGS05 = { ...K.WEAR.coat.leg, fill: '#4a5db4', lit: '#9ab8ff', shade: '#28357e' };
export function nightShift(ctx, t, { cam, s, you, calls, warm = 0, low = 0.3, relit = [] }) {
  S4.corridor(ctx, t, { ...S4.CORRIDOR_END, cam, ring: { ...S4.CORRIDOR_END.ring, a: 0 }, boat: { ...S4.CORRIDOR_END.boat, a: 0 }, calls: Array.from({ length: 18 }, (_, i) => calls(i)), low, end: (c, V) => {
    const [X, Z] = track05(s), F = V.p(X, 0, Z), k = F[2], r = 0.17 * k, up = V.p(X, 0.2, Z), sy = Math.max(0.16, Math.sin(Math.atan2(V.y, Math.max(0.6, Z - V.z)))), lit = (x) => { const q = V.p(x, 0.75, Z + 0.25); return q; };
    for (const x of [-1.79, 1.79]) { const q = lit(x), n = 1.25 - Math.abs(X - x) * 0.34; if (q[3] > 0.7) wash(c, q[0], q[1], 1.5 * q[2], '#2f9fe0', 0.4 * n, { op: 'screen', core: 0.2 }); }
    wash(c, F[0], F[1], 2.5 * k, '#2f8fe0', 0.62, { op: 'screen', sy: sy * 1.05, core: 0.2 }); wash(c, F[0], F[1], 0.95 * k, '#8fe6ff', 0.6, { op: 'screen', sy });
    c.save(); c.globalCompositeOperation = 'screen'; const s0 = Math.max(0.3, V.z + 0.5); for (const [w, a] of [[0.86, 0.05], [0.66, 0.06], [0.5, 0.08], [0.36, 0.1], [0.25, 0.13], [0.17, 0.2]]) lightWay(c, V, s0, s, w, mixc('#2f9ff0', '#ffb860', warm), a); lightWay(c, V, s0, s, 0.1, mixc('#7fdcff', '#ffd890', warm), 0.8); for (const [z, side, n] of relit) { const w = V.p(side * 1.78, 1.55, z), f = V.p(side * 1.25, 0, z), g = V.p(side * 1.78, 2.4, z); if (w[3] > 0.8) { wash(c, w[0], w[1], 1.05 * w[2], '#ff9a4a', 0.5 * n, { op: 'screen', sy: 1.25 }); wash(c, f[0], f[1], 0.95 * f[2], '#ff9a4a', 0.42 * n, { op: 'screen', sy: 0.42 }); wash(c, g[0], g[1], 0.5 * g[2], '#ffd08a', 0.6 * n, { op: 'screen' }); } } c.restore(); lightWay(c, V, s0, s, 0.045, mixc('#e9fcff', '#fff6da', warm), 1);
    const disc = () => { if (NODISC05.on) return; c.save(); c.globalAlpha *= 0.3; c.translate(0, 2 * F[1]); c.scale(1, -1); K.machine(c, up[0], up[1], r, t, { think: 0, on: 1, glowA: 0.3 }); c.restore(); K.machine(c, up[0], up[1], r, t, { think: 0.6, on: 1 }); }, person = () => { if (!you) return; const f = V.p(you.x, 0, you.z), g = V.p(you.x, 1.72, you.z); if (f[3] < 0.95) return; nightWalker(c, f, g, you.p, clamp(1.25 - Math.hypot(X - you.x, Z - you.z) / 3.2), t, you); };
    if (you && you.z > Z) { person(); disc(); } else { disc(); person(); }
  } });
}
/** You from behind, walking down the corridor. f, g = feet and crown on the screen, near = how much of the disc's light reaches you, side = where it stands */
export function nightWalker(ctx, f, g, p, near, t, { dark = 0, m = 1, head = 0, a = 1 } = {}) {
  if (a <= 0.01) return; const h = (f[1] - g[1]) / 0.985, walk = { p, m }; if (a < 1) { ctx.save(); ctx.globalAlpha *= a; nightWalker(ctx, f, g, p, near, t, { dark, m, head }); ctx.restore(); return; }
  ctx.save(); ctx.globalAlpha *= 0.13; ctx.translate(0, 2 * f[1]); ctx.scale(1, -1); youBack(ctx, f[0], f[1], h, t, { light: 0, walk }); ctx.restore(); fill(ctx, ell(f[0], f[1] + 2, 0.15 * h, 0.024 * h), 'rgba(4,6,30,.7)');
  { const own = K.WEAR.coat.leg; K.WEAR.coat.leg = LEGS05; youBack(ctx, f[0], f[1], h, t, { light: 1, walk, head, wind: 0.3, rim: near > 0.05 ? mixc('#8a6a5a', '#c8f8ff', near) : '#ffd9a0', rimW: Math.max(1.2, 0.0075 * h), shadeC: '#141c62', shadeA: 0.6, tint: ['#0a1046', Math.min(0.9, lerp(0.5, 0.2, near) + 0.4 * dark)] }); K.WEAR.coat.leg = own; } // in the dark corridor your trousers have to stand out against the floor
}

/** 6.04 to 6.05 · the straggler reaches the lens: its long arm becomes the line of light on the floor. e 0…1; quad = [near left, near right, far right, far left] of that line */
export function tickToLine(ctx, k, e, quad, a = 1) {
  const P = tickCorners(k.x, k.y, k.size, k.r, k.flap), [nl, nr, fr, fl] = quad, to = [nl, nl, fl, fr, nr, nr], Q = P.map(([x, y], i) => [lerp(x, to[i][0], e), lerp(y, to[i][1], e)]), body = poly(Q), m = [lerp(k.x, (Q[1][0] + Q[2][0]) / 2, e), lerp(k.y, (Q[1][1] + Q[2][1]) / 2, e)], edge = k.size * 0.03 * (1 - e), M = (c, d = '#e9fcff') => mixc(c, d, e); ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  wash(ctx, m[0], m[1], lerp(Math.min(1100, k.size * 0.85), 420, e), M('#ffc860', '#2f9fe0'), lerp(0.34, 0.6, e), { op: 'screen' }); const d = 0.05 * k.size * (1 - e); if (d > 1) for (const [q, col] of [[1, '#8a4418'], [0.5, '#c5761a']]) { ctx.save(); ctx.translate(0, d * q); fill(ctx, body, M(col, '#2f9fe0')); wire(ctx, body, M(col, '#2f9fe0'), edge); ctx.restore(); }
  const g = grad(ctx, Q[0][0], Q[0][1], Q[2][0], Q[2][1], M('#ffd257'), [0.38, M('#f9a825')], [0.75, M('#ffc63e')], M('#ffe58a', '#ffffff')); fill(ctx, body, g); if (edge > 0.5) wire(ctx, body, g, edge); if (e < 0.7) line(ctx, [Q[0], Q[1], Q[2]], '#fff4c4', Math.max(1, k.size * 0.02 * (1 - e)), { a: 0.9 * (1 - e) }); ctx.restore();
}

// =====================================================================================================================
// J · THE WHEEL OF LIFE (6.26 – 6.28): a drum with twelve slits, inside a paper strip with twelve drawings of you, running. D = { cx, cy, R, el }: middle of the drum's foot, radius in px, el = how far the camera looks down (rad). Heights in radii, no perspective
// =====================================================================================================================
const ZH = 1.25, ZT = 1100, SEG = TAU / 12, ZW = Math.round(SEG * ZT), ZHT = Math.round(ZH * ZT), SLIT = [0.78, 1.14, 0.106], STRIP = [0.1, 0.58];
const zy = (h) => (ZH - h) * ZT; // height on the wall → y on its plate
const slitShape = (grow = 0) => rrect(ZW / 2 - (SLIT[2] * ZT) / 2 - grow, zy(SLIT[1]) - grow, SLIT[2] * ZT + 2 * grow, (SLIT[1] - SLIT[0]) * ZT + 2 * grow, (SLIT[2] * ZT) / 2 + grow);
/** One of the twelve drawings: you, running. (0, 0) = under the middle of the body, height 374 */
const RUNH = 374;
const runner = (i, dir = 1) => plate(`6.26 runner ${i} ${dir}`, 560, 520, (x) => { const p = i / 12, hop = 26 * Math.abs(Math.sin(TAU * p + 0.5)); x.save(); x.translate(280, 486); fill(x, ell(0, 4, 74 - hop, 8), 'rgba(90,44,40,.35)'); x.translate(0, -hop); x.rotate(0.15 * dir); K.du(x, 0, 0, RUNH, 0.4, { pose: 'walk', dir, phase: p, stride: 22, wind: 2.2, light: [-0.5 * dir, -0.8], rim: null, look: 0 }); x.restore(); });
/** The outside: indigo lacquer with gold. veil = the slits, blurred by the speed */
const zoeOut = (veil = false) => plate(`6.26 outside ${veil}`, ZW, ZHT, (x) => {
  const g = (y0, y1, c) => { x.fillStyle = c; x.fillRect(0, y0, ZW, y1 - y0); }; x.fillStyle = grad(x, 0, 0, 0, ZHT, '#2f2c7e', [0.4, '#2a2670'], '#1b1650'); x.fillRect(0, 0, ZW, ZHT); speck(x, 0, ZHT, 0, ZHT * 0.55, '#120d3a', 0.55, { soft: 0.7 }); speck(x, 0, 0, 0, 260, '#5a55b8', 0.4, { soft: 0.6 });
  g(0, 30, '#e2a94c'); g(30, 38, '#8a4f28'); g(0, 8, '#ffe2a0'); const y = zy(0.735); g(y, y + 16, '#d99a40'); g(y, y + 5, '#ffe2a0'); g(y + 16, y + 21, '#120d3a'); g(ZHT - 40, ZHT, '#c98a38'); g(ZHT - 40, ZHT - 33, '#ffe2a0'); g(ZHT - 47, ZHT - 40, '#120d3a');
  for (let i = 0; i < 6; i++) { const X = (i + 0.5) * ZW / 6; fill(x, circ(X, y + 52, 7), '#d99a40'); } for (let i = 0; i < 3; i++) { const X = (i + 0.5) * ZW / 3; wire(x, circ(X, ZHT - 88, 17), '#8a6a3c', 4); fill(x, circ(X, ZHT - 88, 6), '#d99a40'); }
  if (!veil) { x.save(); wire(x, slitShape(3), '#e2a94c', 12); wire(x, slitShape(9), '#120d3a', 3, 0.8); x.globalCompositeOperation = 'destination-out'; fill(x, slitShape(), '#000'); x.restore(); line(x, [[ZW / 2 - 56, zy(1.05)], [ZW / 2 - 56, zy(0.86)]], '#ffe9b4', 4, { a: 0.8 }); }
});
/** The band of the slits with edges that run out softly, on a plate of the wall */
const slitBand = (x, a) => { const y0 = zy(SLIT[1]), y1 = zy(SLIT[0]), g = x.createLinearGradient(0, y0, 0, y1); for (let i = 0; i <= 8; i++) { const c = `rgba(0,0,0,${a * E.sio(i / 8)})`, p = (0.055 * ZT * i) / 8 / (y1 - y0); g.addColorStop(p, c); g.addColorStop(1 - p, c); } x.fillStyle = g; x.fillRect(0, y0, ZW, y1 - y0); };
/** The outside while it turns so fast that the slits are one band of haze */
const zoeVeil = () => plate('6.26 veil', ZW, ZHT, (x) => { x.drawImage(zoeOut(true), 0, 0); x.globalCompositeOperation = 'destination-out'; slitBand(x, 0.924); }), zoeBand = () => plate('6.26 band', ZW, ZHT, (x) => slitBand(x, 1));
/** The inside: dark above with the far slits, the paper strip below. i = drawing, −1 = blurred paper */
const zoeIn = (i) => plate(`6.26 inside ${i}`, ZW, ZHT, (x) => {
  x.fillStyle = grad(x, 0, 0, 0, ZHT, '#3a2450', [0.5, '#33204c'], '#24153c'); x.fillRect(0, 0, ZW, ZHT); if (i >= 0) { fill(x, slitShape(), grad(x, 0, zy(SLIT[1]), 0, zy(SLIT[0]), '#ffd28a', '#d98a52')); wire(x, slitShape(4), '#1c1034', 8); } else { x.fillStyle = 'rgba(255,190,120,.24)'; x.fillRect(0, zy(SLIT[1]), ZW, (SLIT[1] - SLIT[0]) * ZT); }
  const y0 = zy(STRIP[1]), y1 = zy(STRIP[0]); x.fillStyle = 'rgba(12,6,30,.5)'; x.fillRect(0, y0 - 10, ZW, y1 - y0 + 24); x.fillStyle = grad(x, 0, y0, 0, y1, '#ffedc4', [0.7, '#f9dcae'], '#e6b98c'); x.fillRect(0, y0, ZW, y1 - y0); speck(x, 0, y1, 0, y0 + 160, '#d59a72', 0.4, { soft: 0.7 }); x.fillStyle = '#fff8e2'; x.fillRect(0, y0, ZW, 5);
  if (i >= 0) { for (const X of [0, ZW]) line(x, [[X, y0 + 16], [X, y1 - 14]], '#a86a58', 5, { a: 0.55 }); const gy = zy(0.155); line(x, [[26, gy], [ZW - 26, gy]], '#a86a58', 4, { a: 0.7 }); x.drawImage(runner(i, 1), ZW / 2 - 280, gy - 486); }
});
const NOTEW = 1060, NOTEH = 640, NOTEA = NOTEW / ZT / 2, NOTEY = 0.73;
const zoeNote = () => plate('6.28 note', NOTEW, NOTEH, (x) => { const s = poly([[8, 12], [NOTEW - 12, 6], [NOTEW - 6, NOTEH - 14], [NOTEW * 0.5, NOTEH - 8], [10, NOTEH - 12]]); solid(x, s, { fill: '#fff0cf', light: [-0.8, -0.5], lit: '#fffdf2', litW: 60, shade: '#e6b48e', shadeW: 150, shadeA: 0.7 }); type(x, 'WAITLIST', NOTEW / 2, 312, { size: 224, col: '#24235f', align: 'center' }); x.fillStyle = '#d99a40'; x.fillRect(NOTEW / 2 - 190, 366, 380, 7); type(x, 'PINNED COMMENT', NOTEW / 2 - 62, 472, { size: 68, font: 'sans', weight: 700, col: '#24235f', align: 'center', track: 0.08 }); const ax = NOTEW / 2 + 400, ay = 404; line(x, [[ax, ay], [ax, ay + 82]], '#e08a2c', 17); line(x, [[ax - 34, ay + 50], [ax, ay + 86], [ax + 34, ay + 50]], '#e08a2c', 17); for (let i = 0; i < 40; i++) { const X = 40 + rn(i) * (NOTEW - 80), Y = 540 + rn(i + 50) * 70; line(x, [[X, Y], [X + 16 * rn(i + 9), Y + 4]], '#c99a7c', 2, { a: 0.5 }); } });
/** Vertical slices of a wall: image(i) = plate of segment i; slices of `step` px; [h0, h1] = only this band of its height; q = scale of the plate */
function drumWall(ctx, D, front, phi, image, a = 1, step = 5, lap = 0.8, [h0, h1] = [0, ZH], q = 1) {
  const { cx, cy, R, el } = D, c = Math.cos(el), s = Math.sin(el), h = (h1 - h0) * c * R, y0 = cy - h1 * c * R, sy = (ZH - h1) * ZT * q, sh = (h1 - h0) * ZT * q; ctx.save(); ctx.globalAlpha *= a;
  // in the middle the wall is almost flat, there wide slices will do
  const fine = step; for (let X = Math.floor(cx - R); X < cx + R; X += step) { step = front && Math.abs(X + fine - cx) < 0.8 * R ? 2 * fine : fine; if (X > 1980 || X + step < -60) continue; const xm = clamp(X + step / 2 - cx, -0.9994 * R, 0.9994 * R), t0 = Math.asin(xm / R), th = front ? t0 : Math.PI - t0, co = Math.cos(th), u = ((((front ? th - phi : phi - th) / SEG) % 12) + 12) % 12, i = Math.floor(u), w = Math.min(120, (step / (R * Math.abs(co)) / SEG) * ZW), sx = clamp((u - i) * ZW - w / 2, 0, ZW - w), g = front ? s : -s;
    // each slice leans as the edge of the drum does there: so the edge has no steps
    const xa = clamp(X - cx, -R, R), xb = clamp(X + step - cx, -R, R), ya = g * Math.sqrt(R * R - xa * xa), m = (g * Math.sqrt(R * R - xb * xb) - ya) / Math.max(1e-3, xb - xa); ctx.save(); ctx.transform(1, m, 0, 1, 0, -m * (xa + cx)); ctx.drawImage(image(i), sx * q, sy, w * q, sh, cx + xa, y0 + ya, xb - xa + (xb < R ? lap : 0), h); ctx.restore(); } ctx.restore();
}
const wallPath = (D) => { const { cx, cy, R, el } = D, s = Math.sin(el), h = ZH * Math.cos(el) * R, p = [], q = []; for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 + (Math.PI * i) / 40; p.push([cx + R * Math.sin(a), cy + Math.cos(a) * s * R]); q.push([cx + R * Math.sin(a), cy - h + Math.cos(a) * s * R]); } return poly([...q, ...p.reverse()]); };
/** Where the note sits on the screen when it has come round: middle, width, height */
export const noteAt = (D, th = 0) => ({ x: D.cx + D.R * Math.sin(th), y: D.cy + Math.cos(th) * Math.sin(D.el) * D.R - (NOTEY - NOTEH / ZT / 2) * Math.cos(D.el) * D.R, w: 2 * D.R * Math.sin(NOTEA) * Math.cos(th), h: (NOTEH / ZT) * Math.cos(D.el) * D.R });
/** A plate of the wall, averaged over the turn during one frame. Kept until the speed changes; half the size, it is blurred anyway */
const SOFT = new Map(), SW = Math.round(ZW / 2), SH = Math.round(ZHT / 2);
const halfOf = (name, im) => plate(`6.26 half ${name}`, SW, SH, (x) => { x.imageSmoothingQuality = 'high'; x.drawImage(im(), 0, 0, SW, SH); });
function softPlate(name, im, smear) { const lv = Math.max(1, Math.round(smear * 150)), had = SOFT.get(name); if (had && had.lv === lv) return had.im; const src = halfOf(name, im), [cv, k] = had ? [had.im, had.k] : canvas(SW, SH), way = Math.round((lv / 150 / SEG) * SW), out = streak(src, way, 0, { at: [-Math.round(way / 2), 0], round: true }); k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, SW, SH); k.drawImage(out, 0, 0); settle(k); SOFT.set(name, { lv, im: cv, k }); return cv; }
const bandPath = (D, h0, h1) => { const { cx, cy, R, el } = D, c = Math.cos(el), s = Math.sin(el), arc = (hh) => Array.from({ length: 41 }, (_, i) => { const a = -Math.PI / 2 + (Math.PI * i) / 40; return [cx + 1.01 * R * Math.sin(a), cy - hh * c * R + Math.cos(a) * s * R]; }); return poly([...arc(h1), ...arc(h0).reverse()]); };
/** The front with its open slits: only the two bands that carry something are blurred. On a sheet of its own, so that the slices meet exactly */
const FRONTS = [[0.05, 0.112], [0.66, 1.16]], WALLS = [];
function frontBlur(ctx, D, smear, phi) { const [cv, k] = (WALLS[0] ??= canvas(2080, 1200)), im = softPlate('front', () => zoeOut(), smear); k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, 2080, 1200); k.setTransform(1, 0, 0, 1, 80, 60); drumWall(k, D, true, phi, () => zoeOut(true), 1, 8, 0);
  k.globalCompositeOperation = 'destination-out'; for (const [a, b] of FRONTS) fill(k, bandPath(D, a + 0.004, b - 0.004), '#000'); k.globalCompositeOperation = 'destination-over'; for (const b of FRONTS) drumWall(k, D, true, phi, () => im, 1, 5, 0, b, 0.5); k.globalCompositeOperation = 'source-over'; ctx.drawImage(cv, -80, -60); }
/** phi = turn, v 0…1 = so fast that the slits are a veil and the drawings run, note = angle of the note (null = none), smear = angle per frame */
export function zoetrope(ctx, t, D, { phi = 0, v = 0, note = null, smear = 0, lit = 1 } = {}) {
  const { cx, cy, R, el } = D, c = Math.cos(el), s = Math.sin(el), h = ZH * c * R, rim = cy - h;
  // foot, floor, far wall
  if (cy + s * R < 1100) { const fy = cy + 0.3 * R * c; solid(ctx, blob([[cx - 0.1 * R, cy, 1], [cx - 0.07 * R, cy + 0.12 * R], [cx - 0.12 * R, cy + 0.2 * R], [cx - 0.44 * R, fy + 0.02 * R], [cx - 0.46 * R, fy + 0.06 * R, 1], [cx + 0.46 * R, fy + 0.06 * R, 1], [cx + 0.44 * R, fy + 0.02 * R], [cx + 0.12 * R, cy + 0.2 * R], [cx + 0.07 * R, cy + 0.12 * R], [cx + 0.1 * R, cy, 1]], 0.7), { fill: '#7a4632', light: [-0.9, -0.4], lit: '#ffbe7c', litW: 0.08 * R, shade: '#2a1230', shadeW: 0.22 * R }); }
  fill(ctx, ell(cx, cy - 0.03 * R, 0.99 * R, 0.99 * R * s), gradR(ctx, cx - 0.2 * R, cy - 0.2 * R * s, 1.2 * R, [0, '#8a5040'], [0.6, '#5a2f42'], [1, '#2a1636']));
  if (el > 0.35) for (let i = 0; i < 4; i++) wire(ctx, ell(cx, cy - 0.03 * R, (0.26 + 0.2 * i) * R, (0.26 + 0.2 * i) * R * s), '#2a1636', 3, 0.35);
  const soft = smear * R > 4; if (v < 1) drumWall(ctx, D, false, phi, soft ? (i) => softPlate(`in ${i}`, () => zoeIn(i), smear) : zoeIn, 1, soft ? 8 : R > 1000 ? 7 : 4, 0.8, [0, ZH], soft ? 0.5 : 1); if (v > 0) { const veil = (k) => { k.imageSmoothingEnabled = false; drumWall(k, D, false, 0, () => zoeIn(-1), 1, 10); }; ctx.save(); if (v < 1) { ctx.globalAlpha *= v; onSheet(ctx, veil, null, 7); } else veil(ctx); ctx.restore(); }
  // light and shade inside
  { const g = grad(ctx, cx - R, 0, cx + R, 0, 'rgba(18,8,40,.6)', [0.22, 'rgba(18,8,40,.1)'], [0.62, 'rgba(18,8,40,0)'], 'rgba(18,8,40,.35)'); ctx.save(); ctx.fillStyle = g; const p = []; for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 + (Math.PI * i) / 40; p.push([cx + R * Math.sin(a), rim - Math.cos(a) * s * R]); } for (let i = 40; i >= 0; i--) { const a = -Math.PI / 2 + (Math.PI * i) / 40; p.push([cx + R * Math.sin(a), cy - Math.cos(a) * s * R]); } fill(ctx, poly(p), g); ctx.restore(); }
  // the drawings run on the spot, step by step
  if (v > 0) { const k = (0.34 * c * R) / RUNH, y = cy - s * R - 0.155 * c * R; ctx.save(); ctx.globalAlpha *= v; for (const j of [-2, 2, -1, 1, 0]) { const X = cx + j * 0.33 * R, f = ((Math.floor(t * 12) + j * 3) % 12 + 12) % 12; if (X < -260 || X > 2180) continue; ctx.save(); ctx.globalAlpha *= j ? 0.92 : 1; ctx.drawImage(runner(f, 1), X - 280 * k, y - 486 * k, 560 * k, 520 * k); ctx.restore(); } ctx.restore(); }
  // spindle
  if (el > 0.35) { const w = 0.035 * R, top = cy - 0.2 * c * R; solid(ctx, rrect(cx - w, top, 2 * w, 0.2 * c * R, w * 0.6), { fill: '#d9973f', light: [-1, 0], lit: '#fff0b8', litW: w * 0.8, shade: '#6a3428', shadeW: w }); fill(ctx, ell(cx, top + 2, 1.5 * w, 1.5 * w * s), '#ffd98a'); }
  // front wall
  // (cut along its outline: the last slices stand almost on edge and would reach past it)
  clipTo(ctx, wallPath(D), () => { if (v < 1) { ctx.save(); ctx.globalAlpha *= 1 - v; if (soft) frontBlur(ctx, D, smear, phi); else drumWall(ctx, D, true, phi, () => zoeOut(), 1, R > 1000 ? 6 : 4); ctx.restore(); } if (v > 0) { ctx.save(); ctx.globalAlpha *= v; onSheet(ctx, (k) => drumWall(k, D, true, 0, zoeVeil, 1, 8, 0), null, 5); ctx.restore(); } });
  if (v > 0) clipTo(ctx, wallPath(D), () => { const y = cy - 0.96 * c * R + s * R, band = (k, col) => { drumWall(k, D, true, 0, zoeBand, 1, 8, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = col; k.fillRect(cx - R, y - R, 2 * R, 2 * R); k.globalCompositeOperation = 'source-atop'; }; // the lamp stands in the drum: its light fills the band of haze, and runs out with it
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= 0.55 * v; onSheet(ctx, (k) => band(k, grad(k, cx - R, 0, cx + R, 0, '#d98a6a', [0.34, '#ffe6b0'], [0.56, '#fff0c8'], '#c27a72')), null, 8); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= v; onSheet(ctx, (k) => { band(k, '#000'); wash(k, cx - 0.12 * R, y, 0.95 * R, '#ff9d4a', 0.42, { op: 'source-atop', core: 0.35 }); wash(k, cx, y - 0.02 * R, 0.4 * R, '#ffe0a8', 0.4, { op: 'source-atop', core: 0.3 }); }, null, 9); ctx.restore(); });
  if (note !== null) { const a = ((note + Math.PI) % TAU + TAU) % TAU - Math.PI, im = zoeNote(), nh = (NOTEH / ZT) * c * R, y0 = NOTEY * c * R; if (Math.abs(a) < Math.PI / 2 + NOTEA) { const shade = (dx, dy) => { const p = [], q = []; for (let i = 0; i <= 60; i++) { const b = clamp(a - NOTEA + (2 * NOTEA * i) / 60, -Math.PI / 2, Math.PI / 2), X = cx + R * Math.sin(b) + dx, Y = cy + R * Math.cos(b) * s - y0 + dy; p.push([X, Y]); q.unshift([X, Y + nh]); } fill(ctx, poly([...p, ...q]), 'rgba(10,5,34,.4)'); }, strip = () => { for (let i = 0; i < 90; i++) { const a0 = a - NOTEA + (2 * NOTEA * i) / 90, a1 = a0 + (2 * NOTEA) / 90; if (a1 < -Math.PI / 2 || a0 > Math.PI / 2) continue; const x0 = R * Math.sin(Math.max(-Math.PI / 2, a0)), x1 = R * Math.sin(Math.min(Math.PI / 2, a1)), ya = Math.sqrt(R * R - x0 * x0) * s, y = cy + ya - y0, m = (Math.sqrt(R * R - x1 * x1) * s - ya) / Math.max(1e-3, x1 - x0); ctx.save(); ctx.transform(1, m, 0, 1, 0, -m * (cx + x0)); ctx.drawImage(im, (i / 90) * NOTEW, 0, NOTEW / 90, NOTEH, cx + x0, y, x1 - x0 + 0.7, nh); ctx.restore(); } }; clipTo(ctx, wallPath(D), () => { shade(0.02 * R, 0.03 * R); strip(); }); if (Math.abs(a) < 1.3) { const px = cx + 1.01 * R * Math.sin(a), py = cy + Math.cos(a) * s * R - y0 + 0.052 * R, q = 0.036 * R; fill(ctx, ell(px + q * 0.5, py + q * 0.7, q, q * 0.8), 'rgba(60,24,40,.5)'); solid(ctx, circ(px, py, q), { fill: '#f0b030', light: [-0.6, -0.8], lit: '#fff6c8', litW: q * 0.8, shade: '#a05c1c', shadeW: q * 0.8 }); } } }
  // the lamp stands on the left
  { ctx.save(); const W = wallPath(D); clipTo(ctx, W, () => { ctx.fillStyle = grad(ctx, cx - R, 0, cx + R, 0, 'rgba(12,6,40,.5)', [0.16, 'rgba(12,6,40,.06)'], [0.42, 'rgba(12,6,40,0)'], [0.72, 'rgba(12,6,40,.34)'], 'rgba(12,6,40,.86)'); ctx.fillRect(cx - R, rim - R, 2 * R, h + 2 * R); if (v < 1) { ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.34 * lit * (1 - v); ctx.fillStyle = grad(ctx, cx - R, 0, cx + R, 0, 'rgba(255,170,90,0)', [0.24, 'rgba(255,190,110,1)'], [0.5, 'rgba(255,170,90,0)'], 'rgba(255,170,90,0)'); ctx.fillRect(cx - R, rim - R, 2 * R, h + 2 * R); } }); ctx.restore(); }
  // upper rim, brass
  { const g = grad(ctx, cx - R, 0, cx + R, 0, '#8a4f2c', [0.2, '#ffe6a4'], [0.42, '#e2a94c'], [0.75, '#8a5030'], '#4a2434'), q = 0.965; ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, rim, R, R * s, 0, 0, TAU); ctx.ellipse(cx, rim, R * q, R * q * s, 0, 0, TAU, true); ctx.fill('evenodd'); ctx.lineWidth = Math.max(3, 0.012 * R); ctx.strokeStyle = g; ctx.beginPath(); ctx.ellipse(cx, rim, R, R * s, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
}
/** The room and the table: under a low camera a warm wall, from above only wood, paper and pencils */
const zoeWall = () => plate('6.28 wall', 2160, 1000, (x) => { x.fillStyle = grad(x, 0, 300, 2160, 700, '#a8583e', [0.3, '#7a3f4a'], [0.62, '#3d2352'], '#1a1138'); x.fillRect(0, 0, 2160, 1000); speck(x, 420, 760, 1500, 700, '#ffa763', 0.4, { soft: 0.7, grain: 0.6 }); const r = K.prng(626); // frames of a film on the wall
  for (let i = 0; i < 4; i++) { const X = 1892 + (i % 2) * 214, Y = 520 + Math.floor(i / 2) * 200 + 26 * r(), q = 0.05 * (r() - 0.5), s = poly(xf([[-92, -62], [92, -62], [92, 62], [-92, 62]], { x: X, y: Y, r: q })); fill(x, poly(xf([[-92, -62], [92, -62], [92, 62], [-92, 62]], { x: X + 10, y: Y + 14, r: q })), 'rgba(8,4,28,.5)'); solid(x, s, { fill: '#6a4a78', light: [-1, -0.2], lit: '#d99a90', litW: 40, shade: '#33225a', shadeW: 90 }); x.save(); x.translate(X, Y); x.rotate(q); fill(x, circ(-20 + 20 * i % 50, -8, 18), ['#7fdcff', '#ffd27a', '#7fdcff', '#ffd27a', '#e58ab0'][i]); x.fillStyle = 'rgba(24,16,60,.75)'; x.fillRect(-92, 22, 184, 40); x.restore(); fill(x, circ(X, Y - 54, 5), '#ffcf6a'); } });
const zoeTable = () => plate('6.27 table', 2200, 2300, (x) => { // from straight above, 1 radius = 300 px, the drum stands in the middle
  x.fillStyle = gradR(x, 760, 1400, 1500, [0, '#c07a4a'], [0.35, '#8a4c3e'], [0.75, '#4a2540'], [1, '#24143a']); x.fillRect(0, 0, 2200, 2300); x.translate(0, 700); const r = K.prng(627); for (let i = -5; i < 12; i++) { line(x, [[0, i * 140 + 20], [2200, i * 140 + 20]], '#2c1636', 5, { a: 0.5 }); for (let j = 0; j < 9; j++) { const y = i * 140 + 30 + 120 * r(); line(x, curveOpen([[0, y], [700, y + 14 * (r() - 0.5)], [1500, y + 14 * (r() - 0.5)], [2200, y]], 6), r() < 0.6 ? '#4a2436' : '#d08a58', 1 + 2 * r(), { a: 0.22 }); } }
  const paper = (X, Y, W, H, q, paint) => { x.save(); x.translate(X, Y); x.rotate(q); fill(x, rrect(-W / 2 + 12, -H / 2 + 14, W, H, 4), 'rgba(20,8,34,.45)'); solid(x, rrect(-W / 2, -H / 2, W, H, 4), { fill: '#f7dcae', light: [-0.8, -0.5], lit: '#fff4d6', litW: 26, shade: '#c98f74', shadeW: 60, shadeA: 0.6 }); paint(W, H); x.restore(); };
  paper(420, 1130, 620, 190, -0.2, (W, H) => { for (let i = 0; i < 4; i++) { const X = -W / 2 + (i + 0.5) * W / 4; if (i) line(x, [[X - W / 8, -H / 2 + 10], [X - W / 8, H / 2 - 10]], '#a86a58', 3, { a: 0.6 }); x.drawImage(runner((i * 3) % 12, 1), X - 95, -88, 190, 176); } }); paper(1840, 560, 430, 560, 0.16, () => { for (let i = 0; i < 6; i++) line(x, [[-160, -200 + i * 62], [150 - 50 * (i % 3), -200 + i * 62]], '#3a3570', 8, { a: 0.6 }); }); paper(1700, 1240, 520, 170, 0.12, (W) => { for (let i = 0; i < 3; i++) x.drawImage(runner((i * 4 + 2) % 12, 1), -W / 2 + i * 170, -84, 180, 167); });
  for (const [X, Y, q, L, c] of [[300, 700, 0.5, 380, '#e2a030'], [1960, 980, -0.7, 330, '#4aa8d8']]) { x.save(); x.translate(X, Y); x.rotate(q); fill(x, rrect(-L / 2 + 10, 0, L, 22, 6), 'rgba(20,8,34,.45)'); solid(x, rrect(-L / 2, -11, L, 22, 4), { fill: c, light: [0, -1], lit: '#fff0c0', litW: 6, shade: '#7a3a2c', shadeW: 9 }); fill(x, poly([[L / 2, -11], [L / 2 + 44, 0], [L / 2, 11]]), '#f0c898'); fill(x, poly([[L / 2 + 30, -4], [L / 2 + 44, 0], [L / 2 + 30, 4]]), '#24235f'); x.restore(); }
  { const g = x.createRadialGradient(1180, 880, 240, 1180, 880, 520); g.addColorStop(0, 'rgba(16,6,34,.8)'); g.addColorStop(1, 'rgba(16,6,34,0)'); x.fillStyle = g; x.fillRect(600, 300, 1300, 1200); } });
export function drawingRoom(ctx, t, D) {
  const { cx, cy, R, el } = D, s = Math.sin(el), ty = cy + 0.34 * R * Math.cos(el), edge = ty - 4.4 * R * s, k = R / 300; if (edge > -80) { ctx.fillStyle = '#5a3046'; ctx.fillRect(-100, -100, 2120, Math.max(0, edge - 900)); ctx.drawImage(zoeWall(), -120, edge - 996); }
  ctx.save(); ctx.translate(cx, ty); ctx.scale(k, k * s); ctx.fillStyle = '#4a2540'; ctx.drawImage(zoeTable(), -1100, -1500); ctx.restore(); if (edge > -80) { ctx.save(); ctx.fillStyle = grad(ctx, 0, edge - 4, 0, edge + 26, '#ffbe84', [0.2, '#a85c44'], 'rgba(74,37,64,0)'); ctx.fillRect(-80, edge - 4, 2080, 30); ctx.restore(); }
}
/** A little oil lamp, (x, y) = its foot, h = height */
export function oilLamp(ctx, x, y, h, t, light = 1) { const k = h / 100, fl = 0.9 + 0.1 * K.flick(t, 4), P = (p) => p.map(([a, b, c]) => (c ? [x + a * k, y + b * k, 1] : [x + a * k, y + b * k])); wash(ctx, x, y - 66 * k, 150 * k, '#ff9a48', 0.55 * fl * light, { op: 'screen' }); fill(ctx, ell(x + 6 * k, y + 1 * k, 26 * k, 4 * k), 'rgba(20,8,34,.5)');
  solid(ctx, blob(P([[-20, 0, 1], [-19, -5], [-7, -9], [-5, -16], [-17, -23], [-18, -33], [-9, -39], [9, -39], [18, -33], [17, -23], [5, -16], [7, -9], [19, -5], [20, 0, 1]]), 0.7), { fill: '#b8733a', light: [0.2, -1], lit: '#ffe0a0', litW: 5 * k, shade: '#4a2230', shadeW: 12 * k }); const glass = blob(P([[-7, -39, 1], [-13, -52], [-12, -62], [-6, -76], [-5.6, -98, 1], [5.6, -98, 1], [6, -76], [12, -62], [13, -52], [7, -39, 1]]), 0.8); ctx.save(); ctx.globalAlpha *= 0.4; fill(ctx, glass, '#ffcf8a'); ctx.restore(); const fy = -47; fill(ctx, blob(P([[0, fy + 3], [-5.4, fy - 3], [-3.6, fy - 11 * fl], [0.4, fy - 21 * fl], [3.8, fy - 10 * fl], [5.2, fy - 3]]), 0.9), '#ffb03c'); fill(ctx, blob(P([[0, fy + 1.4], [-3, fy - 3], [-1.6, fy - 9 * fl], [0.3, fy - 14 * fl], [2, fy - 8 * fl], [3, fy - 3]]), 0.9), '#fffbe0'); wire(ctx, glass, '#ffe9c0', 0.7 * k, 0.7); line(ctx, P([[-9, -62], [-9.6, -52]]), '#ffffff', 1.4 * k, { a: 0.7 }); }
/** A jar with pencils close to the lens, dark */
const jar26 = () => plate('6.28 jar', 520, 760, (x) => { x.filter = 'blur(5px)'; for (const [a, l, q, c] of [[190, 330, -0.12, '#3a1c40'], [250, 400, 0.04, '#2c1540'], [310, 350, 0.17, '#3a1c40']]) { x.save(); x.translate(a, 420); x.rotate(q); fill(x, rrect(-13, -l, 26, l, 4), c); fill(x, poly([[-13, -l], [0, -l - 46], [13, -l]]), '#7a4a50'); x.restore(); } fill(x, rrect(120, 330, 270, 460, 26), '#190d30'); x.fillStyle = 'rgba(214,120,84,.5)'; x.fillRect(128, 350, 14, 420); x.filter = 'none'; });
export function jarNear(ctx, x, y, s = 1) { ctx.drawImage(jar26(), x, y, 520 * s, 760 * s); }

// =====================================================================================================================
// N, O · THE WALL OF MORNINGS (6.42 – 6.44): one corridor for three pictures. The wall is z = 0, the floor y = 0, it runs along +x. First from above with your key in the hand, then the wall, then down on the boards
// =====================================================================================================================
const PIT = 2.86, LOWM = 1.1, GRADEY = 0.8, MQUAD = [[-0.79, 1.6], [0.49, 1.72], [0.79, 0.1], [-0.49, 0]], MCOL = ['#ffc191', '#ffe2a0', '#ffd08c', '#ffe9b8', '#ffd9a0', '#f9b98c', '#ffcf9c'], MPAIR = [1, 2, 3, 6, 4, 0, 1, 3, 2, 6, 4, 0, 5, 3, 1, 2, 4, 6, 0, 3, 1, 2], LASTM = 19, ENDM = (LASTM + 0.6) * PIT;
/** What the two do, morning after morning. (0, 0) = middle of the patch on the floor line, k = one metre */
const PAIRS43 = [
  (c, k) => { K.du(c, -0.36 * k, 0, 1.72 * k, 0.4, { pose: 'stand', dir: 1, look: -0.35 }); S3.kid3(c, 0.36 * k, 0, 1.2 * k, 0.4, { dir: -1, look: 0.8, hand: [20, -66] }); },
  (c, k) => { K.du(c, -0.42 * k, 0, 1.72 * k, 0.4, { pose: 'crouch', dir: 1, hand: [27, -45], handF: [28, -42] }); S3.kid3(c, 0.3 * k, 0, 1.16 * k, 0.4, { dir: -1, look: 0.1 }); },
  (c, k) => { K.du(c, 0.5 * k, 0, 1.72 * k, 0.4, { pose: 'walk', dir: 1, phase: 0.18 }); S3.kid3(c, -0.4 * k, 0, 1.2 * k, 0.4, { dir: 1, hand: [22, -90], look: 0.4 }); },
  (c, k) => { K.du(c, -0.24 * k, 0, 1.72 * k, 0.4, { pose: 'stand', dir: 1, look: -0.5, hand: [19, -56], handF: [18, -50] }); S3.kid3(c, 0.06 * k, 0, 1.18 * k, 0.4, { dir: -1, look: 0.2, hand: [15, -74], handF: [16, -70], pack: false }); },
  (c, k) => { K.du(c, -0.3 * k, 0, 1.72 * k, 0.4, { pose: 'walk', dir: 1, phase: 0.1, hand: [12, -44] }); S3.kid3(c, 0.34 * k, 0, 1.2 * k, 0.4, { pose: 'walk', phase: 0.35, dir: 1, hand: [-14, -58] }); },
  (c, k) => { K.du(c, 0.42 * k, 0, 1.72 * k, 0.4, { pose: 'stand', dir: 1, look: 0.4, hand: [16, -80] }); S3.kid3(c, -0.3 * k, 0, 1.2 * k, 0.4, { dir: -1, look: -0.3 }); },
  (c, k) => { K.du(c, -0.42 * k, 0, 1.72 * k, 0.4, { pose: 'crouch', dir: 1, look: 0.3 }); S3.kid3(c, 0.34 * k, -0.04 * k, 1.2 * k, 0.4, { dir: -1, look: 0.6, hand: [24, -88], handF: [22, -84] }); },
];
const panesM = (M) => [[0, 0, 0.48, 0.4], [0.52, 0, 1, 0.4], [0, 0.44, 0.48, 1], [0.52, 0.44, 1, 1]].map(([u0, v0, u1, v1]) => [M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)]);
const inQuad = (Q) => (u, v) => [lerp(lerp(Q[0][0], Q[1][0], u), lerp(Q[3][0], Q[2][0], u), v), lerp(lerp(Q[0][1], Q[1][1], u), lerp(Q[3][1], Q[2][1], u), v)];
/** The two of you as a shadow, to be hung into the light of a window. ppm = px per metre */
const pairPlate43 = (pair, ppm) => plate(`6.43 pair ${pair} ${ppm}`, 1.58 * ppm, 1.72 * ppm, (x) => { const Q = MQUAD.map(([a, b]) => [(a + 0.79) * ppm, (1.72 - b) * ppm]); S3.silhouette(x, '#4b397c', (c) => { c.save(); c.translate(0.79 * ppm, 1.69 * ppm); PAIRS43[pair](c, 0.86 * ppm); c.restore(); }); });
/** S3.hang in strips so narrow that no edge gets steps, however steeply we look along the wall */
const hangFine = (ctx, V, im, at) => { const a = V.p(...at(0, 0.5)), b = V.p(...at(1, 0.5)), seen = Math.min(a[3], b[3]) > V.near * 2; S3.hang(ctx, V, im, at, seen ? Math.round(clamp(Math.abs(b[0] - a[0]) / 2, 4, 240)) : 240); };
/** One morning on the wall: the light of a window with the two of you in it */
function morningAt(ctx, V, i, on, near) { const x = i * PIT, W = (u, v) => { const [a, b] = inQuad(MQUAD)(u, v); return [x + a, LOWM + b, 0]; }, k = V.p(x, LOWM + 0.85, 0)[2], col = MCOL[((i % 7) + 7) % 7]; ctx.save(); ctx.globalAlpha *= on;
  for (const [u0, v0, u1, v1] of [[0, 0, 0.48, 0.4], [0.52, 0, 1, 0.4], [0, 0.44, 0.48, 1], [0.52, 0.44, 1, 1]]) face(ctx, V, [W(u0, v0), W(u1, v0), W(u1, v1), W(u0, v1)], k > 60 ? [W(0.1, 0), W(0.6, 1), mixc(col, '#fff6dc', 0.4), col, mixc(col, '#ee9a78', 0.5)] : col, k > 150 ? [[W(1, 1.05), W(0.35, 0.35), '#e8946f', 0.42 * seg(k, 150, 260)]] : []);
  const q4 = V.cut([W(0, 0), W(1, 0), W(1, 1), W(0, 1)]), pa = seg(on, 0.06, 0.22); ctx.globalAlpha *= pa; if (q4.length > 2 && pa > 0) {
    const two = (c) => clipTo(c, poly(q4), () => hangFine(c, V, pairPlate43(MPAIR[((i % 22) + 22) % 22], near ? 520 : 170), (u, v) => [x - 0.79 + 1.58 * u, LOWM + 1.72 * (1 - v), 0])), xs = q4.map((p) => p[0]), ys = q4.map((p) => p[1]);
    if (on * pa < 0.999 && k > 40) onSheet(ctx, two, null, 0, [Math.max(-40, Math.min(...xs)), Math.max(-40, Math.min(...ys)), Math.min(1960, Math.max(...xs)), Math.min(1120, Math.max(...ys))]); else two(ctx); // half through, the strips would show where they overlap
  } ctx.restore(); }
/** The whole corridor. b 0…1 = how much morning is in it, lit(i) 0…1 = patch i, ring(i) = { pop, go } of the empty grade under it */
export function morningWall(ctx, V, { b = 1, lit = () => 1, ring = () => ({ pop: 1, go: 0 }), sun = 1, skip = -1 } = {}) {
  const eye = V.x, a = eye - 1.2, B = ENDM, Z4 = -4.2, M = (d, l) => mixc(d, l, b), P = (x, y, z) => V.p(x, y, z); ctx.fillStyle = M('#0c0a28', '#171242'); ctx.fillRect(-120, -120, 2160, 1320);
  face(ctx, V, [[a, 3.1, 0], [B, 3.1, 0], [B, 0, 0], [a, 0, 0]], [[eye + 1.5, 1.6, 0], [eye + 40, 1.6, 0], M('#141239', '#4a4e96'), M('#1a1748', '#6a64ae'), M('#262155', '#a98cba')], b > 0.3 ? [[[eye + 3, 3.1, 0], [eye + 3, 1.7, 0], '#241f5c', 0.7 * b]] : []);
  for (let x = Math.ceil(a / 0.43) * 0.43; x < eye + 26; x += 0.43) { const p0 = P(x, 2.95, 0), p1 = P(x, 0.14, 0); if (p0[3] < 0.35 || p0[2] < 60 || Math.max(p0[0], p1[0]) < -20 || Math.min(p0[0], p1[0]) > 1940) continue; line(ctx, [p0, p1], M('#0b0926', '#2f3078'), Math.max(1, p0[2] * 0.012), { a: 0.32 }); }
  // the boards
  face(ctx, V, [[a, 0, 0], [B, 0, 0], [B, 0, Z4], [a, 0, Z4]], [[eye + 1, 0, 0], [eye + 26, 0, -1], M('#15113c', '#3d2c5e'), M('#171240', '#54406e'), M('#1c1748', '#8a6a92')]); boards43(ctx, V, a, Math.min(B, eye + 22), Z4, b);
  if (sun > 0) for (let i = 0; i <= LASTM; i++) { const on = sun * lit(i), x = i * PIT; if (on > 0 && x > eye - 1.5) face(ctx, V, [[x - 0.7, 0, -0.1], [x + 0.7, 0, -0.1], [x + 1.3, 0, -1.7], [x + 0.1, 0, -1.7]], [[x, 0, 0], [x + 0.6, 0, -1.7], rgba('#ffc98e', 0.6 * on), rgba('#ffb27c', 0)]); }
  if (V.p(eye + 30, 3.1, 0)[1] > -60) face(ctx, V, [[a, 3.1, 0], [B, 3.1, 0], [B, 3.1, Z4], [a, 3.1, Z4]], [[eye + 3, 3.1, 0], [B, 3.1, 0], M('#0d0b2b', '#2a2566'), M('#1a1744', '#7a68a2')]);
  face(ctx, V, [[a, 3.1, Z4], [B, 3.1, Z4], [B, 0, Z4], [a, 0, Z4]], [[eye + 3, 1.6, Z4], [B, 1.6, Z4], M('#08061c', '#130f3a'), M('#120f34', '#4c3f7e')]); face(ctx, V, [[B, 3.1, 0], [B, 3.1, Z4], [B, 0, Z4], [B, 0, 0]], M('#171440', '#7b6db0'));
  face(ctx, V, [[a, 0.14, 0], [B, 0.14, 0], [B, 0, 0], [a, 0, 0]], [[eye + 1, 0, 0], [eye + 26, 0, 0], M('#221e58', '#8d7eae'), M('#2a2560', '#a898bd')]); face(ctx, V, [[a, 0.14, 0], [B, 0.14, 0], [B, 0.125, 0], [a, 0.125, 0]], M('#34307a', '#cdbfd6'));
  for (let i = LASTM; i >= -1; i--) { // the light, from the back to the front
    const x = i * PIT, on = lit(i); if (on <= 0 || i === skip) continue; const m = P(x, LOWM + 0.85, 0), k = m[2], c0 = P(x + 0.79, LOWM + 1, 0), c1 = P(x - 0.79, LOWM + 1, 0); if (c0[3] < 0.5 || Math.min(c0[0], c1[0]) > 2050) continue;
    const g = 0.26 * on * seg(k, 40, 190) * (c1[3] > 0.4 ? 1 : 0); if (g > 0.01) wash(ctx, m[0], m[1], 1.5 * k, '#ffc98a', g); morningAt(ctx, V, i, on, k > 190);
  }
  for (let i = LASTM; i >= 0; i--) { const { pop, go, gold = 0 } = ring(i), cx = i * PIT + 0.36, k = P(cx, GRADEY, 0)[2]; if (pop <= 0 || go >= 1 || k < 22 || P(cx, GRADEY, 0)[3] < 0.5) continue;
    const R0 = 0.175 * E.back(clamp(pop)) * lerp(1, 0.3, E.io(go)), wide = Math.max(0.013, 0.7 / k) * lerp(1, 1.5, gold), round = (r) => Array.from({ length: 34 }, (_, j) => { const p = P(cx + Math.cos((j / 34) * TAU) * r, GRADEY + Math.sin((j / 34) * TAU) * r, 0); return [p[0], p[1]]; });
    ctx.save(); fill(ctx, poly(round(R0)), rgba('#1e1856', 0.6 * (1 - gold))); if (gold > 0) fill(ctx, poly(round(R0)), rgba('#ffc337', gold)); ctx.beginPath(); for (const r of [R0 + wide, Math.max(0, R0 - wide)]) { round(r).forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); } ctx.fillStyle = mixc('#fff0cf', '#ffd35a', gold); ctx.fill('evenodd');
    if (k > 80 && go < 0.6) S3.planeText(ctx, V, 'GRADE', [cx - 0.62, GRADEY - 0.055, 0], [1, 0, 0], [0, -1, 0], 0.16, { font: 'sans', weight: 700, col: '#fff0cf', track: 0.06, a: clamp(pop) * seg(k, 80, 120) * (1 - seg(go, 0, 0.5)) }); ctx.restore(); }
}
/** The boards of the floor: every board its own tone, seams, joints, long grain */
function boards43(ctx, V, a, B, Z4, b) {
  const W = 0.17, n = Math.ceil(-Z4 / W);
  for (let j = 0; j < n; j++) { const z0 = -j * W, z1 = z0 - W, q = rn(j * 3 + 1) - 0.5; if (Math.abs(q) > 0.08) face(ctx, V, [[a, 0, z0], [B, 0, z0], [B, 0, z1], [a, 0, z1]], q > 0 ? rgba(mixc('#4a4a9a', '#ffd9c0', b), 0.16 * q) : rgba('#05031a', -0.34 * q));
    for (let m = 0; m < 3; m++) { const z = z0 - W * (0.18 + 0.64 * rn(j * 7 + m * 13)), x0 = a + 9 * rn(j * 11 + m * 5), len = 1.2 + 4 * rn(j * 5 + m * 3); face(ctx, V, [[x0, 0, z], [x0 + len, 0, z - 0.004], [x0 + len, 0, z - 0.008], [x0, 0, z - 0.011]], rgba(m % 2 ? '#05031a' : mixc('#5a5ab0', '#ffe0c8', b), m % 2 ? 0.22 : 0.09)); }
    for (let m = 0; m < 9; m++) { const x = Math.floor(a / 2.3) * 2.3 + m * 2.3 + 2 * rn(j * 17 + 3); if (x > a + 0.2 && x < B) face(ctx, V, [[x, 0, z0], [x + 0.008, 0, z0], [x + 0.008, 0, z1], [x, 0, z1]], rgba('#05031a', 0.55)); }
    face(ctx, V, [[a, 0, z0 + 0.0035], [B, 0, z0 + 0.0035], [B, 0, z0 - 0.0035], [a, 0, z0 - 0.0035]], rgba('#05031a', 0.55)); }
}
/** Your open hand from above with the car key in it. (x, y) = middle of the palm */
const HANDKEY = 4.4;
const handKey = () => plate('6.42 hand', 1500, 1500, (x) => { const q = HANDKEY, X = 720, Y = 720; K.hand(x, 'open', X, Y, q, 1, { m: K.SKIN.you, sl: K.SLEEVE.coat, palmUp: 1, curl: 0.42, spread: 0.26, thumbIn: 0.45, sleeveLen: 1200, light: [-0.75, -0.6], rim: '#ffe6b0', rimA: 1, r: -0.42, flip: -1 }); const k = [X - 118, Y - 132, 3.15, -0.42]; x.save(); x.globalAlpha *= 0.5; S3.silhouette(x, '#6a2f2a', (c) => S3.keys3(c, k[0] + 14, k[1] + 22, k[2], k[3])); x.restore(); S3.keys3(x, ...k); });
export function keyInHand(ctx, t, x, y, s, r = 0) { const k = s / HANDKEY; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(k, k); ctx.drawImage(handKey(), -720, -720); ctx.restore(); }
/** Where the shine sits: on the blade of the car key */
export const shineAt = (x, y, s, r = 0) => { const k = s / HANDKEY, a = -20 * k, b = 172 * k; return [x + a * Math.cos(r) - b * Math.sin(r), y + a * Math.sin(r) + b * Math.cos(r)]; };
/** A shine with four points. e 0…1 */
export function shine(ctx, x, y, R, e, rot = 0) { if (e <= 0) return; wash(ctx, x, y, R * 2.4, '#ffd98a', 0.75 * e, { op: 'screen', core: 0.16 }); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= Math.min(1, e * 1.3); const L1 = R * (0.4 + 0.9 * e), w = R * 0.075; for (const [l, a] of [[L1, 0], [L1 * 0.62, Math.PI / 2]]) { ctx.save(); ctx.rotate(a); fill(ctx, poly([[-l, 0], [0, -w], [l, 0], [0, w]]), '#fffbe6'); ctx.restore(); } fill(ctx, circ(0, 0, R * 0.13), '#ffffff'); ctx.restore(); }
/** The shine flies to the wall and is the light of a window there. from = [x, y], e 0…1 */
export function shineToWall(ctx, V, from, i, e, a = 1) { const x = i * PIT, Q = MQUAD.map(([p, q]) => V.p(x + p, LOWM + q, 0)), m = [Q.reduce((s, p) => s + p[0], 0) / 4, Q.reduce((s, p) => s + p[1], 0) / 4], g = E.io(e), up = -90 * Math.sin(Math.PI * g), S = lerp(0.035, 1, E.sio(e)), C = [lerp(from[0], m[0], g), lerp(from[1], m[1], g) + up], q4 = Q.map(([p, q]) => [C[0] + (p - m[0]) * S, C[1] + (q - m[1]) * S]), M = inQuad(q4);
  ctx.save(); ctx.globalAlpha *= a; const beam = Math.sin(Math.PI * clamp(e * 1.05)) * 0.34; if (beam > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const n = [q4[0], q4[3]], f = [q4[1], q4[2]]; for (const [A, B] of [[q4[0], q4[2]], [q4[1], q4[3]]]) fill(ctx, poly([from, A, B]), grad(ctx, from[0], from[1], C[0], C[1], rgba('#ffe2a0', beam), rgba('#ffb870', beam * 0.35))); ctx.restore(); }
  wash(ctx, C[0], C[1], lerp(120, 1.5 * Q[0][2], g), '#ffcf8a', 0.42, { op: 'screen' }); for (const p of panesM(M)) fill(ctx, poly(p), mixc('#fffbe6', mixc(MCOL[0], '#fff6dc', 0.2), E.sio(seg(e, 0.35, 1)))); ctx.restore(); }

export const DOT43 = { y: GRADEY, x: (i) => i * PIT + 0.36 };
// ---------- O: the trail on the boards and the disc that follows it ----------
export const TRAIL = Array.from({ length: 9 }, (_, i) => [-0.95 + 0.4 * i, -0.98 + 0.07 * Math.sin(i * 1.9 + 0.6)]), WHEEL = 0.24;
/** A golden dot in the corridor: x, y, z in metres, spin while it falls. flat 1 = lies on the boards */
export function dotInHall(ctx, V, [x, y, z], r, { flat = 1, tip = 0, glow = 0.3, a = 1 } = {}) { const p = V.p(x, y, z); if (p[3] < 0.35 || a <= 0) return; const el = Math.atan2(V.y - y, Math.hypot(x - V.x, z - V.z)) + V.pitch * 0, sy = lerp(Math.cos(tip), Math.max(0.12, Math.sin(el)), flat), R = r * p[2]; if (y < 0.5 && glow > 0) { const f = V.p(x, 0, z); wash(ctx, f[0], f[1], R * 4.6, '#ff9f3e', glow * a * (1 - y * 1.6), { op: 'screen', sy: Math.max(0.16, Math.sin(el)) }); } S5.dot5(ctx, p[0], p[1], R, { sy, shadow: flat > 0.5 ? 0.6 : 0, a }); }
/** The disc on its rim. X, Z = where it touches the floor, turn = how far it has rolled (rad), face = its own heading (0 = along the corridor), beads = angles of the dots on its rim, on 0…1 = how bright */
export function wheelDisc(ctx, V, t, { X, Z, turn = 0, head = 0, beads = [], on = 1, beam = 1, a = 1 }) {
  const F = V.p(X, 0, Z), C = V.p(X, WHEEL, Z), k = C[2], dir = [Math.cos(head), Math.sin(head)], A = V.p(X + WHEEL * dir[0], WHEEL, Z + WHEEL * dir[1]), Bk = V.p(X - WHEEL * dir[0], WHEEL, Z - WHEEL * dir[1]), hx = [(A[0] - Bk[0]) / 2, (A[1] - Bk[1]) / 2], hy = -(V.p(X, 2 * WHEEL, Z)[1] - F[1]) / 2, el = Math.atan2(V.y, Math.hypot(X - V.x, Z - V.z)), r0 = 100;
  ctx.save(); ctx.globalAlpha *= a; wash(ctx, F[0], F[1], 2.6 * k, '#1f7fd6', 0.5 * on, { op: 'screen', sy: Math.max(0.2, Math.sin(el) * 1.1), core: 0.12 }); wash(ctx, F[0], F[1], 1.0 * k, '#6fdcff', 0.55 * on, { op: 'screen', sy: Math.max(0.16, Math.sin(el)) }); wash(ctx, C[0], C[1], 1.5 * k, '#2a8fe4', 0.5 * on, { op: 'screen' });
  if (beam > 0) for (const [w, l, q] of [[0.62, 2.1, 0.13], [0.42, 1.9, 0.16], [0.22, 1.7, 0.2]]) { const p = [[0, 0]]; for (let j = 0; j <= 8; j++) { const th = head + w * (j / 4 - 1); p.push([Math.cos(th) * l, Math.sin(th) * l]); } const pts = p.map(([x, z]) => [X + x, 0.002, Math.min(-0.03, Z + z)]), le = l * Math.cos(w) * 0.98, e = V.p(X + dir[0] * le, 0, Z + dir[1] * le); ctx.save(); ctx.globalCompositeOperation = 'screen'; face(ctx, V, pts, null); const o = V.cut(pts); if (o.length > 2 && e[3] > 0.3) fill(ctx, poly(o), grad(ctx, F[0], F[1], e[0], e[1], rgba('#8fe8ff', q * 2.8 * beam * on), [0.4, rgba('#3fa8ee', q * 1.5 * beam * on)], rgba('#2a7fd0', 0))); ctx.restore(); }
  const body = (m) => { ctx.save(); ctx.transform(hx[0] / r0, (hx[1] / r0) * m, 0, m, C[0], m > 0 ? C[1] : 2 * F[1] - C[1]); ctx.scale(1, hy / r0); K.machine(ctx, 0, 0, r0 * 0.985, t, { think: 0.3, on: 0.55 + 0.45 * on, glowA: 0.35 * on }); for (const b of beads) { const th = b.at + turn, x = 0.9 * r0 * Math.cos(th), y = 0.9 * r0 * Math.sin(th); S5.dot5(ctx, x, y, 14.5 * b.s, { glow: 0.35, gr: 3 }); } ctx.restore(); };
  if (Math.abs(hx[0]) > 1) { const mirror = 0.2 * (1 - seg(F[1], 880, 980)); if (mirror > 0.004) { ctx.save(); ctx.globalAlpha *= mirror; body(-1); ctx.restore(); } fill(ctx, ell(F[0], F[1] + 1, Math.max(6, Math.abs(hx[0]) * 0.55), 0.035 * k), 'rgba(4,4,28,.75)'); body(1); }
  if (Math.abs(hx[0]) < 0.22 * hy) { ctx.save(); ctx.globalAlpha *= 1 - Math.abs(hx[0]) / (0.22 * hy); fill(ctx, ell(C[0], C[1], 0.07 * hy, hy), '#c9f6ff'); ctx.restore(); } ctx.restore();
}
/** Two small rubber boots by the wall, one has fallen over: nobody hands out points for them. near 0…1 = the light of the disc on them */
export function smallBoots(ctx, V, x, z, near) {
  const boot = (g) => { const s = (c) => { c.moveTo(-6.4, 0); c.lineTo(-7.4, -24); c.quadraticCurveTo(0, -26.8, 7.2, -24.6); c.lineTo(6.2, -11.5); c.bezierCurveTo(9, -10.5, 17.5, -10, 18.4, -3.4); c.lineTo(18.4, 0); c.closePath(); }; solid(g, s, { fill: mixc('#4a2656', '#c25a62', 0.25 + 0.6 * near), light: [-0.9, -0.5], lit: mixc('#7a4c80', '#ffd0b8', near), litW: 3, shade: '#1c0f38', shadeW: 7 }); clipTo(g, s, () => { fill(g, poly([[-9, -27], [9, -27], [9, -20.6], [-9, -20.6]]), mixc('#6a4a7a', '#ffd9b0', 0.2 + 0.6 * near)); fill(g, poly([[-9, -2.4], [20, -2.4], [20, 1], [-9, 1]]), '#1c0f38'); }); };
  for (const [dx, dz, lying] of [[0, -0.02, 0], [0.31, -0.2, 1]]) { const p = V.p(x + dx, 0, z + dz), k = p[2]; if (p[3] < 0.5) continue; const u = 0.0118 * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(u, u); fill(ctx, ell(lying ? 8 : 5, 0.8, lying ? 19 : 15, 1.8), 'rgba(3,3,24,.6)'); if (lying) { ctx.translate(-4, -7.2); ctx.rotate(Math.PI / 2 + 0.06); } boot(ctx); ctx.restore(); }
}
/** You at the left edge of the picture, seen from the boards: trouser legs, shoes, the hem of the coat, out of focus and in the dark */
const legsPlate = () => plate('6.44 legs', 900, 2400, (x) => { x.translate(0, 1200); x.filter = 'blur(5px)'; const leg = (dx, c) => { fill(x, poly([[dx, 380], [dx + 170, 380], [dx + 150, 905], [dx + 26, 905]]), c); fill(x, blob([[dx + 10, 960, 1], [dx + 14, 892], [dx + 150, 880], [dx + 236, 918], [dx + 318, 936], [dx + 330, 962, 1]], 0.7), c); }; leg(330, '#0c0a30'); leg(120, '#100d3a'); const hem = [[640, 446, 1], [566, 492], [474, 462], [372, 514], [262, 476], [150, 516], [44, 482]], coat = [[-40, -1220, 1], [500, -1220, 1], [520, -700], [556, -160], [606, 240], ...hem, [-40, 500, 1]], fold = (a, b, w, c) => fill(x, poly([[a - w, b], [a + w, b], [a - 46 + w * 0.16, -760], [a - 46 - w * 0.16, -760]]), c);
  fill(x, blob(coat, 0.8), grad(x, 60, 0, 640, 0, '#573520', [0.55, '#8c5a26'], '#c98c38')); clipTo(x, blob(coat, 0.8), () => { fold(474, 520, 46, 'rgba(70,36,34,.62)'); fold(262, 520, 50, 'rgba(58,28,36,.6)'); fold(44, 520, 44, 'rgba(48,24,36,.55)'); fold(566, 520, 30, 'rgba(240,178,84,.42)'); fold(372, 540, 34, 'rgba(214,146,62,.3)'); line(x, curveOpen([[660, 392], [566, 440], [474, 410], [372, 462], [262, 424], [150, 464], [44, 430], [-60, 448]], 8), '#3e2320', 7, { a: 0.6 }); });
  x.filter = 'none'; clipTo(x, blob(coat, 0.8), () => speck(x, 40, 520, 240, 60, '#2a1438', 0.6, { soft: 0.7 })); });
export function legsNear(ctx, x, y, s = 1, light = 0) { if (x < -760 * s) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.drawImage(legsPlate(), -300, -2160); if (light > 0) wash(ctx, 120, -60, 260, '#2f8fe0', 0.35 * light, { op: 'screen' }); ctx.restore(); }

// =====================================================================================================================
// P · MONDAY, AND THIS MORNING (6.45 and 6.46). The office has the measures of the hallway: one pane of its glass front is exactly the window, the paper lamp hangs where the clock hangs,
// somebody who sits is as tall as she is standing. So the light can go through the picture once, and it is the other place
// =====================================================================================================================
Object.assign(K.WEAR, { e6wait: { m: { fill: '#7f4a92', lit: '#e8aecb', shade: '#452a66', dark: '#352056', seam: '#4b2c69' }, hem: 41, leg: { fill: '#2b2f70', lit: '#7079c4', shade: '#171a48', dark: '#101238' } } });
const OV = S4.view({ x: 0, y: 1.376, z: 0, F: 1200, cx: 1259, cy: 383 }), OX = -2.185, OZ = 4.68;
/** A point of the glass front: xw = where it stands in the picture of the hallway, yw = its height on the back wall (as S3.onLeftWall), camera HALLCAM */
const onGlass = (xw, yw) => { const [a, b] = S3.onLeftWall(xw, yw); return [960 + (a - HALLCAM[0]) * HALLCAM[2], 540 + (b - HALLCAM[1]) * HALLCAM[2]]; };
const CITY = [120, -70, 640, 1220], RIVER = (y) => { const v = clamp((y - 388) / 700); return [lerp(396, 300, v ** 0.8) - 26 - 190 * v, lerp(396, 420, v ** 0.8) + 26 + 210 * v]; };
/** The town below you, with haze in it. back: sky, far roofs and the river; front: what stands before the sun */
const cityPlate = (front) => plate(`6.45 town ${front}`, CITY[2], CITY[3], (x) => {
  x.translate(-CITY[0], -CITY[1]); const x0 = CITY[0], w = CITY[2], HZ = 388;
  const tower = (X, W, top, base, a, b, { win = 0, rim = 1, seed = 0, cap = 0 } = {}) => {
    const toSun = X + W / 2 < 410 ? 1 : -1, sh = rrect(X, top, W, base - top, 1); fill(x, sh, grad(x, 0, top, 0, base, a, b)); if (cap) { fill(x, rrect(X + W * 0.2, top - cap, W * 0.6, cap + 1, 1), a); line(x, [[X + W / 2, top - cap], [X + W / 2, top - cap - 26]], a, 2.4); }
    if (win) for (let j = 0; j < (base - top - 18) / 15; j++) for (let i = 0; i < Math.floor((W - 10) / 10); i++) { const r = rn(seed + i * 17 + j * 31); if (r > 0.62) { x.save(); x.globalAlpha *= win * (r > 0.9 ? 0.95 : 0.34) * (1 - 0.7 * seg(j * 15, 120, 330)); fill(x, rrect(X + 6 + i * 10, top + 10 + j * 15, 5.6, 8, 0.6), r > 0.9 ? '#ffe9b4' : '#c9b4e6'); x.restore(); } }
    if (rim) { const e = toSun > 0 ? X + W - 1.4 : X + 1.4; line(x, [[e, top + 1], [e, base - 20]], '#ffe6b4', 2.8, { a: 0.85 * rim, cap: 'butt' }); line(x, [[X, top + 1], [X + W, top + 1]], '#ffe6b4', 2, { a: 0.6 * rim, cap: 'butt' }); } };
  if (!front) {
    x.fillStyle = grad(x, 0, -70, 0, HZ, [0, '#6f82d6'], [0.3, '#a39fdf'], [0.6, '#e3b9cd'], [0.84, '#ffd2a6'], [1, '#ffe8b8']); x.fillRect(x0, -70, w, HZ + 72);
    speckR(x, 400, 360, 200, 760, '#5a6fca', 0.3, { soft: 0.4, grain: 0.7 });
    for (let i = 0; i < 9; i++) { const cy = 330 - 40 * i - 14 * rn(i * 3 + 6450), cx = 200 + 460 * rn(i * 7 + 6451), L = 120 + 260 * rn(i * 5 + 6452), H = 4 + 1.1 * i; x.save(); x.globalAlpha *= 0.55; fill(x, blob([[cx - L / 2, cy], [cx - L * 0.2, cy - H], [cx + L * 0.24, cy - H * 0.8], [cx + L / 2, cy], [cx + L * 0.1, cy + H * 0.5], [cx - L * 0.24, cy + H * 0.4]], 0.9), i < 4 ? '#fff0c8' : '#f3cfe0'); x.restore(); }
    x.fillStyle = grad(x, 0, HZ, 0, 1140, [0, '#f7cfb0'], [0.12, '#d9a9ba'], [0.36, '#957fc0'], [1, '#434894']); x.fillRect(x0, HZ, w, 800);
    for (let i = 0; i < 52; i++) { const W = 8 + 13 * rn(i * 3 + 6460), H = 6 + 40 * rn(i * 7 + 6461) ** 2.2, X = 120 + i * 12.6 + 6 * rn(i); fill(x, rrect(X, HZ - H, W, H + 8, 0.6), mixc('#efbfae', '#cfa3bd', rn(i * 5 + 6462))); }
    // the river comes towards us and carries the light of the sun
    const L = [], R = []; for (let y = HZ + 3; y <= 1150; y += 24) { const [a, b] = RIVER(y), s = 13 * Math.sin(y * 0.018); L.push([a + s, y]); R.push([b + s, y]); }
    const riv = blob([...L, ...R.reverse()], 0.8); fill(x, riv, grad(x, 0, HZ, 0, 900, [0, '#ffeec4'], [0.2, '#f6cbb4'], [0.5, '#bd9cc9'], [1, '#6a69b4']));
    clipTo(x, riv, () => { for (let i = 0; i < 130; i++) { const v = rn(i * 3 + 6470) ** 1.4, y = HZ + 6 + 560 * v, c = 400 + 16 * v + (rn(i * 7 + 6471) - 0.5) * (22 + 150 * v), l = 7 + 46 * v * rn(i * 11 + 6472); line(x, [[c - l / 2, y], [c + l / 2, y]], '#fffadf', 1.6 + 3.4 * v, { a: 0.85 * (1 - 0.5 * v) }); } });
    return;
  }
  for (const [X, W, top, base, cap] of [[182, 26, 306, 470, 0], [214, 34, 252, 480, 8], [262, 24, 322, 470, 0], [292, 40, 290, 486, 0], [424, 26, 318, 470, 0], [446, 40, 232, 486, 10], [500, 30, 296, 480, 0], [540, 46, 204, 500, 0], [604, 40, 262, 500, 0], [652, 50, 236, 510, 0]]) tower(X, W, top, base, '#b790bf', '#e0b0b6', { win: 0.4, rim: 0.9, seed: X, cap });
  // roofs, block by block, larger and darker the nearer they are; the river stays open
  for (let r = 0; r < 9; r++) { const y = 430 + 9 * r + 9.4 * r * r, W = 30 + 15 * r, H = 22 + 14 * r, u = r / 8, a = mixc('#c597bd', '#3b4094', u ** 0.8), b = mixc('#dba9b8', '#4b4fa2', u ** 0.8), roof = mixc('#f0c6ba', '#7d80cc', u ** 0.8);
    for (let X = 110 - 60 * rn(r); X < 780; X += W * 1.12) { const [p, q] = RIVER(y + H * 0.3), s = 13 * Math.sin(y * 0.018), w1 = W * (0.8 + 0.28 * rn(X + r * 3)), h1 = H * (0.7 + 0.7 * rn(X * 1.7 + r)); if (X + w1 > p + s - 4 && X < q + s + 4) continue; const T = y - h1; fill(x, rrect(X, T, w1, h1 + 60 + 12 * r, 1), grad(x, 0, T, 0, y + 40, a, b)); fill(x, poly([[X, T], [X + w1, T], [X + w1 - 3 - r, T - 5 - 2.6 * r], [X + 3 + r, T - 5 - 2.6 * r]]), roof); if (r > 1) for (let j = 0; j < Math.floor(h1 / (9 + 2 * r)); j++) for (let i = 0; i < Math.floor(w1 / (8 + 2.6 * r)) - 1; i++) if (rn(X + i * 13 + j * 29 + r) > 0.6) { x.save(); x.globalAlpha *= 0.4; fill(x, rrect(X + 5 + i * (8 + 2.6 * r), T + 6 + j * (9 + 2 * r), 3 + 1.4 * r, 4 + 1.3 * r, 0.6), rn(X + i + j * 3) > 0.7 ? '#ffe6b4' : mixc(roof, '#ffffff', 0.2)); x.restore(); } }
  }
  x.fillStyle = grad(x, 0, 384, 0, 560, 'rgba(255,222,176,0)', [0.12, 'rgba(255,222,176,.62)'], 'rgba(255,214,180,0)'); x.fillRect(x0, 384, w, 180);
});
const PANES = [[4.07, 4.62], [2.79, 4.01], [1.2, 2.72], [0.4, 1.14]], RAILS = [[0.07, 0.84], [0.9, 2.2], [2.26, 3.3]], LOWP = [[0.07, 2.2]], RAY = [1.8, -0.718, 0.67];
/** The fields of light that the panes throw: on the floor and on the back wall, by the sun itself */
function paneLight(x) {
  const floor = [], wall = [];
  for (const [z0, z1] of PANES) for (const [y0, y1, low] of [...RAILS, ...LOWP.map((v) => [...v, 1])]) {
    const F = [], W = [], N = 14, edge = []; for (const [a, b, c, d] of [[y0, z0, y0, z1], [y0, z1, y1, z1], [y1, z1, y1, z0], [y1, z0, y0, z0]]) for (let i = 0; i < N; i++) edge.push([lerp(a, c, i / N), lerp(b, d, i / N)]);
    for (const [Y, Z] of edge) { const t = Y / -RAY[1], tw = (OZ - Z) / RAY[2]; F.push([OX + RAY[0] * t, Z + RAY[2] * t]); W.push([OX + RAY[0] * tw, Y + RAY[1] * tw]); }
    if (low && F.some((p) => p[1] < OZ)) floor.push(F.map(([X, Z]) => OV.p(X, 0, Math.max(0.5, Math.min(Z, OZ))))); if (!low && W.some((p) => p[1] > 0)) wall.push(W.map(([X, Y]) => OV.p(X, Math.max(0, Y), OZ)));
  }
  return { floor, wall };
}
const OFFICE = [-70, -60, 2060, 1200];
/** The room, painted once; the panes are open */
const officePlate = () => plate('6.45 office', OFFICE[2], OFFICE[3], (x) => {
  x.translate(-OFFICE[0], -OFFICE[1]); const [cx, cy] = OV.p(OX, 0, OZ), F = cy, P2 = (X, Y, Z) => OV.p(X, Y, Z).slice(0, 2), Q = (a) => poly(a.map((v) => P2(...v))), L = paneLight();
  // back wall
  x.fillStyle = grad(x, 0, -60, 0, F, [0, '#3a3f99'], [0.4, '#6464b6'], [0.75, '#9a88c4'], [1, '#c8a6c6']); x.fillRect(cx, -60, 2000 - cx, F + 60);
  x.save(); x.beginPath(); x.rect(cx, -60, 2000 - cx, F + 60); x.clip();
  x.fillStyle = gradR(x, cx - 60, 430, 900, [0, 'rgba(255,220,186,.55)'], [0.5, 'rgba(255,206,180,.2)'], [1, 'rgba(255,200,180,0)']); x.fillRect(cx, -60, 1400, F + 60);
  for (const q of L.wall) { const sh = poly(q); x.save(); x.globalCompositeOperation = 'screen'; x.globalAlpha *= 0.86; fill(x, sh, grad(x, cx, 0, 1900, 0, [0, '#b98f78'], [0.42, '#a4766e'], [1, 'rgba(120,80,110,.3)'])); x.restore(); }
  speck(x, 1990, -120, 1080, 380, '#262c7e', 0.8, { soft: 0.5, grain: 0.8 }); speck(x, 1700, F, 1700, F - 260, '#4c4aa0', 0.4); x.restore();
  x.fillStyle = grad(x, 0, F - 20, 0, F, '#b9a6d4', '#8579b8'); x.fillRect(cx, F - 20, 2000 - cx, 20); line(x, [[cx, F - 20], [2000, F - 20]], '#f3e2ee', 1.8, { a: 0.7 });
  // floor: polished, it carries the light a long way
  const fl = poly([[cx, F], [2000, F], [2000, 1200], [-80, 1200], P2(OX, 0, 0.9), P2(OX, 0, 1.6)]); fill(x, fl, grad(x, 0, F, 0, F + 380, [0, '#a592c8'], [0.2, '#7f79bd'], [0.55, '#4c4c9c'], [1, '#262a6c']));
  clipTo(x, fl, () => {
    for (const q of L.floor) { x.save(); x.globalCompositeOperation = 'screen'; x.globalAlpha *= 0.9; fill(x, poly(q), grad(x, 320, 0, 1560, 0, [0, '#c99c78'], [0.36, '#a87c74'], [0.7, '#6f527a'], [1, 'rgba(80,60,110,.0)'])); x.restore(); }
    for (let i = -4; i < 6; i++) line(x, [P2(i * 1.2 + 0.2, 0, OZ), P2(i * 1.2 + 0.2, 0, 1.2)], '#3c3a86', 2.2, { a: 0.42 }); for (let i = 0; i < 4; i++) line(x, [P2(-3, 0, OZ - 0.55 - i * 1.0), P2(4, 0, OZ - 0.55 - i * 1.0)], '#3c3a86', 2, { a: 0.36 });
    speck(x, 1200, F, 1200, F + 170, '#e8c6da', 0.3); speck(x, 1500, 1190, 1240, 780, '#171b52', 0.7, { soft: 0.6 }); speck(x, 300, 1200, 420, 900, '#171b52', 0.5, { soft: 0.6 });
  });
  // shelf with the years of your work in it
  const bx = (X0, X1, Y0, Y1, Z0, Z1, m, o) => S4.box3(x, OV, [X0, X1, Y0, Y1, Z0, Z1], m, o), wood = { front: '#4a4a9c', left: '#7f78c0', top: '#8d86ca', right: '#33357e', under: '#23266a' };
  x.save(); x.globalCompositeOperation = 'multiply'; x.globalAlpha *= 0.4; fill(x, poly([P2(0.72, 1.7, OZ), P2(1.0, 1.95, OZ), P2(3, 1.95, OZ), P2(3, 0, OZ), P2(0.72, 0, OZ)]), '#5a55a0'); x.restore();
  bx(0.62, 2.7, 0, 1.98, 4.34, 4.68, { ...wood, front: '#2d3080' });
  const cols = ['#4a4a9c', '#6c4a8c', '#383d8a', '#7c68a8', '#54529f', '#9486bc', '#423a80'];
  for (let r = 0; r < 5; r++) { const y0 = 0.06 + r * 0.385; bx(0.62, 2.7, y0 + 0.325, y0 + 0.355, 4.32, 4.4, wood); let X = 0.68; for (let i = 0; X < 2.6; i++) { const w = 0.045 + 0.055 * rn(i * 7 + r * 31 + 6480), h = 0.2 + 0.1 * rn(i * 5 + r * 17 + 6481), gap = rn(i * 11 + r * 13 + 6482); if (gap > 0.86) { X += 0.12; continue; } const c = cols[Math.floor(rn(i * 3 + r * 19 + 6483) * cols.length)]; bx(X, X + w, y0, y0 + h, 4.36, 4.6, { front: c, left: mixc(c, '#f3c9cc', 0.3), top: mixc(c, '#fff', 0.16) }); if (w > 0.07) { const [a, b] = P2(X + w * 0.5, y0 + h * 0.68, 4.36); fill(x, rrect(a - 5, b - 9, 10, 18, 1.5), mixc(c, '#ffffff', 0.34)); } X += w + 0.006; } }
  { const sh = poly([P2(0.62, 1.98, 4.34), P2(2.7, 1.98, 4.34), P2(2.7, 0, 4.34), P2(0.62, 0, 4.34)]); clipTo(x, sh, () => speck(x, 1960, 300, 1430, 520, '#20246c', 0.62, { soft: 0.6, grain: 0.6 })); }
  // your chair behind the table: empty
  const [sx, sy, sk] = OV.p(0.36, 0, 4.42), M = (a) => a.map(([u, v, c]) => [sx + u * sk, sy - v * sk, ...(c ? [c] : [])]), seat = { fill: '#3a3a8c', lit: '#d9c0de', shade: '#1f2164', light: [-0.9, -0.5] };
  x.save(); x.globalCompositeOperation = 'multiply'; x.globalAlpha *= 0.45; fill(x, ell(sx + 0.14 * sk, sy, 0.46 * sk, 0.05 * sk), '#5a55a0'); x.restore();
  for (const i of [0, 1, 4, 2, 3]) { const a = 0.5 + (i * TAU) / 5, [ex, ey] = P2(0.36 + 0.3 * Math.cos(a), 0.05, 4.42 - 0.3 * Math.sin(a)); solid(x, limb([[sx, sy - 0.12 * sk], [lerp(sx, ex, 0.5), lerp(sy - 0.12 * sk, ey, 0.42)], [ex, ey]], [0.026 * sk, 0.021 * sk, 0.015 * sk]), { ...seat, litW: 3 }); solid(x, circ(ex, ey + 0.022 * sk, 0.028 * sk), { ...seat, fill: '#24266e', litW: 3 }); } /* five feet on castors */
  solid(x, rrect(sx - 0.028 * sk, sy - 0.5 * sk, 0.056 * sk, 0.4 * sk, 3), { ...seat, litW: 4 }); solid(x, blob(M([[-0.27, 0.49], [-0.24, 0.55], [0.24, 0.55], [0.27, 0.49], [0.2, 0.43], [-0.2, 0.43]]), 0.8), { ...seat, litW: 7, shadeW: 8 }); solid(x, blob(M([[-0.25, 0.62], [-0.27, 0.95], [-0.22, 1.16], [0, 1.2], [0.22, 1.16], [0.27, 0.95], [0.25, 0.62], [0, 0.58]]), 0.8), { ...seat, litW: 12, shadeW: 18, rim: '#f3d8dc', rimW: 2, rimA: 0.7 });
  // your table
  const T = [-1.0, 0.86, 3.62, 4.22], ty = 0.74, top = [[T[0], ty, T[2]], [T[1], ty, T[2]], [T[1], ty, T[3]], [T[0], ty, T[3]]], shd = Q([[T[0] + 0.1, 0, T[2]], [T[1] + 0.3, 0, T[2]], [T[1] + 0.5, 0, T[3]], [T[0] + 0.2, 0, T[3]]]);
  x.save(); x.globalCompositeOperation = 'multiply'; x.globalAlpha *= 0.5; fill(x, shd, grad(x, 900, 0, 1640, 0, '#5b569e', '#c0b8de')); x.restore();
  for (const [X, Z] of [[T[0] + 0.05, T[3] - 0.06], [T[1] - 0.1, T[3] - 0.06], [T[0] + 0.05, T[2] + 0.02], [T[1] - 0.1, T[2] + 0.02]]) bx(X, X + 0.05, 0, ty, Z, Z + 0.05, { front: '#2c2e78', left: '#a693cc', right: '#1f2160' });
  bx(T[0], T[1], ty - 0.045, ty, T[2], T[3], { front: '#6b62ae', left: '#e9c8d2', top: '#c6aed4' }); face(x, OV, top, [[T[0], ty, T[2]], [T[1], ty, T[3]], '#ffe6cd', '#d9bcd6', '#8f84c4']); line(x, [P2(T[0], ty, T[2]), P2(T[1], ty, T[2])], '#fff1dc', 2.4, { a: 0.9 });
  // on it: files, a closed lid, your mug
  const Lm = { front: '#53529f', left: '#c9add2', top: '#8f88cc' }; let y = ty; for (const [i, c] of ['#5d59b0', '#8f5c9c', '#454a9a', '#a886be'].entries()) { const d = 0.02 * rn(i + 6490), X0 = -0.9 + d; bx(X0, X0 + 0.3, y, y + 0.022, 3.72, 3.98, { front: '#fff0da', left: '#fff6e6', top: mixc(c, '#ffe2cc', 0.4) }); bx(X0 - 0.008, X0 + 0.31, y + 0.022, y + 0.03, 3.71, 3.98, { front: c, left: mixc(c, '#ffe2c8', 0.6), top: mixc(c, '#ffe2cc', 0.45) }); y += 0.032; }
  const lid = [[0.16, ty + 0.01, 3.95], [0.52, ty + 0.01, 3.95], [0.52, ty + 0.235, 3.86], [0.16, ty + 0.235, 3.86]]; bx(0.16, 0.52, ty, ty + 0.014, 3.93, 4.16, Lm); face(x, OV, lid, [[0.16, ty + 0.2, 3.86], [0.52, ty, 3.95], '#a79fd8', '#6a68b8', '#47489a']); line(x, [P2(...lid[3]), P2(...lid[2])], '#ffeedd', 2, { a: 0.85 }); line(x, [P2(...lid[0]), P2(...lid[3])], '#ffeedd', 2, { a: 0.85 });
  { const [a, b, k] = OV.p(0.68, ty, 3.85), w = 0.036 * k, h = 0.095 * k, cup = poly([[a - w, b - h], [a + w, b - h], [a + w * 0.88, b], [a - w * 0.88, b]]); wire(x, ell(a + w * 1.25, b - h * 0.55, w * 0.62, h * 0.3), '#c98326', 4.4); solid(x, cup, { fill: '#f0a92b', lit: '#ffe08a', litW: 7, shade: '#a8641f', shadeW: 9, light: [-1, -0.1] }); fill(x, ell(a, b - h, w, w * 0.3), '#7a4320'); wire(x, ell(a, b - h, w, w * 0.3), '#ffe6a0', 2); }
  // the glass front: posts, rails, the foot
  x.save(); x.globalCompositeOperation = 'destination-over'; x.restore();
  const post = { front: '#3f4199', right: '#6a68b8', left: '#ffe9c4' }, xs = [470, 372, 300, 200, 70, 0, -120, -340];
  const rail = (y0, y1, c0, c1) => { fill(x, poly([...xs.map((a) => onGlass(a, y0)), ...xs.slice().reverse().map((a) => onGlass(a, y1))]), grad(x, cx, 0, 200, 0, c0, c1)); line(x, xs.map((a) => onGlass(a, y0)), '#ffeccb', 2.4, { a: 0.85, cap: 'butt' }); };
  rail(840, 872, '#a996cc', '#4a4aa0'); rail(640, 656, '#a08fca', '#54539f'); rail(254, 270.6, '#8a7ec2', '#4c4c9c');
  for (const [a, b] of [[4.62, 4.68], [4.01, 4.07], [2.72, 2.79], [1.14, 1.2]]) bx(OX, OX + 0.055, -0.0, 3.4, a, b, post, { grains: [] });
  for (const z of [4.01, 2.72]) { const a = P2(OX, 0, z), b = P2(OX, 3.4, z); line(x, [a, b], '#ffeccb', 2.2, { a: 0.8, cap: 'butt' }); }
  line(x, [[cx, -60], [cx, F]], '#40408e', 2.4, { a: 0.5 });
});
/** The lamp of paper, where the hallway has its clock */
const lampPlate = () => plate('6.45 paper lamp', 420, 460, (x) => {
  const X = 210, Y = 250, r = 127; line(x, [[X, 0], [X, Y - r]], '#2c2f80', 4); x.save(); x.globalCompositeOperation = 'multiply'; x.restore();
  const b = ell(X, Y, r, r * 0.97); fill(x, b, gradR(x, X - r * 0.5, Y - r * 0.15, r * 1.7, [0, '#fff6e4'], [0.42, '#eadcf0'], [0.8, '#a59bd6'], [1, '#6f6cbc']));
  clipTo(x, b, () => { speck(x, X + r, Y + r * 0.7, X - r * 0.1, Y, '#5b58ac', 0.6, { soft: 0.4, grain: 0.7 }); for (let i = 1; i < 11; i++) { const v = -1 + (2 * i) / 11, w = Math.sqrt(1 - v * v) * r, yy = Y + v * r * 0.97; line(x, curveOpen([[X - w, yy], [X - w * 0.5, yy + 6.4], [X, yy + 8.4], [X + w * 0.5, yy + 6.4], [X + w, yy]], 8), '#7f78c4', 1.8, { a: 0.55 }); } });
  wire(x, b, '#fff1dc', 2); fill(x, ell(X, Y - r * 0.965, 22, 5), '#5a56a8');
});
/** The office on Monday. sun = where the sun stands, o: { shaft, lamp } */
export function mondayOffice(ctx, t, sun, o = {}) {
  const g = poly([[214, -80], [700, -80], [700, 737], onGlass(70, 872), [214, 1100]]);
  clipTo(ctx, g, () => { ctx.drawImage(cityPlate(0), CITY[0], CITY[1]); lowSun(ctx, t, sun, 50, 1, { beams: 0 }); ctx.drawImage(cityPlate(1), CITY[0], CITY[1]); wash(ctx, sun[0], sun[1], 300, '#ffd9a0', 0.42);
    // the glass itself: two slanting reflections
    ctx.save(); ctx.globalAlpha *= 0.1; for (const [a, b] of [[250, 70], [470, 34], [640, 50]]) fill(ctx, poly([[a + 120, -80], [a + 120 + b, -80], [a - 120 + b, 1100], [a - 120, 1100]]), '#ffffff'); ctx.restore(); });
  ctx.drawImage(officePlate(), OFFICE[0], OFFICE[1]);
  const sw = 0.006 * sway(t, 5, 0.5); ctx.save(); ctx.translate(1217, -87); ctx.rotate(sw); ctx.drawImage(lampPlate(), -210, 0); ctx.restore();
  K.shaft(ctx, windowQuad({ ...S3.cam(HALLCAM) }), [BOXW[0], BOXW[0], BOXW[3], BOXW[3]].map((p) => S3.cam(HALLCAM).p(...p)), t, 0.62 * (o.shaft ?? 1), { n: 30, col: '#ffe2bc' });
}
const mixPose = (A, B, u) => Object.fromEntries(Object.keys(A).map((k) => [k, Array.isArray(A[k]) ? A[k].map((v, i) => lerp(v, B[k][i], u)) : A[k]]));
/** Somebody waits: low = sunk into the chair, eyes on the file; up 0…1 (may overshoot) = upright; out 0…1 = the file goes to you */
const sitLow = (b) => ({ sit: 1, hip: [0, -31.4], sh: [5.4, -56.4 - b], neck: [8.4, -60 - b], head: [12.6, -70.6 - b], kN: [20.6, -30.4], aN: [19.4, -4], kF: [21.8, -30.6], aF: [23.2, -4], eN: [8, -42], wN: [18, -47], eF: [9, -42], wF: [19, -49], back: [-7, -45 - b * 0.5], belly: [9.2, -41] });
const sitUp = (b) => ({ sit: 1, hip: [0, -31.4], sh: [0.4, -62.4 - b], neck: [1.7, -66.9 - b], head: [3.7, -79.6 - b], kN: [20.6, -30.4], aN: [19.4, -4], kF: [21.8, -30.6], aF: [23.2, -4], eN: [5, -45], wN: [18, -48], eF: [6, -45], wF: [19, -50], back: [-8.8, -48.4 - b * 0.5], belly: [6.6, -44.6] });
export function somebodyWaits(ctx, t, { x, y, h }, { up = 0, out = 0, tap = 1, look = 0 } = {}) {
  const k = h / 100, b = breath(t, 4) * 0.5, foot = tap * Math.max(0, Math.sin(t * 6.4)) * 1.7, P0 = mixPose(sitLow(b), sitUp(b), up); P0.rF = 0; P0.aF = [23.2, -4]; P0.rN = -0.035 * foot; P0.aN = [19.4, -4 - 0.55 * foot]; P0.kN = [20.6, -30.4 - 0.5 * foot];
  const c = [lerp(lerp(11.6, 9.4, up), 27.4, out), lerp(lerp(-47.6, -51.6, up), -57.6, out)], r = lerp(lerp(0.17, 0.06, up), 0.13, out), at = (u, v) => [c[0] + u * Math.cos(r) - v * Math.sin(r), c[1] + u * Math.sin(r) + v * Math.cos(r)], hand = at(lerp(1.2, -4.6, out), lerp(1.5, 5.4, out)), handF = at(lerp(3.4, -4.2, out), lerp(-5.4, -4.6, out)), skin = S3.SK4.brown, W = K.WEAR.e6wait.m;
  const V = ([a, q]) => [x + a * k, y + q * k], pal = { m: { fill: '#403a94', lit: '#e6c4dc', shade: '#23225f', rim: '#ffe6cc' }, light: [-0.9, -0.5] };
  fill(ctx, ell(x + 6 * k, y + 1 * k, 31 * k, 3.4 * k), 'rgba(26,26,86,.45)');
  K.chair(ctx, x + 0.2 * k, y - 25.6 * k, 0.186 * k, { view: 'side', dir: 1, ...pal });
  inLight(ctx, (q) => {
    K.person(q, x, y, h, t, { pose: () => ({ ...P0 }), wear: 'e6wait', hair: 'bun', skin, look, light: [-1, -0.35], rim: null, hand, handF, ph: 4 });
    // the file at the chest, the near arm over it once more
    const w = 6.3, H = 8.6, card = poly([at(-w, -H), at(w, -H), at(w, H), at(-w, H)].map(V)), leaf = poly([at(-w + 0.9, -H - 0.9), at(w + 0.7, -H - 0.5), at(w + 0.7, H - 0.8), at(-w + 0.9, H - 0.8)].map(V));
    fill(q, leaf, '#fff3dc'); solid(q, card, { fill: '#3d53a8', light: [-1, -0.4], lit: '#a9bcf2', litW: 1.6 * k, shade: '#232f70', shadeW: 3 * k }); line(q, [V(at(-w + 1.5, -H + 0.3)), V(at(-w + 1.5, H - 0.3))], '#26347c', 0.5 * k, { a: 0.7 }); fill(q, poly([at(-1.6, -5.6), at(4, -5.6), at(4, -2.4), at(-1.6, -2.4)].map(V)), '#fff0d6');
    const A = [P0.sh[0], P0.sh[1] + 1.6], j = K.ik(P0.sh[0], P0.sh[1] + 2, hand[0], hand[1], 17, 16.5, 1), dx = j.e[0] - j.j[0], dy = j.e[1] - j.j[1], d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), wr = [j.e[0] - dx / d, j.e[1] - dy / d], S = (sh, m, w2) => solid(q, sh, { fill: m.fill, light: [-1, -0.35], lit: m.lit, litW: 4.2 * k * w2, litA: 0.7, shade: m.shade, shadeW: 6 * k * w2, shadeA: 0.85, soft: 0.85, grain: 0.3 });
    S(blob(xf([[-2, -2.4], [2.4, -2.9], [5.6, -1.7], [6.6, 0.4], [5, 2.2], [1.2, 2.8], [-2, 2.2]], { x: V(wr)[0], y: V(wr)[1], s: k, r: a, flip: 1 }), 1), skin, 0.5); S(limb([V(A), V(j.j), V([j.e[0] - (dx / d) * 0.6, j.e[1] - (dy / d) * 0.6])], [5.4 * k * 0.82, 5 * k * 0.82, 4.9 * k * 0.82], { capB: 0.25 }), W, 0.85);
  }, { box: [x - 40 * k, y - 100 * k, x + 50 * k, y + 5 * k], shade: [x - 2 * k, y - 50 * k, x + 30 * k, y - 34 * k, '#3a2a78', 0.3], rim: [0.9 * k, 0.45 * k, '#fff0cf', 1] });
}
/** She waits with her satchel: the same movement, at the same place, as tall as somebody who sits. o as somebodyWaits */
export function sheWaits(ctx, t, her, { up = 0, out = 0, tap = 1, look = 0 } = {}) {
  const k = her.h / 100, b = breath(t, 0) * 0.5, foot = tap * Math.max(0, Math.sin(t * 6.4)) * 1.3, low = { hip: [0.4, -45.4], sh: [3.4, -71.6 - b], neck: [5.6, -75 - b], head: [9.6, -85.6 - b], kN: [2.2, -25], aN: [-1.2, -4], kF: [4.4, -25], aF: [3.6, -4], eN: [1, -56], wN: [8, -52], eF: [4, -56], wF: [10, -53], hemF: [12.8, -23.6], hemB: [-13.6, -24.2], back: [-7.8, -53], belly: [10.6, -44.4] }, high = { hip: [0, -46.8], sh: [-0.8, -77 - b], neck: [0.2, -81.2 - b], head: [1.6, -94.2 - b], kN: [0.4, -25.6], aN: [-1.2, -4.6], kF: [2.8, -25.6], aF: [3.6, -4.6], eN: [-1, -60], wN: [8, -56], eF: [2, -60], wF: [10, -57], hemF: [12.4, -24.4], hemB: [-14.8, -25.2], back: [-10.4, -56.4], belly: [8.8, -46.6] };
  const P0 = mixPose(low, high, up); P0.rF = -0.03 * foot; P0.aF = [P0.aF[0], P0.aF[1] - 0.5 * foot];
  const strap = [P0.sh[0] + 7.4, P0.sh[1] + 9.4], hand = [lerp(strap[0], 25.5, out), lerp(strap[1], -59.5, out)], handF = [strap[0] + 1.6, strap[1] - 1.4];
  let J = null; inLight(ctx, (c) => { satchel(c, her, P0.sh); S3.kid3(c, her.x, her.y, her.h, t, { wear: 'e6kid', pose: () => (J = { ...P0 }), dir: 1, look, light: [-1, -0.35], rim: null, pack: false, hand, handF, bend: 1 }); strapOver(c, her, J); }, { box: [her.x - 34 * k, her.y - 106 * k, her.x + 44 * k, her.y + 3 * k], shade: [her.x - 4 * k, her.y - 60 * k, her.x + 26 * k, her.y - 40 * k, '#8a2f66', 0.16], rim: [5 * her.h / 457, 2.6, '#fff2c4', 1] });
}
/** The lift that brings you there: its frame stands before the lens; the buttons are days. dx = how far the two sides are still out of the picture */
const DAYS = [['MON', 551], ['TUE', 455], ['WED', 359], ['THU', 263], ['FRI', 167]];
const liftPlate = (side) => plate(`6.45 lift ${side}`, 330, 1240, (x) => {
  x.translate(side ? -1790 : 80, 80); const steel = (a, b, c0, c1) => { x.fillStyle = grad(x, a, 0, b, 0, c0, c1); x.fillRect(Math.min(a, b), -80, Math.abs(b - a), 1240); };
  if (side) { steel(1826, 2120, '#1a1b54', '#0f1038'); steel(1800, 1826, '#0f1038', '#191a50'); line(x, [[1826, -80], [1826, 1160]], '#5c5aa6', 2.4, { a: 0.8, cap: 'butt' }); speck(x, 2060, 1100, 1840, 300, '#0a0b2c', 0.6); return; }
  steel(-80, 214, '#14154a', '#25266c'); steel(214, 240, '#c9b0d6', '#8d80c0'); line(x, [[214, -80], [214, 1160]], '#ffeeda', 3, { a: 0.95, cap: 'butt' }); speck(x, -70, 900, 190, 420, '#0b0c33', 0.62); speck(x, 214, 300, 120, 330, '#6f69b8', 0.3);
  const pan = rrect(96, 104, 104, 516, 20); fill(x, pan, '#10113f'); wire(x, pan, '#5f5cab', 2.4);
  for (const [d, y] of DAYS) { const on = d === 'MON', b = circ(148, y, on ? 41 : 38); fill(x, b, on ? gradR(x, 140, y - 10, 60, [0, '#fffbe6'], [1, '#ffd98e']) : grad(x, 0, y - 38, 0, y + 38, '#34357f', '#1f2060')); wire(x, b, on ? '#fff3cf' : '#7a76c2', on ? 3.4 : 2.4); if (!on) K.type(x, d, 148, y + 9.6, { size: 27, weight: 700, font: 'sans', col: on ? '#4a2c5e' : '#a9a4e2', align: 'center' }); }
});
export function liftFrame(ctx, t, { dx = 0, glow = 1, sides = [0, 1] } = {}) {
  if (dx >= 300) return;
  if (sides.includes(0)) { ctx.drawImage(liftPlate(0), -80 - dx, -80); if (glow > 0) { wash(ctx, 148 - dx, 551, 190, '#ffb85a', 0.62 * glow * (0.92 + 0.08 * Math.sin(t * 2.6)), { op: 'screen' }); wash(ctx, 148 - dx, 551, 46, '#ffe9b0', 0.6 * glow, { op: 'screen' }); K.type(ctx, 'MON', 148 - dx, 560.8, { size: 28, weight: 800, font: 'sans', col: '#3a1d55', align: 'center' }); } } if (sides.includes(1)) ctx.drawImage(liftPlate(1), 1790 + dx, -80);
}
/** In the hallway a coat hangs before the lens, out of focus */
const nearCoatPlate = () => plate('6.46 near coat', 460, 1060, (x) => {
  const [im, c] = canvas(460, 1060), body = blob([[250, 60], [180, 96], [132, 220], [104, 420], [74, 690], [60, 906, 0.6], [240, 944], [470, 930], [470, 40]], 0.9), arm = limb([[196, 160], [120, 420], [92, 640]], [54, 48, 42], { capB: 0.4 });
  fill(c, body, grad(c, 60, 0, 420, 0, '#5a2f5c', [0.3, '#3d2250'], '#22143c')); clipTo(c, body, () => { speck(c, 420, 700, 160, 460, '#170f30', 0.8); for (const a of [170, 250, 330]) line(c, curveOpen([[a + 40, 200], [a, 520], [a - 16, 930]], 8), '#1d1236', 12, { a: 0.6 }); });
  solid(c, arm, { fill: '#4a2856', light: [-1, -0.2], lit: '#e8906c', litW: 15, shade: '#22143c', shadeW: 40 }); wire(c, blob([[250, 60], [180, 96], [150, 170]], 0.9), '#e8906c', 5);
  x.filter = 'blur(9px)'; x.drawImage(im, 0, 0); x.filter = 'none';
});
export function nearCoat(ctx, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(1700, -90); ctx.transform(1, 0, 0.006 * sway(t, 8, 0.5), 1, 0, 0); ctx.drawImage(nearCoatPlate(), 0, 0); ctx.restore(); }
/** Light that lies on the floor beside a figure as its shadow: soft, away from the window */
export function sideShadow(ctx, x, y, h, a = 0.5, col = '#4a2a66') {
  if (a <= 0) return; const L = 0.95 * h; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= a;
  fill(ctx, blob([[x - 0.09 * h, y + 0.002 * h], [x + 0.06 * h, y - 0.022 * h], [x + L * 0.6, y - 0.094 * h], [x + L, y - 0.13 * h], [x + L * 1.02, y - 0.085 * h], [x + L * 0.6, y - 0.03 * h], [x + 0.12 * h, y + 0.022 * h]], 0.8), grad(ctx, x, 0, x + L, 0, col, [0.5, mixc(col, '#ffffff', 0.45)], '#ffffff')); ctx.restore();
}
