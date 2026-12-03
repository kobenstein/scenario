// Film 79 v2 · YOUR STREET (the #74 street, same geometry and house colours) in the variants of v2 (docs/MOTION.md §5):
//   'empty'     the hook, 2050: intact, nobody, no car, no voice, no light in any window, the alarm clock lying on the centre line (o.clock)
//   'machine'   way 1, loss of control: the houses taken down to footings and studs by flat gantry machines, the FENCE across the street,
//               the TOWER standing in the road, a single streetlight lit on the machine's grid (crimson cable). o.gone 0..1 (or fn(i))
//   'overgrown' way 2, bioweapon: everything standing, empty, grass through the asphalt, vines on the facades, a swing moving (o.swing)
//   'dark'      way 3, race/war: night, a dark city skyline behind, every window dark, red ALERT screens (o.alert 0..1). No fire, no ruins.
//   'fading'    way 4, the slow slide: daylight, everything works (cars with crates), people on the pavements fade out one by one (o.fade(i) 0..1)
//   'today'     the end, 2026: parked cars, warm windows, people (o.people), alive. A little warmer than the rest (solution part).
// Cards (cam3 at 0,0,0 = eye level down the street, VP 960/560): sky 40000 · hills/town 16000 · far 7000 · mid 4200 · near 2600 · FOCUS 1700 · fore 1150.
// 2050 LOOK RULES (all variants except 'today'; docs/MOTION.md §3a): a cold, desaturated night street. NO lit window anywhere (dark empty
// glass, some blinds half down, nothing broken: the script says "Nothing here is broken"), dead lamps, first decay (cracks with grass,
// leaf drifts at the kerb, a door ajar), crimson ONLY from machine sources (the far mast in 'empty', tower/grid in 'machine', alerts in 'dark'),
// the brass alarm clock the only warm object. The GRADE (o.grade, default per variant) desaturates and cools every card behind FOCUS (1700);
// machine light that must stay fully crimson goes into o.post = [[Z, fn], …] (drawn after the grade; mind occlusion) or uses o.mast.
// look(v, h) gives the light of a variant. Returns { yours, across, mid, clock } (design coords of their cards) for project() / carriers.
import * as K from './f79_kit.mjs';
import * as S from './f79_street.mjs';
import * as Q from './f74q_kit.mjs';
import * as G from './f79_ground.mjs';
const { W, H, rgba, mixHex, clamp, lerp, span, rad, lin, prng, CARM, AMBER } = K;
export const VP = [960, 560];
const hw = (y) => Math.max(0, (y - VP[1]) * 1.35);
// ---------------------------------------------------------------- light per variant
export function look(v = 'empty', h) {
  if (v === 'today') {   // 2026 morning: the cold look of the film warmed halfway toward #74 (the solution part may be warmer: scenario-motion §1)
    const A = K.hourLook(h ?? 8), B = Q.hourLook(h ?? 8), L = { ...A };
    for (const k of ['top', 'low', 'sunCol', 'light', 'shade', 'haze', 'ink', 'wall', 'wallS', 'roof', 'roofS', 'leaf', 'leafS', 'grass', 'road', 'roadS', 'walk']) L[k] = mixHex(A[k], B[k], .5);
    L.night = 0; L.v = v; return L;
  }
  const L = K.hourLook(h ?? { empty: 6.3, machine: 8.6, overgrown: 9.6, dark: 21.5, fading: 12 }[v] ?? 8);
  const cold = { empty: .42, machine: .3, overgrown: .22, dark: .3, fading: .25 }[v] ?? 0;   // 2050: materials drained toward cold grey
  for (const k of ['wall', 'wallS', 'roof', 'roofS', 'leaf', 'leafS', 'grass', 'road', 'roadS', 'walk']) L[k] = mixHex(L[k], '#363c5e', cold);
  if (v === 'empty') for (const k of ['wall', 'wallS', 'roof', 'roofS']) L[k] = mixHex(L[k], '#1a1f42', .3);   // the hook: facades sink into the night
  L.top = mixHex(L.top, '#03051a', cold * .5); L.low = mixHex(L.low, '#1a2040', cold * .6);
  if (v === 'overgrown') { L.leaf = mixHex(L.leaf, '#5a9a62', .35); L.leafS = mixHex(L.leafS, '#24553f', .3); L.grass = mixHex(L.grass, '#6a9a5a', .4); }
  if (v === 'dark') { L.top = mixHex(L.top, '#03041a', .5); L.low = mixHex(L.low, '#1a0d2e', .45); }
  L.v = v; return L;
}
// ---------------------------------------------------------------- pieces
// the road no longer lives on the cards: G.ground paints it once per frame (one continuous surface, lib/f79_ground.mjs).
// roadBand(Z) only hands each card the bays of its own stretch (for what stands in them), laid out once on the ground.
function roadBand(Z) { return G.bays(600, 1500).filter((b) => G.cardOf(b.y) === Z); }
export function grass(ctx, t, x, y, h, L, n = 7, seed = 1) {   // a tuft of blades that sway in the wind
  if (h < 2) return; const r = prng(seed * 31 + 7);
  for (let i = 0; i < n; i++) {
    const bx = x + (r() - .5) * h * .9, bh = h * (.55 + r() * .6), sw = Math.sin(t * 1.3 + bx * .02 + i) * bh * .18;
    ctx.fillStyle = mixHex(L.grass, i % 2 ? L.leafS : L.light, i % 2 ? .35 : .12);
    ctx.beginPath(); ctx.moveTo(bx - bh * .06, y); ctx.quadraticCurveTo(bx + sw * .4, y - bh * .5, bx + sw, y - bh); ctx.quadraticCurveTo(bx + sw * .3 + bh * .03, y - bh * .5, bx + bh * .06, y); ctx.closePath(); ctx.fill();
  }
}
function bayLife(ctx, t, bays, L, o, cam, Z) {
  for (const b of bays) G.pinned(ctx, cam, Z, b.x, b.y, () => {
    if (L.v === 'overgrown') { grass(ctx, t, b.x, b.y + 4 * b.s, 46 * b.s, L, 8, Math.round(b.x)); return; }
    if (L.v === 'today' && prng(Math.round(b.x * 3 + b.y))() < .62) { carRear(ctx, b.x, b.y + 6 * b.s, b.s, ['#8a3a3a', '#3a5a8a', '#c8c2b0', '#2a2e44', '#6a7a5a'][Math.round(b.x + b.y) % 5], L); return; }
    if (L.v === 'empty' && o.decay !== false) { const rr = prng(Math.round(b.x * 5 + b.y)); if (rr() < .5) { ctx.fillStyle = mixHex('#5a5068', L.shade, .3);   // leaf drifts against the kerb
      for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.ellipse(b.x + b.side * 30 * b.s + (rr() - .5) * 60 * b.s, b.y + 8 * b.s + rr() * 6 * b.s, 9 * b.s, 3.5 * b.s, rr() * 3, 0, 7); ctx.fill(); } }
      if (rr() < .35) grass(ctx, t, b.x + b.side * 40 * b.s, b.y + 10 * b.s, 22 * b.s, L, 5, Math.round(b.x)); }
    if (o.ghostCars) S.inkCarRear(ctx, b.x, b.y + 6 * b.s, b.s, o.ghostCars);   // (the painted bay lines are on the ground: G.ground)
  });
}
export function carRear(ctx, x, base, s, col, L) {   // a parked car of today seen from behind (filled, flat)
  const w = 190 * s, h = 140 * s; K.shadowEl(ctx, x, base, w * .55, L, .3);
  ctx.fillStyle = lin(ctx, 0, base - h, 0, base, [[0, mixHex(col, L.light, .25)], [1, mixHex(col, L.shade, .45)]]);
  ctx.beginPath(); ctx.moveTo(x - w / 2, base - h * .1); ctx.lineTo(x - w / 2, base - h * .5); ctx.lineTo(x - w * .36, base - h * .58); ctx.lineTo(x - w * .28, base - h); ctx.lineTo(x + w * .28, base - h); ctx.lineTo(x + w * .36, base - h * .58); ctx.lineTo(x + w / 2, base - h * .5); ctx.lineTo(x + w / 2, base - h * .1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = mixHex('#1c2a5c', L.light, .2); ctx.fillRect(x - w * .24, base - h * .92, w * .48, h * .3);
  ctx.fillStyle = '#ff5a4a'; ctx.fillRect(x - w * .46, base - h * .46, w * .14, h * .07); ctx.fillRect(x + w * .32, base - h * .46, w * .14, h * .07);
  ctx.fillStyle = mixHex('#141a3a', L.shade, .3); ctx.fillRect(x - w * .44, base - h * .1, w * .16, h * .1); ctx.fillRect(x + w * .28, base - h * .1, w * .16, h * .1);
}
// way 1: a house taken down by the machines: g = 0 whole … 1 only the footing and a few studs (o.door keeps your yellow door standing)
function frameHouse(ctx, t, x, base, w, h, L, g, o = {}) {
  if (g <= 0) return K.house(ctx, x, base, w, h, L, o);
  const slab = mixHex('#4a4f78', L.light, .15);
  ctx.fillStyle = slab; ctx.fillRect(x - w * .04, base - h * .05, w * 1.08, h * .05);
  const keep = clamp(1 - g * 1.15), hh = h * keep;
  if (keep > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x - w, base - hh, w * 3, hh + 4); ctx.clip(); K.house(ctx, x, base, w, h, L, { ...o, roof: 'none' }); ctx.restore();
    ctx.fillStyle = mixHex('#c9c2d6', L.light, .2); for (let k = 0; k < 6; k++) { const sx = x + w * (k / 5); ctx.fillRect(sx - 2, base - hh - h * .12 * (1 - g), 4, h * .12 * (1 - g)); } }
  ctx.fillStyle = mixHex('#8f8aa6', L.light, .2);   // the bare studs that are left
  for (let k = 0; k < 7; k++) { const sx = x + w * (k / 6), sh = h * (k % 3 === 1 ? .55 : .3) * (1 - g * .6); ctx.fillRect(sx - 2.5, base - h * .05 - sh, 5, sh); }
  if (o.door === 'yellow') { const dw = w * .2, dh = h * .34, dx = x + w * .16; ctx.fillStyle = lin(ctx, 0, base - dh, 0, base, [[0, '#ffd36a'], [1, '#d99a2a']]); ctx.fillRect(dx, base - dh, dw, dh); ctx.fillStyle = mixHex('#2a2240', L.shade, .2); ctx.fillRect(dx - 6, base - dh - 6, dw + 12, 6); ctx.fillRect(dx - 6, base - dh, 6, dh); ctx.fillRect(dx + dw, base - dh, 6, dh); }
  return { x, base, w, h, win: [], door: [x + w * .16, base - h * .34, w * .2, h * .34] };
}
// a flat gantry machine (way 1): two legs, a beam, a trolley with a cable and a lifted panel (load 0..1 height); no face, no robot
export function gantry(ctx, t, x, base, h, L, o = {}) {
  const w = h * .9, col = mixHex('#1a2050', L.shade, .25), hi = mixHex('#3a4a8a', L.light, .15), tr = x - w * .4 + w * .8 * (.5 + .5 * Math.sin(t * (o.speed ?? .35) + x * .01));
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, base - h, h * .04, h); ctx.fillRect(x + w / 2 - h * .04, base - h, h * .04, h); ctx.fillRect(x - w / 2 - h * .05, base - h, w + h * .1, h * .05);
  ctx.fillStyle = hi; ctx.fillRect(x - w / 2 - h * .05, base - h, w + h * .1, h * .008);
  ctx.fillRect(tr - h * .05, base - h + h * .05, h * .1, h * .04);
  const ly = base - h * (.2 + .55 * (o.load ?? .5));
  ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, h * .006); ctx.beginPath(); ctx.moveTo(tr, base - h + h * .09); ctx.lineTo(tr, ly); ctx.stroke();
  if (o.panel !== false) { ctx.fillStyle = mixHex(o.panelCol || '#8f8aa0', L.light, .2); ctx.fillRect(tr - h * .12, ly, h * .24, h * .14); ctx.fillStyle = rgba(L.ink, .3); ctx.fillRect(tr - h * .12, ly + h * .12, h * .24, h * .02); }
  ctx.fillStyle = rgba(CARM.hot, .7 + .3 * Math.sin(t * 2 + x)); ctx.fillRect(tr - 3, base - h + h * .05 + h * .04, 6, 3);   // its status light
}
function gridLamp(ctx, t, x, base, h, L, on = 1) {   // way 1: the one lamp left, fed by the machine's grid (crimson cable)
  ctx.fillStyle = mixHex('#1a2050', L.shade, .3); ctx.fillRect(x - h * .012, base - h, h * .024, h); ctx.fillRect(x, base - h, h * .16, h * .018);
  const hx = x + h * .15, hy = base - h + h * .03;
  ctx.fillStyle = mixHex('#ffe3ea', '#ffffff', .4); ctx.fillRect(hx - h * .03, hy - h * .01, h * .06, h * .016);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, hy, 0, base, [[0, rgba('#ffc8d4', .3 * on)], [1, rgba(CARM.hot, .04 * on)]]); ctx.beginPath(); ctx.moveTo(hx - h * .03, hy); ctx.lineTo(hx + h * .03, hy); ctx.lineTo(hx + h * .24, base); ctx.lineTo(hx - h * .24, base); ctx.closePath(); ctx.fill(); ctx.restore();
  K.carmGlow(ctx, hx, hy, h * .2, .3 * on);
}
function vines(ctx, t, g, L, k = 1, seed = 1) {   // way 2: green growth climbing a facade from the ground
  const r = prng(seed * 13 + 1), col = mixHex(L.leaf, L.leafS, .3);
  for (let j = 0; j < 3; j++) {   // three climbing patches: overlapping leaf clusters hugging the wall from the ground up
    const vx = g.x + g.w * (j === 0 ? .04 : j === 1 ? .55 + r() * .2 : .92), top = g.base - g.h * (.35 + r() * .55) * k, n = 9;
    for (let i = 0; i < n; i++) { const u = i / (n - 1), yy = lerp(g.base, top, u), xx = vx + Math.sin(u * 7 + j) * g.w * .03, rr = g.w * (.05 - .025 * u) * (.8 + .4 * r()), sw = Math.sin(t * 1.1 + i + j) * rr * .06;
      ctx.fillStyle = i % 2 ? col : mixHex(L.leaf, L.light, .18); ctx.beginPath(); ctx.ellipse(xx + sw, yy, rr * 1.2, rr, (i % 3 - 1) * .5, 0, 7); ctx.fill(); } }
}
export function swing(ctx, t, x, y, len, L, amp = 1) {   // a swing hanging from a branch at (x, y), moving in the wind; nobody on it
  const a = amp * (.32 * Math.sin(t * 1.55) + .06 * Math.sin(t * 3.7 + 1)), sx = x + Math.sin(a) * len, sy = y + Math.cos(a) * len;
  ctx.strokeStyle = mixHex('#c9b48e', L.shade, .35); ctx.lineWidth = Math.max(1.5, len * .012);
  for (const o of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + o * len * .14, y); ctx.lineTo(sx + o * len * .14, sy); ctx.stroke(); }
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(a * .6); ctx.fillStyle = mixHex('#8a5a3a', L.light, .15); ctx.fillRect(-len * .19, -len * .02, len * .38, len * .045); ctx.restore();
  return [sx, sy];
}
function skyline(ctx, t, L) {   // way 3: the dark city beyond the hills, every window out; a few slow aircraft lights
  const r = prng(17); ctx.fillStyle = mixHex('#05071c', L.shade, .2);
  for (let x = 200; x < 1720;) { const w = 30 + r() * 60, h = 40 + r() * 170 * (1 - Math.abs(x - 960) / 1100); ctx.fillRect(x, 590 - h, w + 1, h); x += w + r() * 6; }
}
export function alertScreen(ctx, t, x, y, w, h, a = 1, o = {}) {   // a red ALERT screen (way 3): pulses, never explodes
  if (a <= 0) return; const p = .75 + .25 * Math.sin(t * 4.2);
  K.carmGlow(ctx, x + w / 2, y + h / 2, Math.max(w, h) * 1.8, .25 * a * p);
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#0b0614'; ctx.fillRect(x - w * .04, y - h * .06, w * 1.08, h * 1.12);
  ctx.fillStyle = lin(ctx, x, y, x, y + h, [[0, mixHex(CARM.hot, '#ffd6de', .2 * p)], [1, CARM.mid]]); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#1a0610'; const cx = x + w / 2, cy = y + h * .46, s = Math.min(w, h) * .3; ctx.beginPath(); ctx.moveTo(cx, cy - s); ctx.lineTo(cx + s * 1.1, cy + s * .8); ctx.lineTo(cx - s * 1.1, cy + s * .8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = mixHex(CARM.hot, '#ffd6de', .5); ctx.fillRect(cx - s * .08, cy - s * .45, s * .16, s * .7); ctx.fillRect(cx - s * .08, cy + s * .38, s * .16, s * .16);
  if (o.label !== false && w > 60) K.glowText(ctx, o.label || 'ALERT', cx, y + h * .93, { size: Math.max(12, h * .13), weight: 600, align: 'center', col: '#1a0610', glow: false, spacing: .2 });
  ctx.restore();
}
// a resident (pale or present). f = fade 0 present … 1 gone (way 4: present → pale-ink outline → nothing)
export function resident(ctx, t, i, x, y, h, f = 0, o = {}) {
  if (f >= 1) return;
  if (f < .6) { ctx.save(); ctx.globalAlpha *= 1 - span(f, 0, .6); K.folk(ctx, t, i, x, y, h, { walk: o.walk, dir: o.dir ?? 1, pose: o.pose }); ctx.restore(); }
  const g = Math.sin(Math.PI * span(f, .05, 1)) * .8;
  if (g > .01) { ctx.save(); ctx.globalAlpha *= g; K.figureRaw(ctx, x, y - 6 * span(f, .3, 1), h, { walk: o.walk, dir: o.dir ?? 1 }, { base: '#c9d2f4', lit: '#eef2ff', shade: '#8f9ad0', deep: '#6a74a8', hem: .44 }, false); ctx.restore(); }
}
const PEOPLE = [[2600, 120, 1030, 230, 1], [2600, 1820, 1040, 240, -1], [2600, 1390, 1020, 220, -1], [4200, 520, 790, 160, 1], [4200, 1410, 800, 165, -1],
  [7000, 690, 662, 95, 1], [7000, 1250, 664, 96, -1], [4200, 760, 800, 150, 1], [2600, 560, 1050, 240, 1], [7000, 820, 662, 92, -1], [4200, 1180, 796, 155, -1], [2600, 1600, 1060, 236, -1]];
export const peopleSpots = PEOPLE;   // [Z, x, base, h, dir] × 12: the residents of the street (way 4, today)
// the whole street in a variant (see top). o: v, gone (0..1 | fn(i)), swing (0..1), alert (0..1), fade(i), people (count 0..12), walk (bool), clock {x, y, s, rot},
// ghostCars (0..1), ghostPeople (0..1: pale-ink residents of 2026 on the pavements), hl(i) facade highlight, pods [{x,y,s,dir}], leaves (0..1),
// youAt [x, y, h] (FOCUS card), near(ctx, t, out), focus(ctx, t, out), fore (false = no foreground hedge)
export function street50(ctx, t, cam, L, o = {}) {
  const v = o.v || L.v || 'empty', out = {}, hl = o.hl || (() => 0), gone = typeof o.gone === 'function' ? o.gone : () => o.gone ?? (v === 'machine' ? 1 : 0);
  const lit = v === 'today' ? .35 : 0, people = o.people ?? (v === 'fading' || v === 'today' ? 12 : 0), fade = o.fade || (() => 0);
  const HL = (g, a) => { if (!a || a <= 0 || !g) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(L.light, .2 * a); ctx.fillRect(g.x, g.base - g.h, g.w, g.h); ctx.restore(); };
  // everything standing on the ground keeps its card (size, draw order, grade) but its foot is glued to the one ground (G.pinned)
  const P = (Z, u, vv, fn) => G.pinned(ctx, cam, Z, u, vv, fn);
  out.cam = cam; out.pin = (u, vv, fn, Z = 2600) => P(Z, u, vv, fn);
  const tree = (x, base, s, i, Z) => P(Z, x, base, () => (v === 'machine' ? stump(ctx, x, base, s, L) : K.tree(ctx, t, x, base, s, L, { wind: v === 'overgrown' ? 1.6 : 1 })));
  const y50 = v !== 'today', ajar = o.ajar ?? (v === 'empty' ? [6, 2] : []);
  const house = (i, x, base, w, h, ho) => { if (v === 'empty' && ho.col) ho = { ...ho, col: mixHex(ho.col, '#1a1f42', .38) };
    const g = v === 'machine' ? frameHouse(ctx, t, x, base, w, h, L, gone(i), ho) : K.house(ctx, x, base, w, h, L, { lit, ...ho });
    if (y50 && v !== 'machine' && g) darkHouse(ctx, t, g, L, i, ajar.includes(i)); HL(g, hl(i));
    if (v === 'overgrown') vines(ctx, t, g, L, .7, i); if (v === 'dark' && o.alert && (i === 4 || i === 7)) alertScreen(ctx, t, g.win?.[0]?.[0] ?? g.x, g.win?.[0]?.[1] ?? g.base - g.h * .7, g.win?.[0]?.[2] ?? 30, g.win?.[0]?.[3] ?? 24, o.alert * .8, { label: false }); return g; };
  const folks = (Z) => { PEOPLE.forEach(([pz, x, y, h, d], i) => { if (pz !== Z || i >= people) return; const wx = o.walk ? x + d * ((t * 22 + i * 37) % 160) * (Z === 2600 ? 1 : .6) : x; P(Z, wx, y, () => resident(ctx, t, i, wx, y, h, fade(i), { walk: o.walk ? K.walkPh(t, .5) + i : undefined, dir: d })); }); };
  const ghosts = (Z) => { if (!o.ghostPeople) return; ctx.save(); ctx.globalAlpha *= o.ghostPeople; PEOPLE.forEach(([pz, x, y, h, d], i) => { if (pz === Z) P(Z, x, y, () => K.figureRaw(ctx, x, y, h, { dir: d, walk: K.walkPh(t, .4) + i }, { base: '#c9d2f4', lit: '#eef2ff', shade: '#8f9ad0', deep: '#6a74a8', hem: .44 }, false)); }); ctx.restore(); };
  K.stage(ctx, cam, [
    [40000, () => { K.sky(ctx, t, L, { horizon: 600, sunAt: o.sunAt, clouds: v === 'dark' ? 0 : 3, sunR: 40, sun: v !== 'dark' });
      if (v === 'dark') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 380, 0, 640, [[0, rgba(CARM.deep, 0)], [1, rgba(CARM.haze, .18 * (o.alert ?? 1))]]); ctx.fillRect(-1600, 380, W + 3200, 300); ctx.restore(); } }],
    [16000, () => {
      if (v === 'dark') skyline(ctx, t, L);
      if (o.mast ?? v === 'empty') mast(ctx, t, 1230, 596, 300, L);
      K.hills(ctx, 590, 40, null, 4, { grad: [K.hz(mixHex(L.leafS, L.shade, .3), 16000, L), K.hz(L.leafS, 12000, L)] });
      G.farField(ctx, L, 592);   // the land below the hills runs on in the colour of the street's far end (no flat band when the camera rises)
      if (v === 'machine') { S.machineLand(ctx, t, 420, 1500, 586, L, 1); for (const [x, h] of [[520, 120], [1400, 140]]) gantry(ctx, t, x, 590, h, L, { load: .6, panel: false }); }
      if (v === 'dark' && o.alert) alertScreen(ctx, t, 900, 470, 120, 80, o.alert, { label: 'ALERT' });
    }],
    [15500, () => G.ground(ctx, cam, L, { v0: 600, kerbA: .18, dash: v === 'overgrown' ? .12 : .22, bayLine: .1,
      decal: (c, cm) => { if (v === 'overgrown') G.groundCracks(c, cm, t, L, grass, { seed: o.seed ?? 3, n: 26 }); else if (v === 'empty' && o.decay !== false) G.groundCracks(c, cm, t, L, grass, { seed: o.seed ?? 5, n: 11, gk: .55 }); } })],
    [7000, () => {
      const bays = roadBand(7000);
      [[470, 1], [620, 1], [1170, -1], [1320, -1]].forEach(([x, side], i) => house(i, x, 600, 140, 120, { col: K.hz(['#a89aa6', '#9c8aa0', '#8e98a6', '#a2949c'][i], 7000, L), side, t }));
      for (const x of [760, 1150]) tree(x, 606, .32, 0, 7000);
      bayLife(ctx, t, bays, L, o, cam, 7000);
      if (v === 'machine') { P(7000, 960, 668, () => S.tower(ctx, t, 960, 668, 150, 520, L, { wake: o.towerWake })); gantry(ctx, t, 1250, 600, 230, L, { load: .7 }); }
      ghosts(7000); folks(7000);
    }],
    [4200, () => {
      const bays = roadBand(4200);
      const g1 = house(4, 330, 668, 230, 200, { col: '#9a8aa0', side: 1, t }), g2 = house(5, 1330, 668, 230, 200, { col: '#8a8aa6', side: -1, t }); out.mid = [g1, g2];
      for (const x of [650, 1250]) tree(x, 690, .55, 1, 4200);
      if (v === 'machine') { P(4200, 960, 760, () => S.fence(ctx, t, 280, 1640, 760, 96, L, { glow: 1 })); P(4200, 600, 712, () => { gridLamp(ctx, t, 600, 712, 150, L, 1);
        ctx.strokeStyle = rgba(CARM.hot, .55); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(600, 712); ctx.quadraticCurveTo(780, 730, 960, 690); ctx.stroke(); }); gantry(ctx, t, 330, 668, 300, L, { load: .8 }); }
      else if (o.lamps !== false) { const lo = v === 'today' || v === 'fading' ? null : 0; P(4200, 600, 712, () => S.lamp(ctx, t, 600, 712, 150, L, 1, lo)); P(4200, 1320, 712, () => S.lamp(ctx, t, 1320, 712, 150, L, -1, lo)); }
      bayLife(ctx, t, bays, L, o, cam, 4200);
      ghosts(4200); folks(4200);
    }],
    [2600, () => {
      const bays = roadBand(2600);
      const yours = house(6, -330, 800, 560, 470, { col: '#a2928a', side: 1, door: 'yellow', doorCol: 1, t, roofH: 190 });
      const across = house(7, 1640, 800, 560, 440, { col: '#8e98a0', side: -1, t, roofH: 180, doorCol: 1 });
      out.yours = yours; out.across = across;
      const tr = [tree(420, 860, 1.05, 2, 2600), tree(1530, 860, 1.05, 3, 2600)];
      if (v === 'overgrown' && tr[1]) { out.swing = P(2600, 1530, 860, () => swing(ctx, t, tr[1][0] - 40, tr[1][1] + 60, 210, L, o.swing ?? 1)); out.swingPin = [1530, 860]; }
      if (o.lamps !== false && v !== 'machine') P(2600, 260, 880, () => S.lamp(ctx, t, 260, 880, 420, L, 1, v === 'today' || v === 'fading' ? null : 0));   // 2050: no light anywhere (the hook)
      bayLife(ctx, t, bays, L, o, cam, 2600);
      if (v === 'overgrown') for (let k = 0; k < 10; k++) P(2600, 80 + k * 190, 1100, () => grass(ctx, t, 80 + k * 190, 1100, 70, L, 9, k + 40));
      ghosts(2600); folks(2600);
      if (o.near) o.near(ctx, t, out);
    }],
    [2100, () => { const gr = o.grade ?? GRADE[v]; if (!gr) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);   // the 2050 grade (screen space; carriers' clips still apply)
      if (gr.desat) { ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = rgba('#808080', gr.desat); ctx.fillRect(-10, -10, W + 20, H + 20); }
      if (gr.cold) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba(gr.tint || '#8a96cc', gr.cold); ctx.fillRect(-10, -10, W + 20, H + 20); }
      ctx.restore();
      for (const [Z, fn] of [...(o.post || []), ...((o.mast ?? v === 'empty') ? [[16000, () => mastBand(ctx, t, 1230, 596, 300)]] : [])]) K.card(ctx, cam, Z, () => fn(ctx, t)); }],
    [1700, () => {
      for (const p of o.pods || []) P(1700, p.x, p.y, () => K.pod(ctx, p.x, p.y, p.s ?? .95, L, { dir: p.dir ?? -1, crates: p.crates ?? true, t, status: v !== 'today' }));
      if (o.clock) { const c = o.clock; out.clock = [c.x, c.y - 30 * (c.s ?? 1)];
        ctx.fillStyle = rgba(L.ink, .35); ctx.beginPath(); ctx.ellipse(c.x + 10, c.y + 4, 92 * (c.s ?? 1), 14 * (c.s ?? 1), 0, 0, 7); ctx.fill();
        // 2050: the clock lies in the same cold dead light as the street (graded like it: drained, dimmed, cooled; a faint dull brass left)
        const cg = o.clockGrade === undefined ? (v === 'today' ? null : CLOCK_GRADE) : o.clockGrade;
        graded(ctx, cg, (cx) => S.alarmClock(cx, t, c.x, c.y - 52 * (c.s ?? 1), c.s ?? 1, { rot: c.rot ?? -1.38, ring: c.ring ?? 0, hh: c.hh, mm: c.mm })); }
      if (o.leaves) leaves(ctx, t, L, o.leaves);
      if (o.youAt) P(1700, o.youAt[0], o.youAt[1], () => K.you(ctx, t, o.youAt[0], o.youAt[1], o.youAt[2] ?? 230, { walk: o.youWalk, dir: o.youDir ?? 1, look: o.youLook }));
      if (o.focus) o.focus(ctx, t, out);
    }],
    [1150, () => { if (o.fore === false) return; o.foreFn ? o.foreFn(ctx, t) : null; }],
  ]);
  return out;
}
function stump(ctx, x, base, s, L) { ctx.fillStyle = mixHex('#3a2e40', L.light, .1); ctx.fillRect(x - 10 * s, base - 22 * s, 20 * s, 22 * s); ctx.fillStyle = mixHex('#b8a48a', L.light, .2); ctx.beginPath(); ctx.ellipse(x, base - 22 * s, 10 * s, 3 * s, 0, 0, 7); ctx.fill(); return null; }
function leaves(ctx, t, L, a) {   // a few leaves drifting over the asphalt (the only thing that moves in the hook)
  const r = prng(29);
  for (let i = 0; i < 6; i++) { const sp = 18 + r() * 26, x = ((r() * 2400 + t * sp) % 2600) - 340, y = 980 + r() * 120 + Math.sin(t * 1.1 + i) * 10, rot = t * (1 + r()) + i;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, .45 + .4 * Math.abs(Math.sin(t * 1.7 + i)));
    ctx.fillStyle = mixHex(mixHex(i % 2 ? '#a8743e' : '#8a5a3a', '#5a5a70', L.v === 'today' ? 0 : .6), L.light, .2); ctx.beginPath(); ctx.ellipse(0, 0, 14, 7, 0, 0, 7); ctx.fill(); ctx.restore(); }
}

// ---------------------------------------------------------------- 2050 look helpers
// the grade of the clock lying in the 2050 road (coordinator 3.12.: it popped out of the cold street): saturation, brightness, cold veil
export const CLOCK_GRADE = { sat: .3, bri: .74, tint: '#56608e', a: .26 };
let OFF = null;
// draw fn(ctx) graded as one object (offscreen, so the street behind it is not graded twice); g null = draw as is
export function graded(ctx, g, fn) {
  if (!g) return fn(ctx);
  const cw = ctx.canvas?.width ?? W, ch = ctx.canvas?.height ?? H;
  if (!OFF || OFF.width !== cw || OFF.height !== ch) OFF = ctx.canvas.constructor ? new ctx.canvas.constructor(cw, ch) : null;
  if (!OFF) return fn(ctx);
  const ox = OFF.getContext('2d'); ox.setTransform(1, 0, 0, 1, 0, 0); ox.globalCompositeOperation = 'source-over'; ox.globalAlpha = 1; ox.filter = 'none'; ox.clearRect(0, 0, cw, ch);
  ox.setTransform(ctx.getTransform()); fn(ox);
  ox.setTransform(1, 0, 0, 1, 0, 0); ox.globalCompositeOperation = 'source-atop'; ox.fillStyle = rgba(g.tint, g.a); ox.fillRect(0, 0, cw, ch); ox.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = `saturate(${g.sat}) brightness(${g.bri})`; ctx.drawImage(OFF, 0, 0); ctx.restore();
}
export const GRADE = { empty: { desat: .62, cold: .42, tint: '#6f80d0' }, overgrown: { desat: .45, cold: .2 }, dark: { desat: .35, cold: .15 }, machine: { desat: .35, cold: .2 }, fading: { desat: .5, cold: .2 }, today: null };
// a house of 2050: every window dark, empty glass (no reflection, a cold rim), some blinds half down; the door ajar (a black gap) if asked.
// Nothing broken (H.15 "Nothing here is broken").
export function darkHouse(ctx, t, g, L, i, ajar = false) {
  for (const [wx, wy, ww, wh] of g.win || []) {
    const r = prng(Math.round(wx * 3 + wy * 7 + i));
    ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, '#0a0e2a'], [1, '#05071a']]); ctx.fillRect(wx, wy, ww, wh);
    ctx.strokeStyle = rgba('#7a84b0', .35); ctx.lineWidth = Math.max(1, ww * .03); ctx.strokeRect(wx, wy, ww, wh);
    ctx.fillStyle = rgba('#7a84b0', .25); ctx.fillRect(wx + ww * .48, wy, Math.max(1, ww * .04), wh);   // the window bar
    const bl = r(); if (bl < .45) { const d = .2 + r() * .45, tilt = (r() - .5) * .25 * wh; ctx.fillStyle = mixHex('#4a5078', L.shade, .3);   // a blind left half down, a little crooked
      ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + ww, wy); ctx.lineTo(wx + ww, wy + wh * d + tilt); ctx.lineTo(wx, wy + wh * d - tilt); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba('#2a2f50', .8); ctx.fillRect(wx, wy + wh * d - Math.abs(tilt) - 2, ww, 3); }
  }
  if (ajar && g.door) { const [dx, dy, dw, dh] = g.door, a = .5 + .03 * Math.sin(t * .35 + i);   // the door stands open a hand's width: black inside, the leaf turned inward
    ctx.fillStyle = '#03040f'; ctx.fillRect(dx, dy, dw, dh);
    ctx.fillStyle = rgba('#000000', .35); ctx.fillRect(dx + dw * a - 2, dy, 4, dh);
    ctx.fillStyle = mixHex(i === 6 ? '#b0954e' : '#2e4a8a', L.shade, .35); ctx.beginPath(); ctx.moveTo(dx + dw * a, dy); ctx.lineTo(dx + dw, dy - dh * .03); ctx.lineTo(dx + dw, dh + dy + dh * .03); ctx.lineTo(dx + dw * a, dy + dh); ctx.closePath(); ctx.fill(); }
}
// the far machine mast on the horizon (the hook): a thin dark lattice, its crimson band drawn after the grade (mastBand), breathing, never out
function mast(ctx, t, x, base, h, L) {
  ctx.strokeStyle = K.hz(mixHex('#1a1f44', L.shade, .3), 16000, L, .4); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - 16, base); ctx.lineTo(x - 3, base - h); ctx.moveTo(x + 16, base); ctx.lineTo(x + 3, base - h); for (let k = 1; k < 8; k++) { const y = base - h * k / 8, w = 16 * (1 - k / 8) + 3; ctx.moveTo(x - w, y); ctx.lineTo(x + w * .9, y - h / 16); } ctx.stroke();
}
export function mastBand(ctx, t, x, base, h) {
  const br = .8 + .2 * Math.sin(t * .9), y = base - h * .92;
  K.carmGlow(ctx, x, y, 60, .22 * br); ctx.fillStyle = CARM.hot; ctx.fillRect(x - 6, y - 3, 12, 6);
  ctx.fillStyle = rgba(CARM.body, .5 * br); ctx.fillRect(x - 4, base - h * .55, 8, 3);
}
