// Film 111 · P1 · Kapitel 2 · 2.01–2.42 + Clark-Audiokarte C5 (Mid-Roll 2 nach 2.42 = Paketgrenze) · 2:30–5:35
// Shots (one picture per sentence; every boundary has a carrier, §13.5a). The month strip 2027 · J F M … D is the chapter's spine.
//  A '2.01'  2.01 (after MR1, rhyme: the page edge = the gold line) a storm cloud over a tiny town dissolves under the gold line
//            2.02 the line rises and becomes the strip's rule, a calendar page drops from it and flips · 2.03 MARCH
//            2.04 the M tab drops and becomes the capsule on a plate · 2.05 it opens into its molecule (cyan lines from the disc)
//            2.06 back into the pill, a rival slides in, two bars · 2.07 NEW overtakes, a gold tick      carrier: IRIS from the tick → the sun
//  B '2.08'  2.08 a summer street under a high sun, one person in long sleeves among t-shirts · 2.09 close on the sleeve, a headline drifts
//            past · 2.10 the sleeve slides up, the head lifts to the sun                              carrier: IRIS from the sun → the wreath
//  C '2.11'  2.11 the wreath rolls onto the APRIL tab · 2.12 rolls off past DEC · 2.13 June 28: a day box, a vial rises · 2.14 one patient,
//            a sample, its pattern flows into the vial · 2.15 six vials, no two the same · 2.16 risk bars 100 → 60, −40 %
//                                                                                carrier: the 60 bar narrows into the door's light strip (cut)
//  D '2.17'  2.17 a waiting room (chairs, one person, a door with a strip of light) · 2.18 the strip becomes the scan line of the disc,
//            five targets ring gold                                                         carrier: IRIS from a target ring → the lab lamp
//  E '2.19'  2.19 Jared Kaplan under a lab lamp, ten discovery cards deal out · 2.20 nine get a cyan corner, 9 / 10 · 2.21 one stack 2027
//            2.22 the stack flattens into a news ticker, cyan glyphs between the words · 2.23 it opens into its photo: two people at a bench
//                                                                                   carrier: the photo frame shrinks into an hour tile (cut)
//  F '2.24'  2.24 hour tiles again, a dashed top · 2.25 July · 2.26 ×10 pace → ≈ 5 weeks (200 tiles) · 2.27 dashed · 2.28 the pace line
//                                                                                          carrier: the dashed stack becomes the folder (cut)
//  G '2.29'  2.29 a night office, two people, a project folder · 2.30 WOW: the office shrinks onto ONE light page JULY · 2.31 the circle on
//            JUL · 2.32 the cursor runs to N · 2.33 a cutaway building, empty, a cyan glow             carrier: IRIS from the glow → waveform
//  H 'C5'    C5 original audio card Jack Clark II · 2.34 customers, revenue, an empty payroll · 2.35 lines to the world · 2.36 three cards
//                                                                                       carrier: the PAID card becomes the note card (cut)
//  I '2.37'  2.37 your table in December, a gift, a note typed by a cyan cursor · 2.38 an org chart · 2.39 its people dim, the disc on top
//            2.40 you at a shop of your own, the disc as your staff                       carrier: IRIS from the shop sign → a bulb
//  J '2.41'  2.41 the bulb wire, the stakes, NEW YEAR'S EVE 2027 · 2.42 the two silhouettes, a gold "?" (x 960, y 470) → CUT at MR2
import * as K from '../lib/f111_kit.mjs';
import * as Q from '../lib/f111_p1.mjs';
import { capsWords } from './p1_hook.mjs';
import { RHYME_Y, RHYME_X } from './p1_k1.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, big, caps, capsW, T, CYAN, PAPER, INK, GOLD, STEEL, rise, lin, rad, prng } = K;
const { bell, at, view, zoomAt } = Q;
export const ROWS = ["2.01", "2.02", "2.03", "2.04", "2.05", "2.06", "2.07", "2.08", "2.09", "2.10", "2.11", "2.12", "2.13", "2.14", "2.15", "2.16", "2.17", "2.18", "2.19", "2.20", "2.21", "2.22", "2.23", "2.24", "2.25", "2.26", "2.27", "2.28", "2.29", "2.30", "2.31", "2.32", "2.33", "C5", "2.34", "2.35", "2.36", "2.37", "2.38", "2.39", "2.40", "2.41", "2.42"];

// ---------------------------------------------------------------- the month strip (kit) scaled about its centre (k, cy = letter baseline y)
const SX0 = 640, SST = 56, SCX = SX0 - 10 + SST * 6;
function strip(ctx, t, o = {}) {
  const k = o.k ?? 1, cy = o.cy ?? 100, a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.translate(960, cy); ctx.scale(k, k); ctx.translate(-SCX, -100);
  if (o.reveal != null && o.reveal < 1) { ctx.beginPath(); ctx.rect(0, 0, lerp(SX0 - 110, SX0 + SST * 12 + 10, clamp(o.reveal)), 300); ctx.clip(); }
  if ((o.glow ?? 0) > 0 && o.active != null) { const [gx] = tabXY(o.active, 1, 100); Q.glowDot(ctx, gx, 92, 70, .5 * o.glow, GOLD.mark); }
  K.monthStrip(ctx, t, { active: o.active, circle: o.circle, circleU: o.circleU, a });
  ctx.restore();
}
const tabXY = (i, k = 1, cy = 100) => [960 + (SX0 + SST * (i + .5) - SCX) * k, cy - 8 * k];
const sKey = (t, ks) => { let k = ks[0][1], c = ks[0][2]; for (let i = 1; i < ks.length; i++) { const [t0, kk, cc, d] = ks[i]; const u = sineIO(span(t, t0, t0 + (d ?? .9))); k = lerp(k, kk, u); c = lerp(c, cc, u); } return [k, c]; };

// ---------------------------------------------------------------- small pieces
function goldLine(ctx, x0, x1, y, a = 1, glow = 1, col = GOLD.mark, w = 4) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.shadowColor = rgba(GOLD.mark, (.7 * glow) * ctx.globalAlpha); ctx.shadowBlur = 14 * glow;
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.restore();
}
const TOWN = (() => { const r = prng(201), out = []; let x = 700; while (x < 1220) { const w = 26 + r() * 34, h = 22 + r() * 40; out.push([x, w, h, r()]); x += w + 4 + r() * 10; } return out; })();
function town(ctx, y, sink, t) {   // tiny houses standing on the line y, sinking into it with sink (px)
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, y); ctx.clip();
  for (const [x, w, h, k] of TOWN) { const yy = y + sink, top = yy - h, peak = top - w * .35; ctx.fillStyle = k < .5 ? '#121a46' : '#0f163e';
    ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x, top); ctx.lineTo(x + w / 2, peak); ctx.lineTo(x + w, top); ctx.lineTo(x + w, yy); ctx.closePath(); ctx.fill();
    if (k > .3) { ctx.fillStyle = rgba('#f3c66e', .45 + .15 * Math.sin(t * 1.3 + k * 9)); ctx.fillRect(x + w * .35, top + h * .35, w * .22, h * .22); } }
  ctx.restore();
}
function stormCloud(ctx, x, y, t, dis) {   // dis 0..1: the puffs drift apart and dissolve; rain stops
  const a = 1 - smooth(dis); if (a <= 0) return;
  const puffs = [[-150, 18, 62], [-80, -14, 78], [0, -26, 92], [86, -10, 80], [160, 16, 60], [40, 26, 70], [-40, 28, 66]];
  ctx.save();
  for (let i = 0; i < 46; i++) { const r = prng(300 + i)(), px = x - 170 + (i / 46) * 340 + Math.sin(i * 3.1) * 8, ph = ((t * 1.6 + r) % 1); ctx.strokeStyle = rgba('#8b96c8', .35 * a * (1 - ph * .5)); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(px - ph * 8, y + 40 + ph * 60); ctx.lineTo(px - ph * 8 - 4, y + 52 + ph * 60); ctx.stroke(); }
  puffs.forEach(([dx, dy, r], i) => { const ox = dx * (1 + dis * 1.6) + Math.sin(t * .5 + i) * 6, oy = dy - dis * (40 + i * 8);
    ctx.fillStyle = rad(ctx, x + ox, y + oy, r * (1 + dis * .5), [[0, rgba('#3d4472', .95 * a)], [.75, rgba('#2c3260', .85 * a)], [1, rgba('#2c3260', 0)]]); ctx.beginPath(); ctx.arc(x + ox, y + oy, r * (1 + dis * .5), 0, 7); ctx.fill(); });
  ctx.fillStyle = rgba('#1b2050', .55 * a); ctx.beginPath(); ctx.ellipse(x, y + 34, 200 * (1 + dis), 26, 0, 0, 7); ctx.fill();
  ctx.restore();
}
function pill(ctx, x, y, w, h, rot, o = {}) {   // capsule: two halves (o.cols), o.split = gap between halves (px)
  const a = o.a ?? 1; if (a <= 0 || w <= 1) return; const sp = o.split ?? 0, cols = o.cols ?? [PAPER.lit, GOLD.base];
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  for (const sd of [-1, 1]) { const c = cols[sd < 0 ? 0 : 1]; ctx.save(); ctx.translate(sd * sp, 0); ctx.beginPath(); ctx.roundRect(sd < 0 ? -w / 2 : 0, -h / 2, w / 2, h, sd < 0 ? [h / 2, 0, 0, h / 2] : [0, h / 2, h / 2, 0]);
    ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, mixHex(c, '#ffffff', .3)], [1, mixHex(c, '#1a1a40', .3)]]); ctx.fill();
    ctx.fillStyle = rgba('#ffffff', .3); ctx.fillRect(sd < 0 ? -w / 2 + h * .35 : h * .06, -h * .3, w / 2 - h * .45, h * .1); ctx.restore(); }
  ctx.restore();
}
const MOL = (() => { const n = []; for (let i = 0; i < 6; i++) { const q = i * Math.PI / 3 + Math.PI / 6; n.push([Math.cos(q) * 70, Math.sin(q) * 70]); } n.push([150, -72], [-150, 64], [-118, -104], [214, -18]); return n; })();
const BONDS = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [5, 6], [2, 7], [3, 8], [6, 9]];
function tick(ctx, x, y, s, u, o = {}) {   // a gold check mark drawn with u
  if (u <= 0) return; const pts = [[-.5, 0], [-.15, .38], [.55, -.45]], L1 = Math.hypot(.35, .38), L2 = Math.hypot(.7, .83), d = clamp(u) * (L1 + L2);
  ctx.save(); ctx.strokeStyle = o.col ?? GOLD.mark; ctx.lineWidth = s * .14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = rgba(GOLD.mark, (.8) * ctx.globalAlpha); ctx.shadowBlur = s * .25;
  ctx.beginPath(); ctx.moveTo(x + pts[0][0] * s, y + pts[0][1] * s); const k1 = Math.min(1, d / L1); ctx.lineTo(x + lerp(pts[0][0], pts[1][0], k1) * s, y + lerp(pts[0][1], pts[1][1], k1) * s);
  if (d > L1) { const k2 = (d - L1) / L2; ctx.lineTo(x + lerp(pts[1][0], pts[2][0], k2) * s, y + lerp(pts[1][1], pts[2][1], k2) * s); } ctx.stroke(); ctx.restore();
}
function skinPatch(ctx, x, y, s, a) {   // a small skin patch icon: a soft warm blob with scale marks
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = mixHex(PAPER.edge, P.halo0, .35); ctx.beginPath();
  for (let i = 0; i < 12; i++) { const q = i / 12 * 6.28, r = s * (.5 + .08 * Math.sin(i * 2.7)); ctx.lineTo(x + Math.cos(q) * r * 1.3, y + Math.sin(q) * r * .85); } ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#fff6e6', .85); ctx.lineWidth = 2; for (const [dx, dy] of [[-.3, -.12], [.05, -.2], [.32, .02], [-.12, .16], [.2, .22]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, s * .1, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
  ctx.restore();
}
function vial(ctx, x, y, h, o = {}) {   // (x, y) = centre bottom: glass body, gold liquid with the patient's pattern (seed), steel cap, gold ring
  const a = o.a ?? 1; if (a <= 0 || h < 4) return; const w = h * .42, neck = w * .56, lv = o.level ?? .62;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  ctx.fillStyle = rgba('#03050f', .3); ctx.beginPath(); ctx.ellipse(0, 4, w * .7, 9, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#cfe3ff', .1); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = Math.max(1.5, h * .012); ctx.beginPath(); ctx.roundRect(-w / 2, -h * .78, w, h * .78, w * .16); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2 + 4, -h * .78 * lv, w - 8, h * .78 * lv - 4, w * .12); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, -h * .5, 0, 0, [[0, rgba(GOLD.lit, .6)], [1, rgba(GOLD.shade, .7)]]); ctx.fillRect(-w / 2, -h, w, h);
  if (o.seed != null && (o.pat ?? 1) > 0) { const r = prng(o.seed); ctx.globalAlpha *= o.pat ?? 1; for (let i = 0; i < 12; i++) { const px = (r() - .5) * (w - 20), py = -8 - r() * h * .78 * lv * .85, kind = Math.floor(r() * 3), s = h * (.018 + r() * .02);
    ctx.fillStyle = kind === 0 ? PAPER.lit : kind === 1 ? '#fff6d6' : rgba(P.night0, .6); ctx.beginPath(); if (kind === 2) { ctx.moveTo(px, py - s); ctx.lineTo(px + s, py + s); ctx.lineTo(px - s, py + s); ctx.closePath(); } else ctx.arc(px, py, s * .7, 0, 7); ctx.fill(); } }
  ctx.restore();
  ctx.fillStyle = rgba(P.cream, .88); ctx.fillRect(-w / 2, -h * .56, w, h * .1); ctx.fillStyle = rgba(PAPER.ink, .55); ctx.fillRect(-w * .3, -h * .52, w * .6, Math.max(1, h * .012));
  ctx.fillStyle = rgba('#cfe3ff', .14); ctx.beginPath(); ctx.roundRect(-neck / 2, -h * .9, neck, h * .13, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = STEEL.base; ctx.beginPath(); ctx.roundRect(-neck * .64, -h, neck * 1.28, h * .1, 5); ctx.fill();
  ctx.strokeStyle = GOLD.mark; ctx.lineWidth = Math.max(2, h * .02); ctx.beginPath(); ctx.ellipse(0, -h * .95, neck * .7, h * .032, 0, 0, 7); ctx.stroke();
  ctx.restore();
}
function cells(ctx, x, y, r, seed, t, o = {}) {   // a cluster of cells (tumour sample / pattern); returns [[cx, cy, rr]] (deterministic)
  const R = prng(seed), n = o.n ?? 26, a = o.a ?? 1, out = [];
  if (a > 0) { ctx.save(); ctx.globalAlpha *= a; }
  for (let i = 0; i < n; i++) { const q = R() * 6.28, d = Math.sqrt(R()) * r, cx = x + Math.cos(q) * d, cy = y + Math.sin(q) * d * .8, rr = r * (.12 + R() * .1), k = R(); out.push([cx, cy, rr]);
    if (a <= 0) continue; ctx.fillStyle = k < .3 ? mixHex('#7d5a9a', P.halo0, .35) : k < .7 ? '#5a4a8a' : '#43407e'; ctx.beginPath();
    for (let j = 0; j < 7; j++) { const qq = j / 7 * 6.28, wob = rr * (.85 + .15 * Math.sin(j * 2.3 + i + t * .8)); ctx.lineTo(cx + Math.cos(qq) * wob, cy + Math.sin(qq) * wob); } ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(P.night0, .35); ctx.beginPath(); ctx.arc(cx + rr * .15, cy + rr * .1, rr * .3, 0, 7); ctx.fill(); }
  if (a > 0) ctx.restore(); return out;
}
// forearms in skin (t-shirt) over a person() standing (front view); from = 0 elbow … 1 hand (the visible part grows from the hand up)
const SKIN2 = mixHex('#c98f62', P.night1, .42);
function forearms(ctx, x, y, h, t, o = {}) {
  const yb = y + Math.sin(t * 1.2 + x) * h * .004, dir = o.dir ?? 1;
  for (const sd of (o.sides ?? [-1, 1])) { const [s1, s2] = sd > 0 ? [.2, .1] : [-.2, -.1], sx = sd * .098, ex = sx + Math.sin(s1) * .17, ey = -.74 + Math.cos(s1) * .17, hx = ex + Math.sin(s2) * .155, hy = ey + Math.cos(s2) * .155, f = 1 - clamp(o.show ?? 1);
    if (f >= 1) continue; ctx.strokeStyle = SKIN2; ctx.lineCap = 'round'; ctx.lineWidth = h * .05; ctx.beginPath(); ctx.moveTo(x + h * dir * lerp(ex, hx, f), yb + h * lerp(ey, hy, f)); ctx.lineTo(x + h * dir * hx, yb + h * hy); ctx.stroke();
    if (o.hem) { ctx.strokeStyle = mixHex(P.ind2, P.blue0, .5); ctx.lineWidth = h * .064; ctx.beginPath(); const ux = lerp(ex, hx, f), uy = lerp(ey, hy, f); ctx.moveTo(x + h * dir * (ux - Math.sin(s2) * .012), yb + h * (uy - Math.cos(s2) * .012)); ctx.lineTo(x + h * dir * ux, yb + h * uy); ctx.stroke(); } }
}


// a person sitting on a chair (side view, facing dir): (x, y) = floor point under the hip; h = standing height
function seated(ctx, x, y, h, t, o = {}) {
  const d = o.dir ?? 1, br = Math.sin(t * 1.4) * h * .004, hip = [x, y - h * .27], kn = [x + d * h * .22, y - h * .28], ft = [x + d * h * .24, y], sh = [x + d * h * .035, y - h * .6 + br], hd = [x + d * h * .06, y - h * .7 + br];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = P.night1; ctx.lineWidth = h * .075; ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo(...kn); ctx.lineTo(...ft); ctx.stroke();
  ctx.fillStyle = P.night0; ctx.beginPath(); ctx.ellipse(ft[0] + d * h * .03, ft[1] - h * .012, h * .05, h * .02, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = P.ind2; ctx.lineWidth = h * .17; ctx.beginPath(); ctx.moveTo(hip[0], hip[1] - h * .04); ctx.lineTo(sh[0], sh[1] + h * .06); ctx.stroke();
  ctx.strokeStyle = mixHex(P.ind2, P.night1, .3); ctx.lineWidth = h * .06; ctx.beginPath(); ctx.moveTo(sh[0], sh[1] + h * .02); ctx.lineTo(x + d * h * .12, y - h * .4); ctx.lineTo(kn[0] - d * h * .02, kn[1] - h * .03); ctx.stroke();
  ctx.fillStyle = P.night0; ctx.beginPath(); ctx.ellipse(hd[0], hd[1], h * .062, h * .07, 0, 0, 7); ctx.fill();
  if (o.rim) { ctx.strokeStyle = rgba(o.rim, .6); ctx.lineWidth = h * .01; ctx.beginPath(); ctx.moveTo(sh[0] + d * h * .085, sh[1] + h * .05); ctx.lineTo(hip[0] + d * h * .09, hip[1] - h * .05); ctx.stroke(); ctx.beginPath(); ctx.arc(hd[0], hd[1], h * .066, -d * 1.2 - .4, -d * 1.2 + .9); ctx.stroke(); }
  ctx.restore();
}
function chair(ctx, x, y, h, a = 1) {   // (x, y) = floor under the seat centre; facing right
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#26305e'; const sy = y - h * .27;
  ctx.fillRect(x - h * .13, sy, h * .27, h * .03); ctx.fillRect(x - h * .13, sy - h * .3, h * .03, h * .3); ctx.fillRect(x - h * .12, sy, h * .02, h * .27); ctx.fillRect(x + h * .11, sy, h * .02, h * .27);
  ctx.fillStyle = rgba(P.halo0, .25); ctx.fillRect(x - h * .13, sy, h * .27, 2); ctx.restore();
}
// discovery card icons (line drawings in ink)
function cardIcon(ctx, k, x, y, s, t) {
  ctx.save(); ctx.strokeStyle = rgba(PAPER.ink, .8); ctx.fillStyle = rgba(PAPER.ink, .8); ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  if (k === 0) { ctx.ellipse(x, y, s * .22, s * .4, .6, 0, 7); ctx.moveTo(x - s * .26, y + s * .3); ctx.lineTo(x + s * .22, y - s * .3); }
  else if (k === 1) { ctx.arc(x, y, s * .38, 0, 7); ctx.moveTo(x + s * .14, y); ctx.arc(x, y, s * .14, 0, 7); }
  else if (k === 2) { for (let i = 0; i < 6; i++) { const q = i * Math.PI / 3; ctx.lineTo(x + Math.cos(q) * s * .36, y + Math.sin(q) * s * .4); } ctx.closePath(); ctx.moveTo(x - s * .36, y); ctx.lineTo(x + s * .36, y); }
  else if (k === 3) { for (let i = 0; i < 10; i++) { const q = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * .17 : s * .4; ctx.lineTo(x + Math.cos(q) * r, y + Math.sin(q) * r); } ctx.closePath(); }
  else if (k === 4) { for (let i = 0; i <= 24; i++) { const xx = x - s * .4 + i / 24 * s * .8, yy = y + Math.sin(i / 24 * Math.PI * 3 + t) * s * .16; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } }
  else if (k === 5) { for (const q of [0, 1.05, 2.1]) { ctx.moveTo(x + Math.cos(q) * s * .4, y + Math.sin(q) * s * .4); ctx.ellipse(x, y, s * .4, s * .13, q, 0, 7); } }
  else if (k === 6) { for (const ph of [0, Math.PI]) { for (let i = 0; i <= 20; i++) { const yy = y - s * .4 + i / 20 * s * .8, xx = x + Math.sin(i / 20 * Math.PI * 2 + ph) * s * .2; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } } }
  else if (k === 7) { ctx.arc(x, y, s * .22, 0, 7); ctx.moveTo(x + s * .42, y); ctx.ellipse(x, y, s * .42, s * .11, -.3, 0, 7); }
  else if (k === 8) { ctx.moveTo(x - s * .1, y - s * .4); ctx.lineTo(x - s * .1, y - s * .1); ctx.lineTo(x - s * .32, y + s * .34); ctx.lineTo(x + s * .32, y + s * .34); ctx.lineTo(x + s * .1, y - s * .1); ctx.lineTo(x + s * .1, y - s * .4); }
  else { ctx.moveTo(x - s * .28, y - s * .32); ctx.lineTo(x - s * .28, y + s * .06); ctx.arc(x, y + s * .06, s * .28, Math.PI, 0, true); ctx.lineTo(x + s * .28, y - s * .32); }
  ctx.stroke(); ctx.restore();
}
function dCard(ctx, x, y, w, h, k, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(o.s ?? 1, o.s ?? 1);
  ctx.fillStyle = rgba('#03050f', .35); ctx.fillRect(-w / 2 + 5, -h / 2 + 7, w, h);
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 8); ctx.fill();
  cardIcon(ctx, k, 0, -h * .08, w * .62, t); ctx.fillStyle = rgba(PAPER.ink2, .45); ctx.fillRect(-w * .3, h * .3, w * .6, 3);
  const m = o.mark ?? 0; if (m > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .9 * m); ctx.beginPath(); ctx.moveTo(w / 2 - 34 * expoOut(m), -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2 + 34 * expoOut(m)); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore();
}


// a project folder (tab, body, name tag); solid = 0 → dashed outline only, 1 → filled
function folder(ctx, x, y, w, h, solid, name, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const tw = w * .38, th = Math.min(26, h * .16);
  ctx.beginPath(); ctx.moveTo(x, y + th); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + th); ctx.lineTo(x + tw + 14, y + th); ctx.lineTo(x + tw, y); ctx.lineTo(x + 8, y); ctx.lineTo(x, y + 8); ctx.closePath();
  if (solid > 0) { ctx.save(); ctx.globalAlpha *= solid; ctx.fillStyle = lin(ctx, x, y, x, y + h, [[0, mixHex(GOLD.base, PAPER.body, .35)], [1, mixHex(GOLD.shade, PAPER.edge, .3)]]); ctx.fill(); ctx.restore(); }
  if (solid < 1) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .6 * (1 - solid)); ctx.setLineDash([6, 5]); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  if (name && (o.tag ?? 1) > 0) { const k = o.tag ?? 1, lw = capsW(name, 16, .14) + 24; ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = PAPER.lit; ctx.fillRect(x + w / 2 - lw / 2, y + h * .42, lw, 32); caps(ctx, name, x + w / 2 - lw / 2 + 12, y + h * .42 + 23, 1, { size: 16, col: PAPER.ink, spacing: .14 }); ctx.restore(); }
  ctx.restore();
}


// the night office (2.29): window with a late city, desk, lamp, monitor, two people, the project folder (drawn in screen space)
function office(ctx, t, o = {}) {
  const r = prng(291); ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = lin(ctx, 0, 0, 0, 760, [[0, '#0e1538'], [1, '#18204a']]); ctx.fillRect(-100, -100, W + 200, 900);
  ctx.save(); ctx.beginPath(); ctx.rect(260, 110, 1400, 460); ctx.clip(); ctx.fillStyle = lin(ctx, 0, 110, 0, 570, [[0, '#050822'], [1, '#141f52']]); ctx.fillRect(260, 110, 1400, 460);
  for (let i = 0; i < 16; i++) { const x = 250 + i * 92 + r() * 30, w = 70 + r() * 50, h = 160 + r() * 260; ctx.fillStyle = '#0b1236'; ctx.fillRect(x, 570 - h, w, h);
    for (let wy = 570 - h + 16; wy < 560; wy += 26) for (let wx = x + 8; wx < x + w - 12; wx += 18) { const k = r(); if (k < .5) continue; const fl = .5 + .5 * Math.sin(t * (.3 + k) + k * 40); ctx.fillStyle = rgba('#f3c66e', (.25 + .45 * k) * (k > .9 ? fl : 1)); ctx.fillRect(wx, wy, 8, 12); } }
  ctx.restore(); ctx.strokeStyle = '#1d2858'; ctx.lineWidth = 14; ctx.strokeRect(260, 110, 1400, 460); ctx.lineWidth = 7; for (const x of [727, 1193]) { ctx.beginPath(); ctx.moveTo(x, 110); ctx.lineTo(x, 570); ctx.stroke(); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 560, 560, 520, [[0, rgba(P.halo0, .3)], [1, rgba(P.halo0, 0)]]); ctx.fillRect(0, 100, W, 800); ctx.restore();
  K.other(ctx, 900, 800, 330, t, { pose: 'point', dir: 1, rim: P.halo0, look: .05 }); K.other(ctx, 1420, 800, 320, t, { pose: 'hold', dir: -1, rim: P.halo0 });
  ctx.fillStyle = lin(ctx, 0, 700, 0, 730, [[0, '#2e3a78'], [1, '#1a2252']]); ctx.fillRect(380, 700, 1160, 26); ctx.fillStyle = '#10163c'; ctx.fillRect(400, 726, 1120, 200); ctx.fillStyle = rgba(P.halo0, .4); ctx.fillRect(380, 700, 1160, 2);
  ctx.strokeStyle = '#3b4680'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(520, 700); ctx.lineTo(540, 580); ctx.lineTo(610, 540); ctx.stroke(); ctx.fillStyle = '#3b4680'; ctx.beginPath(); ctx.moveTo(590, 528); ctx.lineTo(650, 528); ctx.lineTo(640, 548); ctx.lineTo(600, 548); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lf = .85 + .15 * Math.sin(t * 1.7); ctx.fillStyle = lin(ctx, 0, 548, 0, 700, [[0, rgba(P.halo0, .42 * lf)], [1, rgba(P.halo0, .05)]]); ctx.beginPath(); ctx.moveTo(602, 548); ctx.lineTo(638, 548); ctx.lineTo(800, 700); ctx.lineTo(470, 700); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rad(ctx, 635, 700, 260, [[0, rgba(P.halo0, .35 * lf)], [1, rgba(P.halo0, 0)]]); ctx.fillRect(375, 600, 520, 200); Q.glowDot(ctx, 620, 550, 60, .6 * lf, P.halo0); ctx.restore();
  ctx.fillStyle = '#0a0f2c'; ctx.fillRect(740, 560, 200, 130); ctx.fillStyle = rgba('#cfe0ff', .35 + .05 * Math.sin(t * 3)); ctx.fillRect(750, 570, 180, 104); ctx.fillStyle = '#0a0f2c'; ctx.fillRect(828, 690, 24, 12);
  for (const [x, y] of [[1000, 690], [1290, 694]]) { ctx.fillStyle = P.cream; ctx.beginPath(); ctx.roundRect(x - 14, y - 26, 28, 28, [3, 3, 8, 8]); ctx.fill(); }
  ctx.fillStyle = mixHex(PAPER.body, PAPER.edge, .3); ctx.save(); ctx.translate(680, 694); ctx.rotate(-.08); ctx.fillRect(-50, -6, 100, 6); ctx.restore();
  ctx.restore();
}
function building(ctx, x, top, w, floors, fh, t, o = {}) {   // a cutaway office building: floors, rooms with empty desks, a cyan glow from the disc
  const a = o.a ?? 1, dr = o.draw ?? 1; if (a <= 0) return; const bot = top + floors * fh, x0 = x - w / 2, x1 = x + w / 2;
  ctx.save(); ctx.globalAlpha *= a;
  const fill = span(dr, .5, 1); if (fill > 0) { ctx.save(); ctx.globalAlpha *= fill; ctx.fillStyle = lin(ctx, 0, top, 0, bot, [[0, '#121a46'], [1, '#0d1438']]); ctx.fillRect(x0, top, w, bot - top);
    const g = o.glow ?? 1; if (g > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x0, top, w, bot - top); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x, top + fh * 1.5, w * .8, [[0, rgba(CYAN.body, .3 * g)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(x0, top, w, bot - top); ctx.restore(); }
    for (let f = 0; f < floors; f++) for (let r = 0; r < 3; r++) { if (f === 1 && r === 1) continue; const rx = x0 + (r + .5) * w / 3, ry = top + (f + 1) * fh; ctx.fillStyle = rgba('#2b3670', .9); ctx.fillRect(rx - w * .07, ry - fh * .32, w * .14, 5); ctx.fillRect(rx - w * .06, ry - fh * .32, 4, fh * .32); ctx.fillRect(rx + w * .055, ry - fh * .32, 4, fh * .32); ctx.fillRect(rx + w * .09, ry - fh * .22, w * .03, fh * .22); }
    ctx.restore(); }
  ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 3; ctx.beginPath(); const L = clamp(dr * 2);
  ctx.moveTo(x, top); ctx.lineTo(lerp(x, x0, L), top); ctx.moveTo(x, top); ctx.lineTo(lerp(x, x1, L), top);
  const L2 = span(dr, .35, .9); if (L2 > 0) { ctx.moveTo(x0, top); ctx.lineTo(x0, lerp(top, bot, L2)); ctx.moveTo(x1, top); ctx.lineTo(x1, lerp(top, bot, L2)); for (let f = 1; f <= floors; f++) { const fy = top + f * fh; if (fy > lerp(top, bot, L2)) break; ctx.moveTo(x0, fy); ctx.lineTo(x1, fy); } for (let r = 1; r < 3; r++) { ctx.moveTo(x0 + r * w / 3, top); ctx.lineTo(x0 + r * w / 3, lerp(top, bot, L2)); } }
  ctx.stroke();
  if ((o.disc ?? 1) > 0 && fill > 0) { Q.rings(ctx, x, top + fh * 1.5, 22, 70, 3, t, { col: CYAN.body, a: .35 * fill * o.disc }); K.machine(ctx, x, top + fh * 1.5, 20, t, { pupil: false, think: .6, a: fill * (o.disc ?? 1) }); }
  ctx.restore();
}
function icon(ctx, k, x, y, s, a) {   // small world shapes (2.35): shop, house, truck, factory, ship, warehouse
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#2b3670'; ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 2; ctx.beginPath();
  if (k === 0) { ctx.rect(x - s * .5, y - s * .4, s, s * .7); ctx.moveTo(x - s * .6, y - s * .4); ctx.lineTo(x + s * .6, y - s * .4); ctx.lineTo(x + s * .5, y - s * .6); ctx.lineTo(x - s * .5, y - s * .6); ctx.closePath(); }
  else if (k === 1) { ctx.moveTo(x - s * .45, y + s * .3); ctx.lineTo(x - s * .45, y - s * .15); ctx.lineTo(x, y - s * .55); ctx.lineTo(x + s * .45, y - s * .15); ctx.lineTo(x + s * .45, y + s * .3); ctx.closePath(); }
  else if (k === 2) { ctx.rect(x - s * .6, y - s * .35, s * .75, s * .5); ctx.moveTo(x + s * .15, y - s * .15); ctx.lineTo(x + s * .45, y - s * .15); ctx.lineTo(x + s * .6, y + s * .02); ctx.lineTo(x + s * .6, y + s * .15); ctx.lineTo(x + s * .15, y + s * .15); ctx.closePath(); }
  else if (k === 3) { ctx.moveTo(x - s * .6, y + s * .3); ctx.lineTo(x - s * .6, y - s * .1); for (let i = 0; i < 3; i++) { ctx.lineTo(x - s * .6 + (i + 1) * s * .4, y - s * .4); ctx.lineTo(x - s * .6 + (i + 1) * s * .4, y - s * .1); } ctx.lineTo(x + s * .6, y + s * .3); ctx.closePath(); }
  else if (k === 4) { ctx.moveTo(x - s * .6, y); ctx.lineTo(x + s * .6, y); ctx.lineTo(x + s * .4, y + s * .3); ctx.lineTo(x - s * .45, y + s * .3); ctx.closePath(); ctx.rect(x - s * .25, y - s * .35, s * .4, s * .35); }
  else { ctx.rect(x - s * .55, y - s * .25, s * 1.1, s * .55); ctx.moveTo(x - s * .65, y - s * .25); ctx.lineTo(x, y - s * .55); ctx.lineTo(x + s * .65, y - s * .25); }
  ctx.fill(); ctx.stroke(); ctx.restore();
}
function taskCard(ctx, x, y, u, k, t, o = {}) {   // EMAIL ✓ REPLIED · DEAL ✓ CLOSED · BILL ✓ PAID
  if (u <= 0) return; const e = back(clamp(u)), [a, b] = [['EMAIL', 'REPLIED'], ['DEAL', 'CLOSED'], ['BILL', 'PAID']][k], w = o.w ?? 300, h = o.h ?? 104;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y); ctx.scale(e * (o.sx ?? 1), e * (o.sy ?? 1));
  ctx.fillStyle = rgba('#03050f', .35); ctx.fillRect(-w / 2 + 5, -h / 2 + 7, w, h); ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.fill();
  ctx.strokeStyle = rgba(PAPER.ink, .75); ctx.lineWidth = 2.5; ctx.beginPath(); const ix = -w / 2 + 46;
  if (k === 0) { ctx.rect(ix - 22, -15, 44, 30); ctx.moveTo(ix - 22, -15); ctx.lineTo(ix, 4); ctx.lineTo(ix + 22, -15); } else if (k === 1) { ctx.moveTo(ix - 24, 4); ctx.lineTo(ix - 8, -10); ctx.lineTo(ix + 8, -2); ctx.lineTo(ix + 24, -12); ctx.moveTo(ix - 8, -10); ctx.lineTo(ix + 6, 8); } else { ctx.moveTo(ix - 16, -22); ctx.lineTo(ix + 16, -22); ctx.lineTo(ix + 16, 22); ctx.lineTo(ix - 16, 22); ctx.closePath(); for (let i = 0; i < 3; i++) { ctx.moveTo(ix - 9, -10 + i * 10); ctx.lineTo(ix + 9, -10 + i * 10); } }
  ctx.stroke(); caps(ctx, a, -w / 2 + 92, -4, 1, { size: 24, col: PAPER.ink, spacing: .14 }); caps(ctx, b, -w / 2 + 92, 26, 1, { size: 17, col: PAPER.ink2, spacing: .16 });
  tick(ctx, w / 2 - 40, 0, 46, span(u, .35, .9)); ctx.restore();
}
function bust(ctx, x, y, s, a, col) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - s * .2, s * .2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y + s * .32, s * .34, s * .22, 0, Math.PI, 0); ctx.fill(); ctx.restore(); }
function giftBox(ctx, x, y, s, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba('#03050f', .3); ctx.fillRect(x - s * .5 + 6, y - s * .7 + 8, s, s * .7); ctx.fillStyle = lin(ctx, 0, y - s * .7, 0, y, [[0, '#3a4a8a'], [1, '#26306a']]); ctx.fillRect(x - s * .5, y - s * .7, s, s * .7);
  ctx.fillStyle = mixHex('#3a4a8a', '#ffffff', .1); ctx.fillRect(x - s * .54, y - s * .82, s * 1.08, s * .16); ctx.fillStyle = GOLD.base; ctx.fillRect(x - s * .06, y - s * .82, s * .12, s * .82); ctx.fillRect(x - s * .54, y - s * .78, s * 1.08, s * .08);
  ctx.strokeStyle = GOLD.lit; ctx.lineWidth = s * .05; ctx.beginPath(); ctx.ellipse(x - s * .14, y - s * .9, s * .14, s * .08, -.4, 0, 7); ctx.ellipse(x + s * .14, y - s * .9, s * .14, s * .08, .4, 0, 7); ctx.stroke(); ctx.restore(); }


// the thank-you note: folded card (w × h) whose top flap opens (unf 0..1); typed text THANK YOU! (ty 0..1) with a blinking cyan cursor
function noteCard(ctx, x, y, w, h, unf, ty, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba('#03050f', .3); ctx.fillRect(x - w / 2 + 6, y - h / 2 + 8, w, h);
  ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(x - w / 2, y - h / 2, w, h);
  if (unf > 0) { const k = Math.cos(Math.PI * unf), fh = h * Math.abs(k); ctx.fillStyle = k > 0 ? mixHex(PAPER.body, PAPER.edge, .3) : PAPER.lit; if (k > 0) ctx.fillRect(x - w / 2, y + h / 2 - fh, w, fh); else ctx.fillRect(x - w / 2, y - h / 2 - fh, w, fh); }
  else { ctx.fillStyle = mixHex(PAPER.body, PAPER.edge, .3); ctx.fillRect(x - w / 2, y - h / 2, w, h); }
  const ev = 1 - span(unf, 0, .22); if (ev > 0) { ctx.save(); ctx.globalAlpha *= ev; ctx.strokeStyle = rgba(PAPER.ink2, .45); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - w / 2 + 3, y - h / 2 + 3); ctx.lineTo(x, y + h * .12); ctx.lineTo(x + w / 2 - 3, y - h / 2 + 3); ctx.stroke(); ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.arc(x, y + h * .12, Math.min(w, h) * .07, 0, 7); ctx.fill(); ctx.restore(); }
  if (unf >= .5 && ty > 0) { const txt = 'Thank you!', n = Math.round(txt.length * clamp(ty)), shown = txt.slice(0, n); ctx.font = `${Math.round(h * .3)}px "Instrument Serif Italic"`; ctx.textAlign = 'left'; ctx.fillStyle = PAPER.ink; const tw = ctx.measureText(txt).width, x0 = x - tw / 2; ctx.fillText(shown, x0, y + h * .12);
    const cx = x0 + ctx.measureText(shown).width + 4, bl = Math.sin(t * 6) > 0 ? 1 : .25; ctx.fillStyle = rgba(CYAN.body, .95 * bl); ctx.fillRect(cx, y + h * .12 - h * .26, 4, h * .3); }
  ctx.restore();
}

export default async function p1_k2(Tm, R) {
  const built = [];

  // ================================================================ A · 2.01–2.07 THE GOLD LINE → THE STRIP → MARCH → THE PILL → IT WON
  const TICK = { x: 760, y: 452 };
  const A = { id: '2.01', pre: K.midroll(Tm, R, 1, '2.01'), out: { k: 'fn', lead: .42, dur: 1.4, fn: Q.irisAt({ a: [TICK.x, TICK.y], b: [1180, 300], r0: 40, k0: .3, pushA: .5 }) },
    draw(ctx, t, s) {
      const t1 = s.r('2.01'), t2 = s.r('2.02'), t3 = s.r('2.03'), t4 = s.r('2.04'), t5 = s.r('2.05'), t6 = s.r('2.06'), t7 = s.r('2.07');
      const tNot = at(s, '2.01', 'Not'), tWhat = at(s, '2.01', 'what most'), tFear = at(s, '2.01', 'fear'), tOne = at(s, '2.02', 'one page'), tPage = at(s, '2.02', 'page at');
      const tReg = at(s, '2.04', 'regulator'), tPso = at(s, '2.04', 'psoriasis'), tSkin = at(s, '2.04', 'skin disease'), tComp = at(s, '2.05', 'Computers'), tDes = at(s, '2.05', 'designing');
      const tRival = at(s, '2.06', 'rival'), tHead = at(s, '2.06', 'head to'), tWon = at(s, '2.07', 'won');
      K.night(ctx, t, { glow: [960, 330, 1000, .4 + .15 * bell(t, tNot - .2, t2 + .3)], snow: .35, seed: 52 });
      // ---- 2.01 the gold line (from the mid-roll's page edge), the town, the cloud dissolving
      const up = quartIO(span(t, t2 - .55, t2 + .3)), ly = lerp(RHYME_Y, 114, up), lx0 = lerp(RHYME_X[0], 630, up), lx1 = lerp(RHYME_X[1], 1302, up);
      const push = 1 + .06 * Math.sin(Math.PI / 2 * span(t, s.a, t2 - .5));
      ctx.save(); zoomAt(ctx, push, 960, RHYME_Y);
      stormCloud(ctx, 960, 176, t, span(t, tNot - .1, tFear + .5));
      town(ctx, RHYME_Y, 70 * expoIn(span(t, t2 - .95, t2 - .35)), t);
      ctx.restore();
      goldLine(ctx, lx0, lx1, ly, 1 - .75 * span(up, .6, 1), 1 + .8 * bell(t, tNot - .2, tFear + .6) - .9 * up, mixHex(GOLD.mark, P.cream, span(up, .5, 1)), lerp(4, 2, up));
      capsWords(ctx, t, [['NOT', tNot, 1], ['WHAT MOST PEOPLE', tWhat], ['FEAR', tFear]], 960, 392, 30, { out: span(t, t2 - .75, t2 - .45) });
      // ---- 2.02–2.03 the strip draws along the rule; a calendar page drops from it and flips forward (JAN → FEB → MAR)
      const rev = span(t, t2 - .2, t2 + .55), stripA = (up > 0 ? 1 : 0) * span(t, t2 - .2, t2 + .1);
      const f1 = span(t, t2 + .55, t2 + 1.2), f2 = span(t, tPage + .02, tPage + .7), drop = sineIO(span(t, t2 - .05, t2 + .7)) * (1 - quartIO(span(t, t4 - .45, t4 + .15)));
      const mGlow = bell(t, t3 - .2, t3 + 1.2), active = f1 + f2;
      strip(ctx, t, { active: f1 + f2 > 0 ? active : null, reveal: rev, a: stripA * (1 - .35 * span(t, t4 + .5, t4 + 1.2)), glow: mGlow });
      if (drop > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 112, W, 480 * drop); ctx.clip(); ctx.translate(0, -30 * (1 - drop));
        K.wallCalendar(ctx, 960, 116, t, { w: 330, page: f1 < 1 ? 0 : 1, flip: f1 < 1 ? f1 : f2, under: 'next', lamp: .35 }); /* under: the page beneath is already the next one (smooth.py 24.12.) */ ctx.restore(); }
      capsWords(ctx, t, [['ONE PAGE', tOne], ['AT A TIME', tPage + .3]], 960, 650, 26, { out: span(t, t3 - .6, t3 - .3) });
      const mu = span(t, t3 - .08, t3 + .4) * (1 - span(t, t4 - .5, t4 - .1));
      if (mu > 0) Q.italic(ctx, 'March', 960, 800, 150, mu, { col: P.cream, glow: GOLD.mark, a: 1 });
      // ---- 2.04 the M tab drops and becomes the capsule; a plate rises to catch it; FDA DECISION · NEW PSORIASIS PILL · the skin disease
      const [mx, my] = tabXY(2), fall = span(t, t4 - .3, t4 + .32), land = t - (t4 + .32), plateU = expoOut(span(t, t4 - .35, t4 + .3)) * (1 - span(t, t6 - .1, t6 + .5));
      const PL = { x: 960, y: 500 };
      if (plateU > 0) { const py = lerp(1200, PL.y + 52, plateU); ctx.save(); ctx.globalAlpha *= clamp(plateU * 1.5); ctx.fillStyle = rgba('#03050f', .35); ctx.beginPath(); ctx.ellipse(PL.x + 10, py + 14, 230, 34, 0, 0, 7); ctx.fill();
        ctx.fillStyle = lin(ctx, 0, py - 30, 0, py + 30, [[0, PAPER.lit], [1, mixHex(PAPER.edge, STEEL.base, .4)]]); ctx.beginPath(); ctx.ellipse(PL.x, py, 220, 30, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba(STEEL.deep, .18); ctx.beginPath(); ctx.ellipse(PL.x, py - 2, 150, 17, 0, 0, 7); ctx.fill(); ctx.restore(); }
      // the capsule: falls from the tab, squashes on the plate, opens (2.05), closes (2.06), moves left; rival from the right
      const open = expoOut(span(t, tComp - .1, tComp + .55)) * (1 - quartIO(span(t, t6 - .05, t6 + .55))), toL = quartIO(span(t, t6 + .35, t6 + 1.1));
      let cx = lerp(mx, PL.x, sineIO(fall)), cy = lerp(my + 20, PL.y + 10, fall * fall), cw = lerp(42, 230, expoOut(span(fall, .05, .6))), ch = lerp(5, 86, expoOut(span(fall, .05, .6))), sq = land > 0 ? Math.exp(-land * 7) * Math.sin(land * 22) * .12 : 0;
      cx = lerp(cx, 760, toL); cy = lerp(cy, 372, toL);
      if (fall > 0) { const gold = 1 - span(fall, .2, .7); pill(ctx, cx, cy - ch * sq * .5, cw * (1 + sq), ch * (1 - sq), lerp(0, -.05, span(fall, .3, 1)) * (1 - toL) + Math.sin(t * .8) * .01, { split: open * 200, cols: [mixHex(PAPER.lit, GOLD.mark, gold), GOLD.base], a: 1 });
        if (gold > 0) Q.glowDot(ctx, cx, cy, 120, .45 * gold, GOLD.mark); }
      const cA = 1 - span(t, t5 - .35, t5 - .05);
      capsWords(ctx, t, [['FDA DECISION', tReg], ['· NEW PSORIASIS PILL', tPso, 1]], 960, 690, 28, { out: 1 - cA });
      const sk = span(t, tSkin - .15, tSkin + .35) * cA; if (sk > 0) { const tw = capsW('THE SKIN DISEASE', 22); skinPatch(ctx, 960 - tw / 2 - 34, 744, 46, rise(sk)); caps(ctx, 'THE SKIN DISEASE', 960 - tw / 2 + 20, 752, sk, { size: 22, col: INK.sub }); }
      // ---- 2.05 the molecule: cyan lines from the disc place each node; bonds draw between placed nodes
      const dIn = expoOut(span(t, tComp - .4, tComp + .4)) * (1 - span(t, t6, t6 + .6)), DX = lerp(2060, 1560, dIn), DY = 250;
      if (dIn > 0) { Q.rings(ctx, DX, DY, 40, 130, 4, t, { col: CYAN.body, a: .4 * dIn }); K.machine(ctx, DX, DY, 34, t, { pupil: false, think: .7, a: dIn }); }
      const mol = (1 - quartIO(span(t, t6 - .05, t6 + .45))), MC = { x: 960, y: 430 };
      if (open > .05 || (t > tComp && mol > 0)) {
        const nodeU = MOL.map((_, i) => expoOut(span(t, tComp + .25 + i * .13, tComp + .5 + i * .13)) * mol);
        const P2 = MOL.map(([x, y]) => [MC.x + x * mol + Math.sin(t * .7 + x) * 2, MC.y + y * mol]);
        ctx.save(); ctx.lineCap = 'round';
        for (const [i, j] of BONDS) { const k = Math.min(nodeU[i], nodeU[j]); if (k <= 0) continue; ctx.strokeStyle = rgba(P.cream, .8 * k); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(P2[i][0], P2[i][1]); ctx.lineTo(lerp(P2[i][0], P2[j][0], k), lerp(P2[i][1], P2[j][1], k)); ctx.stroke(); }
        MOL.forEach((_, i) => { const lu = span(t, tComp + i * .13, tComp + .28 + i * .13), lf = 1 - span(t, tComp + .5 + i * .13, tComp + .95 + i * .13);
          if (lu > 0 && lf > 0 && dIn > .2) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.core, .75 * lf); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(DX, DY); ctx.lineTo(lerp(DX, P2[i][0], expoOut(lu)), lerp(DY, P2[i][1], expoOut(lu))); ctx.stroke(); ctx.restore(); }
          const k = nodeU[i]; if (k <= 0) return; ctx.fillStyle = i % 3 === 1 ? GOLD.base : PAPER.lit; ctx.beginPath(); ctx.arc(P2[i][0], P2[i][1], 15 * back(clamp(k)), 0, 7); ctx.fill(); ctx.fillStyle = rgba('#ffffff', .4); ctx.beginPath(); ctx.arc(P2[i][0] - 4, P2[i][1] - 5, 5 * k, 0, 7); ctx.fill(); });
        ctx.restore(); }
      caps(ctx, 'DESIGNED WITH COMPUTERS', 960 - capsW('DESIGNED WITH COMPUTERS', 28) / 2, 690, span(t, tDes - .2, tDes + .3) * (1 - span(t, t6 - .3, t6)), { size: 28, col: P.cream });
      // ---- 2.06–2.07 head to head: the rival pill slides in; two bars (one axis, baseline); NEW overtakes, a gold tick
      const rv = expoOut(span(t, tRival - .35, tRival + .45)), BASE = 780;
      if (rv > 0) pill(ctx, lerp(2150, 1160, rv), 372, 230, 86, .04 * (1 - rv) + Math.sin(t * .8 + 1) * .01, { cols: [STEEL.lit, STEEL.base] });
      const hb = expoOut(span(t, tHead - .2, tHead + .7)), hw = expoOut(span(t, tWon - .15, tWon + .35)), hNew = lerp(0, 168, hb) + 92 * hw, hRiv = lerp(0, 190, hb);
      if (hb > 0) { ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(640, BASE, 640, 2);
        for (const [x, hh, c0, c1, lab] of [[760, hNew, GOLD.lit, GOLD.shade, 'NEW'], [1160, hRiv, STEEL.lit, STEEL.deep, 'RIVAL']]) { if (hh < 1) continue; ctx.fillStyle = lin(ctx, 0, BASE - hh, 0, BASE, [[0, c0], [1, c1]]); ctx.beginPath(); ctx.roundRect(x - 55, BASE - hh, 110, hh, [8, 8, 0, 0]); ctx.fill(); caps(ctx, lab, x - capsW(lab, 22) / 2, BASE + 40, hb, { size: 22, col: P.cream }); } }
      tick(ctx, TICK.x, TICK.y, 96, span(t, tWon - .05, tWon + .25));
      if (hw > 0) Q.glowDot(ctx, TICK.x, TICK.y, 180, .5 * bell(t, tWon - .1, tWon + 1.2), GOLD.mark);
      capsWords(ctx, t, [['NEW vs RIVAL', tRival], ['· HEAD TO HEAD', tHead, 1]], 960, 236, 28, { out: span(t, tWon - .35, tWon - .1) });
      caps(ctx, 'IT WON', 960 - capsW('IT WON', 34) / 2, 238, span(t, tWon - .05, tWon + .3), { size: 34, col: GOLD.lit });
    } };
  built.push(A);

  // ================================================================ B · 2.08–2.10 SUMMER STREET → THE SLEEVE → SHORT SLEEVES, HEAD TO THE SUN
  const SUN = { x: 1180, y: 300 }, PX = 760, GY = 880, PH = 330;
  const camB = (t, s) => {
    const t9 = s.r('2.09'), tShort = at(s, '2.10', 'short');
    const c1 = span(t, s.a, t9), z1 = 1 + .05 * sineIO(c1), x1 = 960 + 50 * sineIO(c1);
    const c2 = sineIO(span(t, t9 - .45, t9 + 1.3)), c3 = sineIO(span(t, tShort - .7, tShort + 1.5));
    const z2 = Math.exp(lerp(Math.log(z1), Math.log(3.3), c2)), z = Math.exp(lerp(Math.log(z2), Math.log(1.5), c3));
    return [z, lerp(lerp(x1, 806, c2), 960, c3), lerp(lerp(540, 716, c2), 560, c3)];
  };
  const B = { id: '2.08', out: { k: 'fn', lead: .42, dur: 1.4, fn: Q.irisAt({ a: () => { const tt = R['2.11'] - .3, [z, cx, cy] = camB(tt, { a: R['2.08'], r: (id) => R[id], T: Tm }); return Q.scr(z, cx, cy, SUN.x, SUN.y); }, b: [787, 236], r0: 90, k0: .3, pushA: .4 }) },
    draw(ctx, t, s) {
      const t8 = s.r('2.08'), t9 = s.r('2.09'), t10 = s.r('2.10'), tHeadl = at(s, '2.09', 'headline'), tShort = at(s, '2.10', 'short'), tSummer = at(s, '2.10', 'summer');
      const [z, cx, cy] = camB(t, s);
      ctx.save(); view(ctx, z, cx, cy);
      // sky (warm, high sun), far haze city, near facades, the sidewalk, heat shimmer
      ctx.fillStyle = lin(ctx, 0, -200, 0, 900, [[0, '#1c2862'], [.45, '#5b4a82'], [.78, '#c98a6a'], [1, '#efb56c']]); ctx.fillRect(-600, -400, W + 1200, 1400);
      Q.glowDot(ctx, SUN.x, SUN.y, 520, .5, '#ffd89a', '#fff6e0'); ctx.fillStyle = '#fff1cf'; ctx.beginPath(); ctx.arc(SUN.x, SUN.y, 70 + 2 * Math.sin(t * 1.1), 0, 7); ctx.fill();
      const par = (k) => (cx - 960) * (1 - k) * .6;
      ctx.save(); ctx.translate(par(.35), 0); const rr = prng(81); for (let i = 0; i < 14; i++) { const x = -300 + i * 190 + rr() * 60, w = 140 + rr() * 90, h = 220 + rr() * 220; ctx.fillStyle = rgba('#6a5488', .55); ctx.fillRect(x, 700 - h, w, h + 200); } ctx.restore();
      ctx.save(); ctx.translate(par(.7), 0); const r2 = prng(82); for (let i = 0; i < 9; i++) { const x = -300 + i * 300 + r2() * 40, w = 250 + r2() * 60, h = 330 + r2() * 200; ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, '#2d2a62'], [1, '#3a3270']]); ctx.fillRect(x, 820 - h, w, h + 100);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { ctx.fillStyle = rgba('#f6c98a', .18 + .1 * ((r + c + i) % 3)); ctx.fillRect(x + 30 + c * (w - 60) / 3, 820 - h + 40 + r * 70, (w - 60) / 3 - 18, 36); } } ctx.restore();
      ctx.fillStyle = lin(ctx, 0, 820, 0, 1200, [[0, '#4b3f78'], [1, '#2a2456']]); ctx.fillRect(-600, 820, W + 1200, 600); ctx.fillStyle = rgba('#f3d3a0', .22); ctx.fillRect(-600, 846, W + 1200, 6);
      for (let i = 0; i < 6; i++) { ctx.strokeStyle = rgba('#fff2d8', .07); ctx.lineWidth = 2; ctx.beginPath(); for (let x = -400; x <= W + 400; x += 24) { const y = 760 + i * 16 + Math.sin(x * .02 + t * 2.4 + i) * 3; x === -400 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
      // the people: t-shirts (bare forearms) and one person in long sleeves (2.10: the sleeve slides up, the head lifts)
      const FOLK = [[250, 315, 1, .3], [500, 340, -1, .25], [1040, 325, -1, .35], [1300, 345, 1, .2], [1560, 320, -1, .3], [1810, 335, 1, .25]];
      for (const [x, h, dir, look] of FOLK) { K.other(ctx, x, GY, h, t, { pose: 'stand', dir, look: look + .1 * Math.sin(t * .6 + x), light: 1, rim: '#f6c98a' }); forearms(ctx, x, GY, h, t, { dir }); }
      const lookUp = smooth(span(t, tSummer - .2, tShort + .9)), sleeve = expoOut(span(t, tShort - .35, tShort + .45));
      K.other(ctx, PX, GY, PH, t, { pose: 'stand', dir: 1, look: lerp(-.05, 1, lookUp), lean: .02 * (1 - lookUp), light: 1, rim: '#ffd89a' });
      if (sleeve > 0) forearms(ctx, PX, GY, PH, t, { dir: 1, show: sleeve, hem: true });
      ctx.restore();
      // 2.09 the headline card drifts past and fades (screen space), NOT A HEADLINE
      const hc = span(t, t9 + .1, tHeadl + .9); if (hc > 0 && hc < 1) { const x = lerp(1680, 560, sineIO(hc)), a = Math.sin(Math.PI * hc) * (1 - .5 * span(hc, .6, 1));
        ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, 330); ctx.rotate(lerp(-.06, .04, hc)); ctx.fillStyle = rgba('#03050f', .3); ctx.fillRect(-286, -66, 580, 150); ctx.fillStyle = PAPER.lit; ctx.fillRect(-290, -72, 580, 150);
        ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(-260, -52, 520, 3); T(ctx, 'NEW PILL APPROVED', 0, 22, { size: 46, weight: 700, col: PAPER.ink, align: 'center', spacing: .04 }); ctx.fillStyle = rgba(PAPER.ink2, .4); for (let i = 0; i < 2; i++) ctx.fillRect(-260, 44 + i * 12, i ? 300 : 520, 4); ctx.restore(); }
      capsWords(ctx, t, [['NOT A', tHeadl - .25], ['HEADLINE', tHeadl]], 960, 800, 30, { out: span(t, t10 - .3, t10) });
    } };
  built.push(B);

  // ================================================================ C · 2.11–2.16 APRIL WREATH → PRIZE LATER → JUNE 28 VIAL → ONE PATIENT → SIX VIALS → −40 %
  const LS = { x: 1130, y0: 290, y1: 790 };   // the door's light strip of D (the 60 bar narrows into it)
  const C = { id: '2.11', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t11 = s.r('2.11'), t12 = s.r('2.12'), t13 = s.r('2.13'), t14 = s.r('2.14'), t15 = s.r('2.15'), t16 = s.r('2.16'), t17 = s.r('2.17');
      const tDisc = at(s, '2.11', 'discovery'), tRight = at(s, '2.11', 'right'), tPrize = at(s, '2.12', 'prize'), tLater = at(s, '2.12', 'later'), tJune = at(s, '2.13', 'June'), tReg = at(s, '2.13', 'regulator');
      const tVac = at(s, '2.13', 'vaccine'), tFor = at(s, '2.14', 'for that'), tAlone = at(s, '2.14', 'alone'), tOwn = at(s, '2.14', 'own tumor'), tNo = at(s, '2.15', 'No two'), tSame = at(s, '2.15', 'same');
      const tTrial = at(s, '2.16', 'trial'), tForty = at(s, '2.16', 'forty'), tPct = at(s, '2.16', 'percent'), tLess = at(s, '2.16', 'less likely');
      K.night(ctx, t, { glow: [960, 420, 1100, .42], snow: .45, seed: 61 });
      // the strip, big at first (2.11–2.13), then back to the top and away (2.14)
      const [k, cyS] = sKey(t, [[0, 1.7, 250], [t14 - .4, 1, 100, 1.0]]), sA = 1 - span(t, t15 - .6, t15);
      const act = lerp(3, 5, sineIO(span(t, tJune - .45, tJune + .2)));
      strip(ctx, t, { k, cy: cyS, active: act, a: sA, glow: bell(t, t11 + .1, t11 + 1.6) + bell(t, tJune - .2, tJune + 1.2) });
      // the wreath: arrives (out of the sun), rocks on the A tab; rolls off past DEC (beyond 2027) and away
      const [ax, ay] = tabXY(3, 1.7, 250), [dx] = tabXY(11, 1.7, 250), off = span(t, tPrize - .3, tLater + .5);
      const wx = off < .55 ? lerp(ax, dx + 150, sineIO(off / .55)) : dx + 150 + (off - .55) / .45 * 520, wy = off < .55 ? ay : ay + 600 * ((off - .55) / .45) ** 2;
      const rot = (wx - ax) / 52 + (1 - sineIO(span(t, s.a - .4, s.a + .8))) * 4 + Math.sin(t * 2) * .03 * (1 - off);
      if (off < 1) { ctx.save(); ctx.translate(wx, wy); ctx.rotate(rot); ctx.translate(-wx, -wy); Q.laurel(ctx, wx, wy, 52, 1, t, { glow: 1 - off }); ctx.restore(); }
      capsWords(ctx, t, [["CLARK'S DISCOVERY", tDisc], ["· IF HE'S RIGHT", tRight, 1]], 960, 560, 30, { out: span(t, t12 - .35, t12 - .05) });
      capsWords(ctx, t, [['THE PRIZE', tPrize], ['· LATER', tLater, 1]], 960, 560, 30, { out: span(t, t13 - .4, t13 - .1) });
      // June 28: the day box drops out of the J tab; the vial rises; it moves right (2.14) and is cloned (2.15)
      const [jx, jy] = tabXY(5, k, cyS), db = back(clamp(span(t, tJune - .05, tJune + .45))) * (1 - span(t, t14 - .3, t14 + .3));
      if (db > 0) { const by = lerp(jy, jy + 120, db); ctx.save(); ctx.globalAlpha *= clamp(db * 2); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(jx - 40, by - 38, 80, 80, 6); ctx.fill(); ctx.fillStyle = GOLD.mark; ctx.fillRect(jx - 40, by - 38, 80, 12); T(ctx, '28', jx, by + 30, { size: 46, serif: true, col: PAPER.ink, align: 'center' }); ctx.restore(); }
      const vu = expoOut(span(t, tVac - .55, tVac + .35)), vmv = quartIO(span(t, t14 - .2, t14 + .7)), clone = span(t, tNo - .3, tNo + .9), vOut = span(t, t16 - .2, t16 + .55);
      const SLOT = (i) => 585 + i * 150, vx = lerp(lerp(960, 1290, vmv), SLOT(4), quartIO(span(clone, 0, .5))), vy = lerp(1300, 700, vu), vh = lerp(300, lerp(330, 240, quartIO(span(clone, 0, .5))), vmv);
      const patIn = span(t, tOwn - .2, tAlone + .2);
      if (vu > 0 && vOut < 1) {
        for (let i = 0; i < 6; i++) { if (i === 4) continue; const c = expoOut(span(clone, .25 + Math.abs(i - 4) * .08, .75 + Math.abs(i - 4) * .08)); if (c <= 0) continue; vial(ctx, lerp(vx, SLOT(i), c), vy, vh, { seed: 400 + i * 17, pat: c, a: (1 - vOut) }); }
        vial(ctx, vx, vy, vh, { seed: 404, pat: patIn, a: 1 - vOut }); }
      capsWords(ctx, t, [['JUNE 28', tJune, 1], ['· FDA', tReg], ['· SKIN-CANCER VACCINE', tVac]], 960, 806, 28, { out: span(t, t14 - .35, t14 - .05) });
      // 2.14 one patient; a sample of the tumour; its pattern flows into the vial
      const pa = span(t, t14 - .1, t14 + .7) * (1 - span(t, t15 - .3, t15 + .2));
      if (pa > 0) { ctx.save(); ctx.globalAlpha *= pa; K.other(ctx, 520, 860, 380, t, { pose: 'stand', dir: 1, rim: P.halo0, look: .1 }); ctx.restore();
        const sx = 820, sy = 560, sm = expoOut(span(t, t14 + .2, t14 + .9)); ctx.save(); ctx.globalAlpha *= pa * sm; ctx.fillStyle = rgba('#cfe3ff', .1); ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(sx, sy + 26, 90, 22, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
        cells(ctx, sx, sy, 62 * sm, 77, t, { n: 16, a: pa * sm });
        const fl = span(t, tOwn - .3, tAlone + .1); if (fl > 0) { const R0 = prng(404); for (let i = 0; i < 26; i++) { const ph = ((i / 26) + (t - tOwn) * .7) % 1; if (ph > fl * 1.2) continue; const x0 = sx, y0 = sy - 20, x2 = vx, y2 = vy - vh * .5, mxp = (x0 + x2) / 2, myp = Math.min(y0, y2) - 140, q = ph;
          const px = (1 - q) * (1 - q) * x0 + 2 * (1 - q) * q * mxp + q * q * x2, py = (1 - q) * (1 - q) * y0 + 2 * (1 - q) * q * myp + q * q * y2; ctx.fillStyle = rgba(i % 3 ? '#fff6d6' : PAPER.lit, .85 * pa * Math.sin(Math.PI * q)); ctx.beginPath(); ctx.arc(px, py, 3 + (i % 4), 0, 7); ctx.fill(); } } }
      capsWords(ctx, t, [['FOR THAT PATIENT', tFor], ['ALONE', tAlone, 1]], 960, 806, 28, { out: span(t, t15 - .35, t15 - .05) });
      capsWords(ctx, t, [['NO TWO', tNo], ['THE SAME', tSame, 1]], 960, 806, 28, { out: span(t, t16 - .35, t16 - .05) });
      // 2.16 risk bars (one axis, baseline): WITHOUT 100 · WITH THE VACCINE 100 → 60 · −40 % (the 60 bar becomes the door's light strip)
      const BB = 760, U = 3.8, gb = expoOut(span(t, tTrial - .3, tTrial + .6)), dn = quartIO(span(t, tForty - .1, tForty + .7)), toDoor = quartIO(span(t, t17 - .75, t17 - .02)), bA = 1 - span(t, t17 - .7, t17 - .3);
      if (gb > 0) {
        const hL = 100 * U * gb, hR = lerp(100, 60, dn) * U * gb;
        ctx.save(); ctx.globalAlpha *= bA; ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(660, BB, 600, 2);
        ctx.fillStyle = lin(ctx, 0, BB - hL, 0, BB, [[0, STEEL.lit], [1, STEEL.deep]]); ctx.beginPath(); ctx.roundRect(740, BB - hL, 130, hL, [8, 8, 0, 0]); ctx.fill();
        T(ctx, '100', 805, BB - hL - 18, { size: 44, serif: true, col: P.cream, align: 'center', a: gb });
        T(ctx, String(Math.round(lerp(100, 60, dn))), 1120, BB - hR - 18, { size: 44, serif: true, col: P.cream, align: 'center', a: gb });
        caps(ctx, 'WITHOUT', 805 - capsW('WITHOUT', 20) / 2, BB + 38, gb, { size: 20, col: P.cream }); caps(ctx, 'WITH THE VACCINE', 1120 - capsW('WITH THE VACCINE', 20) / 2, BB + 38, gb, { size: 20, col: P.cream });
        const br = span(t, tPct - .2, tPct + .3); if (br > 0) { ctx.strokeStyle = rgba(GOLD.mark, .9 * br); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1200, BB - 100 * U); ctx.lineTo(1214, BB - 100 * U); ctx.lineTo(1214, BB - 60 * U); ctx.lineTo(1200, BB - 60 * U); ctx.stroke(); ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(870, BB - 100 * U); ctx.lineTo(1190, BB - 100 * U); ctx.stroke(); ctx.setLineDash([]);
          T(ctx, '−40 %', 1236, BB - 80 * U + 20, { size: 64, serif: true, col: GOLD.lit, a: br }); }
        ctx.restore();
        caps(ctx, 'RISK · CANCER BACK OR DEATH', 960 - capsW('RISK · CANCER BACK OR DEATH', 18) / 2, 262, gb * bA, { size: 18, col: INK.sub });
        // the gold 60 bar (right) narrows into a strip of warm light: the door of the waiting room (D)
        const x0 = lerp(1055, LS.x - 5, toDoor), w0 = lerp(130, 10, toDoor), top = lerp(BB - hR, LS.y0, toDoor), bot = lerp(BB, LS.y1, toDoor);
        ctx.fillStyle = lin(ctx, 0, top, 0, bot, [[0, mixHex(GOLD.lit, '#ffe2b0', toDoor)], [1, mixHex(GOLD.shade, '#f3b86a', toDoor)]]); ctx.beginPath(); ctx.roundRect(x0, top, w0, bot - top, [8 * (1 - toDoor), 8 * (1 - toDoor), 0, 0]); ctx.fill();
        if (toDoor > 0) Q.glowDot(ctx, LS.x, (LS.y0 + LS.y1) / 2, 260, .35 * toDoor, '#f3b86a', '#fff2d8');
      }
      capsWords(ctx, t, [['ABOUT 40 %', tForty], ['LESS LIKELY', tLess, 1]], 960, 200, 30, { out: span(t, t17 - .8, t17 - .45) });
    } };
  built.push(C);


  // ================================================================ D · 2.17–2.18 THE WAITING ROOM → THE SCAN (five targets ring gold)
  const TG = (() => { const cl = cells({ save() {}, restore() {} }, 960, 520, 230, 99, 0, { n: 64, a: 0 }); const big = cl.map((c, i) => [c, i]).filter(([c]) => c[2] > 32).sort((p, q) => p[0][0] - q[0][0]); const pick = [.08, .3, .5, .7, .92].map((f) => big[Math.min(big.length - 1, Math.floor(f * big.length))][1]); return { cl, pick }; })();
  const D = { id: '2.17', out: { k: 'fn', lead: .35, dur: 1.15, fn: Q.irisAt({ a: [TG.cl[TG.pick[2]][0], TG.cl[TG.pick[2]][1]], b: [720, 214], r0: 40, k0: .3, pushA: .5 }) },
    draw(ctx, t, s) {
      const t17 = s.r('2.17'), t18 = s.r('2.18'), t19 = s.r('2.19'), tScan = at(s, '2.17', 'scan'), tVac = at(s, '2.18', 'vaccine'), tMaker = at(s, '2.18', 'maker'), tPicks = at(s, '2.18', 'picks');
      K.night(ctx, t, { glow: [960, 420, 1100, .42], snow: .45 * (1 - span(t, t17, t17 + .8)), seed: 61 });
      const room = smooth(span(t, t17 - .05, t17 + 1.1)) * (1 - smooth(span(t, t18 - .3, t18 + .5))), push = 1 + .07 * sineIO(span(t, t17, t18 + .3));
      ctx.save(); zoomAt(ctx, push, LS.x - 100, 560);
      if (room > 0) { ctx.save(); ctx.globalAlpha *= room;
        ctx.fillStyle = lin(ctx, 0, 0, 0, LS.y1, [[0, '#101836'], [1, '#1b2550']]); ctx.fillRect(-200, -200, W + 400, LS.y1 + 200); ctx.fillStyle = lin(ctx, 0, LS.y1, 0, 1200, [[0, '#18204a'], [1, '#0b1030']]); ctx.fillRect(-200, LS.y1, W + 400, 600);
        const br = .8 + .2 * Math.sin(t * 1.3); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, LS.x, LS.y1, LS.x - 700, 1080, [[0, rgba('#f3b86a', .22 * br)], [1, rgba('#f3b86a', 0)]]); ctx.beginPath(); ctx.moveTo(LS.x - 4, LS.y1); ctx.lineTo(LS.x + 6, LS.y1); ctx.lineTo(LS.x - 380, 1100); ctx.lineTo(LS.x - 900, 1100); ctx.closePath(); ctx.fill(); ctx.restore();
        ctx.fillStyle = '#0c1230'; ctx.fillRect(LS.x + 5, LS.y0, 200, LS.y1 - LS.y0); ctx.strokeStyle = '#2b3670'; ctx.lineWidth = 10; ctx.strokeRect(LS.x - 12, LS.y0 - 10, 230, LS.y1 - LS.y0 + 10);
        ctx.fillStyle = rgba(P.halo0, .5); ctx.beginPath(); ctx.arc(LS.x + 30, 560, 6, 0, 7); ctx.fill();
        ctx.fillStyle = '#070a1c'; ctx.beginPath(); ctx.roundRect(LS.x + 40, LS.y0 - 78, 130, 54, 6); ctx.fill(); ctx.strokeStyle = '#2b3670'; ctx.lineWidth = 3; ctx.stroke();
        T(ctx, Math.floor(t - t17) % 6 < 3 ? '27' : '28', LS.x + 105, LS.y0 - 38, { size: 34, weight: 700, col: '#f3b86a', align: 'center', a: .9 }); ctx.restore();
        for (let i = 0; i < 5; i++) { const x = 330 + i * 150, ca = room * span(t, t17 + .15 + (LS.x - x) / 1130 * .7, t17 + .75 + (LS.x - x) / 1130 * .7); chair(ctx, x, LS.y1, 300, ca); if (i === 2) seated(ctx, x - 6, LS.y1, 300, t, { dir: 1, a: ca, rim: '#f3b86a' }); }
      }
      ctx.restore();
      // the light strip: the door gap (warm) → detaches as a cyan scan line from the disc, sweeps the tumour pattern
      const det = quartIO(span(t, t18 - .1, t18 + .7)), sweep = sineIO(span(t, tVac + .1, tPicks - .3)), lx = lerp(lerp(LS.x, 700, det), 1225, sweep), y0 = lerp(LS.y0, 250, det), y1 = lerp(LS.y1, 790, det), sOut = span(t, t19 - .9, t19 - .4);
      const col = mixHex('#ffe2b0', CYAN.core, det), wS = lerp(10, 4, det);
      ctx.save(); ctx.globalAlpha *= 1 - sOut; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(col, .95); ctx.fillRect(lx - wS / 2, y0, wS, y1 - y0); Q.glowDot(ctx, lx, (y0 + y1) / 2, 240, .3, det > .5 ? CYAN.body : '#f3b86a', '#fff2d8'); ctx.restore();
      const dA = span(t, t18 + .1, t18 + .7) * (1 - sOut); if (dA > 0) { Q.rings(ctx, lx, 226, 32, 100, 4, t, { col: CYAN.body, a: .4 * dA }); K.machine(ctx, lx, 226, 28, t, { pupil: false, think: .8, a: dA }); }
      const cA = span(t, t18 + .1, t18 + .9);
      if (cA > 0) { const cl = cells(ctx, 960, 520, 230, 99, t, { n: 64, a: cA });
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [cx, cy, rr] of cl) { const lit = span(lx - cx, -10, 30) * cA * (1 - .6 * span(lx - cx, 60, 400)); if (lit <= 0) continue; ctx.fillStyle = rgba(CYAN.body, .22 * lit); ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.fill(); } ctx.restore();
        TG.pick.forEach((ci, i) => { const [cx, cy, rr] = cl[ci], u = span(t, tPicks - .1 + i * .14, tPicks + .3 + i * .14); if (u <= 0) return; ctx.save(); ctx.strokeStyle = GOLD.mark; ctx.lineWidth = 4; ctx.shadowColor = rgba(GOLD.mark, (.8) * ctx.globalAlpha); ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(cx, cy, rr + 14, -1.6, -1.6 + 6.3 * expoOut(u)); ctx.stroke(); ctx.restore(); }); }
      caps(ctx, 'A.I. PICKS THE TARGETS', 960 - capsW('A.I. PICKS THE TARGETS', 30) / 2, 780, span(t, tPicks - .15, tPicks + .3) * (1 - span(t, t19 - .6, t19 - .3)), { size: 30, col: P.cream });
      caps(ctx, 'SAYS ITS MAKER', 960 - capsW('SAYS ITS MAKER', 20) / 2, 818, span(t, tPicks + .35, tPicks + .8) * (1 - span(t, t19 - .6, t19 - .3)), { size: 20, col: INK.sub });
    } };
  built.push(D);

  // ================================================================ E · 2.19–2.23 KAPLAN · TEN CARDS · 9 / 10 · ONE STACK 2027 · THE NEWS TICKER · THE PHOTO
  const LAMP = { x: 720, y: 214 }, CXS = [1060, 1210, 1360, 1510, 1660], CYS = [330, 530], CW = 120, CHh = 156, STK2 = { x: 1360, y: 430 };
  const F0 = { x: 960 - 49.5, y: 720 - 49.5, s: 45 };   // the first hour tile of F (the photo frame shrinks into it)
  const HEADS = ['NEW ANTIBIOTIC', 'EARLY CANCER SIGN', 'STRONGER BATTERY', 'NEW MATERIAL'];
  const E = { id: '2.19', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t19 = s.r('2.19'), t20 = s.r('2.20'), t21 = s.r('2.21'), t22 = s.r('2.22'), t23 = s.r('2.23'), t24 = s.r('2.24');
      const tJared = at(s, '2.19', 'Jared'), tCo = at(s, '2.19', 'co-founders'), tMost = at(s, '2.19', 'most important'), tSci = at(s, '2.19', 'scientific'), tAll = at(s, '2.20', 'all'), tSingle = at(s, '2.21', 'single');
      const tListen = at(s, '2.22', 'listen'), tMach = at(s, '2.22', 'machine'), tPeople = at(s, '2.23', 'people');
      const scene = 1 - smooth(span(t, t21 + .5, t22 + .2));
      const sh0 = quartIO(span(t, t24 - .72, t24 - .03));   // the ground glides into F's ground while the photo shrinks into F's first tile (seamless cut)
      K.night(ctx, t, { glow: [lerp(LAMP.x, 960, sh0), lerp(LAMP.y + 300, 470, sh0), lerp(900, 1100, sh0), lerp(.3 + .15 * scene, .42, sh0)], snow: lerp(.3, .45, sh0), seed: 71, warm: .35 * scene });
      // the lab lamp, its cone, Kaplan's silhouette (no face), the name
      if (scene > 0) { ctx.save(); ctx.globalAlpha *= scene;
        ctx.strokeStyle = '#2a3366'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(LAMP.x, -20); ctx.lineTo(LAMP.x, LAMP.y - 50); ctx.stroke();
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, LAMP.y, 0, 880, [[0, rgba(P.halo0, .3)], [1, rgba(P.halo0, 0)]]); ctx.beginPath(); ctx.moveTo(LAMP.x - 60, LAMP.y); ctx.lineTo(LAMP.x + 60, LAMP.y); ctx.lineTo(LAMP.x + 330, 880); ctx.lineTo(LAMP.x - 330, 880); ctx.closePath(); ctx.fill(); ctx.restore();
        Q.glowDot(ctx, LAMP.x, LAMP.y + 6, 140, .55, P.halo0); ctx.fillStyle = '#2a3366'; ctx.beginPath(); ctx.moveTo(LAMP.x - 34, LAMP.y - 52); ctx.lineTo(LAMP.x + 34, LAMP.y - 52); ctx.lineTo(LAMP.x + 70, LAMP.y); ctx.lineTo(LAMP.x - 70, LAMP.y); ctx.closePath(); ctx.fill();
        ctx.fillStyle = rgba(P.halo0, .18); ctx.beginPath(); ctx.ellipse(LAMP.x, 872, 300, 30, 0, 0, 7); ctx.fill();
        K.other(ctx, LAMP.x, 870, 420, t, { pose: 'hold', dir: 1, rim: P.halo0, look: .12 }); ctx.restore();
        const nu = span(t, tJared - .1, tJared + .6) * scene; if (nu > 0) { big(ctx, 'Jared Kaplan', 120, 700, 64, nu); caps(ctx, 'CO-FOUNDER, ANTHROPIC', 124, 744, span(t, tCo - .2, tCo + .4) * scene, { size: 20, col: GOLD.lit }); } }
      // ten discovery cards deal out of his hands (2.19), nine get a cyan corner (2.20), all slide into one stack 2027 (2.21)
      const st = quartIO(span(t, tSingle - .45, tSingle + .45)), flat = quartIO(span(t, t22 - .2, t22 + .55)), open = quartIO(span(t, t23 - .2, t23 + .55)), shrink = quartIO(span(t, t24 - .72, t24 - .03));
      caps(ctx, '2027 · MOST IMPORTANT DISCOVERIES', CXS[2] - capsW('2027 · MOST IMPORTANT DISCOVERIES', 18) / 2, 222, span(t, tMost - .1, tMost + .4) * (1 - span(t, t21 - .2, t21 + .2)), { size: 18, col: INK.sub });
      if (flat <= 0) for (let i = 9; i >= 0; i--) { const c = i % 5, r = Math.floor(i / 5), du = expoOut(span(t, tSci - .2 + i * .07, tSci + .4 + i * .07)); if (du <= 0) continue;
        const sx = lerp(LAMP.x + 80, CXS[c], du), sy = lerp(600, CYS[r], du) - Math.sin(Math.PI * du) * 120, gx = lerp(sx, STK2.x + (i - 5) * 1.5, st), gy = lerp(sy, STK2.y + (i - 5) * 2.5, st) - Math.sin(Math.PI * st) * 40 * ((i % 3) - 1);
        dCard(ctx, gx, gy, CW, CHh, i, t, { rot: lerp((i - 5) * .2 * (1 - du), (i - 5) * .006, st) + Math.sin(t * .8 + i) * .012 * (1 - st), mark: i === 7 ? 0 : span(t, t20 - .05 + i * .07, t20 + .25 + i * .07), s: lerp(.6, 1, du) }); }
      const ctr = span(t, tAll - .3, tAll + .2) * (1 - span(t, t21 - .2, t21 + .1)); if (ctr > 0) T(ctx, `${Math.round(lerp(0, 9, span(t, t20 - .05, t20 + .7)))} / 10`, CXS[2], 712, { size: 60, serif: true, col: P.cream, align: 'center', a: ctr });
      caps(ctx, 'ALMOST ALL', CXS[2] - capsW('ALMOST ALL', 28) / 2, 770, span(t, tAll - .15, tAll + .3) * (1 - span(t, t21 - .2, t21 + .1)), { size: 28, col: GOLD.lit });
      const tab = span(t, tSingle - .1, tSingle + .4) * (1 - flat); if (tab > 0) { ctx.save(); ctx.globalAlpha *= tab; ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.roundRect(STK2.x - 52, STK2.y + CHh / 2 + 16, 104, 40, 6); ctx.fill(); T(ctx, '2027', STK2.x, STK2.y + CHh / 2 + 46, { size: 30, serif: true, col: PAPER.ink, align: 'center' }); ctx.restore(); }
      capsWords(ctx, t, [['IN A', tSingle - .2], ['SINGLE YEAR', tSingle, 1]], CXS[2], 770, 28, { out: span(t, t22 - .3, t22) });
      // 2.22 the stack flattens into a news ticker; between the words a small cyan disc glyph lights (2.23: it opens into its photo)
      if (flat > 0) {   // at shrink = 1 this is exactly F's first hour tile (E's last frames must still show it)
        let bx0 = lerp(STK2.x - CW / 2, -20, flat), bx1 = lerp(STK2.x + CW / 2, W + 20, flat), by0 = lerp(STK2.y - CHh / 2, lerp(520, 290, open), flat), by1 = lerp(STK2.y + CHh / 2, lerp(620, 750, open), flat);
        if (open > 0) { bx0 = lerp(bx0, 520, open); bx1 = lerp(bx1, 1400, open); }
        if (shrink > 0) { bx0 = lerp(bx0, F0.x, shrink); bx1 = lerp(bx1, F0.x + F0.s, shrink); by0 = lerp(by0, F0.y, shrink); by1 = lerp(by1, F0.y + F0.s, shrink); }
        ctx.save(); ctx.fillStyle = mixHex(mixHex(PAPER.body, '#0b1236', span(flat, 0, .6)), PAPER.body, shrink); ctx.beginPath(); ctx.roundRect(bx0, by0, bx1 - bx0, by1 - by0, (6 * (1 - flat) + 4 * open) * (1 - shrink)); ctx.fill(); ctx.clip();
        const tk = 1 - open; if (tk > 0) { ctx.save(); ctx.globalAlpha *= tk * span(flat, .5, 1); let x = 1600 - (t - t22) * 190, yy = (by0 + by1) / 2 + 12; const lit = (j) => span(t, tListen - .2 + j * .18, tListen + .2 + j * .18) + .4 * bell(t, tMach - .2, tMach + .8);
          for (let rep = 0; rep < 3; rep++) HEADS.forEach((hd, j) => { caps(ctx, 'SCIENTISTS', x, yy, 1, { size: 32, col: P.cream, spacing: .12 }); x += capsW('SCIENTISTS', 32, .12) + 22; const L = clamp(lit(j + rep * 4) * span(x, 200, 420) * (1 - span(x, 1580, 1800)));
            ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(STEEL.lit, .5 * (1 - L)); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x + 14, yy - 12, 11, 0, 7); ctx.stroke(); if (L > 0) { Q.glowDot(ctx, x + 14, yy - 12, 50, .6 * L, CYAN.body, CYAN.core); ctx.fillStyle = rgba(CYAN.core, L); ctx.beginPath(); ctx.arc(x + 14, yy - 12, 9, 0, 7); ctx.fill(); } ctx.restore();
            x += 50; caps(ctx, 'FIND ' + hd, x, yy, 1, { size: 32, col: P.cream, spacing: .12 }); x += capsW('FIND ' + hd, 32, .12) + 40; ctx.fillStyle = GOLD.mark; ctx.beginPath(); ctx.arc(x, yy - 12, 5, 0, 7); ctx.fill(); x += 40; });
          ctx.restore(); ctx.fillStyle = rgba(P.cream, .5 * tk); ctx.fillRect(bx0, by0, bx1 - bx0, 2); ctx.fillRect(bx0, by1 - 2, bx1 - bx0, 2); }
        if (open > 0) { ctx.save(); ctx.globalAlpha *= open * (1 - shrink); ctx.fillStyle = lin(ctx, 0, 290, 0, 750, [[0, '#1d2a5c'], [1, '#2c2a5a']]); ctx.fillRect(520, 290, 880, 460);
          Q.glowDot(ctx, 1210, 470, 260, .45, CYAN.body, CYAN.core); ctx.fillStyle = '#141b44'; ctx.fillRect(560, 610, 800, 26); ctx.fillRect(600, 636, 18, 120); ctx.fillRect(1300, 636, 18, 120);
          for (const [fx, fh] of [[700, 60], [760, 44], [1060, 54]]) { ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(fx - 8, 610 - fh); ctx.lineTo(fx - 8, 610 - fh * .45); ctx.lineTo(fx - 20, 608); ctx.lineTo(fx + 20, 608); ctx.lineTo(fx + 8, 610 - fh * .45); ctx.lineTo(fx + 8, 610 - fh); ctx.stroke(); }
          K.other(ctx, 830, 760, 250, t, { pose: 'point', dir: 1, rim: P.halo0 }); K.other(ctx, 980, 760, 240, t, { pose: 'hold', dir: -1, rim: P.halo0 });
          Q.rings(ctx, 1210, 470, 44, 130, 4, t, { col: CYAN.body, a: .4 }); K.machine(ctx, 1210, 470, 40, t, { pupil: false, think: .5 }); ctx.restore();
          ctx.strokeStyle = rgba(P.cream, .85 * open * (1 - shrink)); ctx.lineWidth = 6; ctx.strokeRect(bx0 + 3, by0 + 3, bx1 - bx0 - 6, by1 - by0 - 6); }
        ctx.restore();
      }
      // the headline above the ticker: at "machine" the sentence opens and the disc sits between its words
      const hA = span(t, t22 + .25, t22 + .85) * (1 - span(t, t23 - .3, t23 + .05)) * (1 - shrink);
      if (hA > 0) { const sp = sineIO(span(t, tMach - .4, tMach + .3)), sz = 56, h1 = 'SCIENTISTS', h2 = 'FIND NEW ANTIBIOTIC', w1 = capsW(h1, sz, .06), w2 = capsW(h2, sz, .06), gap = 26 + 150 * sp, x0 = 960 - (w1 + gap + w2) / 2, hy = 430;
        ctx.save(); ctx.globalAlpha *= hA; caps(ctx, 'IN THE NEWS', 960 - capsW('IN THE NEWS', 18) / 2, hy - 92, 1, { size: 18, col: INK.sub });
        caps(ctx, h1, x0, hy, 1, { size: sz, col: P.cream, spacing: .06 }); caps(ctx, h2, x0 + w1 + gap, hy, 1, { size: sz, col: P.cream, spacing: .06 });
        if (sp > 0) { const gx = x0 + w1 + gap / 2, gy = hy - sz * .36; Q.rings(ctx, gx, gy, 14, 64 * sp, 3, t, { col: CYAN.body, a: .4 * sp }); K.machine(ctx, gx, gy, 26 * sp, t, { pupil: false, think: .6, a: sp }); }
        ctx.restore(); }
      capsWords(ctx, t, [['LISTEN FOR', tListen], ['THE MACHINE', tMach, 1]], 960, 712, 30, { out: span(t, t23 - .4, t23 - .1) });
      capsWords(ctx, t, [['STILL', tPeople - .3], ['PEOPLE IN IT', tPeople, 1]], 960, 812, 30, { out: span(t, t24 - .75, t24 - .45) });
    } };
  built.push(E);

  // ================================================================ F · 2.24–2.28 HOUR TILES AGAIN · JULY · ×10 → ≈ 5 WEEKS (200) · DASHED · THE PACE LINE
  const TPp = 36, TSs = 30, W1 = 72, H1 = 180, G1 = 14, W2 = 5 * W1 + 4 * G1, H2 = 2 * H1 + G1, G2 = 30, FB = { x: 960, y: 720 };
  const O2 = Array.from({ length: 10 }, (_, j) => [((j % 5) - 2) * (W1 + G1), -Math.floor(j / 5) * (H1 + G1)]);
  const tXY = (k) => [-TPp + (k % 2) * TPp + (TPp - TSs) / 2, -(Math.floor(k / 2) + 1) * TPp + (TPp - TSs) / 2];
  const FOLD = { x: 1120, y: 640, w: 230, h: 160 };   // the project folder on the desk (G)
  const F = { id: '2.24', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t24 = s.r('2.24'), t25 = s.r('2.25'), t26 = s.r('2.26'), t27 = s.r('2.27'), t28 = s.r('2.28'), t29 = s.r('2.29');
      const tBig = at(s, '2.24', 'big'), tJob = at(s, '2.24', 'job'), tOwn = at(s, '2.24', 'own'), tSum = at(s, '2.24', 'summer'), tJuly = at(s, '2.25', 'July'), tTen = at(s, '2.26', 'tenfold'), tFive = at(s, '2.26', 'five weeks');
      const tPers = at(s, '2.26', "person's"), tProm = at(s, '2.27', 'promised'), tPace = at(s, '2.28', 'pace leads'), tSimply = at(s, '2.28', 'simply');
      K.night(ctx, t, { glow: [960, 470, 1100, .42], snow: .45, seed: 71 });   // seed = E's: the stars run on through the E→F cut
      const c1 = sineIO(span(t, tTen - .1, tTen + 1.1)), c2 = sineIO(span(t, tFive - .3, tFive + .9)), z = 1.5 * Math.pow(.74 / 1.5, c1) * Math.pow(.6 / .74, c2);
      const bob = Math.sin(t * 1.3) * 4 * span(t, t24, t24 + 1.2), S = (wx, wy) => [FB.x + wx * z, FB.y + bob + wy * z], ts = TSs * z, toF = quartIO(span(t, t29 - .66, t29 - .02)), fOut = 1 - span(t, t29 - .6, t29 - .2);
      // the disc carries the stack (rises from below at the start)
      const dU = 1 - Math.pow(1 - span(t, t24, t24 + .85), 4), rD = 40 * Math.pow(z / 1.5, .35); if (dU > 0) { const dy = lerp(1480, FB.y + bob + rD + 8, dU); /* enters from below the frame edge: no glow on the cut frame */ ctx.save(); ctx.globalAlpha *= fOut; Q.glowDot(ctx, FB.x, dy - rD, 240, .3, CYAN.body, CYAN.core); Q.rings(ctx, FB.x, dy, rD * 1.15, rD * 2.7, 4, t, { col: CYAN.body, a: .32 }); K.machine(ctx, FB.x, dy, rD, t, { pupil: false, think: .5 }); ctx.restore(); }
      // the stack: 10 (2.24) → ×10 (2.26) → ×2 = 200 tiles ≈ 5 weeks; 2.27 it turns dashed
      const p1 = (k) => (k === 0 ? 1 : expoOut(span(t, tJob - .1 + k * .06, tJob + .4 + k * .06))), p2 = (j) => (j === 2 ? 1 : expoOut(span(t, tTen + .05 + Math.abs(j - 2) * .05 + Math.floor(j / 5) * .1, tTen + .6 + Math.abs(j - 2) * .05 + Math.floor(j / 5) * .1)));
      const p3 = expoOut(span(t, tFive - .2, tFive + .45)), dash = (row) => span(t, tProm - .5 + (1 - row) * .5, tProm + (1 - row) * .5);
      if (toF < 1) { ctx.save(); ctx.globalAlpha *= 1 - span(toF, 0, .4);
        for (const m of [1, 0]) { const q3 = m === 0 ? 1 : p3; if (q3 <= 0) continue; const oy3 = -(H2 + G2) * q3 * m;
          for (const j of [0, 1, 3, 4, 5, 6, 7, 8, 9, 2]) { const q2 = p2(j); if (q2 <= 0) continue; const ox = O2[j][0] * q2, oy = O2[j][1] * q2 + oy3;
            for (let k = 0; k < 10; k++) { const q1 = m === 0 && j === 2 ? p1(k) : 1; if (q1 <= 0) continue; const [tx, ty] = tXY(k), [sx0, sy0] = S(ox + tXY(0)[0], oy + tXY(0)[1]), [sx1, sy1] = S(ox + tx, oy + ty), sx = lerp(sx0, sx1, q1), sy = lerp(sy0, sy1, q1);
              const row = clamp(-(sy - FB.y) / 520), dk = dash(row); if (dk < 1) { ctx.fillStyle = ((m * 13 + j * 7 + k * 3) % 11) ? PAPER.body : PAPER.lit; ctx.globalAlpha *= 1 - dk; ctx.fillRect(sx, sy, ts, ts); ctx.globalAlpha /= Math.max(.001, 1 - dk); }
              if (dk > 0) { ctx.strokeStyle = rgba(P.cream, .55 * dk); ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5; ctx.strokeRect(sx + .5, sy + .5, ts - 1, ts - 1); ctx.setLineDash([]); } } } }
        ctx.restore(); }
      // the dashed top (the unknown) above the first stack
      const dt = span(t, tBig - .2, tBig + .5) * (1 - span(t, tTen - .3, tTen + .2)); if (dt > 0) { const [ax, ay] = S(-W1 / 2 - 4, -H1 - 260), [bx, by] = S(W1 / 2 + 4, -H1 - 8); ctx.save(); ctx.strokeStyle = rgba(P.cream, .6 * dt); ctx.setLineDash([8, 7]); ctx.lineDashOffset = -t * 12; ctx.lineWidth = 2; ctx.strokeRect(ax, ay, bx - ax, by - ay); ctx.restore(); T(ctx, '?', FB.x, ay + 120 * z / 1.5, { size: 54, serif: true, col: P.cream, align: 'center', a: .7 * dt }); }
      capsWords(ctx, t, [['HOW BIG A JOB', tBig], ['· ALONE', tOwn], ['· BY SUMMER?', tSum, 1]], 960, 210, 28, { out: span(t, t25 - .3, t25) });
      // 2.25 July: a tile flies from the stack top to the J tab; the strip (top) lights J
      const sU = span(t, t25 - .7, t25 - .2) * fOut, fly = span(t, t25 - .45, t25 + .05);
      strip(ctx, t, { active: 6, a: sU, glow: bell(t, tJuly - .1, tJuly + 1.3) });
      if (fly > 0 && fly < 1) { const [sx, sy] = S(tXY(9)[0], tXY(9)[1]), [jx, jy] = tabXY(6), e = expoOut(fly); ctx.fillStyle = PAPER.lit; const X = lerp(sx, jx - 10, e), Y = lerp(sy, jy + 20, e) - Math.sin(Math.PI * e) * 120, ss = lerp(ts, 18, e); ctx.fillRect(X, Y, ss, ss); }
      // labels: ≈ 5 WEEKS OF A PERSON'S WORK (200 tiles = 200 hours)
      const lA = fOut * (1 - span(t, t28 - .1, t28 + .3) * .0), xR = 770;
      const l1 = span(t, tFive - .1, tFive + .35) * lA; if (l1 > 0) { const k = back(clamp(l1 * 1.2)); ctx.save(); ctx.translate(xR, 470); ctx.scale(.7 + .3 * k, .7 + .3 * k); T(ctx, '≈ 5 WEEKS', 0, 0, { size: 84, serif: true, col: GOLD.lit, align: 'right', a: clamp(l1 * 2) }); ctx.restore(); }
      const l2 = span(t, tPers - .1, tPers + .35) * lA; if (l2 > 0) { caps(ctx, "OF A PERSON'S WORK", xR - capsW("OF A PERSON'S WORK", 24), 518, l2, { size: 24, col: P.cream }); caps(ctx, '≈ 200 HOURS', xR - capsW('≈ 200 HOURS', 18), 552, l2, { size: 18, col: INK.sub }); }
      capsWords(ctx, t, [['NOBODY HAS', tProm - .3], ['PROMISED THIS', tProm, 1]], 960, 210, 28, { out: span(t, t28 - .3, t28) });
      // 2.28 the measured years (small stacks) and a dashed pace line up to the July stack
      const pl = span(t, tSimply - .2, tPace + .2) * fOut, ms = expoOut(span(t, t28 - .2, t28 + .5)) * fOut;
      if (ms > 0) { const base = FB.y + bob; for (const [x, n, lab] of [[470, 2, '2025'], [610, 20, '2026']]) { hourTiles(ctx, x, base, n, ts, ms); caps(ctx, lab, x - capsW(lab, 18) / 2, base + 40, ms, { size: 18, col: INK.sub }); }
        caps(ctx, 'JULY 2027', FB.x + 64, base + 30, ms * (1 - span(toF, 0, .3)), { size: 18, col: GOLD.lit });
        if (pl > 0) { const [, topY] = S(0, -2 * H2 - G2), pts = [[470, base - ts - 4], [610, base - 2 * (ts + 6) * 1.0 - 70], [FB.x, topY - 6]]; ctx.save(); ctx.strokeStyle = rgba(GOLD.mark, .9); ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath();
          const N = 40, m = Math.round(N * pl); for (let i = 0; i <= m; i++) { const u = i / N, x = lerp(pts[0][0], pts[2][0], u), y = lerp(pts[0][1], pts[2][1], Math.pow(u, 3.2)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); } }
      capsWords(ctx, t, [['WHERE THE', tPace - .4], ['PACE LEADS', tPace, 1]], 960, 210, 28, { out: 1 - fOut });
      // carrier: the dashed outline of the 5-week stack becomes the project folder on the desk (G)
      if (toF > 0) { const [ax, ay] = S(-W2 / 2, -2 * H2 - G2), [bx, by] = S(W2 / 2, 0), x0 = lerp(ax, FOLD.x - FOLD.w / 2, toF), y0 = lerp(ay, FOLD.y - FOLD.h / 2, toF), x1 = lerp(bx, FOLD.x + FOLD.w / 2, toF), y1 = lerp(by, FOLD.y + FOLD.h / 2, toF);
        folder(ctx, x0, y0, x1 - x0, y1 - y0, toF, ''); }
    } };
  built.push(F);
  function hourTiles(ctx, x, base, n, ts, a) { const g = ts * .2, cols = 2; ctx.save(); ctx.globalAlpha *= a; for (let i = 0; i < n; i++) { const c = i % (n > 2 ? 4 : 2), r = Math.floor(i / (n > 2 ? 4 : 2)), cc = n > 2 ? 4 : cols; ctx.fillStyle = (i * 7) % 11 ? PAPER.body : PAPER.lit; ctx.fillRect(x - cc * (ts + g) / 2 + c * (ts + g), base - (r + 1) * (ts + g), ts, ts); } ctx.restore(); }


  // ================================================================ G · 2.29–2.33 NIGHT OFFICE → WOW: ONE LIGHT PAGE JULY → CIRCLE JUL → N → A NEW KIND OF COMPANY
  const PADG = { x: 960, y: 470, w: 300 }, BLD = { x: 960, top: 300, w: 640, fl: 4, fh: 110 }, SK = 2.0, SCY = 290, PIN = { y: 470, s: 92 };
  const G = { id: '2.29', out: { k: 'fn', lead: .35, dur: 1.15, fn: Q.irisAt({ a: [BLD.x, BLD.top + BLD.fh * 1.5], b: [960, 330], r0: 26, k0: .3, pushA: .5, flare: ['#e6fbff', CYAN.body] }) },
    draw(ctx, t, s) {
      const t29 = s.r('2.29'), t30 = s.r('2.30'), t31 = s.r('2.31'), t32 = s.r('2.32'), t33 = s.r('2.33'), c5a = (Tm.clip('C5') || { start: t33 + 3.7 }).start;
      const tProj = at(s, '2.29', 'project'), tName = at(s, '2.29', 'own name'), tLate = at(s, '2.29', 'late nights'), tMach = at(s, '2.30', "machines'"), tOne = at(s, '2.30', 'one page'), tPg = at(s, '2.30', 'page in'), tJuly = at(s, '2.30', 'July');
      const tThis = at(s, '2.31', 'this is'), tPage = at(s, '2.31', 'page to'), tCirc = at(s, '2.31', 'circle'), tList = at(s, '2.32', 'list'), tRuns = at(s, '2.32', 'runs'), tNov = at(s, '2.32', 'November'), tNew = at(s, '2.33', 'new kind');
      K.night(ctx, t, { glow: [960, 470, 1100, .42 + .25 * bell(t, tJuly - .4, tJuly + 1.4)], snow: .45, seed: 71 });
      // the office fades in around the folder; push; 2.30 it shrinks (scale collapse) onto one cyan light page: JULY
      const oA = smooth(span(t, t29, t29 + 1.0)), push = 1 + .06 * sineIO(span(t, t29, t30)), sh = sineIO(span(t, tMach - .15, tPg + .1)), sc = Math.exp(lerp(0, Math.log(PADG.w / W), sh)), ph = PADG.w * 1.2;
      const JP = [tabXY(6, SK, SCY)[0], PIN.y], PW = 64, fly = quartIO(span(t, t31 - .35, t31 + .45)), padA = span(sh, .55, 1);
      const pcx = lerp(PADG.x, JP[0], fly), pcy = lerp(PADG.y, JP[1], fly), pw = lerp(PADG.w, PW, fly);
      if (sh < 1) {   // the office frame morphs into the page shape (16:9 → 1 : 1.2) while it collapses; the cyan of the page floods in
        const hh = lerp(H, W * 1.2, sh), lA = 1 - span(sh, .7, 1);
        ctx.save(); ctx.translate(lerp(W / 2, PADG.x, sh), lerp(H / 2, PADG.y, sh)); ctx.scale(sc, sc); ctx.translate(-W / 2, -H / 2); ctx.globalAlpha *= lA;   // pivot glides from the frame centre to the page (identity at sh = 0: no jump at the F→G cut)
        ctx.beginPath(); ctx.roundRect(0, H / 2 - hh / 2, W, hh, 30 * sh); ctx.clip();
        if (sh > 0) { ctx.fillStyle = '#0c1336'; ctx.fillRect(0, H / 2 - hh / 2, W, hh); }
        ctx.save(); ctx.globalAlpha *= 1 - span(sh, .4, .85); zoomAt(ctx, push, FOLD.x, FOLD.y); office(ctx, t, { a: oA }); folder(ctx, FOLD.x - FOLD.w / 2, FOLD.y - FOLD.h / 2, FOLD.w, FOLD.h, 1, 'PROJECT NORTHSTAR', { tag: span(t, tName - .2, tName + .4) }); ctx.restore();
        if (sh > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .4 * span(sh, .25, 1)); ctx.fillRect(0, H / 2 - hh / 2, W, hh); ctx.restore(); }
        ctx.restore(); }
      if (padA > 0) { K.lightCalendar(ctx, pcx, pcy, t, { w: pw, a: padA * (1 - span(t, t33 - .1, t33 + .35)) });
        caps(ctx, 'JULY', pcx - capsW('JULY', 30) / 2, pcy - ph / 2 - 30, span(t, tJuly - .1, tJuly + .3) * padA * (1 - span(fly, 0, .4)), { size: 30, col: CYAN.core });
        Q.glowDot(ctx, pcx, pcy, 520 * lerp(1, .3, fly), .45 * bell(t, tJuly - .25, tJuly + 1.1) * padA, CYAN.body, CYAN.core); }
      capsWords(ctx, t, [['PROJECT', tProj], ['· 5 WEEKS', tProj + .45], ['· LATE NIGHTS', tLate, 1]], 960, 812, 28, { out: span(t, t30 - .3, t30) });
      capsWords(ctx, t, [['ONE PAGE', tOne], ['IN JULY', tJuly, 1]], 960, 812, 30, { out: span(t, t31 - .35, t31 - .05) });
      // 2.31–2.32 the strip, big: Clark's list hangs from it (MAR pill · JUN vial · JUL = the page that just landed); a gold pencil circle on JUL; the cursor runs on to N
      const sA = span(t, t31 - .3, t31 + .3) * (1 - span(t, t33 - .1, t33 + .35)), act = lerp(6, 10, sineIO(span(t, tRuns - .1, tNov + .2)));
      strip(ctx, t, { k: SK, cy: SCY, active: act, a: sA, reveal: sineIO(span(t, t31 - .35, t31 + .45)), circle: 6, circleU: span(t, tThis - .1, tCirc + .25), glow: bell(t, t31 + .1, t31 + 1.4) + bell(t, tNov - .2, tNov + 1.2) });
      const ruleY = SCY + 14 * SK + 4, mo = quartIO(span(t, t33 - .05, t33 + .7)), pinsOut = 1 - span(t, t33 - .1, t33 + .35);
      const pin = (m, u, draw, fill = true) => { if (u <= 0) return; const [px] = tabXY(m, SK, SCY), e = back(clamp(u)), top = PIN.y - PIN.s / 2;
        ctx.strokeStyle = rgba(P.cream, .45 * clamp(u * 2)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, ruleY); ctx.lineTo(px, lerp(ruleY, top, clamp(u * 1.6))); ctx.stroke();
        if (u < .3) return; ctx.save(); ctx.translate(px, PIN.y); if (fill) ctx.rotate(Math.sin(t * 1.3 + m) * .025 * clamp(u)); ctx.scale(e, e); ctx.globalAlpha *= span(u, .3, .6);
        ctx.fillStyle = rgba('#121a44', .95); ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-PIN.s / 2, -PIN.s / 2, PIN.s, PIN.s, 10); if (fill) ctx.fill(); ctx.stroke(); draw(); ctx.restore(); };
      if (pinsOut > 0) { ctx.save(); ctx.globalAlpha *= pinsOut;
        pin(2, span(t, t31 + .05, t31 + .65), () => pill(ctx, 0, 0, 64, 26, -.45, {}));
        pin(5, span(t, t31 + .25, t31 + .85), () => vial(ctx, 0, 36, 76, { seed: 7, level: .6 }));
        pin(6, span(t, t31 + .2, t31 + .75), () => {}, false);
        ctx.restore(); }
      capsWords(ctx, t, [['THE PAGE', tPage - .1], ['TO CIRCLE', tCirc, 1]], 960, 680, 30, { out: span(t, t32 - .35, t32 - .05) });
      capsWords(ctx, t, [["CLARK'S LIST", tList], ['→ NOVEMBER', tNov, 1]], 960, 680, 30, { out: span(t, t33 - .3, t33) });
      // 2.33 the NOVEMBER card (a "?") grows into a cutaway building: empty floors, a cyan glow inside
      const nu = span(t, tNov - .15, tNov + .45);
      if (nu > 0) { const [nx] = tabXY(10, SK, SCY), CS = PIN.s, bot = BLD.top + BLD.fl * BLD.fh;
        if (mo < 1) { ctx.save(); ctx.globalAlpha *= 1 - mo; ctx.strokeStyle = rgba(P.cream, .45 * clamp(nu * 2)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(nx, ruleY); ctx.lineTo(nx, lerp(ruleY, PIN.y - CS / 2, clamp(nu * 1.6))); ctx.stroke(); ctx.restore(); }
        if (nu > .3) { const e = mo > 0 ? 1 : back(clamp(nu)), x0 = lerp(nx - CS / 2 * e, BLD.x - BLD.w / 2, mo), x1 = lerp(nx + CS / 2 * e, BLD.x + BLD.w / 2, mo), y0 = lerp(PIN.y - CS / 2 * e, BLD.top, mo), y1 = lerp(PIN.y + CS / 2 * e, bot, mo);
          ctx.save(); ctx.globalAlpha *= span(nu, .3, .6); ctx.fillStyle = rgba('#121a44', .95); ctx.strokeStyle = rgba(P.cream, .6 + .1 * mo); ctx.lineWidth = 2 + mo; ctx.beginPath(); ctx.roundRect(x0, y0, x1 - x0, y1 - y0, 10 * (1 - mo)); ctx.fill(); ctx.stroke();
          const qa = 1 - span(mo, .45, .85); if (qa > 0) { ctx.save(); ctx.globalAlpha *= qa; Q.question(ctx, (x0 + x1) / 2, (y0 + y1) / 2 + 4, lerp(62, 200, mo), 1, { col: P.cream, lw: lerp(7, 16, mo) }); ctx.restore(); }
          ctx.restore(); }
        building(ctx, BLD.x, BLD.top, BLD.w, BLD.fl, BLD.fh, t, { a: span(mo, .85, 1), draw: lerp(.35, 1, span(t, t33 + .4, t33 + 1.3)), glow: span(t, t33 + 1, t33 + 2) * (1 + .15 * Math.sin(t * 2)), disc: span(t, t33 + 1.1, t33 + 1.8) }); }
      capsWords(ctx, t, [['A NEW KIND', tNew], ['OF COMPANY', tNew + .4, 1]], 960, 812, 30, { out: span(t, c5a - .5, c5a - .2) });
    } };
  built.push(G);

  // ================================================================ H · C5 + 2.34–2.36 CLARK II → REVENUE, EMPTY PAYROLL → BUSINESS WITH THE WORLD → THREE CARDS
  const c5 = Tm.clip('C5'), NOTE = { x: 1180, y: 600, w: 260, h: 170 };
  if (c5) {
    const I5 = K.clipInfo('C5'), BH = { x: 760, top: 340, w: 520, fl: 3, fh: 120 }, WORLD = [[0, -640, -260], [1, -720, 90], [2, -430, 270], [3, 600, -280], [4, 740, 130], [5, 450, 280], [1, -250, -400], [0, 230, -410]];
    const Hs = { id: 'C5', clip: true, out: { k: 'cut' },
      draw(ctx, t, s) {
        const t34 = s.r('2.34'), t35 = s.r('2.35'), t36 = s.r('2.36'), t37 = s.r('2.37');
        const tCust = at(s, '2.34', 'Customers'), tRev = at(s, '2.34', 'revenue'), tNob = at(s, '2.34', 'nobody'), tPay = at(s, '2.34', 'payroll'), tDoing = at(s, '2.35', 'doing'), tWorld = at(s, '2.35', 'world');
        const tEm = at(s, '2.36', 'emails'), tDeal = at(s, '2.36', 'deals'), tBills = at(s, '2.36', 'bills');
        K.night(ctx, t, { glow: [960, 420, 1100, .42], snow: .4, seed: 91 });
        const flat = span(t, c5.end - .2, c5.end + .45), out = span(t, c5.end - .25, c5.end + .3), wA = 1 - span(t, t34 - .1, t34 + .5);
        if (wA > 0) Q.clarkCard(ctx, t, c5, I5, { lines: [[0], [1, 2], [3, 4]], warm: ['autonomous', 'companies', 'tens', 'millions'], flat, out, wy: 330, waveA: wA });
        // 2.34 the cutaway again: customers walk in, the flat waveform becomes the REVENUE line, the payroll stays empty
        const pull = sineIO(span(t, t35 - .3, t35 + 1.0)), z = lerp(1, .72, pull), wB = span(t, t34 - .4, t34 + .6), endA = 1 - span(t, t37 - .62, t37 - .2);
        ctx.save(); ctx.translate((960 - BH.x) * pull, 0); zoomAt(ctx, z, BH.x, BH.top + BH.fh * 1.5);
        building(ctx, BH.x, BH.top, BH.w, BH.fl, BH.fh, t, { a: wB * endA, draw: 1, glow: 1, disc: 1 });
        const dX = BH.x, dY = BH.top + BH.fh * 1.5;
        WORLD.forEach(([k, ox, oy], i) => { const u = span(t, tDoing - .3 + i * .1, tDoing + .1 + i * .1) * endA * (1 - .55 * span(t, t36 - .2, t36 + .4)); if (u <= 0) return; const ix = dX + ox, iy = dY + oy;
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .6 * u); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(dX, dY); ctx.lineTo(lerp(dX, ix, expoOut(u)), lerp(dY, iy, expoOut(u))); ctx.stroke();
          for (let j = 0; j < 3; j++) { const ph = ((t * .6 + j / 3 + i * .17) % 1); ctx.fillStyle = rgba(CYAN.core, .8 * u); ctx.beginPath(); ctx.arc(lerp(dX, ix, ph), lerp(dY, iy, ph), 3.5, 0, 7); ctx.fill(); } ctx.restore();
          icon(ctx, k, ix, iy, 100, span(u, .5, 1)); });
        ctx.restore();
        const pA = wB * (1 - span(t, t35 - .3, t35 + .3)) * endA;
        if (pA > 0) { // walkers (customers) to the door
          for (let i = 0; i < 3; i++) { const t0 = tCust - .5 + i * .35, u = span(t, t0, t0 + 2.2); if (u <= 0) continue; ctx.save(); ctx.globalAlpha *= pA * (1 - span(u, .85, 1)); Q.walker(ctx, t, -60 - i * 50, BH.x - 40 - i * 26, BH.top + BH.fl * BH.fh, 120, t0, t0 + 2.2, { rim: P.halo0 }); ctx.restore(); }
          // REVENUE panel (the flat waveform line lands here and rises) and the empty PAYROLL list
          ctx.save(); ctx.globalAlpha *= pA; ctx.fillStyle = rgba('#0b1236', .85); ctx.beginPath(); ctx.roundRect(1280, 250, 440, 220, 10); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .35); ctx.lineWidth = 2; ctx.stroke();
          caps(ctx, 'REVENUE', 1306, 284, 1, { size: 18, col: GOLD.lit }); ctx.fillStyle = rgba(P.cream, .25); ctx.fillRect(1306, 440, 390, 2);
          const ru = span(t, tRev - .2, tRev + 1.1), N = 40; ctx.strokeStyle = GOLD.mark; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= Math.round(N * ru); i++) { const u = i / N, x = 1306 + u * 390, y = 440 - 130 * Math.pow(u, 1.8) - Math.sin(u * 19) * 5 * u; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
          ctx.fillStyle = rgba('#0b1236', .85); ctx.beginPath(); ctx.roundRect(1280, 510, 440, 250, 10); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .35); ctx.stroke(); caps(ctx, 'PAYROLL', 1306, 544, 1, { size: 18, col: P.cream });
          for (let i = 0; i < 4; i++) { ctx.strokeStyle = rgba(P.cream, .3); ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(1306, 590 + i * 42); ctx.lineTo(1690, 590 + i * 42); ctx.stroke(); ctx.setLineDash([]); }
          T(ctx, '0', 1690, 548, { size: 40, serif: true, col: P.cream, align: 'right', a: span(t, tNob - .1, tNob + .4) }); ctx.restore();
          if (flat > 0) { const m = span(t, t34 - .5, t34 + .2), x0 = lerp(300, 1306, sineIO(m)), x1 = lerp(1620, 1696, sineIO(m)), y = lerp(330, 440, sineIO(m)); goldLine(ctx, x0, x1, y, (1 - span(m, .8, 1)) * flat, .5, mixHex(CYAN.body, GOLD.mark, m), 3); } }
        caps(ctx, 'NOBODY ON THE PAYROLL', 960 - capsW('NOBODY ON THE PAYROLL', 30) / 2, 812, span(t, tNob - .15, tNob + .3) * (1 - span(t, t35 - .3, t35)), { size: 30, col: P.cream });
        caps(ctx, 'DOING BUSINESS WITH THE WORLD', 960 - capsW('DOING BUSINESS WITH THE WORLD', 30) / 2, 812, span(t, tWorld - .3, tWorld + .2) * (1 - span(t, t36 - .3, t36)), { size: 30, col: P.cream });
        // 2.36 three cards pop from the disc; the PAID card becomes the thank-you note (carrier into I)
        const [dsx, dsy] = [BH.x + (960 - BH.x) * pull, BH.top + BH.fh * 1.5], SL3 = [[600, 250], [960, 250], [1320, 250]], toN = quartIO(span(t, t37 - .66, t37 - .02));
        [tEm, tDeal, tBills].forEach((tw, k) => { const u = span(t, tw - .25, tw + .3); if (u <= 0) return; const e = expoOut(u), x = lerp(dsx, SL3[k][0], e), y = lerp(dsy, SL3[k][1], e) - Math.sin(Math.PI * e) * 60;
          if (k < 2) taskCard(ctx, x, y, u, k, t, { a: endA }); else { const nx = lerp(x, NOTE.x, toN), ny = lerp(y, NOTE.y, toN); taskCard(ctx, nx, ny, u, k, t, { sx: lerp(1, NOTE.w / 300, toN), sy: lerp(1, NOTE.h / 104, toN), a: 1 - span(toN, .5, 1) }); if (toN > 0) noteCard(ctx, nx, ny, NOTE.w * lerp(300 / NOTE.w, 1, toN), NOTE.h * lerp(104 / NOTE.h, 1, toN), 0, 0, t, { a: span(toN, .3, 1) }); } });
      } };
    built.push(Hs);
  }

  // ================================================================ I · 2.37–2.40 DECEMBER TABLE (gift, a note typed by a cyan cursor) → ORG CHART → DIMMED → YOUR SHOP
  const BOX = { w: 150, h: 112 }, ORG = [[960, 250], [600, 430], [960, 430], [1320, 430], [420, 610], [640, 610], [860, 610], [1060, 610], [1280, 610], [1500, 610]], SIGN = { x: 1180, y: 330, w: 330, h: 84 };
  const I = { id: '2.37', out: { k: 'fn', lead: .35, dur: 1.15, fn: Q.irisAt({ a: [SIGN.x, SIGN.y], b: [935, 226], r0: 40, k0: .3, pushA: .45 }) },
    draw(ctx, t, s) {
      const t37 = s.r('2.37'), t38 = s.r('2.38'), t39 = s.r('2.39'), t40 = s.r('2.40'), t41 = s.r('2.41');
      const tGift = at(s, '2.37', 'gift'), tThank = at(s, '2.37', 'thank-you'), tNoOne = at(s, '2.37', 'no one'), tEvery = at(s, '2.38', 'Every company'), tNeeded = at(s, '2.38', 'needed'), tUns = at(s, '2.39', 'unsettling'), tWork = at(s, '2.39', 'work for');
      const tStart = at(s, '2.40', 'start one'), tAfford = at(s, '2.40', 'afford');
      K.night(ctx, t, { glow: [960, 420, 1100, .42], snow: .4, seed: 91, warm: .3 * span(t, t37, t37 + 1) * (1 - span(t, t38 - .3, t38 + .3)) });
      // 2.37 the December table builds around the note; a gift arrives; the note unfolds and a cyan cursor types THANK YOU!
      const tbl = smooth(span(t, t37, t37 + 1.0)) * (1 - smooth(span(t, t38 - .3, t38 + .5)));
      if (tbl > 0) { ctx.save(); ctx.globalAlpha *= tbl;
        ctx.fillStyle = lin(ctx, 0, 0, 0, 700, [[0, '#121636'], [1, '#221d48']]); ctx.fillRect(-50, -50, W + 100, 760);
        ctx.save(); ctx.beginPath(); ctx.rect(200, 120, 460, 400); ctx.clip(); ctx.fillStyle = lin(ctx, 0, 120, 0, 520, [[0, '#050822'], [1, '#18245a']]); ctx.fillRect(200, 120, 460, 400); K.snow(ctx, t, { a: .9, seed: 7 }); ctx.restore();
        ctx.strokeStyle = '#2a2a5a'; ctx.lineWidth = 12; ctx.strokeRect(200, 120, 460, 400); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(430, 120); ctx.lineTo(430, 520); ctx.moveTo(200, 320); ctx.lineTo(660, 320); ctx.stroke();
        for (let i = 0; i < 14; i++) { const x = 210 + i * 34, y = 128 + Math.sin(i * .9) * 10 + 14; Q.glowDot(ctx, x, y, 22, .5 + .3 * Math.sin(t * 2 + i), GOLD.mark); ctx.fillStyle = '#fff0c8'; ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 7); ctx.fill(); }
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 1000, 560, 700, [[0, rgba(P.halo0, .3)], [1, rgba(P.halo0, 0)]]); ctx.fillRect(0, 0, W, H); ctx.restore();
        ctx.fillStyle = lin(ctx, 0, 690, 0, 760, [[0, '#3a3060'], [1, '#221c48']]); ctx.fillRect(140, 690, 1640, 40); ctx.fillStyle = rgba(P.halo0, .45); ctx.fillRect(140, 690, 1640, 3); ctx.fillStyle = '#140f30'; ctx.fillRect(160, 730, 1600, 300);
        const gr = span(t, tGift - .55, tGift + .4), bo = (x) => { const n = 7.5625, d = 2.75; return x < 1 / d ? n * x * x : x < 2 / d ? n * (x -= 1.5 / d) * x + .75 : x < 2.5 / d ? n * (x -= 2.25 / d) * x + .9375 : n * (x -= 2.625 / d) * x + .984375; };
        if (gr > 0) giftBox(ctx, 720, 690 - (1 - bo(gr)) * 780, 190, clamp(gr * 5)); ctx.restore(); }
      // the note: folded → unfolds → typed; 2.38 it becomes the top box of the org chart
      const unf = quartIO(span(t, tThank - .1, tThank + .5)), toBox = quartIO(span(t, t38 - .25, t38 + .5)), ty = span(t, tThank + .45, tThank + 1.45);
      if (toBox < 1) { const nx = lerp(NOTE.x, ORG[0][0], toBox), ny = lerp(NOTE.y, ORG[0][1], toBox), nw = lerp(NOTE.w, BOX.w, toBox), nh = lerp(NOTE.h, BOX.h, toBox);
        noteCard(ctx, nx, ny, nw, nh, unf * (1 - toBox), ty, t, { a: 1 - span(toBox, .7, 1) }); }
      capsWords(ctx, t, [['NO ONE', tNoOne], ['THERE', tNoOne + .35, 1]], 960, 812, 30, { out: span(t, t38 - .35, t38 - .05) });
      // 2.38–2.39 the org chart builds top-down (people = warm busts); 2.39 they dim one by one, the disc takes the top box
      const chA = 1 - span(t, t40 - .2, t40 + .5);
      if (toBox > 0 && chA > 0) { ctx.save(); ctx.globalAlpha *= chA;
        ORG.forEach(([x, y], i) => { const lvl = i === 0 ? 0 : i < 4 ? 1 : 2, u = i === 0 ? span(toBox, .6, 1) : span(t, t38 + .35 + (lvl - 1) * .55 + (i % 3) * .08, t38 + .8 + (lvl - 1) * .55 + (i % 3) * .08); if (u <= 0) return;
          if (i > 0) { const [px, py] = ORG[i < 4 ? 0 : 1 + Math.floor((i - 4) / 2)]; ctx.strokeStyle = rgba(P.cream, .35 * u); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, py + BOX.h / 2); ctx.lineTo(px, (py + y) / 2); ctx.lineTo(x, (py + y) / 2); ctx.lineTo(x, y - BOX.h / 2); ctx.stroke(); }
          const e = back(clamp(u)); ctx.save(); ctx.translate(x, y); ctx.scale(e, e); ctx.fillStyle = rgba('#121a44', .95); ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-BOX.w / 2, -BOX.h / 2, BOX.w, BOX.h, 10); ctx.fill(); ctx.stroke(); ctx.restore();
          const dim = i === 0 ? span(t, tUns - .2, tUns + .3) : span(t, t39 + .1 + (9 - i) * .12, t39 + .4 + (9 - i) * .12); bust(ctx, x, y + 4, 70 * e, (1 - .72 * dim) * clamp(u * 2), mixHex(P.halo0, STEEL.base, dim)); });
        const dA = span(t, tUns - .1, tUns + .4); if (dA > 0) { Q.rings(ctx, ORG[0][0], ORG[0][1], 24, 70, 3, t, { col: CYAN.body, a: .4 * dA }); K.machine(ctx, ORG[0][0], ORG[0][1], 24, t, { pupil: false, think: .6, a: dA }); }
        ctx.restore(); }
      capsWords(ctx, t, [['EVERY COMPANY', tEvery], ['· NEEDED PEOPLE', tNeeded, 1]], 960, 812, 30, { out: span(t, t39 - .35, t39 - .05) });
      capsWords(ctx, t, [['UNSETTLING', tUns, 1], ['· IF YOU WORK FOR ONE', tWork]], 960, 812, 30, { out: span(t, t40 - .35, t40 - .05) });
      // 2.40 the top box (with the disc) flies down and becomes your shop sign; the shop front builds; you, the disc beside you as staff
      const toS = quartIO(span(t, t40 - .15, t40 + .6)), shop = smooth(span(t, t40 + .3, t40 + 1.3));
      if (toS > 0) { const x = lerp(ORG[0][0], SIGN.x, toS), y = lerp(ORG[0][1], SIGN.y, toS), w = lerp(BOX.w, SIGN.w, toS), h = lerp(BOX.h, SIGN.h, toS);
        if (shop > 0) { ctx.save(); ctx.globalAlpha *= shop; ctx.fillStyle = '#1a1f4c'; ctx.fillRect(SIGN.x - 210, SIGN.y + 40, 420, 760 - SIGN.y - 40);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, SIGN.x - 40, 560, 420, [[0, rgba(P.halo0, .35)], [1, rgba(P.halo0, 0)]]); ctx.fillRect(SIGN.x - 600, 200, 1200, 700); ctx.restore();
          ctx.fillStyle = lin(ctx, 0, 470, 0, 740, [[0, '#f3c98a'], [1, '#c9874f']]); ctx.fillRect(SIGN.x - 180, 470, 230, 270); ctx.fillStyle = rgba('#3a2a40', .6); for (let r = 0; r < 3; r++) ctx.fillRect(SIGN.x - 170, 530 + r * 70, 210, 6);
          ctx.fillStyle = '#0f1438'; ctx.fillRect(SIGN.x + 80, 500, 100, 240); ctx.fillStyle = rgba(P.halo0, .6); ctx.beginPath(); ctx.arc(SIGN.x + 100, 620, 5, 0, 7); ctx.fill();
          for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? PAPER.body : GOLD.base; ctx.beginPath(); ctx.moveTo(SIGN.x - 210 + i * 60, 400); ctx.lineTo(SIGN.x - 150 + i * 60, 400); ctx.lineTo(SIGN.x - 150 + i * 60, 440); ctx.arc(SIGN.x - 180 + i * 60, 440, 30, 0, Math.PI); ctx.closePath(); ctx.fill(); }
          ctx.fillStyle = rgba('#05070f', .35); ctx.fillRect(0, 760, W, 6); ctx.restore(); }
        ctx.save(); ctx.fillStyle = mixHex('#121a44', PAPER.lit, toS); ctx.strokeStyle = rgba(GOLD.mark, .9 * toS + .7 * (1 - toS)); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 10); ctx.fill(); ctx.stroke();
          if (toS > .6) T(ctx, 'YOUR SHOP', x, y + 16, { size: 44, serif: true, col: PAPER.ink, align: 'center', a: span(toS, .6, 1) }); ctx.restore();
        if (shop > 0) Q.glowDot(ctx, SIGN.x, SIGN.y, 300, .35 * shop, GOLD.mark);
        const yu = span(t, t40 + .5, t40 + 1.3); if (yu > 0) { ctx.save(); ctx.globalAlpha *= yu; K.you(ctx, 820, 760, 290, t, { pose: 'stand', dir: 1, look: .2 }); ctx.restore(); }
        const sd = span(t, t40 + .2, t40 + .9); if (sd > 0) { const dx = lerp(SIGN.x, 690, expoOut(sd)), dy = lerp(SIGN.y, 560, expoOut(sd)) + Math.sin(t * 1.6) * 6; Q.rings(ctx, dx, dy, 26, 80, 3, t, { col: CYAN.body, a: .35 * sd }); K.machine(ctx, dx, dy, 24, t, { pupil: false, think: .5, a: sd }); } }
      capsWords(ctx, t, [['IF YOU WANTED', tStart - .5], ['TO START ONE', tStart, 1]], 960, 812, 30, { out: span(t, t41 - .6, t41 - .3) });
    } };
  built.push(I);

  // ================================================================ J · 2.41–2.42 THE BET AGAIN → ONE OF THEM WILL HAVE LOST → WHICH ONE · RIGHT NOW? (CUT at MR2)
  const J = { id: '2.41', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t41 = s.r('2.41'), t42 = s.r('2.42'), tLast = at(s, '2.41', 'last night'), tTwo = at(s, '2.41', 'two men'), tLost = at(s, '2.41', 'lost'), tOne = at(s, '2.41', 'one of'), tWhich = at(s, '2.42', 'Which'), tRight = at(s, '2.42', 'right now');
      K.night(ctx, t, { glow: [960, 420, 1100, .42 + .1 * bell(t, tWhich - .2, tWhich + 1.6)], snow: .5, seed: 95 });
      const wA = 1 - .5 * span(t, t42 - .2, t42 + .4);
      K.bulbWire(ctx, t, { x0: 260, x1: 1760, y: 150, sag: 50, big: [8, 9, 10], unroll: 1, a: wA, lit: Array.from({ length: 10 }, (_, i) => .3 + .25 * Math.sin(t * 1.4 + i * .8)) });
      ctx.save(); ctx.globalAlpha *= wA * (1 - span(t, t42 - .3, t42 + .2)); Q.tag(ctx, 1010, 199, 130, t, tLast - .35, [["NEW YEAR'S EVE", 20], ['2027', 40, true]], { w: 250, h: 104, ang0: .6 }); ctx.restore();
      const su = span(t, tLast + .6, tLast + 1.6), sd = quartIO(span(t, t42 - .25, t42 + .4));
      if (sd < 1) { Q.stakeBar(ctx, 640, 760, 110, 320 * (1 - sd), su, sd > 0 ? '' : '$20,000', t); Q.stakeBar(ctx, 1330, 760, 110, 32 * (1 - sd) + .6, su, sd > 0 ? '' : '$2,000', t); }
      ctx.fillStyle = rgba(P.cream, .3 * su * (1 - sd)); ctx.fillRect(520, 760, 930, 2);
      const mA = span(t, t42 - .1, t42 + .5); if (mA > 0) { ctx.save(); ctx.globalAlpha *= mA; K.other(ctx, 640, 780, 340, t, { pose: 'stand', dir: 1, rim: P.halo0, look: .05 }); K.other(ctx, 1330, 780, 340, t, { pose: 'stand', dir: -1, rim: P.halo0, look: .05 }); ctx.restore(); }
      const qu = span(t, tWhich - .1, tWhich + .55); if (qu > 0) { const pz = 1 + .05 * Math.sin((t - tWhich) * 4.2) * span(t, tWhich + .5, tWhich + .9); Q.glowDot(ctx, 960, 470, 260, .45 * qu, GOLD.mark); ctx.save(); ctx.translate(960, 470); ctx.scale(pz, pz); Q.question(ctx, 0, 0, 170, qu, { col: GOLD.mark, glow: GOLD.mark, lw: 15 }); ctx.restore(); }
      capsWords(ctx, t, [['ONE OF THEM', tOne], ['WILL HAVE LOST', tLost, 1]], 960, 812, 30, { out: span(t, t42 - .35, t42 - .05) });
      capsWords(ctx, t, [['WHICH ONE', tWhich], ['· RIGHT NOW?', tRight, 1]], 960, 812, 30, {});
    } };
  built.push(J);

  const done = new Set(built.map((s) => s.id).concat(['2.02', '2.03', '2.04', '2.05', '2.06', '2.07', '2.09', '2.10', '2.12', '2.13', '2.14', '2.15', '2.16', '2.18', '2.20', '2.21', '2.22', '2.23', '2.25', '2.26', '2.27', '2.28', '2.30', '2.31', '2.32', '2.33', '2.34', '2.35', '2.36', '2.38', '2.39', '2.40', '2.42']));
  return [...built, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
