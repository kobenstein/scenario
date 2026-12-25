// Film 101 · c06 WAY 2 · A SEAT AT THE TABLE (LEAD) · rows 8.01-8.14 + Q4-Q7 (+ the WAY 3 card of row 9.01) · 5:37.8-6:40.7 · docs/shots.md
// S1 '8.01' HARD CUT at MR 2: where the golden question bubble hung, a cold cyan orb lamp now hangs over a closed boardroom; six suits raise
//    their hands: THE COMPANIES THAT BUILD IT DECIDE → 8.02 CHAPTER CARD WAY 2 OF 4 · A SEAT AT THE TABLE; its sign (a round table from
//    above, seven chairs) IS the place: 8.03 the camera tilts down into it, the round walls around the table fold open like petals: a public
//    square: IN PUBLIC → 8.04 dozens of scholars in many kinds of dress arrive and take their places → 8.05 a curtain draws round them:
//    CONFIDENTIAL                                                                   carrier: PORTAL into the stamp →
// S2 '8.06' behind the curtain: the lab's shelf of golden blessing medals, a cyan sleeve polishing one: BLESSINGS LIKE TROPHIES
//                                                                                   carrier: IRIS out of the polished medal →
// S3 '8.07' the table in the open again; one more chair slides in: PEOPLE OF NO RELIGION · A SEAT TOO → 8.08 the test card, two empty boxes
//    → 8.09 four empty quote cards in a row → 8.10 card 1 opens: Abdelnour (Q4) → Q5 Sarvapriyananda → Q6 Ubuntu → Q7 the Dalai Lama (picture
//    card, on screen 388.6-392.6) → the four cards fold into the right half of a ring: A CAREFUL MACHINE IS ONLY HALF → 8.13 the left half
//    fills with a warm band: TIME → 8.14 a dashed empty figure, nobody guards it: WHO PROTECTS THAT? → 9.01 the band of time curls into the
//    crescent of WAY 3: CHAPTER CARD WAY 3 OF 4 · TIME THAT HAS TO PRODUCE NOTHING (the card is drawn here; c07 starts at Q8).
import * as K from '../lib/f101_kit.mjs';
import { kf, fadeOut, CREAM, STEELC } from '../lib/f101_lead.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, drift, prng, halo, caps, capsW, big, T, measure, wrap, lin, rad,
  person, source, rise, stamp, chapterCard, quoteCard101, QUOTES101, GOLD, CYAN, STEEL, INK, SPOT, WAYC } = K;

// ======================================================================= the round table in 3D (a simple perspective camera)
// gy is up, gz points towards us. phi = the camera's angle above the ground (90° = straight down), s = px per unit at the target (the ground
// point under the table centre, drawn at cx, cy), D = distance (mild perspective).
export const cam3 = (phi, s, cx, cy, D = 14) => ({ sp: Math.sin(phi), cp: Math.cos(phi), D, F: s * D, cx, cy });
export function P3(c, gx, gy, gz) { const ry = gy - c.D * c.sp, rz = gz - c.D * c.cp, depth = -(ry * c.sp + rz * c.cp), up = ry * c.cp - rz * c.sp, k = c.F / Math.max(.5, depth); return [c.cx + gx * k, c.cy - up * k, k]; }
function path3(ctx, c, pts, close = true) { ctx.beginPath(); pts.forEach(([x, y, z], i) => { const [sx, sy] = P3(c, x, y, z); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); }); if (close) ctx.closePath(); }
const TB = { r: 1, top: .43, seat: .26, back: .62, chairR: 1.62, wallR: 2.35, wallH: 1.55, col: WAYC[2] };
const CHQ = (i) => i / 7 * Math.PI * 2 - Math.PI / 2;            // the seven chairs of the sign (chair 0 at the back, like waySign 2)
const TAU = Math.PI * 2;
// the views: the sign (top view, the chapter card's sign place: table r 46 px at (960, 250)) and the square (the final view)
const S_SIGN = 46 * (14 - TB.top) / 14;
export const V_END = { phi: .44, s: 236, cx: 960, cy: 655 };
function viewAt(z, tilt) { return cam3(lerp(Math.PI / 2, V_END.phi, tilt), Math.exp(lerp(Math.log(S_SIGN), Math.log(V_END.s), z)), 960, lerp(250, V_END.cy, z)); }

// the table: top disc (an outline drawn in by e), a thin apron, one pedestal. o { e 0..1 (draw-in), solid 0..1 (sign fill → table), lw, a, glow }
function table3(ctx, c, o = {}) {
  const e = clamp(o.e ?? 1), solid = clamp(o.solid ?? 1), col = TB.col; if (e <= 0) return;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  const ring = (r, y, q0, q1, n = 56) => { const pts = []; for (let i = 0; i <= n; i++) { const q = lerp(q0, q1, i / n); pts.push([Math.cos(q) * r, y, Math.sin(q) * r]); } return pts; };
  if (solid > 0) {   // pedestal + apron (only once the camera tilts)
    ctx.save(); ctx.globalAlpha *= solid; const [px, py, k] = P3(c, 0, 0, 0), [, ty] = P3(c, 0, TB.top, 0);
    ctx.fillStyle = '#17204e'; ctx.fillRect(px - .12 * k, ty, .24 * k, py - ty); ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(px, py, .5 * k, .5 * k * c.sp + 2, 0, 0, 7); ctx.fill();
    path3(ctx, c, [...ring(TB.r, TB.top, 0, Math.PI), ...ring(TB.r, TB.top - .06, Math.PI, 0)]); ctx.fillStyle = mixHex('#2a2350', col, .28); ctx.fill(); ctx.restore(); }
  // the top: the sign's fill (gold 25 %) → a warm table top
  path3(ctx, c, ring(TB.r, TB.top, 0, TAU)); ctx.fillStyle = solid > 0 ? mixHex(mixHex('#1c2152', col, .25), mixHex('#3a3060', col, .42), solid) : rgba(col, .25);
  ctx.save(); ctx.globalAlpha *= clamp(e * 3); ctx.fill(); ctx.restore();
  if (o.glow) { const [gx, gy, k] = P3(c, 0, TB.top, 0); ctx.save(); ctx.globalCompositeOperation = 'lighter'; path3(ctx, c, ring(TB.r, TB.top, 0, TAU)); ctx.clip();
    ctx.fillStyle = rad(ctx, gx, gy, TB.r * k, [[0, rgba(GOLD.lit, .28 * o.glow)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(gx - TB.r * k, gy - TB.r * k, 2 * TB.r * k, 2 * TB.r * k); ctx.restore(); }
  path3(ctx, c, ring(TB.r, TB.top, 0, TAU * e), false); ctx.strokeStyle = col; ctx.lineWidth = o.lw ?? 7; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
}
// one chair at angle q on radius r (its back on the outer side). o { a, tilt (0: the flat sign chair, 1: a real chair), col, back 0..1 }
function chair3(ctx, c, q, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const tilt = clamp(o.tilt ?? 1), cq = Math.cos(q), sq = Math.sin(q), tx = -sq, tz = cq;
  const hw = lerp(.283, .21, tilt), hd = lerp(.174, .17, tilt), y = lerp(TB.top, TB.seat, tilt), col = o.col || TB.col;
  const P = (aa, bb, yy) => [cq * (r + bb) + tx * aa, yy, sq * (r + bb) + tz * aa];
  ctx.save(); ctx.globalAlpha *= a;
  const seat = () => { path3(ctx, c, [P(-hw, -hd, y), P(hw, -hd, y), P(hw, hd, y), P(-hw, hd, y)]); ctx.fillStyle = col; ctx.fill(); if (tilt > 0) { ctx.strokeStyle = rgba(P0, .35 * tilt); ctx.lineWidth = 1.5; ctx.stroke(); } };
  const back = () => { if (tilt <= 0) return; const yb = lerp(y, TB.back, tilt); path3(ctx, c, [P(-hw, hd, y), P(hw, hd, y), P(hw, hd, yb), P(-hw, hd, yb)]); ctx.fillStyle = mixHex(col, '#141c48', .35); ctx.fill();
    path3(ctx, c, [P(-hw, hd, yb), P(hw, hd, yb)], false); ctx.strokeStyle = mixHex(col, '#ffffff', .3); ctx.lineWidth = 2; ctx.stroke(); };
  const legs = () => { if (tilt <= 0) return; ctx.strokeStyle = mixHex(col, '#141c48', .5); ctx.lineWidth = 2.5; for (const [aa, bb] of [[-hw * .85, -hd * .8], [hw * .85, -hd * .8], [-hw * .85, hd * .8], [hw * .85, hd * .8]]) { path3(ctx, c, [P(aa, bb, y), P(aa, bb, 0)], false); ctx.stroke(); } };
  // the back is on the outer side: behind the seat for chairs at the back, in front of it for chairs at the front
  if (sq < 0) { back(); legs(); seat(); } else { legs(); seat(); back(); }
  ctx.restore();
}
const P0 = '#0b1236';

// the round room around the table: eight wall panels (chords) that fold outward like petals (theta 0 = standing, 1 = lying on the ground)
function walls3(ctx, c, theta, a, front) {
  if (a <= 0) return; const n = 8, R = TB.wallR, Hh = TB.wallH, th = theta * Math.PI / 2;
  const panels = []; for (let i = 0; i < n; i++) { const q0 = i / n * TAU + Math.PI / 8, q1 = (i + 1) / n * TAU + Math.PI / 8, qm = (q0 + q1) / 2; panels.push({ q0, q1, qm, z: Math.sin(qm) }); }
  for (const p of panels) { if ((p.z > .05) !== front) continue;
    const b0 = [Math.cos(p.q0) * R, 0, Math.sin(p.q0) * R], b1 = [Math.cos(p.q1) * R, 0, Math.sin(p.q1) * R], nx = Math.cos(p.qm), nz = Math.sin(p.qm);
    const up = (b) => [b[0] + nx * Hh * Math.sin(th), Hh * Math.cos(th), b[2] + nz * Hh * Math.sin(th)];
    ctx.save(); ctx.globalAlpha *= a * lerp(1, .55, theta);
    path3(ctx, c, [b0, b1, up(b1), up(b0)]); ctx.fillStyle = mixHex('#1a2456', '#22306a', .5 + .5 * Math.cos(p.qm * 2)); ctx.fill();
    path3(ctx, c, [up(b0), up(b1)], false); ctx.strokeStyle = rgba(TB.col, .7); ctx.lineWidth = 3; ctx.stroke();
    ctx.restore(); }
}

// ======================================================================= people
const DRESS = ['#e6d6b0', '#c9a45a', '#8fa9cf', '#7fb0a8', '#a88fc0', '#cdb98f', '#6f7fb8', '#d9c7a0', '#9bb6a0', '#b8a0d0'];
const SKIN = ['#5a4038', '#7a5a48', '#3a2c30', '#8a6a52', '#6a4a3a', '#a07a5a'];
// scholar(ctx, x, y, h, o): a small flat figure in one of six kinds of dress (no symbols, no face): 0 robe · 1 long coat · 2 robe + shawl ·
//   3 jacket · 4 cape · 5 tunic + long scarf. (x, y) = the ground point under it, h = its standing height in px. o { kind, col, sit 0..1 (on a
//   chair: hip on the seat, knees towards face), face ±1, walk (phase: a bob), a, skin, hair 0..1, rim }
function scholar(ctx, x, y, h, o = {}) {
  if (h < 6 || (o.a ?? 1) <= 0) return; const k = o.kind ?? 0, col = o.col || DRESS[0], sit = clamp(o.sit ?? 0), f = o.face ?? 1, rim = o.rim || GOLD.lit;
  const walking = o.walk != null, sw = walking ? Math.sin(o.walk) : 0, bob = walking ? -Math.abs(Math.cos(o.walk)) * .022 * h : 0;
  const dark = mixHex(col, '#141c48', .5), head = o.skin || SKIN[0];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y + bob); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.fillStyle = rgba(P.night0, .4); ctx.beginPath(); ctx.ellipse(f * sit * .1 * h, 0, .19 * h, .028 * h, 0, 0, 7); ctx.fill();
  const hipY = lerp(-.5, -.27, sit) * h, kneeX = f * .2 * h * sit, kneeY = -.26 * h, footX = f * .22 * h * sit;
  const shY = hipY - .33 * h, headY = shY - .1 * h, sh = (k === 4 ? .16 : .125) * h, wa = .12 * h;
  const len = [1, .62, 1, .1, .72, .45][k];                         // how far down the garment reaches (1 = the ground)
  const robe = len > .9;
  // legs: trousers (dark) for the short garments; for the long robes the legs are the robe itself when seated
  const legW = (robe ? .15 : .065) * h;
  if (!robe || sit > 0) { ctx.save(); ctx.globalAlpha *= robe ? sit : 1; ctx.strokeStyle = robe ? col : mixHex('#1a2050', col, .2); ctx.lineWidth = legW;
    for (const sd of robe ? [0] : [-1, 1]) { const ox = sd * .04 * h, ph = sd * sw * .1 * h * (1 - sit); ctx.beginPath(); ctx.moveTo(ox, hipY); ctx.lineTo(ox * .7 + kneeX + ph * .5, kneeY); ctx.lineTo(ox * .7 + footX + ph, -.015 * h); ctx.stroke(); }
    ctx.restore(); }
  // the garment below the waist when standing (fades out as the figure sits)
  if (len > .2 && sit < 1) { ctx.save(); ctx.globalAlpha *= 1 - sit; const hy = lerp(hipY, 0, len), hw = lerp(wa, (k === 4 ? .25 : .19) * h, len);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-wa, hipY - 2); ctx.lineTo(wa, hipY - 2); ctx.lineTo(hw + sw * .01 * h, hy); ctx.lineTo(-hw + sw * .01 * h, hy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = dark; ctx.globalAlpha *= .5; ctx.beginPath(); ctx.moveTo(f * wa * .2, hipY); ctx.lineTo(f * wa, hipY); ctx.lineTo(f * hw, hy); ctx.lineTo(f * hw * .25, hy); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // torso
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-sh, shY + .02 * h); ctx.quadraticCurveTo(-sh, shY - .02 * h, -sh * .6, shY - .025 * h); ctx.lineTo(sh * .6, shY - .025 * h); ctx.quadraticCurveTo(sh, shY - .02 * h, sh, shY + .02 * h);
  ctx.lineTo(wa, hipY + .01 * h); ctx.lineTo(-wa, hipY + .01 * h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(dark, .55); ctx.beginPath(); ctx.moveTo(f * sh * .1, shY - .02 * h); ctx.lineTo(f * sh, shY + .02 * h); ctx.lineTo(f * wa, hipY + .01 * h); ctx.lineTo(f * wa * .2, hipY + .01 * h); ctx.closePath(); ctx.fill();
  if (k === 2) { ctx.fillStyle = mixHex(col, '#fbf5e4', .55); ctx.beginPath(); ctx.moveTo(-sh * 1.05, shY + .03 * h); ctx.quadraticCurveTo(0, shY - .05 * h, sh * 1.05, shY + .03 * h); ctx.lineTo(sh * .5, shY + .17 * h); ctx.quadraticCurveTo(0, shY + .22 * h, -sh * .5, shY + .17 * h); ctx.closePath(); ctx.fill(); }
  if (k === 5) { ctx.fillStyle = mixHex(col, GOLD.lit, .55); ctx.fillRect(-f * .03 * h - .018 * h, shY, .036 * h, (len * .5 + .28) * h * (1 - .4 * sit)); }
  if (k === 3) { ctx.strokeStyle = rgba('#fbf5e4', .55); ctx.lineWidth = .012 * h; ctx.beginPath(); ctx.moveTo(-.03 * h, shY); ctx.lineTo(0, shY + .08 * h); ctx.lineTo(.03 * h, shY); ctx.stroke(); }
  // rim light on the side that faces the table
  ctx.strokeStyle = rgba(rim, .5); ctx.lineWidth = .014 * h; ctx.beginPath(); ctx.moveTo(-f * sh * .95, shY + .03 * h); ctx.lineTo(-f * wa * .95, hipY); ctx.stroke();
  // head (no face) and hair
  ctx.fillStyle = head; ctx.beginPath(); ctx.arc(0, headY, .072 * h, 0, 7); ctx.fill();
  if ((o.hair ?? 0) > .5) { ctx.fillStyle = mixHex('#14101e', head, .25); ctx.beginPath(); ctx.arc(-f * .012 * h, headY - .012 * h, .074 * h, Math.PI * .95, Math.PI * 2.05); ctx.fill(); if (o.hair > .8) { ctx.fillRect(-f * .07 * h - (f > 0 ? 0 : .03 * h), headY - .01 * h, .035 * h, .11 * h); } }
  ctx.strokeStyle = rgba(rim, .45); ctx.lineWidth = .012 * h; ctx.beginPath(); ctx.arc(0, headY, .07 * h, f > 0 ? -1.2 : Math.PI + .2 - .0, f > 0 ? .2 : Math.PI + 1.4); ctx.stroke();
  ctx.restore();
}
// the scholars: five seated at the chairs (0, 1, 6 at the back, 2 and 5 at the sides), twenty-three standing in two loose rings that leave
// the front open (the two front chairs stay empty: a seat for us). d = arrival order 0..1.
const SCH = (() => { const r = prng(806), out = [], pick = (a) => a[Math.floor(r() * a.length)];
  for (const [i, d] of [[0, .05], [1, .2], [6, .12], [2, .3], [5, .26]]) out.push({ seat: i, q: CHQ(i), R: TB.chairR, kind: Math.floor(r() * 6), col: pick(DRESS), skin: pick(SKIN), hair: r(), d, h: 1.12 });
  [[2.12, 11, 0], [2.58, 12, .5]].forEach(([R, n, off]) => { for (let j = 0; j < n; j++) { const fq = (j + .5 + off * .9) / (n + off), q = lerp(Math.PI / 2 + 1.12, Math.PI * 2.5 - 1.12, fq) + (r() - .5) * .07;
    out.push({ q, R: R + (r() - .5) * .14, kind: Math.floor(r() * 6), col: pick(DRESS), skin: pick(SKIN), hair: r(), d: .25 + .75 * r(), h: 1.06 + r() * .16 }); } });
  return out; })();
// the public: dim figures at the edges of the square
const PUB = (() => { const r = prng(807), out = []; for (let i = 0; i < 22; i++) { const side = i % 3, gx = side === 0 ? lerp(-6.5, 6.5, r()) : (side === 1 ? -1 : 1) * (4.6 + r() * 1.8), gz = side === 0 ? -5.2 - r() * 2.2 : lerp(-3.5, 1.2, r());
  out.push({ gx, gz, h: 1.0 + r() * .2, dir: gx < 0 ? 1 : -1, long: r() < .3, ph: r() * 6 }); } return out; })();

// the whole square: ground, petals, table, chairs, scholars, the public; o { c (camera), sq 0..1 (the square lit), theta (walls), wallA,
//   e (sign draw-in), tilt, arrive(i) → { u, walk } , extra (the extra chair 0..1), glow (table), dim }
export function square3(ctx, t, c, o = {}) {
  const sq = clamp(o.sq ?? 1), tilt = clamp(o.tilt ?? 1);
  // the square's paving (outside lit by the town once the walls open); a soft warm pool around the table
  if (sq > 0) { ctx.save(); ctx.globalAlpha *= sq;
    path3(ctx, c, [[-14, 0, -16], [14, 0, -16], [14, 0, 6], [-14, 0, 6]]); ctx.fillStyle = '#121c4c'; ctx.fill();
    ctx.strokeStyle = rgba('#8fa9e0', .07); ctx.lineWidth = 1.2; for (let i = -12; i <= 12; i++) { path3(ctx, c, [[i * .9, 0, -16], [i * .9, 0, 6]], false); ctx.stroke(); } for (let j = -16; j <= 6; j++) { path3(ctx, c, [[-14, 0, j * .9], [14, 0, j * .9]], false); ctx.stroke(); }
    // the town's lit doors and windows at the far side of the square; lamp posts; trees
    for (let i = -7; i <= 7; i++) { const gx = i * 1.5, [x0, y0, k] = P3(c, gx - .55, 0, -8.6), [x1] = P3(c, gx + .55, 0, -8.6), [, y1] = P3(c, gx, 2.6, -8.6);
      ctx.fillStyle = mixHex('#1a2658', '#24326e', (i + 7) % 2 * .5); ctx.fillRect(x0 - .2 * k, y1, (x1 - x0) + .4 * k, y0 - y1);
      const lit = 0.5 + 0.5 * Math.sin(i * 7.3); ctx.fillStyle = rgba(GOLD.lit, .55 + .3 * lit); ctx.beginPath(); ctx.roundRect(x0 + (x1 - x0) * .3, y0 - (y0 - y1) * .42, (x1 - x0) * .4, (y0 - y1) * .42, [(x1 - x0) * .2, (x1 - x0) * .2, 0, 0]); ctx.fill();
      halo(ctx, (x0 + x1) / 2, y0 - (y0 - y1) * .2, (x1 - x0) * 1.1, .25, GOLD.base, GOLD.core); }
    for (const [gx, gz] of [[-4.3, -3.6], [4.3, -3.6], [-4.9, .2], [4.9, .2]]) { const [x, y, k] = P3(c, gx, 0, gz), [, yt] = P3(c, gx, 2.1, gz);
      ctx.fillStyle = '#0d1640'; ctx.fillRect(x - .04 * k, yt, .08 * k, y - yt); halo(ctx, x, yt, .9 * k, .4, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, yt, .09 * k, 0, 7); ctx.fill(); }
    for (const [gx, gz, rr] of [[-6.2, -5.6, .9], [6.0, -5.4, 1.0], [-7.2, -1.4, .8], [7.1, -1.2, .85]]) { const [x, y, k] = P3(c, gx, 0, gz), [, yt] = P3(c, gx, 1.7, gz);
      ctx.fillStyle = '#0c1438'; ctx.fillRect(x - .06 * k, yt, .12 * k, y - yt); ctx.fillStyle = mixHex('#1b3a5a', '#24486a', .4); ctx.beginPath(); ctx.ellipse(x, yt - rr * .5 * k, rr * .75 * k, rr * .7 * k, 0, 0, 7); ctx.fill(); }
    // the public at the edges
    const pub = PUB.map((p) => ({ ...p, z: p.gz })).sort((a, b) => a.z - b.z);
    for (const p of pub) { const [x, y, k] = P3(c, p.gx, 0, p.gz), [, yh] = P3(c, p.gx, p.h, p.gz); person(ctx, x, y, y - yh, { a: .62 * clamp(sq * 1.5 - .3), dir: p.dir, long: p.long, look: .08 * Math.sin(t * .7 + p.ph), light: p.dir, back: .6, rim: GOLD.lit }); }
    ctx.restore(); }
  // the room's floor inside the walls (the sign's dark ground before the square opens)
  { const pts = []; for (let i = 0; i <= 48; i++) { const q = i / 48 * TAU; pts.push([Math.cos(q) * TB.wallR, 0, Math.sin(q) * TB.wallR]); } path3(ctx, c, pts); ctx.fillStyle = mixHex('#0b1236', '#18225a', clamp(tilt + sq)); ctx.save(); ctx.globalAlpha *= clamp(tilt * 2); ctx.fill(); ctx.restore();
    if (sq > 0) { const [gx, gy, k] = P3(c, 0, 0, 0); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, gx, gy, 3.6 * k, [[0, rgba(GOLD.lit, .16 * sq)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(gx - 4 * k, gy - 4 * k, 8 * k, 8 * k); ctx.restore(); } }
  walls3(ctx, c, o.theta ?? 1, o.wallA ?? 1, false);
  // depth-sorted: chairs, the table, the scholars, the extra chair
  const items = [], e = clamp(o.e ?? 1);
  for (let i = 0; i < 7; i++) { const q = CHQ(i), on = clamp((e - i / 7) * 8); if (on <= 0) continue; items.push({ z: Math.sin(q) * TB.chairR - .01, f: () => chair3(ctx, c, q, TB.chairR, { tilt, a: on }) }); }
  if (o.extra > 0) { const u = sineIO(o.extra), q = Math.PI / 2, gx = lerp(4.2, 0, u); items.push({ z: TB.chairR + .02, f: () => { const cq = 0; ctx.save(); const c2 = { ...c, cx: c.cx + gx * P3(c, 0, 0, TB.chairR)[2] }; chair3(ctx, c2, q, TB.chairR, { tilt: 1, a: clamp(o.extra * 3), col: CREAM }); ctx.restore(); } }); }
  items.push({ z: 0, f: () => table3(ctx, c, { e, solid: tilt, lw: lerp(7, 3, tilt), glow: o.glow ?? 0 }) });
  if (o.arrive) SCH.forEach((p, i) => { const A = o.arrive(p, i); if (!A || A.u <= 0) return; const gx1 = Math.cos(p.q) * p.R, gz1 = Math.sin(p.q) * p.R, out = 3.2, gx0 = Math.cos(p.q) * (p.R + out), gz0 = Math.sin(p.q) * (p.R + out) - (Math.sin(p.q) < 0 ? 1.5 : 0);
    const u = sineIO(A.u), gx = lerp(gx0, gx1, u), gz = lerp(gz0, gz1, u);
    items.push({ z: gz + (p.seat != null ? .001 : 0), f: () => { const [x, y, k] = P3(c, gx, 0, gz), [, yh] = P3(c, gx, p.h, gz), face = gx > .05 ? -1 : gx < -.05 ? 1 : (p.q % 2 > 1 ? 1 : -1);
      const sit = p.seat != null ? clamp(A.sit ?? 0) : 0;
      scholar(ctx, x, y, y - yh, { kind: p.kind, col: p.col, skin: p.skin, hair: p.hair, face, sit, walk: A.u < 1 ? t * 9 + i : null, a: clamp(A.u * 4) * (o.dim != null ? 1 - o.dim : 1) }); } }); });
  items.sort((a, b) => a.z - b.z).forEach((it) => it.f());
  walls3(ctx, c, o.theta ?? 1, o.wallA ?? 1, true);
}
// the arrival schedule of the scholars (8.04): each walks in over 1.5 s, the seated ones sit down once they arrive
const arriveAt = (t, t0) => (p) => { const s0 = t0 + p.d * 2.9, u = span(t, s0, s0 + 1.5); return { u, sit: span(t, s0 + 1.35, s0 + 1.75) }; };
export const arrived = () => ({ u: 1, sit: 1 });

// the curtain (8.05): the front half of a tall ring curtain, drawn round from both ends to the middle (u 0..1)
function curtain3(ctx, t, c, u) {
  if (u <= 0) return; const R = 2.95, Hc = 3.1, n = 40, cl = sineIO(u);
  const strips = []; for (let i = 0; i < n; i++) { const q0 = i / n * Math.PI, q1 = (i + 1) / n * Math.PI, qm = (q0 + q1) / 2; const fromEnd = Math.min(qm, Math.PI - qm) / (Math.PI / 2); if (fromEnd > cl * 1.02) continue; strips.push({ q0, q1, i, z: Math.sin(qm) }); }
  strips.sort((a, b) => a.z - b.z);
  for (const s of strips) { const sway = .03 * Math.sin(t * 1.3 + s.i * .7), pts = [[Math.cos(s.q0) * R, 0, Math.sin(s.q0) * R], [Math.cos(s.q1) * R, 0, Math.sin(s.q1) * R], [Math.cos(s.q1) * (R + sway), Hc, Math.sin(s.q1) * (R + sway)], [Math.cos(s.q0) * (R + sway), Hc, Math.sin(s.q0) * (R + sway)]];
    path3(ctx, c, pts); ctx.fillStyle = s.i % 2 ? '#2c2a6e' : '#37368a'; ctx.fill(); }
  // the rail: gold, drawn fully from the start
  const rail = []; for (let i = 0; i <= 40; i++) { const q = i / 40 * Math.PI; rail.push([Math.cos(q) * R, Hc, Math.sin(q) * R]); }
  ctx.save(); ctx.globalAlpha *= clamp(u * 5); path3(ctx, c, rail, false); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  // the hem's shadow on the ground
  ctx.save(); ctx.globalAlpha *= .5 * cl; const hem = []; for (let i = 0; i <= 40; i++) { const q = i / 40 * Math.PI; hem.push([Math.cos(q) * R, .02, Math.sin(q) * R]); } path3(ctx, c, hem, false); ctx.strokeStyle = rgba(P.night0, .8); ctx.lineWidth = 10; ctx.stroke(); ctx.restore();
}

// ======================================================================= the boardroom (8.01)
const SUITS = [[440, 1, .1], [570, 1, .25], [700, 1, .4], [1220, -1, .35], [1350, -1, .2], [1480, -1, .05]];
function boardroom(ctx, t, o = {}) {
  const lamp = o.lamp ?? 1, hands = o.hands ?? 0;
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#0e1a48'], [.62, '#0b1540'], [.65, '#070d2c'], [1, '#050a24']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = rgba('#8fb6ff', .035); for (let x = 80; x < W; x += 170) ctx.fillRect(x, 0, 3, 690);
  // the cold light of the orb on the wall
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 960, 430, 900, [[0, rgba(CYAN.body, .22 * lamp)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(0, 0, W, H); ctx.restore();
  // two closed doors
  for (const dx of [150, 1590]) { ctx.fillStyle = '#0c1540'; ctx.fillRect(dx, 250, 180, 440); ctx.strokeStyle = rgba('#7f93d6', .35); ctx.lineWidth = 4; ctx.strokeRect(dx, 250, 180, 440);
    ctx.strokeStyle = rgba('#7f93d6', .18); ctx.lineWidth = 2; ctx.strokeRect(dx + 22, 280, 136, 170); ctx.strokeRect(dx + 22, 480, 136, 180);
    ctx.fillStyle = STEELC; ctx.beginPath(); ctx.arc(dx + (dx < 900 ? 160 : 20), 470, 7, 0, 7); ctx.fill(); }
  // the chairs behind the suits, the suits (cyan rim), their hands go up on "decide"
  for (const [x] of SUITS) { ctx.fillStyle = '#0a1236'; ctx.beginPath(); ctx.roundRect(x - 62, 470, 124, 240, 18); ctx.fill(); }
  SUITS.forEach(([x, dir, d], i) => { const hu = expoOut(span(hands, d * .5, d * .5 + .5)); person(ctx, x, 900, 400, { dir, look: .1 + .04 * Math.sin(t * .8 + i), light: dir, back: .45, rim: CYAN.body, armR: hu > 0 ? [lerp(.25, 2.75, hu), lerp(.4, 2.95, hu)] : undefined }); });
  // the long table (in front of the suits)
  ctx.fillStyle = lin(ctx, 0, 640, 0, 700, [[0, '#1b2356'], [1, '#141b48']]); ctx.beginPath(); ctx.moveTo(400, 640); ctx.lineTo(1520, 640); ctx.lineTo(1600, 704); ctx.lineTo(320, 704); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 960, 660, 560, [[0, rgba(CYAN.body, .3 * lamp)], [1, rgba(CYAN.body, 0)]]); ctx.beginPath(); ctx.moveTo(400, 640); ctx.lineTo(1520, 640); ctx.lineTo(1600, 704); ctx.lineTo(320, 704); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#0d1338'; ctx.fillRect(320, 704, 1280, 30); ctx.fillStyle = '#0a0f30'; ctx.fillRect(360, 734, 26, 150); ctx.fillRect(1534, 734, 26, 150);
  // papers on the table, one under the lamp
  for (const [px, w] of [[560, 120], [1240, 130], [900, 120]]) { ctx.fillStyle = rgba('#cfe6ff', .55); ctx.beginPath(); ctx.moveTo(px, 652); ctx.lineTo(px + w, 652); ctx.lineTo(px + w + 10, 676); ctx.lineTo(px + 6, 676); ctx.closePath(); ctx.fill(); }
  // the orb lamp: a cord, a cold glowing sphere (the same place and size as the golden question bubble before the cut); its cone of light first
  const [ox, oy, orr] = SPOT.mr2, br = .85 + .15 * lamp + .04 * Math.sin(t * 2.1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, oy + orr * .6, 0, 700, [[0, rgba(CYAN.body, .16 * lamp)], [1, rgba(CYAN.body, .02)]]); ctx.beginPath(); ctx.moveTo(ox - orr * .7, oy + orr * .7); ctx.lineTo(ox + orr * .7, oy + orr * .7); ctx.lineTo(ox + 420, 700); ctx.lineTo(ox - 420, 700); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.strokeStyle = rgba('#7f93d6', .5); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ox, -20); ctx.lineTo(ox, oy - orr); ctx.stroke();
  ctx.fillStyle = '#16205a'; ctx.beginPath(); ctx.roundRect(ox - 34, oy - orr - 26, 68, 30, 8); ctx.fill();
  halo(ctx, ox, oy, orr * 2.4, .55 * br, CYAN.body, '#ffffff');
  ctx.fillStyle = rad(ctx, ox - orr * .3, oy - orr * .35, orr * 1.25, [[0, '#f2fdff'], [.35, '#bff0ff'], [.8, CYAN.body], [1, '#3eb3d6']]); ctx.beginPath(); ctx.arc(ox, oy, orr, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#e8fbff', .5); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ox, oy, orr - 1.5, 0, 7); ctx.stroke();
  ctx.fillStyle = rgba('#ffffff', .55); ctx.beginPath(); ctx.ellipse(ox - orr * .38, oy - orr * .42, orr * .22, orr * .12, -.6, 0, 7); ctx.fill();
}

// ======================================================================= the trophy shelf (8.06)
const RIB = ['#e6d6b0', '#7fb0a8', '#a88fc0', '#c9a45a', '#8fa9cf', '#9bb6a0', '#d9c7a0'];
const MED = (i) => [300 + i * 220, 470];
function medal(ctx, t, x, y, r, i, u, shine) {
  if (u <= 0) return; const e = expoOut(u), sw = .05 * Math.sin(t * 1.1 + i * 1.7), top = y - r - 78;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3);
  // the display stand on the shelf: foot, post, crossbar; the plaque on the shelf's edge
  ctx.fillStyle = '#34447e'; ctx.beginPath(); ctx.roundRect(x - 46, 626, 92, 14, 4); ctx.fill(); ctx.fillRect(x - 4, top, 8, 640 - top); ctx.fillRect(x - 42, top - 4, 84, 9);
  ctx.fillStyle = rgba('#a9c8ea', .35); ctx.fillRect(x - 4, top, 2, 640 - top); ctx.fillRect(x - 42, top - 4, 84, 2);
  ctx.fillStyle = '#1a2456'; ctx.beginPath(); ctx.roundRect(x - 56, 646, 112, 24, 4); ctx.fill(); ctx.fillStyle = rgba('#a9b2d8', .35); ctx.fillRect(x - 34, 655, 68, 5);
  // the medal drops onto its hook and swings a little
  ctx.translate(x, top + 4 - (1 - e) * 50); ctx.rotate(sw); ctx.translate(0, y - top - 4);
  ctx.fillStyle = RIB[i % RIB.length]; ctx.beginPath(); ctx.moveTo(-34, -r - 74); ctx.lineTo(-8, -r - 74); ctx.lineTo(6, -r + 6); ctx.lineTo(-14, -r + 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = mixHex(RIB[i % RIB.length], '#141c48', .3); ctx.beginPath(); ctx.moveTo(34, -r - 74); ctx.lineTo(8, -r - 74); ctx.lineTo(-6, -r + 6); ctx.lineTo(14, -r + 6); ctx.closePath(); ctx.fill();
  halo(ctx, 0, 0, r * 2.3, .4 + .4 * shine, GOLD.base, GOLD.core);
  ctx.fillStyle = rad(ctx, -r * .3, -r * .35, r * 1.3, [[0, '#fff7d6'], [.45, GOLD.lit], [1, '#b8862a']]); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#7a5414', .55); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r * .74, 0, 7); ctx.stroke();
  if (shine > 0) { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.clip(); const sx = lerp(-r * 1.6, r * 1.6, shine); ctx.fillStyle = rgba('#ffffff', .7 * Math.sin(Math.PI * shine)); ctx.beginPath(); ctx.moveTo(sx - 14, -r); ctx.lineTo(sx + 14, -r); ctx.lineTo(sx - 14 + 30, r); ctx.lineTo(sx - 44, r); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// the lab's arm (cyan-blue sleeve, a white cuff) polishing a medal with a cream cloth; the cloth circles on (hx, hy); u 0..1 = it reaches in
function polishArm(ctx, t, hx, hy, u) {
  if (u <= 0) return; const e = expoOut(u), sx = W + 180, sy = 600, ex = lerp(W + 260, 1560, e), ey = lerp(1000, 770, e), wx = lerp(W + 300, hx + 70, e), wy = lerp(1100, hy + 34, e);
  const dx = wx - ex, dy = wy - ey, dl = Math.hypot(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#1f4677'; ctx.lineWidth = 96; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.strokeStyle = '#285a90'; ctx.lineWidth = 76; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(wx - ux * 18, wy - uy * 18); ctx.stroke();
  ctx.strokeStyle = rgba(CYAN.body, .6); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex + uy * 36, ey - ux * 36); ctx.lineTo(wx - ux * 20 + uy * 36, wy - uy * 20 - ux * 36); ctx.stroke();
  ctx.strokeStyle = CREAM; ctx.lineWidth = 80; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(wx - ux * 22, wy - uy * 22); ctx.lineTo(wx - ux * 6, wy - uy * 6); ctx.stroke();
  ctx.fillStyle = '#c89670'; ctx.beginPath(); ctx.ellipse(wx + ux * 26, wy + uy * 26, 40, 30, Math.atan2(uy, ux), 0, 7); ctx.fill();
  // the cloth over the hand
  const cx = hx + Math.cos(t * 7) * 12, cy = hy + Math.sin(t * 7) * 9;
  ctx.fillStyle = CREAM; ctx.beginPath(); ctx.moveTo(cx - 44, cy - 30); ctx.quadraticCurveTo(cx + 6, cy - 50, cx + 58, cy - 18); ctx.quadraticCurveTo(cx + 78, cy + 22, cx + 46, cy + 56); ctx.quadraticCurveTo(cx - 8, cy + 52, cx - 50, cy + 20); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#cbbd9a', .9); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx - 30, cy - 6); ctx.quadraticCurveTo(cx + 6, cy + 6, cx + 42, cy - 8); ctx.moveTo(cx - 20, cy + 22); ctx.quadraticCurveTo(cx + 10, cy + 30, cx + 40, cy + 18); ctx.stroke();
  ctx.restore();
}

// ======================================================================= the four voices (8.09-8.12): cards in a row, each opens into its quote card
const SLOT = (i) => [215 + i * 380, 210, 340, 430];
const FULL = [-30, -30, W + 60, H + 60];
const VOICE = [
  { id: 'Q4', name: 'Dr. Mohammed Gamal Abdelnour', tag: 'ISLAMIC SCHOLAR · OXFORD', word: 'discernment' },
  { id: 'Q5', name: 'Swami Sarvapriyananda', tag: 'HINDU TEACHER', word: 'unique' },
  { id: 'Q6', name: 'Mbuyisa and Bhengu', tag: 'ON UBUNTU', word: 'wisdom' },
  { id: 'Q7', name: 'The Dalai Lama', tag: 'MIND & LIFE DIALOGUE', word: 'dialogues' },
];
function cardPanel(ctx, r, a, lit = .6) {
  const [x, y, w, h] = r; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 10, y + 16, w, h, 16); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#1d2a66'], [1, '#121b4a']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .25 + .45 * lit); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
// the small card in its slot: empty (a quote mark and faint lines) or filled (name, tag, the one warm word)
function smallCard(ctx, t, r, v, fill, a) {
  const [x, y, w, h] = r, sc = w / 340; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(sc, sc);
  T(ctx, '“', 34, 110, { size: 120, serif: true, col: GOLD.lit, a: .35 + .5 * fill });
  for (let i = 0; i < 4; i++) { ctx.fillStyle = rgba('#a9b2d8', .16 * (1 - fill)); ctx.beginPath(); ctx.roundRect(40, 170 + i * 44, i === 3 ? 150 : 260, 14, 7); ctx.fill(); }
  if (fill > 0) { ctx.globalAlpha *= fill; const ls = wrap(v.name, 34, 270, true, 400); ls.forEach((ln, i) => T(ctx, ln, 40, 176 + i * 40, { size: 34, serif: true, col: P.cream }));
    caps(ctx, v.tag, 40, 176 + ls.length * 40 + 8, 1, { size: 14, col: INK.sub, spacing: .16 });
    T(ctx, `“${v.word}”`, 40, 380, { size: 38, serif: true, col: GOLD.lit }); }
  ctx.restore();
}
// the ring of the Sunday (8.12-8.14): centre, radii
const RC = [960, 440], RO = 290, RI = 186;
function sector(ctx, a0, a1, r0, r1) { ctx.beginPath(); ctx.arc(RC[0], RC[1], r1, a0, a1, a1 < a0); ctx.arc(RC[0], RC[1], r0, a1, a0, !(a1 < a0)); ctx.closePath(); }
// the time band → the crescent of WAY 3 (k 0..1); sweep 0..1 = how much of the left half the band fills (from the top, through the left)
function timeBand(ctx, t, sweep, k) {
  if (sweep <= 0) return; const n = 64, pts = [], m = Math.max(2, Math.round(n * sweep));
  const band = (p, r) => { const a = -Math.PI / 2 - Math.PI * p; return [RC[0] + r * Math.cos(a), RC[1] + r * Math.sin(a)]; };
  const cresO = (p) => { const a = 5.4 - (5.4 - .9) * p; return [960 - 6 + 50 * Math.cos(a), 250 + 50 * Math.sin(a)]; };
  const cresI = (p) => { const a = 5.0 - (5.0 - 1.3) * p; return [960 + 14 + 40 * Math.cos(a), 250 - 6 + 40 * Math.sin(a)]; };
  const e = sineIO(k), mix = (A, B) => [lerp(A[0], B[0], e), lerp(A[1], B[1], e)];
  for (let i = 0; i <= m; i++) { const p = i / n; pts.push(mix(band(p, RO), cresO(p))); }
  for (let i = m; i >= 0; i--) { const p = i / n; pts.push(mix(band(p, RI), cresI(p))); }
  const col = mixHex('#f2b632', WAYC[3], e);
  const [cx, cy] = mix([RC[0] - RO * .7, RC[1]], [960, 250]); halo(ctx, cx, cy, lerp(RO * 1.4, 160, e), lerp(.32, .35, e), col, '#ffffff');
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  ctx.fillStyle = e < 1 ? lin(ctx, RC[0] - RO, RC[1] - RO, RC[0] - RO * .2, RC[1] + RO, [[0, mixHex('#ffe59a', col, e)], [.5, col], [1, mixHex('#d8962e', col, e)]]) : col; ctx.fill();
  // a slow shimmer travels along the band (time passing, no clock face)
  if (e < 1) { ctx.save(); ctx.clip(); const p = (t * .18) % 1, [sx, sy] = band(p, (RO + RI) / 2); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, sx, sy, 120, [[0, rgba('#ffffff', .3 * (1 - e))], [1, rgba('#ffffff', 0)]]); ctx.fillRect(sx - 120, sy - 120, 240, 240); ctx.restore(); }
}
// a dashed empty figure (nobody guards it)
function dashedFigure(ctx, x, y, h, u) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 3; ctx.setLineDash([9, 8]); ctx.lineDashOffset = -u * 40;
  ctx.beginPath(); ctx.arc(x, y - h * .9, h * .08, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - h * .14, y - h * .74); ctx.lineTo(x + h * .14, y - h * .74); ctx.lineTo(x + h * .11, y - h * .42); ctx.lineTo(x + h * .07, y); ctx.lineTo(x - h * .07, y); ctx.lineTo(x - h * .11, y - h * .42); ctx.closePath(); ctx.stroke();
  ctx.restore();
}

export default async function c06(Tm, R) {
  const MR2 = Tm.MR(2);
  // ================================================================ S1 the boardroom (hard cut) → the chapter card → the sign becomes the square → the scholars → the curtain
  const STW = capsW('CONFIDENTIAL', 64, .18) + 64 * .9, STX = 960, STY = 440;
  const S1 = { id: '8.01', pre: R['8.01'] - MR2, out: { k: 'portal', lead: .5, dur: 1.05, ease: sineIO, win: [STX - STW / 2 - 6, STY - 56, STW + 12, 100], radius: 10 },
    draw(ctx, t, s) {
      const a = s.a, tCo = s.w('the companies'), tDe = s.w('decide'), t2 = s.r('8.02'), t3 = s.r('8.03'), t4 = s.r('8.04'), tDz = s.w('dozens'), t5 = s.r('8.05'), tCf = s.w('confidential');
      // 8.01 the boardroom (the cold orb hangs where the golden question hung)
      const br = 1 - span(t, t2 - .2, t2 + .6);
      if (br > 0) { ctx.save(); ctx.globalAlpha *= br; const z = 1 + .03 * span(t, a, t2 + .6); ctx.translate(960, 430); ctx.scale(z, z); ctx.translate(-960, -430);
        boardroom(ctx, t, { lamp: .8 + .2 * span(t, tCo - .2, tCo + .5), hands: span(t, tDe - .5, tDe + .6) }); ctx.restore();
        caps(ctx, 'THE COMPANIES THAT BUILD IT DECIDE', 960, 846, span(t, tCo - .2, tCo + .3) * fadeOut(t, t2 - .3, .3), { size: 30, col: CYAN.body, align: 'center', spacing: .24 }); }
      // 8.02 the chapter card (its sign is drawn in 3D: the table from above, seven chairs) → 8.03 the camera tilts down into the sign
      const cu = span(t, t2 - .3, t2 + 1.5), out = span(t, t3 - 1.0, t3 - .3);
      if (cu > 0) { ctx.save(); ctx.globalAlpha *= 1 - br; K.ground(ctx, t, { glow: [960, 420, 1000, .3], stars: 40, seed: 52, col: '#6a5a2a' }); ctx.restore(); }
      chapterCard(ctx, t, { n: 2, u: cu, out, noSign: true });
      const z = sineIO(span(t, t3 - .75, t3 + .75)), tilt = sineIO(span(t, t3 - .55, t3 + .85)), theta = sineIO(span(t, t3 + .05, t3 + 1.0));
      const sq = span(t, t3 + .2, t3 + 1.3), e = expoOut(span(cu, 0, .45));
      if (cu > 0) {
        const c = viewAt(z, tilt);
        // the breathing of the final view, a slow push while the scholars arrive
        if (z >= 1) { const push = sineIO(span(t, t4 - .3, t5 + 2)); c.F *= 1 + .05 * push; c.cx += 14 * Math.sin(t * .23); }
        // the sign's halo and dashed ring (they belong to the card: they go with the zoom)
        const [hx, hy, hk] = P3(c, 0, TB.top, 0); halo(ctx, hx, hy, 160 * hk / 46, .35 * (1 - tilt) * clamp(cu * 2), TB.col, '#ffffff');
        if (z < 1) { ctx.save(); ctx.globalAlpha *= clamp(cu * 2) * (1 - span(z, .1, .5)); const ring = []; const dr = 100 / 46; for (let i = 0; i <= 64; i++) { const q = i / 64 * TAU * e; ring.push([Math.cos(q) * dr, TB.top, Math.sin(q) * dr]); }
          path3(ctx, c, ring, false); ctx.strokeStyle = P.cream; ctx.setLineDash([4 * hk / 46, 7 * hk / 46]); ctx.lineWidth = 4 * hk / 46; ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
        square3(ctx, t, c, { sq, tilt, theta, wallA: span(z, .05, .4), e, glow: sq, arrive: t > t4 - 1 ? arriveAt(t, t4 - .15) : null });
        // 8.05 the curtain draws round them
        curtain3(ctx, t, c, span(t, t5 - .15, t5 + 1.6));
      }
      caps(ctx, 'IN PUBLIC', 960, 846, span(t, t3 - .1, t3 + .3) * fadeOut(t, t4 - .1, .3), { size: 32, col: GOLD.lit, align: 'center', spacing: .3 });
      caps(ctx, 'DOZENS OF RELIGIOUS SCHOLARS · MANY FAITHS', 960, 846, span(t, tDz - .2, tDz + .3) * fadeOut(t, t5 - .1, .3), { size: 28, col: P.cream, align: 'center', spacing: .22 });
      source(ctx, 'THE NEW YORK TIMES, SEPT. 29, 2026', span(t, t4 + .2, t4 + .8) * fadeOut(t, t5 + 1.2, .4));
      stamp(ctx, 'CONFIDENTIAL', STX, STY, span(t, tCf - .15, tCf + .25), { col: CREAM, size: 64, rot: -.06 });
    } };

  // ================================================================ S2 behind the curtain: the shelf of blessing medals
  const PM = 3, [PMX, PMY] = MED(PM), MR = 58;
  const S2 = { id: '8.06', out: { k: 'iris', lead: .5, dur: 1.0, c: [PMX, PMY, MR], rim: GOLD.lit },
    draw(ctx, t, s) {
      const a = s.a, tCl = s.w('collect'), tBl = s.w('blessings'), tTr = s.w('trophies');
      const cam = kf(t, [[a - .6, { z: 1.08, fx: 960, fy: 470 }], [a + 3.4, { z: 1.0 }]]);
      ctx.save(); ctx.translate(960, 470); ctx.scale(cam.z, cam.z); ctx.translate(-960, -470);
      ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#0e1a48'], [1, '#08102e']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 960, 300, 1100, [[0, rgba(CYAN.body, .16)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(0, 0, W, H); ctx.restore();
      // the shelf: a long glass board with a cyan underglow
      ctx.fillStyle = rgba('#cfe6ff', .18); ctx.fillRect(140, 640, 1640, 14); ctx.fillStyle = rgba(CYAN.body, .5); ctx.fillRect(140, 652, 1640, 3);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 655, 0, 760, [[0, rgba(CYAN.body, .16)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(140, 655, 1640, 105); ctx.restore();
      for (let i = 0; i < 7; i++) { const [x, y] = MED(i), d = Math.abs(i - PM), u = span(t, tCl - .3 + d * .13, tCl + .2 + d * .13);
        medal(ctx, t, x, y, MR, i, u, i === PM ? span(t, tTr - .2, tTr + .7) : span(t, tTr + .1 + d * .08, tTr + .7 + d * .08) * .6); }
      // the cyan sleeve and the cloth polishing the middle medal
      polishArm(ctx, t, PMX + 30, PMY + 4, span(t, tBl - .5, tBl + .25));
      ctx.restore();
      caps(ctx, 'BLESSINGS LIKE TROPHIES', 960, 846, span(t, tBl - .2, tBl + .3), { size: 32, col: GOLD.lit, align: 'center', spacing: .28 });
    } };

  // ================================================================ S3 the table in the open → the chair → the test → the four voices → the ring → WAY 3
  const q7 = Tm.quote('Q7'), q6 = Tm.quote('Q6'), q4 = Tm.quote('Q4');
  const S3 = { id: '8.07', out: { k: 'slide', lead: .45, dur: .9, dir: -1 },
    draw(ctx, t, s) {
      const a = s.a, tNo = s.w('no religion'), tSe = s.w('a seat too'), t8 = s.r('8.08'), tTa = s.w('is the table'), tLa = s.w('does the lab'), t9 = s.r('8.09'), tSp = s.w('speak for'),
        t10 = s.r('8.10'), tMu = s.w('muslims can'), tQ5 = s.r('Q5'), tQ6 = s.r('Q6'), tIn = s.w('intelligence'), t12 = s.r('8.12'), t13 = s.r('8.13'), tTi = s.w('is time') + .2, t14 = s.r('8.14'), t91 = s.r('9.01');
      K.ground(ctx, t, { glow: [960, 440, 900, .3], stars: 40, seed: 61, col: '#6a5a2a' });
      // the table scene (as S1 left it, the curtain gone): the extra chair; it dims under the cards and fades for the ring
      const sceneA = 1 - span(t, q7.start + .9, q7.start + 1.4), dim = .55 * span(t, t8 - .4, t8 + .3);
      if (sceneA > 0) { ctx.save(); ctx.globalAlpha *= sceneA; ctx.fillStyle = '#0b1236'; ctx.fillRect(-W, -H, W * 3, H * 3);
        const c = cam3(V_END.phi, V_END.s, 960, V_END.cy); c.F *= 1.05 - .04 * span(t, a - .5, t8); c.cx += 14 * Math.sin(t * .23);
        square3(ctx, t, c, { sq: 1, tilt: 1, theta: 1, wallA: 1, e: 1, glow: 1, arrive: arrived, extra: span(t, tNo - .3, tNo + .9) });
        if (dim > 0) { ctx.fillStyle = rgba(P.night0, dim); ctx.fillRect(-W, -H, W * 3, H * 3); }
        ctx.restore(); }
      caps(ctx, 'PEOPLE OF NO RELIGION · A SEAT TOO', 960, 846, span(t, tSe - .3, tSe + .2) * fadeOut(t, t8 - .2, .3), { size: 30, col: P.cream, align: 'center', spacing: .24 });
      // 8.08 the test card: two lines, two empty boxes
      const tc = span(t, t8 - .2, t8 + .5) * (1 - span(t, t9 - .3, t9 + .3));
      if (tc > 0) { const e = expoOut(tc), y0 = 250 + (1 - e) * 60 - 120 * span(t, t9 - .3, t9 + .3); ctx.save(); ctx.globalAlpha *= clamp(tc * 2);
        cardPanel(ctx, [300, y0, 1320, 380], 1, .7); caps(ctx, 'THE TEST', 380, y0 + 74, 1, { size: 26, col: GOLD.lit, spacing: .3 });
        const line = (txt, yy, tw) => { const u = span(t, tw - .2, tw + .4); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.strokeStyle = P.cream; ctx.lineWidth = 4; ctx.strokeRect(384, yy - 44, 52, 52);
          ctx.strokeStyle = rgba(GOLD.lit, .5 * (.5 + .5 * Math.sin(t * 3))); ctx.lineWidth = 2; ctx.strokeRect(378, yy - 50, 64, 64); ctx.restore(); big(ctx, txt, 476, yy, 58, u); };
        line('Is the table public?', y0 + 178, tTa); line('Does the lab show what changed?', y0 + 290, tLa);
        ctx.restore(); }
      // 8.09-Q7 the four cards: in a row, each opens into its full quote card and returns filled
      const OPEN = [[t10 - .15, tQ5 - .45], [tQ5 - .4, tQ6 - .45], [tQ6 - .4, q7.start - .2], [q7.start - .22, q7.end + .1]];
      const row = span(t, t9 - .2, t9 + .9), fold = span(t, q7.end + .2, q7.end + .85);
      if (row > 0 && fold < 1) {
        // the slots (behind), the opening card on top
        const op = OPEN.map(([o0, c0]) => expoOut(span(t, o0, o0 + .6)) * (1 - quartIO(span(t, c0, c0 + .55))));
        const order = [0, 1, 2, 3].sort((i, j) => op[i] - op[j]);
        for (const i of order) { const slot = SLOT(i), inU = span(row, i * .12, i * .12 + .6), x0 = lerp(W + 80, slot[0], expoOut(inU)); if (inU <= 0) continue;
          let r = [x0, slot[1], slot[2], slot[3]];
          // the fold into the right half of the ring (after Q7): each card flies to its segment, shrinking
          if (fold > 0) { const am = -Math.PI / 2 + (i + .5) * Math.PI / 4, rm = (RO + RI) / 2, fx = RC[0] + rm * Math.cos(am), fy = RC[1] + rm * Math.sin(am), e = sineIO(fold), w = lerp(slot[2], 70, e), h = lerp(slot[3], 70, e);
            r = [lerp(slot[0] + slot[2] / 2, fx, e) - w / 2, lerp(slot[1] + slot[3] / 2, fy, e) - h / 2, w, h]; }
          const o = op[i], rr = o > 0 ? [lerp(r[0], FULL[0], o), lerp(r[1], FULL[1], o), lerp(r[2], FULL[2], o), lerp(r[3], FULL[3], o)] : r;
          const filled = span(t, OPEN[i][1], OPEN[i][1] + .4), ca = clamp(inU * 3) * (1 - span(fold, .55, 1));
          cardPanel(ctx, rr, ca, filled);
          smallCard(ctx, t, rr, VOICE[i], filled, ca * (1 - span(o, 0, .25)));
          if (o > .3) { ctx.save(); ctx.beginPath(); ctx.roundRect(rr[0], rr[1], rr[2], rr[3], 16); ctx.clip(); const qa = t > OPEN[i][1] - .15 ? 1 - span(t, OPEN[i][1] - .15, OPEN[i][1] + .15) : span(o, .5, 1);   // B3: a closing card's quote fades out (0.3 s) before the next card overtakes it (was a 1-frame pop)
            if (i === 0) { quoteCard101(ctx, t, Tm, 'Q4', { u: span(t, t10 - .1, t10 + .8), a: qa, y: 470, span: [tMu - .05, q4.end] }); }
            if (i === 1) { quoteCard101(ctx, t, Tm, 'Q5', { u: span(t, tQ5 - .2, tQ5 + .6), a: qa, y: 470 }); }
            if (i === 2) { quoteCard101(ctx, t, Tm, 'Q6', { u: span(t, tQ6 - .2, tQ6 + .6), a: qa, y: 470, span: [tIn - .08, q6.end] }); }
            if (i === 3) { quoteCard101(ctx, t, Tm, 'Q7', { u: span(t, q7.start - .15, q7.start + .5), a: qa, y: 470, t0: q7.start + .05 }); }
            ctx.restore(); }
        }
        caps(ctx, 'THE TRADITIONS SPEAK FOR THEMSELVES', 960, 760, span(t, tSp - .3, tSp + .2) * fadeOut(t, t10 - .2, .3), { size: 30, col: P.cream, align: 'center', spacing: .24 });
      }
      // 8.12-8.14 the ring of the Sunday: the right half = the four voices (a careful machine), the left half = time
      const ring = span(t, q7.end + .35, q7.end + 1.0), morph = span(t, t91 - .55, t91 + .45), rest = 1 - span(t, t91 - .75, t91 - .15);
      if (ring > 0) {
        ctx.save(); ctx.globalAlpha *= rest;
        for (let i = 0; i < 4; i++) { const a0 = -Math.PI / 2 + i * Math.PI / 4 + .012, a1 = a0 + Math.PI / 4 - .024; ctx.save(); ctx.globalAlpha *= span(ring, i * .1, i * .1 + .6); sector(ctx, a0, a1, RI, RO); ctx.fillStyle = mixHex('#1d2a66', ['#8fe6ff', '#7fc4e6', '#8fa9cf', '#a9c8ea'][i], .62); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .5); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
        // the empty half: a dashed outline
        ctx.save(); ctx.globalAlpha *= span(ring, .2, .8) * (1 - span(t, tTi, tTi + .5)); ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 3; ctx.setLineDash([10, 10]); sector(ctx, -Math.PI / 2, -Math.PI * 1.5, RI, RO); ctx.stroke(); ctx.restore();
        caps(ctx, 'A CAREFUL MACHINE', 1300, 430, span(ring, .3, 1), { size: 24, col: CYAN.body, spacing: .22 });
        caps(ctx, 'IS ONLY HALF', 1300, 466, span(ring, .45, 1), { size: 24, col: P.cream, spacing: .22 });
        caps(ctx, 'THE OTHER HALF', 620, 430, span(t, t13 + .1, t13 + .5), { size: 24, col: P.cream, align: 'right', spacing: .22 });
        caps(ctx, 'TIME', 620, 470, span(t, tTi - .3, tTi + .1), { size: 34, col: GOLD.lit, align: 'right', spacing: .3 });
        dashedFigure(ctx, 470, 730, 240, span(t, t14 - .1, t14 + .5));
        big(ctx, [['Who protects ', 0], ['that?', .9]], 960, 812, 64, span(t, t14 - .1, t14 + .4), { align: 'center' });
        ctx.restore();
        // the band of time (the left half) → the crescent of WAY 3
        timeBand(ctx, t, sineIO(span(t, tTi - .35, tTi + .6)), morph);
      }
      // 9.01 the chapter card WAY 3 (the crescent is the band; its three stars come out)
      const cu3 = span(t, t91 - .2, t91 + 1.5);
      if (cu3 > 0) { chapterCard(ctx, t, { n: 3, u: cu3, noSign: true });
        const st = expoOut(span(t, t91 + .2, t91 + .8)); ctx.save(); ctx.translate(960, 250); ctx.fillStyle = WAYC[3];
        for (const [sx, sy, r] of [[56, -54, 9], [74, 10, 6], [40, 52, 7]]) { ctx.beginPath(); for (let k = 0; k < 8; k++) { const q = k / 8 * TAU, rr = k % 2 ? r * .4 : r * 1.3; ctx.lineTo(sx + Math.cos(q) * rr * st, sy + Math.sin(q) * rr * st); } ctx.closePath(); ctx.fill(); }
        ctx.restore(); }
    } };
  return [S1, S2, S3];
}
