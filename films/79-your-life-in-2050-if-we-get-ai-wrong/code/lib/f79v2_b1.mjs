// Film 79 v2 · BUILDER B1 kit (c02–c04). Own file: no shared lib is changed. Exports are new pieces only.
//   T(ctx, s, x, y, size, uIn, uOut, o)       a text line that rises out of its mask and sinks back into it (never a fade)
//   wipeClip / wipeBar / strike                 the pale-ink wipe and the crimson strike (copied from scenes/c01.mjs)
//   look50(v, h)                                a 2050 way-street light: night, no moon, colours drained (owner note 2.12.: a real worst case)
//   grade2050(ctx, a)                           screen grade over a drawn street: desaturate, cold, darker (crimson is re-lit afterwards)
//   street2050(ctx, t, cam, v, o)               street50 + decay + the grade + machine light re-lit (crimson only from machine sources),
//                                               your yellow door kept as a dull, unlit ochre (the last thing standing), every window black
//   stamp(ctx, s, x, y, u, o)                   a pale rubber stamp (THIS FILM, NOT OURS) that drops onto the page
//   tick / cross / boxMark                      small marks for EXPL rows (amber tick, crimson strike, an empty consent box)
//   bigNum(ctx, s, x, y, size, u, o)            a big serif number that rolls up in its mask
//   eyeIcon, switchFlat, dial, sealRing         small explainer props (flat, no faces)
import * as K from './f79_kit.mjs';
import * as Y from './f79_cyl.mjs';
import * as X from './f79_x2.mjs';
import * as S from './f79_street.mjs';
import { street50, look, grass } from './f79_street50.mjs';
import { pinned } from './f79_ground.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, rad, lin, prng, project, CARM, AMBER, expoOut, quartIO, sineIO } = K;
export const PALE = '#b8c4f0', INK = X.INK, RISK = X.RISK, YOU = X.YOU, REST = X.REST;
export const PALEFIG = { base: '#c9d2f4', lit: '#eef2ff', shade: '#8f9ad0', deep: '#6a74a8', hem: .44 };

// ---------------------------------------------------------------- text in / out through its mask
// draw in the current transform when already inside a scr()/local transform, else in screen space (applies the carrier zoom)
function here(ctx, fn) { const m = ctx.getTransform(); if (m.a === 1 && m.b === 0 && m.c === 0 && m.d === 1 && m.e === 0 && m.f === 0) K.scr(ctx, fn); else { ctx.save(); fn(ctx); ctx.restore(); } }
export function T(ctx, s, x, y, size, uIn = 1, uOut = 0, o = {}) {
  if (uIn <= 0 || uOut >= 1) return;
  here(ctx, (c) => {
    if (uOut > 0) { const k = expoOut(uOut) * size * 1.25 * (o.sink ?? 1); c.save(); c.beginPath(); const w = K.measure(s, size, o.serif ?? false, o.weight ?? 600) * (1 + (o.spacing ?? 0) * 1.4) + size * 2;
      const x0 = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w + size : x - size; c.rect(x0, y - size * 1.25, w, size * 1.57); c.clip();
      K.glowText(c, s, x, y + k, { size, serif: o.serif ?? false, weight: o.weight ?? 600, col: o.col ?? P.cream, align: o.align, spacing: o.spacing, glow: false }); c.restore(); return; }
    const e = K.rise(uIn), dy = (1 - e) * size * 1.15; c.save();
    const w = K.measure(s, size, o.serif ?? false, o.weight ?? 600) * (1 + (o.spacing ?? 0) * 1.4) + size * 2, x0 = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w + size : x - size;
    c.beginPath(); c.rect(x0, y - size * 1.25, w, size * 1.57); c.clip();
    K.glowText(c, s, x, y + dy, { size, serif: o.serif ?? false, weight: o.weight ?? 600, col: o.col ?? P.cream, align: o.align, spacing: o.spacing, glow: false }); c.restore();
  });
}
// in/out envelope of an element living from a to b
export const env = (t, a, b, inD = .5, outD = .45) => [span(t, a, a + inD), span(t, b - outD, b)];

// ---------------------------------------------------------------- pale ink + crimson strike (from c01)
export function wipeClip(ctx, u, dir = 1) { const x = lerp(-60, W + 60, quartIO(u)); ctx.beginPath(); if (dir > 0) ctx.rect(x, -10, W - x + 80, H + 20); else ctx.rect(-80, -10, x + 80, H + 20); ctx.clip(); return x; }
export function wipeBar(ctx, x, u) { if (u <= 0 || u >= 1) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, x - 70, 0, x + 70, 0, [[0, rgba(PALE, 0)], [.5, rgba('#dfe6ff', .22 * Math.sin(Math.PI * u))], [1, rgba(PALE, 0)]]); ctx.fillRect(x - 70, 0, 140, H); ctx.restore(); }
export function strike(ctx, pts, u, w = 7) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = CARM.hot; ctx.lineWidth = w; ctx.lineCap = 'round'; K.strokeIn(ctx, pts, expoOut(u)); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CARM.hot, .25); ctx.lineWidth = w * 3; K.strokeIn(ctx, pts, expoOut(u)); ctx.restore(); }

// ---------------------------------------------------------------- 2050 way-street look (night, drained)
export function look50(v, h = 21.2) {
  const L = look(v, h);
  for (const k of ['wall', 'wallS', 'roof', 'roofS', 'leaf', 'leafS', 'grass', 'road', 'roadS', 'walk', 'light', 'haze', 'low', 'top']) L[k] = mixHex(L[k], '#2a3050', .25);
  L.night = Math.min(L.night, .5);   // few stars: the sky is a dead lid, not a postcard
  L.v = v; return L;
}
export function grade2050(ctx, a = 1, o = {}) {
  if (a <= 0) return;
  K.scr(ctx, (c) => {
    c.globalCompositeOperation = 'saturation'; c.globalAlpha = .72 * a; c.fillStyle = '#7a7a7a'; c.fillRect(-W, -H, W * 3, H * 3);
    c.globalCompositeOperation = 'color'; c.globalAlpha = .28 * a; c.fillStyle = '#26305e'; c.fillRect(-W, -H, W * 3, H * 3);
    c.globalCompositeOperation = 'multiply'; c.globalAlpha = (o.dark ?? .55) * a; c.fillStyle = '#5a6496'; c.fillRect(-W, -H, W * 3, H * 3);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    // a cold ground fog low over the road (emptiness), and a heavy vignette
    c.fillStyle = lin(c, 0, H * .48, 0, H * .72, [[0, rgba('#8a96c8', 0)], [.5, rgba('#8a96c8', .07 * a)], [1, rgba('#8a96c8', 0)]]); c.fillRect(-W, H * .48, W * 3, H * .24);
    c.fillStyle = rad(c, W / 2, H * .48, W * .78, [[0, rgba('#02030f', 0)], [.7, rgba('#02030f', .18 * a)], [1, rgba('#02030f', .55 * a)]]); c.fillRect(-W, -H, W * 3, H * 3);
  });
}
// the machine's light after the grade (way 1): the tower band, the one lamp on its grid, the crimson cable, gantry status lights, the fence glow
function machineLights(ctx, t, cam, a = 1) {
  K.card(ctx, cam, 7000, () => {
    const top = 668 - 520, by = top + 52, br = .92 + .08 * Math.sin(t * .9);
    pinned(ctx, cam, 7000, 960, 668, () => {   // the tower stands in the road: glued to the ground like street50 draws it
      K.carmGlow(ctx, 960, top + 62, 520, .2 * a * br);
      K.lightBand(ctx, t, 891, by, 1029, by, 6.75, a); K.lightBand(ctx, t, 1029, by, 1071, by + 12.6, 6, a * .8); });
    const g = (x, base, h, sp = .35) => { const w = h * .9, tr = x - w * .4 + w * .8 * (.5 + .5 * Math.sin(t * sp + x * .01)); ctx.fillStyle = rgba(CARM.hot, .8 + .2 * Math.sin(t * 2 + x)); ctx.fillRect(tr - 3, base - h + h * .09, 6, 3); K.carmGlow(ctx, tr, base - h + h * .09, 16, .25 * a); };
    g(1250, 600, 230);
  });
  K.card(ctx, cam, 4200, () => {
    const h = 150, x = 600, base = 712, hx = x + h * .15, hy = base - h + h * .03;
    pinned(ctx, cam, 4200, 600, 712, () => {   // the grid lamp, its pool and cable (glued to the ground like street50 draws them)
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = lin(ctx, 0, hy, 0, base, [[0, rgba('#ffb8c8', .26 * a)], [1, rgba(CARM.hot, .03 * a)]]);
    ctx.beginPath(); ctx.moveTo(hx - 4.5, hy); ctx.lineTo(hx + 4.5, hy); ctx.lineTo(hx + h * .26, base + 6); ctx.lineTo(hx - h * .26, base + 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rad(ctx, hx, base + 4, h * .3, [[0, rgba(CARM.hot, .16 * a)], [1, rgba(CARM.hot, 0)]]); ctx.beginPath(); ctx.ellipse(hx, base + 4, h * .3, h * .07, 0, 0, 7); ctx.fill();
    ctx.restore();
    ctx.fillStyle = mixHex('#ffe3ea', '#ffffff', .4); ctx.fillRect(hx - 4.5, hy - 1.5, 9, 2.4); K.carmGlow(ctx, hx, hy, 34, .38 * a);
    ctx.strokeStyle = rgba(CARM.hot, .6 * a); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(600, 712); ctx.quadraticCurveTo(780, 730, 960, 690); ctx.stroke(); });
    pinned(ctx, cam, 4200, 960, 760, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 664, 0, 760, [[0, rgba(CARM.hot, 0)], [1, rgba(CARM.hot, .07 * a)]]); ctx.fillRect(280, 664, 1360, 96); ctx.restore(); });
    const w = 300 * .9, tr = 330 - w * .4 + w * .8 * (.5 + .5 * Math.sin(t * .35 + 3.3)); ctx.fillStyle = rgba(CARM.hot, .9); ctx.fillRect(tr - 3, 668 - 300 + 27, 6, 3); K.carmGlow(ctx, tr, 668 - 273, 20, .3 * a);
  });
}
// black windows (no human light anywhere), a dull ochre door, grime streaks under the sills
// tree crowns of street50 (card 2600: trees at 420 / 1530, s 1.05, base 860; card 4200: 650 / 1250, s .55, base 690): windows are painted around them
function crowns(t, Z) { const list = Z === 2600 ? [[420, 860, 1.05], [1530, 860, 1.05]] : [[650, 690, .55], [1250, 690, .55]]; const out = [];
  for (const [x, base, s] of list) { const sway = Math.sin(t * .8 + x * .01) * 4 * s * 1.6, cr = 95 * s, cx = x + sway, cy = base - 150 * s - cr * .55; out.push([cx, cy, cr * 1.04], [cx - cr * .55, cy + cr * .3, cr * .66], [cx + cr * .6, cy + cr * .25, cr * .64], [x, base - 75 * s, 12 * s]); }
  return out; }
function clipOut(ctx, holes) { ctx.beginPath(); ctx.rect(-4000, -4000, 12000, 12000); for (const [x, y, r] of holes) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2, true); } ctx.clip('evenodd'); }
function deadWindows(ctx, g, L, k = 1, holes = null) {
  if (!g || !g.win) return;
  ctx.save(); if (holes) clipOut(ctx, holes);
  for (const [x, y, w, h] of g.win) {
    ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#0a0d22'], [1, '#04050f']]); ctx.fillRect(x, y, w, h);
    ctx.fillStyle = rgba('#9aa6d8', .07); ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w * .35, y); ctx.lineTo(x + w * .5, y); ctx.lineTo(x + w * .15, y + h); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, y + h, 0, y + h + h * 1.1 * k, [[0, rgba('#05060f', .35)], [1, rgba('#05060f', 0)]]); ctx.fillRect(x + w * .1, y + h + 4, w * .12, h * 1.1 * k); ctx.fillRect(x + w * .7, y + h + 4, w * .08, h * .8 * k);
  }
  ctx.restore();
}
function dullDoor(ctx, d, a = 1) {
  if (!d) return; const [x, y, w, h] = d;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#a8893e'], [1, '#6e5424']]); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = rgba('#14101e', .35); ctx.fillRect(x + w * .78, y + h * .5, 4, 4); ctx.fillRect(x, y + h * .55, w, h * .03);
  ctx.restore();
}
// the sagging dead power line, leaf drifts, tall dry grass at the kerb (decay without ruins)
function decayNear(ctx, t, L, v, out) {
  ctx.strokeStyle = rgba('#05060f', .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-200, 470); ctx.quadraticCurveTo(700, 720 + Math.sin(t * .6) * 6, 1500, 520); ctx.stroke();
  ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-200, 500); ctx.quadraticCurveTo(820, 790 + Math.sin(t * .5 + 1) * 8, 1700, 560); ctx.stroke();
  const r = prng(77);
  const pin = out?.pin || ((u, vv, fn) => fn());   // street50's pin: glue a design point of card 2600 to the ground
  for (let k = 0; k < 22; k++) { const x = -150 + r() * 2200, y = 1065 + r() * 50, rw = 10 + r() * 8, ro = r() * 3; pin(x, y, () => { ctx.fillStyle = mixHex(k % 2 ? '#5a4a3a' : '#40384a', L.shade, .3); ctx.beginPath(); ctx.ellipse(x, y, rw, 4, ro, 0, 7); ctx.fill(); }); }
  if (v === 'overgrown') for (let k = 0; k < 14; k++) { const gx = 30 + k * 150 + (k % 3) * 30; pin(gx, 1102, () => grass(ctx, t, gx, 1102, 120 + (k % 4) * 30, { ...L, grass: mixHex(L.grass, '#8a8a6a', .35), light: mixHex(L.light, '#9a9a7a', .2) }, 10, k + 90)); }
}
// the whole 2050 way-street. o passes through to street50 (gone, swing, cam…); o.grade (0..1, default 1); o.lights (machine light 0..1)
export function street2050(ctx, t, cam, v, o = {}) {
  const L = o.L || look50(v, o.hour);
  const { post, near, ...rest } = o;
  // the shared street50 now paints 2050 windows dark itself (darkHouse) and has its own lighter grade: B1 switches that grade off
  // (grade: 0) and applies the night grade below, then re-lights the machine (crimson only from machine sources)
  const out = street50(ctx, t, cam, L, { ...rest, v, sunAt: [-6000, -6000], grade: 0,
    near: (c, tt, ou) => { if (o.decay !== false) decayNear(c, tt, L, v, ou); if (v === 'overgrown') swingSeat(c, tt, ou, L); if (near) near(c, tt, ou); } });
  grade2050(ctx, o.grade ?? 1, o);
  if (v === 'machine') machineLights(ctx, t, cam, o.lights ?? 1);
  // your yellow door: the last made thing standing (way 1: on the footing) – dull, unlit
  if (o.door !== false && v === 'machine') K.card(ctx, cam, 2600, () => dullDoor(ctx, [-330 + 560 * .16, 800 - 470 * .34, 560 * .2, 470 * .34], o.doorA ?? 1));
  if (post) post(ctx, t, out);
  return out;
}
// the swing (way 2) drawn with more body: ropes, a plank with a shadow, slight twist (it is the wow V.08)
function swingSeat(ctx, t, out, L) {
  if (!out.swing) return;
  if (out.pin && out.swingPin && !out._sw) { out._sw = 1; out.pin(out.swingPin[0], out.swingPin[1], () => swingSeat(ctx, t, out, L)); out._sw = 0; return; }
  const [sx, sy] = out.swing, a = .32 * Math.sin(t * 1.55) + .06 * Math.sin(t * 3.7 + 1), len = 210, x0 = sx - Math.sin(a) * len, y0 = sy - Math.cos(a) * len;
  ctx.save(); ctx.strokeStyle = mixHex('#a8987a', L.shade, .3); ctx.lineWidth = 3.5;
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x0 + k * len * .14, y0); ctx.lineTo(sx + k * len * .15, sy); ctx.stroke(); }
  ctx.translate(sx, sy); ctx.rotate(a * .6); ctx.fillStyle = mixHex('#6a4a34', L.light, .12); ctx.beginPath(); ctx.roundRect(-len * .21, -6, len * .42, 13, 3); ctx.fill();
  ctx.fillStyle = mixHex('#8a6a4a', L.light, .2); ctx.fillRect(-len * .21, -6, len * .42, 3); ctx.restore();
  ctx.fillStyle = rgba('#03040f', .35); ctx.beginPath(); ctx.ellipse(sx, sy + 150 + 0 * a, 40 + 12 * Math.abs(Math.cos(a)), 7, 0, 0, 7); ctx.fill();
}
// ---------------------------------------------------------------- explainer props
export function stamp(ctx, s, x, y, u, o = {}) {   // a pale rubber stamp that drops onto the page (u 0..1), rotated, slight overshoot
  if (u <= 0) return; const e = expoOut(u), k = lerp(1.5, 1, e) + .04 * Math.sin(Math.PI * clamp(u * 1.6)) ;
  here(ctx, (c) => { c.translate(x, y); c.rotate(o.rot ?? -.08); c.scale(k, k); c.globalAlpha = clamp(u * 3) * (o.a ?? 1);
    const size = o.size ?? 44, w = K.measure(s, size, false, 700) * 1.3 + 50;
    c.strokeStyle = o.col ?? PALE; c.lineWidth = 4; c.beginPath(); c.roundRect(-w / 2, -size * .95, w, size * 1.45, 8); c.stroke(); c.lineWidth = 1.5; c.beginPath(); c.roundRect(-w / 2 + 7, -size * .95 + 7, w - 14, size * 1.45 - 14, 5); c.stroke();
    K.glowText(c, s, 0, size * .28, { size, weight: 700, align: 'center', col: o.col ?? PALE, spacing: .18, glow: false }); });
}
export function tick(ctx, x, y, s, u, col = YOU) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; K.strokeIn(ctx, [[x - 14 * s, y], [x - 3 * s, y + 12 * s], [x + 18 * s, y - 16 * s]], expoOut(u)); ctx.restore(); }
export function boxMark(ctx, x, y, s, u, col = RISK, filled = 0) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.strokeStyle = col; ctx.lineWidth = 3; const e = expoOut(u), z = 44 * s; ctx.beginPath(); ctx.rect(x - z / 2 * e, y - z / 2 * e, z * e, z * e); ctx.stroke(); if (filled > 0) tick(ctx, x, y, s, filled); ctx.restore(); }
export function bigNum(ctx, s, x, y, size, u, o = {}) {   // digits roll up in their mask, staggered
  if (u <= 0) return; here(ctx, (c) => { c.save(); c.font = `${size}px "Instrument Serif"`; const total = c.measureText(s).width; let xx = o.align === 'center' ? x - total / 2 : o.align === 'right' ? x - total : x;
    for (let i = 0; i < s.length; i++) { const ch = s[i], w = c.measureText(ch).width, e = expoOut(span(u, i * .06, .6 + i * .06)); c.save(); c.beginPath(); c.rect(xx - 6, y - size * 1.02, w + 12, size * 1.28); c.clip();
      K.glowText(c, ch, xx, y + (1 - e) * size * 1.1, { size, serif: true, col: o.col ?? P.cream, glow: false }); c.restore(); xx += w; }
    c.restore(); });
}
export function eyeIcon(ctx, x, y, r, open, col = PALE) {   // a lab's eye (flat line drawing, no face): open 0..1
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round'; const h = r * .55 * open;
  ctx.beginPath(); ctx.moveTo(x - r, y); ctx.quadraticCurveTo(x, y - h * 1.6, x + r, y); ctx.quadraticCurveTo(x, y + h * 1.6, x - r, y); ctx.stroke();
  if (open > .15) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * .28 * open, 0, 7); ctx.fill(); }
  if (open < .5) for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(x + k * r * .35, y + r * .12); ctx.lineTo(x + k * r * .42, y + r * .38); ctx.stroke(); }
  ctx.restore();
}
export function switchFlat(ctx, x, y, s, on, t) {   // a flat wall switch (plate + toggle), on 0..1 lights amber
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = rgba('#02030f', .45); ctx.beginPath(); ctx.roundRect(-86, -126, 186, 266, 22); ctx.fill();
  ctx.fillStyle = lin(ctx, -90, -130, 90, 130, [[0, '#2a3474'], [1, '#141c50']]); ctx.beginPath(); ctx.roundRect(-90, -130, 180, 260, 22); ctx.fill();
  ctx.strokeStyle = rgba(PALE, .4); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#070b26'; ctx.beginPath(); ctx.roundRect(-34, -80, 68, 160, 14); ctx.fill();
  const a = lerp(.45, -.45, expoOut(clamp(on))), ty = Math.sin(a) * -60;
  ctx.fillStyle = lin(ctx, 0, ty - 50, 0, ty + 50, [[0, '#6c7cc0'], [1, '#2a3474']]); ctx.beginPath(); ctx.roundRect(-26, ty - 46, 52, 92, 12); ctx.fill();
  const l = clamp(on * 1.4 - .3), br = .9 + .1 * Math.sin(t * 2.2);
  ctx.fillStyle = l > 0 ? mixHex('#3a2a20', AMBER.body, l) : '#1a1430'; ctx.beginPath(); ctx.arc(0, -104, 9, 0, 7); ctx.fill();
  if (l > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 0, -104, 70, [[0, rgba(AMBER.core, .55 * l * br)], [1, rgba(AMBER.body, 0)]]); ctx.fillRect(-70, -174, 140, 140); }
  ctx.restore();
}
export function dial(ctx, x, y, r, v, t, o = {}) {   // a strictness dial 0..1 (flat), needle eases to v
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = rgba('#02030f', .4); ctx.beginPath(); ctx.arc(6, 8, r * 1.05, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, -r, -r, r, r, [[0, '#26306a'], [1, '#121a48']]); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PALE, .35); ctx.lineWidth = 2; ctx.stroke();
  const a0 = Math.PI * .8, a1 = Math.PI * 2.2;
  ctx.strokeStyle = rgba(INK.sub, .5); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r * .78, a0, a1); ctx.stroke();
  ctx.strokeStyle = o.col ?? YOU; ctx.beginPath(); ctx.arc(0, 0, r * .78, a0, lerp(a0, a1, v)); ctx.stroke();
  const a = lerp(a0, a1, v) + .02 * Math.sin(t * 1.7 + x); ctx.strokeStyle = P.cream; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * .66, Math.sin(a) * r * .66); ctx.stroke();
  ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(0, 0, 8, 0, 7); ctx.fill();
  ctx.restore();
}
export function sealRing(ctx, x, y, r, t, o = {}) {   // the empty dashed seal of a LAW (nothing inside yet)
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * .08); ctx.strokeStyle = o.col ?? rgba(PALE, .8); ctx.lineWidth = 4; ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  ctx.lineWidth = 2; ctx.setLineDash([6, 10]); ctx.beginPath(); ctx.arc(0, 0, r * .78, 0, 7); ctx.stroke(); ctx.restore();
}
// a page (letter, log, card) on the night ground: dark paper with pale ink edges
export function sheet(ctx, x, y, w, h, o = {}) {
  ctx.save(); ctx.fillStyle = rgba('#02030f', .45); ctx.beginPath(); ctx.roundRect(x + 10, y + 14, w, h, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, o.top ?? '#1c2560'], [1, o.bot ?? '#111845']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
  ctx.strokeStyle = rgba(PALE, .45); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
// a flat agent ring (small, crimson; the machine is a ring, never a robot)
export function agent(ctx, t, x, y, r = 16, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  K.carmGlow(ctx, x, y, r * 2.6, .25);
  ctx.strokeStyle = rgba(CARM.core, .9); ctx.lineWidth = 2.5; const p = (t * .6 + x * .003) % 1; ctx.beginPath(); ctx.arc(x, y, r * (1.25 - .4 * p), 0, 7); ctx.globalAlpha *= 1; ctx.stroke();
  ctx.fillStyle = rad(ctx, x, y, r * .7, [[0, CARM.core], [1, CARM.hot]]); ctx.beginPath(); ctx.arc(x, y, r * .6, 0, 7); ctx.fill();
  ctx.restore();
}
export { Y, X, S };
