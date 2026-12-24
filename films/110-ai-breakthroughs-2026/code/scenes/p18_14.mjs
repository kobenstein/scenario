// Film 110 · PLACES 18–14 (6:57–9:17) · builder B. One shot per new image (id = its first row); every boundary has a carrier (MOTION.md §6):
// A's phage legs → the robot's legs (18.01) · the studio floor line becomes the player's timeline · pull into a crate front · portal into a
// crate's robot stencil → the factory gate (robots walk out, a gold thread joins their heads) · pull into the exchange board's live tile ·
// portal into the tile → the street screen · the robot steps out, a blank tag swings on its wrist · iris: the tag's hole is the first pencil
// dot (17) · the grid flips tile by tile into the city grid · iris on the robotaxi's ring (16) · portal into the side window → the wheel ·
// pull into the rear window of a car on the boulevard · pull into the Phoenix dot · iris from Miami → the test oval · the robotaxi drives off
// the oval into traffic · portal into its roof → every ride a ring · iris on one amber light → the door light · the curb line opens place 15
// (lineOpen) · pull into a window · portal into a lit window → the workbench · portal into the licence page → the lanes · iris on the open
// disc → the hospital's server room · iris from the round window → the petri dish (14) · portal into the dish → the molecule field · the
// right dish opens as the kid's chat bubble (portal with round corners → 13, p13_11.mjs).
import { Path2D } from '@napi-rs/canvas';
import * as K from '../lib/f110_kit.mjs';
import { toClip, lineOpen } from './common.mjs';
const { W, H, P, GOLD, AMBER, CYAN, NIGHT, PAPER, INK, STEEL, clamp, lerp, span, sineIO, quartIO, expoOut, rise, on, live, at, shot, FN, caps, big, T, rgba,
  mixHex, lin, rad, halo, drift, prng, hash01, back, measure, machine, personA, youA, PULL, PORT, IRIS, SLIDE, scanRing } = K;
const H01 = hash01;

// ======================================================================= small private helpers (wishes for the kit: /tmp/f110/pic/b/wuensche.md)
const wipe = (ctx, col) => { ctx.fillStyle = col; ctx.fillRect(-W, -H, W * 3, H * 3); };
const ease2 = (k) => 1 - (1 - clamp(k)) ** 2;
function glowPath(ctx, pts, col, w, a = 1, o = {}) {
  if (a <= 0 || pts.length < 2) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  if (o.glow !== false) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; path(); ctx.strokeStyle = rgba(col, .22 * a); ctx.lineWidth = w * (o.gw ?? 4); ctx.stroke(); ctx.restore(); }
  path(); ctx.strokeStyle = rgba(col, a); ctx.lineWidth = w; if (o.dash) ctx.setLineDash(o.dash); ctx.stroke(); ctx.restore();
}
// a number as said (no count-up): big serif in gold, rising
const gnum = (ctx, s, x, y, size, u, o = {}) => { if (u > 0) big(ctx, [[s, o.warm ?? .9]], x, y, size, u, { align: o.align || 'center' }); };
// a soft dark pool behind type over a busy picture
const shade = (ctx, x, y, rx, ry, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = rad(ctx, 0, 0, rx, [[0, rgba('#040719', .72)], [.6, rgba('#040719', .45)], [1, rgba('#040719', 0)]]); ctx.fillRect(-rx, -rx, rx * 2, rx * 2); ctx.restore(); };
// the place number in SCREEN space (on screen on the spoken number, whatever the camera does): part of a shot's fg
const pnAt = (ctx, t, s, row, n, x, y, outAt, o = {}) => { const u = clamp((t - at(s, row) + .05) / .8), out = outAt ? on(t, s, outAt, .45) : 0; if (u <= 0 || out >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - out; K.placeNum(ctx, n, x, y, u, o); ctx.restore(); };
// a label in screen space: caps in gold, rises at a, leaves at b
const capAt = (ctx, t, s, str, x, y, a, b, o = {}) => { const u = clamp((t - at(s, a) + .05) / .6), out = b ? on(t, s, b, .45) : 0; if (u <= 0 || out >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - out; caps(ctx, str, x, y, u, { size: o.size ?? 30, col: o.col || GOLD.lit, align: o.al || 'center', spacing: o.sp ?? .26 }); ctx.restore(); };
// another person (indigo, amber rim + a soft amber glow): returns the hands
function personW(ctx, x, y, h, o = {}) { const a = clamp(o.a ?? 1); if (a <= 0) return null; if (o.glow !== 0) halo(ctx, x, y - h * .55, h * .9, .16 * a * (o.glow ?? 1), AMBER.base, AMBER.lit);
  ctx.save(); ctx.globalAlpha *= a; const hd = K.person(ctx, x, y, h, { pose: 'stand', light: 1, back: .45, rim: AMBER.base, ...o }); ctx.restore(); return hd; }
// the machine disc (calm, no pupil)
const disc = (ctx, x, y, r, t, o = {}) => machine(ctx, x, y, r, t, { think: .6, pupil: false, ...o });

// ======================================================================= PLACE 18 · the walking robot (the product, never "the AI")
// side view, steel-indigo limbs with volume, a flat DISC for a head with a cyan rim, no face. Returns the near hand [x, y] (world).
// o { ph walk phase (rad), dir ±1, a, rim 0..1 (cyan back light), still 0..1, sil 0..1 (dark against a bright light), draw: false }
function bot(ctx, x, y, h, t, o = {}) {
  const d = o.dir ?? 1, s = h / 100, st = clamp(o.still ?? 0), ph = o.ph ?? 0, sil = clamp(o.sil ?? 0), rim = (o.rim ?? 1) * (1 - sil);
  const leg = (p) => [.42 * Math.sin(p) * (1 - st), (.08 + .78 * Math.max(0, Math.cos(p)) ** 1.5) * (1 - st) + .05 * st];
  const Ln = leg(ph), Lf = leg(ph + Math.PI), drop = ([th, kn]) => 24 * Math.cos(th) + 24 * Math.cos(th - kn);
  const hy = -Math.max(drop(Ln), drop(Lf)) - 2.5, sy = hy - 28, idle = .05 * Math.sin(t * 1.1) * st;
  const arm = (p, near) => [-.38 * Math.sin(p) * (1 - st) + (near ? .1 : -.05) * st + (near ? 0 : idle), .32 + .18 * (1 - st) * Math.max(0, -Math.sin(p)) + .1 * st];
  const An = arm(ph, 1), Af = arm(ph + Math.PI, 0), pt = (x0, y0, g, l) => [x0 + Math.sin(g) * l, y0 + Math.cos(g) * l], sh = [1.5, sy + 1];
  const eN = pt(sh[0], sh[1], An[0], 15), hN = pt(eN[0], eN[1], An[0] + An[1], 14), hw = [x + d * s * hN[0], y + s * hN[1]];
  if (o.draw === false) return hw; const a = clamp(o.a ?? 1); if (a <= 0) return hw;
  const dk = '#05081c', cFar = mixHex(mixHex(STEEL.deep, NIGHT.a, .25), dk, sil), cNear = mixHex(mixHex(STEEL.shade, NIGHT.c, .45), dk, sil), cLit = mixHex(STEEL.base, dk, sil * .9);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s * d, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const seg = (p0, p1, w, col, lit) => {
    if (rim > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .5 * rim); ctx.lineWidth = w + 1.6; ctx.beginPath(); ctx.moveTo(p0[0] - .9, p0[1]); ctx.lineTo(p1[0] - .9, p1[1]); ctx.stroke(); ctx.restore(); }
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(...p1); ctx.stroke();
    if (lit) { ctx.strokeStyle = rgba(cLit, .35 * lit); ctx.lineWidth = w * .3; ctx.beginPath(); ctx.moveTo(p0[0] + w * .22, p0[1]); ctx.lineTo(p1[0] + w * .22, p1[1]); ctx.stroke(); } };
  const limbL = (L, col, lit) => { const kn = pt(0, hy, L[0], 24), an = pt(kn[0], kn[1], L[0] - L[1], 24); seg([0, hy], kn, 9.5, col, lit); seg(kn, an, 7.5, col, lit);
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(an[0] - 3.5, an[1] - 2, 12, 4.5, 2); ctx.fill(); ctx.fillStyle = rgba(cLit, .25 + .25 * lit); ctx.beginPath(); ctx.arc(kn[0], kn[1], 3, 0, 7); ctx.fill(); };
  const limbA = (A, col, lit) => { const el = pt(sh[0], sh[1], A[0], 15), hd = pt(el[0], el[1], A[0] + A[1], 14); seg(sh, el, 6.5, col, lit); seg(el, hd, 5.5, col, lit);
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(hd[0], hd[1], 3.2, 0, 7); ctx.fill(); };
  limbA(Af, cFar, 0); limbL(Lf, cFar, 0);
  const torso = new Path2D(); torso.moveTo(-5.5, hy + 3); torso.lineTo(5.5, hy + 3); torso.lineTo(8.5, sy + 4); torso.quadraticCurveTo(8.5, sy - 1, 4, sy - 1.5); torso.lineTo(-3.5, sy - 1.5); torso.quadraticCurveTo(-7.5, sy - 1, -7.5, sy + 4); torso.closePath();
  if (rim > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(-1, 0); ctx.strokeStyle = rgba(CYAN.body, .45 * rim); ctx.lineWidth = 1.8; ctx.stroke(torso); ctx.restore(); }
  ctx.fillStyle = lin(ctx, -8, 0, 9, 0, [[0, mixHex(cNear, dk, .35)], [.6, cNear], [1, mixHex(cNear, cLit, .35)]]); ctx.fill(torso);
  ctx.fillStyle = rgba(cLit, .22); ctx.beginPath(); ctx.roundRect(-2.5, sy + 3, 8, 11, 2.5); ctx.fill();
  ctx.fillStyle = mixHex(cNear, dk, .3); ctx.fillRect(-1.6, sy - 6, 3.4, 5);
  limbL(Ln, cNear, 1);
  const hx = 1.8, hyy = sy - 13, r = 8.6;
  if (sil < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, hx, hyy, r * 2.6, [[0, rgba(CYAN.body, .28 * (1 - sil))], [1, rgba(CYAN.deep, 0)]]); ctx.beginPath(); ctx.arc(hx, hyy, r * 2.6, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = rad(ctx, hx - 2, hyy - 2, r * 1.2, [[0, mixHex('#1d2a66', dk, sil)], [1, mixHex('#0b1238', dk, sil)]]); ctx.beginPath(); ctx.arc(hx, hyy, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(mixHex(CYAN.core, '#3a4a80', sil), .95); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx, hyy, r - .6, 0, 7); ctx.stroke();
  ctx.strokeStyle = rgba(CYAN.body, .35 * (1 - sil)); ctx.lineWidth = .8; ctx.beginPath(); ctx.arc(hx, hyy, r * .58, 0, 7); ctx.stroke();
  limbA(An, cNear, 1);
  ctx.restore(); return hw;
}
const botHead = (x, y, h) => [x, y - h * .905];
// a blank price tag on a gold string (the VO names no price), the round grommet hole at its top. ang = swing (rad), u = drop
function tag(ctx, x, y, s, ang, u) {
  if (u <= 0) return; const L = 46 * s * expoOut(clamp(u * 1.3));
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 1.6 * s; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, L); ctx.stroke();
  ctx.translate(0, L); ctx.globalAlpha *= clamp(u * 2); const w = 34 * s, hg = 58 * s;
  ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, PAPER.edge], [.5, PAPER.body], [1, PAPER.lit]]);
  ctx.beginPath(); ctx.moveTo(-w * .3, -4 * s); ctx.lineTo(w * .3, -4 * s); ctx.lineTo(w / 2, 8 * s); ctx.lineTo(w / 2, hg); ctx.lineTo(-w / 2, hg); ctx.lineTo(-w / 2, 8 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(GOLD.base, .5); ctx.fillRect(-w / 2, hg - 3 * s, w, 3 * s);
  ctx.fillStyle = '#0a1030'; ctx.beginPath(); ctx.arc(0, 4 * s, 4 * s, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.base, .95); ctx.lineWidth = 1.4 * s; ctx.beginPath(); ctx.arc(0, 4 * s, 5.2 * s, 0, 7); ctx.stroke(); ctx.restore();
}
// the video picture (18.01 and the street screen): a blue studio, a soft spot, the floor with marks that scroll at v px/s
const SCR = [400, 150, 1120, 680];
function studio(ctx, t, v) {
  ctx.fillStyle = lin(ctx, 0, 150, 0, 760, [[0, '#0c1546'], [.75, '#1b2c72'], [1, '#22357f']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  halo(ctx, 960, 500, 560, .5, '#2c4bb0', '#86a2ee');
  ctx.fillStyle = lin(ctx, 0, 752, 0, 900, [[0, '#101a52'], [1, '#070c2c']]); ctx.fillRect(-W, 752, W * 3, H * 2);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 960, 760, 380, [[0, rgba('#7d97e6', .3)], [1, rgba('#7d97e6', 0)]]); ctx.fillRect(560, 700, 800, 160);
  for (let i = 0; i < 26; i++) { const xx = (((i * 140 - t * v) % 3640) + 3640) % 3640 - 900; ctx.fillStyle = rgba('#8ea6ee', .2); ctx.fillRect(xx, 780, 70, 3); } ctx.restore();
}
// the dark room around the screen (18.02); the picture's light falls on the floor
function roomOut(ctx, k) {
  if (k <= 0) return; const [x, y, w, h] = SCR; ctx.save(); ctx.globalAlpha *= k;
  ctx.beginPath(); ctx.rect(-W, -H, W * 3, H * 3); ctx.roundRect(x, y, w, h, 22); ctx.fillStyle = lin(ctx, 0, 0, 0, 1200, [[0, '#04061a'], [.7, '#070b26'], [1, '#0b1233']]); ctx.fill('evenodd');
  ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 960, 860, 980, [[0, rgba('#3b5bc2', .26)], [1, rgba('#3b5bc2', 0)]]); ctx.fillRect(-W, 830, W * 3, 700); ctx.restore();
}
// the player around the robot: the frame draws itself (u), the track (bar), progress
function player(ctx, R, o) {
  const [x, y, w, h] = R, u = clamp(o.u ?? 1); if (u <= 0) return; const per = 2 * (w + h);
  ctx.save(); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 4; ctx.setLineDash([per * sineIO(u), per]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.stroke(); ctx.restore();
  const by = y + h - 34, x0 = x + 92, x1 = x + w - 120, k = clamp(o.bar ?? 1); if (k <= 0) return;
  ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(x0, by - 2, x1 - x0, 4); const px = lerp(x0, x1, clamp(o.prog ?? 0));
  ctx.fillStyle = rgba(P.cream, .92); ctx.fillRect(x0, by - 2, px - x0, 4); ctx.beginPath(); ctx.arc(px, by, 8, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 40, by - 12); ctx.lineTo(x + 62, by); ctx.lineTo(x + 40, by + 12); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 3; i++) ctx.fillRect(x1 + 30 + i * 12, by + 6 - (i + 1) * 5, 6, (i + 1) * 5); ctx.restore();
}
// ---------------------------------------------------------------- the warehouse (18.03–18.04)
const CRW = 320, CRH = 180, crPos = (c, r) => [160 + c * CRW, 640 - r * CRH];
function stencil(ctx, x, y, hh, a) {   // the painted cyan robot on a crate (a walking figure with a round head)
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a * .7; ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = CYAN.body; ctx.fillStyle = CYAN.body; const s = hh / 100; ctx.lineCap = 'round'; ctx.lineWidth = 11 * s;
  ctx.beginPath(); ctx.arc(x, y - 38 * s, 10 * s, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x, y - 26 * s); ctx.lineTo(x, y + 6 * s); ctx.lineTo(x - 11 * s, y + 40 * s); ctx.moveTo(x, y + 6 * s); ctx.lineTo(x + 12 * s, y + 38 * s); ctx.moveTo(x - 12 * s, y + 2 * s); ctx.lineTo(x, y - 20 * s); ctx.lineTo(x + 13 * s, y - 2 * s); ctx.stroke();
  ctx.fillRect(x + 24 * s, y - 30 * s, 38 * s, 6 * s); ctx.fillRect(x + 24 * s, y - 16 * s, 26 * s, 6 * s); ctx.restore();
}
function crate(ctx, x, y, w, h, o = {}) {   // a dark slatted shipping crate (not a cardboard box), the lamp on its top edge
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const dk = o.dk ?? 0, slat = mixHex('#24306a', '#090e2a', dk);
  ctx.fillStyle = mixHex('#141c4a', '#060a22', dk); ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 5; i++) { const yy = y + i * h / 5; ctx.fillStyle = lin(ctx, 0, yy, 0, yy + h / 5, [[0, mixHex(slat, '#3a4a8c', .25 * (1 - dk))], [1, slat]]); ctx.fillRect(x + 2, yy + h * .035, w - 4, h / 5 - h * .07); }
  ctx.fillStyle = mixHex('#2b3a7c', '#0a0f2c', dk); ctx.fillRect(x, y, w * .07, h); ctx.fillRect(x + w * .93, y, w * .07, h);
  ctx.fillStyle = rgba(GOLD.lit, .2 * (1 - dk)); ctx.fillRect(x, y, w, 2); ctx.fillStyle = rgba('#000010', .35); ctx.fillRect(x, y + h - 3, w, 3);
  if (dk < .8) stencil(ctx, x + w * .27, y + h * .52, h * .62, (1 - dk) * (o.sten ?? 1)); ctx.restore();
}
const BACKS = (() => { const L = []; for (const [sc, base, rows, dk, x0, x1] of [[.36, 712, 9, .78, -900, 2900], [.6, 756, 5, .55, -700, 2650]]) { const w = CRW * sc, h = CRH * sc;
  for (let x = x0; x < x1; x += w) for (let r = 0; r < rows; r++) if (H01(Math.round(x * 7 + r * 131 + sc * 999)) > .12 + r * .05) L.push([x, base - (r + 1) * h, w, h, dk]); } return L; })();
function invoice(ctx, cx, cy, u, t) {   // real sales: cream paper, a dark header, lines, a gold total rule and a round seal (no words)
  if (u <= 0) return; const e = expoOut(clamp(u)), x = lerp(cx + 1100, cx, e), r = lerp(.35, -.05, e) + .01 * Math.sin(t * .9), w = 230, h = 300;
  ctx.save(); ctx.translate(x, cy); ctx.rotate(r); ctx.fillStyle = rgba('#000010', .35); ctx.fillRect(-w / 2 + 8, -h / 2 + 10, w, h);
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = PAPER.ink; ctx.fillRect(-w / 2, -h / 2, w, 44);
  ctx.fillStyle = rgba(PAPER.ink2, .75); for (let i = 0; i < 6; i++) { ctx.fillRect(-w / 2 + 22, -h / 2 + 72 + i * 26, i % 3 === 2 ? 110 : 150, 6); ctx.fillRect(w / 2 - 62, -h / 2 + 72 + i * 26, 40, 6); }
  ctx.fillStyle = GOLD.base; ctx.fillRect(-w / 2 + 22, h / 2 - 66, w - 44, 4); ctx.fillStyle = PAPER.ink; ctx.fillRect(w / 2 - 92, h / 2 - 52, 70, 10);
  ctx.strokeStyle = rgba(GOLD.shade, .9); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-w / 2 + 52, h / 2 - 40, 22, 0, 7); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(-w / 2 + 52, h / 2 - 40, 15, 0, 7); ctx.stroke();
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(0, -h / 2 + 6, 7, 0, 7); ctx.fill(); ctx.restore();
}
function reel(ctx, x, y, r, rot, x0) {   // a film reel (the demo): steel disc, five holes; its film strip unspools behind it
  if (x0 - x > 4) { ctx.fillStyle = '#0a0f2c'; ctx.fillRect(x, y + r - 16, x0 - x, 16); ctx.fillStyle = rgba(P.cream, .35); for (let xx = x + 8; xx < x0; xx += 18) { ctx.fillRect(xx, y + r - 13, 7, 3); ctx.fillRect(xx, y + r - 6, 7, 3); } }
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = mixHex(STEEL.shade, NIGHT.b, .35); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .5); ctx.lineWidth = 3; ctx.stroke();
  ctx.rotate(rot); ctx.fillStyle = NIGHT.a; for (let i = 0; i < 5; i++) { const q = i / 5 * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(q) * r * .55, Math.sin(q) * r * .55, r * .2, 0, 7); ctx.fill(); }
  ctx.fillStyle = mixHex(STEEL.base, NIGHT.b, .2); ctx.beginPath(); ctx.arc(0, 0, r * .16, 0, 7); ctx.fill(); ctx.restore();
}
// ---------------------------------------------------------------- the factory (18.05): robots walk out of the bright gate toward us
const FX = { cx: 960, hy: 640, f: 1000, Hc: 1.6, Hr: 1.5 }, fproj = (X, Z) => [FX.cx + FX.f * X / Z, FX.hy + FX.f * FX.Hc / Z, FX.f * FX.Hr / Z];
const GATE = [1220, 580, 160, 220];
function factory(ctx, t) {
  ctx.fillStyle = lin(ctx, 0, -200, 0, 640, [[0, '#03051a'], [1, '#101a4c']]); ctx.fillRect(-W, -H, W * 3, H * 2 + 640);
  for (let i = 0; i < 60; i++) { const x = H01(1801 + i) * 2600 - 340, y = H01(1901 + i) * 520 - 120; ctx.fillStyle = rgba(P.cream, .35 + .3 * Math.sin(t * .8 + i)); ctx.fillRect(x, y, 1.6, 1.6); }
  halo(ctx, 300, 650, 520, .25, '#3150a8', '#6f86d0');   // the far town glow
  ctx.fillStyle = lin(ctx, 0, 640, 0, 1100, [[0, '#0b1238'], [1, '#03051a']]); ctx.fillRect(-W, 640, W * 3, H * 2);
  for (let i = 0; i < 30; i++) { const x = -200 + i * 44 + 14 * Math.sin(i * 3.3), h = 8 + H01(1950 + i) * 26; ctx.fillStyle = '#0b1236'; ctx.fillRect(x, 640 - h, 40, h + 2); if (H01(1990 + i) > .5) { ctx.fillStyle = rgba(AMBER.lit, .5); ctx.fillRect(x + 12, 640 - h + 6, 3, 3); } }
  ctx.fillStyle = lin(ctx, 0, 340, 0, 800, [[0, '#121b50'], [1, '#0a1036']]); ctx.beginPath(); ctx.moveTo(740, 800); ctx.lineTo(740, 410);
  for (let x = 740; x < 1900; x += 116) { ctx.lineTo(x + 86, 350); ctx.lineTo(x + 116, 410); } ctx.lineTo(1900, 800); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let x = 740; x < 1900; x += 116) { ctx.fillStyle = rgba(CYAN.body, .16 + .06 * Math.sin(t * 1.4 + x)); ctx.beginPath(); ctx.moveTo(x + 88, 356); ctx.lineTo(x + 112, 406); ctx.lineTo(x + 88, 406); ctx.closePath(); ctx.fill(); } ctx.restore();
  ctx.fillStyle = rgba('#2c3d84', .4); for (let x = 760; x < 1900; x += 58) ctx.fillRect(x, 420, 2, 380);
  ctx.fillStyle = rgba(CYAN.body, .14); for (let x = 780; x < 1880; x += 58) if (x < 1180 || x > 1420) ctx.fillRect(x, 452, 30, 14);
  const [gx, gy, gw, gh] = GATE; halo(ctx, gx + gw / 2, gy + gh * .6, 420, .4, GOLD.base, GOLD.core);
  ctx.fillStyle = lin(ctx, 0, gy, 0, gy + gh, [[0, '#fff3d0'], [1, '#ffe0a0']]); ctx.fillRect(gx, gy, gw, gh);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 800, 0, 1100, [[0, rgba(GOLD.lit, .32)], [1, rgba(GOLD.lit, 0)]]); ctx.beginPath(); ctx.moveTo(gx, 800); ctx.lineTo(gx + gw, 800); ctx.lineTo(820, 1180); ctx.lineTo(-80, 1180); ctx.closePath(); ctx.fill(); ctx.restore();
}
// ---------------------------------------------------------------- the exchange (18.06)
const BOARD = [240, 110, 1440, 560], TILE = [1140, 170, 380, 214];
function tileVideo(ctx, R, t) {   // the live picture on the board: the studio video of the walking robot (the street screen grows out of it)
  const [x, y, w, h] = R, k = w / SCR[2]; ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.clip();
  ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-960, -490); studio(ctx, t, 230); bot(ctx, 960, 752, 430, t, { ph: t * 4.4, rim: 1 });
  ctx.restore(); ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.stroke();
}
function bell(ctx, x, y, r, ang) {   // the exchange bell, swinging from its beam
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = lin(ctx, -r, 0, r, 0, [[0, GOLD.shade], [.45, GOLD.base], [.7, GOLD.lit], [1, GOLD.shade]]);
  ctx.beginPath(); ctx.moveTo(-r * .18, 0); ctx.lineTo(r * .18, 0); ctx.quadraticCurveTo(r * .62, r * .1, r * .66, r * .8); ctx.quadraticCurveTo(r * .7, r * 1.05, r * 1.02, r * 1.18); ctx.lineTo(-r * 1.02, r * 1.18); ctx.quadraticCurveTo(-r * .7, r * 1.05, -r * .66, r * .8); ctx.quadraticCurveTo(-r * .62, r * .1, -r * .18, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = GOLD.deep; ctx.beginPath(); ctx.ellipse(0, r * 1.18, r * 1.0, r * .12, 0, 0, 7); ctx.fill(); ctx.fillStyle = GOLD.shade; ctx.beginPath(); ctx.arc(0, r * 1.26, r * .14, 0, 7); ctx.fill(); ctx.restore();
}
// ---------------------------------------------------------------- the street (18.07–18.08)
const SCR2 = [560, 150, 800, 450];
function street(ctx, t, o) {
  ctx.fillStyle = lin(ctx, 0, -300, 0, 840, [[0, '#060a24'], [1, '#0d1540']]); ctx.fillRect(-W, -H, W * 3, H * 2 + 840);
  ctx.fillStyle = '#101848'; ctx.fillRect(300, -300, 1400, 1140); ctx.fillStyle = rgba('#2c3d84', .16); for (let y = -280; y < 840; y += 26) ctx.fillRect(300, y, 1400, 1.5);
  ctx.fillStyle = '#0a0f30'; ctx.fillRect(-W, -300, W + 300, 1140); ctx.fillRect(1700, -300, W, 1140);
  for (let i = 0; i < 14; i++) { const x = H01(2001 + i) > .5 ? 60 + (i % 4) * 56 : 1760 + (i % 4) * 46, y = 120 + Math.floor(i / 4) * 150; if (H01(2031 + i) > .45) { ctx.fillStyle = rgba(AMBER.lit, .45); ctx.fillRect(x, y, 26, 38); } }
  const [x, y, w, h] = SCR2; ctx.fillStyle = '#05081c'; ctx.beginPath(); ctx.roundRect(x - 16, y - 16, w + 32, h + 32, 10); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.clip(); ctx.translate(960, 375); ctx.scale(.7, .7); ctx.translate(-960, -490); studio(ctx, t, o.v); ctx.restore();
  halo(ctx, 960, 700, 640, .22, '#2c4bb0', '#6f8fe0');
  ctx.fillStyle = lin(ctx, 0, 840, 0, 880, [[0, '#1a2558'], [1, '#121a48']]); ctx.fillRect(-W, 840, W * 3, 40); ctx.fillStyle = rgba(STEEL.lit, .25); ctx.fillRect(-W, 840, W * 3, 2);
  ctx.fillStyle = '#080c28'; ctx.fillRect(-W, 880, W * 3, H); ctx.fillStyle = rgba(P.cream, .22); for (let xx = -400; xx < 2400; xx += 160) ctx.fillRect(xx, 990, 80, 5);
  ctx.fillStyle = '#0c1238'; ctx.fillRect(1584, 300, 10, 540); ctx.fillRect(1540, 292, 64, 12); halo(ctx, 1548, 312, 120, .55, AMBER.base, AMBER.lit);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 312, 0, 860, [[0, rgba(AMBER.lit, .2)], [1, rgba(AMBER.lit, .03)]]); ctx.beginPath(); ctx.moveTo(1530, 312); ctx.lineTo(1566, 312); ctx.lineTo(1760, 860); ctx.lineTo(1300, 860); ctx.closePath(); ctx.fill(); ctx.restore();
}

// ======================================================================= PLACE 17 · the unit distance puzzle (pencil and paper)
const U17 = 92, C17 = [980, 500], PAPER17 = [600, 150, 760, 700];
const DOTS17 = (() => {
  const r = prng(1701), p = [C17.slice()]; p.push([C17[0] + U17 * Math.cos(-.45), C17[1] + U17 * Math.sin(-.45)]);
  const free = (x, y) => p.every(([a, b]) => Math.hypot(a - x, b - y) > 58), rnd = () => [700 + r() * 560, 230 + r() * 540];
  for (const th of [2.1, .9]) { for (let n = 0; n < 200; n++) { const [x, y] = rnd(), x2 = x + U17 * Math.cos(th), y2 = y + U17 * Math.sin(th); if (x2 > 690 && x2 < 1270 && y2 > 220 && y2 < 780 && free(x, y) && free(x2, y2)) { p.push([x, y], [x2, y2]); break; } } }
  for (let n = 0; n < 4000 && p.length < 36; n++) { const [x, y] = rnd(); if (free(x, y)) p.push([x, y]); }
  return p;
})();
const GRID17 = (() => { const g = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) g.push([C17[0] + (i - 2.5) * U17, C17[1] + (j - 2.5) * U17]); return g; })();
const MESSY17 = (() => { const a = 2 * Math.asin(1 / (2 * Math.sqrt(3))), hex = []; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const x = i + j * .5, y = j * Math.sqrt(3) / 2; if (Math.hypot(x, y) <= 2.0001) hex.push([x, y]); }
  const rot = hex.map(([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]).filter(([x, y]) => Math.hypot(x, y) > 1e-9);
  return [...hex, ...rot].map(([x, y]) => [C17[0] + x * U17, C17[1] + y * U17 * 1.0]); })();
const greedy = (from, to) => { const used = new Set(), out = new Array(from.length); const order = from.map((p, i) => i).sort((i, j) => Math.hypot(from[i][0] - C17[0], from[i][1] - C17[1]) - Math.hypot(from[j][0] - C17[0], from[j][1] - C17[1]));
  for (const i of order) { let best = -1, bd = 1e9; to.forEach((q, j) => { if (used.has(j)) return; const d = Math.hypot(q[0] - from[i][0], q[1] - from[i][1]); if (d < bd) { bd = d; best = j; } }); used.add(best); out[i] = best; } return out; };
const D2G = greedy(DOTS17, GRID17), G2M = greedy(GRID17, MESSY17);
const M_OF_DOT = DOTS17.map((p, i) => G2M[D2G[i]]), EXTRA17 = MESSY17.findIndex((p, j) => !M_OF_DOT.includes(j));
const GPAIRS = (() => { const e = []; const inv = new Array(36); D2G.forEach((g, i) => { inv[g] = i; }); for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { if (i < 5) e.push([inv[j * 6 + i], inv[j * 6 + i + 1]]); if (j < 5) e.push([inv[j * 6 + i], inv[(j + 1) * 6 + i]]); } return e; })();
const MPAIRS = (() => { const e = []; for (let i = 0; i < MESSY17.length; i++) for (let j = i + 1; j < MESSY17.length; j++) if (Math.abs(Math.hypot(MESSY17[i][0] - MESSY17[j][0], MESSY17[i][1] - MESSY17[j][1]) - U17) < .5) e.push([i, j]); return e; })();
function pencil(ctx, x, y, ang, len = 300) {   // the amber pencil, tip at (x, y)
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = rgba('#000010', .3); ctx.fillRect(40, 10, len - 40, 12);
  ctx.fillStyle = '#1b2244'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(12, -4); ctx.lineTo(12, 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.moveTo(12, -4); ctx.lineTo(38, -12); ctx.lineTo(38, 12); ctx.lineTo(12, 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -12, 0, 12, [[0, AMBER.lit], [.5, AMBER.base], [1, AMBER.shade]]); ctx.fillRect(38, -12, len - 70, 24); ctx.fillStyle = rgba(AMBER.shade, .55); ctx.fillRect(38, -2, len - 70, 3);
  ctx.fillStyle = STEEL.base; ctx.fillRect(len - 32, -12, 14, 24); ctx.fillStyle = PAPER.edge; ctx.beginPath(); ctx.roundRect(len - 18, -12, 18, 24, 5); ctx.fill(); ctx.restore();
}
// the tiles carrier (17.05 → 17.06): B appears tile by tile from the centre out, the grid's seams glow
const tileFn = (o = {}) => ({ k: 'fn', lead: o.lead ?? .45, dur: o.dur ?? 1.15, fn: (ctx, u, dA, dB) => {
  dA(ctx); const c = o.cell ?? 120, cols = Math.ceil(W / c), rows = Math.ceil(H / c), md = Math.hypot(W, H) / 2; ctx.save(); ctx.beginPath();
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const x = i * c, y = j * c, d = Math.hypot(x + c / 2 - W / 2, y + c / 2 - H / 2) / md, k = quartIO(clamp(u * 1.9 - d * .9)); if (k <= 0) continue; const w = c * k; ctx.rect(x + (c - w) / 2, y + (c - w) / 2, w, w); }
  ctx.clip(); dB(ctx); ctx.restore();
  const g = Math.sin(Math.PI * clamp(u)) * .35; if (g > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, g); for (let i = 1; i < cols; i++) ctx.fillRect(i * c - 1, 0, 2, H); for (let j = 1; j < rows; j++) ctx.fillRect(0, j * c - 1, W, 2); ctx.restore(); } } });
// ---------------------------------------------------------------- the city from above (17.06; rides 16.09)
function blocksTop(ctx, t, o) {   // blocks (roofs with small units, warm skylights), streets, lamps at the crossings; period o.p, street o.st
  const p = o.p, st = o.st, x0 = o.x0, x1 = o.x1, y0 = o.y0, y1 = o.y1, ox = o.ox ?? 0, oy = o.oy ?? 0;
  ctx.fillStyle = '#060a22'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  const i0 = Math.floor((x0 - ox) / p) - 1, i1 = Math.ceil((x1 - ox) / p) + 1, j0 = Math.floor((y0 - oy) / p) - 1, j1 = Math.ceil((y1 - oy) / p) + 1;
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    const bx = ox + i * p + st / 2, by = oy + j * p + st / 2, bw = p - st, hs = H01(i * 7919 + j * 104729 + 17);
    ctx.fillStyle = mixHex('#141d4e', '#1d2a66', hs); ctx.fillRect(bx, by, bw, bw);
    ctx.fillStyle = rgba('#2c3d84', .5); ctx.fillRect(bx, by, bw, 2); ctx.fillRect(bx, by, 2, bw);
    if (o.detail !== false) { const n = 1 + Math.floor(hs * 3); for (let k = 0; k < n; k++) { const q = H01(i * 31 + j * 57 + k * 13 + 5); ctx.fillStyle = mixHex('#0c1240', '#26357a', q); ctx.fillRect(bx + bw * (.12 + .6 * q), by + bw * (.15 + .55 * H01(i * 3 + j * 11 + k)), bw * .18, bw * .14); }
      if (hs > .35) { ctx.fillStyle = rgba(AMBER.lit, .55 + .2 * Math.sin(t * .5 + i + j)); ctx.fillRect(bx + bw * .7, by + bw * .7, bw * .08, bw * .08); } }
  }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const x = ox + i * p, y = oy + j * p; if (o.lamps !== false) { ctx.fillStyle = rad(ctx, x, y, st * 1.2, [[0, rgba(AMBER.lit, .5)], [1, rgba(AMBER.lit, 0)]]); ctx.fillRect(x - st * 1.2, y - st * 1.2, st * 2.4, st * 2.4); } }
  ctx.restore();
}
function carTop(ctx, x, y, ang, s, o = {}) {   // a car seen from above: dark body, cream headlights + beams, amber rear lights; o.taxi: cyan ring
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 30, 0, 150, 0, [[0, rgba('#fff3cf', .3 * (o.beam ?? 1))], [1, rgba('#fff3cf', 0)]]); ctx.beginPath(); ctx.moveTo(30, -10); ctx.lineTo(150, -34); ctx.lineTo(150, 34); ctx.lineTo(30, 10); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle = o.col || '#1b2660'; ctx.beginPath(); ctx.roundRect(-32, -15, 64, 30, 8); ctx.fill(); ctx.fillStyle = '#0a1034'; ctx.beginPath(); ctx.roundRect(-14, -12, 30, 24, 5); ctx.fill();
  ctx.fillStyle = '#fff3cf'; ctx.fillRect(28, -12, 4, 6); ctx.fillRect(28, 6, 4, 6); ctx.fillStyle = AMBER.base; ctx.fillRect(-32, -12, 3, 6); ctx.fillRect(-32, 6, 3, 6);
  if (o.brake) { halo(ctx, -32, -9, 12, .6 * o.brake, AMBER.base, AMBER.lit); halo(ctx, -32, 9, 12, .6 * o.brake, AMBER.base, AMBER.lit); }
  if (o.taxi) { ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.arc(2, 0, 4, 0, 7); ctx.fill(); }
  ctx.restore(); if (o.taxi) scanRing(ctx, x, y, (o.ring ?? 40) * s, o.t ?? 0, { a: o.taxi, think: .6 });
}

// ======================================================================= PLACE 16 · the car with nobody up front
// the robotaxi from the side: calm modern body, empty front seats lit by the dashboard, the roof sensor with a turning cyan band. Local units
// (length 420), ground y = 0, front to +x. o { door 0..1, rider 0..1, dash, beam, roll (wheel turn), a }
function taxiSide(ctx, x, y, s, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s * (o.dir ?? 1), s); ctx.lineJoin = 'round';
  if ((o.beam ?? 1) > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 205, 0, 640, 0, [[0, rgba('#fff3cf', .3 * (o.beam ?? 1))], [1, rgba('#fff3cf', 0)]]); ctx.beginPath(); ctx.moveTo(205, -50); ctx.lineTo(640, -100); ctx.lineTo(640, 8); ctx.lineTo(205, -38); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = rgba('#000008', .55); ctx.beginPath(); ctx.ellipse(0, 2, 232, 10, 0, 0, 7); ctx.fill();
  const body = new Path2D(); body.moveTo(-212, -26); body.lineTo(-216, -60); body.quadraticCurveTo(-212, -74, -186, -78); body.lineTo(-150, -84); body.quadraticCurveTo(-118, -122, -70, -124); body.lineTo(52, -124); body.quadraticCurveTo(84, -122, 116, -86); body.lineTo(186, -74); body.quadraticCurveTo(212, -68, 214, -44); body.lineTo(212, -26); body.closePath();
  ctx.fillStyle = lin(ctx, 0, -124, 0, -26, [[0, '#2b3a78'], [.45, '#1a2558'], [1, '#0d143c']]); ctx.fill(body);
  ctx.strokeStyle = rgba(STEEL.lit, .25); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-200, -64); ctx.lineTo(190, -60); ctx.stroke();
  const win = new Path2D(); win.moveTo(-142, -84); win.quadraticCurveTo(-112, -116, -70, -117); win.lineTo(50, -117); win.quadraticCurveTo(78, -115, 104, -86); win.closePath();
  ctx.fillStyle = lin(ctx, 0, -117, 0, -84, [[0, '#101a48'], [1, '#1c2a66']]); ctx.fill(win);
  ctx.save(); ctx.clip(win); const dg = o.dash ?? 1;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 92, -90, 70, [[0, rgba(CYAN.core, .55 * dg)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(20, -130, 140, 60); ctx.restore();
  ctx.fillStyle = '#0a1034'; ctx.beginPath(); ctx.roundRect(22, -110, 22, 30, 6); ctx.fill(); ctx.beginPath(); ctx.roundRect(26, -118, 16, 10, 4); ctx.fill();
  ctx.strokeStyle = '#0a1034'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(74, -96, 5, 12, .3, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-96, -108, 24, 28, 6); ctx.fill(); ctx.beginPath(); ctx.roundRect(-92, -116, 16, 10, 4); ctx.fill();
  const rd = clamp(o.rider ?? 0); if (rd > 0) { halo(ctx, -66, -100, 46, .55 * rd, AMBER.base, AMBER.lit); ctx.save(); ctx.globalAlpha *= rd; ctx.fillStyle = mixHex(P.ind2, '#000', .2); ctx.beginPath(); ctx.arc(-62, -106, 8, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(-76, -98, 28, 20, 8); ctx.fill();
    ctx.strokeStyle = rgba(AMBER.lit, .75); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(-62, -106, 8.5, Math.PI * .9, Math.PI * 1.7); ctx.stroke(); ctx.restore(); }
  ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba('#9fb4f2', .1); ctx.beginPath(); ctx.moveTo(-40, -117); ctx.lineTo(-10, -117); ctx.lineTo(-60, -84); ctx.lineTo(-90, -84); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#121a4a'; ctx.fillRect(-16, -118, 9, 36);
  ctx.strokeStyle = rgba('#05081c', .7); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-12, -82); ctx.lineTo(-14, -30); ctx.moveTo(100, -82); ctx.lineTo(96, -32); ctx.moveTo(-140, -82); ctx.lineTo(-136, -40); ctx.stroke();
  const dr = clamp(o.door ?? 0); if (dr > 0) {   // (MD: the door was a flat box that shrank) the rear door swings out toward us on its front hinge
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, -84, 0, 150, [[0, rgba(AMBER.lit, .3 * dr)], [1, rgba(AMBER.base, 0)]]); ctx.beginPath(); ctx.ellipse(-90, 4, 150, 16, 0, 0, 7); ctx.fill(); ctx.restore();   // cabin light on the road
    ctx.fillStyle = '#070b26'; ctx.fillRect(-136, -84, 122, 56); ctx.fillStyle = rad(ctx, -70, -86, 96, [[0, mixHex('#070b26', AMBER.lit, .5 * dr)], [.55, mixHex('#070b26', AMBER.base, .22 * dr)], [1, rgba('#070b26', 0)]]); ctx.fillRect(-136, -84, 122, 56);   // the opening: dark, a warm pool from the dome light
    ctx.fillStyle = mixHex('#0c1238', '#3a2836', .55 * dr); ctx.beginPath(); ctx.roundRect(-128, -80, 46, 46, 8); ctx.fill(); ctx.strokeStyle = rgba(AMBER.lit, .45 * dr); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-128, -60); ctx.quadraticCurveTo(-128, -80, -112, -80); ctx.lineTo(-90, -80); ctx.stroke();   // seat back, lit edge
    ctx.fillStyle = mixHex('#0c1238', '#3a2a3e', .45 * dr); ctx.fillRect(-132, -38, 112, 8); ctx.strokeStyle = '#03051a'; ctx.lineWidth = 3; ctx.strokeRect(-136, -84, 122, 56);   // the sill, the door jamb
    halo(ctx, -78, -70, 70, .38 * dr, AMBER.base, AMBER.lit);
    const th = sineIO(dr) * 1.2, cw = Math.cos(th), sn = Math.sin(th), xe = -14 - 122 * cw, g = 1 + .16 * sn, ym = -56, hT = 28, ex = 12 * sn;   // foreshortened, the free edge nearer (taller)
    const top = (u) => ym - hT * lerp(1, g, u) - 2 * u * sn, bot = (u) => ym + hT * lerp(1, g, u) + 6 * u * sn;
    ctx.fillStyle = lin(ctx, -14, 0, xe - 1, 0, [[0, '#1a2558'], [1, mixHex('#22306e', '#3b4d8e', sn)]]); ctx.beginPath(); ctx.moveTo(-14, top(0)); ctx.lineTo(xe, top(1)); ctx.lineTo(xe, bot(1)); ctx.lineTo(-14, bot(0)); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = mixHex('#1a2558', '#33437e', .6); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-14, top(0)); ctx.lineTo(-14, top(0) - 30); ctx.lineTo(xe + 8 * cw, top(1) - 30 * g); ctx.lineTo(xe, top(1)); ctx.stroke();   // its window frame
    ctx.fillStyle = mixHex('#0a1034', '#2c3a7c', .5); ctx.beginPath(); ctx.moveTo(xe, top(1)); ctx.lineTo(xe - ex, top(1) + 2); ctx.lineTo(xe - ex, bot(1) - 2); ctx.lineTo(xe, bot(1)); ctx.closePath(); ctx.fill();   // the edge face
    ctx.strokeStyle = rgba(AMBER.lit, .55 * dr); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(xe - ex, top(1) + 2); ctx.lineTo(xe - ex, bot(1) - 2); ctx.stroke();
    ctx.strokeStyle = rgba(STEEL.lit, .3); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-14, ym - 8); ctx.lineTo(xe, ym - 8 * g); ctx.stroke(); }
  for (const wx of [-128, 128]) { ctx.fillStyle = '#05081c'; ctx.beginPath(); ctx.arc(wx, -26, 32, 0, 7); ctx.fill(); ctx.fillStyle = '#2a356e'; ctx.beginPath(); ctx.arc(wx, -26, 18, 0, 7); ctx.fill();
    ctx.save(); ctx.translate(wx, -26); ctx.rotate(o.roll ?? 0); ctx.strokeStyle = '#141c4c'; ctx.lineWidth = 3; for (let i = 0; i < 5; i++) { ctx.rotate(Math.PI * 2 / 5); ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(16, 0); ctx.stroke(); } ctx.restore(); }
  ctx.fillStyle = '#fff3cf'; ctx.beginPath(); ctx.roundRect(198, -60, 16, 8, 3); ctx.fill(); halo(ctx, 208, -56, 26, .5, '#fff3cf', '#ffffff');
  ctx.fillStyle = AMBER.base; ctx.beginPath(); ctx.roundRect(-216, -62, 10, 12, 3); ctx.fill(); halo(ctx, -212, -56, 22, .45, AMBER.base, AMBER.lit);
  ctx.fillStyle = '#141c4c'; ctx.beginPath(); ctx.roundRect(-26, -132, 52, 9, 3); ctx.fill();
  ctx.fillStyle = lin(ctx, -22, 0, 22, 0, [[0, '#0c1238'], [.6, '#24306a'], [1, '#101848']]); ctx.beginPath(); ctx.roundRect(-20, -158, 40, 28, 9); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-20, -145); ctx.lineTo(20, -145); ctx.stroke();
  halo(ctx, -20 + 40 * (.5 + .5 * Math.sin(t * 5.2)), -145, 16, .85, CYAN.body, CYAN.core); halo(ctx, 0, -145, 34, .3, CYAN.body, CYAN.core); ctx.restore();
  ctx.restore();
}
const TX16 = { x: 900, y: 780, s: 2 }, SENSOR16 = [900, 780 - 145 * 2];
const PHXB = (() => { const r = prng(1603), b = []; let x = -500; while (x < 2600) { const w = 90 + r() * 170, h = 40 + r() * 110; b.push([x, w, h, r()]); x += w + 10 + r() * 50; } return b; })();
const PALMS = [[230, 300], [1460, 360], [1720, 330], [2080, 380], [-160, 340]];
function palm(ctx, x, y, h, t, col) {
  ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 14, y - h * .5, x + 6, y - h); ctx.stroke();
  ctx.fillStyle = col; for (let i = 0; i < 9; i++) { const q = -Math.PI / 2 + (i - 4) * .38 + .04 * Math.sin(t * .9 + i), L = 70 + (i % 3) * 14; ctx.save(); ctx.translate(x + 6, y - h); ctx.rotate(q); ctx.beginPath(); ctx.moveTo(0, -3); ctx.quadraticCurveTo(L * .5, -10, L, 6 + Math.abs(i - 4) * 4); ctx.quadraticCurveTo(L * .5, 4, 0, 3); ctx.closePath(); ctx.fill(); ctx.restore(); }
}
function phoenix(ctx, t) {   // Phoenix at night: low buildings, palms, the mountain line, warm street lamps
  ctx.fillStyle = lin(ctx, 0, -300, 0, 760, [[0, '#04061c'], [.7, '#121c52'], [1, '#2a2f6a']]); ctx.fillRect(-W, -H, W * 3, H * 2 + 760);
  halo(ctx, 960, 760, 1100, .25, '#5a4a8a', '#c79a7a');
  ctx.fillStyle = '#0d1442'; ctx.beginPath(); ctx.moveTo(-600, 700); for (let x = -600; x <= 2600; x += 60) ctx.lineTo(x, 640 - 70 * Math.sin(x * .0032 + .8) ** 2 - 30 * Math.sin(x * .011)); ctx.lineTo(2600, 760); ctx.lineTo(-600, 760); ctx.closePath(); ctx.fill();
  for (const [x, w, h, q] of PHXB) { ctx.fillStyle = mixHex('#0b1238', '#141d4e', q); ctx.fillRect(x, 730 - h, w, h + 40); ctx.fillStyle = rgba(AMBER.lit, .45); for (let k = 0; k < 3; k++) if (H01(Math.round(x) + k) > .45) ctx.fillRect(x + 14 + k * (w / 3.2), 730 - h + 18, 10, 12); }
  for (const [x, h] of PALMS) palm(ctx, x, 744, h, t, '#070b26');
  ctx.fillStyle = lin(ctx, 0, 740, 0, 1100, [[0, '#121a48'], [1, '#05081c']]); ctx.fillRect(-W, 740, W * 3, H * 2); ctx.fillStyle = rgba(STEEL.lit, .2); ctx.fillRect(-W, 742, W * 3, 2);
  ctx.fillStyle = rgba(P.cream, .22); for (let x = -600; x < 2600; x += 190) ctx.fillRect(x, 880, 96, 6);
  for (const x of [-300, 520, 1340, 2160]) { ctx.fillStyle = '#0a1034'; ctx.fillRect(x, 470, 8, 272); ctx.fillRect(x - 30, 466, 40, 8); halo(ctx, x - 26, 478, 110, .45, AMBER.base, AMBER.lit); }
}
const LIDAR = (() => { const r = prng(1604), p = []; for (let i = 0; i < 260; i++) { const k = r(); let x, y; if (k < .5) { x = 1350 + r() * 950; y = 770 + r() * (60 + (x - 1350) * .08); } else if (k < .85) { const b = PHXB.filter(([bx, bw]) => bx + bw > 1300 && bx < 2400); const [bx, bw, bh] = b[Math.floor(r() * b.length)]; x = bx + r() * bw; y = 730 - r() * bh; } else { const [px, ph] = PALMS[1 + Math.floor(r() * 3)]; x = px + 6 + r() * 8; y = 744 - r() * ph; } p.push([x, y, r()]); } return p; })();
function cabin(ctx, t, o) {   // inside the robotaxi: the road through the windshield, the dashboard, the wheel turning by itself, the pedals
  ctx.fillStyle = lin(ctx, 0, 0, 0, 470, [[0, '#04061a'], [.7, '#101a4c'], [1, '#1d2a66']]); ctx.fillRect(-W, -H, W * 3, H + 470);
  halo(ctx, 960, 330, 700, .3, '#3150a8', '#8ea6ee');
  ctx.fillStyle = '#0a1034'; ctx.beginPath(); ctx.moveTo(-W, 470); ctx.lineTo(560, 340); ctx.lineTo(1360, 340); ctx.lineTo(W * 2, 470); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(P.cream, .5); for (let i = 0; i < 6; i++) { const q = ((t * .9 + i / 6) % 1), y = lerp(345, 480, q * q), w = lerp(2, 16, q * q); ctx.fillRect(960 - w / 2, y, w, lerp(4, 30, q * q)); }
  for (let i = 0; i < 4; i++) { const q = ((t * .45 + i / 4) % 1), e = q * q, sx = lerp(0, 700, e); for (const sg of [-1, 1]) { const x = 960 + sg * (70 + sx), y = lerp(340, 180, e); ctx.fillStyle = '#060a24'; ctx.fillRect(x - 2, y, 4, lerp(10, 300, e)); halo(ctx, x, y, lerp(8, 60, e), .5, AMBER.base, AMBER.lit); } }
  ctx.fillStyle = '#04061a'; ctx.fillRect(-W, -H, W * 3, H + 40); ctx.beginPath(); ctx.moveTo(-W, -40); ctx.lineTo(200, -40); ctx.lineTo(-40, 520); ctx.lineTo(-W, 520); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(W * 2, -40); ctx.lineTo(1720, -40); ctx.lineTo(1960, 520); ctx.lineTo(W * 2, 520); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 440, 0, 700, [[0, '#121a48'], [1, '#070b26']]); ctx.beginPath(); ctx.moveTo(-W, 520); ctx.quadraticCurveTo(960, 410, W * 2, 520); ctx.lineTo(W * 2, 1100); ctx.lineTo(-W, 1100); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .55); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(100, 492); ctx.quadraticCurveTo(960, 420, 1820, 492); ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#060a24'; ctx.beginPath(); ctx.roundRect(1240, 470, 300, 130, 12); ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1270, 580); ctx.quadraticCurveTo(1360, 520, 1420, 540); ctx.quadraticCurveTo(1480, 556, 1510, 500); ctx.stroke(); halo(ctx, 1270 + 240 * ((t * .2) % 1), 560, 10, .8, CYAN.body, CYAN.core); ctx.restore();
  ctx.fillStyle = lin(ctx, 0, 1060, 0, 1600, [[0, '#080c28'], [1, '#03051a']]); ctx.fillRect(-W, 1060, W * 3, 800);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 1300, 0, 1500, [[0, rgba(CYAN.body, 0)], [1, rgba(CYAN.body, .16)]]); ctx.fillRect(600, 1300, 720, 200); ctx.restore();
  const pd = o.pedal ?? 0; for (const [px, w, hh, a0] of [[860, 120, 70, 0], [1080, 60, 120, pd]]) { ctx.save(); ctx.translate(px, 1160); ctx.rotate(-a0); ctx.fillStyle = '#141c4c'; ctx.fillRect(-5, 0, 10, 170); ctx.translate(0, 170);
    ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, '#1a2558'], [1, '#2b3a78']]); ctx.beginPath(); ctx.roundRect(-w / 2, 0, w, hh, 10); ctx.fill(); ctx.fillStyle = rgba(STEEL.lit, .25); for (let k = 0; k < 4; k++) ctx.fillRect(-w / 2 + 8, 12 + k * (hh - 20) / 4, w - 16, 3); ctx.restore(); }
  const wa = o.wheel ?? 0, wx = 960, wy = 760, R = 250; ctx.fillStyle = '#0c1238'; ctx.fillRect(wx - 40, wy, 80, 340);
  ctx.save(); ctx.translate(wx, wy); ctx.rotate(wa); ctx.strokeStyle = '#141c4c'; ctx.lineWidth = 40; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.stroke();
  ctx.strokeStyle = rgba(STEEL.lit, .3); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, R + 12, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  ctx.fillStyle = '#121a48'; for (const q of [Math.PI / 2, Math.PI * 7 / 6, -Math.PI / 6]) { ctx.save(); ctx.rotate(q); ctx.fillRect(60, -16, R - 70, 32); ctx.restore(); }
  ctx.fillStyle = '#172058'; ctx.beginPath(); ctx.arc(0, 0, 78, 0, 7); ctx.fill(); ctx.restore(); scanRing(ctx, wx, wy, 34, t, { a: .9, think: .5 });
}
// our robotaxi from behind (16.05): low wide body, tapered glass cabin, a full-width amber light bar, tyres, the roof sensor and its cyan ring.
// The rear window keeps the rectangle RWIN16 (x ± w*.38, y - h*.92 … y - h*.58) that 16.03 pulls out of.
function carRear(ctx, x, y, w, h, t) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = rad(ctx, 0, 0, w * .62, [[0, 'rgba(2,3,14,.75)'], [1, 'rgba(2,3,14,0)']]); ctx.beginPath(); ctx.ellipse(0, -h * .01, w * .62, h * .07, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#05071a'; for (const sg of [-1, 1]) { ctx.beginPath(); ctx.roundRect(sg * w * .43 - w * .075, -h * .2, w * .15, h * .2, w * .03); ctx.fill(); }
  const body = new Path2D(); body.moveTo(-w * .47, -h * .1); body.lineTo(-w * .5, -h * .4); body.quadraticCurveTo(-w * .5, -h * .56, -w * .45, -h * .57); body.lineTo(w * .45, -h * .57); body.quadraticCurveTo(w * .5, -h * .56, w * .5, -h * .4); body.lineTo(w * .47, -h * .1);
  body.quadraticCurveTo(w * .46, -h * .05, w * .4, -h * .05); body.lineTo(-w * .4, -h * .05); body.quadraticCurveTo(-w * .46, -h * .05, -w * .47, -h * .1); body.closePath();
  ctx.fillStyle = lin(ctx, 0, -h * .57, 0, -h * .05, [[0, '#1b2660'], [.35, '#141d52'], [1, '#0b1138']]); ctx.fill(body);
  const cab = new Path2D(); cab.moveTo(-w * .43, -h * .56); cab.lineTo(-w * .33, -h * .95); cab.quadraticCurveTo(-w * .31, -h * 1.0, -w * .25, -h * 1.0); cab.lineTo(w * .25, -h * 1.0); cab.quadraticCurveTo(w * .31, -h * 1.0, w * .33, -h * .95); cab.lineTo(w * .43, -h * .56); cab.closePath();
  ctx.fillStyle = lin(ctx, 0, -h, 0, -h * .56, [[0, '#18235c'], [1, '#101848']]); ctx.fill(cab);
  const gl = new Path2D(); gl.moveTo(-w * .38, -h * .58); gl.lineTo(-w * .3, -h * .92); gl.lineTo(w * .3, -h * .92); gl.lineTo(w * .38, -h * .58); gl.closePath();
  ctx.fillStyle = lin(ctx, 0, -h * .92, 0, -h * .58, [[0, '#0d1648'], [1, '#060a26']]); ctx.fill(gl);
  ctx.save(); ctx.clip(gl); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .12); ctx.fill(gl);
  for (let i = 0; i < 4; i++) { const u = ((t * .23 + i * .29) % 1.4) - .2, sx = lerp(-w * .5, w * .5, u); ctx.fillStyle = lin(ctx, sx - w * .06, 0, sx + w * .06, 0, [[0, rgba(AMBER.lit, 0)], [.5, rgba(AMBER.lit, .16)], [1, rgba(AMBER.lit, 0)]]); ctx.beginPath(); ctx.moveTo(sx - w * .05, -h * .58); ctx.lineTo(sx + w * .03, -h * .92); ctx.lineTo(sx + w * .07, -h * .92); ctx.lineTo(sx - w * .01, -h * .58); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = rgba('#9fb4f2', .35); ctx.lineWidth = Math.max(1, w * .008); ctx.beginPath(); ctx.moveTo(-w * .33, -h * .95); ctx.quadraticCurveTo(-w * .31, -h * 1.0, -w * .25, -h * 1.0); ctx.lineTo(w * .25, -h * 1.0); ctx.quadraticCurveTo(w * .31, -h * 1.0, w * .33, -h * .95); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-w * .45, -h * .57); ctx.lineTo(w * .45, -h * .57); ctx.stroke();
  ctx.fillStyle = '#080c2a'; ctx.beginPath(); ctx.roundRect(-w * .13, -h * .3, w * .26, h * .1, w * .01); ctx.fill(); ctx.fillStyle = rgba(P.cream, .1); ctx.fillRect(-w * .11, -h * .285, w * .22, h * .07);
  ctx.fillStyle = '#070b26'; ctx.beginPath(); ctx.roundRect(-w * .46, -h * .14, w * .92, h * .06, h * .03); ctx.fill();
  const by = -h * .47; ctx.fillStyle = '#1a0c10'; ctx.fillRect(-w * .485, by - h * .024, w * .97, h * .048);
  ctx.fillStyle = lin(ctx, -w * .48, 0, w * .48, 0, [[0, AMBER.lit], [.12, AMBER.base], [.22, '#c45a2a'], [.78, '#c45a2a'], [.88, AMBER.base], [1, AMBER.lit]]); ctx.fillRect(-w * .48, by - h * .013, w * .96, h * .026);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const sg of [-1, 1]) halo(ctx, sg * w * .42, by, w * .14, .6, AMBER.base, AMBER.lit); halo(ctx, 0, by, w * .5, .1, AMBER.shade, AMBER.base);
  ctx.restore();
  ctx.fillStyle = '#0c1240'; ctx.beginPath(); ctx.roundRect(-w * .07, -h * 1.07, w * .14, h * .07, w * .02); ctx.fill(); ctx.fillStyle = rgba(CYAN.body, .7); ctx.fillRect(-w * .05, -h * 1.05, w * .1, Math.max(1, h * .012));
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .85); ctx.lineWidth = Math.max(1.5, w * .013); ctx.beginPath(); ctx.ellipse(0, -h * 1.17, w * .3, w * .06, 0, 0, 7); ctx.stroke();
  halo(ctx, 0, -h * 1.17, w * .34, .14, CYAN.deep, CYAN.body); ctx.restore();
  ctx.restore();
}
function boulevard(ctx, t, o) {   // a night boulevard in depth, full of cars; the robotaxis carry a small cyan ring
  const VP = [960, 420], f = 600, hc = 1.5, pr = (X, Z) => [VP[0] + f * X / Z, VP[1] + f * hc / Z];
  ctx.fillStyle = lin(ctx, 0, -300, 0, 420, [[0, '#03051a'], [1, '#18235e']]); ctx.fillRect(-W, -H, W * 3, H + 420); halo(ctx, 960, 420, 900, .3, '#3150a8', '#9fb4f2');
  ctx.fillStyle = '#080c28'; ctx.fillRect(-W, 420, W * 3, H * 2);
  for (const sg of [-1, 1]) for (let k = 0; k < 14; k++) { const Z0 = 4 + k * 5.2, Z1 = Z0 + 4.4, X = sg * 11, h = 10 + H01(1650 + k + (sg + 1) * 20) * 22; const [ax, ay] = pr(X, Z0), [bx, by] = pr(X, Z1), tA = VP[1] - (ay - VP[1]) * h / hc * .5 / 1, tB = VP[1] - (by - VP[1]) * h / hc * .5;
    ctx.fillStyle = mixHex('#0d1544', '#18235e', (k % 3) / 3); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(bx, tB); ctx.lineTo(ax, tA); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(AMBER.lit, .45); for (let r = 1; r < 6; r++) for (let c = 0; c < 3; c++) if (H01(k * 97 + r * 7 + c * 3 + sg) > .5) { const u = (c + .5) / 3, x = lerp(ax, bx, u), yb = lerp(ay, by, u), yt = lerp(tA, tB, u), y = lerp(yb, yt, r / 6); ctx.fillRect(x - 3, y, 6 * (1 - u * .5) * (900 / Math.max(300, Math.abs(x - 960) + 300)), 5); } }
  ctx.strokeStyle = rgba(P.cream, .25); ctx.lineWidth = 3; for (const X of [-7, -3.5, 3.5, 7]) { const [x0, y0] = pr(X, 1.3), [x1, y1] = pr(X, 90); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
  for (const sg of [-1, 1]) for (let k = 0; k < 10; k++) { const Z = 3 + k * 8 - ((t * 2) % 8); if (Z < 1.2) continue; const [x, y] = pr(sg * 8.6, Z), h = f * 5 / Z; ctx.fillStyle = '#060a24'; ctx.fillRect(x - 600 / Z, y - h, 1200 / Z, h); halo(ctx, x, y - h, 900 / Z + 4, .5, AMBER.base, AMBER.lit); }
  const cars = []; for (let i = 0; i < (o.n ?? 70); i++) { const lane = [-5.25, -1.75, 1.75, 5.25][i % 4], away = lane > 0, sp = 9 + H01(1700 + i) * 5, ph = H01(1760 + i) * 90; let Z = away ? 2 + ((ph + t * sp) % 90) : 92 - ((ph + t * sp) % 90); if (o.dens != null && H01(1820 + i) > o.dens) continue; cars.push([lane, Z, away, H01(1880 + i) < .45]); }
  cars.sort((p, q) => q[1] - p[1]);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [X, Z, away, taxi] of cars) { if (Z < 1.6) continue; const [xl, y] = pr(X - .75, Z), [xr] = pr(X + .75, Z), r = Math.max(1.2, 70 / Z), col = away ? AMBER.base : '#fff3cf';
    halo(ctx, xl, y - r, r * 3, .7, col, away ? AMBER.lit : '#ffffff'); halo(ctx, xr, y - r, r * 3, .7, col, away ? AMBER.lit : '#ffffff');
    if (taxi) { const [xc, yc] = pr(X, Z); ctx.strokeStyle = rgba(CYAN.body, .8); ctx.lineWidth = Math.max(1, 6 / Z); ctx.beginPath(); ctx.ellipse(xc, yc - f * 1.55 / Z, f * .6 / Z, f * .14 / Z, 0, 0, 7); ctx.stroke(); } }
  ctx.restore();
  if (o.fg) { const Z = o.fgZ, [x, y] = pr(1.75, Z); carRear(ctx, x, y, f * 1.9 / Z, f * 1.5 / Z, t); }
}
const FGZ16 = 4.2, RWIN16 = (() => { const f = 600, x = 960 + f * 1.75 / FGZ16, y = 420 + f * 1.5 / FGZ16, w = f * 1.9 / FGZ16, h = f * 1.5 / FGZ16; return [x - w * .38, y - h * .92, w * .76, h * .34]; })();
// ---------------------------------------------------------------- the US map (16.06): equirectangular, lat 38 as the centre
const USO = [[-124.7, 48.4], [-123, 49], [-95.2, 49], [-95.2, 49.4], [-89.5, 48], [-84.6, 46.5], [-82.5, 43], [-83, 42.3], [-79, 42.8], [-76, 44], [-75, 45], [-71.5, 45], [-70, 46.7], [-69.2, 47.4], [-67.8, 47.1], [-67, 45],
  [-70, 43.7], [-70.6, 42.6], [-70, 41.8], [-71.5, 41.3], [-74, 40.6], [-74, 39], [-75.5, 38.4], [-76, 37], [-75.5, 35.2], [-77.9, 34], [-79, 33.2], [-80.9, 32], [-81.4, 30.5], [-80.6, 28.4], [-80.1, 26.5], [-80.4, 25.2], [-81.1, 25.1], [-81.8, 26.1],
  [-82.6, 27.8], [-83, 29.1], [-84, 30], [-85.4, 29.7], [-87, 30.4], [-88.5, 30.3], [-89.6, 30.2], [-89.2, 29.2], [-90.5, 29.1], [-92.3, 29.6], [-94, 29.7], [-95, 29.2], [-97.2, 27.8], [-97.4, 26], [-99.5, 27.5], [-101, 29.8], [-103, 29], [-104.5, 29.7],
  [-106.5, 31.8], [-108.2, 31.8], [-108.2, 31.3], [-111.1, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-121.9, 36.6], [-122.5, 37.8], [-123.8, 39.5], [-124.4, 40.4], [-124.2, 42], [-124, 44], [-124, 46.3]];
const mapP = ([lon, lat]) => [960 + (lon + 96) * Math.cos(38 * Math.PI / 180) * 26, 452 + (38 - lat) * 26];
const CITIES = [[-122.42, 37.77], [-118.24, 34.05], [-117.16, 32.72], [-115.14, 36.17], [-112.07, 33.45], [-104.99, 39.74], [-98.49, 29.42], [-97.74, 30.27], [-96.8, 32.78], [-95.37, 29.76], [-86.78, 36.16], [-84.39, 33.75], [-81.38, 28.54], [-80.19, 25.76], [-77.04, 38.9]].sort((p, q) => p[0] - q[0]).map(mapP);
const PHX = mapP([-112.07, 33.45]), MIA = mapP([-80.19, 25.76]);
// ---------------------------------------------------------------- the test oval and the street (16.07–16.08), top view
const OV = { cx: 700, cy: 560, a: 200, r: 180 }, OVL = 2 * 2 * OV.a + 2 * Math.PI * OV.r;
function ovalAt(L) {   // clockwise on screen from the left end of the top straight (heading right)
  L = ((L % OVL) + OVL) % OVL; const S = 2 * OV.a, C = Math.PI * OV.r;
  if (L < S) return [OV.cx - OV.a + L, OV.cy - OV.r, 0];
  if (L < S + C) { const q = -Math.PI / 2 + (L - S) / OV.r; return [OV.cx + OV.a + Math.cos(q) * OV.r, OV.cy + Math.sin(q) * OV.r, q + Math.PI / 2]; }
  if (L < 2 * S + C) return [OV.cx + OV.a - (L - S - C), OV.cy + OV.r, Math.PI];
  const q = Math.PI / 2 + (L - 2 * S - C) / OV.r; return [OV.cx - OV.a + Math.cos(q) * OV.r, OV.cy + Math.sin(q) * OV.r, q + Math.PI / 2];
}
const LANES16 = [327, 382, 437, 492], STOP16 = 1712;
// ---------------------------------------------------------------- every ride (16.09): the city from far above, each ride an amber light in a cyan ring
const RIDES = (() => { const r = prng(1609), p = []; for (let i = 0; i < 900; i++) { const hz = r() < .5, line = Math.round((r() - .5) * 26), dir = r() < .5 ? -1 : 1; p.push([hz, line, dir, r() * 8000, 40 + r() * 70]); } return p; })();
// ---------------------------------------------------------------- home (16.10)
const ROADY = 790, LAMP16 = [640, 556];
function home(ctx, t) {
  ctx.fillStyle = lin(ctx, 0, -300, 0, 760, [[0, '#03051a'], [1, '#141d52']]); ctx.fillRect(-W, -H, W * 3, H * 2); halo(ctx, 1500, 700, 800, .2, '#5a4a8a', '#c79a7a');
  for (let i = 0; i < 40; i++) { ctx.fillStyle = rgba(P.cream, .3 + .3 * Math.sin(t + i)); ctx.fillRect(H01(1611 + i) * 2400 - 240, H01(1661 + i) * 400 - 100, 1.6, 1.6); }
  palm(ctx, 1560, 762, 380, t, '#070b26'); palm(ctx, 160, 762, 300, t, '#070b26');
  ctx.fillStyle = '#121a4c'; ctx.fillRect(400, 470, 600, 292); ctx.fillStyle = '#0a1036'; ctx.beginPath(); ctx.moveTo(370, 476); ctx.lineTo(700, 330); ctx.lineTo(1030, 476); ctx.closePath(); ctx.fill();
  for (const [x, y] of [[452, 560], [820, 560]]) { ctx.fillStyle = mixHex('#2a2040', '#ffcf8a', .8); ctx.fillRect(x, y, 110, 90); halo(ctx, x + 55, y + 45, 110, .3, AMBER.base, AMBER.lit); ctx.fillStyle = '#121a4c'; ctx.fillRect(x + 53, y, 4, 90); ctx.fillRect(x, y + 43, 110, 4); }
  ctx.fillStyle = '#2a1e3c'; ctx.fillRect(600, 596, 80, 166); ctx.fillStyle = rgba(AMBER.lit, .5); ctx.fillRect(612, 610, 56, 40);
  halo(ctx, LAMP16[0], LAMP16[1], 220, .55, AMBER.base, AMBER.lit); ctx.fillStyle = '#ffe6b8'; ctx.beginPath(); ctx.roundRect(LAMP16[0] - 9, LAMP16[1] - 12, 18, 24, 5); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 762, 0, ROADY, [[0, '#1a2558'], [1, '#121a48']]); ctx.fillRect(-W, 762, W * 3, ROADY - 762); ctx.fillStyle = mixHex('#1a2558', '#3a3060', .5); ctx.fillRect(610, 762, 60, ROADY - 762);
  ctx.fillStyle = '#070b26'; ctx.fillRect(-W, ROADY, W * 3, H * 2); ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(-W, ROADY, W * 3, 3);
  ctx.fillStyle = rgba(P.cream, .16); for (let x = -400; x < 2400; x += 170) ctx.fillRect(x, 980, 86, 5);
}
// ======================================================================= PLACE 15 · a giant you can download
function laptop(ctx, x, y, w, t, o = {}) {   // a small laptop: (x, y) = the hinge centre; o.glow 0..1 (cyan screen), o.prog
  const h = w * .62, a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#0c1238'; ctx.beginPath(); ctx.roundRect(x - w / 2 - 8, y - h - 8, w + 16, h + 8, 10); ctx.fill();
  const g = clamp(o.glow ?? 0); ctx.fillStyle = mixHex('#0a1036', '#123a6a', g); ctx.fillRect(x - w / 2, y - h, w, h - 4);
  if (g > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x, y - h / 2, w * .7, [[0, rgba(CYAN.body, .35 * g)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(x - w / 2, y - h, w, h); ctx.restore(); halo(ctx, x, y - h / 2, w * 1.3, .2 * g, CYAN.body, CYAN.core); }
  if (o.prog != null) { ctx.fillStyle = rgba(CYAN.core, .35); ctx.fillRect(x - w * .3, y - h * .3, w * .6, 4); ctx.fillStyle = CYAN.core; ctx.fillRect(x - w * .3, y - h * .3, w * .6 * clamp(o.prog), 4); }
  ctx.fillStyle = lin(ctx, 0, y, 0, y + w * .07, [[0, '#2a3670'], [1, '#141c4c']]); ctx.beginPath(); ctx.moveTo(x - w / 2 - 20, y); ctx.lineTo(x + w / 2 + 20, y); ctx.lineTo(x + w / 2 + 34, y + w * .07); ctx.lineTo(x - w / 2 - 34, y + w * .07); ctx.closePath(); ctx.fill(); ctx.restore();
}
// the disc → the download arrow: one closed outline whose points glide from the circle to the arrow (ray from the centre, star-shaped)
const ARROW = [[-.22, -1.05], [.22, -1.05], [.22, -.1], [.62, -.1], [0, .78], [-.62, -.1], [-.22, -.1]];
function rayHit(poly, q) { const dx = Math.cos(q), dy = Math.sin(q); let best = 1e9; for (let i = 0; i < poly.length; i++) { const [ax, ay] = poly[i], [bx, by] = poly[(i + 1) % poly.length], ex = bx - ax, ey = by - ay, den = dx * ey - dy * ex; if (Math.abs(den) < 1e-9) continue; const s = (ax * ey - ay * ex) / den, u = (ax * dy - ay * dx) / den; if (s > 0 && u >= 0 && u <= 1 && s < best) best = s; } return best; }
const ARROWR = Array.from({ length: 96 }, (_, i) => rayHit(ARROW, i / 96 * Math.PI * 2));
function morphDisc(ctx, x, y, r, k, t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const path = new Path2D(); for (let i = 0; i < 96; i++) { const q = i / 96 * Math.PI * 2, rr = r * lerp(1, ARROWR[i], k); (i ? path.lineTo.bind(path) : path.moveTo.bind(path))(x + Math.cos(q) * rr, y + Math.sin(q) * rr); } path.closePath();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x, y, r * 3, [[0, rgba(CYAN.body, .35)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); ctx.restore();
  ctx.fillStyle = rad(ctx, x - r * .2, y - r * .25, r * 1.2, [[0, CYAN.core], [.55, CYAN.body], [1, CYAN.deep]]); ctx.fill(path);
  if (k < .6) { for (let i = 0; i < 3; i++) { const ph = (t * .4 + i / 3) % 1; ctx.strokeStyle = rgba(CYAN.body, .45 * Math.sin(Math.PI * ph) * (1 - k / .6)); ctx.lineWidth = Math.max(1, r * .03); ctx.beginPath(); ctx.arc(x, y, r * (2.1 - 1.1 * ph), 0, 7); ctx.stroke(); } }
  ctx.restore();
}
const FAC = [[620, 260, 440, 6, 11], [1100, 180, 400, 5, 12], [1540, 320, 440, 6, 10]], WIN15 = [1280, 544, 54, 38];
const winsOf = () => { const w = []; FAC.forEach(([x, y, bw, nc, nr], b) => { for (let c = 0; c < nc; c++) for (let r = 0; r < nr; r++) w.push([x + 24 + c * 78, y + 34 + r * 66, b, c, r]); }); return w; };
const WINS = winsOf(), LAB15 = [260, 690];
// ---------------------------------------------------------------- the workbench (15.03–15.04)
const PAGE15 = [930, 384, 300, 236];
function page15(ctx, x, y, w, h, t, k) {   // the licence page: a title bar and three short paragraphs (k draws the lines)
  ctx.fillStyle = PAPER.lit; ctx.fillRect(x, y, w, h); ctx.fillStyle = PAPER.ink; ctx.fillRect(x + w * .08, y + h * .08, w * .42, h * .05);
  const pars = [3, 4, 3]; let yy = y + h * .2, n = 0, tot = 10; for (const np of pars) { for (let i = 0; i < np; i++) { const kk = clamp(k * tot - n); if (kk > 0) { ctx.fillStyle = rgba(PAPER.ink2, .85); ctx.fillRect(x + w * .08, yy, w * (i === np - 1 ? .5 : .82) * sineIO(kk), h * .028); } yy += h * .058; n++; } yy += h * .07; }
}
function hobbyPage(ctx, x, y, s, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = PAPER.lit; ctx.fillRect(-22, -28, 44, 56); ctx.fillStyle = rgba(PAPER.ink2, .9); for (const [yy, n] of [[-18, 3], [-2, 3], [14, 2]]) for (let i = 0; i < n; i++) ctx.fillRect(-15, yy + i * 4, i === n - 1 ? 16 : 30, 2); ctx.restore(); }
function bench(ctx, t) {
  ctx.fillStyle = lin(ctx, 0, -200, 0, 640, [[0, '#0b1034'], [1, '#161c46']]); ctx.fillRect(-W, -H, W * 3, H + 640);
  ctx.fillStyle = rgba('#3a4a8c', .28); for (let x = -260; x < 2200; x += 38) for (let y = 30; y < 600; y += 38) ctx.fillRect(x, y, 3, 3);
  halo(ctx, 1560, 360, 760, .32, AMBER.base, AMBER.lit);
  ctx.strokeStyle = '#2a3366'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1720, 640); ctx.lineTo(1660, 420); ctx.lineTo(1560, 300); ctx.stroke(); ctx.fillStyle = '#2a3366'; ctx.beginPath(); ctx.moveTo(1500, 270); ctx.lineTo(1610, 290); ctx.lineTo(1580, 350); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 320, 0, 660, [[0, rgba(AMBER.lit, .22)], [1, rgba(AMBER.lit, .02)]]); ctx.beginPath(); ctx.moveTo(1540, 330); ctx.lineTo(1585, 340); ctx.lineTo(1700, 660); ctx.lineTo(1050, 660); ctx.closePath(); ctx.fill(); ctx.restore();
  const tool = (f) => { ctx.save(); ctx.fillStyle = '#1e2760'; ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 3; ctx.lineJoin = 'round'; f(); ctx.restore(); };
  tool(() => { ctx.beginPath(); ctx.roundRect(1290, 90, 26, 170, 10); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(1303, 92, 30, Math.PI * .15, Math.PI * .85, true); ctx.stroke(); });
  tool(() => { ctx.beginPath(); ctx.rect(1390, 80, 22, 190); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.rect(1360, 70, 82, 36); ctx.fill(); ctx.stroke(); });
  tool(() => { ctx.beginPath(); ctx.moveTo(1490, 90); ctx.lineTo(1610, 90); ctx.lineTo(1610, 150); ctx.lineTo(1490, 250); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(1460, 70, 44, 60, 10); ctx.fill(); ctx.stroke(); });
  tool(() => { ctx.beginPath(); ctx.roundRect(1700, 100, 18, 150, 6); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(1694, 60, 30, 50, 8); ctx.fill(); ctx.stroke(); });
  ctx.fillStyle = '#1a2158'; ctx.fillRect(150, 470, 360, 16); ctx.fillStyle = '#222b66'; ctx.beginPath(); ctx.moveTo(250, 470); ctx.lineTo(250, 380); ctx.lineTo(310, 330); ctx.lineTo(370, 380); ctx.lineTo(370, 470); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#05081c'; ctx.beginPath(); ctx.arc(310, 410, 16, 0, 7); ctx.fill();
  ctx.strokeStyle = STEEL.shade; ctx.lineWidth = 9; for (const cx of [200, 520]) { ctx.beginPath(); ctx.arc(cx, 760, 120, 0, 7); ctx.stroke(); }
  ctx.strokeStyle = STEEL.base; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(200, 760); ctx.lineTo(330, 620); ctx.lineTo(470, 640); ctx.lineTo(520, 760); ctx.moveTo(330, 620); ctx.lineTo(360, 760); ctx.lineTo(200, 760); ctx.moveTo(360, 760); ctx.lineTo(470, 640); ctx.moveTo(470, 640); ctx.lineTo(455, 580); ctx.lineTo(500, 570); ctx.moveTo(330, 620); ctx.lineTo(320, 590); ctx.stroke();
  ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.roundRect(296, 578, 54, 14, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 640, 0, 690, [[0, '#2e2548'], [1, '#1d1838']]); ctx.fillRect(640, 640, 1500, 50); ctx.fillStyle = '#0d0b22'; ctx.fillRect(640, 690, 1500, 600); ctx.fillStyle = rgba(GOLD.lit, .22); ctx.fillRect(640, 640, 1500, 2);
  ctx.fillStyle = '#7a3b17'; ctx.beginPath(); ctx.roundRect(1440, 566, 150, 74, 8); ctx.fill(); ctx.fillStyle = '#a8612a'; ctx.fillRect(1440, 566, 150, 14); ctx.fillStyle = '#2a1408'; ctx.fillRect(1495, 556, 40, 12);
}
// ---------------------------------------------------------------- the lanes (15.05) and the hospital (15.06–15.07)
function race(ctx, t, o) {   // the lanes (15.05): far skyline, light posts, track with moving dashes and speed streaks, a near rail
  const v = o.v ?? 380;
  ctx.fillStyle = lin(ctx, 0, -200, 0, 360, [[0, '#04061c'], [1, '#141d52']]); ctx.fillRect(-W, -H, W * 3, H + 360); halo(ctx, 960, 340, 1100, .22, '#3150a8', '#9fb4f2');
  for (let k = 0; k < 26; k++) { const ww = 70 + H01(1900 + k) * 90, hh = 50 + H01(1930 + k) * 130, x = ((k * 131 - t * v * .06) % 3400 + 3400) % 3400 - 700;
    ctx.fillStyle = mixHex('#0c1440', '#172158', H01(1960 + k)); ctx.fillRect(x, 360 - hh, ww, hh);
    ctx.fillStyle = rgba(AMBER.lit, .3); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) if (H01(k * 31 + r * 7 + c) > .62 && 14 + r * 26 < hh - 10) ctx.fillRect(x + 12 + c * (ww - 30) / 2, 360 - hh + 14 + r * 26, 5, 4); }
  ctx.fillStyle = '#0b1036'; ctx.fillRect(-W, 680, W * 3, H);
  ctx.fillStyle = lin(ctx, 0, 360, 0, 680, [[0, '#121a4a'], [.5, '#18225a'], [1, '#121a48']]); ctx.fillRect(-W, 360, W * 3, 320);
  for (let x = -((t * v * .55) % 340) - 340; x < 2300; x += 340) { ctx.fillStyle = '#0a0f30'; ctx.fillRect(x - 3, 250, 6, 110); ctx.fillRect(x - 16, 246, 32, 7);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 252, 0, 520, [[0, rgba(P.cream, .1)], [1, rgba(P.cream, 0)]]); ctx.beginPath(); ctx.moveTo(x - 14, 252); ctx.lineTo(x + 14, 252); ctx.lineTo(x + 90, 520); ctx.lineTo(x - 90, 520); ctx.closePath(); ctx.fill(); halo(ctx, x, 250, 26, .6, P.cream, '#ffffff'); ctx.restore(); }
  for (let i = 0; i <= 4; i++) { const y = 360 + i * 80; if (i % 4) { ctx.fillStyle = rgba(P.cream, .26); for (let x = -((t * v) % 120) - 120; x < 2100; x += 120) ctx.fillRect(x, y - 1.5, 64, 3); }
    else { ctx.fillStyle = rgba(P.cream, .55); ctx.fillRect(-W, y - 2, W * 3, 4); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y - 14, 0, y + 14, [[0, rgba('#9fb4f2', 0)], [.5, rgba('#9fb4f2', .12)], [1, rgba('#9fb4f2', 0)]]); ctx.fillRect(-W, y - 14, W * 3, 28); ctx.restore(); } }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 34; i++) { const y = 368 + H01(2000 + i) * 304, L = 80 + H01(2040 + i) * 260, sp = v * (1.6 + H01(2080 + i) * 1.4), x = 2200 - ((H01(2120 + i) * 2600 + t * sp) % 2700);
    ctx.fillStyle = lin(ctx, x, 0, x + L, 0, [[0, rgba(P.cream, .16)], [1, rgba(P.cream, 0)]]); ctx.fillRect(x, y, L, 1.6); } ctx.restore();
  ctx.fillStyle = '#060a24'; ctx.fillRect(-W, 706, W * 3, 16); ctx.fillStyle = rgba('#9fb4f2', .22); ctx.fillRect(-W, 706, W * 3, 2);
  for (let x = -((t * v * 1.5) % 180) - 180; x < 2300; x += 180) { ctx.fillStyle = '#060a24'; ctx.fillRect(x, 700, 12, 60); ctx.fillStyle = rgba(AMBER.base, .7); ctx.fillRect(x + 2, 712, 8, 5); }
}
const RUN15 = [[1300, 480, CYAN.core, 1], [800, 560, CYAN.body, 2], [600, 400, '#6f9fc0', .55], [420, 640, '#6f9fc0', .45]];
function hospital(ctx, t, o) {
  ctx.fillStyle = lin(ctx, 0, -300, 0, 860, [[0, '#03051a'], [1, '#111a4c']]); ctx.fillRect(-W, -H, W * 3, H * 2);
  for (let i = 0; i < 50; i++) { ctx.fillStyle = rgba(P.cream, .3 + .3 * Math.sin(t * .7 + i)); ctx.fillRect(H01(1501 + i) * 2600 - 340, H01(1551 + i) * 500 - 150, 1.6, 1.6); }
  ctx.fillStyle = '#0a0f30'; ctx.fillRect(-W, 860, W * 3, H * 2); ctx.fillStyle = rgba(STEEL.lit, .2); ctx.fillRect(-W, 860, W * 3, 2);
  ctx.fillStyle = '#131c50'; ctx.fillRect(420, 160, 1080, 700); ctx.fillStyle = '#0e1544'; ctx.fillRect(560, 870, 800, 200);
  for (let f = 0; f < 4; f++) for (let r = 0; r < 4; r++) { const x = 450 + r * 262, y = 190 + f * 165, lit = H01(f * 17 + r * 5 + 3) > .35; ctx.fillStyle = lit ? '#2a2246' : '#0c1238'; ctx.fillRect(x, y, 232, 130);
    if (lit) { halo(ctx, x + 116, y + 30, 110, .28, AMBER.base, AMBER.lit); ctx.fillStyle = '#ffe0a8'; ctx.fillRect(x + 108, y + 8, 16, 5); ctx.fillStyle = '#151d4e'; ctx.fillRect(x + 40, y + 96, 120, 20); ctx.fillRect(x + 40, y + 84, 30, 14); } }
  ctx.fillStyle = '#0a1036'; ctx.fillRect(946, 160, 28, 700);
  const [rx, ry, rr] = [1360, 300, 44]; ctx.fillStyle = '#0a1036'; ctx.beginPath(); ctx.arc(rx, ry, rr + 10, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd9a0'; ctx.beginPath(); ctx.arc(rx, ry, rr, 0, 7); ctx.fill(); halo(ctx, rx, ry, 120, .4, AMBER.base, AMBER.lit);
  ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(960, 112, 34, 0, 7); ctx.fill(); ctx.fillStyle = '#131c50'; ctx.fillRect(952, 90, 16, 44); ctx.fillRect(938, 104, 44, 16);
  for (let i = 0; i < 6; i++) { const x = 600 + i * 120 + (i > 2 ? 120 : 0); ctx.fillStyle = '#080c2a'; ctx.fillRect(x, 900, 80, 150); for (let k = 0; k < 8; k++) { const on2 = clamp(o.racks ?? 0) * (.5 + .5 * Math.sin(t * 6 + i * 3 + k * 1.7)); ctx.fillStyle = rgba(CYAN.body, .25 + .6 * on2); ctx.fillRect(x + 10, 912 + k * 17, 18, 4); ctx.fillStyle = rgba(AMBER.lit, .3); ctx.fillRect(x + 60, 912 + k * 17, 6, 4); } }
}
// ======================================================================= PLACE 14 · germs that shrug off our antibiotics
const GERMS = (() => { const r = prng(1401), p = []; for (let i = 0; i < 120; i++) { const q = r() * Math.PI * 2, d = Math.sqrt(r()) * .86; p.push([Math.cos(q) * d, Math.sin(q) * d, r() * Math.PI, .7 + r() * .6, r() * 6.3]); } return p; })();
function dish(ctx, x, y, r, t, o = {}) {   // a petri dish from above: glass rim, agar, rod bacteria (pale steel-lilac); o.n germs, o.gone(i) 0..1
  ctx.fillStyle = rgba('#000010', .45); ctx.beginPath(); ctx.ellipse(x + 14, y + 18, r * 1.04, r * 1.04, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rad(ctx, x - r * .2, y - r * .25, r * 1.1, [[0, '#3a3a6e'], [1, '#22285a']]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  const n = o.n ?? 70; ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * .97, 0, 7); ctx.clip();
  for (let i = 0; i < n; i++) { const [u, v, a0, sz, ph] = GERMS[i % GERMS.length], g = o.gone ? clamp(o.gone(i)) : 0; if (g >= 1) continue; const gx = x + u * r + 3 * Math.sin(t * .8 + ph), gy = y + v * r + 3 * Math.cos(t * .7 + ph), L = r * .085 * sz * (1 - g);
    ctx.save(); ctx.translate(gx, gy); ctx.rotate(a0 + .2 * Math.sin(t * .6 + ph)); ctx.globalAlpha *= 1 - g; ctx.fillStyle = '#a9b2d8'; ctx.beginPath(); ctx.roundRect(-L, -L * .32, L * 2, L * .64, L * .32); ctx.fill(); ctx.strokeStyle = rgba('#5a6498', .9); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.strokeStyle = rgba(P.cream, .22); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r * 1.05, 0, 7); ctx.stroke();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba('#ffffff', .25); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r * .9, Math.PI * 1.1, Math.PI * 1.45); ctx.stroke(); ctx.restore();
}
function pill(ctx, x, y, s, ang) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = P.cream; ctx.beginPath(); ctx.roundRect(-30 * s, -12 * s, 30 * s, 24 * s, [12 * s, 0, 0, 12 * s]); ctx.fill(); ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.roundRect(0, -12 * s, 30 * s, 24 * s, [0, 12 * s, 12 * s, 0]); ctx.fill(); ctx.restore(); }
function mol(ctx, x, y, r, rot, kind, o = {}) {   // a ring molecule: a hexagon (+ a fused ring or side chains); o { col, a, dash, lw }
  if (r < 1.2) return; const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = o.col || P.cream; ctx.lineWidth = o.lw ?? Math.max(1, r * .1); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (r < 6) { ctx.fillStyle = o.col || P.cream; ctx.fillRect(x - 1.2, y - 1.2, 2.4, 2.4); ctx.restore(); return; }
  if (o.dash) ctx.setLineDash([r * .42, r * .38 * o.dash]); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let i = 0; i <= 6; i++) { const q = i * Math.PI / 3; i ? ctx.lineTo(Math.cos(q) * r, Math.sin(q) * r) : ctx.moveTo(r, 0); } ctx.stroke();
  if (kind % 3 === 1) { ctx.beginPath(); for (let i = 0; i <= 6; i++) { const q = i * Math.PI / 3; const px = r * 1.73 + Math.cos(q + Math.PI / 6 * 0) * r, py = Math.sin(q) * r; i ? ctx.lineTo(px - r * .23, py) : ctx.moveTo(px - r * .23, py); } ctx.stroke(); }
  const arms = 1 + (kind % 3); for (let k = 0; k < arms; k++) { const q = (k * 2 + 1) * Math.PI / 3 + (kind % 2) * .2; ctx.beginPath(); ctx.moveTo(Math.cos(q) * r, Math.sin(q) * r); ctx.lineTo(Math.cos(q) * r * 1.7, Math.sin(q) * r * 1.7); ctx.stroke(); ctx.beginPath(); ctx.arc(Math.cos(q) * r * 1.9, Math.sin(q) * r * 1.9, r * .2, 0, 7); ctx.stroke(); }
  ctx.restore();
}
function mouse(ctx, x, y, s, a) {   // a lab mouse, plain silhouette (steel), facing right
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = STEEL.shade;
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 18, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(32, -6, 16, 11, -.3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(28, -18, 8, 0, 7); ctx.fill();
  ctx.strokeStyle = STEEL.shade; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-32, 4); ctx.quadraticCurveTo(-60, 10, -64, -10); ctx.stroke(); ctx.restore();
}

// ======================================================================= the shots
export default function (Tm, R) {
  const tagHand = bot(null, 1140, 840, 290, 0, { still: 1, draw: false }), TAGS = 1.3, HOLE = [tagHand[0], tagHand[1] + 46 * TAGS + 4 * TAGS];
  return [
    // 18.01 the robot's legs (A's phage legs, same place) · the camera pulls back to the whole walking robot, "18" · 18.02 the studio floor
    // line contracts into the player's timeline, the frame draws itself, the room darkens around it: you watch it on a screen
    shot({ id: '18.01', type: 'M', push: .02, c0: [960, 600, 2.2], cam: [[['18.01', .45], 960, 545, 1.12, 2.3], ['18.02', 900, 600, .84, 2.6]],
      bg: (ctx, t, s) => {
        const fr = on(t, s, ['18.02', .1], 1.3), e = sineIO(fr), by = SCR[1] + SCR[3] - 34;
        studio(ctx, t, 230);
        const ly = lerp(752, by, e), lx0 = lerp(-W, SCR[0] + 92, e), lx1 = lerp(2 * W, SCR[0] + SCR[2] - 120, e);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba('#9fb4f2', .5 * (1 - clamp(fr * 1.6 - .6))); ctx.fillRect(lx0, ly - 1.5, lx1 - lx0, 3); ctx.restore();
        bot(ctx, 960, 752, 430, t, { ph: t * 4.4, dir: 1, rim: 1 });
        roomOut(ctx, fr);
        player(ctx, SCR, { u: fr, bar: on(t, s, ['18.02', 1.0], .6), prog: lerp(.18, .64, span(t, at(s, '18.02'), at(s, 'video.') + .4)) });
        youA(ctx, 330, 1010, 300, { pose: 'look', look: .25, view: 'back', light: 1, back: .9, a: on(t, s, ['18.02', .6], 1.0) });
      },
      fg: (ctx, t, s) => pnAt(ctx, t, s, '18.01', 18, 300, 470, '18.02'),
      out: PULL([800, 460, 320, 180], { lead: .5, dur: 1.1 }) }),
    // 18.03 the warehouse: the video sits in one crate front; crates drop in from the centre out, the camera pulls back over stacks without
    // end, "5,500+" on the number · 18.04 an invoice slides in on "Real sales", the film reel rolls off on "demo reel"
    shot({ id: '18.03', type: 'M', push: .02, cam: [['shipped', 960, 470, .76, 2.4], ['18.04', 1060, 520, 1.02, 1.6]],
      bg: (ctx, t, s) => {
        wipe(ctx, '#05081e'); ctx.fillStyle = lin(ctx, 0, -300, 0, 820, [[0, '#04061a'], [1, '#0d1442']]); ctx.fillRect(-W, -H, W * 3, H + 820);
        for (const x of [-500, 400, 960, 1520, 2400]) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 30, 0, 820, [[0, rgba(GOLD.lit, .14)], [1, rgba(GOLD.lit, 0)]]); ctx.beginPath(); ctx.moveTo(x - 20, 30); ctx.lineTo(x + 20, 30); ctx.lineTo(x + 260, 820); ctx.lineTo(x - 260, 820); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.fillStyle = '#0a1036'; ctx.fillRect(x - 30, 16, 60, 18); halo(ctx, x, 36, 60, .6, GOLD.base, GOLD.core); }
        for (const [x, y, w, h, dk] of BACKS) crate(ctx, x, y, w, h, { dk });
        ctx.fillStyle = '#080c28'; ctx.fillRect(-W, 820, W * 3, H); ctx.fillStyle = rgba(GOLD.lit, .12); ctx.fillRect(-W, 820, W * 3, 2);
        const t0 = at(s, 'shipped') - .25; let reelY = 0;
        for (let c = 0; c < 5; c++) for (let r = 0; r < 3; r++) { const [x, y] = crPos(c, r), centre = c === 2 && r === 1, d = Math.abs(c - 2) + Math.abs(r - 1) * 1.2, k = centre ? 1 : clamp((t - t0 - d * .12 - H01(c * 3 + r) * .06) / .5), e = back(k), yo = (1 - e) * -260;
          if (c === 0 && r === 2) reelY = yo; if (k > 0) crate(ctx, x, y + yo, CRW, CRH, { a: clamp(k * 4) }); }
        const rk = quartIO(on(t, s, 'demo reel', 1.5)), rx = 330 - 1400 * rk; reel(ctx, rx, 210 + reelY, 70, -(330 - rx) / 70, 330);
        invoice(ctx, 1290, 545, on(t, s, 'Real sales', .9), t);
      },
      els: [FN('fifty-five hundred', (ctx, t, u) => { shade(ctx, 960, 150, 420, 130, u); gnum(ctx, '5,500+', 960, 196, 160, u); }, { d: .7, to: ['18.04', .25] })],
      out: PORT([848, 494, 78, 108], { lead: .5, dur: 1.1 }) }),
    // 18.05 * the factory at night: out of the bright gate a row of robots without end walks toward us, one after another; on "one after
    // another" a gold thread runs from head to head (the place's own motif becomes a line)
    shot({ id: '18.05', type: 'M', push: .02, c0: [1180, 700, 1.3], cam: [[['18.05', .25], 960, 620, .92, 3.0]],
      bg: (ctx, t, s) => {
        factory(ctx, t);
        const rows = []; for (let i = 0; i < 22; i++) { const ti = s.a - 5.6 + i * .78, dt = t - ti; let Z = 10 - 1.15 * dt; if (dt < -.7 || Z < 2.0) continue; const inside = dt < 0; if (inside) Z = 10 + (-dt) * 1.1; const X = 3.4 - (10 - Math.min(10, Z)) * .62;
          const [x, y, h] = fproj(X, Z); rows.push({ x, y, h, Z, ph: dt * 4.6 + i * 1.7, sil: inside ? 1 : clamp(1 - (10 - Z) * 1.2) }); }
        rows.sort((p, q) => q.Z - p.Z);
        const thr = on(t, s, 'one after another', 1.3); const heads = rows.filter((r) => r.Z <= 10).sort((p, q) => p.Z - q.Z).map((r) => botHead(r.x, r.y, r.h));
        for (const r of rows) bot(ctx, r.x, r.y, r.h, t, { ph: r.ph, dir: -1, rim: .9, sil: r.sil });
        if (thr > 0 && heads.length > 1) { const n = (heads.length - 1) * thr, pts = []; for (let i = 0; i <= Math.floor(n); i++) pts.push(heads[i]); const fr = n - Math.floor(n), i0 = Math.floor(n); if (i0 < heads.length - 1 && fr > 0) pts.push([lerp(heads[i0][0], heads[i0 + 1][0], fr), lerp(heads[i0][1], heads[i0 + 1][1], fr)]);
          glowPath(ctx, pts, GOLD.lit, 3.2, .95, { gw: 5 }); for (const [hx, hy] of pts.slice(0, -1)) halo(ctx, hx, hy, 26, .55, GOLD.base, GOLD.core); }
      },
      out: PULL(TILE, { lead: .5, dur: 1.15, radius: 8 }) }),
    // 18.06 the exchange: the board with the live tile (the factory goes on in it), rows tick; on "first" a gold row opens; on "go public"
    // the person strikes the bell, its rings run to the board and light the gold row; "MAINLAND CHINA"
    shot({ id: '18.06', type: 'M', push: .02, cam: [['became', 1000, 480, 1.08, 2.0], ['humanoid', 1250, 560, 1.2, 1.1], ['mainland', 960, 450, .98, 1.3]],
      bg: (ctx, t, s) => {
        ctx.fillStyle = lin(ctx, 0, -200, 0, 800, [[0, '#04061a'], [1, '#101848']]); ctx.fillRect(-W, -H, W * 3, H * 2);
        for (let x = -600; x < 2600; x += 220) { ctx.fillStyle = rgba('#2c3d84', .18); ctx.fillRect(x, -200, 60, 1000); }
        const [bx, by, bw, bh] = BOARD; ctx.fillStyle = '#0b1240'; ctx.beginPath(); ctx.roundRect(bx - 14, by - 14, bw + 28, bh + 28, 14); ctx.fill(); ctx.fillStyle = '#0d1546'; ctx.fillRect(bx, by, bw, bh);
        const tg = on(t, s, 'first', .9), ts = at(s, 'go public') + .05, ring = t - ts, flash = ring > .95 ? Math.exp(-(ring - .95) * 2.2) : 0;
        ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
        for (let i = 0; i < 9; i++) { const y = by + 58 + (i < 3 ? i : i + tg) * 56, L = 260 + H01(1800 + i) * 360 + 12 * Math.sin(Math.floor(t / .9) * 1.7 + i), up = H01(1820 + i) > .45;
          ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 2; ctx.strokeRect(bx + 40, y - 12, 24, 24); ctx.fillStyle = rgba(P.cream, .32); ctx.fillRect(bx + 84, y - 5, L, 10);
          ctx.fillStyle = rgba(P.cream, .6); ctx.beginPath(); if (up) { ctx.moveTo(bx + 780, y + 7); ctx.lineTo(bx + 792, y - 7); ctx.lineTo(bx + 804, y + 7); } else { ctx.moveTo(bx + 780, y - 7); ctx.lineTo(bx + 792, y + 7); ctx.lineTo(bx + 804, y - 7); } ctx.closePath(); ctx.fill();
          for (let k = 0; k < 5; k++) ctx.fillRect(bx + 828 + k * 9, y - 2, 4, 4); }
        if (tg > 0) { const y = by + 58 + 3 * 56; ctx.save(); ctx.translate(0, y); ctx.scale(1, sineIO(tg)); halo(ctx, bx + 420, 0, 420 * (1 + flash), .25 + .4 * flash, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.base, .22 + .2 * flash); ctx.fillRect(bx + 20, -24, 880, 48);
          stencil(ctx, bx + 52, 4, 40, 1); ctx.fillStyle = GOLD.lit; ctx.fillRect(bx + 84, -6, 640 * expoOut(clamp(tg * 1.4)), 12); ctx.beginPath(); ctx.moveTo(bx + 780, 8); ctx.lineTo(bx + 792, -8); ctx.lineTo(bx + 804, 8); ctx.closePath(); ctx.fill(); ctx.restore(); }
        ctx.restore();
        tileVideo(ctx, TILE, t);
        const [cx, cy, cw, ch] = [1140, 420, 380, 190]; ctx.strokeStyle = rgba(P.cream, .25); ctx.lineWidth = 2; ctx.strokeRect(cx, cy, cw, ch); const pts = []; let v = .5; for (let i = 0; i <= 24; i++) { v += (H01(1840 + i) - .5) * .14; pts.push([cx + i * cw / 24, cy + ch * (.8 - .5 * clamp(v))]); }
        glowPath(ctx, pts, P.cream, 2.4, .6, { glow: false }); const gk = on(t, s, 'go public', 1.2); if (gk > 0) { const [lx, ly] = pts[24]; glowPath(ctx, [[lx, ly], [lx + 60 * gk, ly - 120 * gk]], GOLD.lit, 3.5, 1); }
        ctx.fillStyle = '#080c2a'; ctx.fillRect(-W, 800, W * 3, H); ctx.fillStyle = lin(ctx, 0, 742, 0, 800, [[0, '#1c2660'], [1, '#121a4c']]); ctx.fillRect(760, 742, 900, 58); ctx.fillStyle = rgba(GOLD.lit, .3); ctx.fillRect(760, 742, 900, 2);
        { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 60, 0, 742, [[0, rgba(AMBER.base, 0)], [1, rgba(AMBER.base, .13)]]); ctx.beginPath(); ctx.moveTo(1180, 60); ctx.lineTo(1330, 60); ctx.lineTo(1560, 742); ctx.lineTo(1040, 742); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.fillStyle = rad(ctx, 1290, 748, 300, [[0, rgba(AMBER.lit, .28)], [1, rgba(AMBER.lit, 0)]]); ctx.beginPath(); ctx.ellipse(1290, 748, 300, 26, 0, 0, 7); ctx.fill(); }
        ctx.fillStyle = '#121a4c'; ctx.fillRect(1296, 494, 11, 248); ctx.fillRect(1512, 494, 11, 248); ctx.fillRect(1286, 484, 248, 13); ctx.fillStyle = rgba(GOLD.lit, .35); ctx.fillRect(1286, 484, 248, 2);
        const ang = ring > 0 ? .24 * Math.sin(ring * 9) * Math.exp(-ring * 1.8) : .01 * Math.sin(t * 1.3); if (ring > 0) halo(ctx, 1405, 560, 250, .5 * Math.exp(-ring * 1.2), GOLD.base, GOLD.core); bell(ctx, 1405, 497, 70, ang);
        if (ring > 0 && ring < 1.7) for (let k = 0; k < 3; k++) { const rr = 40 + (ring - k * .14) * 720; if (rr < 40) continue; ctx.strokeStyle = rgba(GOLD.lit, .55 * (1 - ring / 1.7)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(1405, 545, rr, 0, 7); ctx.stroke(); }
        const sw = span(t, ts - .32, ts - .06), hit = span(t, ts - .06, ts + .02), arm = lerp(lerp(2.4, 2.85, sineIO(sw)), 1.55, sineIO(hit));
        const hd = personW(ctx, 1190, 742, 290, { dir: 1, armR: [arm, arm + .25], look: .2, glow: 1.6 });
        if (hd && hd.R) { const [hx, hy] = hd.R, q = Math.PI / 2 - arm - .25; ctx.strokeStyle = '#3a2c50'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + Math.cos(q) * 92, hy - Math.sin(q) * 92); ctx.stroke(); ctx.fillStyle = '#5a4466'; ctx.beginPath(); ctx.arc(hx + Math.cos(q) * 100, hy - Math.sin(q) * 100, 14, 0, 7); ctx.fill(); ctx.fillStyle = rgba(AMBER.lit, .5); ctx.beginPath(); ctx.arc(hx + Math.cos(q) * 100 - 4, hy - Math.sin(q) * 100 - 5, 5, 0, 7); ctx.fill(); }
        bot(ctx, 1000, 742, 285, t, { still: 1, dir: 1, rim: .8 });
      },
      fg: (ctx, t, s) => capAt(ctx, t, s, 'MAINLAND CHINA', 960, 86, 'mainland', null, { size: 30 }),
      out: PORT(TILE, { lead: .5, dur: 1.1, radius: 8 }) }),
    // 18.07 the street: the robot walks in the big screen on the wall; on "left the video" it steps over the frame onto the pavement ·
    // 18.08 the camera goes to its wrist: a blank price tag drops on a gold string and swings
    shot({ id: '18.07', type: 'M', push: .02, c0: [960, 385, 2.35], cam: [[['18.07', .2], 960, 560, .95, 1.6], ['18.08', HOLE[0] + 4, HOLE[1] - 14, 2.9, 1.5]],
      bg: (ctx, t, s) => {
        const t0 = at(s, 'left the video') - .35, k = sineIO(span(t, t0, t0 + 1.1)), st = span(t, t0 + 1.1, t0 + 1.9);
        street(ctx, t, { v: 230 * (1 - k) });
        const x = lerp(960, 1140, k), y = lerp(558, 840, k * k), h = lerp(301, 290, k);
        const hw = bot(ctx, x, y, h, t, { ph: t * 4.4 - st * 1.2, dir: 1, rim: 1, still: st });
        const tu = span(t, at(s, 'price tag') - .15, at(s, 'price tag') + .45), dt = t - (at(s, 'price tag') - .15), ang = dt > 0 ? .32 * Math.sin(dt * 5.2) * Math.exp(-dt * 1.7) : 0;
        tag(ctx, hw[0], hw[1], TAGS, ang, tu);
      },
      out: IRIS(HOLE[0], HOLE[1], 5.2 * TAGS, { lead: .45, dur: 1.0 }) }),
    // 17.01 the desk under the lamp: the first pencil dot (the tag's hole), the amber pencil, "17" · 17.02 the dots fall · 17.03 the pencil
    // draws one gold inch between two dots ("1 INCH"), more pairs · 17.04 the dots glide into the tidy grid, "80 YEARS" · 17.05 * the cyan
    // disc: the grid breaks into a messier pattern, more gold lines spread from the centre (90 against 60 pairs); the gold bar passes the old
    shot({ id: '17.01', type: 'E', push: .02, c0: [C17[0], C17[1], 1.3], cam: [[['17.01', .3], 900, 500, 1.0, 2.2], ['17.03', 1010, 500, 1.4, 1.2], ['17.04', 900, 500, 1.0, 1.4], ['17.05', 930, 480, 1.05, 1.5]],
      bg: (ctx, t, s) => {
        wipe(ctx, '#0f0c22'); halo(ctx, 640, 40, 1300, .34, AMBER.base, AMBER.lit);
        ctx.fillStyle = '#1b1636'; ctx.beginPath(); ctx.moveTo(380, -120); ctx.lineTo(520, -120); ctx.lineTo(600, -10); ctx.lineTo(300, -10); ctx.closePath(); ctx.fill();
        const [px, py, pw, ph] = PAPER17; ctx.fillStyle = rgba('#000010', .45); ctx.fillRect(px + 16, py + 20, pw, ph);
        ctx.fillStyle = lin(ctx, px, py, px + pw, py + ph, [[0, PAPER.lit], [1, mixHex(PAPER.body, PAPER.edge, .4)]]); ctx.fillRect(px, py, pw, ph);
        const tg = at(s, 'neat'), tm = at(s, 'machine') + .2, tl = at(s, 'messier') + .25, pos = (i) => { const a0 = DOTS17[i], g = GRID17[D2G[i]], m = MESSY17[M_OF_DOT[i]], k1 = sineIO(span(t, tg + i * .018, tg + i * .018 + .9)), k2 = sineIO(span(t, tm + i * .018, tm + i * .018 + 1.0));
          return [lerp(lerp(a0[0], g[0], k1), m[0], k2), lerp(lerp(a0[1], g[1], k1), m[1], k2)]; };
        // the lines: the pairs one inch apart (pencil), the tidy grid, the machine's pattern
        const ink = (p0, p1, col, w, a) => { if (a <= 0) return; ctx.strokeStyle = rgba(col, a); ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(...p1); ctx.stroke(); };
        const t3 = at(s, 'exactly'), retr = 1 - on(t, s, ['neat', -.1], .4), pk = span(t, t3 - .1, t3 + .66);
        if (retr > 0) { const A = pos(0), B = pos(1), e = lerp(.5, 1, retr), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; ink([lerp(m[0], A[0], e), lerp(m[1], A[1], e)], [lerp(m[0], A[0], e) + (B[0] - A[0]) * pk * retr, lerp(m[1], A[1], e) + (B[1] - A[1]) * pk * retr], '#b07a1e', 5, pk > 0 ? 1 : 0);
          for (const [i, j, d] of [[2, 3, .5], [4, 5, .7]]) { const kk = span(t, at(s, 'apart') + d - .4, at(s, 'apart') + d) * retr; if (kk > 0) { const A2 = pos(i), B2 = pos(j); ink(A2, [lerp(A2[0], B2[0], kk), lerp(A2[1], B2[1], kk)], PAPER.ink2, 3, .8); } } }
        const gl = on(t, s, ['grid', .15], .9) * (1 - on(t, s, ['machine', .25], .5)); if (gl > 0) GPAIRS.forEach(([i, j], n) => { const kk = clamp(gl * 1.6 - n / GPAIRS.length * .6); if (kk > 0) { const A = pos(i), B = pos(j); ink(A, [lerp(A[0], B[0], kk), lerp(A[1], B[1], kk)], PAPER.ink2, 3, .75); } });
        const mpos = (j) => (j === EXTRA17 ? MESSY17[j] : pos(M_OF_DOT.indexOf(j)));
        if (t > tl) MPAIRS.forEach(([i, j]) => { const A = mpos(i), B = mpos(j), d = Math.hypot((A[0] + B[0]) / 2 - C17[0], (A[1] + B[1]) / 2 - C17[1]) / (2 * U17), kk = clamp((t - tl - d * .7) / .35); if (kk <= 0) return;
          const E = [lerp(A[0], B[0], kk), lerp(A[1], B[1], kk)]; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ink(A, E, '#f2b632', 10, .35); ctx.restore(); ink(A, E, '#b07a1e', 4.5, 1); });
        // the dots: the first is there (the pencil just made it), the others fall on "Scatter"
        const td = at(s, 'Scatter');
        for (let i = 0; i < 36; i++) { const k = i === 0 ? 1 : clamp((t - td - (i - 1) * .03) / .35); if (k <= 0) continue; const [x, y] = pos(i), sc = lerp(2.2, 1, expoOut(k));
          if (k < 1) { ctx.strokeStyle = rgba(PAPER.ink, .35 * (1 - k)); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 9 + 14 * k, 0, 7); ctx.stroke(); }
          ctx.fillStyle = rgba(PAPER.ink, clamp(k * 3)); ctx.beginPath(); ctx.arc(x, y, 8.5 * sc, 0, 7); ctx.fill(); }
        const ek = clamp((t - tm - .35) / .45); if (ek > 0) { const [x, y] = MESSY17[EXTRA17], yy = lerp(y - 160, y, expoOut(ek)); ctx.fillStyle = rgba(PAPER.ink, clamp(ek * 3)); ctx.beginPath(); ctx.arc(x, yy, 8.5, 0, 7); ctx.fill(); }
        // the pencil: lifts off the first dot, rests, draws the inch, rests again
        const P0 = [C17[0], C17[1]], R1 = [1290, 760], R2 = [1300, 800], A = pos(0), B = pos(1);
        const pa = sineIO(span(t, s.a + .2, s.a + 1.4)), pb = sineIO(span(t, t3 - .7, t3 - .1)), pc = span(t, t3 - .1, t3 + .66), pd = sineIO(span(t, t3 + .8, t3 + 1.6));
        let tip = [lerp(P0[0], R1[0], pa), lerp(P0[1], R1[1], pa) - Math.sin(Math.PI * pa) * 40]; if (pb > 0) tip = [lerp(R1[0], A[0], pb), lerp(R1[1], A[1], pb) - Math.sin(Math.PI * pb) * 30]; if (pc > 0) tip = [lerp(A[0], B[0], pc), lerp(A[1], B[1], pc)]; if (pd > 0) tip = [lerp(B[0], R2[0], pd), lerp(B[1], R2[1], pd) - Math.sin(Math.PI * pd) * 40];
        pencil(ctx, tip[0], tip[1], -2.35 + .1 * Math.sin(t * .7), 330);
        const dk = on(t, s, 'machine', .8); if (dk > 0) { disc(ctx, 1500, 250, 36 * (.6 + .4 * dk), t, { a: dk, think: .9 }); const sk = live(t, s, 'machine', ['patterns', .3], .4);
          if (sk > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 1500, 250, 700, [[0, rgba(CYAN.body, .22 * sk)], [1, rgba(CYAN.body, 0)]]); ctx.beginPath(); ctx.moveTo(1500, 250); ctx.lineTo(760, 330); ctx.lineTo(820, 760); ctx.closePath(); ctx.fill(); ctx.restore(); } }
        // the score: the grid's pairs (cream) and the machine's (gold), no digits
        const mk = on(t, s, ['grid', .6], .7), gk2 = on(t, s, 'beat', .9); if (mk > 0) { ctx.save(); ctx.globalAlpha *= mk; const x0 = 200, sc = 3.4;
          for (let k = 0; k < 9; k++) { ctx.fillStyle = rgba(P.cream, .7); ctx.fillRect(x0 - 62 + (k % 3) * 10, 650 + Math.floor(k / 3) * 10, 5, 5); }
          ctx.fillStyle = rgba(P.cream, .55); ctx.fillRect(x0, 655, 60 * sc * sineIO(mk), 16); ctx.strokeStyle = rgba(P.cream, .4); ctx.setLineDash([4, 6]); ctx.beginPath(); ctx.moveTo(x0 + 60 * sc, 630); ctx.lineTo(x0 + 60 * sc, 760); ctx.stroke(); ctx.setLineDash([]);
          const dd = on(t, s, 'machine', .8); if (dd > 0) { disc(ctx, x0 - 52, 735, 11, t, { a: dd }); ctx.fillStyle = GOLD.lit; ctx.fillRect(x0, 727, lerp(40, 90, gk2) * sc * dd, 16); if (gk2 > 0) halo(ctx, x0 + 90 * sc * gk2, 735, 40, .6 * gk2, GOLD.base, GOLD.core); }
          ctx.restore(); }
      },
      els: [FN('one inch', (ctx, t, u, s) => { const A = DOTS17[0], B = DOTS17[1]; caps(ctx, '1 INCH', (A[0] + B[0]) / 2 + 26, (A[1] + B[1]) / 2 - 30, u, { size: 22, col: PAPER.ink, align: 'center', spacing: .2 }); }, { d: .5, to: ['neat', -.1] }),
        FN(['eighty years', .6], (ctx, t, u) => gnum(ctx, '80 YEARS', 345, 520, 84, u), { d: .7, to: ['machine', -.4] })],
      fg: (ctx, t, s) => pnAt(ctx, t, s, '17.01', 17, 250, 470, '17.02'),
      out: tileFn() }),
    // 17.06 the tidy grid of a night city from above, slowly turning; cars move; on "only tidy" a robotaxi (cyan ring) rolls in and stops
    shot({ id: '17.06', type: 'M', push: .03, cam: [['only tidy', 960, 540, 1.35, 2.0]],
      bg: (ctx, t, s) => {
        ctx.save(); ctx.translate(960, 540); ctx.rotate(-.07 + .05 * span(t, s.a, s.b)); ctx.translate(-960, -540);
        blocksTop(ctx, t, { p: 190, st: 40, x0: -900, x1: 2900, y0: -700, y1: 1800, ox: 960 + 95, oy: 540 });
        for (let i = 0; i < 46; i++) { const hz = i % 2 === 0, line = Math.round((H01(1701 + i) - .5) * 14), sp = (70 + H01(1751 + i) * 90) * (H01(1791 + i) < .5 ? -1 : 1), ph = H01(1831 + i) * 3800;
          if (hz) { const y = 540 + line * 190 + (sp > 0 ? 9 : -9), x = ((ph + t * sp) % 3800 + 3800) % 3800 - 900; if (line === 0) continue; carTop(ctx, x, y, sp > 0 ? 0 : Math.PI, .55); }
          else { const x = 1055 + line * 190 - 95 + (sp > 0 ? -9 : 9), y = ((ph + t * sp) % 2500 + 2500) % 2500 - 700; carTop(ctx, x, y, sp > 0 ? Math.PI / 2 : -Math.PI / 2, .55); } }
        ctx.restore();
        const k = ease2(span(t, at(s, 'tidy answers') - .2, s.b - .5)), x = lerp(-260, 960, k), sp = 1 - k;
        carTop(ctx, x, 549, 0, .62, { taxi: on(t, s, 'tidy answers', .6), t, ring: 46, brake: k > .96 ? 1 : 0 });
      },
      out: IRIS(960, 549, 30, { lead: .45, dur: 1.0 }) }),
    // 16.01 the robotaxi from the side at night: the cyan band turns on the roof, the front seats are empty in the dashboard light, "16" ·
    // 16.02 Phoenix: a passenger walks up and climbs into the back; on "software watch the street" the sensor throws cyan points ahead
    shot({ id: '16.01', type: 'M', push: .02, c0: [SENSOR16[0], SENSOR16[1], 2.1], cam: [[['16.01', .4], 960, 560, 1.0, 2.4], ['16.02', 880, 560, .88, 2.0], ['software', 1080, 560, .95, 1.6]],
      bg: (ctx, t, s) => {
        phoenix(ctx, t);
        const tc = at(s, 'climb into'), walk = span(t, at(s, '16.02') + .2, tc), door = on(t, s, ['climb into', -.4], .5) * (1 - on(t, s, ['no driver', .2], .5)), inn = span(t, tc, tc + .9);
        const px = lerp(-120, 740, walk), py = TX16.y + 8 - inn * 14;
        const lk = on(t, s, 'software', .4), t0 = at(s, 'software');
        if (lk > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [x, y, q] of LIDAR) { const d = Math.hypot(x - SENSOR16[0], y - SENSOR16[1]), th = t0 + d / 1500 + q * .25, ph = ((t - th) % 1.3 + 1.3) % 1.3; if (t < th) continue; const a = Math.exp(-ph * 2.6) * lk;
          ctx.fillStyle = rgba(CYAN.body, .85 * a); ctx.fillRect(x - 2, y - 2, 4, 4); } const sw = ((t - t0) * 1.2) % 1; ctx.strokeStyle = rgba(CYAN.body, .25 * lk); ctx.lineWidth = 2; for (const q of [-.25, .1, .38]) { ctx.beginPath(); ctx.moveTo(SENSOR16[0] + 40, SENSOR16[1]); ctx.lineTo(SENSOR16[0] + 40 + 1500 * Math.cos(q + sw * .2), SENSOR16[1] + 1500 * Math.sin(q + sw * .2)); ctx.stroke(); } ctx.restore(); }
        taxiSide(ctx, TX16.x, TX16.y, TX16.s, t, { door, rider: span(t, tc + .5, tc + 1.2), dash: 1 });
        if (inn < 1 && walk > 0) personW(ctx, px, py, 230, { pose: 'walk', walk: walk * 18, dir: 1, a: 1 - inn, glow: 1 });
      },
      fg: (ctx, t, s) => { pnAt(ctx, t, s, '16.01', 16, 300, 450, '16.02'); capAt(ctx, t, s, 'PHOENIX', 250, 200, 'Phoenix', ['16.02', 5.6], { al: 'left' }); },
      out: PORT([880, 552, 230, 68], { lead: .5, dur: 1.1 }) }),
    // 16.03 inside: the wheel turns by itself under the moving road · 16.04 the camera drops to the footwell: the pedals move, no feet
    shot({ id: '16.03', type: 'M', push: .02, c0: [960, 520, 1.08], cam: [['16.04', 960, 1290, 1.12, 1.0]],
      bg: (ctx, t, s) => cabin(ctx, t, { wheel: .5 * Math.sin((t - s.a) * 1.4) * on(t, s, 'hands', .3) + .03 * Math.sin(t), pedal: .16 * (.5 + .5 * Math.sin((t - s.a) * 1.7)) }),
      out: (next) => (next && next.id === 'eC4' ? SLIDE(-1) : PULL(RWIN16.map((v, i) => (i < 2 ? (i ? 540 + (v - 560) * 1.6 : 960 + (v - 1150) * 1.6) : v * 1.6)), { lead: .5, dur: 1.1 })) }),
    // eC4 (optional, only with the C4 clip): the wheel turns, a 16:9 window opens for the talk
    shot({ id: 'eC4', type: 'M', push: .02, c0: [960, 560, 1.0],
      bg: (ctx, t, s) => { cabin(ctx, t, { wheel: .2 * Math.sin((t - s.a) * 1.1) }); ctx.save(); ctx.globalAlpha *= on(t, s, 'eC4', .7); ctx.fillStyle = '#05081c'; ctx.beginPath(); ctx.roundRect(1000, 300, 700, 394, 10); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); },
      out: toClip([1000, 300, 700]) }),
    // 16.05 out of the rear window of our car onto a boulevard full of lights: the robotaxis carry cyan rings; "900,000 A WEEK"
    shot({ id: '16.05', type: 'M', push: .02, c0: [1150, 560, 1.6], cam: [[['16.05', .6], 960, 500, 1.0, 2.4]],
      bg: (ctx, t, s) => { const go = span(t, s.a + .6, s.b + .5); boulevard(ctx, t, { n: 90, dens: lerp(.55, 1, on(t, s, 'passed', 1.4)), fg: 1, fgZ: FGZ16 + 9 * go * go }); },
      fg: (ctx, t, s) => { const u = on(t, s, 'nine hundred', .7); if (u > 0) { shade(ctx, 960, 190, 520, 150, u); gnum(ctx, '900,000', 960, 222, 150, u); caps(ctx, 'A WEEK', 960, 284, span(u, .3, 1), { size: 30, col: GOLD.lit, align: 'center', spacing: .3 }); } },
      out: PULL([PHX[0] - 32, PHX[1] - 18, 64, 36], { lead: .5, dur: 1.15 }) }),
    // 16.06 the US map: Phoenix is lit (the boulevard went into it); on "fifteen American cities" fifteen points light west to east, "15";
    // a gold arc from PHOENIX to MIAMI on the names
    shot({ id: '16.06', type: 'E', push: .03,
      bg: (ctx, t, s) => {
        K.ground(ctx, t, { glow: [960, 480, 1000, .38], stars: 30 });
        const path = new Path2D(); USO.map(mapP).forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y))); path.closePath();
        ctx.fillStyle = '#121d58'; ctx.fill(path); ctx.save(); ctx.clip(path); ctx.fillStyle = rgba('#4a62b8', .35); for (let x = 300; x < 1600; x += 16) for (let y = 120; y < 860; y += 16) ctx.fillRect(x, y, 3, 3); ctx.restore();
        ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.stroke(path);
        const t0 = at(s, 'fifteen');
        CITIES.forEach(([x, y], i) => { const isP = Math.abs(x - PHX[0]) < 1, k = isP ? 1 : clamp((t - t0 - i * .07) / .4); if (k <= 0) return; halo(ctx, x, y, 34 * k, .7, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, y, 6 * k, 0, 7); ctx.fill();
          const ph = (t * .6 + i * .13) % 1; ctx.strokeStyle = rgba(CYAN.body, .5 * (1 - ph) * k); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 8 + 22 * ph, 0, 7); ctx.stroke(); });
        const ak = sineIO(span(t, at(s, 'Phoenix') - .05, at(s, 'Miami') + .5)); if (ak > 0) { const cx = (PHX[0] + MIA[0]) / 2, cy = Math.min(PHX[1], MIA[1]) - 230, pts = []; for (let i = 0; i <= 40 * ak; i++) { const u = i / 40; pts.push([(1 - u) ** 2 * PHX[0] + 2 * (1 - u) * u * cx + u * u * MIA[0], (1 - u) ** 2 * PHX[1] + 2 * (1 - u) * u * cy + u * u * MIA[1]]); } glowPath(ctx, pts, GOLD.lit, 3, .9); }
      },
      els: [FN('fifteen', (ctx, t, u) => { gnum(ctx, '15', 200, 500, 170, u); caps(ctx, 'CITIES', 200, 556, span(u, .3, 1), { size: 26, col: GOLD.lit, align: 'center', spacing: .3 }); }, { d: .7 }),
        FN('Phoenix', (ctx, t, u) => caps(ctx, 'PHOENIX', PHX[0] - 10, PHX[1] + 46, u, { size: 24, col: GOLD.lit, align: 'center', spacing: .24 }), { d: .5 }),
        FN('Miami', (ctx, t, u) => caps(ctx, 'MIAMI', MIA[0] - 30, MIA[1] + 10, u, { size: 24, col: GOLD.lit, align: 'right', spacing: .24 }), { d: .5 })],
      out: IRIS(MIA[0], MIA[1], 12, { lead: .45, dur: 1.0 }) }),
    // 16.07 a closed test oval from above, the robotaxi lapping it; an amber strike on "test" · 16.08 it leaves the oval through the gate
    // into ordinary traffic and stops in the queue (the camera follows it)
    shot({ id: '16.07', type: 'M', push: .02, cam: [['16.08', 1420, 440, 1.0, 1.5], [['16.08', 1.2], STOP16 - 60, 400, 1.22, 1.0]],
      bg: (ctx, t, s) => {
        wipe(ctx, '#070b24'); ctx.fillStyle = rgba('#2c3d84', .14); for (let x = -900; x < 3600; x += 60) for (let y = -400; y < 1500; y += 60) ctx.fillRect(x, y, 2, 2);
        ctx.strokeStyle = '#141d4e'; ctx.lineWidth = 64; ctx.beginPath(); ctx.moveTo(OV.cx - OV.a, OV.cy - OV.r); ctx.lineTo(OV.cx + OV.a, OV.cy - OV.r); ctx.arc(OV.cx + OV.a, OV.cy, OV.r, -Math.PI / 2, Math.PI / 2); ctx.lineTo(OV.cx - OV.a, OV.cy + OV.r); ctx.arc(OV.cx - OV.a, OV.cy, OV.r, Math.PI / 2, Math.PI * 1.5); ctx.stroke();
        ctx.strokeStyle = rgba(P.cream, .3); ctx.lineWidth = 2; ctx.setLineDash([16, 14]); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 3; ctx.setLineDash([3, 9]); ctx.beginPath(); ctx.roundRect(OV.cx - OV.a - OV.r - 70, OV.cy - OV.r - 70, 2 * (OV.a + OV.r + 70), 2 * (OV.r + 70), OV.r + 70); ctx.stroke(); ctx.setLineDash([]);
        for (let i = 0; i < 12; i++) { const [x, y] = ovalAt(i * OVL / 12); ctx.fillStyle = AMBER.base; ctx.beginPath(); ctx.moveTo(x + (x - OV.cx) * .14, y - 8 + (y - OV.cy) * .3); ctx.lineTo(x + (x - OV.cx) * .14 - 7, y + 6 + (y - OV.cy) * .3); ctx.lineTo(x + (x - OV.cx) * .14 + 7, y + 6 + (y - OV.cy) * .3); ctx.closePath(); ctx.fill(); }
        ctx.fillStyle = '#10184a'; ctx.fillRect(OV.cx + OV.a, 300, 3000, 220); ctx.fillStyle = rgba(P.cream, .3); for (const y of [355, 410, 465]) for (let x = OV.cx + OV.a + 140; x < 3800; x += 70) ctx.fillRect(x, y - 1, y === 410 ? 3000 : 36, y === 410 ? 3 : 2);
        ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(OV.cx + OV.a, 298, 3000, 3); ctx.fillRect(OV.cx + OV.a, 520, 3000, 3); ctx.fillStyle = rgba(P.cream, .6); ctx.fillRect(2060, 300, 6, 108);
        for (let i = 0; i < 4; i++) carTop(ctx, 1800 + i * 88, 382, 0, .78, { brake: 1, col: '#22306e' });
        for (let i = 0; i < 6; i++) carTop(ctx, (1500 + i * 170 + t * 40) % 2600 + 900, 327, 0, .78, { col: '#1c2a66', brake: .4 });
        for (let i = 0; i < 9; i++) { const sp = 360 + (i % 3) * 60, x = 3600 - ((i * 410 + t * sp) % 2700); carTop(ctx, x, i % 2 ? 437 : 492, Math.PI, .78, { col: '#1a2558' }); }
        const tx = at(s, '16.08'), v0 = 1000; let x, y, ang;
        if (t < tx) { const L = (OVL - 0) - (tx - t) * v0 + 2 * OV.a; [x, y, ang] = ovalAt(L); }
        else { const k = clamp((t - tx) / 1.6); x = OV.cx + OV.a + (STOP16 - OV.cx - OV.a) * (1 - (1 - k) ** 2); y = OV.cy - OV.r + (382 - (OV.cy - OV.r)) * sineIO(clamp(k * 3)); ang = 0; }
        carTop(ctx, x, y, ang, .78, { taxi: 1, t, ring: 44, brake: t > tx + 1.3 ? 1 : 0 });
        const sk = on(t, s, 'test.', .45) * (1 - on(t, s, ['16.08', .3], .5)); if (sk > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(AMBER.base, .3 * sk); ctx.lineWidth = 30; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(260, 760); ctx.lineTo(260 + 900 * expoOut(sk), 760 - 400 * expoOut(sk)); ctx.stroke(); ctx.restore();
          ctx.strokeStyle = AMBER.lit; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(260, 760); ctx.lineTo(260 + 900 * expoOut(sk), 760 - 400 * expoOut(sk)); ctx.stroke(); }
      },
      out: PORT([STOP16 - 46, 382 - 46, 92, 92], { lead: .5, dur: 1.1, radius: 46 }) }),
    // 16.09 * every ride: above the roof of our car (an amber light inside its cyan ring) the camera pulls far back over the city: hundreds of
    // amber lights, each in its ring, on every street; on "handing their life to a machine" it settles back toward our car
    shot({ id: '16.09', type: 'M', push: .0,
      bg: (ctx, t, s) => {
        const k1 = sineIO(span(t, s.a + .15, at(s, 'handing'))), k2 = sineIO(span(t, at(s, 'their life'), s.b - .2)), z = Math.exp(lerp(Math.log(3.2), Math.log(.34), k1)) * lerp(1, 1.6, k2);
        wipe(ctx, '#050820'); ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-960, -540);
        const vw = 1000 / z, vh = 600 / z, far = clamp((1.1 - z) / .6); blocksTop(ctx, t, { p: 310, st: 52, x0: 960 - vw, x1: 960 + vw, y0: 540 - vh, y1: 540 + vh, ox: 960 + 155, oy: 540, detail: z > .5, lamps: z > .7 });
        ctx.fillStyle = rgba('#03051a', .55 * far); ctx.fillRect(960 - vw, 540 - vh, vw * 2, vh * 2);
        const rr = Math.max(16, 12 / z), rd = Math.max(5, 5 / z), n = Math.round(lerp(140, RIDES.length, sineIO(clamp((3.2 - z) / 2.4)))), pts = [];
        for (let i = 0; i < n; i++) { const [hz, line, dir, ph, sp] = RIDES[i], u = ((ph + t * sp * dir) % 8000 + 8000) % 8000 - 4000; const x = hz ? 960 + u : 960 + 155 + line * 310 - 155 + dir * 12, y = hz ? 540 + line * 310 + dir * 12 : 540 + u; if (Math.abs(x - 960) > vw + 40 || Math.abs(y - 540) > vh + 40) continue;
          if (Math.abs(x - 960) < 60 && Math.abs(y - 540) < 40) continue; pts.push([x, y]); }
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [x, y] of pts) halo(ctx, x, y, rd * 3.4, .35, AMBER.base, AMBER.base); ctx.restore();
        ctx.lineWidth = Math.max(1.6, 2 / z); for (const [x, y] of pts) { ctx.fillStyle = AMBER.base; ctx.beginPath(); ctx.arc(x, y, rd, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .85); ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.stroke(); }
        carTop(ctx, 960, 540, 0, 1.0, { col: '#22306e', beam: .6 }); halo(ctx, 960, 540, 40, .9, AMBER.base, AMBER.lit); ctx.fillStyle = AMBER.core; ctx.beginPath(); ctx.arc(958, 540, 6, 0, 7); ctx.fill(); scanRing(ctx, 960, 540, 70, t, { a: 1, think: .8 });
        ctx.restore();
      },
      out: IRIS(960, 540, 10, { lead: .45, dur: 1.0 }) }),
    // 16.10 out of that amber light: the door lamp of a house; the car at the curb, the passenger gets out and walks to the door, the car drives off
    shot({ id: '16.10', type: 'S', push: .02, c0: [LAMP16[0], LAMP16[1], 1.8], cam: [[['16.10', .25], 960, 540, 1.0, 1.8]],
      bg: (ctx, t, s) => {
        home(ctx, t); const tg = at(s, 'getting'), out = span(t, tg, tg + .5), w = span(t, tg + .35, s.b), go = span(t, at(s, 'other end') - .2, s.b + .8);
        const cx = 1180 + 1500 * go * go; taxiSide(ctx, cx, 900, 1.05, t, { door: out * (1 - span(t, tg + 1.0, tg + 1.4)), rider: 1 - out, roll: go * go * 12, beam: .8 });
        if (out > 0) { const px = lerp(1090, 700, w), py = lerp(905, 776, w), hh = lerp(220, 170, w); personW(ctx, px, py, hh, { pose: 'walk', walk: w * 14, dir: -1, a: clamp(out * 3), glow: 1.2 }); }
      },
      out: lineOpen(ROADY - 1, { lead: .4, dur: 1.0 }) }),
    // 15.01 a giant cyan disc fills the night; on "giant" it gathers into a download arrow and drops into a small laptop, "15"; the bar fills
    shot({ id: '15.01', type: 'M', push: .02,
      bg: (ctx, t, s) => {
        K.ground(ctx, t, { glow: [960, 380, 1000, .32], stars: 40 }); ctx.fillStyle = lin(ctx, 0, 712, 0, 1080, [[0, '#121a48'], [1, '#05081c']]); ctx.fillRect(-W, 712, W * 3, H);
        const tg = at(s, 'giant'), k1 = sineIO(span(t, tg, tg + .7)), k2 = sineIO(span(t, tg + .6, at(s, 'download.') + .1)), r = lerp(330, 54, k1) * lerp(1, .5, k2), y = lerp(lerp(310, 430, k1), 600, k2);
        const g = span(t, at(s, 'download.') - .1, at(s, 'download.') + .3); laptop(ctx, 960, 700, 300, t, { glow: g, prog: g > 0 ? .06 + .3 * span(t, at(s, 'download.'), s.b) : null });
        morphDisc(ctx, 960, y, r, k1, t, 1 - clamp((k2 - .85) / .15));
        ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(770, ROADY - 2, 380, 4); ctx.fillStyle = CYAN.core; ctx.fillRect(770, ROADY - 2, 380 * (.04 + .36 * span(t, at(s, 'download.'), s.b)), 4);
      },
      fg: (ctx, t, s) => pnAt(ctx, t, s, '15.01', 15, 300, 450, ['15.01', 3.0]),
      out: PULL([901, 498, 119, 84], { lead: .5, dur: 1.1 }) }),
    // 15.02 the laptop was in one window: the camera pulls back over the night city, window after window a screen lights; the lab in "CHINA"
    // on the far hill sends cyan arcs; on "anyone can download" the whole city glows
    shot({ id: '15.02', type: 'M', push: .02, c0: [1307, 563, 2.2], cam: [[['15.02', .3], 1060, 560, .82, 3.0]],
      bg: (ctx, t, s) => {
        ctx.fillStyle = lin(ctx, 0, -400, 0, 900, [[0, '#03051a'], [1, '#141d52']]); ctx.fillRect(-W, -H, W * 3, H * 3);
        for (let i = 0; i < 70; i++) { ctx.fillStyle = rgba(P.cream, .3 + .3 * Math.sin(t * .8 + i)); ctx.fillRect(H01(1521 + i) * 2800 - 500, H01(1591 + i) * 500 - 200, 1.6, 1.6); }
        ctx.fillStyle = '#0b1238'; ctx.beginPath(); ctx.moveTo(-700, 1000); ctx.lineTo(-700, 700); ctx.quadraticCurveTo(260, 560, 640, 760); ctx.lineTo(640, 1000); ctx.closePath(); ctx.fill();
        const [lx, ly] = LAB15, lk = on(t, s, 'lab', .8); ctx.fillStyle = '#141d4e'; ctx.fillRect(lx - 120, ly - 60, 240, 70); ctx.fillRect(lx - 40, ly - 110, 80, 60); disc(ctx, lx, ly - 170, 44 * (.85 + .15 * lk), t, { a: .45 + .55 * lk, think: .8 });
        const t1 = at(s, 'released'), t2 = at(s, 'anyone');
        ctx.fillStyle = '#060a24'; ctx.fillRect(-W, 1000, W * 3, H);
        FAC.forEach(([x, y, bw]) => { ctx.fillStyle = '#10184a'; ctx.fillRect(x, y, bw, 1000 - y); ctx.fillStyle = rgba('#2c3d84', .4); ctx.fillRect(x, y, bw, 3); });
        const first = (w) => w[0] === WIN15[0] && w[1] === WIN15[1];
        WINS.forEach((w, i) => { const [x, y] = w, d = Math.hypot(x - WIN15[0], y - WIN15[1]), q = H01(1500 + i), k = first(w) ? 1 : Math.max(q < .16 ? clamp((t - t1 - q * 6) / .4) : 0, clamp((t - t2 - d * .0011 - q * .25) / .4));
          ctx.fillStyle = mixHex('#0a0f30', '#2a2448', clamp(k)); ctx.fillRect(x, y, 54, 38); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = mixHex('#123a6a', CYAN.body, .35); ctx.fillRect(x + 17, y + 12, 20, 13); ctx.fillStyle = CYAN.core; ctx.fillRect(x + 17, y + 29, 20 * clamp((t - (first(w) ? s.a - 2 : t2)) / 3 + (first(w) ? .2 : 0)), 2); halo(ctx, x + 27, y + 18, 30, .35, CYAN.body, CYAN.core); ctx.restore(); } });
        const ak = on(t, s, 'released', .8); if (ak > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const w = WINS[Math.floor(H01(1560 + i) * WINS.length)], tx = w[0] + 27, ty = w[1] + 19, cx = (lx + tx) / 2, cy = Math.min(ly, ty) - 260 - i * 18;
          ctx.strokeStyle = rgba(CYAN.body, .28 * ak); ctx.lineWidth = 2; ctx.setLineDash([6, 10]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(lx, ly - 170); ctx.quadraticCurveTo(cx, cy, tx, ty); ctx.stroke(); ctx.setLineDash([]);
          const u = ((t * .5 + i * .17) % 1), bx = (1 - u) ** 2 * lx + 2 * (1 - u) * u * cx + u * u * tx, by = (1 - u) ** 2 * (ly - 170) + 2 * (1 - u) * u * cy + u * u * ty; halo(ctx, bx, by, 12, .8 * ak, CYAN.body, CYAN.core); } ctx.restore(); }
      },
      els: [FN('China', (ctx, t, u) => caps(ctx, 'CHINA', LAB15[0], LAB15[1] + 64, u, { size: 30, col: GOLD.lit, align: 'center', spacing: .3 }), { d: .6, to: ['anyone', .8] })],
      out: PORT([878, 558, 54, 38], { lead: .5, dur: 1.1 }) }),
    // 15.03 the hobby workbench: the laptop shows the licence; three short paragraphs write themselves, "3" · 15.04 the camera pulls back over
    // the bench: the same page lands on the bicycle, the birdhouse and the toolbox (weekend projects)
    shot({ id: '15.03', type: 'M', push: .02, c0: [1040, 520, 1.25], cam: [['15.04', 980, 560, .9, 1.6]],
      bg: (ctx, t, s) => {
        bench(ctx, t); laptop(ctx, 1080, 640, 420, t, { glow: .4 });
        page15(ctx, ...PAGE15, t, span(t, at(s, 'three') - .1, at(s, 'paragraphs.') + .4));
        const t0 = at(s, 'weekend'); [[330, 640, 1.2], [310, 300, 1.0], [1515, 540, 1.0]].forEach(([x, y, sc], i) => { const k = clamp((t - t0 - i * .14) / .7); if (k <= 0) return; const e = sineIO(k), sx = 1080, sy = 500, cx = (sx + x) / 2, cy = Math.min(sy, y) - 220;
          const bx = (1 - e) ** 2 * sx + 2 * (1 - e) * e * cx + e * e * x, by = (1 - e) ** 2 * sy + 2 * (1 - e) * e * cy + e * e * y; hobbyPage(ctx, bx, by, lerp(.6, sc, e), 1); if (k >= 1) halo(ctx, x, y, 50, .5 * Math.exp(-(t - t0 - i * .14 - .7) * 3), GOLD.base, GOLD.core); });
      },
      els: [FN('three', (ctx, t, u) => { shade(ctx, 720, 470, 150, 150, u * .6); gnum(ctx, '3', 720, 540, 220, u); }, { d: .6, to: ['15.04', .7] })],
      out: PORT(PAGE15, { lead: .5, dur: 1.1 }) }),
    // 15.05 the lanes: the leader ahead, the open disc (gold ring) close behind, others further back; a measuring line passes; the bracket
    // between them on "eight months behind": "8 MONTHS"
    shot({ id: '15.05', type: 'E', push: .02, cam: [['eight months', 1050, 470, 1.12, 1.5]],
      bg: (ctx, t, s) => {
        race(ctx, t, { v: 380 });
        const mk = span(t, s.a + .2, s.a + 1.6); if (mk > 0 && mk < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const x = lerp(200, 1700, mk); ctx.fillStyle = lin(ctx, x - 30, 0, x + 30, 0, [[0, rgba(P.cream, 0)], [.5, rgba(P.cream, .45)], [1, rgba(P.cream, 0)]]); ctx.fillRect(x - 30, 340, 60, 360); ctx.restore(); }
        for (const [x, y, col, a] of RUN15) { const bx = x + 6 * Math.sin(t * 2.1 + x), by = y + 3 * Math.sin(t * 7 + x), L = 330 + 60 * Math.min(1, a), al = Math.min(1, a); ctx.save(); ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = lin(ctx, bx - L, 0, bx, 0, [[0, rgba(col, 0)], [.7, rgba(col, .16 * al)], [1, rgba(col, .42 * al)]]); ctx.beginPath(); ctx.moveTo(bx - L, by); ctx.quadraticCurveTo(bx - L * .4, by - 22, bx, by - 30); ctx.lineTo(bx, by + 30); ctx.quadraticCurveTo(bx - L * .4, by + 22, bx - L, by); ctx.closePath(); ctx.fill();
          ctx.fillStyle = lin(ctx, bx - L * .8, 0, bx, 0, [[0, rgba(CYAN.core, 0)], [1, rgba(CYAN.core, .7 * al)]]); ctx.fillRect(bx - L * .8, by - 1.5, L * .8, 3);
          for (let k = 0; k < 9; k++) { const u = ((t * 1.3 + H01(2200 + k + x)) % 1), sx = bx - 40 - u * L * .9, sy = by + (H01(2240 + k + x) - .5) * 34 * (1 + u); ctx.fillStyle = rgba(col, .55 * al * (1 - u)); ctx.fillRect(sx - 1.5, sy - 1.5, 3, 3); }
          ctx.restore();
          disc(ctx, bx, by, 34, t, { a, think: .7 }); if (x === 800) { ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 3; ctx.setLineDash([8, 6]); ctx.lineDashOffset = -t * 20; ctx.beginPath(); ctx.arc(bx, by, 50, 0, 7); ctx.stroke(); ctx.setLineDash([]); } }
        const bk = on(t, s, 'eight months', .7); if (bk > 0) { ctx.save(); ctx.globalAlpha *= bk; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; const x0 = 806, x1 = lerp(806, 1294, sineIO(bk)); ctx.beginPath(); ctx.moveTo(x0, 330); ctx.lineTo(x0, 310); ctx.lineTo(x1, 310); ctx.lineTo(x1, 330); ctx.stroke();
          for (let i = 1; i < 8; i++) { const x = lerp(806, 1294, i / 8); if (x < x1) { ctx.beginPath(); ctx.moveTo(x, 304); ctx.lineTo(x, 316); ctx.stroke(); } } ctx.restore(); }
      },
      els: [FN('eight months', (ctx, t, u) => caps(ctx, '8 MONTHS', 1050, 284, u, { size: 34, col: GOLD.lit, align: 'center', spacing: .26 }), { d: .6 })],
      out: IRIS(800, 560, 38, { lead: .45, dur: 1.0 }) }),
    // 15.06 the disc sits in a hospital's own server room; the camera pulls back over the building on "hospital"; the racks blink on "own
    // computers" · 15.07 * folders move inside; cyan arrows fly at the walls and bounce back; the building's outline lights up in gold
    shot({ id: '15.06', type: 'M', push: .02, c0: [960, 950, 2.3], cam: [['hospital', 960, 560, .9, 2.2]],
      bg: (ctx, t, s) => {
        hospital(ctx, t, { racks: on(t, s, 'own computers', .6) });
        disc(ctx, 960, 960, 46, t, { think: .8 }); const lk = on(t, s, 'own computers', .6); if (lk > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .45 * lk); ctx.lineWidth = 2; for (const x of [640, 760, 880, 1160, 1280, 1400]) { ctx.beginPath(); ctx.moveTo(960, 960); ctx.lineTo(x, 970); ctx.stroke(); } ctx.restore(); }
        const fk = on(t, s, 'records', .5); if (fk > 0) for (let i = 0; i < 6; i++) { const u = ((t * .35 + i / 6) % 1), path = [[560 + (i % 3) * 262, 250 + Math.floor(i / 3) * 330], [960, 250 + Math.floor(i / 3) * 330], [960, 900]], seg = u < .5 ? 0 : 1, uu = u < .5 ? u * 2 : (u - .5) * 2, [ax, ay] = path[seg], [bx, by] = path[seg + 1];
          K.folder(ctx, lerp(ax, bx, uu) - 22, lerp(ay, by, uu) - 16, 44, 32, t, { a: fk }); }
        const ak = on(t, s, 'never', .4); if (ak > 0) for (let i = 0; i < 8; i++) { const ph = ((t - at(s, 'never')) * .9 + i / 8) % 1, sg = i % 2 ? 1 : -1, y = 240 + (i % 4) * 160, wx = sg > 0 ? 1500 : 420, sx = 960 + sg * 120;
          const x = ph < .6 ? lerp(sx, wx - sg * 16, ph / .6) : lerp(wx - sg * 16, wx - sg * 140, (ph - .6) / .4), dir = ph < .6 ? sg : -sg; ctx.save(); ctx.globalAlpha *= ak * Math.sin(Math.PI * ph); ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.moveTo(x + dir * 16, y); ctx.lineTo(x - dir * 6, y - 10); ctx.lineTo(x - dir * 6, y + 10); ctx.closePath(); ctx.fill(); ctx.fillRect(Math.min(x - dir * 6, x - dir * 30), y - 2.5, 24, 5);
          if (ph > .55 && ph < .7) halo(ctx, wx, y, 34, .6, CYAN.body, CYAN.core); ctx.restore(); }
        const gk = on(t, s, ['the building', -.25], 1.0); if (gk > 0) { const per = [[420, 160], [1500, 160], [1500, 860], [1360, 860], [1360, 1070], [560, 1070], [560, 860], [420, 860]], pts = []; for (let k = 0; k < 4; k++) { const st = k * 2, n = per.length; for (let i = 0; i <= 2; i++) { const a0 = per[(st + i) % n], a1 = per[(st + i + 1) % n], u = clamp(gk * 2 - i); if (u <= 0) break; pts.push([a0, [lerp(a0[0], a1[0], u), lerp(a0[1], a1[1], u)]]); } }
          for (const [a0, a1] of pts) glowPath(ctx, [a0, a1], GOLD.lit, 5, .95, { gw: 6 }); }
      },
      out: IRIS(1360, 300, 44, { lead: .45, dur: 1.0 }) }),
    // 14.01 the petri dish from the round window: rod germs; a pill drops in and bounces off them, "14"
    shot({ id: '14.01', type: 'M', push: .02, c0: [960, 540, 1.3], cam: [[['14.01', .3], 980, 540, 1.0, 2.0]],
      bg: (ctx, t, s) => {
        wipe(ctx, '#0b0f2c'); halo(ctx, 900, 300, 1000, .3, '#3150a8', '#8ea6ee'); ctx.fillStyle = rgba('#2c3d84', .2); for (let x = -400; x < 2400; x += 90) ctx.fillRect(x, -300, 2, 1600);
        ctx.strokeStyle = STEEL.shade; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1500, 900); ctx.lineTo(1580, 420); ctx.stroke(); ctx.fillStyle = STEEL.deep; ctx.beginPath(); ctx.roundRect(1560, 380, 46, 60, 10); ctx.fill();
        ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(1330, 560, 50, 280, 20); ctx.stroke(); ctx.fillStyle = rgba(CYAN.body, .35); ctx.fillRect(1336, 700, 38, 134);
        dish(ctx, 960, 540, 250, t, { n: 70 });
        const th = at(s, 'shrug') + .05, dt = t - th; let x, y, ang;
        if (dt < 0) { const k = clamp(1 + dt / .55); x = 960 + 30; y = lerp(-120, 520, k * k); ang = .4 + dt * 2; } else { x = 990 + dt * 820; y = 520 - dt * 700 + dt * dt * 900; ang = .4 + dt * 9; }
        if (t > th - .6 && dt < 1.4) { pill(ctx, x, y, 1.6, ang); if (dt > 0 && dt < .5) { ctx.strokeStyle = rgba(P.cream, .6 * (1 - dt / .5)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(990, 520, 20 + dt * 160, 0, 7); ctx.stroke(); } }
      },
      fg: (ctx, t, s) => pnAt(ctx, t, s, '14.01', 14, 300, 450, ['14.01', 3.4]),
      out: PORT([860, 440, 200, 200], { lead: .5, dur: 1.1, radius: 100 }) }),
    // 14.02 inside the dish: a field of ring molecules zooms out without end while a cyan sweep searches it, "46 BILLION" · 14.03 the field
    // turns dashed (never made) · 14.04 one molecule turns gold and comes forward · 14.05 * the field falls away, two dishes rise (mice); the
    // gold molecule drops into the right dish: the germs go out from where it lands, "100× FEWER"
    shot({ id: '14.02', type: 'E', push: .02,
      bg: (ctx, t, s) => {
        K.ground(ctx, t, { glow: [960, 520, 1000, .36], stars: 0 });
        const t0 = s.a, tp = at(s, 'picked out one'), kz = Math.sin(Math.PI / 2 * span(t, t0, tp)), g = Math.pow(27, -kz), dash = on(t, s, 'never been made', .9), coll = on(t, s, '14.05', 1.0), pick = on(t, s, 'picked out one', .7);
        const sweep = (t - t0) * 2.1, sk = (1 - on(t, s, ['picked out one', -.3], .4)) * on(t, s, ['14.02', .1], .5), soft = 1 - .45 * (1 - sineIO(span(t, s.a + .3, s.a + 2.6)));   // the fast first zoom: the fine field softens while it rushes (no shimmer)
        if (coll < 1) for (let J = 0; J <= 4; J++) { const sg = g * Math.pow(3, J); if (sg < 1 / 9 || sg > 3) continue; const la = sineIO(span(sg, 1 / 9, .3)) * (1 - sineIO(span(sg, 1.4, 3))), sp = 140 * sg, nx = Math.ceil(1050 / sp), ny = Math.ceil(620 / sp);
          for (let i = -nx; i <= nx; i++) for (let j = -ny; j <= ny; j++) { if (i === 0 && j === 0 && J !== 3) continue; const hh = H01(J * 1000003 + i * 7919 + j * 104729), x = 960 + (i + (i || j ? (hh - .5) * .5 : 0)) * sp, y = 540 + (j + (i || j ? (H01(hh * 1e6) - .5) * .5 : 0)) * sp, r = 34 * sg * (.8 + .4 * hh);
            if (J === 3 && i === 0 && j === 0 && pick > 0) continue; const q = Math.atan2(y - 540, x - 960), dq = (((sweep - q) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2), cy = sk * Math.exp(-dq * 2.2);
            const dx = (x - 960) * (1 + coll * 1.5), dy = (y - 540) * (1 + coll * 1.5) + coll * 300; mol(ctx, 960 + dx, 540 + dy, r * (1 - coll), hh * 6.3 + t * .1 * (hh - .5), Math.floor(hh * 9), { col: cy > .05 ? mixHex(P.cream, CYAN.body, clamp(cy * 1.4)) : P.cream, a: la * (.75 - .35 * pick - .25 * dash) * (1 - coll) * soft, dash: dash || 0 }); } }
        if (sk > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .5 * sk); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(960, 540); ctx.lineTo(960 + Math.cos(sweep) * 1300, 540 + Math.sin(sweep) * 1300); ctx.stroke(); ctx.restore(); disc(ctx, 960, 540, 26, t, { a: sk, think: 1 }); }
        // the chosen one: at the centre of the layer that ends at scale 1, it turns gold and comes forward; then drops into the right dish
        const tm = at(s, 'that one molecule'), dropK = sineIO(span(t, tm - .2, tm + .9)), DX = 1320, DY = 660;
        const rise2 = expoOut(on(t, s, '14.05', 1.1)), lx = 620, rx2 = DX, dy0 = (1 - rise2) * 560, gone = (i) => { const d = Math.hypot(GERMS[i][0], GERMS[i][1]); return (t - at(s, 'hundred times') + .3 - d * .5) / .35; };
        if (coll > 0) { mouse(ctx, lx - 10, 360 + dy0, 1.2, on(t, s, 'mice', .6)); mouse(ctx, rx2 - 10, 360 + dy0, 1.2, on(t, s, 'mice', .6)); dish(ctx, lx, DY + dy0, 220, t, { n: 110 }); dish(ctx, rx2, DY + dy0, 220, t, { n: 110, gone: (i) => (i === 7 ? 0 : gone(i)) }); }
        if (pick > 0) { const r = lerp(34, 110, expoOut(pick)) * lerp(1, .42, dropK), x = lerp(960, DX, dropK), y = lerp(lerp(540, 470, pick), DY, dropK) - Math.sin(Math.PI * dropK) * 120;
          halo(ctx, x, y, r * 3.2, .6, GOLD.base, GOLD.core); mol(ctx, x, y, r, .3 + t * .15, 4, { col: GOLD.lit, lw: Math.max(2, r * .12) });
          const hk = t - (tm + .9); if (hk > 0 && hk < 1.2) { ctx.strokeStyle = rgba(GOLD.lit, .7 * (1 - hk / 1.2)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(DX, DY, 30 + hk * 220, 0, 7); ctx.stroke(); } }
      },
      fg: (ctx, t, s) => { const u = on(t, s, 'forty-six', .7) * (1 - on(t, s, ['14.03', .8], .5)); if (u > 0) { shade(ctx, 960, 170, 520, 140, u); gnum(ctx, '46 BILLION', 960, 210, 120, u); }
        const v = on(t, s, 'hundred times', .7); if (v > 0) { shade(ctx, 1320, 266, 300, 90, v * .8); gnum(ctx, '100× FEWER', 1320, 296, 88, v); } },
      out: PORT([1320 - 220, 660 - 220, 440, 440], { lead: .5, dur: 1.15, radius: 220 }) }),
  ];
}
// builder B's private helpers, shared by B's own chunks (p13_11, az, p10_09)
export { wipe, ease2, glowPath, gnum, shade, pnAt, capAt, personW, disc, bot, botHead, dish, mol, pill, mouse, laptop, carTop, blocksTop, pencil, tileFn, crate };
