// Film 110 · PLACES 8–5 (14:05–16:21) · builder C. One shot per new image (id = its first row); a shot keeps several rows when its world
// stays and every row brings its own visual event (density as h.mjs). Carriers (MOTION.md §6):
// B's proof lines → the isobars (08.01) · iris town light → the shore · the gold day arc flattens onto the horizon = the forecast bar
// (lineOpen) · iris gold cell → the 24-h ring · the ring opens into the week discs (circOpen) · iris into day 1 · the gold spiral → ring
// of five year blocks (circOpen) · the block row opens the equation (lineOpen) · slide (paper) · the page unfolds into the staircase ·
// pull into the monitor · portal into the monitor (the staircase world) · day cells → address bar (lineOpen) · MR5 hard cut on the same
// address bar · portal into the lock · pull back into a node of the globe · the gold nodes fly into the paper tower (netTower) · pull into a
// sheet on the press · portal into a sheet · pull into a paper on the journals' track · lineOpen → the grid of 100 · portal into one
// fingerprint (→ p04_02.mjs: its whorl unrolls into Mary's voice). Helpers used by p04_02 / p01 / close are exported.
import * as K from '../lib/f110_kit.mjs';
import { PN, toClip, lineOpen } from './common.mjs';
const { W, H, P, GOLD, AMBER, CYAN, NIGHT, PAPER, INK, STEEL, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, rise, on, live, at, shot, FN, caps, big, T,
  rgba, mixHex, lin, rad, halo, drift, prng, hash01, back, measure, machine, personA, youA, scanRing, ground, sky, carSide, phone, uiBar, uiCheck, ICON, nameC,
  PULL, PORT, IRIS, SLIDE, CUT, mrPre } = K;

// ======================================================================= shared helpers (builder C)
export const disc = (ctx, x, y, r, t, o = {}) => machine(ctx, x, y, r, t, { think: .6, ...o });
// another person: indigo silhouette with a warm amber rim and a soft glow behind ("Amber-Figur")
export function amberP(ctx, x, y, h, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return null;
  if (o.glow !== 0) halo(ctx, x, y - h * .55, h * .8, .14 * a * (o.glow ?? 1), AMBER.base, AMBER.lit);
  return personA(ctx, x, y, h, { pose: 'stand', light: 1, back: .45, rim: AMBER.base, ...o, a });
}
// a polyline with a soft glow
export function gpath(ctx, pts, col, w, a = 1, o = {}) {
  if (a <= 0 || pts.length < 2) return; ctx.save(); ctx.lineCap = o.cap || 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); if (o.close) ctx.closePath(); };
  if (o.glow !== false) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; path(); ctx.strokeStyle = rgba(col, .2 * a); ctx.lineWidth = w * (o.gw ?? 4.5); ctx.stroke(); ctx.restore(); }
  if (o.dash) { ctx.setLineDash(o.dash); ctx.lineDashOffset = o.dashOff ?? 0; }
  path(); ctx.strokeStyle = rgba(col, a); ctx.lineWidth = w; ctx.stroke(); ctx.restore();
}
export const gnum = (ctx, s, x, y, size, u, o = {}) => { if (u > 0) big(ctx, [[s, o.warm ?? .9]], x, y, size, u, { align: o.align || 'center' }); };
export const lab = (ctx, s, x, y, u, o = {}) => caps(ctx, s, x, y, u, { size: o.size ?? 30, col: o.col || GOLD.lit, align: o.align ?? 'center', spacing: o.spacing ?? .2, a: o.a });
// the slow morning (solution part, MOTION §3.4): a low warm wash from the bottom, d = dawn of the place
export function dawnWash(ctx, d) {
  if (d <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, 0, 380, 0, 1180, [[0, rgba(AMBER.base, 0)], [1, rgba(AMBER.base, .2 * d)]]); ctx.fillRect(-W * 2, 380, W * 5, H * 3); ctx.restore();
}
export const nightC = (glow, o = {}) => (ctx, t) => { ground(ctx, t, { glow, stars: o.stars ?? 36, ...o }); dawnWash(ctx, o.dawn ?? 0); };
// carrier: B opens inside a circle growing from the round object (x, y, r) of A (design space of A's final camera o.cam = [cx, cy, z]);
// B is not scaled, so the same object at the same place in B carries the eye
export const circOpen = (x, y, r, o = {}) => {
  const c = o.cam || [W / 2, H / 2, 1], X = W / 2 + (x - c[0]) * c[2], Y = H / 2 + (y - c[1]) * c[2], R0 = r * c[2];
  return { k: 'fn', lead: o.lead ?? .45, dur: o.dur ?? 1.05, fn: (ctx, u, dA, dB) => {
    const e = quartIO(clamp(u)), R1 = Math.hypot(Math.max(X, W - X), Math.max(Y, H - Y)) * 1.03, rr = Math.exp(lerp(Math.log(Math.max(4, R0)), Math.log(R1), e));
    dA(ctx); ctx.save(); ctx.beginPath(); ctx.arc(X, Y, rr, 0, 7); ctx.clip(); dB(ctx); ctx.restore();
    if (e < .98 && o.rim !== false) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(o.rim || GOLD.lit, .7 * (1 - e)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(X, Y, rr, 0, 7); ctx.stroke(); ctx.restore(); }
  } };
};
// a glowing check mark (cyan = the machine's, amber = a person's, gold = it holds)
export function checkG(ctx, x, y, s, u, col = CYAN.core, glow = CYAN.body) { if (u <= 0) return; halo(ctx, x, y, s * 1.5, .32 * clamp(u * 2), glow, col); uiCheck(ctx, x, y, s, col, u); }
// the machine's check gate: two cyan posts with a scanning beam, the disc on top. x centre, y0 top, y1 floor, w gap. o { u, scan, a, disc }
export function checkGate(ctx, x, y0, y1, w, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const k = expoOut(u), top = lerp(y1, y0, k);
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 3);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, top, 0, y1, [[0, rgba(CYAN.body, .03)], [1, rgba(CYAN.body, .11)]]); ctx.fillRect(x - w / 2, top, w, y1 - top); ctx.restore();
  for (const sx of [-1, 1]) { const px = x + sx * w / 2;
    ctx.fillStyle = lin(ctx, px - 10, 0, px + 10, 0, [[0, CYAN.deep], [.5, mixHex(CYAN.deep, CYAN.body, .55)], [1, CYAN.deep]]); ctx.beginPath(); ctx.roundRect(px - 10, top, 20, y1 - top, 10); ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.core, .5); ctx.fillRect(px - 2, top + 10, 4, Math.max(0, y1 - top - 20)); ctx.restore(); }
  const sc = clamp(o.scan ?? 0); if (sc > 0) { const yy = lerp(top + 24, y1 - 24, .5 + .5 * Math.sin(t * 4.6)); ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = lin(ctx, 0, yy - 20, 0, yy + 20, [[0, rgba(CYAN.body, 0)], [.5, rgba(CYAN.core, .55 * sc)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(x - w / 2 + 10, yy - 20, w - 20, 40); ctx.restore(); }
  if (o.disc !== false) disc(ctx, x, top - 38, 22, t, { a: k, think: .5 + .5 * sc });
  ctx.restore();
}
// a writing fingerprint: amber whorl ridges (wavy rings with gaps). o { a, u (draws in), col, lw }
export function fingerprint(ctx, x, y, r, t, o = {}) {
  const a = clamp(o.a ?? 1), u = clamp(o.u ?? 1); if (a <= 0 || u <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? .3); ctx.strokeStyle = o.col || AMBER.lit; ctx.lineWidth = o.lw ?? Math.max(1, r * .06); ctx.lineCap = 'round';
  const n = o.n ?? 7; for (let i = 0; i < n; i++) { const rr = r * (.16 + .84 * i / (n - 1)), g0 = hash01(i * 7 + 3) * 6.28, gl = .45 + hash01(i * 13 + 1) * .8, k = clamp(u * 1.5 - i / n * .5); if (k <= 0) continue;
    ctx.beginPath(); for (let j = 0; j <= 48; j++) { const q = g0 + gl * .5 + (6.28 - gl) * k * j / 48, wb = 1 + .05 * Math.sin(q * 3 + i); const px = Math.cos(q) * rr * wb, py = Math.sin(q) * rr * 1.28 * wb; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  ctx.restore();
}
// a small paper (cream sheet, grey text lines); x, y = centre. o { a, rot, fp (fingerprint 0..1), lines, glow }
export function paperS(ctx, x, y, w, h, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba('#000', .3); ctx.fillRect(-w / 2 + w * .05, -h / 2 + h * .06, w, h);
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, o.col || PAPER.lit], [1, mixHex(o.col || PAPER.body, '#b9ad8e', .25)]]); ctx.fillRect(-w / 2, -h / 2, w, h);
  const n = o.lines ?? 5; ctx.fillStyle = rgba(PAPER.ink2, .55); for (let i = 0; i < n; i++) ctx.fillRect(-w * .36, -h * .34 + i * h * .7 / n, w * (i === 0 ? .5 : .72 - .1 * hash01(i + Math.round(x))), Math.max(1, h * .035));
  if ((o.fp ?? 0) > 0) fingerprint(ctx, w * .18, h * .14, Math.min(w, h) * .2, t, { u: o.fp, col: AMBER.base, lw: Math.max(1, w * .02) });
  ctx.restore();
}

// ======================================================================= PLACE 8 · the hurricane warning (08.01–08.06)
const LOW = [1330, 545];
const ISO = [380, 426, 471, 517, 563, 609, 654, 700];          // B's proof lines arrive here (09.11 → 08.01)
const isoR = (y) => 72 + 50 * Math.round((Math.abs(y - 540) - 23) / 45.7);
// the isobars: straight lines bend into rings around the low (each line keeps its angle around LOW, so an upper and a lower line meet)
function isobars(ctx, t, kOf, o = {}) {
  const [cx, cy] = LOW;
  ISO.forEach((y, i) => {
    const k = clamp(kOf(i)), up = y < cy, r0 = isoR(y), pts = [];
    const a0 = lerp(Math.atan2(y - cy, -300 - cx), up ? -Math.PI : Math.PI, k), a1 = lerp(Math.atan2(y - cy, 2220 - cx), 0, k);
    for (let j = 0; j <= 96; j++) { const q = lerp(a0, a1, j / 96), tn = Math.tan(q);
      const lx = clamp(Math.abs(tn) < 1e-5 ? (Math.cos(q) < 0 ? -1e4 : 1e4) : cx + (y - cy) / tn, -300, 2220);
      const rr = r0 * (1 + .09 * Math.sin(2 * q + i * 1.3 + t * .15) + .045 * Math.sin(3 * q - t * .21 + i));
      pts.push([lerp(lx, cx + Math.cos(q) * rr, k), lerp(y, cy + Math.sin(q) * rr * .86, k)]); }
    gpath(ctx, pts, P.cream, o.lw ?? 2.2, (o.ca ?? .55) * (1 - .3 * k), { gw: 3 });
  });
}
const coastX = (y) => 770 + 85 * Math.sin(y * .0052 + .9) + 34 * Math.sin(y * .017 + 2) + 14 * Math.sin(y * .047);
const TOWNS = (() => { const r = prng(8101), p = []; for (let y = 60; y < 1040; y += 48 + r() * 46) p.push([coastX(y) - 14 - r() * 24, y, 2.4 + r() * 2.6, r() * 6.3]);
  for (let i = 0; i < 18; i++) p.push([40 + r() * 640, 60 + r() * 960, 1.4 + r() * 1.8, r() * 6.3]); return p; })();
const HOME = 7;   // the town light the camera dives into (08.01 → 08.02)
// sea from above (map style): deep blue, a faint lat/long grid, slow wave specks
export function seaMap(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, W, H, [[0, '#0b1646'], [1, '#060a28']]); ctx.fillRect(-W * 2, -H * 2, W * 5, H * 5);
  ctx.strokeStyle = rgba('#9fb3ff', .055); ctx.lineWidth = 1.2; ctx.beginPath();
  for (let x = -640; x <= 2560; x += 160) { ctx.moveTo(x, -700); ctx.lineTo(x, 1800); } for (let y = -640; y <= 1760; y += 160) { ctx.moveTo(-700, y); ctx.lineTo(2600, y); } ctx.stroke();
  const r = prng(o.seed ?? 8102); ctx.fillStyle = rgba('#b9c8ff', .07);
  for (let i = 0; i < 150; i++) { const x = r() * 2600 - 340 + drift(t, 7, i), y = r() * 1500 - 210; ctx.fillRect(x, y, 10 + r() * 16, 1.6); }
}
function coastMap(ctx, t, o = {}) {
  seaMap(ctx, t); const land = clamp(o.land ?? 1); if (land <= 0) return;
  const yEnd = lerp(-520, 1620, land);   // the coast draws from the top down, the land fills behind it
  ctx.save(); ctx.beginPath(); ctx.rect(-W * 2, -H * 2, W * 5, yEnd + H * 2); ctx.clip();
  ctx.beginPath(); ctx.moveTo(-W * 2, -520); for (let y = -520; y <= 1620; y += 8) ctx.lineTo(coastX(y), y); ctx.lineTo(-W * 2, 1620); ctx.closePath();
  ctx.fillStyle = lin(ctx, -200, 0, 900, 0, [[0, '#0b1132'], [1, '#17205a']]); ctx.fill();
  for (let k = 1; k <= 5; k++) { ctx.strokeStyle = rgba('#8ea2e0', .075 - k * .01); ctx.lineWidth = 1.2; ctx.beginPath(); for (let y = -520; y <= 1620; y += 10) { const x = coastX(y) - k * 64 + 14 * Math.sin(y * .011 + k * 1.7); y === -520 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  ctx.strokeStyle = rgba(AMBER.base, .13); ctx.lineWidth = 1.4; ctx.beginPath();
  for (let i = 1; i < TOWNS.length; i++) { const [x0, y0] = TOWNS[i - 1], [x1, y1] = TOWNS[i]; if (Math.hypot(x1 - x0, y1 - y0) < 260) { ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); } } ctx.stroke();
  ctx.restore();
  const cp = []; for (let y = -520; y <= yEnd; y += 8) cp.push([coastX(y), y]); gpath(ctx, cp, P.cream, 2, .55, { gw: 4 });
  TOWNS.forEach(([x, y, s, ph], i) => { const k = clamp((yEnd - y) / 160) * clamp((o.towns ?? 1) * 2 - hash01(i + 3)) * (.78 + .22 * Math.sin(t * 1.4 + ph)); if (k <= 0) return;
    halo(ctx, x, y, s * (i === HOME ? 10 : 7), (i === HOME ? .7 : .5) * k, AMBER.base, AMBER.lit); ctx.fillStyle = rgba(AMBER.core, k); ctx.beginPath(); ctx.arc(x, y, s * .7, 0, 7); ctx.fill(); });
}
// a hurricane's cloud spiral from above: bands wind in as f grows (0..1); it turns counter-clockwise
export function vortex(ctx, x, y, r, t, f, o = {}) {
  if (f <= 0) return; const rot = -t * .3 + (o.rot ?? 0), R = r * (.35 + .65 * f), rr = prng(8131);
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= clamp(f * 1.5) * (o.a ?? 1);
  halo(ctx, 0, 0, R * 1.3, .2, '#5d70b8', '#cfd9ff');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let j = 0; j < 5; j++) { const pts = []; for (let s = 0; s <= 1.001; s += .025) { const q = rot + j * Math.PI * 2 / 5 + s * 3.1, d = R * (.22 + .85 * s) * (1 + .05 * Math.sin(s * 9 + j)); pts.push([Math.cos(q) * d, Math.sin(q) * d * .9]); }
    for (const [lw, al] of [[.26, .05], [.15, .08], [.06, .13]]) { ctx.strokeStyle = rgba('#e6ecff', al * f * (1 - .25 * (j % 2))); ctx.lineWidth = R * lw * (1 - .3 * (j % 2)); ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); } }
  ctx.fillStyle = rad(ctx, 0, 0, R * .5, [[0, rgba('#f2f5ff', .5 * f)], [.55, rgba('#cdd8ff', .3 * f)], [1, rgba('#cdd8ff', 0)]]); ctx.beginPath(); ctx.arc(0, 0, R * .5, 0, 7); ctx.fill();   // the dense centre
  ctx.restore();
  ctx.fillStyle = rgba('#dfe8ff', .12 * f); for (let i = 0; i < 60; i++) { const q = rot * 1.2 + rr() * 6.3, d = R * (.3 + .75 * Math.sqrt(rr())); ctx.beginPath(); ctx.arc(Math.cos(q) * d, Math.sin(q) * d * .9, R * (.02 + .04 * rr()), 0, 7); ctx.fill(); }
  ctx.fillStyle = '#0a0f30'; ctx.beginPath(); ctx.arc(0, 0, R * .06, 0, 7); ctx.fill(); ctx.strokeStyle = rgba('#ffffff', .55 * f); ctx.lineWidth = 2; ctx.stroke();   // the eye
  ctx.restore();
}
// ---------------------------------------------------------------- the shore (08.02, 08.04): the house on stilts, you on the porch
const HZY = 600, ARC = { x0: 420, x1: 1640, top: 236 };
const arcY = (x) => HZY - (HZY - ARC.top) * Math.sin(Math.PI * clamp((x - ARC.x0) / (ARC.x1 - ARC.x0)));
function stormWall(ctx, t, o = {}) {   // the storm on the horizon: a dark cloud bank with a faint inner flicker, rain below
  const x0 = o.x0 ?? 1080, top = o.top ?? 380, a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; const r = prng(8151), puffs = [];
  for (let x = x0 - 80, i = 0; x < 2380; x += 58 + r() * 36, i++) { const k = clamp((x - x0 + 80) / 460), pr = lerp(36, 118, sineIO(k)) * (.8 + .4 * r()); puffs.push([x + drift(t, 5, i * 2), lerp(HZY - 24, top + 70, sineIO(k)) + (r() - .5) * 46 + drift(t, 3, i), pr]); }
  const body = () => { ctx.beginPath(); puffs.forEach(([px, py, pr]) => { ctx.moveTo(px + pr, py); ctx.arc(px, py, pr, 0, Math.PI * 2); }); ctx.moveTo(puffs[0][0], HZY + 4); puffs.forEach(([px, py]) => ctx.lineTo(px, py)); ctx.lineTo(2400, HZY + 4); ctx.closePath(); };
  body(); ctx.fillStyle = lin(ctx, 0, top - 60, 0, HZY, [[0, '#1a2156'], [.5, '#10163e'], [1, '#090d2c']]); ctx.fill();
  ctx.strokeStyle = rgba('#b7c3f2', .16); ctx.lineWidth = 2; puffs.forEach(([px, py, pr]) => { ctx.beginPath(); ctx.arc(px, py, pr, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke(); });
  const fl = Math.pow(Math.max(0, Math.sin(t * 2.3) * Math.sin(t * 5.7 + 1)), 6) * (o.flash ?? 1);
  if (fl > .01) { ctx.save(); body(); ctx.clip(); halo(ctx, x0 + 520 + 200 * Math.sin(Math.floor(t * .7) * 3.1), top + 110, 300, .4 * fl, '#8fa2e0', '#eef2ff'); ctx.restore(); }
  ctx.strokeStyle = rgba('#8b9ad0', .1); ctx.lineWidth = 1.3; ctx.beginPath(); for (let i = 0; i < 70; i++) { const x = x0 + 60 + hash01(i) * 1200, yy = top + 150 + hash01(i + 9) * 70; ctx.moveTo(x, yy); ctx.lineTo(x - 24, HZY); } ctx.stroke();
  ctx.restore();
}
function palm(ctx, x, y, h, t, wind = 1) {   // a palm bending in the wind (silhouette)
  const b = (.08 + .07 * Math.sin(t * 1.7)) * wind; ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#070b26'; ctx.lineCap = 'round'; ctx.lineWidth = h * .045;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-h * b * .6, -h * .5, -h * b * 2.2, -h); ctx.stroke();
  ctx.translate(-h * b * 2.2, -h); ctx.lineWidth = h * .02; for (let i = 0; i < 7; i++) { const q = -Math.PI * .9 + i * .28 - b * 2.5 + .05 * Math.sin(t * 2.1 + i); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(Math.cos(q) * h * .22, Math.sin(q) * h * .22 - h * .05, Math.cos(q) * h * .38 - h * b, Math.sin(q) * h * .3 + h * .12); ctx.stroke(); }
  ctx.restore();
}
function beachHouse(ctx, t, o = {}) {   // house on stilts left (x 250–620), porch to its right, porch lamp; o { boards 0..1 (two windows), you, lamp }
  ctx.fillStyle = '#060a24'; for (const sx of [270, 360, 450, 540, 610, 700, 790]) ctx.fillRect(sx, 650, 12, 70);   // stilts
  ctx.fillStyle = lin(ctx, 250, 0, 620, 0, [[0, '#0b1238'], [1, '#141d50']]); ctx.fillRect(250, 430, 370, 222);   // body
  ctx.beginPath(); ctx.moveTo(228, 436); ctx.lineTo(435, 318); ctx.lineTo(642, 436); ctx.closePath(); ctx.fillStyle = '#0a1034'; ctx.fill(); ctx.strokeStyle = rgba('#7f93d6', .25); ctx.lineWidth = 2; ctx.stroke();   // roof
  ctx.fillStyle = '#0d1440'; ctx.fillRect(600, 404, 230, 18);   // porch roof
  ctx.fillStyle = '#0c1336'; ctx.fillRect(600, 640, 230, 14); ctx.fillRect(808, 404, 10, 240);   // porch floor, post
  ctx.strokeStyle = rgba('#30407a', .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(620, 600); ctx.lineTo(828, 600); for (let x = 630; x <= 820; x += 24) { ctx.moveTo(x, 600); ctx.lineTo(x, 640); } ctx.stroke();   // railing
  const wins = [[300, 480], [470, 480]]; wins.forEach(([wx, wy], i) => { ctx.fillStyle = mixHex('#1a2358', AMBER.lit, .85); ctx.fillRect(wx, wy, 100, 86); halo(ctx, wx + 50, wy + 43, 120, .3, AMBER.base, AMBER.lit);
    ctx.fillStyle = rgba('#0b1238', .7); ctx.fillRect(wx + 48, wy, 4, 86); ctx.fillRect(wx, wy + 41, 100, 4);
    const k = clamp(((o.boards ?? 0) - i * .5) * 2); if (k > 0) { for (const [d, dl] of [[1, 0], [-1, .35]]) { const kk = back(clamp((k - dl) / .65)); if (kk <= 0) continue; ctx.save(); ctx.translate(wx + 50, wy + 43); ctx.rotate(d * .52); ctx.scale(lerp(1.4, 1, clamp(kk)), 1);
      ctx.fillStyle = '#6b5232'; ctx.fillRect(-72, -11, 144, 22); ctx.fillStyle = rgba('#a88654', .6); ctx.fillRect(-72, -11, 144, 4); ctx.restore(); } } });
  const lp = o.lamp ?? 1; halo(ctx, 712, 432, 150, .5 * lp, AMBER.base, AMBER.lit); ctx.fillStyle = mixHex('#3a3150', AMBER.core, lp); ctx.beginPath(); ctx.arc(712, 432, 9, 0, 7); ctx.fill();
  if ((o.you ?? 0) > 0) youA(ctx, 720, 642, 150, { pose: 'look', dir: 1, look: .9, light: -1, back: .55, a: o.you });
}
function shore(ctx, t, o = {}) {
  sky(ctx, t, { dawn: o.dawn ?? .2, milky: .3 });
  stormWall(ctx, t, { x0: o.stormX ?? 1080, top: o.stormTop ?? 380 });
  ctx.fillStyle = lin(ctx, 0, HZY, 0, 820, [[0, '#0e1849'], [1, '#070b28']]); ctx.fillRect(-W, HZY, W * 3, 500);   // sea
  ctx.strokeStyle = rgba('#a7b6ee', .1); ctx.lineWidth = 1.5; for (let i = 0; i < 12; i++) { const y = HZY + 6 + i * i * 1.3; ctx.beginPath(); for (let x = 700; x < 2100; x += 20) { const yy = y + 2 * Math.sin(x * .02 + t * (1 + i * .1) + i); x === 700 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
  ctx.fillStyle = '#0a1032'; ctx.beginPath(); ctx.moveTo(-W, 700); ctx.lineTo(820, 716); ctx.quadraticCurveTo(1300, 760, 2200, 830); ctx.lineTo(2200, 1400); ctx.lineTo(-W, 1400); ctx.closePath(); ctx.fill();   // beach
  const surf = (k) => { const q = 1 - k; return [lerp(820, 2200, k) , (q * q * 716 + 2 * q * k * 760 + k * k * 830)]; };   // point on the surf line (k 0..1, approx.)
  ctx.save(); ctx.beginPath(); ctx.moveTo(820, 716); ctx.quadraticCurveTo(1300, 760, 2200, 830); ctx.lineTo(2200, 900); ctx.quadraticCurveTo(1300, 830, 760, 780); ctx.closePath();   // wet sand: a lighter band that mirrors the sky
  ctx.fillStyle = lin(ctx, 0, 716, 0, 860, [[0, '#18225a'], [1, '#0a1032']]); ctx.fill(); ctx.restore();
  for (let j = 0; j < 3; j++) { const ph = (t * .16 + j / 3) % 1, off = -10 - 34 * ph, al = Math.sin(Math.PI * ph) * .22;   // foam lines rolling in
    ctx.strokeStyle = rgba('#dfe6ff', al); ctx.lineWidth = 2.2 - ph; ctx.beginPath(); for (let k = 0; k <= 1.001; k += .04) { const [x, y] = surf(k); const yy = y + off * (1 - .3 * k) + 3 * Math.sin(x * .03 + j * 2 + t); k ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); }
  ctx.strokeStyle = rgba('#c9d4ff', .16 + .06 * Math.sin(t * 1.3)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(820, 716); ctx.quadraticCurveTo(1300, 760, 2200, 830); ctx.stroke();   // surf line
  const lp = o.lamp ?? 1; ctx.save(); ctx.globalCompositeOperation = 'lighter';   // the porch lamp and the windows light the sand below them
  ctx.fillStyle = rad(ctx, 760, 740, 260, [[0, rgba(AMBER.base, .2 * lp)], [1, rgba(AMBER.base, 0)]]); ctx.beginPath(); ctx.ellipse(760, 745, 300, 60, 0, 0, 7); ctx.fill();
  for (const [wx, ww] of [[350, 110], [520, 110], [712, 26]]) { const g = lin(ctx, 0, 726, 0, 840, [[0, rgba(AMBER.lit, .16)], [1, rgba(AMBER.lit, 0)]]); ctx.fillStyle = g;   // broken vertical streaks (wet sheen)
    for (let i = 0; i < 6; i++) { const y = 730 + i * 18 + 4 * Math.sin(t * 1.4 + i + wx), w = ww * (1 - i * .12) * (.8 + .2 * Math.sin(t * 2 + i * 1.7)); ctx.fillRect(wx + (wx === 712 ? 0 : 50) - w / 2, y, w, 6); } }
  ctx.restore();
  ctx.fillStyle = '#0b1238'; for (let i = 0; i < 5; i++) ctx.fillRect(830 + i * 16, 654 + i * 14, 26, 6);   // steps from the porch down to the sand
  if ((o.palm ?? 1) > 0) palm(ctx, 1010, 744, 260, t, o.wind ?? 1);
  beachHouse(ctx, t, o);
  // foreground: a dark dune with grass bending in the wind (depth layer, bottom of frame)
  ctx.fillStyle = '#050821'; ctx.beginPath(); ctx.moveTo(-W, 1100); ctx.lineTo(-W, 930); ctx.quadraticCurveTo(200, 870, 520, 948); ctx.quadraticCurveTo(760, 1000, 1000, 1100); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1240, 1100); ctx.quadraticCurveTo(1560, 930, 2400, 960); ctx.lineTo(2400, 1100); ctx.closePath(); ctx.fill();
  const gr = prng(8161), wnd = o.wind ?? 1; ctx.strokeStyle = '#050821'; ctx.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const left = i < 42, x = left ? -60 + gr() * 720 : 1300 + gr() * 700, y0 = left ? 940 - 60 * Math.sin(Math.PI * clamp((x + 60) / 760)) + 30 : 1000 - 50 * clamp((x - 1300) / 500) + 10, hh = 40 + gr() * 70, bend = (.25 + .2 * Math.sin(t * 1.9 + i * .7)) * wnd * hh;
    ctx.lineWidth = 2 + gr() * 2.5; ctx.beginPath(); ctx.moveTo(x, y0 + 20); ctx.quadraticCurveTo(x - bend * .2, y0 - hh * .5, x - bend, y0 - hh); ctx.stroke(); }
}
// the family car (08.04): the kit's car, seen from the side, with three amber heads in the window (lit by the dashboard)
function familyCar(ctx, x, y, s, t, o = {}) {
  const d = o.dir ?? 1; carSide(ctx, x, y, s, t, { dir: d, lamps: 1 });
  ctx.save(); ctx.translate(x, y); ctx.scale(s * d, s); ctx.strokeStyle = rgba('#a9b8f0', .4); ctx.lineWidth = 1.6 / s; ctx.beginPath(); ctx.moveTo(-66, -26); ctx.lineTo(-34, -30); ctx.lineTo(-18, -48); ctx.lineTo(26, -48); ctx.lineTo(44, -30); ctx.lineTo(66, -26); ctx.stroke(); ctx.restore();   // moonlit roof edge
  const f = clamp(o.fam ?? 1); if (f <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * d, s); ctx.beginPath(); ctx.moveTo(-14, -44); ctx.lineTo(22, -44); ctx.lineTo(36, -31); ctx.lineTo(-28, -31); ctx.closePath(); ctx.clip();
  ctx.globalAlpha *= f; ctx.fillStyle = rgba(AMBER.base, .25); ctx.fillRect(-30, -46, 70, 16);
  for (const [hx, hr] of [[-12, 5.2], [5, 5.2], [21, 4]]) { ctx.fillStyle = '#1a1340'; ctx.beginPath(); ctx.arc(hx, -37 + (5.2 - hr), hr, 0, 7); ctx.fill(); ctx.fillRect(hx - hr * 1.2, -33 + (5.2 - hr), hr * 2.4, 6);
    ctx.strokeStyle = AMBER.lit; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(hx, -37 + (5.2 - hr), hr, Math.PI * .9, Math.PI * 1.7); ctx.stroke(); }
  ctx.restore();
}
// ---------------------------------------------------------------- the forecast bar (08.03): seven day cells on the horizon line
const FB = { x0: ARC.x0, x1: ARC.x1, y: HZY, n: 7, h: 54 }, fbX = (i) => lerp(FB.x0, FB.x1, i / FB.n);
function warnMark(ctx, x, y, u, t, o = {}) {   // an amber warning flag on a pole standing on the bar
  if (u <= 0) return; const k = back(clamp(u)), hgt = 110 * k; ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1);
  ctx.strokeStyle = rgba(AMBER.lit, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - FB.h / 2); ctx.lineTo(x, y - FB.h / 2 - hgt); ctx.stroke();
  const ty = y - FB.h / 2 - hgt; halo(ctx, x, ty + 6, 70, .35 * (o.glow ?? 1), AMBER.base, AMBER.lit);
  ctx.fillStyle = AMBER.base; ctx.beginPath(); ctx.moveTo(x, ty - 30); ctx.lineTo(x + 30, ty + 22); ctx.lineTo(x - 30, ty + 22); ctx.closePath(); ctx.fill();
  ctx.fillStyle = AMBER.deep; ctx.fillRect(x - 3, ty - 10, 6, 18); ctx.fillRect(x - 3, ty + 12, 6, 5); ctx.restore();
}
// ---------------------------------------------------------------- the 24-h ring (08.04) and the week discs (08.05)
const RING = [960, 300, 140];
function dayRing(ctx, x, y, r, t, fill, o = {}) {   // 24 ticks, a gold arc filling clockwise from the top
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  for (let i = 0; i < 24; i++) { const q = -Math.PI / 2 + i / 24 * Math.PI * 2, l = i % 6 ? 10 : 20; ctx.strokeStyle = rgba(P.cream, i % 6 ? .35 : .7); ctx.lineWidth = i % 6 ? 2 : 3; ctx.beginPath(); ctx.moveTo(x + Math.cos(q) * (r - 6), y + Math.sin(q) * (r - 6)); ctx.lineTo(x + Math.cos(q) * (r - 6 - l), y + Math.sin(q) * (r - 6 - l)); ctx.stroke(); }
  const f = clamp(fill); if (f > .002) { const pts = []; for (let j = 0; j <= 80; j++) { const q = -Math.PI / 2 + f * Math.PI * 2 * j / 80; pts.push([x + Math.cos(q) * r, y + Math.sin(q) * r]); } gpath(ctx, pts, GOLD.lit, 9, .95, { gw: 3.5, cap: 'butt' });
    const q = -Math.PI / 2 + f * Math.PI * 2; halo(ctx, x + Math.cos(q) * r, y + Math.sin(q) * r, 34, .7, GOLD.base, GOLD.core); }
  ctx.restore();
}
const WK = (i) => [300 + i * 220, 520];
function seaDisc(ctx, x, y, r, t, o = {}) {   // a round window onto the same patch of sea (map style), o { cloud 0..1, storm 0..1, flag 0..1, rim, a }
  const a = clamp(o.a ?? 1); if (a <= 0 || r < 2) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); ctx.translate(x, y); ctx.scale(r / 300, r / 300); ctx.translate(-960, -540); seaMap(ctx, t, { seed: 8102 });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 960, 470, 360, [[0, rgba('#3550b0', .42)], [1, rgba('#3550b0', .08)]]); ctx.fillRect(560, 140, 800, 800); ctx.restore();
  const cl = clamp(o.cloud ?? 0); if (cl > 0) { const rr = prng(8141); ctx.fillStyle = rgba('#dfe8ff', .22 * cl); for (let i = 0; i < 26; i++) { const q = rr() * 6.3 - t * .2 * cl, d = 260 * (1 - .55 * cl) * Math.sqrt(rr()); ctx.beginPath(); ctx.arc(960 + Math.cos(q) * d, 540 + Math.sin(q) * d, 14 + 20 * rr() * cl, 0, 7); ctx.fill(); } }
  vortex(ctx, 960, 540, 230, t, clamp(o.storm ?? 0));
  ctx.restore();
  const fl = clamp(o.flag ?? 0); if (fl > 0) seaFlag(ctx, x, y + r * .12, r * .62, t, fl);
  ctx.strokeStyle = rgba(o.rimCol || P.cream, o.rim ?? .45); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.restore();
}
export function seaFlag(ctx, x, y, h, t, u) {   // the machine's cyan flag pinned into the sea (it drops in, the pennant waves)
  if (u <= 0) return; const k = back(clamp(u)), dy = (1 - clamp(k)) * -h * 1.2, wv = Math.sin(t * 4) * .12;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x, y + dy);
  halo(ctx, 0, 0, h * .6, .45, CYAN.body, CYAN.core);
  ctx.strokeStyle = CYAN.core; ctx.lineWidth = Math.max(1.5, h * .035); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -h); ctx.stroke();
  ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.moveTo(0, -h); ctx.quadraticCurveTo(h * .3, -h * (.92 + wv), h * .55, -h * (.84 - wv * .5)); ctx.quadraticCurveTo(h * .3, -h * (.76 + wv), 0, -h * .68); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(CYAN.body, .6); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(0, 0, h * .14, h * .05, 0, 0, 7); ctx.stroke();
  ctx.restore();
}
// the predicted storm: four spiral arms, first as loose dots (dashed), then joined into one gold line (the wow of place 8)
const SPR = 230;
export function goldSpiral(ctx, x, y, t, o = {}) {
  const rot = -t * .12, dots = clamp(o.dots ?? 0), solid = clamp(o.solid ?? 0), ring = clamp(o.ring ?? 0), R = o.R ?? 200, a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let j = 0; j < 4; j++) {
    const P0 = (s) => { const q = rot + j * Math.PI / 2 + lerp(s * 3.6, s * Math.PI / 2, ring), d = lerp(SPR * (.08 + .92 * s), R, ring); return [x + Math.cos(q) * d, y + Math.sin(q) * d * lerp(.9, 1, ring)]; };
    if (dots > 0 && solid < 1) for (let s = .04; s <= 1; s += .045) { const k = clamp(dots * 1.6 - s * .6); if (k <= 0) continue; const [px, py] = P0(s); ctx.fillStyle = rgba(mixHex(CYAN.core, GOLD.lit, solid), .85 * k * (1 - solid)); ctx.beginPath(); ctx.arc(px, py, 3.4 + 2 * (1 - s), 0, 7); ctx.fill(); }
    if (solid > 0) { const pts = []; for (let s = 0; s <= solid + 1e-6; s += .02) pts.push(P0(Math.min(s, solid))); gpath(ctx, pts, GOLD.lit, (o.w ?? 4) * lerp(1, .75, ring), .95, { gw: o.gw ?? 4 }); }
  }
  ctx.restore();
}

// ======================================================================= PLACE 7 · Fermat, checked by a machine (07.01–07.12)
const BLK = { y: 500, w: 240, h: 84, x0: 360, gap: 60 }, blkX = (j) => BLK.x0 + j * (BLK.w + BLK.gap) + BLK.w / 2;   // row of five year blocks (07.01)
function board(ctx, t) {   // the planning board on the wall
  ground(ctx, t, { glow: [960, 500, 1000, .36], stars: 0 }); dawnWash(ctx, .24);
  ctx.fillStyle = rgba('#000', .3); ctx.fillRect(214, 284, 1520, 560); ctx.fillStyle = lin(ctx, 0, 270, 0, 830, [[0, '#18235c'], [1, '#101848']]); ctx.fillRect(200, 270, 1520, 560);
  ctx.strokeStyle = rgba('#8ea2e0', .3); ctx.lineWidth = 3; ctx.strokeRect(200, 270, 1520, 560);
  ctx.strokeStyle = rgba('#8ea2e0', .08); ctx.lineWidth = 1; ctx.beginPath(); for (let x = 260; x < 1720; x += 60) { ctx.moveTo(x, 290); ctx.lineTo(x, 810); } for (let y = 330; y < 830; y += 60) { ctx.moveTo(220, y); ctx.lineTo(1700, y); } ctx.stroke();
  const r = prng(7101); for (let i = 0; i < 9; i++) { const x = 240 + r() * 1400, y = 640 + r() * 140; ctx.fillStyle = rgba(PAPER.body, .1 + .06 * r()); ctx.save(); ctx.translate(x, y); ctx.rotate((r() - .5) * .12); ctx.fillRect(0, 0, 70 + r() * 40, 48); ctx.restore(); }
}
// a thick band along a centreline (arc ↔ straight): the year block in all its shapes
function band(ctx, pts, w, col, a, edge) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'butt'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); if (edge) { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(edge, .35); ctx.lineWidth = w * .18; ctx.stroke(); } ctx.restore();
}
// the five year blocks: k1 the gold spiral lies down on a ring, k2 the ring splits into five, k3 they unroll into the row; lit(j) 0..1
function yearRing(ctx, t, k1, k2, k3, lit) {
  const cx = 960, cy = 540, R = 200, rot = -t * .12;
  if (k2 < 1) goldSpiral(ctx, cx, cy, t, { solid: 1, ring: k1, R, a: 1 - k2 });
  if (k2 <= 0) return;
  for (let j = 0; j < 5; j++) {
    const g = lerp(0, .09, k2), q0 = -Math.PI / 2 + j * Math.PI * 2 / 5 + g + lerp(rot, 0, k2) * (1 - k3), q1 = q0 + Math.PI * 2 / 5 - 2 * g, pts = [];
    for (let i = 0; i <= 24; i++) { const s = i / 24, q = lerp(q0, q1, s), ax = cx + Math.cos(q) * R, ay = cy + Math.sin(q) * R, lx = blkX(j) - BLK.w / 2 + s * BLK.w, ly = BLK.y; pts.push([lerp(ax, lx, k3), lerp(ay, ly, k3)]); }
    const L = clamp(lit ? lit(j) : 0), col = mixHex(mixHex(GOLD.lit, '#9fb4e8', k2), mixHex('#c9d6f6', GOLD.lit, .55), L);
    band(ctx, pts, lerp(4, lerp(34, BLK.h, k3), k2), col, 1, GOLD.core);
    if (L > 0) { const [mx, my] = pts[12]; halo(ctx, mx, my, 130, .3 * L, GOLD.base, GOLD.core); }
  }
}
// the equation aⁿ + bⁿ = cⁿ (serif, gold exponents), centred at x, baseline y; u rises it part by part
function fermat(ctx, x, y, size, u, o = {}) {
  if (u <= 0) return; const parts = [['a', 0], ['n', 1], [' + ', 0], ['b', 0], ['n', 1], [' = ', 0], ['c', 0], ['n', 1]];
  const wOf = ([s, e]) => measure(s, e ? size * .5 : size, true); const tot = parts.reduce((a, p) => a + wOf(p), 0); let xx = x - tot / 2;
  parts.forEach((p, i) => { const k = rise(clamp(u * 1.6 - i * .08)); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; T(ctx, p[0], xx, y - (p[1] ? size * .48 : 0) + (1 - k) * 30, { size: p[1] ? size * .5 : size, serif: true, col: p[1] ? mixHex(GOLD.lit, GOLD.deep, o.ink ?? 0) : mixHex(P.cream, PAPER.ink, o.ink ?? 0) }); ctx.restore(); } xx += wOf(p); });
}
// the staircase of tiny steps (07.05–07.12): in the 1920×1080 frame; the monitor of 07.07 shows the same picture scaled
const ST7 = { x0: 240, y0: 830, x1: 1500, y1: 330, n: 36 }, stW = (ST7.x1 - ST7.x0) / ST7.n, stH = (ST7.y0 - ST7.y1) / ST7.n;
const stepXY = (i) => [ST7.x0 + i * stW, ST7.y0 - (i + 1) * stH];
const GAP7 = 19;   // the step that is missing at first (07.06)
function stair(ctx, t, o = {}) {   // o { have(i), glyph 0..1, cyan(i), amber(i), gold(i), gap 0..1 (the empty step blinks), fill }
  const have = o.have || (() => 1);
  for (let i = 0; i < ST7.n; i++) {
    const h = clamp(have(i)), [x, y] = stepXY(i); if (h <= 0) continue;
    ctx.fillStyle = lin(ctx, 0, y, 0, ST7.y0, [[0, rgba('#33468c', .5 * h)], [1, rgba('#141c48', .12 * h)]]); ctx.fillRect(x, y + 5, stW + .6, ST7.y0 - y - 5);
    const g = clamp(o.gold ? o.gold(i) : 0), c = clamp(o.cyan ? o.cyan(i) : 0), am = clamp(o.amber ? o.amber(i) : 0);
    const col = mixHex(mixHex(mixHex(P.cream, CYAN.core, c), AMBER.lit, am * (1 - g)), GOLD.lit, g);
    ctx.fillStyle = rgba(col, .9 * h); ctx.fillRect(x, y, stW - 2, 5); ctx.fillRect(x + stW - 2, y, 2, stH + 5);
    if (g > 0 || c > 0) halo(ctx, x + stW / 2, y, 26, .35 * Math.max(g, c * .7) * h, g > c ? GOLD.base : CYAN.body, g > c ? GOLD.core : CYAN.core);
    const gl = clamp((o.glyph ?? 0) * 1.6 - i / ST7.n * .6); if (gl > 0) { ctx.fillStyle = rgba(mixHex(INK.sub, col, .5), .7 * gl * h); ctx.fillRect(x + 6, y - 9, 4 + 10 * hash01(i), 2); ctx.fillRect(x + 6, y - 14, 3 + 6 * hash01(i + 40), 2); }
  }
  const gp = o.gap ?? 0; if (gp > 0) { const [x, y] = stepXY(GAP7); ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = rgba(AMBER.lit, (.5 + .5 * Math.sin(t * 9)) * gp); ctx.lineWidth = 2; ctx.strokeRect(x, y - 2, stW - 2, stH + 7); ctx.restore(); }
}
function stairBg(ctx, t) { ground(ctx, t, { glow: [900, 560, 1100, .38], stars: 30 }); dawnWash(ctx, .24); ctx.fillStyle = rgba('#3a5cc0', .18); ctx.fillRect(-W, ST7.y0, W * 3, 2); }
const YB = { y: 812, w: 156, h: 46, x0: 640, gap: 20 }, ybX = (j) => YB.x0 + j * (YB.w + YB.gap) + YB.w / 2;   // the five year blocks under the stairs (07.08)
const DC = { y: 812, w: 24, h: 24, gap: 6, cx: 1080 }, dcX = (i) => DC.cx - (11 * DC.w + 10 * DC.gap) / 2 + i * (DC.w + DC.gap) + DC.w / 2;   // eleven day cells (07.12)
const CAM12 = [1080, 790, 1.5];   // the camera at the end of 07.12 (cells on screen at y 570)
const MON = [900, 250, 760, 428];   // the monitor of 07.07 (its screen shows the staircase frame scaled by 760/1920)
function yearsToDays(ctx, t, show, shrink, o = {}) {   // five year blocks → eleven day cells (k = shrink)
  if (show <= 0) return; const k = quartIO(clamp(shrink));
  for (let j = 0; j < 5; j++) { const u = rise(clamp(show * 1.8 - j * .18)); if (u <= 0) continue;
    const x = lerp(ybX(j), DC.cx + (j - 2) * 6, k), w = lerp(YB.w, 8, k), h = lerp(YB.h, 8, k), y = YB.y + (1 - u) * 30;
    ctx.save(); ctx.globalAlpha *= u * (1 - clamp((k - .7) / .3)); ctx.fillStyle = mixHex('#a9bde8', GOLD.lit, (o.lit ?? 0) * .6); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 6); ctx.fill(); ctx.restore(); }
  if (k > .55) for (let i = 0; i < 11; i++) { const kk = back(clamp((k - .55) / .45 * 1.3 - i * .025)); if (kk <= 0) continue; const s = clamp(kk);
    ctx.save(); ctx.globalAlpha *= clamp(kk * 2); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(dcX(i) - DC.w * s / 2, DC.y - DC.h * s / 2, DC.w * s, DC.h * s, 4); ctx.fill(); ctx.restore();
    halo(ctx, dcX(i), DC.y, 30, .35 * s, GOLD.base, GOLD.core); }
}
function deskRoom(ctx, t, o = {}) {   // Buzzard's desk (07.07): the monitor shows the staircase frame
  ground(ctx, t, { glow: [1240, 460, 900, .3], stars: 0 }); dawnWash(ctx, .24);
  const [mx, my, mw, mh] = MON; halo(ctx, mx + mw / 2, my + mh / 2, 760, .3, '#6f86d8', '#c9d6ff');
  ctx.fillStyle = '#0a0f2c'; ctx.fillRect(mx - 14, my - 14, mw + 28, mh + 28); ctx.fillRect(mx + mw / 2 - 16, my + mh + 14, 32, 740 - my - mh - 14); ctx.fillRect(mx + mw / 2 - 110, 728, 220, 12);
  ctx.save(); ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip(); ctx.translate(mx, my); ctx.scale(mw / W, mh / H); stairBg(ctx, t); stair(ctx, t, o.stair || {}); if (o.screen) o.screen(ctx); ctx.restore();
  ctx.fillStyle = lin(ctx, 0, 740, 0, 1080, [[0, '#141d4e'], [1, '#080c26']]); ctx.fillRect(-W, 740, W * 3, H); ctx.fillStyle = rgba('#7f93d6', .25); ctx.fillRect(-W, 740, W * 3, 3);   // desk
  ctx.fillStyle = '#0c1336'; ctx.fillRect(330, 736, 70, 6); ctx.strokeStyle = '#0c1336'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(366, 736); ctx.lineTo(400, 600); ctx.lineTo(470, 580); ctx.stroke();   // desk lamp
  halo(ctx, 470, 590, 230, .45, AMBER.base, AMBER.lit); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 590, 0, 740, [[0, rgba(AMBER.lit, .18)], [1, rgba(AMBER.lit, .02)]]); ctx.beginPath(); ctx.moveTo(450, 592); ctx.lineTo(490, 592); ctx.lineTo(600, 740); ctx.lineTo(380, 740); ctx.closePath(); ctx.fill(); ctx.restore();
}

// ======================================================================= PLACE 6 · the padlock (06.01–06.08)
export const PH = { x: 960, y: 560, h: 860 };            // the phone (k = 1: screen origin 760, 150)
export const BAR = [784, 214, 352, 56];                  // its address bar in design space (local 24, 64)
const LOCK = [812, 242];                          // the small lock symbol in the bar
const CAM61 = [960, 242 - 30 / 1.48, 1.48];       // 06.01 starts on the bar where 07.12 left the day cells (screen y 570)
export function street(ctx, t, o = {}) {   // a street at night behind the phone: blocks, warm windows, bokeh
  ground(ctx, t, { glow: [960, 420, 1100, .28], stars: 20 }); dawnWash(ctx, .28);
  const r = prng(6101); for (let i = 0; i < 16; i++) { const x = -300 + i * 170 + r() * 60, w = 120 + r() * 90, h = 260 + r() * 380; ctx.fillStyle = mixHex('#0c1540', '#18245c', r() * .6); ctx.fillRect(x, 820 - h, w, h + 400);
    for (let k = 0; k < 7; k++) if (r() < .5) { ctx.fillStyle = rgba(AMBER.lit, .25 + .25 * r()); ctx.fillRect(x + 14 + r() * (w - 34), 820 - h + 20 + r() * (h - 60), 12, 16); } }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const x = hash01(i * 3) * 2400 - 240, y = 560 + hash01(i * 5) * 420, rr = 18 + hash01(i * 7) * 40; ctx.fillStyle = rad(ctx, x + drift(t, 8, i), y, rr, [[0, rgba(i % 4 ? AMBER.base : '#8fa6ff', .16)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(x - rr + drift(t, 8, i), y - rr, rr * 2, rr * 2); } ctx.restore();
}
// the phone screen (local 400 × 820): o { lock 0..1, url 0..1, form 0..1, dots 0..1, chat 0..1, merge (the bar grows out of the cells) }
export function phoneUI(ctx, w, h, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, '#121b48'], [1, '#0b1236']]); ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(30, 26, 40, 6); ctx.fillRect(330, 26, 40, 6);
  uiBar(ctx, 24, 64, 352, 56, mixHex('#24306a', '#2c3a7c', .5), 1, 28); ctx.strokeStyle = rgba('#9fb3ff', .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(24, 64, 352, 56, 28); ctx.stroke();
  const lk = clamp(o.lock ?? 0); if (lk > 0) { const k = back(lk); halo(ctx, 52, 92, 40, .5 * lk * (.8 + .2 * Math.sin(t * 3)), GOLD.base, GOLD.core); ctx.save(); ctx.globalAlpha *= clamp(lk * 3); ctx.translate(52, 94); ctx.scale(.3 * k, .3 * k); ICON.lock(ctx, t, { col: GOLD.lit, lw: 8 }); ctx.restore(); }
  const ur = clamp(o.url ?? 0); if (ur > 0) { const segs = [[80, 70], [156, 110], [272, 64]]; segs.forEach(([x, ww], i) => { const k = clamp(ur * 3 - i); if (k > 0) uiBar(ctx, x, 86, ww * k, 12, rgba(P.cream, .55), 1, 6); }); }
  const fm = clamp(o.form ?? 0) * (1 - clamp(o.chat ?? 0)); if (fm > 0) { ctx.save(); ctx.globalAlpha *= fm; ctx.translate(-(1 - fm) * 60 - clamp(o.chat ?? 0) * 200, 0);
    uiBar(ctx, 60, 250, 280, 52, rgba('#2a3672', 1), 1, 12); uiBar(ctx, 80, 270, 120, 12, rgba(P.cream, .45), 1, 6);
    uiBar(ctx, 60, 326, 280, 52, rgba('#2a3672', 1), 1, 12); const nd = Math.floor(clamp(o.dots ?? 0) * 8.99); for (let i = 0; i < nd; i++) { ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(88 + i * 24, 352, 6, 0, 7); ctx.fill(); }
    uiBar(ctx, 60, 410, 280, 52, mixHex('#2c3a7c', GOLD.base, .6), 1, 26); ctx.restore(); }
  const ch = clamp(o.chat ?? 0); if (ch > 0) [[60, 240, 210, 0], [140, 330, 200, 1], [60, 420, 240, 0], [170, 510, 170, 1]].forEach(([x, y, ww, me], i) => { const k = expoOut(clamp(ch * 2.2 - i * .3)); if (k <= 0) return;
    ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 40); uiBar(ctx, x, y, ww, 62, me ? mixHex('#2c3a7c', AMBER.base, .45) : '#26326c', 1, 22); uiBar(ctx, x + 18, y + 18, ww * .6, 10, rgba(P.cream, .5), 1, 5); uiBar(ctx, x + 18, y + 36, ww * .4, 10, rgba(P.cream, .35), 1, 5); ctx.restore(); });
}
// the lattice of numbers behind the lock (06.04–06.06): digits on a grid, two cyan scanners, amber cracks, the redaction bars
// a warm street-light rim on the hand that holds the phone (the kit draws the hand dark; same transform as K.phone with rot 0)
export function handRim(ctx, t, a = 1) {
  const k = PH.h / 860, dw = 440 * k, dh = 860 * k; ctx.save(); ctx.translate(PH.x + drift(t, 3, 1), PH.y + drift(t, 4, 6)); ctx.rotate(drift(t, .006, 3));
  ctx.strokeStyle = rgba(AMBER.base, .55 * a); ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(-dw / 2 - 2 * k, dh * (-.02 + i * .095), 30 * k, 36 * k, 0, Math.PI * .62, Math.PI * 1.38); ctx.stroke(); }
  ctx.save(); ctx.translate(dw * .5, dh * .2); ctx.rotate(-.5); ctx.beginPath(); ctx.ellipse(-20 * k, 0, 120 * k, 44 * k, 0, Math.PI * 1.08, Math.PI * 1.85); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.ellipse(dw * .6, dh * .36, 110 * k, 130 * k, .3, Math.PI * 1.12, Math.PI * 1.75); ctx.stroke();
  ctx.restore();
}
const LAT = { x0: 160, y0: 110, x1: 1760, y1: 910, c: 40 };
const CRACKS = [[[560, 300], [610, 340], [596, 392], [660, 430], [648, 486]], [[1180, 520], [1236, 548], [1226, 604], [1290, 640], [1276, 700], [1330, 730]], [[860, 650], [908, 690], [896, 744], [952, 770]]];
function lattice(ctx, t, o = {}) {
  ground(ctx, t, { glow: [960, 500, 1100, .3], stars: 0 }); dawnWash(ctx, .28);
  ctx.fillStyle = rgba('#0a1030', .8); ctx.fillRect(LAT.x0 - 20, LAT.y0 - 20, LAT.x1 - LAT.x0 + 40, LAT.y1 - LAT.y0 + 40);
  ctx.strokeStyle = rgba('#8ea2e0', .25); ctx.lineWidth = 3; ctx.strokeRect(LAT.x0 - 20, LAT.y0 - 20, LAT.x1 - LAT.x0 + 40, LAT.y1 - LAT.y0 + 40);
  const sc = o.scan || [];
  for (let y = LAT.y0 + 20, r = 0; y < LAT.y1; y += LAT.c, r++) for (let x = LAT.x0 + 20, c = 0; x < LAT.x1; x += LAT.c, c++) {
    const h = hash01(r * 97 + c * 13), d = String(Math.floor(hash01(r * 31 + c * 7 + Math.floor(t * .7 + h * 5)) * 10));
    let b = .16 + .1 * Math.sin(t * 1.3 + h * 9); for (const [sx, sy, sr, sa] of sc) { const dd = Math.hypot(x - sx, y - sy); if (dd < sr) b += .5 * sa * (1 - dd / sr); }
    T(ctx, d, x, y + 6, { size: 17, weight: 600, col: rgba(b > .4 ? CYAN.core : STEEL.base, clamp(b)), align: 'center' });
  }
  const ck = clamp(o.cracks ?? 0); if (ck > 0) CRACKS.forEach((cr, i) => { const k = clamp(ck * 1.5 - i * .25); if (k <= 0) return; const n = cr.length - 1, m = k * n, pts = cr.slice(0, Math.floor(m) + 1);
    if (m < n) { const j = Math.floor(m), f = m - j; pts.push([lerp(cr[j][0], cr[j + 1][0], f), lerp(cr[j][1], cr[j + 1][1], f)]); } gpath(ctx, pts, AMBER.lit, 2.6, .95 * (1 - clamp(o.hide ?? 0) * 0), { gw: 5 }); });
  const rd = clamp(o.redact ?? 0); if (rd > 0) CRACKS.forEach((cr, i) => { const k = expoOut(clamp(rd * 1.6 - i * .28)); if (k <= 0) return; const xs = cr.map((p) => p[0]), ys = cr.map((p) => p[1]);
    const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 24, w = Math.max(...xs) - x0 + 30, hh = Math.max(...ys) - y0 + 24; ctx.fillStyle = '#03040d'; ctx.fillRect(x0, y0, w * k, hh); ctx.fillStyle = rgba('#7f93d6', .25); ctx.fillRect(x0, y0, w * k, 2); });
}
// the globe at night (06.07–06.08): continents faint, city specks, the network (steel → gold, node by node)
const GL = { x: 960, y: 560, r: 360 };
const NODES = (() => { const r = prng(6201), n = []; for (let i = 0; i < 46; i++) n.push([(r() - .5) * 2.4, r() * 6.283, r()]); return n; })();   // [lat, lon, order]
export function globeNode(i, t) { const [la, lo] = NODES[i], q = lo + t * .03, x = Math.cos(la) * Math.sin(q), z = Math.cos(la) * Math.cos(q), y = Math.sin(la) * .98;
  return [GL.x + x * GL.r, GL.y - y * GL.r, z]; }
const LINKS = (() => { const l = []; for (let i = 0; i < NODES.length; i++) for (let j = i + 1; j < NODES.length; j++) { const [a1, o1] = NODES[i], [a2, o2] = NODES[j], d = Math.acos(clamp(Math.sin(a1) * Math.sin(a2) + Math.cos(a1) * Math.cos(a2) * Math.cos(o1 - o2), -1, 1)); if (d < .52) l.push([i, j]); } return l; })();
function globe(ctx, t, o = {}) {
  ground(ctx, t, { glow: [GL.x, GL.y, 900, .24], stars: 70 }); dawnWash(ctx, .28);
  halo(ctx, GL.x, GL.y, GL.r * 1.25, .35, '#3550a8', '#9fb3ff');
  ctx.fillStyle = rad(ctx, GL.x - GL.r * .3, GL.y - GL.r * .35, GL.r * 1.3, [[0, '#18245e'], [1, '#070b26']]); ctx.beginPath(); ctx.arc(GL.x, GL.y, GL.r, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(GL.x, GL.y, GL.r, 0, 7); ctx.clip(); const rr = prng(6202);
  for (let i = 0; i < 900; i++) { const la = Math.asin(rr() * 2 - 1) * .9, lo = rr() * 6.283, land = Math.sin(lo * 2 + 1) * Math.cos(la * 3) + .4 * Math.sin(lo * 5 + la * 4) > .35; if (!land) continue;
    const q = lo + t * .03, z = Math.cos(la) * Math.cos(q); if (z < 0) continue; const x = GL.x + Math.cos(la) * Math.sin(q) * GL.r, y = GL.y - Math.sin(la) * .98 * GL.r;
    ctx.fillStyle = rgba(rr() < .3 ? AMBER.lit : '#2c3c86', (rr() < .3 ? .55 : .5) * z); ctx.fillRect(x, y, 2.2, 2.2); }
  ctx.restore();
  const sw = o.sw ?? (() => 0);
  for (const [i, j] of LINKS) { const [x1, y1, z1] = globeNode(i, t), [x2, y2, z2] = globeNode(j, t); if (z1 < -.05 || z2 < -.05) continue; const g = Math.min(sw(i), sw(j));
    ctx.strokeStyle = rgba(mixHex(STEEL.shade, GOLD.lit, g), (.35 + .4 * g) * clamp(Math.min(z1, z2) * 3 + .3)); ctx.lineWidth = 1.4 + g; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2 + (GL.x - (x1 + x2) / 2) * -.08, (y1 + y2) / 2 - 14, x2, y2); ctx.stroke(); }
  NODES.forEach((_, i) => { const [x, y, z] = globeNode(i, t); if (z < 0) return; const g = clamp(sw(i)), a = clamp(z * 3 + .2);
    if (g > 0) halo(ctx, x, y, 22, .6 * g * a, GOLD.base, GOLD.core); ctx.fillStyle = rgba(mixHex(STEEL.base, GOLD.core, g), a); ctx.beginPath(); ctx.arc(x, y, 4 + 2 * g, 0, 7); ctx.fill(); });
  ctx.strokeStyle = rgba('#9fb3ff', .3); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(GL.x, GL.y, GL.r, 0, 7); ctx.stroke();
}
// the timeline to the finish (06.08): ticks (years, no labels), the finish flag moves two ticks closer
const TLx = (i) => 300 + i * 160;
function finishFlag(ctx, x, y, t, u) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.strokeStyle = P.cream; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 86); ctx.stroke();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const wv = 3 * Math.sin(t * 4 + c); ctx.fillStyle = (r + c) % 2 ? GOLD.lit : '#141d50'; ctx.fillRect(x + c * 14, y - 86 + r * 14 + wv * c / 4, 14, 14); }
  halo(ctx, x + 28, y - 66, 70, .3, GOLD.base, GOLD.core); ctx.restore(); }
// ---------------------------------------------------------------- the gold nodes fly into the paper tower (06.08 → 05.01)
const TW = { x: 1250, w: 250, floor: 840, bh: 27 };
const TOWER = (() => { const r = prng(5101), b = []; let y = TW.floor; for (let i = 0; i < 160; i++) { const h = TW.bh * (.75 + .5 * r()); y -= h + 2; b.push([TW.x + (r() - .5) * 22, y + h / 2, TW.w * (.86 + .2 * r()), h, (r() - .5) * .05, r()]); } return b; })();   // [x, y, w, h, rot, seed]
function tower(ctx, t, o = {}) {   // o { n (blocks shown, from the floor; can be fractional), top (index of the gold "new treatment"), riffle(i), fp(i), cite 0..1 }
  const n = o.n ?? 22;
  for (let i = 0; i < Math.min(TOWER.length, Math.ceil(n)); i++) { const [x, y, w, h, rot, sd] = TOWER[i], k = clamp(n - i), drop = (1 - expoOut(k)) * -60;
    const rf = clamp(o.riffle ? o.riffle(i) : 0); ctx.save(); ctx.globalAlpha *= clamp(k * 2.5); ctx.translate(x, y + drop); ctx.rotate(rot);
    ctx.fillStyle = mixHex('#d8ccae', PAPER.lit, .4 + .3 * sd); ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = rgba('#8c8166', .55); for (let l = 1; l < 5; l++) ctx.fillRect(-w / 2, -h / 2 + l * h / 5, w, 1);   // page edges
    if (rf > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let p = 0; p < 4; p++) { const q = (t * 7 + p * .25 + sd) % 1; ctx.fillStyle = rgba(CYAN.core, .22 * rf * Math.sin(Math.PI * q)); ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(-w / 2 + w * q, -h / 2 - 16 * Math.sin(Math.PI * q)); ctx.lineTo(-w / 2 + w * q + 6, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.closePath(); ctx.fill(); } ctx.restore(); }
    const fp = clamp(o.fp ? o.fp(i) : 0); if (fp > 0) { halo(ctx, w * .3, 0, h * 1.1, .35 * fp, AMBER.base, AMBER.lit); fingerprint(ctx, w * .3, 0, h * .42, t, { u: fp, col: AMBER.shade, lw: 2, n: 5 }); }
    ctx.restore(); }
  const top = o.top ?? -1; if (top >= 0 && top < Math.ceil(n)) { const [x, y, w, h] = TOWER[top], g = clamp(o.gold ?? 1); halo(ctx, x, y, 160, .5 * g, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, g); ctx.fillRect(x - w / 2, y - h / 2, w, h);
    ctx.fillStyle = rgba(GOLD.deep, .8 * g); ctx.fillRect(x - 5, y - 9, 10, 18); ctx.fillRect(x - 9, y - 5, 18, 10); }
  const ct = clamp(o.cite ?? 0); if (ct > 0 && top >= 0) { const tg = [top - 3, top - 7, top - 10, top - 14, top - 17, top - 20].filter((j) => j >= 0); tg.forEach((j, q) => { const k = clamp(ct * 1.8 - q * .18); if (k <= 0) return;
    const [x0, y0, w0] = TOWER[top], [x1, y1, w1] = TOWER[j], side = q % 2 ? 1 : -1, sx = x0 + side * w0 / 2, ex = x1 + side * w1 / 2, cx = Math.max(sx, ex) * (side > 0 ? 1 : 0) + Math.min(sx, ex) * (side < 0 ? 1 : 0) + side * (40 + q * 14);
    const pts = []; for (let s = 0; s <= k + 1e-6; s += .05) { const u = Math.min(s, k), a1 = (1 - u) * (1 - u), b1 = 2 * u * (1 - u), c1 = u * u; pts.push([a1 * sx + b1 * cx + c1 * ex, a1 * y0 + b1 * (y0 + y1) / 2 + c1 * y1]); }
    gpath(ctx, pts, GOLD.lit, 2, .85, { gw: 3 }); if (k >= 1) halo(ctx, ex, y1, 16, .7, GOLD.base, GOLD.core); }); }
}
const netTower = (tB) => ({ k: 'fn', lead: .55, dur: 1.35, fn: (ctx, u, dA, dB, t) => {
  dB(ctx); const rr = lerp(1250, 0, quartIO(span(u, 0, .8)));
  if (rr > 1) { ctx.save(); ctx.beginPath(); ctx.arc(GL.x, GL.y, rr, 0, 7); ctx.clip(); dA(ctx); ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .5 * (1 - u)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(GL.x, GL.y, rr, 0, 7); ctx.stroke(); ctx.restore(); }
  const vis = NODES.map((_, i) => [i, globeNode(i, t)]).filter(([, p]) => p[2] > .1).slice(0, 22), prev = [];
  vis.forEach(([, [x0, y0]], j) => { const k = quartIO(span(u, .04 + j * .012, .72 + j * .012)), [bx, by, bw, bh, rot] = TOWER[j];
    const x = lerp(x0, bx, k) + Math.sin(k * Math.PI) * (j % 2 ? 60 : -60), y = lerp(y0, by, k), w = lerp(10, bw, k), h = lerp(10, bh, k);
    prev.push([x, y]); ctx.save(); ctx.translate(x, y); ctx.rotate(rot * k); halo(ctx, 0, 0, 30 * (1 - k) + 10, .5 * (1 - k * .7), GOLD.base, GOLD.core); ctx.fillStyle = mixHex(GOLD.core, mixHex('#d8ccae', PAPER.lit, .55), k); ctx.fillRect(-w / 2, -h / 2, w, h); ctx.restore(); });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .4 * Math.sin(Math.PI * u)); ctx.lineWidth = 1.6; ctx.beginPath(); prev.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
} });
function room5(ctx, t, o = {}) {   // the consulting room behind the doctor: wall, a window with night, the floor
  ctx.fillStyle = lin(ctx, 0, -2600, 0, 840, [[0, '#04061a'], [.75, '#0c1338'], [1, '#141d4e']]); ctx.fillRect(-W * 2, -3200, W * 5, 4040);
  ctx.fillStyle = lin(ctx, 0, 840, 0, 1300, [[0, '#0d1440'], [1, '#060a22']]); ctx.fillRect(-W * 2, 840, W * 5, 900); ctx.fillStyle = rgba('#3a5cc0', .25); ctx.fillRect(-W * 2, 839, W * 5, 2);
  ctx.fillStyle = '#081030'; ctx.fillRect(170, 300, 250, 330); ctx.fillStyle = lin(ctx, 0, 310, 0, 620, [[0, '#101a4c'], [1, mixHex('#1a2a66', AMBER.base, .18)]]); ctx.fillRect(182, 312, 226, 306);
  ctx.fillStyle = rgba('#081030', 1); ctx.fillRect(292, 312, 6, 306); ctx.fillRect(182, 462, 226, 6);
  dawnWash(ctx, .35);
}
function clouds(ctx, t, yC, a) {   // soft cloud bands (05.04): the tower disappears into them
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const r = prng(5131);
  for (let i = 0; i < 46; i++) { const x = r() * 2800 - 440 + (t * (8 + r() * 14)) % 400, y = yC + (r() - .5) * 640, rx = 200 + r() * 320, ry = 50 + r() * 80;
    ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = rad(ctx, 0, 0, rx, [[0, rgba('#7383c6', .62)], [.6, rgba('#56659f', .3)], [1, rgba('#4a5a9c', 0)]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// the paper mill (05.07): a press stamping the same fingerprint into sheet after sheet on a belt
const BELT = { y: 700, v: 150, sp: 230, press: 960 };
const sheetX = (i, t) => ((t * BELT.v + i * BELT.sp) % (BELT.sp * 11)) - 300;
function mill(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#070a22'], [1, '#121a48']]); ctx.fillRect(-W, -H, W * 3, H * 3); dawnWash(ctx, .35);
  for (let i = 0; i < 6; i++) { const x = 120 + i * 330; ctx.fillStyle = '#0a1030'; ctx.fillRect(x, 0, 26, 520); halo(ctx, x + 140, 180, 260, .14, AMBER.base, AMBER.lit); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 150, 0, 620, [[0, rgba(AMBER.lit, .09)], [1, rgba(AMBER.lit, 0)]]); ctx.beginPath(); ctx.moveTo(x + 120, 150); ctx.lineTo(x + 160, 150); ctx.lineTo(x + 260, 620); ctx.lineTo(x + 20, 620); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = rgba('#3a4a8c', .4); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-100, 120); ctx.lineTo(2100, 120); ctx.moveTo(-100, 160); ctx.lineTo(2100, 160); ctx.stroke();
  ctx.fillStyle = '#0d1440'; ctx.fillRect(-100, BELT.y + 46, 2200, 60); ctx.fillStyle = '#1b2660'; ctx.fillRect(-100, BELT.y + 40, 2200, 10);   // belt
  for (let x = -100 + (t * BELT.v) % 60; x < 2100; x += 60) { ctx.fillStyle = rgba('#2c3a7c', .8); ctx.fillRect(x, BELT.y + 54, 30, 3); }
  const ph = (t * BELT.v / BELT.sp) % 1, hit = Math.pow(Math.sin(Math.PI * ph), 8), press = BELT.press;
  for (let i = 0; i < 11; i++) { const x = sheetX(i, t); if (x < -200 || x > 2100) continue; const stamped = x > press - 4; paperTop(ctx, x, BELT.y, 150, 84, t, { fp: stamped ? 1 : 0 }); }
  const hy = lerp(BELT.y - 260, BELT.y - 70, hit); ctx.fillStyle = '#0b1236'; ctx.fillRect(press - 150, 140, 300, 220); ctx.fillStyle = '#161f56'; ctx.fillRect(press - 26, 360, 52, hy - 360); ctx.fillStyle = '#20296a'; ctx.fillRect(press - 90, hy, 180, 40);
  ctx.fillStyle = rgba(AMBER.base, .5 + .4 * hit); ctx.fillRect(press - 90, hy + 36, 180, 4); halo(ctx, press, BELT.y, 160, .35 * hit, AMBER.base, AMBER.lit);
}
function paperTop(ctx, x, y, w, h, t, o = {}) {   // a sheet lying on the belt (slight perspective), the stamped fingerprint
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = rgba('#000', .3); ctx.beginPath(); ctx.moveTo(-w / 2 + 12, 8 + h / 2); ctx.lineTo(w / 2 + 12, 8 + h / 2); ctx.lineTo(w / 2 + 2 - 14, 8 - h / 2); ctx.lineTo(-w / 2 + 2 + 14, 8 - h / 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, PAPER.body], [1, PAPER.lit]]); ctx.beginPath(); ctx.moveTo(-w / 2, h / 2); ctx.lineTo(w / 2, h / 2); ctx.lineTo(w / 2 - 14, -h / 2); ctx.lineTo(-w / 2 + 14, -h / 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAPER.ink2, .45); for (let l = 0; l < 4; l++) ctx.fillRect(-w * .32, -h * .3 + l * h * .17, w * (l ? .5 : .3), 2);
  if ((o.fp ?? 0) > 0) { ctx.save(); ctx.scale(1, .62); fingerprint(ctx, w * .22, 4, h * .4, t, { u: o.fp, col: AMBER.base, lw: 2, n: 6 }); ctx.restore(); }
  ctx.restore();
}
// probability bar (05.09): a vertical gauge, amber fill, no number
function likelyBar(ctx, x, y0, y1, u, t) { if (u <= 0) return; const k = expoOut(clamp(u)), fill = .72 * k + .01 * Math.sin(t * 2.2);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.fillStyle = rgba('#0a1030', .8); ctx.beginPath(); ctx.roundRect(x - 26, y0, 52, y1 - y0, 26); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 2; ctx.stroke();
  const yf = lerp(y1 - 10, y0 + 10, fill); ctx.save(); ctx.beginPath(); ctx.roundRect(x - 18, y0 + 8, 36, y1 - y0 - 16, 18); ctx.clip(); ctx.fillStyle = lin(ctx, 0, y1, 0, y0, [[0, AMBER.shade], [1, AMBER.lit]]); ctx.fillRect(x - 18, yf, 36, y1 - yf); ctx.restore();
  for (let i = 1; i < 10; i++) { const yy = lerp(y1, y0, i / 10); ctx.fillStyle = rgba(P.cream, i === 5 ? .5 : .25); ctx.fillRect(x + 30, yy - 1, i === 5 ? 16 : 9, 2); }
  halo(ctx, x, yf, 60, .4, AMBER.base, AMBER.lit); ctx.restore(); }
// the three journals and the reviewer (05.10)
const JR = [[250, '#3b4c92'], [400, '#5b4a86'], [550, '#2f6a8c']];
function journal(ctx, x, y, h, col, u, t) { if (u <= 0) return; const k = expoOut(clamp(u)), w = h * .72; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - k) * 60);
  ctx.fillStyle = rgba('#000', .35); ctx.fillRect(-w / 2 + 10, -h + 12, w, h); ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, mixHex(col, '#000', .3)], [1, col]]); ctx.fillRect(-w / 2, -h, w, h);
  ctx.fillStyle = rgba(P.cream, .75); ctx.fillRect(-w / 2 + 16, -h + 22, w - 32, 10); ctx.fillStyle = rgba(P.cream, .35); ctx.fillRect(-w / 2 + 16, -h + 44, w * .5, 6); ctx.fillRect(-w / 2 + 16, -h * .45, w - 32, h * .28);
  ctx.fillStyle = rgba('#000', .3); ctx.fillRect(-w / 2, -h, 8, h); ctx.restore(); }
const TRK = { y: 640, x0: 620, gate: 1060, x1: 1420 };
// the grid of 100 papers (05.11–05.12)
const G100 = { cols: 10, c: 50, g: 12, x: 960 - (10 * 50 + 9 * 12) / 2 + 25, y: 220 };
const g100 = (i) => [G100.x + (i % 10) * (G100.c + G100.g), G100.y + Math.floor(i / 10) * (G100.c * 1.25 + G100.g)];
const MARK1 = 37;   // the one paper in a hundred (05.11)
const MARK6 = (() => { const r = prng(5161), s = new Set([MARK1]); while (s.size < 17) s.add(Math.floor(r() * 100)); return [...s]; })();   // ≈ one in six (05.12)
const MILLS = (() => { const r = prng(5162), m = [[], [], []]; MARK6.forEach((i) => { const [x] = g100(i); m[x < 860 ? 0 : x < 1060 ? 1 : 2].push(i); }); return m; })();

// =======================================================================
export default function (Tm, R) {
  const has = (id) => R[id] != null;
  const nodeWin = (() => { const t0 = has('06.07') ? R['06.07'] : 0; let best = 0, bz = -9; NODES.forEach((_, i) => { const [x, y, z] = globeNode(i, t0); if (z > bz && Math.abs(x - GL.x) < 160 && Math.abs(y - GL.y) < 160) { bz = z; best = i; } });
    const [x, y] = globeNode(best, t0); return [x - 24, y - 13.5, 48, 27]; })();
  const sheetWin = (() => { const t0 = has('05.07') ? R['05.07'] : 0; let best = 0, bd = 1e9; for (let i = 0; i < 11; i++) { const d = Math.abs(sheetX(i, t0) - 1240); if (d < bd) { bd = d; best = i; } } const x = sheetX(best, t0); return [x - 75, BELT.y - 42, 150, 84]; })();
  const trkPaper = (i, t) => { const x = ((t * 130 + i * 190) % 1140) + TRK.x0 - 340; return x; };
  const trkWin = (() => { const t0 = has('05.10') ? R['05.10'] : 0; let best = 0, bd = 1e9; for (let i = 0; i < 6; i++) { const d = Math.abs(trkPaper(i, t0) - 820); if (d < bd) { bd = d; best = i; } } const x = trkPaper(best, t0); return [x - 40, TRK.y - 52, 80, 104]; })();
  return [
    // ------------------------------------------------------------------------------------------------ PLACE 8
    // 08.01 B's proof lines bend into isobars around a low offshore; the coast draws itself, the towns light up; on "storm season" the
    // cloud spiral winds in at the low. The camera drifts toward one town light on the coast (the iris into the shore)
    shot({ id: '08.01', type: 'M', push: .02, c0: [960, 540, 1], cam: [[['08.01', .5], 1000, 545, 1.1, 3.0]],
      bg: (ctx, t, s) => {
        coastMap(ctx, t, { land: on(t, s, ['08.01', .35], 1.7), towns: on(t, s, ['08.01', .9], 1.6) });
        vortex(ctx, LOW[0], LOW[1], 230, t, on(t, s, ['storm season', -.35], 1.9));
        isobars(ctx, t, (i) => quartIO(span(t, s.a + .25 + .12 * Math.abs(ISO[i] - 540) / 46, s.a + 1.95 + .12 * Math.abs(ISO[i] - 540) / 46)), { ca: .55 });
        dawnWash(ctx, .2);
      },
      els: [PN('08.01', 8, 330, 330)],
      out: IRIS(TOWNS[HOME][0], TOWNS[HOME][1], 14, { lead: .5, dur: 1.15 }) }),
    // 08.02 the house by the water: you on the porch look up at the sky; the storm wall on the horizon; on "one day" a gold day arc draws
    // across the sky (the sun's path: what one day is worth). The camera pulls back to the whole arc; the arc's feet stand on the horizon
    shot({ id: '08.02', type: 'S', push: 0, c0: [790, 560, 1.2], cam: [['08.02', 840, 555, 1.14, 2.2], ['one day', 960, 540, 1, 1.4]],
      bg: (ctx, t) => shore(ctx, t, { you: 1, dawn: .2 }),
      els: [FN('one day', (ctx, t, u, s) => { const k = sineIO(clamp((t - at(s, 'one day') + .1) / 1.5)), xe = lerp(ARC.x0, ARC.x1, k), pts = [];
        for (let x = ARC.x0; x <= xe + .1; x += 8) pts.push([Math.min(x, xe), arcY(Math.min(x, xe))]); gpath(ctx, pts, GOLD.lit, 3, .9, { gw: 4 });
        halo(ctx, xe, arcY(xe), 46 * (1 - .4 * k * k), .8, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(xe, arcY(xe), 7, 0, 7); ctx.fill(); }, { d: .01 })],
      out: lineOpen(HZY, { lead: .35, dur: 1.0 }) }),
    // 08.03 the day arc flattens onto the horizon line: the forecast bar, seven day cells; the storm at its right end; the machine (cyan
    // disc) moves the amber warning one day earlier ("extra day"): the gained cell fills gold, +1 DAY
    shot({ id: '08.03', type: 'E', push: .02, cam: [[['extra day', .3], 1150, 560, 1.16, 1.8]],
      bg: nightC([1000, 520, 1000, .38], { dawn: .2, stars: 30 }),
      els: [FN(['08.03', -1.6], (ctx, t, u, s) => {
        const fl = quartIO(span(t, s.a + .3, s.a + 1.25)), pts = []; for (let x = FB.x0; x <= FB.x1; x += 8) pts.push([x, lerp(arcY(x), FB.y + FB.h / 2, fl)]); gpath(ctx, pts, GOLD.lit, 3, .9 - .35 * fl, { gw: 4 });
        for (let i = 0; i < FB.n; i++) { const k = expoOut(span(t, s.a + 1.0 + i * .06, s.a + 1.7 + i * .06)); if (k <= 0) continue; const x = fbX(i) + 4, w = fbX(i + 1) - fbX(i) - 8, h = FB.h * k;
          ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.strokeRect(x, FB.y + FB.h / 2 - h, w, h); ctx.fillStyle = rgba('#18235c', .6); ctx.fillRect(x + 1, FB.y + FB.h / 2 - h + 1, w - 2, h - 2); }
        const gc = on(t, s, ['extra day', .25], .8); if (gc > 0) { const x = fbX(5) + 4, w = fbX(6) - fbX(5) - 8; halo(ctx, x + w / 2, FB.y, 150, .5 * gc, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, .9 * gc); ctx.fillRect(x + 1, FB.y - FB.h / 2 + 1 + FB.h * (1 - gc), w - 2, FB.h * gc - 2); }
        const sk = on(t, s, ['08.03', 1.2], 1.0); if (sk > 0) { ctx.save(); ctx.strokeStyle = rgba('#8ea2e0', .1 * sk); ctx.lineWidth = 1.5; for (let k = 1; k <= 4; k++) { ctx.beginPath(); ctx.ellipse(FB.x1 - 30, FB.y - 120, 70 + k * 48 + 4 * Math.sin(t * .8 + k), (70 + k * 48) * .86, .2, 0, 7); ctx.stroke(); } ctx.restore(); ctx.save(); ctx.globalAlpha *= .55 + .45 * on(t, s, 'hurricane', .6); vortex(ctx, FB.x1 - 30, FB.y - 120, 80, t, sk); ctx.restore();
          ctx.save(); ctx.setLineDash([6, 8]); ctx.strokeStyle = rgba(P.cream, .4 * sk); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(FB.x1 - 30, FB.y - 60); ctx.lineTo(FB.x1 - 30, FB.y - FB.h / 2); ctx.stroke(); ctx.restore(); }
        const mv = quartIO(on(t, s, ['extra day', -.05], .75)); warnMark(ctx, lerp(fbX(6), fbX(5), mv), FB.y, on(t, s, ['08.03', 1.6], .6), t, { glow: 1 + on(t, s, 'warning', .5) });
        const dk = on(t, s, 'weather model', .7); disc(ctx, 560, 330, 34, t, { a: dk, think: .5 + .5 * on(t, s, 'extra day', .4) });
        const bm = live(t, s, ['extra day', -.3], ['extra day', .9], .3); if (bm > 0) { const tx = lerp(fbX(6), fbX(5), mv); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .55 * bm); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(560, 364); ctx.quadraticCurveTo(tx - 200, 300, tx, FB.y - FB.h / 2 - 150); ctx.stroke(); ctx.restore(); }
        lab(ctx, '+1 DAY', (fbX(5) + fbX(6)) / 2, FB.y + FB.h / 2 + 58, on(t, s, ['extra day', .35], .7), { size: 34 });
      }, { d: .01 })],
      out: IRIS((fbX(5) + fbX(6)) / 2, FB.y, 54, { lead: .45, dur: 1.05 }) }),
    // 08.04 one day is enough: the 24-h ring in the night sky over the house fills a third with each beat: boards slam onto the windows ·
    // the fuel gauge swings to full · the family (amber, in the car) drives off, away from the sea
    shot({ id: '08.04', type: 'S', push: 0, c0: [960, 540, 1], cam: [['08.04', 960, 520, 1.04, 4.0]],
      bg: (ctx, t, s) => { shore(ctx, t, { boards: on(t, s, ['board up', -.15], .8), dawn: .2, wind: 1.3, stormX: 980, stormTop: 330 });
        const dr = expoIn(span(t, at(s, 'family out') + .15, at(s, 'family out') + 1.3)), cx = lerp(1120, -420, dr);
        ctx.fillStyle = '#0d1542'; ctx.fillRect(-W, 806, W * 3, 22); ctx.strokeStyle = rgba('#5d70b8', .25); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-W, 806); ctx.lineTo(W * 2, 806); ctx.stroke();   // the road behind the dune
        familyCar(ctx, cx, 812, 1.35, t, { dir: -1, fam: on(t, s, ['family out', -.8], .5) });
        const g = on(t, s, ['fill the car', -.1], .5) * (1 - on(t, s, ['family out', .1], .4)); if (g > 0) { const gx = 1120, gy = 640, nd = lerp(-2.4, -.7, quartIO(on(t, s, ['fill the car', .1], .9)));
          ctx.save(); ctx.globalAlpha *= g; ctx.fillStyle = rgba('#0a1030', .88); ctx.beginPath(); ctx.arc(gx, gy, 60, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2.5; ctx.stroke();
          for (let i = 0; i <= 6; i++) { const q = lerp(-2.4, -.7, i / 6); ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx + Math.cos(q) * 52, gy + Math.sin(q) * 52); ctx.lineTo(gx + Math.cos(q) * 44, gy + Math.sin(q) * 44); ctx.stroke(); }
          const arc = []; for (let q = -2.4; q <= nd + 1e-6; q += .05) arc.push([gx + Math.cos(q) * 40, gy + Math.sin(q) * 40]); gpath(ctx, arc, GOLD.lit, 6, .9, { gw: 3 });
          ctx.strokeStyle = P.cream; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(nd) * 38, gy + Math.sin(nd) * 38); ctx.stroke(); ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(gx, gy, 6, 0, 7); ctx.fill();
          ctx.save(); ctx.translate(gx - 4, gy + 22); ctx.scale(.16, .16); ctx.fillStyle = rgba(P.cream, .6); ctx.fillRect(-30, -50, 60, 90); ctx.fillRect(30, -30, 24, 10); ctx.restore(); ctx.restore(); }
        const f = (k) => quartIO(clamp(k)); dayRing(ctx, ...RING, t, (f(on(t, s, 'board up', .6)) + f(on(t, s, 'fill the car', .6)) + f(on(t, s, 'family out', .6))) / 3); },
      out: circOpen(RING[0], RING[1], RING[2], { cam: [960, 520, 1.04] }) }),
    // 08.05 the ring clones into seven discs: one week over the same patch of sea. Day 1: the machine pins a cyan flag on empty water
    // ("flagged") · a gold arc spans the week · by day 7 the storm has formed on that very spot ("formed")
    shot({ id: '08.05', type: 'E', push: .02, bg: nightC([960, 520, 1100, .34], { dawn: .2, stars: 40 }),
      els: [FN(['08.05', -1.6], (ctx, t, u, s) => {
        const wk = on(t, s, 'full week', 1.4);
        for (let i = 6; i >= 0; i--) { const k = quartIO(span(t, s.a - .15 + Math.abs(i - 3) * .07, s.a + .85 + Math.abs(i - 3) * .07)), [tx, ty] = WK(i);
          seaDisc(ctx, lerp(RING[0], tx, k), lerp(RING[1] + 20 * (1 - k), ty, k), lerp(RING[2] * 1.04, 100, k), t, { cloud: i > 0 && i < 6 ? clamp(wk * 1.4 - (6 - i) * .12) * i / 6 : 0, storm: i === 6 ? on(t, s, ['formed', -.45], 1.4) : 0,
            flag: i === 0 ? on(t, s, ['flagged', -.1], .7) : 0, rim: .4 + .4 * clamp(wk * 2 - i * .2), rimCol: mixHex(P.cream, GOLD.lit, clamp(wk * 2 - i * .2)) }); }
        if (wk > 0) { const pts = []; for (let x = WK(0)[0]; x <= lerp(WK(0)[0], WK(6)[0], wk) + .1; x += 8) pts.push([x, 520 - 142 - 40 * Math.sin(Math.PI * (x - WK(0)[0]) / (WK(6)[0] - WK(0)[0]))]); gpath(ctx, pts, GOLD.lit, 3, .85, { gw: 4 });
          for (const i of [0, 6]) { ctx.strokeStyle = rgba(GOLD.lit, .7 * wk); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(WK(i)[0], 520 - 136); ctx.lineTo(WK(i)[0], 520 - 106); ctx.stroke(); } }
      }, { d: .01 })],
      out: IRIS(WK(0)[0], WK(0)[1], 100, { lead: .5, dur: 1.15 }) }),
    // 08.06 inside day 1: the empty sea and the cyan flag; the machine's prediction appears as loose dots in four spiral arms ("hurricane")
    // and joins into one gold spiral (the wow: it saw a storm that did not exist yet); it turns slowly
    shot({ id: '08.06', type: 'E', push: 0, c0: [960, 540, 1.22], cam: [[['08.06', .15], 960, 540, 1, 2.1]],
      bg: (ctx, t) => { seaMap(ctx, t); dawnWash(ctx, .2); },
      els: [FN(['08.06', -1.6], (ctx, t, u, s) => {
        const so = sineIO(clamp((t - at(s, 'exist yet') + .15) / 1.1)); if (so > .6) halo(ctx, 960, 540, 520 * so, .3 * (1 - (so - .6) / .4 * .6), GOLD.base, GOLD.core);
        goldSpiral(ctx, 960, 540, t, { dots: on(t, s, ['hurricane', -.25], 1.3), solid: so, w: 6.5, gw: 5 });
        seaFlag(ctx, 960, 540, 86, t, 1);
        const pr = live(t, s, ['exist yet', .5], ['exist yet', 2.2], .2); if (pr > 0) { const q = clamp((t - at(s, 'exist yet') - .5) / 1.2); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.core, .5 * (1 - q)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(960, 540, 60 + 400 * expoOut(q), 0, 7); ctx.stroke(); ctx.restore(); }
      }, { d: .01 })],
      out: circOpen(960, 540, SPR, { lead: .45, dur: 1.05 }) }),
    // ------------------------------------------------------------------------------------------------ PLACE 7
    // 07.01 the gold spiral lies down on a ring, the ring splits into five year blocks and unrolls into a row on the planning board;
    // on "five years" the blocks light one after another
    shot({ id: '07.01', type: 'M', push: .02, bg: board,
      els: [FN(['07.01', -1.6], (ctx, t, u, s) => yearRing(ctx, t, quartIO(span(t, s.a + .05, s.a + .95)), quartIO(span(t, s.a + .85, s.a + 1.5)), quartIO(span(t, s.a + 1.45, s.a + 2.55)),
        (j) => on(t, s, ['five years', -.1 + j * .16], .45)), { d: .01 }), PN('07.01', 7, 300, 420)],
      out: lineOpen(BLK.y, { lead: .35, dur: 1.0 }) }),
    // 07.02 the five years shrink to the right end of a long bar on the floor line: Fermat's equation rises; on "took humanity" the bar runs
    // back three and a half centuries and a generation of amber figures stands up wherever it passes; on "to prove" the equation lands
    // on a proof page (the page 07.03 opens with, same place, same camera), the bar becomes the seminar floor
    shot({ id: '07.02', type: 'E', push: 0, c0: [960, 540, 1], cam: [[['took', -.1], 960, 556, .94, 1.6], [['to prove', -.7], 960, 540, 1, 1.2]],
      bg: nightC([960, 420, 1000, .4], { dawn: .24, stars: 50 }),
      els: [FN(['07.02', -1.6], (ctx, t, u, s) => {
        const BX0 = 1690, BY = 830, BL = 230, k = quartIO(span(t, s.a + .25, s.a + 1.35)), bl = sineIO(span(t, at(s, 'took') - .1, at(s, 'centuries') + .6)), tip = lerp(BX0, BL, bl);
        ctx.fillStyle = rgba('#3a5cc0', .2); ctx.fillRect(-W, BY, W * 3, 2);
        if (bl > 0) { ctx.fillStyle = lin(ctx, tip, 0, BX0, 0, [[0, rgba(GOLD.lit, .9)], [1, rgba(P.cream, .7)]]); ctx.fillRect(tip, BY - 4, BX0 - tip, 8);
          for (let i = 1; i <= 7; i++) { const x = BX0 - i * (BX0 - BL) / 7; if (x > tip) { ctx.fillStyle = rgba(P.cream, .55); ctx.fillRect(x - 1.5, BY - 16, 3, 32); } }
          halo(ctx, tip, BY, 60, .7, GOLD.base, GOLD.core); }
        for (let i = 1; i <= 7; i++) { const x = BX0 - i * (BX0 - BL) / 7 - 34, a = clamp((x + 60 - tip) / 140); if (a <= 0) continue;   // a generation stands up where the bar passes
          amberP(ctx, x, BY - 4 + (1 - rise(a)) * 14, 122 + 12 * hash01(i * 5), { pose: 'look', dir: i % 3 === 0 ? -1 : 1, look: .35 + .1 * Math.sin(t * .7 + i), a: a * (1 - on(t, s, ['to prove', .3], .6) * .35), glow: .7 }); }
        for (let j = 0; j < 5; j++) { const x0 = blkX(j) - BLK.w / 2, xe = BX0 - 22 + j * 4.4, w = lerp(BLK.w, 4.4, k), h = lerp(BLK.h, 20, k), x = lerp(x0, xe, k), y = lerp(BLK.y, BY, k) - h / 2;
          ctx.fillStyle = mixHex(mixHex('#c9d6f6', GOLD.lit, .55), GOLD.lit, k); ctx.beginPath(); ctx.roundRect(x, y, w, h, 4 * (1 - k) + 1); ctx.fill(); }
        if (k > .9) halo(ctx, BX0 - 11, BY, 44, .55, GOLD.base, GOLD.core);
        const pg = quartIO(span(t, at(s, 'to prove') - .05, at(s, 'to prove') + .85)), PX = 760, PY = 520, PW = 460, PHh = 620;
        if (pg > 0) { const sc = lerp(.22, 1, pg), cx = lerp(960, PX, pg), cy = lerp(350 + PHh * .5 * .22 - 92 * .22, PY, pg);
          ctx.save(); ctx.globalAlpha *= clamp(pg * 3); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.fillStyle = rgba('#000', .3); ctx.fillRect(-PW / 2 + 12, -PHh / 2 + 14, PW, PHh);
          ctx.fillStyle = lin(ctx, 0, -PHh / 2, 0, PHh / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-PW / 2, -PHh / 2, PW, PHh);
          for (let l = 0; l < 13; l++) { const kl = clamp(pg * 2.2 - 1 - l * .06); if (kl > 0) { ctx.fillStyle = rgba(PAPER.ink2, .5 * kl); ctx.fillRect(-PW * .38, -PHh / 2 + 150 + l * 34, PW * (.5 + .26 * hash01(l * 3)) * kl, 3); } } ctx.restore(); }
        const eu = on(t, s, ['07.02', .1], 1.3), ex = lerp(960, PX, pg), ey = lerp(350, PY - PHh / 2 + 92, pg), es = lerp(150, 56, pg);
        if (eu > 0 && pg < .05) halo(ctx, 960, 320, 420, .16 * eu, GOLD.base, GOLD.core);
        fermat(ctx, ex, ey, es, eu, { ink: clamp(pg * 1.6 - .3) });
        lab(ctx, '3½ CENTURIES', 960, 618, on(t, s, ['three', .35], .8) * (1 - on(t, s, ['to prove', -.1], .5)), { size: 36 });
      }, { d: .01 })],
      out: lineOpen(830, { lead: .35, dur: 1.0, up: .75 }) }),
    // 07.03 the seminar: the proof page, a row of experts (amber) nod, one amber check each · 07.04 the page runs through the machine's
    // gate: a cyan check, the experts fade ("nobody's word") · 07.05 the page unfolds into a staircase of tiny steps ("every step"),
    // each step gets its mark ("spelled out") · 07.06 one step is missing; the camera pushes in; it is filled ("skipped")
    shot({ id: '07.03', type: 'M', push: 0, c0: [960, 540, 1], cam: [[['computer-checked', .1], 1110, 540, 1, 1.7], ['07.05', 960, 540, 1, 1.4], ['07.06', stepXY(GAP7)[0] + 18, stepXY(GAP7)[1] + 20, 1.9, .8], [['skipped', .25], 960, 540, 1, .75]],
      bg: (ctx, t, s) => { ground(ctx, t, { glow: [800, 420, 1000, .34], stars: 0 }); dawnWash(ctx, .24);
        const bd = 1 - on(t, s, '07.05', .8); if (bd > 0) { ctx.save(); ctx.globalAlpha *= bd; ctx.fillStyle = '#0d1640'; ctx.fillRect(140, 120, 1640, 260); ctx.strokeStyle = rgba('#8ea2e0', .2); ctx.lineWidth = 3; ctx.strokeRect(140, 120, 1640, 260);
          ctx.strokeStyle = rgba(P.cream, .12); ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(200 + i * 300, 190 + 30 * hash01(i)); ctx.bezierCurveTo(260 + i * 300, 160, 330 + i * 300, 250, 420 + i * 300, 210); ctx.stroke(); } ctx.restore(); }
        ctx.fillStyle = rgba('#3a5cc0', .2); ctx.fillRect(-W, 830, W * 3, 2); },
      els: [FN(['07.03', -1.6], (ctx, t, u, s) => {
        const pass = quartIO(on(t, s, ['computer-checked', .2], 1.5)), unf = span(t, at(s, '07.05') + .1, at(s, '07.05') + 1.6), px = lerp(760, 1400, pass), pw = 460, ph = 620, py = 520;
        const fade = 1 - on(t, s, ["nobody's word", -.1], .9);
        for (let i = 0; i < 4; i++) { const x = 150 + i * 120, nod = Math.sin(Math.PI * clamp((t - at(s, 'experts') - i * .2) / .45)) * 7;
          amberP(ctx, x, 830 + nod * .3, 230, { dir: 1, look: .12 - nod * .02, a: fade * on(t, s, ['07.03', -.2 + i * .1], .6) });
          checkG(ctx, x, 560, 34, on(t, s, ['experts', .15 + i * .2], .4) * fade, AMBER.lit, AMBER.base); }
        checkGate(ctx, 1110, 250, 830, 300, t, { u: on(t, s, '07.04', .7) * (1 - on(t, s, ['07.05', .6], .8)), scan: live(t, s, ['07.04', .3], ['07.05', .2], .3) });
        const st = (i) => { if (i === GAP7) return clamp((t - at(s, 'skipped') + .05) / .3); return clamp((unf * 1.55 - i / ST7.n * .55) * 1.4 - .25); };
        if (unf < 1) { ctx.save(); ctx.globalAlpha *= 1 - clamp(unf * 1.4); ctx.fillStyle = rgba('#000', .3); ctx.fillRect(px - pw / 2 + 12, py - ph / 2 + 14, pw, ph); ctx.fillStyle = lin(ctx, 0, py - ph / 2, 0, py + ph / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(px - pw / 2, py - ph / 2, pw, ph);
          fermat(ctx, px, py - ph / 2 + 92, 56, 1, { ink: 1 }); for (let l = 0; l < 13; l++) { ctx.fillStyle = rgba(PAPER.ink2, .5); ctx.fillRect(px - pw * .38, py - ph / 2 + 150 + l * 34, pw * (.5 + .26 * hash01(l * 3)), 3); }
          checkG(ctx, px + pw / 2 - 64, py - ph / 2 + 64, 44, clamp((px - 1180) / 70)); ctx.restore(); }
        if (unf > 0) { for (let i = 0; i < ST7.n; i++) { if (i === GAP7) continue; const k = quartIO(clamp(unf * 1.55 - i / ST7.n * .55)), [sx, sy] = stepXY(i), fx = px - pw / 2 + 20, fy = py - ph / 2 + 30 + i * (ph - 60) / ST7.n;
            if (k <= 0 || k >= 1) continue; const x = lerp(fx, sx, k), y = lerp(fy, sy, k) - Math.sin(Math.PI * k) * 60; ctx.save(); ctx.translate(x, y); ctx.rotate((1 - k) * .3); ctx.fillStyle = mixHex(PAPER.lit, P.cream, k); ctx.fillRect(0, 0, lerp(pw - 40, stW - 2, k), lerp(8, 5, k)); ctx.restore(); }
          stair(ctx, t, { have: (i) => (st(i) >= 1 || i === GAP7 ? st(i) : 0), glyph: on(t, s, ['spelled out', -.2], 1.1), gap: on(t, s, '07.06', .3) * (1 - clamp((t - at(s, 'skipped')) / .3)),
            gold: (i) => (i === GAP7 ? live(t, s, 'skipped', ['skipped', .5], .15) : 0) }); }
      }, { d: .01 })],
      out: PULL(MON, { lead: .5, dur: 1.15 }) }),
    // 07.07 the staircase was on a monitor: Kevin Buzzard (amber) at his desk; the staircase is rebuilt step by step ("rebuild"), the machine
    // ticks every single step (tiny cyan checks along the treads)
    shot({ id: '07.07', type: 'M', push: 0, c0: [960, 540, 1], cam: [[['07.07', 1.3], 1080, 480, 1.08, 5.0]],
      bg: (ctx, t, s) => deskRoom(ctx, t, { stair: { cyan: (i) => live(t, s, ['rebuild', i * .045], ['rebuild', i * .045 + .5], .2), gold: () => 0 },
        screen: (c) => { const ck = on(t, s, ['every single step', -.3], 1.0); if (ck > 0) for (let i = 0; i < ST7.n; i += 1) { const k = clamp(ck * 1.6 - i / ST7.n * .6); if (k > 0) { const [x, y] = stepXY(i); uiCheck(c, x + stW / 2, y - 16, 16, CYAN.core, k); } } } }),
      els: [FN(['07.07', -1.6], (ctx, t) => amberP(ctx, 640, 960, 400, { dir: 1, look: .22, light: 1 }), { d: .01 }),
        FN('Kevin Buzzard', (ctx, t, u) => nameC(ctx, 'KEVIN BUZZARD', 'IMPERIAL COLLEGE LONDON', 470, 250, u, { size: 70 }), { d: .8 })],
      out: PORT(MON, { lead: .55, dur: 1.15, ease: sineIO }) }),
    // 07.08 inside the screen, the staircase world: his team (amber) at the foot, five year blocks under the stairs, 5 YEARS · 07.09 the
    // machine (cyan disc) runs up the stairs, each step it passes turns cyan · 07.10 Buzzard climbs and reads its version himself (amber
    // light) · 07.11 it holds: the staircase lights gold from top to bottom, a gold check (the wow of place 7) · 07.12 the five years
    // shrink into eleven day cells, 11 DAYS (the camera ends on the cells)
    shot({ id: '07.08', type: 'W', push: 0, c0: [960, 540, 1], cam: [['07.10', 330, 700, 1.55, 1.0], ['07.11', 960, 540, 1, .6], [['eleven days', -.4], ...CAM12, 1.6]],
      bg: stairBg,
      els: [FN(['07.08', -1.6], (ctx, t, u, s) => {
        const run = expoIn(span(t, at(s, 'run') - .4, at(s, 'run') + 1.0)), climb = .17 * sineIO(span(t, at(s, '07.10') + .1, at(s, '07.11') + .1));
        stair(ctx, t, { cyan: (i) => clamp(run * ST7.n - i) * (1 - on(t, s, '07.11', .4)), amber: (i) => clamp(climb * ST7.n - i), gold: (i) => on(t, s, ['holds', -.15 + (ST7.n - 1 - i) * .014], .35) });
        for (let i = 0; i < 4; i++) amberP(ctx, 70 + i * 46, 830, 130, { dir: 1, look: .5, a: on(t, s, ['07.08', .1 + i * .08], .6) * (1 - on(t, s, '07.10', .5)) });
        yearsToDays(ctx, t, on(t, s, ['07.08', .3], 1.0), on(t, s, ['eleven days', -.3], 1.3), { lit: on(t, s, 'five years', .5) });
        lab(ctx, '5 YEARS', 1080, 756, on(t, s, ['five years', .1], .6) * (1 - on(t, s, ['eleven days', -.4], .4)), { size: 32 });
        lab(ctx, '11 DAYS', 1080, 768, on(t, s, ['eleven days', .3], .7), { size: 30 });
        const dk = live(t, s, 'machine', ['07.10', .2], .4); if (dk > 0) { const p = run * (ST7.n - .5), i = Math.min(ST7.n - 1, Math.floor(p)), f = p - i, [x0, y0] = stepXY(i), x = x0 + f * stW, y = y0 - 26 - Math.abs(Math.sin(f * Math.PI)) * 10;
          if (run > 0 && run < 1) for (let q = 1; q < 8; q++) { const pp = Math.max(0, p - q * .9), ii = Math.floor(pp), [tx, ty] = stepXY(Math.min(ST7.n - 1, ii)); halo(ctx, tx + (pp - ii) * stW, ty - 26, 22, .25 * (1 - q / 8) * dk, CYAN.body, CYAN.core); }
          disc(ctx, x, y, 20, t, { a: dk, think: 1 }); }
        const bz = on(t, s, ['07.10', -.1], .5) * (1 - on(t, s, ['07.11', .3], .5)); if (bz > 0) { const p = climb * ST7.n, i = Math.floor(p), [x0, y0] = stepXY(Math.min(ST7.n - 1, i)), x = x0 + (p - i) * stW + 10;
          halo(ctx, x, y0 - 50, 120, .35 * bz, AMBER.base, AMBER.lit); amberP(ctx, x, y0 + 2, 110, { pose: 'walk', walk: t * 5, dir: 1, a: bz, glow: 0 }); }
        const ck = on(t, s, ['holds', .15], .5); if (ck > 0) { checkG(ctx, ST7.x1 - 10, ST7.y1 - 70, 56, ck, GOLD.core, GOLD.base); halo(ctx, 900, 560, 900 * ck, .18 * (1 - on(t, s, ['holds', .9], .8)), GOLD.base, GOLD.core); }
      }, { d: .01 })],
      out: (next) => (next && next.id === 'eC5' ? CUT : lineOpen(570, { lead: .35, dur: 1.0 })) }),
    // eC5 (only with the Buzzard clip): the eleven cells stay; a 16:9 window rises out of them, the clip opens from it
    shot({ id: 'eC5', type: 'W', push: 0, c0: CAM12, bg: stairBg,
      els: [FN(['eC5', -1.6], (ctx, t) => { stair(ctx, t, { gold: () => 1 }); yearsToDays(ctx, t, 1, 1); lab(ctx, '11 DAYS', 1080, 768, 1, { size: 30 }); }, { d: .01 })],
      fg: (ctx, t, s) => { const k = quartIO(on(t, s, ['eC5', .3], 1.0)), w = 520, h = w * 9 / 16, x = 700, y = lerp(560, 150, k);
        if (k > 0) { ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = rgba('#05070f', .9); ctx.beginPath(); ctx.roundRect(x, y, w, h * k, 10); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); } },
      out: toClip([700, 150, 520]) }),
    // ------------------------------------------------------------------------------------------------ PLACE 6
    // 06.01 the eleven cells merge into a browser address bar; the camera pulls back: the bar is on a phone in your hand (the yellow sleeve)
    // on a street at night; the little lock symbol lights in the bar ("padlock"), the address types in; the camera pushes onto the lock ·
    // MR5 HARD CUT on the same bar
    shot({ id: '06.01', type: 'M', push: 0, c0: CAM61, cam: [[['06.01', .9], 960, 470, 1.0, 2.1], [['web address', .45], LOCK[0] + 60, LOCK[1] + 6, 2.3, 1.1]],
      bg: street,
      els: [FN(['06.01', -1.6], (ctx, t, u, s) => {
        const mg = quartIO(span(t, s.a - .1, s.a + .8));
        phone(ctx, t, { ...PH, rot: 0, glow: .8 }, (c, w, h, tt) => phoneUI(c, w, h, tt, { lock: on(t, s, ['padlock', -.1], .6), url: on(t, s, ['web address', -.1], .9) })); handRim(ctx, t, mg);
        if (mg < 1) { ctx.save(); ctx.globalAlpha *= 1 - clamp((mg - .6) / .4); for (let i = 0; i < 11; i++) { const cw = DC.w * 1.5 / CAM61[2], cg = DC.gap * 1.5 / CAM61[2], x0 = BAR[0] + BAR[2] / 2 - (11 * cw + 10 * cg) / 2 + i * (cw + cg), y0 = BAR[1] + BAR[3] / 2 - cw / 2;
          const x = lerp(x0, BAR[0] + i * BAR[2] / 11, mg), w = lerp(cw, BAR[2] / 11 + 1, mg), y = lerp(y0, BAR[1], mg), h = lerp(cw, BAR[3], mg); ctx.fillStyle = mixHex(GOLD.lit, '#2c3a7c', mg); ctx.beginPath(); ctx.roundRect(x, y, w, h, lerp(4, i === 0 || i === 10 ? 28 : 0, mg)); ctx.fill(); }
          ctx.restore(); }
      }, { d: .01 }), PN(['06.01', .6], 6, 300, 380, { to: ['padlock', .4] })],
      out: CUT }),
    // 06.02 (on the cut, the same bar) the bank login: two fields, the password dots, the lock beside them · 06.03 the form slides away,
    // chat bubbles rise under the same lock ("messages")
    shot({ id: '06.02', type: 'M', pre: mrPre('06.02', 5), push: .015, c0: [LOCK[0] + 60, LOCK[1] + 6, 2.3], cam: [[['06.02', -.25], 960, 420, 1.3, 1.75]],
      bg: street,
      els: [FN(['06.02', -1.6], (ctx, t, u, s) => phone(ctx, t, { ...PH, rot: 0, glow: .8 }, (c, w, h, tt) => phoneUI(c, w, h, tt, { lock: 1, url: 1, form: on(t, s, ['06.02', .3], .7), dots: span(t, at(s, 'bank login') - .2, at(s, 'bank login') + 1.4), chat: on(t, s, ['messages', -.25], .9) })) || handRim(ctx, t), { d: .01 })],
      out: PORT([LOCK[0] - 16, LOCK[1] - 20, 32, 40], { lead: .55, dur: 1.15 }) }),
    // 06.04 behind the lock: a lattice of numbers; two labs = two cyan discs scan it ("two labs"); fine amber cracks run through it ("hidden
    // cracks") · 06.05 dark redaction bars slide over the cracks ("secret") · 06.06 the camera pulls back: it is a wall, and amber
    // technicians are already at work on it (one on a ladder, one carrying a new panel, one at a console)
    shot({ id: '06.04', type: 'M', push: 0, c0: [960, 520, 1.25], cam: [[['06.04', .2], 960, 510, 1.02, 2.5], ['06.06', 960, 560, .66, 1.6]],
      bg: (ctx, t, s) => { const d1 = on(t, s, 'two labs', .8), sw = (q, ph) => .5 + .5 * Math.sin(t * .9 + ph);
        lattice(ctx, t, { scan: d1 > 0 ? [[lerp(300, 1500, sw(0, 0)), lerp(220, 800, sw(0, 1.3)), 240, d1], [lerp(1620, 420, sw(0, .7)), lerp(800, 240, sw(0, 2.1)), 240, d1]] : [], cracks: on(t, s, ['hidden cracks', -.1], 1.4), redact: on(t, s, ['secret', -.25], 1.0) }); },
      els: [FN(['06.04', -1.6], (ctx, t, u, s) => {
        const lk = 1 - on(t, s, ['06.04', .3], 1.2); if (lk > 0) { ctx.save(); ctx.globalAlpha *= lk * .8; ctx.translate(960, 520); ctx.scale(5, 5); ICON.lock(ctx, t, { col: GOLD.lit, lw: 2 }); ctx.restore(); }
        const d1 = on(t, s, 'two labs', .8), d2 = on(t, s, ['two labs', .25], .8); disc(ctx, 430, 300, 46, t, { a: d1, think: 1 }); disc(ctx, 1490, 300, 46, t, { a: d2, think: 1 });
        const tk = on(t, s, ['06.06', .3], .9); if (tk > 0) {
          ctx.fillStyle = rgba('#1a2560', tk); ctx.fillRect(40, 1000, 1840, 14);
          ctx.strokeStyle = rgba('#6b7cc0', tk); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(420, 1004); ctx.lineTo(500, 560); ctx.moveTo(500, 1004); ctx.lineTo(580, 560); for (let y = 620; y < 1000; y += 70) { ctx.moveTo(420 + (1004 - y) * .18, y); ctx.lineTo(500 + (1004 - y) * .18, y); } ctx.stroke();
          amberP(ctx, 560, 740, 250, { pose: 'reach', dir: -1, a: tk, look: .7 });
          const cx = lerp(1720, 1180, quartIO(on(t, s, ['06.06', .5], 1.6))); amberP(ctx, cx, 1004, 300, { pose: 'walk', walk: t * 4, dir: -1, a: tk, glow: .6 });
          ctx.save(); ctx.globalAlpha *= tk; ctx.fillStyle = mixHex('#2a3672', GOLD.base, .3); ctx.fillRect(cx - 150, 760, 120, 120); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.strokeRect(cx - 150, 760, 120, 120); ctx.restore();
          amberP(ctx, 1560, 1004, 300, { pose: 'hold', dir: -1, a: tk * on(t, s, ['06.06', .8], .6) }); ctx.save(); ctx.globalAlpha *= tk; ctx.fillStyle = '#0d1440'; ctx.fillRect(1380, 880, 120, 124); ctx.fillStyle = rgba(CYAN.body, .4 + .2 * Math.sin(t * 3)); ctx.fillRect(1392, 892, 96, 50); ctx.restore(); }
      }, { d: .01 })],
      out: PULL(nodeWin, { lead: .55, dur: 1.2 }) }),
    // 06.07 the earth at night from above: the network of the internet; node by node the locks are changed (steel → gold) · 06.08 the
    // timeline to the finish: the flag moves two years closer, 2 YEARS
    shot({ id: '06.07', type: 'W', push: 0, c0: [960, 560, 1], cam: [['06.08', 960, 545, 1.03, 2.0]],
      bg: (ctx, t, s) => globe(ctx, t, { sw: (i) => on(t, s, ['locks of the whole', .1 + NODES[i][2] * 3.2], .5) }),
      els: [FN('06.08', (ctx, t, u, s) => {
        const k = on(t, s, '06.08', .8); ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = rgba('#05081c', .55); ctx.fillRect(220, 470, 1480, 150); ctx.restore();
        const ln = sineIO(span(t, at(s, '06.08'), at(s, '06.08') + 1.0)); if (ln > 0) { ctx.fillStyle = rgba(P.cream, .8); ctx.fillRect(TLx(0), 580, (TLx(8) - TLx(0)) * ln, 4); for (let i = 0; i <= 8; i++) if (TLx(i) <= TLx(0) + (TLx(8) - TLx(0)) * ln) { ctx.fillStyle = rgba(P.cream, .55); ctx.fillRect(TLx(i) - 1, 568, 2, 28); } }
        disc(ctx, TLx(0), 582, 14, t, { a: k });
        const mv = quartIO(on(t, s, ['two years closer', -.1], 1.0)), fx = lerp(TLx(8), TLx(6), mv); finishFlag(ctx, fx, 580, t, on(t, s, 'finish line', .6));
        if (mv > 0) { ctx.save(); ctx.globalAlpha *= mv; ctx.setLineDash([8, 8]); ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(TLx(6), 604); ctx.lineTo(TLx(6), 616); ctx.lineTo(TLx(8), 616); ctx.lineTo(TLx(8), 604); ctx.stroke(); ctx.restore(); }
        lab(ctx, '2 YEARS', (TLx(6) + TLx(8)) / 2, 520, on(t, s, ['two years closer', .5], .7), { size: 32 });
      }, { d: .01 })],
      out: netTower() }),
    // ------------------------------------------------------------------------------------------------ PLACE 5
    // 05.01 the gold nodes became paper: the doctor (amber) and the tall stack of research behind her · 05.02 the camera climbs the tower:
    // the new treatment is the gold block on top, gold citation lines run down to the studies under it · 05.03 the tower grows into the
    // sky, the doctor tiny at its foot · 05.04 it disappears into clouds ("Nobody can") · 05.05 the machine's cyan ring travels up through
    // the tower, the pages riffle · 05.06 writing fingerprints (amber) appear on some pages; the camera pushes onto one of them
    shot({ id: '05.01', type: 'M', push: 0, c0: [960, 540, 1], cam: [['05.02', TW.x, 380, 1.3, 2.4], ["can't read", TW.x - 80, -260, .4, 2.6], ['05.05', TW.x, -120, .55, 1.8], [['05.06', .25], TW.x + 60, TOWER[9][1], 2.6, 1.9]],
      bg: (ctx, t, s) => { room5(ctx, t); const gr = on(t, s, ["can't read", -.2], 2.4);
        tower(ctx, t, { n: 22 + 138 * gr, top: gr < .05 ? 21 : -1, gold: on(t, s, ['05.02', .2], .6), cite: on(t, s, ['studies', -.2], 1.3),
          riffle: (i) => { const ry = TOWER[i][1], ringY = lerp(TW.floor, -2400, sineIO(span(t, at(s, 'machine read') - .3, at(s, '05.06') + 1.5))); return on(t, s, 'machine read', .4) * clamp(1 - Math.abs(ry - ringY) / 260); },
          fp: (i) => (hash01(i * 3 + 1) < .2 || i === 9 ? on(t, s, ['fingerprints', -.3 + (i === 9 ? 0 : hash01(i) * 1.2)], .6) * clamp((TOWER[i][1] - lerp(TW.floor, -2400, sineIO(span(t, at(s, 'machine read') - .3, at(s, '05.06') + 1.5)))) / 80) : 0) });
        clouds(ctx, t, -1200, on(t, s, ['Nobody can', -.3], 1.2) * (1 - .5 * on(t, s, ['fingerprints', .2], 1.0))); },
      els: [FN(['05.01', -1.6], (ctx, t, u, s) => {
        amberP(ctx, 600, 840, 380, { dir: 1, long: true, look: .25 + .6 * on(t, s, ["can't read", .2], 1.2), a: 1 });
        const ry = lerp(TW.floor, -2400, sineIO(span(t, at(s, 'machine read') - .3, at(s, '05.06') + 1.5))); scanRing(ctx, TW.x, ry, 180, t, { a: on(t, s, 'machine read', .6) * (1 - on(t, s, ['fingerprints', 1.2], .8)), think: 1 });
      }, { d: .01 }), PN('05.01', 5, 960, 330, { to: ['05.02', .2] })],
      out: PULL(sheetWin, { lead: .55, dur: 1.2 }) }),
    // 05.07 the paper mill: a press stamps the same fingerprint into sheet after sheet ("businesses that sell fake research")
    shot({ id: '05.07', type: 'M', push: .02, c0: [960, 540, 1], cam: [[['fake research', -.2], 1150, 560, 1.12, 1.8]],
      bg: mill, out: PORT([1180, BELT.y - 42, 150, 84], { lead: .5, dur: 1.1 }) }),
    // 05.08 one paper with a fingerprint: the machine looks; above it a verdict stamp hovers but never lands (no proof) · 05.09 a
    // probability bar beside the paper fills ("how likely")
    shot({ id: '05.08', type: 'E', push: .02, bg: nightC([900, 470, 1000, .4], { dawn: .35, stars: 30 }),
      els: [FN(['05.08', -1.6], (ctx, t, u, s) => {
        paperS(ctx, 860, 520, 420, 560, t, { fp: 1, lines: 9, rot: -.02 });
        disc(ctx, 380, 360, 40, t, { a: on(t, s, ['05.08', .2], .6), think: 1 });
        const st = on(t, s, ["can't prove", -.1], .6) * (1 - on(t, s, '05.09', .8)), hov = 10 * Math.sin(t * 2.2); if (st > 0) { ctx.save(); ctx.globalAlpha *= st; ctx.translate(860, 300 + hov); ctx.rotate(-.06); ctx.setLineDash([10, 8]); ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 4; ctx.strokeRect(-150, -50, 300, 100); ctx.restore();
          ctx.save(); ctx.globalAlpha *= st * .5; ctx.fillStyle = rgba('#000', .35); ctx.beginPath(); ctx.ellipse(860, 520, 140, 30, 0, 0, 7); ctx.fill(); ctx.restore(); }
        likelyBar(ctx, 1260, 260, 780, on(t, s, ['how likely', -.15], 1.2), t);
      }, { d: .01 })],
      out: PULL(trkWin, { lead: .5, dur: 1.1 }) }),
    // 05.10 three journals: their new papers run along a track through the machine's gate before they reach the reviewer (amber);
    // one paper with a fingerprint is held back at the gate
    shot({ id: '05.10', type: 'M', push: .02, bg: nightC([1000, 480, 1100, .36], { dawn: .35, stars: 20 }),
      els: [FN(['05.10', -1.6], (ctx, t, u, s) => {
        ctx.fillStyle = rgba('#3a5cc0', .3); ctx.fillRect(TRK.x0 - 60, TRK.y + 54, TRK.x1 - TRK.x0 + 140, 3);
        JR.forEach(([x, col], i) => journal(ctx, x, 760, 300, col, on(t, s, ['Three journals', i * .18], .7), t));
        checkGate(ctx, TRK.gate, 380, TRK.y + 56, 170, t, { u: on(t, s, ['run it', -.2], .7), scan: on(t, s, ['run it', .2], .5) });
        const flow = on(t, s, ['run it', -.1], .6);
        for (let i = 0; i < 6; i++) { const x = trkPaper(i, t), bad = i === 2; if (x < TRK.x0 - 40) continue; const held = bad && x > TRK.gate - 90;
          const xx = held ? TRK.gate - 90 : x; if (!bad && xx > TRK.x1 + 40) continue; const a = flow * clamp((xx - TRK.x0 + 40) / 60) * clamp((TRK.x1 + 40 - xx) / 60 + (bad ? 1 : 0));
          paperS(ctx, xx, TRK.y, 80, 104, t, { a, fp: bad ? 1 : 0, lines: 4 }); if (!bad && xx > TRK.gate + 20) checkG(ctx, xx + 30, TRK.y - 46, 22, clamp((xx - TRK.gate - 20) / 40) * a);
          if (held) halo(ctx, xx, TRK.y, 90, .35 * (.6 + .4 * Math.sin(t * 6)), AMBER.base, AMBER.lit); }
        const rv = on(t, s, ['before any expert', -.1], .7); amberP(ctx, 1600, 760, 300, { pose: 'hold', dir: -1, a: rv, look: .15 }); ctx.save(); ctx.globalAlpha *= rv; ctx.fillStyle = '#0d1440'; ctx.fillRect(1440, 650, 300, 16); ctx.fillRect(1470, 666, 14, 94); ctx.fillRect(1700, 666, 14, 94); ctx.restore();
      }, { d: .01 })],
      out: lineOpen(TRK.y, { lead: .4, dur: 1.05 }) }),
    // 05.11 a grid of a hundred papers: in the early 2000s one of them carried the fingerprints, 1 IN 100 · 05.12 by 2022 one in six; the
    // marked papers join into three gold constellations, one per paper mill (the wow of place 5), 1 IN 6 · 2022
    shot({ id: '05.11', type: 'W', push: .02, cam: [[['one in six', .6], 960, 470, 1.06, 2.2]], bg: nightC([960, 460, 1100, .36], { dawn: .35, stars: 30 }),
      els: [FN(['05.11', -1.6], (ctx, t, u, s) => {
        const m1 = on(t, s, ['one paper in a hundred', .2], .6), six = new Set(MARK6);
        for (let i = 0; i < 100; i++) { const k = rise(span(t, s.a + .05 + (i % 10 + Math.floor(i / 10)) * .025, s.a + .65 + (i % 10 + Math.floor(i / 10)) * .025)); if (k <= 0) continue; const [x, y] = g100(i);
          const mk = i === MARK1 ? m1 : six.has(i) ? on(t, s, ['one in six', -.2 + hash01(i * 5) * .7], .5) : 0;
          if (mk > 0) halo(ctx, x, y, 58, .45 * mk, AMBER.base, AMBER.lit);
          paperS(ctx, x, y + (1 - k) * 20, G100.c, G100.c * 1.25, t, { a: k, fp: mk, lines: 3, col: mk > 0 ? mixHex(PAPER.lit, AMBER.lit, .45 * mk) : undefined });
          if (i === MARK1 && m1 > 0) { const rr = 46 + 6 * Math.sin(t * 2.4); ctx.save(); ctx.globalAlpha *= m1 * (1 - .6 * on(t, s, ['one in six', -.2], .6)); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, rr * (1.4 - .4 * expoOut(m1)), 0, 7); ctx.stroke(); ctx.restore(); } }
        const cn = on(t, s, ['one in six', 1.0], 1.4); if (cn > 0) MILLS.forEach((m, q) => { const ps = m.map(g100).sort((a, b) => a[1] - b[1]); for (let j = 1; j < ps.length; j++) { const k = clamp(cn * 1.8 - q * .2 - j * .08); if (k <= 0) continue;
          gpath(ctx, [ps[j - 1], [lerp(ps[j - 1][0], ps[j][0], k), lerp(ps[j - 1][1], ps[j][1], k)]], GOLD.lit, 2.4, .9, { gw: 4 }); } });
        lab(ctx, '1 IN 100', 1500, 420, m1 * (1 - on(t, s, ['twenty twenty-two', -.1], .4)), { size: 40 });
        lab(ctx, '1 IN 6 · 2022', 1500, 420, on(t, s, ['one in six', .3], .7), { size: 40 });
      }, { d: .01 })],
      out: PORT((() => { const [x, y] = g100(MARK1); return [x + 3, y + 1, 26, 26]; })(), { lead: .55, dur: 1.2 }) }),
  ];
}
