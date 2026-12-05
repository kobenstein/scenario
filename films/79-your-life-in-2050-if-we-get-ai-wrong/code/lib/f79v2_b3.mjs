// Film 79 v2 · B3 kit (c08–c10): NEW pieces only; the shared libs stay untouched (docs/BRIEF-builders.md §3).
//   mt            masked type (rises out of / sinks into its own baseline mask, letter spacing aware)
//   xcam / xview  the explainer camera (board coords → screen through K.zoomed, composes with carriers) + perpetual drift
//   adCard        the back of c07's FEAR card: an ad frame, MARKETING? (B2's P.17 end picture; c08 starts on it)
//   nameFace      Hinton's name card · ruler (MEASURED: NO) · surveyCard (TIMEFRAME: NONE ASKED) · stageFrame
//   plane / gate  the airplane test: a flat airliner (side), the gate interior (window, floor, departures board, round wall clock, door)
//   toggle        the trigger as a plain switch (OFF · NOT YET) · bendBar (82/18 bar that bends into a ring) · weeks · starRing · lanes
//   tableTop      the table at night from above, vertical (end screen) with a warm lamp pool, seats, the revolver, the brass clock
//   bedroom26     your bedroom, 2026 morning (2.5D cards), the nightstand → the long table (front view) with the residents behind it
//   brass         the brass alarm clock with a ticking second hand · letterLaw · pinned · subscribe · title74
//   irisSoft / portalSoft / irisBack   soft carriers (the revealed area grows linearly: no burst for smooth.py)
import * as K from './f79_kit.mjs';
import * as Y from './f79_cyl.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, rad, lin, expoOut, expoIn, quartIO, sineIO, glowText, CARM, AMBER, drift } = K;
export const SUB = '#a9b2d8', PALE = '#b8c4f0', RISK = '#e0284f', YOU = '#ffb35c', REST = '#6a74a8';
export const PALEFIG = { base: '#c9d2f4', lit: '#eef2ff', shade: '#8f9ad0', deep: '#6a74a8', hem: .44 };
export const DARKFIG = { base: '#141a40', lit: '#232b5c', shade: '#0c1030', deep: '#060a20', hem: .44 };
// ---------------------------------------------------------------- type
export function tw(c, s, size, serif = false, weight = 600, spacing = 0) { c.save(); c.font = serif ? `${size}px "Instrument Serif", Inter` : `${weight} ${size}px Inter`; if (spacing) c.letterSpacing = `${spacing}em`; const w = c.measureText(s).width; c.restore(); return w; }
// masked type: o.in 0..1 rises out of the baseline mask, o.out 0..1 sinks back into it
export function mt(c, s, x, y, o = {}) {
  const ui = clamp(o.in ?? 1), uo = clamp(o.out ?? 0); if (ui <= 0 || uo >= 1 || !s) return;
  const size = o.size ?? 24, serif = !!o.serif, weight = o.weight ?? 600, sp = o.spacing ?? (serif ? 0 : .12);
  const w = tw(c, s, size, serif, weight, sp), x0 = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x;
  const dy = (1 - expoOut(ui)) * size * 1.2 + expoIn(uo) * size * 1.2;
  c.save(); c.beginPath(); c.rect(x0 - size * .5, y - size * 1.15, w + size, size * 1.45); c.clip();
  glowText(c, s, x0, y + dy, { size, serif, weight, col: o.col ?? P.cream, glow: false, spacing: serif ? 0 : sp, a: o.a ?? 1 });
  c.restore();
}
export const T = (c, s, x, y, o = {}) => glowText(c, s, x, y, { size: 24, weight: 600, col: P.cream, glow: false, spacing: .12, ...o });
// a source line, bottom left above the subtitle band (screen space, does not zoom)
export function src(ctx, s, u = 1, uo = 0) { if (u <= 0 || uo >= 1) return; K.scr(ctx, (c) => { c.setTransform(1, 0, 0, 1, 0, 0); mt(c, s.toUpperCase(), 110, 858, { size: 22, col: SUB, spacing: .14, in: u, out: uo }); }); }
// ---------------------------------------------------------------- explainer camera
// keys [[t, {x, y, z}, ease?]]: board point (x, y) at the screen centre, magnified z. Never still (drift on top).
export function xcam(t, keys, amt = 1) {
  let a = keys[0], b = keys[0];
  if (t >= keys[keys.length - 1][0]) a = b = keys[keys.length - 1];
  else if (t > keys[0][0]) { let i = 0; while (t > keys[i + 1][0]) i++; a = keys[i]; b = keys[i + 1]; }
  const e = a === b ? 0 : ({ q: quartIO, o: expoOut }[b[2]] || sineIO)(clamp((t - a[0]) / (b[0] - a[0])));
  const z = Math.exp(lerp(Math.log(a[1].z), Math.log(b[1].z), e));
  return { x: lerp(a[1].x, b[1].x, e) + drift(t, 7 * amt, 1.3) / z, y: lerp(a[1].y, b[1].y, e) + drift(t, 5 * amt, 4.1) / z, z: z * (1 + .006 * amt * Math.sin(t * .31 + .4)) };
}
export const xm = (cm) => ({ k: cm.z, e: W / 2 - cm.x * cm.z, f: H / 2 - cm.y * cm.z });
export function xview(ctx, cm, fn) { K.zoomed(xm(cm), () => K.scr(ctx, fn)); }
export const xpt = (cm, x, y) => [W / 2 + (x - cm.x) * cm.z, H / 2 + (y - cm.y) * cm.z];
// ---------------------------------------------------------------- c07 → c08: the back of the FEAR card (an ad frame) and Hinton's card
export const CARD = { x: 960, y: 470, w: 760, h: 420 };
function plate(c, w, h, col = '#0e1640') {
  c.fillStyle = rgba('#02030f', .45); c.beginPath(); c.roundRect(-w / 2 + 10, -h / 2 + 16, w, h, 10); c.fill();
  c.fillStyle = lin(c, -w / 2, -h / 2, w / 2, h / 2, [[0, mixHex(col, '#2a3474', .35)], [1, col]]); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 10); c.fill();
  c.strokeStyle = rgba(P.cream, .35); c.lineWidth = 2; c.stroke();
}
// adCard: o.sx (horizontal flip scale, 1 = face-on), o.k (scale). Draws at (cx, cy) in the current space.
export function adCard(c, t, cx, cy, o = {}) {
  const w = CARD.w, h = CARD.h, k = o.k ?? 1, sx = o.sx ?? 1; if (Math.abs(sx) < .004) return;
  c.save(); c.translate(cx, cy); c.scale(k * sx, k); plate(c, w, h);
  { const gx = ((t * 260) % (w * 2.4)) - w * 1.2; c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); c.globalCompositeOperation = 'lighter';   // a slow sheen crossing the card (keeps the hand-over alive)
    c.fillStyle = lin(c, gx - 160, 0, gx + 160, 0, [[0, rgba('#b8c4f0', 0)], [.5, rgba('#b8c4f0', .08)], [1, rgba('#b8c4f0', 0)]]); c.transform(1, 0, -.35, 1, 0, 0); c.fillRect(gx - 160, -h, 320, h * 2); c.restore(); }
  c.strokeStyle = rgba(P.cream, .75); c.lineWidth = 3; c.setLineDash([14, 10]); c.lineDashOffset = -t * 18; c.strokeRect(-w / 2 + 34, -h / 2 + 34, w - 68, h - 68); c.setLineDash([]);
  for (const [sx2, sy2] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.beginPath(); c.moveTo(sx2 * (w / 2 - 34), sy2 * (h / 2 - 34) - sy2 * 30); c.lineTo(sx2 * (w / 2 - 34), sy2 * (h / 2 - 34)); c.lineTo(sx2 * (w / 2 - 34) - sx2 * 30, sy2 * (h / 2 - 34)); c.lineWidth = 5; c.stroke(); }
  T(c, 'AD', -w / 2 + 58, -h / 2 + 76, { size: 22, col: SUB, spacing: .3 });
  glowText(c, 'MARKETING?', 0, 34, { size: 104, serif: true, align: 'center', col: P.cream, glow: false });
  T(c, 'THE BACK OF THE FEAR CARD', 0, 112, { size: 22, col: SUB, align: 'center', spacing: .2 });
  c.restore();
}
// Hinton's name card (front). o: name, role, lab (0..1 the struck pale-ink lab), u (type in), wipe (lab wiped off)
export function nameFace(c, t, cx, cy, o = {}) {
  const w = CARD.w, h = CARD.h, k = o.k ?? 1, sx = o.sx ?? 1; if (Math.abs(sx) < .004) return;
  c.save(); c.translate(cx, cy); c.scale(k * sx, k); plate(c, w, h, '#101a4a');
  const la = o.lab ?? 0;
  if (la > 0) {   // a pale-ink lab building (a box with a ring on its roof), struck crimson on "no lab", then wiped off
    c.save(); c.globalAlpha *= clamp(la * 1.5) * (1 - (o.wipe ?? 0)); c.strokeStyle = rgba(PALE, .8); c.lineWidth = 3; c.lineJoin = 'round';
    K.strokeIn(c, [[-300, 90], [-300, -40], [-210, -40], [-210, -90], [-150, -90], [-150, 90], [-300, 90]], expoOut(la));
    c.beginPath(); c.arc(-180, -112, 16 * expoOut(la), 0, 7); c.stroke();
    for (let i = 0; i < 3; i++) c.strokeRect(-282 + i * 26, -10, 14, 18);
    if (o.strike > 0) { c.strokeStyle = CARM.hot; c.lineWidth = 6; c.lineCap = 'round'; K.strokeIn(c, [[-326, 110], [-124, -132]], expoOut(o.strike)); }
    c.restore();
  }
  const u = o.u ?? [1, 1, 1];
  mt(c, 'A MAN WHO RUNS NO LAB', -90, -96, { size: 24, col: SUB, spacing: .2, in: u[0] });
  mt(c, 'Geoffrey Hinton', -92, 10, { size: 84, serif: true, in: u[1] });
  mt(c, 'NOBEL LAUREATE IN PHYSICS · 2024', -90, 78, { size: 24, in: u[2], spacing: .14 });
  c.restore();
}
// ---------------------------------------------------------------- the scale pieces (0–50 %, x0..x1)
export const SC = { x0: 260, x1: 1660, y: 560, max: 50 };
export const sx = (v) => lerp(SC.x0, SC.x1, v / SC.max);
export function axis(c, t, u, uo = 0) {
  if (u <= 0 || uo >= 1) return; const e = expoOut(u), a = 1 - expoIn(uo);
  c.save(); c.globalAlpha *= a; c.strokeStyle = rgba(SUB, .55); c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(SC.x0, SC.y); c.lineTo(lerp(SC.x0, SC.x1, e), SC.y); c.stroke();
  for (let v = 0; v <= SC.max; v += 10) { const q = span(u, v / 70, v / 70 + .35); if (q <= 0) continue; c.fillStyle = rgba(SUB, .6 * q); c.fillRect(sx(v) - 1, SC.y - 8, 2, 16); mt(c, v + ' %', sx(v), SC.y + 46, { size: 22, col: SUB, align: 'center', in: q, out: uo }); }
  mt(c, 'ESTIMATED CHANCE OF THE WORST CASE', SC.x1, SC.y + 100, { align: 'right', size: 22, col: SUB, spacing: .18, in: span(u, .3, .9), out: uo });
  c.restore();
}
// a band from a to b (%). soft 0..1 feathers its ends by f % (gut feeling); col
export function band(c, a, b, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; const s = o.soft ?? 0, f = o.f ?? 5, col = o.col ?? RISK, hh = o.h ?? 28, y = o.y ?? SC.y;
  const xa = sx(a), xb = lerp(xa, sx(b), expoOut(u)), fa = sx(a - f * s) , fb = xb + (sx(b + f * s) - sx(b)) * (u >= 1 ? 1 : expoOut(u));
  c.save(); c.globalAlpha *= o.a ?? 1;
  if (s > .01) { c.fillStyle = lin(c, fa, 0, fb, 0, [[0, rgba(col, 0)], [clamp((xa - fa) / (fb - fa)), rgba(col, .85)], [clamp((xb - fa) / (fb - fa)), rgba(col, .85)], [1, rgba(col, 0)]]); c.beginPath(); c.roundRect(fa, y - hh / 2, fb - fa, hh, hh / 2); c.fill(); }
  else { c.fillStyle = col; c.beginPath(); c.roundRect(xa, y - hh / 2, Math.max(4, xb - xa), hh, 4); c.fill(); }
  c.restore();
}
export function ringMark(c, v, u, o = {}) { if (u <= 0) return; const x = sx(v), y = o.y ?? SC.y, r = (o.r ?? 18) * expoOut(u); c.save(); c.globalAlpha *= clamp(u * 2); c.strokeStyle = o.col ?? P.cream; c.lineWidth = 3.5; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.restore(); }
export function stemMark(c, v, u, o = {}) {   // a dot on the axis with a stem up (o.wob: wobble angle), o.ghost (pale ink)
  if (u <= 0) return; const x = sx(v), y = o.y ?? SC.y, L = (o.len ?? 90) * expoOut(u), col = o.col ?? P.cream;
  c.save(); c.globalAlpha *= clamp(u * 2) * (o.a ?? 1); c.translate(x, y); c.rotate(o.wob ?? 0);
  c.strokeStyle = o.ghost ? rgba(PALE, .8) : rgba(col, .7); c.lineWidth = 2.5; if (o.ghost) c.setLineDash([6, 6]); c.beginPath(); c.moveTo(0, -14); c.lineTo(0, -L); c.stroke(); c.setLineDash([]);
  c.fillStyle = o.ghost ? rgba(PALE, .9) : col; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill(); c.restore();
}
// the ruler without marks (MEASURED: NO)
export function ruler(c, t, u, o = {}) {
  if (u <= 0) return; const y = o.y ?? 720, x0 = SC.x0, x1 = SC.x1, e = expoOut(u), uo = o.out ?? 0;
  c.save(); c.globalAlpha *= 1 - expoIn(uo); c.translate(0, (1 - e) * 60 + expoIn(uo) * 40);
  c.fillStyle = rgba('#02030f', .4); c.beginPath(); c.roundRect(x0 + 8, y + 10, (x1 - x0), 72, 6); c.fill();
  c.fillStyle = lin(c, 0, y, 0, y + 72, [[0, '#3a4688'], [1, '#222a62']]); c.beginPath(); c.roundRect(x0, y, (x1 - x0) * e, 72, 6); c.fill();
  c.strokeStyle = rgba(PALE, .5); c.lineWidth = 2; c.stroke();
  c.strokeStyle = rgba(PALE, .14); c.beginPath(); c.moveTo(x0 + 10, y + 12); c.lineTo(x0 + (x1 - x0) * e - 10, y + 12); c.stroke();   // a blank edge, no marks
  if (o.probe != null && o.probe > 0 && o.probe < 1) { const px = lerp(x0 + 30, x1 - 30, sineIO(o.probe)); c.strokeStyle = rgba(P.cream, .7 * Math.sin(Math.PI * o.probe)); c.lineWidth = 2; c.beginPath(); c.moveTo(px, y - 10); c.lineTo(px, y + 82); c.stroke(); }
  c.restore();
}
// the survey card again (R.15–R.17): AVERAGE 18 % · MEDIAN 10 % · TIMEFRAME: [ ] NONE ASKED. Returns the date box rect.
export const SURV = { x: 1130, y: 150, w: 600, h: 300 };
export const SURV_BOX = [SURV.x + 36, SURV.y + 200, 210, 64];
export function surveyCard(c, t, u, o = {}) {
  if (u <= 0) return; const { x, y, w, h } = SURV, e = expoOut(u), uo = o.out ?? 0;
  c.save(); c.globalAlpha *= clamp(u * 2) * (1 - expoIn(uo)); c.translate((1 - e) * 120, 0);
  c.fillStyle = rgba('#02030f', .45); c.beginPath(); c.roundRect(x + 10, y + 14, w, h, 10); c.fill();
  c.fillStyle = lin(c, x, y, x + w, y + h, [[0, '#18225a'], [1, '#0e1640']]); c.beginPath(); c.roundRect(x, y, w, h, 10); c.fill(); c.strokeStyle = rgba(P.cream, .3); c.lineWidth = 2; c.stroke();
  T(c, 'THE SURVEY · 1,580 AI RESEARCHERS', x + 36, y + 54, { size: 22, col: SUB, spacing: .16 });
  glowText(c, 'AVERAGE 18 %', x + 36, y + 126, { size: 54, serif: true, glow: false }); glowText(c, 'MEDIAN 10 %', x + 340, y + 126, { size: 40, serif: true, col: SUB, glow: false });
  T(c, 'TIMEFRAME:', x + 36, y + 190, { size: 22, col: SUB, spacing: .2 });
  const [bx, by, bw, bh] = SURV_BOX; c.strokeStyle = rgba(P.cream, .8); c.lineWidth = 2.5; c.setLineDash([10, 8]); c.lineDashOffset = -t * 6; c.strokeRect(bx, by, bw, bh); c.setLineDash([]);
  mt(c, 'NONE ASKED', bx + bw + 30, by + 46, { size: 30, in: o.none ?? 1 });
  c.restore();
}
// a picture frame on the night ground (G.07): rect [x,y,w,h], cream double line; draw the content yourself (clip to rect)
export function stageFrame(c, t, r, a = 1) {
  if (a <= 0) return; const [x, y, w, h] = r; c.save(); c.globalAlpha *= a;
  c.strokeStyle = rgba(P.cream, .9); c.lineWidth = 4; c.strokeRect(x, y, w, h); c.strokeStyle = rgba(P.cream, .35); c.lineWidth = 2; c.strokeRect(x - 12, y - 12, w + 24, h + 24);
  c.restore();
}
// ---------------------------------------------------------------- the airplane test
// a flat airliner seen from the side, nose right. len = fuselage length. o: col, a, wing 0..1, hot (crimson), win (windows)
export function plane(c, x, y, len, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || len < 2) return; const s = len / 800, col = o.hot ? RISK : (o.col ?? '#8a96c8'), hi = o.hot ? '#ff8aa0' : mixHex(col, '#eef2ff', .35), lo = o.hot ? '#7a1030' : mixHex(col, '#141a40', .45), wg = o.wing ?? 1;
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s);
  if (o.shadow !== false) { c.fillStyle = rgba('#02030f', .35); c.beginPath(); c.ellipse(20, 150, 380, 14, 0, 0, 7); c.fill(); }
  c.fillStyle = lo; c.beginPath(); c.moveTo(-60, 10); c.lineTo(-170, 120 * wg + 10); c.lineTo(-110, 120 * wg + 14); c.lineTo(60, 14); c.closePath(); c.fill();   // far wing
  c.fillStyle = lin(c, 0, -45, 0, 45, [[0, hi], [.45, col], [1, lo]]);
  c.beginPath(); c.moveTo(-400, -30); c.lineTo(-300, -42); c.lineTo(300, -42); c.bezierCurveTo(372, -42, 400, -14, 404, 6); c.bezierCurveTo(398, 30, 370, 42, 300, 42); c.lineTo(-330, 42); c.bezierCurveTo(-370, 40, -400, 10, -400, -30); c.closePath(); c.fill();   // fuselage
  c.beginPath(); c.moveTo(-300, -40); c.lineTo(-380, -40 - 130 * wg); c.lineTo(-330, -40 - 130 * wg); c.lineTo(-220, -40); c.closePath(); c.fill();   // tail fin
  c.fillStyle = col; c.beginPath(); c.moveTo(-40, 16); c.lineTo(-150, 16 + 150 * wg); c.lineTo(-90, 16 + 150 * wg); c.lineTo(80, 18); c.closePath(); c.fill();   // near wing
  c.fillStyle = lo; c.beginPath(); c.roundRect(-70, 40 + 40 * wg, 90, 30 * wg, 14); c.fill();   // engine
  if (o.win !== false && len > 90) { c.fillStyle = rgba(o.hot ? '#ffe3ea' : '#1c2458', .8); for (let i = 0; i < 22; i++) c.fillRect(-250 + i * 24, -18, 10, 12); c.fillRect(330, -22, 34, 14); }
  c.restore();
}
// the gate interior (G.15–G.19): window frame (rect), floor line, a door to the jet bridge, a GATE 6 sign, departures board + the wall clock.
export const GATE = { win: [180, 150, 1080, 560], floor: 790, board: [1430, 300, 420, 190], clock: [1640, 196, 56], door: [1290, 470, 90, 320] };
export function gateRoom(c, t, u, o = {}) {
  if (u <= 0) return; const e = expoOut(u), [wx, wy, ww, wh] = GATE.win;
  c.save(); c.globalAlpha *= clamp(u * 1.6);
  c.fillStyle = lin(c, 0, GATE.floor, 0, H + 60, [[0, '#141a46'], [1, '#0a0e2c']]); c.fillRect(-200, GATE.floor, W + 400, (H - GATE.floor + 80) * e);   // floor
  c.strokeStyle = rgba(PALE, .4); c.lineWidth = 2; c.beginPath(); c.moveTo(-200, GATE.floor); c.lineTo(lerp(-200, W + 200, e), GATE.floor); c.stroke();
  c.strokeStyle = rgba(P.cream, .7); c.lineWidth = 6; K.strokeIn(c, [[wx, wy + wh], [wx, wy], [wx + ww, wy], [wx + ww, wy + wh], [wx, wy + wh]], e);   // the window frame
  c.lineWidth = 3; c.strokeStyle = rgba(P.cream, .35); for (const k of [1, 2]) { c.beginPath(); c.moveTo(wx + ww * k / 3, wy); c.lineTo(wx + ww * k / 3, wy + wh * e); c.stroke(); }
  const [dx, dy, dw, dh] = GATE.door; c.fillStyle = '#0a0e2c'; c.fillRect(dx, dy + dh * (1 - e), dw, dh * e); c.strokeStyle = rgba(PALE, .5); c.lineWidth = 2; c.strokeRect(dx, dy + dh * (1 - e), dw, dh * e);
  mt(c, 'GATE 6', dx + dw / 2, dy - 24, { size: 26, align: 'center', in: span(u, .4, 1), spacing: .2 });
  c.restore();
}
// the departures board with a flipping status (text) and the wall clock above it; flip 0..1 (a split-flap turn)
export function departures(c, t, u, text, flip = 1, o = {}) {
  if (u <= 0) return; const [bx, by, bw, bh] = GATE.board, e = expoOut(u);
  c.save(); c.globalAlpha *= clamp(u * 1.6); c.translate(0, (1 - e) * 30);
  c.fillStyle = '#070a22'; c.beginPath(); c.roundRect(bx, by, bw, bh, 6); c.fill(); c.strokeStyle = rgba(PALE, .45); c.lineWidth = 2; c.stroke();
  T(c, 'DEPARTURES', bx + 24, by + 40, { size: 22, col: SUB, spacing: .24 });
  T(c, 'FLIGHT 6', bx + 24, by + 84, { size: 24 }); T(c, 'GATE 6', bx + bw - 24, by + 84, { size: 24, align: 'right' });
  const fy = by + 108, fh = 62; c.fillStyle = '#121a46'; c.fillRect(bx + 24, fy, bw - 48, fh);
  const sq = Math.abs(Math.cos(Math.PI * clamp(flip)));
  c.save(); c.translate(0, fy + fh / 2); c.scale(1, Math.max(.02, flip >= 1 ? 1 : sq)); T(c, text, bx + bw / 2, 16, { size: 40, align: 'center', col: P.cream, spacing: .08 }); c.restore();
  c.strokeStyle = rgba('#000', .5); c.lineWidth = 2; c.beginPath(); c.moveTo(bx + 24, fy + fh / 2); c.lineTo(bx + bw - 24, fy + fh / 2); c.stroke();
  c.restore();
  wallClock(c, t, ...GATE.clock, u);
}
export function wallClock(c, t, x, y, r, u = 1) {
  if (u <= 0) return; const e = expoOut(u); c.save(); c.globalAlpha *= clamp(u * 1.6); c.translate(x, y); c.scale(e, e);
  c.fillStyle = '#e8ecf8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = '#2a3474'; c.lineWidth = 6; c.stroke();
  c.strokeStyle = '#1a2058'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.beginPath(); c.moveTo(Math.cos(a) * r * .78, Math.sin(a) * r * .78); c.lineTo(Math.cos(a) * r * .9, Math.sin(a) * r * .9); c.stroke(); }
  const sec = Math.floor(t) * 6.283 / 60 + 6.283 / 60 * expoOut(clamp((t % 1) * 5)), mm = t * .02 - 1.4;
  c.lineCap = 'round'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(-2.2) * r * .5, Math.sin(-2.2) * r * .5); c.moveTo(0, 0); c.lineTo(Math.cos(mm) * r * .74, Math.sin(mm) * r * .74); c.stroke();
  c.strokeStyle = '#8a96c8'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(sec - 1.571) * r * .82, Math.sin(sec - 1.571) * r * .82); c.stroke();
  c.restore();
}
// ---------------------------------------------------------------- the switch (the trigger as a plain switch, untouched)
export const SW = { w: 220, h: 340 };
export function toggle(c, t, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || s <= 0) return; const off = o.offGlow ?? 0;
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s);
  c.fillStyle = rgba('#02030f', .45); c.beginPath(); c.roundRect(-SW.w / 2 + 10, -SW.h / 2 + 14, SW.w, SW.h, 22); c.fill();
  c.fillStyle = lin(c, 0, -SW.h / 2, 0, SW.h / 2, [[0, '#2a3474'], [1, '#141b4c']]); c.beginPath(); c.roundRect(-SW.w / 2, -SW.h / 2, SW.w, SW.h, 22); c.fill(); c.strokeStyle = rgba(PALE, .5); c.lineWidth = 2.5; c.stroke();
  c.fillStyle = '#070a22'; c.beginPath(); c.roundRect(-40, -90, 80, 180, 40); c.fill();
  const lv = o.lever ?? 0;   // 0 = down (OFF); never moves in this film (nobody touches it)
  c.fillStyle = lin(c, -30, 0, 30, 0, [[0, '#6c7cc0'], [1, '#2a3474']]); c.beginPath(); c.roundRect(-28, lerp(6, -84, lv), 56, 78, 26); c.fill();
  T(c, 'ON', 0, -SW.h / 2 + 52, { size: 26, align: 'center', col: SUB, spacing: .2 });
  if (off > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 0, SW.h / 2 - 60, 90, [[0, rgba(AMBER.body, .55 * off)], [1, rgba(AMBER.body, 0)]]); c.fillRect(-90, SW.h / 2 - 150, 180, 180); c.restore(); }
  T(c, 'OFF', 0, SW.h / 2 - 36, { size: 26, align: 'center', col: mixHex(SUB, P.cream, off), spacing: .2 });
  c.restore();
}
// ---------------------------------------------------------------- 82 / 18: a bar (length L, height h) that bends into a ring (b 0..1) around (cx, cy)
// segs [[share, col]]; at b = 0 the bar runs left→right centred on cx at height cy; at b = 1 it closes into a circle of radius L / 2π (starting at 12 o'clock)
export function bendBar(c, cx, cy, L, h, b, segs, o = {}) {
  const n = 160, kap = b * 2 * Math.PI / L;   // curvature
  const pt = (s) => {   // arc length s from the bar's centre point
    if (kap < 1e-6) return [cx + s, cy];
    const R = 1 / kap, th = s * kap; return [cx + R * Math.sin(th), cy - R * (1 - Math.cos(th)) + (o.lift ? R * o.lift : 0)];
  };
  let s0 = -L / 2; c.save(); c.lineCap = 'butt';
  for (const [share, col] of segs) { const s1 = s0 + L * share, gap = 3; c.strokeStyle = col; c.lineWidth = h; c.beginPath();
    for (let i = 0; i <= n; i++) { const s = lerp(s0 + gap, s1 - gap, i / n), p = pt(s); i ? c.lineTo(...p) : c.moveTo(...p); } c.stroke(); s0 = s1; }
  c.restore();
  return { pt, R: kap > 1e-6 ? 1 / kap : Infinity };
}
// ---------------------------------------------------------------- weeks, the EU star ring, the race lanes
export function weeks(c, t, x0, y, cw, n, u, o = {}) {
  for (let i = 0; i < n; i++) { const q = span(u, i * .05, i * .05 + .4); if (q <= 0) continue; const x = x0 + i * cw;
    c.save(); c.globalAlpha *= clamp(q * 2) * (o.a ?? 1); c.fillStyle = i >= (o.hiFrom ?? 99) && i < (o.hiTo ?? -1) ? rgba(AMBER.body, .16) : rgba('#1a2258', .9);
    c.beginPath(); c.roundRect(x + 4, y + (1 - expoOut(q)) * 20, cw - 8, 80, 6); c.fill(); c.strokeStyle = rgba(PALE, .35); c.lineWidth = 2; c.stroke();
    T(c, 'WK ' + (i + 1), x + cw / 2, y + 112, { size: 22, align: 'center', col: SUB, a: q }); c.restore(); }
}
export function star(c, x, y, r, rot = 0) { c.beginPath(); for (let k = 0; k < 10; k++) { const a = rot - Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * .42 : r; k ? c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); }
export function lanes(c, t, x0, x1, ys, u, o = {}) {
  if (u <= 0) return; c.save(); c.globalAlpha *= clamp(u * 2);
  ys.forEach((y, i) => { c.strokeStyle = rgba(PALE, .35); c.lineWidth = 2; c.setLineDash([18, 14]); c.lineDashOffset = -t * 60; c.beginPath(); c.moveTo(x0, y); c.lineTo(lerp(x0, x1, expoOut(u)), y); c.stroke(); c.setLineDash([]);
    const p = ((t * (.09 + .015 * i) + i * .31) % 1), rx = lerp(x0 + 40, x1 - 40, p);   // a lab running in its lane (a cold ring), never stops
    K.ring(c, t + i, rx, y, 16, clamp(u * 2) * Math.sin(Math.PI * p) ** .3); });
  c.restore();
}
// ---------------------------------------------------------------- the brass alarm clock with a ticking second hand (warm, today)
export function brass(c, t, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(s, s);
  const g = lin(c, -60, -60, 60, 60, [[0, '#ffe2a0'], [.5, '#d4a24c'], [1, '#8a5a24']]);
  if (o.feet !== false) { c.fillStyle = '#6a4418'; for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * 30, 52); c.lineTo(q * 46, 74); c.lineTo(q * 38, 74); c.lineTo(q * 22, 54); c.fill(); } }
  c.fillStyle = g; for (const q of [-1, 1]) { c.beginPath(); c.arc(q * 40, -58, 26, Math.PI, 0); c.fill(); } c.fillRect(-4, -92, 8, 20);
  c.beginPath(); c.arc(0, 0, 62, 0, 7); c.fill(); c.fillStyle = '#fbf4e0'; c.beginPath(); c.arc(0, 0, 50, 0, 7); c.fill();
  c.strokeStyle = '#3a2a1a'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.beginPath(); c.moveTo(Math.cos(a) * 40, Math.sin(a) * 40); c.lineTo(Math.cos(a) * 46, Math.sin(a) * 46); c.stroke(); }
  c.lineWidth = 4; c.lineCap = 'round'; const hh = o.hh ?? -1.9, mm = o.mm ?? -.67; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(hh) * 24, Math.sin(hh) * 24); c.moveTo(0, 0); c.lineTo(Math.cos(mm) * 36, Math.sin(mm) * 36); c.stroke();
  const sec = (Math.floor(t) + expoOut(clamp((t % 1) * 6))) * 6.283 / 60 - 1.571 + (o.sec0 ?? 0);   // ticks once a second, a tiny settle
  c.strokeStyle = '#c8473a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-Math.cos(sec) * 8, -Math.sin(sec) * 8); c.lineTo(Math.cos(sec) * 40, Math.sin(sec) * 40); c.stroke();
  c.fillStyle = '#3a2a1a'; c.beginPath(); c.arc(0, 0, 3.5, 0, 7); c.fill();
  c.fillStyle = rgba('#ffffff', .35); c.beginPath(); c.ellipse(-18, -22, 14, 7, -.6, 0, 7); c.fill();
  c.restore();
}
// ---------------------------------------------------------------- the table at night from above, VERTICAL (end screen, centre column only)
// o: x, y, rx, ry, lamp (0..1 warm pool), seats (0..1 in), lit(i), you (index), players (0..1), rev (revolver a), clock (a), t
export function tableTop(c, t, o = {}) {
  const x = o.x ?? W / 2, y = o.y ?? 500, rx = o.rx ?? 150, ry = o.ry ?? 300, lamp = o.lamp ?? 1;
  c.save();
  c.fillStyle = rgba('#02030f', .5); c.beginPath(); c.ellipse(x + 12, y + 18, rx + 24, ry + 24, 0, 0, 7); c.fill();
  c.fillStyle = rad(c, x - rx * .3, y - ry * .3, ry * 1.3, [[0, '#1e2a6a'], [.6, '#141c50'], [1, '#0c1238']]); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill();
  c.strokeStyle = rgba(P.cream, .4); c.lineWidth = 2.5; c.beginPath(); c.ellipse(x, y, rx - 12, ry - 12, 0, 0, 7); c.stroke();
  if (lamp > 0) { const br = 1 + .03 * Math.sin(t * 1.1) + .015 * Math.sin(t * 2.7); c.save(); c.globalCompositeOperation = 'lighter';
    c.fillStyle = rad(c, x, y - ry * .05, ry * .95 * br, [[0, rgba('#ffd9a0', .3 * lamp)], [.45, rgba(AMBER.body, .12 * lamp)], [1, rgba(AMBER.body, 0)]]); c.fillRect(x - ry, y - ry * 1.05, ry * 2, ry * 2); c.restore(); }
  const seat = (sx2, sy2, col, a, s = 1) => { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(sx2, sy2); c.scale(s * (1 + .012 * Math.sin(t * 1.3 + sx2 + sy2)), s); c.fillStyle = rgba('#02030f', .4); c.beginPath(); c.ellipse(3, 5, 26, 22, 0, 0, 7); c.fill();
    c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 25, 21, 0, 0, 7); c.fill(); c.fillStyle = mixHex(col, '#ffffff', .18); c.beginPath(); c.arc(0, -2, 10, 0, 7); c.fill(); c.restore(); };
  const n = 6;
  for (let i = 0; i < 12; i++) { const side = i < 6 ? -1 : 1, k = i % 6, sy2 = lerp(y - ry * .62, y + ry * .62, k / (n - 1)), sx2 = x + side * (rx + 30) * (1 - .1 * Math.pow((k - 2.5) / 2.5, 2));
    const isYou = i === o.you, on = o.lit ? clamp(o.lit(i)) : 1, col = isYou ? YOU : mixHex('#2a3060', '#5a64a0', on);
    seat(sx2, sy2, col, span(o.seats ?? 1, i * .03, .4 + i * .03), .95);
    if (isYou && (o.youGlow ?? 0) > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, sx2, sy2, 70, [[0, rgba(AMBER.body, .35 * o.youGlow)], [1, rgba(AMBER.body, 0)]]); c.fillRect(sx2 - 70, sy2 - 70, 140, 140); c.restore(); } }
  if (o.players) for (let k = 0; k < 3; k++) seat(x + (k - 1) * 70, y - ry - 40, '#0a0d24', span(o.players, k * .15, .5 + k * .15));
  if ((o.clock ?? 0) > 0) { c.save(); c.globalAlpha *= o.clock; brass(c, t, x + rx * .32, y + ry * .34, .5, { feet: false, rot: .3 }); c.restore(); }
  if ((o.rev ?? 0) > 0) Y.revolverTop(c, t, x - 10, y - ry * .04, o.revS ?? .36, { ang: o.ang ?? 1.92, a: o.rev });
  c.restore();
}
// ---------------------------------------------------------------- the letter of L.20 → the LAW seal (a ring that fills amber)
export function letterLaw(c, t, x, y, u, fill, o = {}) {
  if (u <= 0) return; const e = expoOut(u);
  c.save(); c.globalAlpha *= clamp(u * 2) * (o.a ?? 1); c.translate(x, y + (1 - e) * 30);
  c.save(); c.rotate(-.05); c.fillStyle = rgba('#02030f', .4); c.fillRect(-248, -158, 300, 380); c.fillStyle = lin(c, 0, -170, 0, 210, [[0, '#f4ecd6'], [1, '#e0d3b2']]); c.fillRect(-260, -170, 300, 380);
  c.fillStyle = '#1f3c8a'; c.font = '600 22px Inter'; c.letterSpacing = '0.16em'; c.fillText('OPEN LETTER', -232, -126); c.letterSpacing = '0em';
  c.fillStyle = rgba('#1f3c8a', .55); for (let i = 0; i < 4; i++) c.fillRect(-232, -100 + i * 22, 240 - (i === 3 ? 80 : 0), 5);
  for (let i = 0; i < 120; i++) { c.beginPath(); c.arc(-226 + (i % 15) * 16, 0 + Math.floor(i / 15) * 16, 4, 0, 7); c.fill(); }   // 400+ signatures (dots)
  c.fillStyle = '#1f3c8a'; c.font = '600 22px Inter'; c.fillText('400+ SCIENTISTS', -232, 170);
  c.restore();
  // the arrow and the LAW seal
  const ax = span(u, .3, .8); c.strokeStyle = rgba(P.cream, .7); c.lineWidth = 3; K.strokeIn(c, [[70, 20], [170, 20]], ax); if (ax > .95) { c.beginPath(); c.moveTo(158, 8); c.lineTo(172, 20); c.lineTo(158, 32); c.stroke(); }
  const sx0 = 300, r = 96;
  c.strokeStyle = rgba(P.cream, .7); c.lineWidth = 3; c.setLineDash([10, 9]); c.beginPath(); c.arc(sx0, 20, r, 0, 7); c.stroke(); c.setLineDash([]);
  if (fill > 0) { c.fillStyle = rgba(AMBER.body, .9); c.beginPath(); c.moveTo(sx0, 20); c.arc(sx0, 20, r - 6, -Math.PI / 2, -Math.PI / 2 + 6.283 * expoOut(fill)); c.closePath(); c.fill();
    c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, sx0, 20, r * 2, [[0, rgba(AMBER.body, .25 * fill)], [1, rgba(AMBER.body, 0)]]); c.fillRect(sx0 - r * 2, 20 - r * 2, r * 4, r * 4); c.restore(); }
  glowText(c, 'LAW', sx0, 38, { size: 50, serif: true, align: 'center', col: fill > .5 ? '#2a1a08' : P.cream, glow: false });
  c.restore();
}
// ---------------------------------------------------------------- end pieces: subscribe pill, pinned comment card, the #74 title card
export function subscribe(c, t, x, y, u, press = 0, uo = 0) {
  if (u <= 0 || uo >= 1) return; const e = expoOut(clamp(u)), dip = 1 - .05 * Math.sin(Math.PI * clamp(press * 2.5)), w = 320, h = 70, f = clamp(press * 3);
  c.save(); c.globalAlpha *= clamp(u * 2) * (1 - expoIn(uo)); c.translate(x, y + (1 - e) * 30 + expoIn(uo) * 24); c.scale(dip, dip);
  c.fillStyle = rgba('#3a2410', .35); c.beginPath(); c.roundRect(-w / 2 + 6, -h / 2 + 10, w, h, h / 2); c.fill();
  c.fillStyle = mixHex('#fbf5e4', '#ffd98a', f * .55); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h / 2); c.fill();
  c.fillStyle = '#3a2410'; c.font = '700 26px Inter'; c.letterSpacing = '0.14em'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SUBSCRIBE', 22, 2); c.letterSpacing = '0em'; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
  c.save(); c.translate(-w / 2 + 46, 0); c.rotate(.25 * Math.sin(Math.PI * 4 * clamp(press)) * (1 - clamp(press)));
  c.fillStyle = '#d99a2a'; c.beginPath(); c.moveTo(-12, 8); c.quadraticCurveTo(-12, -14, 0, -15); c.quadraticCurveTo(12, -14, 12, 8); c.lineTo(15, 11); c.lineTo(-15, 11); c.closePath(); c.fill(); c.beginPath(); c.arc(0, 14, 4, 0, 7); c.fill(); c.restore();
  c.restore();
}
export function pinned(c, t, x, y, u, uo = 0) {
  if (u <= 0 || uo >= 1) return; const e = expoOut(u), w = 470, h = 170;
  c.save(); c.globalAlpha *= clamp(u * 2) * (1 - expoIn(uo)); c.translate(x, y + (1 - e) * 40 + expoIn(uo) * 30); c.rotate(-.03 + .01 * Math.sin(t * .7));
  c.fillStyle = rgba('#3a2410', .3); c.fillRect(-w / 2 + 10, -h / 2 + 14, w, h);
  c.fillStyle = lin(c, 0, -h / 2, 0, h / 2, [[0, '#fbf5e4'], [1, '#efe2c2']]); c.fillRect(-w / 2, -h / 2, w, h);
  c.fillStyle = '#c8473a'; c.beginPath(); c.arc(0, -h / 2 + 6, 10, 0, 7); c.fill();   // the pin
  c.fillStyle = '#1f3c8a'; c.font = '700 30px Inter'; c.letterSpacing = '0.14em'; c.textAlign = 'center'; c.fillText('PINNED COMMENT', 0, -6);
  c.font = '600 22px Inter'; c.fillStyle = '#5a6fa6'; c.fillText('THE WAITLIST · HOW THESE FILMS ARE MADE', 0, 40); c.letterSpacing = '0em'; c.textAlign = 'left';
  c.restore();
}
export function title74(c, t, x, y, u, uo = 0) {
  if (u <= 0 || uo >= 1) return;
  c.save(); c.globalAlpha *= 1 - expoIn(uo);
  const a = span(u, 0, .3); c.fillStyle = rad(c, x, y, 620, [[0, rgba('#2a1a0c', .42 * a)], [.6, rgba('#2a1a0c', .2 * a)], [1, rgba('#2a1a0c', 0)]]); c.fillRect(x - 700, y - 400, 1400, 800);
  mt(c, 'FILM #74 · ON YOUR SCREEN NOW', x, y - 96, { size: 22, align: 'center', col: '#fff1cf', spacing: .24, in: span(u, 0, .4) });
  mt(c, 'Your Life in 2050', x, y + 10, { size: 96, serif: true, align: 'center', col: '#fff8e8', in: span(u, .1, .6) });
  mt(c, 'IF WE GET AI RIGHT', x, y + 78, { size: 36, align: 'center', col: '#ffd982', spacing: .2, in: span(u, .45, 1) });
  c.restore();
}
// ---------------------------------------------------------------- soft carriers (out: { k: 'fn', fn })
export const irisSoft = (cf, o = {}) => (ctx, u, dA, dB, t) => {
  const [cx, cy, r0] = typeof cf === 'function' ? cf(t) : cf, e = sineIO(clamp(u)), R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02;
  const r = Math.sqrt(r0 * r0 + (R * R - r0 * r0) * e), zA = 1 + e * (o.pushA ?? .3);
  K.outer({ k: zA, e: cx - cx * zA, f: cy - cy * zA }, () => dA(ctx));
  const k = lerp(o.k0 ?? .7, 1, e), bx = lerp(cx, W / 2, e), by = lerp(cy, H / 2, e);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip();
  K.outer({ k, e: bx - W / 2 * k, f: by - H / 2 * k }, () => dB(ctx)); ctx.restore();
  if (e < .98 && o.rim !== false) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = rgba(o.rim || '#fff2c4', .8 * (1 - e)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.restore(); }
};
// reverse iris: A shrinks into a circle of B (B pulls back to identity around it); cf(t) = [cx, cy, r1] the circle in B's final frame
export const irisBack = (cf, o = {}) => (ctx, u, dA, dB, t) => {
  const [cx, cy, r1] = typeof cf === 'function' ? cf(t) : cf, e = sineIO(clamp(u)), R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02;
  const r = Math.sqrt(R * R + (r1 * r1 - R * R) * e), zB = lerp(o.zB ?? 1.6, 1, e);
  K.outer({ k: zB, e: cx - cx * zB, f: cy - cy * zB }, () => dB(ctx));
  const k = lerp(1, Math.max(.04, r1 * 2.2 / H), e), ax = lerp(W / 2, cx, e), ay = lerp(H / 2, cy, e);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip();
  K.outer({ k, e: ax - W / 2 * k, f: ay - H / 2 * k }, () => dA(ctx)); ctx.restore();
  if (o.rim !== false && e > .02) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = rgba(o.rim || '#fff2c4', .7 * e * (1 - span(e, .9, 1))); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.restore(); }
};
export const portalSoft = (wf, o = {}) => (ctx, u, dA, dB, t) => {   // o.log: zoom in the log domain (constant relative speed, no burst near z = 1)
  const win = typeof wf === 'function' ? wf(t) : wf, e = sineIO(clamp(u)), cx = win[0] + win[2] / 2, cy = win[1] + win[3] / 2, zEnd = Math.max(W / win[2], H / win[3]) * 1.04;
  const z = o.log ? Math.exp(Math.log(zEnd) * e) : Math.sqrt(1 + (zEnd * zEnd - 1) * e), g = Math.log(z) / Math.log(zEnd);
  const ox = lerp(cx, W / 2, g), oy = lerp(cy, H / 2, g), mA = { k: z, e: ox - cx * z, f: oy - cy * z };
  K.outer(mA, () => dA(ctx));
  const kb0 = Math.max(win[2] / W, win[3] / H), kb = Math.exp(lerp(Math.log(kb0), Math.log(1 / zEnd), g)) * z;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(mA.e + win[0] * z, mA.f + win[1] * z, win[2] * z, win[3] * z); ctx.clip();
  K.outer({ k: kb, e: ox - W / 2 * kb, f: oy - H / 2 * kb }, () => dB(ctx)); ctx.restore();
};
// the reverse: B (the room) pulls back out of A (the view inside its window): win(t) is the window rect in B's final frame
export const portalBack = (wf, o = {}) => (ctx, u, dA, dB, t) => portalSoft(wf, o)(ctx, 1 - u, dB, dA, t);
// draw a whole full-frame scene (fn(ctx)) inside a rect [x, y, w, h] of the current space (cover-fit), clipped: a window view, a framed picture
export function inset(ctx, r, fn) {
  const [x, y, w, h] = r, k = Math.max(w / W, h / H); let M = null;
  K.scr(ctx, (c) => { M = c.getTransform(); });
  ctx.save(); ctx.setTransform(M.a, M.b, M.c, M.d, M.e, M.f); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  K.zoomed({ k, e: x + w / 2 - W / 2 * k, f: y + h / 2 - H / 2 * k }, () => fn(ctx));
  ctx.restore();
}
// ---------------------------------------------------------------- bedroom26: your bedroom, 2026 morning (2.5D cards, home cam = design coords)
// o.view(ctx) draws the full-frame scene seen through the window (cover-fit, so portalSoft/portalBack hand over pixel-exactly),
// o.you [x, base, h, walkPhase|null, look], o.clock (0..1 the brass clock on the nightstand), o.ns (0..1 the nightstand), o.sun (0..1 beam).
// Returns { win: screen rect of the window, clock: [sx, sy, sr], nsTop: screen rect of the nightstand top }.
export const ROOM = { win: [1120, 150, 470, 480], ns: [150, 792, 300, 18], clock: [300, 724], Zw: 4200, Zn: 1700 };
const sp = (cam, Z, x, y) => K.project(cam, Z, x, y) || [x, y, 1];
export function bedroom26(ctx, t, cam, L, o = {}) {
  const out = {}, [wx, wy, ww, wh] = ROOM.win;
  const wall = mixHex('#e6cba4', L.light, .25), wallS = mixHex('#b8957a', L.shade, .35), wood = mixHex('#8a5a3a', L.shade, .2);
  K.stage(ctx, cam, [
    [ROOM.Zw, () => {
      ctx.fillStyle = lin(ctx, 0, -300, 0, 900, [[0, wallS], [.5, wall], [1, mixHex(wall, wallS, .4)]]); ctx.fillRect(-1600, -900, W + 3200, 1800);
      const a = sp(cam, ROOM.Zw, wx, wy), b = sp(cam, ROOM.Zw, wx + ww, wy + wh); out.win = [a[0], a[1], b[0] - a[0], b[1] - a[1]];
      if (o.view) inset(ctx, out.win, o.view); else { ctx.fillStyle = '#9fc0e8'; ctx.fillRect(wx, wy, ww, wh); }
      ctx.fillStyle = mixHex('#f4ecd8', L.light, .2); for (const [p, q, r, s] of [[wx - 20, wy - 20, ww + 40, 20], [wx - 20, wy + wh, ww + 40, 24], [wx - 20, wy - 20, 20, wh + 40], [wx + ww, wy - 20, 20, wh + 40], [wx + ww / 2 - 5, wy, 10, wh], [wx, wy + wh * .42, ww, 8]]) ctx.fillRect(p, q, r, s);
      // the morning light: a warm patch on the floor and wall, breathing with the clouds
      const br = .8 + .2 * Math.sin(t * .37) * Math.sin(t * .23 + 1); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba('#ffd59a', .16 * br * (o.sun ?? 1));
      ctx.beginPath(); ctx.moveTo(wx, wy + wh + 20); ctx.lineTo(wx + ww, wy + wh + 20); ctx.lineTo(wx + ww - 240, 1100); ctx.lineTo(wx - 520, 1100); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.fillStyle = lin(ctx, 0, 880, 0, 1200, [[0, wood], [1, mixHex(wood, '#1a1430', .5)]]); ctx.fillRect(-1600, 880, W + 3200, 700);
      ctx.fillStyle = rgba('#000000', .12); ctx.fillRect(-1600, 872, W + 3200, 10);   // skirting
      // a framed print: a warm sun over hills
      ctx.fillStyle = mixHex('#3a4a7a', L.shade, .2); ctx.fillRect(470, 250, 270, 190); ctx.fillStyle = mixHex('#efd9a6', L.light, .2); ctx.fillRect(488, 268, 234, 154);
      ctx.fillStyle = '#e9a24a'; ctx.beginPath(); ctx.arc(640, 330, 26, 0, 7); ctx.fill(); ctx.fillStyle = '#6f9a5a'; ctx.beginPath(); ctx.moveTo(488, 422); ctx.quadraticCurveTo(560, 350, 640, 392); ctx.quadraticCurveTo(690, 370, 722, 380); ctx.lineTo(722, 422); ctx.fill();
    }],
    [2600, () => {   // curtains (swaying), the unmade bed on the left
      const s = Math.sin(t * .8) * 8 + Math.sin(t * 1.9) * 3;
      for (const [x0, x1, d] of [[1000, 1130, 1], [1590, 1700, -1]]) { ctx.fillStyle = lin(ctx, x0, 0, x1, 0, [[0, mixHex('#d9b27a', L.shade, .25)], [1, mixHex('#f3d8a4', L.light, .3)]]);
        ctx.beginPath(); ctx.moveTo(x0, 90); ctx.lineTo(x1, 90); ctx.quadraticCurveTo(x1 - 10 * d + s, 420, x1 + s * 1.4 * d, 760); ctx.lineTo(x0 + s * d, 760); ctx.quadraticCurveTo(x0 + 10 * d + s, 420, x0, 90); ctx.fill(); }
      ctx.fillStyle = mixHex('#6a4a34', L.shade, .2); ctx.fillRect(-200, 600, 70, 340);   // headboard
      ctx.fillStyle = lin(ctx, 0, 700, 0, 960, [[0, mixHex('#f3ead6', L.light, .3)], [1, mixHex('#c9bba0', L.shade, .3)]]); ctx.beginPath(); ctx.roundRect(-150, 720, 760, 220, 28); ctx.fill();
      ctx.fillStyle = lin(ctx, 0, 740, 0, 960, [[0, mixHex('#6a86c4', L.light, .2)], [1, mixHex('#3e5a9a', L.shade, .25)]]); ctx.beginPath(); ctx.moveTo(-60, 770); ctx.quadraticCurveTo(200, 730 + 6 * Math.sin(t * .5), 420, 780); ctx.quadraticCurveTo(560, 800, 600, 860); ctx.lineTo(600, 950); ctx.lineTo(-60, 950); ctx.closePath(); ctx.fill();   // blanket thrown back
      if (o.you) { const [x, base, h, ph, lk] = o.you; K.you(ctx, t, x, base, h, ph != null ? { walk: ph, pose: 'walk', dir: 1, look: lk } : { dir: 1, look: lk ?? .35 }); }
    }],
    [ROOM.Zn, () => {   // the nightstand with the brass clock (warm, the hero of T.07)
      const [nx, ny, nw, nh] = ROOM.ns, a = o.ns ?? 1; if (a <= 0) return;
      ctx.save(); ctx.globalAlpha *= a;
      ctx.fillStyle = lin(ctx, 0, ny, 0, ny + 300, [[0, wood], [1, mixHex(wood, '#1a1430', .45)]]); ctx.fillRect(nx + 14, ny + nh, nw - 28, 300);
      ctx.fillStyle = mixHex(wood, '#ffd59a', .25); ctx.fillRect(nx, ny, nw, nh); ctx.fillStyle = rgba('#000', .18); ctx.fillRect(nx + 30, ny + 70, nw - 60, 4);
      if ((o.clock ?? 1) > 0) { ctx.save(); ctx.globalAlpha *= o.clock ?? 1; ctx.fillStyle = rgba('#2a1a10', .3); ctx.beginPath(); ctx.ellipse(ROOM.clock[0] + 8, ny + 2, 70, 8, 0, 0, 7); ctx.fill(); brass(ctx, t, ROOM.clock[0], ROOM.clock[1], 1); ctx.restore(); }
      ctx.restore();
    }],
  ]);
  const c = sp(cam, ROOM.Zn, ROOM.clock[0], ROOM.clock[1]); out.clock = [c[0], c[1], 62 * c[2]];
  const p = sp(cam, ROOM.Zn, ROOM.ns[0], ROOM.ns[1]), q = sp(cam, ROOM.Zn, ROOM.ns[0] + ROOM.ns[2], ROOM.ns[1] + ROOM.ns[3]); out.nsTop = [p[0], p[1], q[0] - p[0], q[1] - p[1]];
  return out;
}
