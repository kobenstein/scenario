// Film 79 v2 · THE REVOLVER CYLINDER (the film's carrier, clock and chapter marker; docs/MOTION.md §4).
// A diagram-like object, never a weapon in use: no hand, no barrel pointed at anyone, no blood. Seen end-on (front) or tilted (2.5D drum).
// Six chambers, ONE bullet (seen from behind: a dark case with a cold-crimson primer = the only crimson accent), gunmetal body in the
// night-blue palette, lit from the upper left. It spins between sections with weight (anticipation, fast spin with smear, long settle,
// a detent click with a small overshoot) and never stops completely (idle turn).
//   cylinder(ctx, t, x, y, r, o)   o: rot (rad), tilt 0..1 (0 = face-on, .6 = a drum seen from above-front), loaded (chamber index 0..5 | -1),
//                                  hidden (true = the bullet is unknown: no bullet drawn, all chambers alike), lit [6] (amber light inside a chamber 0..1:
//                                  the empty chambers = the likely endings), mark [6] (text per chamber), spd (rad/s, for smear), a (alpha),
//                                  steel (0..1: 0 = brass of the alarm clock, 1 = gunmetal; used by the clock morph), glow (bullet glow 0..1)
//   chamberAt(x, y, r, rot, i, tilt)  → [cx, cy, cr] screen position of chamber i (for an iris carrier through a chamber)
//   spin(t, t0, o)                 → { a, v } rotation and angular velocity of a chapter spin (o: from, turns, dur, ant, idle)
//   clockToCyl(ctx, t, x, y, r, u, o)  the brass alarm clock (u 0) morphs into the cylinder (u 1): bells fold in, 12 ticks → 6 chambers, hands → pin
//   bulletSide(ctx, x, y, s, o)    a single cartridge lying on its side (flat, pointing right; for the "four ways" diagram), crimson-lit base
//   revolverTop(ctx, t, x, y, s, o) the revolver LYING on a table seen from above (closing image "The gun is on the table."): flat silhouette,
//                                  pointing sideways at nobody, cylinder visible; o.ang (rotation), o.a
import * as K from './f79_kit.mjs';
const { rgba, mixHex, clamp, lerp, span, rad, lin, sineIO, quartIO, expoOut, CARM, AMBER, P } = K;
export const STEEL = { hi: '#6c7cc0', body: '#2a3474', mid: '#1a2258', deep: '#0b1034', hole: '#03051a', rimHi: '#b8c4f0' };
const BRASS = { hi: '#ffe2a0', body: '#d4a24c', mid: '#a8742e', deep: '#6a4418' };
const TAU = Math.PI * 2, TOP = -Math.PI / 2, CH_R = .52, CH_S = .2;
const mixC = (a, b, u) => mixHex(a, b, clamp(u));
export function chamberAt(x, y, r, rot, i, tilt = 0) {
  const a = TOP + rot + i * TAU / 6, ky = Math.cos(tilt * 1.1);
  return [x + Math.cos(a) * r * CH_R, y + Math.sin(a) * r * CH_R * ky, r * CH_S];
}
// the scalloped outline (six flutes between the chambers)
function outline(ctx, r, rot) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const f = TOP + rot + (i + .5) * TAU / 6, w = .2;   // flute centre angle, half width (rad)
    const a0 = f - TAU / 6 + w, a1 = f - w;
    if (i === 0) ctx.moveTo(Math.cos(a0) * r, Math.sin(a0) * r);
    ctx.arc(0, 0, r, a0, a1);
    ctx.quadraticCurveTo(Math.cos(f) * r * .8, Math.sin(f) * r * .8, Math.cos(f + w) * r, Math.sin(f + w) * r);
  }
  ctx.closePath();
}
function face(ctx, t, r, o) {
  const rot = o.rot ?? 0, s = o.steel ?? 1, C = { hi: mixC(BRASS.hi, STEEL.hi, s), body: mixC(BRASS.body, STEEL.body, s), mid: mixC(BRASS.mid, STEEL.mid, s), deep: mixC(BRASS.deep, STEEL.deep, s) };
  // body: lit from the upper left, falls off as grain (the global print finish dithers it)
  outline(ctx, r, rot);
  ctx.fillStyle = rad(ctx, -r * .38, -r * .42, r * 1.55, [[0, C.hi], [.34, C.body], [.75, C.mid], [1, C.deep]]); ctx.fill();
  ctx.save(); outline(ctx, r, rot); ctx.clip();
  ctx.strokeStyle = rgba(STEEL.rimHi, .32); ctx.lineWidth = Math.max(1.5, r * .02); ctx.beginPath(); ctx.arc(0, 0, r * .985, Math.PI * .95, Math.PI * 1.6); ctx.stroke();
  ctx.fillStyle = rgba('#000010', .22); ctx.beginPath(); ctx.arc(r * .06, r * .07, r * .97, 0, TAU); ctx.arc(0, 0, r * .97, 0, TAU, true); ctx.fill('evenodd');
  ctx.restore();
  // chambers
  for (let i = 0; i < 6; i++) {
    const a = TOP + rot + i * TAU / 6, cx = Math.cos(a) * r * CH_R, cy = Math.sin(a) * r * CH_R, cr = r * CH_S * (o.chS ?? 1);
    if (cr < .5) continue;
    ctx.fillStyle = rgba(STEEL.rimHi, .16); ctx.beginPath(); ctx.arc(cx - cr * .06, cy - cr * .08, cr * 1.12, 0, TAU); ctx.fill();   // bevel
    ctx.fillStyle = rad(ctx, cx + cr * .25, cy + cr * .3, cr * 1.2, [[0, STEEL.hole], [.7, '#070b2a'], [1, mixHex(STEEL.mid, STEEL.hole, .4)]]); ctx.beginPath(); ctx.arc(cx, cy, cr, 0, TAU); ctx.fill();
    ctx.strokeStyle = rgba(STEEL.rimHi, .28); ctx.lineWidth = Math.max(1, cr * .07); ctx.beginPath(); ctx.arc(cx, cy, cr * .9, Math.PI * .55, Math.PI * 1.15); ctx.stroke();
    const lt = o.lit?.[i] ?? 0;
    if (lt > 0) {   // an empty chamber lit amber (the likely ending: a street with you on it)
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, cx, cy, cr * 1.9, [[0, rgba(AMBER.core, .75 * lt)], [.45, rgba(AMBER.body, .35 * lt)], [1, rgba(AMBER.body, 0)]]); ctx.beginPath(); ctx.arc(cx, cy, cr * 1.9, 0, TAU); ctx.fill(); ctx.restore();
    }
    if (i === o.loaded && !o.hidden) bulletBase(ctx, t, cx, cy, cr * .86, o.glow ?? 1, o.bulletIn ?? 1);
    if (o.mark?.[i]) K.glowText(ctx, o.mark[i], cx, cy + cr * .32, { size: Math.max(18, cr * .8), serif: true, align: 'center', col: o.markCol?.[i] ?? P.cream, glow: false });
  }
  // the centre: ejector star and pin
  ctx.fillStyle = mixC('#6a4418', '#1e2864', s); ctx.beginPath();
  for (let k = 0; k < 12; k++) { const a = TOP + rot + k * TAU / 12, rr = r * (k % 2 ? .1 : .155); k ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill();
  ctx.fillStyle = rad(ctx, -r * .02, -r * .03, r * .07, [[0, STEEL.rimHi], [1, STEEL.mid]]); ctx.beginPath(); ctx.arc(0, 0, r * .06, 0, TAU); ctx.fill();
}
// the bullet seen from behind inside its chamber: dark case, a thin rim, the cold-crimson primer (the only crimson in the frame)
function bulletBase(ctx, t, x, y, r, g = 1, inU = 1) {
  if (inU <= 0) return; const br = .9 + .1 * Math.sin(t * 1.7);
  ctx.save(); ctx.globalAlpha *= clamp(inU * 1.4);
  const k = lerp(1.35, 1, expoOut(inU));   // slides in from the viewer: a touch larger, then seated
  ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = rad(ctx, -r * .25, -r * .3, r * 1.2, [[0, '#5a2a3c'], [.6, '#2a0f20'], [1, '#14060f']]); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = rgba('#ffb8c6', .35); ctx.lineWidth = Math.max(1, r * .07); ctx.beginPath(); ctx.arc(0, 0, r * .9, Math.PI * .6, Math.PI * 1.3); ctx.stroke();
  ctx.restore();
  K.carmGlow(ctx, x, y, r * 2.6, .32 * g * br * clamp(inU));
  ctx.fillStyle = rad(ctx, x, y, r * .34, [[0, CARM.core], [.5, CARM.hot], [1, CARM.body]]); ctx.beginPath(); ctx.arc(x, y, r * .3 * lerp(1.35, 1, expoOut(inU)), 0, TAU); ctx.fill();
}
// side of the drum (tilted view): the body behind the face, with the flutes as long grooves
function drum(ctx, r, rot, tilt, depth, C) {
  const ky = Math.cos(tilt * 1.1), D = depth * Math.sin(tilt * 1.1);
  if (D < 1) return;
  ctx.fillStyle = lin(ctx, -r, 0, r, 0, [[0, C.mid], [.3, C.body], [.6, C.mid], [1, C.deep]]);
  ctx.beginPath(); ctx.ellipse(0, D, r, r * ky, 0, 0, Math.PI); ctx.lineTo(-r, 0); ctx.ellipse(0, 0, r, r * ky, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 6; i++) {   // flute grooves on the visible (front-lower) half
    const f = TOP + rot + (i + .5) * TAU / 6, s = Math.sin(f), c = Math.cos(f); if (s <= .05) continue;
    const x = c * r * .93, y0 = s * r * ky * .93, w = r * .12 * s;
    ctx.fillStyle = rgba('#03051a', .55 * s); ctx.beginPath(); ctx.ellipse(x, y0 + D / 2, w, D / 2, 0, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = rgba(STEEL.rimHi, .2); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, D, r, r * ky, 0, .15, Math.PI - .15); ctx.stroke();
}
export function cylinder(ctx, t, x, y, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || r <= 0) return;
  const tilt = o.tilt ?? 0, ky = Math.cos(tilt * 1.1), s = o.steel ?? 1;
  const C = { body: mixC(BRASS.body, STEEL.body, s), mid: mixC(BRASS.mid, STEEL.mid, s), deep: mixC(BRASS.deep, STEEL.deep, s) };
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  // soft paper shadow on the ground behind it (from the upper-left light)
  ctx.fillStyle = rad(ctx, r * .14, r * .2 + r * (1 - ky) * .6, r * 1.25, [[0, rgba('#02030f', .45)], [1, rgba('#02030f', 0)]]); ctx.beginPath(); ctx.ellipse(r * .14, r * .2 + r * (1 - ky) * .6, r * 1.25, r * 1.25 * Math.max(.35, ky), 0, 0, TAU); ctx.fill();
  drum(ctx, r, o.rot ?? 0, tilt, o.depth ?? r * 1.1, C);
  ctx.save(); ctx.scale(1, ky);
  const spd = Math.abs(o.spd ?? 0);
  if (spd > 2.5) {   // smear: fainter copies along the turn (motion blur of a fast spin)
    const n = 4, step = clamp(spd / 30, 0, .09) * Math.sign(o.spd);
    for (let k = n; k >= 1; k--) { ctx.save(); ctx.globalAlpha *= .16; face(ctx, t, r, { ...o, rot: (o.rot ?? 0) - step * k, lit: null, mark: null, glow: .3 }); ctx.restore(); }
  }
  face(ctx, t, r, o);
  ctx.restore();
  if (spd > 6) {   // speed arcs outside the rim
    ctx.strokeStyle = rgba(STEEL.rimHi, clamp((spd - 6) / 20) * .35); ctx.lineWidth = 2; ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) { const a0 = (o.rot ?? 0) * .3 + k * 2.1; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.12, r * 1.12 * ky, 0, a0, a0 + .7); ctx.stroke(); }
  }
  ctx.restore();
}
// a chapter spin: anticipation (a small back-turn), a fast start with smear, a long settle that lands on a detent with a click overshoot,
// then an idle drift (never fully still). o: from (rad), turns (≥ 1, may be fractional; the end is snapped to a 60° detent), dur (s), ant (s), idle (rad/s)
export function spin(t, t0, o = {}) {
  const from = o.from ?? 0, dur = o.dur ?? 1.6, ant = o.ant ?? .18, idle = o.idle ?? .035;
  const to = Math.round((from + (o.turns ?? 1.5) * TAU) / (TAU / 6)) * (TAU / 6), over = .045 * Math.sign(to - from || 1);
  const f = (tt) => {
    if (tt < t0 - ant) return from + idle * (tt - (t0 - ant)) * 0;   // before: the caller adds its own idle (keeps a hold alive)
    if (tt < t0) return from - .08 * Math.sin(Math.PI / 2 * span(tt, t0 - ant, t0));
    if (tt < t0 + dur) { const u = span(tt, t0, t0 + dur); return lerp(from - .08, to + over, 1 - Math.pow(1 - u, 3.4)); }
    const d = tt - t0 - dur; return to + over * Math.exp(-d * 7) * Math.cos(d * 22) + idle * d;
  };
  const a = f(t), v = (f(t + 1 / 60) - f(t - 1 / 60)) * 30;
  return { a, v, to };
}
// the brass alarm clock (u 0) → the cylinder (u 1). Same centre, same radius r (= the clock's case radius). o.rot of the cylinder, o.loaded…
export function clockToCyl(ctx, t, x, y, r, u, o = {}) {
  const e = sineIO(clamp(u));
  if (e < 1) {   // the clock: bells fold into the rim, the dial darkens, ticks gather, hands shrink into the pin
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= 1 - span(e, .55, .95);
    const s = r / 62, bell = 1 - span(e, 0, .45);
    ctx.scale(s, s);
    const brass = lin(ctx, -60, -60, 60, 60, [[0, '#ffe2a0'], [.5, '#d4a24c'], [1, '#8a5a24']]);
    if (bell > 0) { ctx.fillStyle = brass; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 40 * bell, -58 * bell - 4 * (1 - bell), 26 * bell, Math.PI, 0); ctx.fill(); } ctx.fillRect(-4, -92 * bell, 8, 20 * bell); }
    ctx.fillStyle = brass; ctx.beginPath(); ctx.arc(0, 0, 62, 0, 7); ctx.fill();
    ctx.fillStyle = mixHex('#fbf4e0', STEEL.mid, span(e, .1, .6)); ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); ctx.fill();
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 3;
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 - Math.PI / 2 + (o.rot ?? 0) * span(e, .2, 1), g = i % 2 === 0 ? span(e, .15, .6) : 0, rr = 43 - 12 * g;
      ctx.globalAlpha = (1 - span(e, .55, .95)) * (i % 2 ? 1 - span(e, .1, .4) : 1);
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * (40 - 8 * g), Math.sin(a) * (40 - 8 * g)); ctx.lineTo(Math.cos(a) * (46 - 4 * g), Math.sin(a) * (46 - 4 * g)); ctx.stroke(); void rr; }
    ctx.globalAlpha = 1 - span(e, .55, .95);
    const hk = 1 - span(e, .1, .5); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(-1.9) * 24 * hk, Math.sin(-1.9) * 24 * hk); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(-.67) * 36 * hk, Math.sin(-.67) * 36 * hk); ctx.stroke();
    ctx.restore();
  }
  if (e > .25) cylinder(ctx, t, x, y, r, { ...o, steel: span(e, .25, .9), chS: span(e, .3, .85), a: (o.a ?? 1) * span(e, .25, .6) });
}
// a single cartridge lying on its side (pointing right), flat: brass-dark case, a cold steel tip, the crimson ring at the base
export function bulletSide(ctx, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.ang ?? 0); ctx.scale(s, s);
  ctx.fillStyle = rad(ctx, 0, 30, 120, [[0, rgba('#02030f', .4)], [1, rgba('#02030f', 0)]]); ctx.fillRect(-120, 10, 240, 40);
  ctx.fillStyle = lin(ctx, 0, -18, 0, 18, [[0, '#7a5a6a'], [.4, '#4a2a3c'], [1, '#1e0c18']]); ctx.beginPath(); ctx.roundRect(-80, -18, 110, 36, 3); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -18, 0, 18, [[0, STEEL.rimHi], [.45, STEEL.hi], [1, STEEL.deep]]); ctx.beginPath(); ctx.moveTo(30, -16); ctx.bezierCurveTo(62, -16, 86, -6, 92, 0); ctx.bezierCurveTo(86, 6, 62, 16, 30, 16); ctx.closePath(); ctx.fill();
  ctx.fillStyle = CARM.body; ctx.fillRect(-86, -20, 8, 40); K.carmGlow(ctx, -82, 0, 46, .25 * (o.glow ?? 1));
  ctx.restore();
}
// the revolver lying on a table, top view, flat silhouette (closing image only). Points sideways (o.ang), at nobody; cylinder visible.
export function revolverTop(ctx, t, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.ang ?? 0); ctx.scale(s, s);
  ctx.fillStyle = rgba('#02030f', .45); ctx.beginPath(); ctx.ellipse(30, 24, 330, 70, 0, 0, TAU); ctx.fill();   // paper shadow on the table
  const g = lin(ctx, 0, -40, 0, 60, [[0, STEEL.hi], [.35, STEEL.body], [1, STEEL.deep]]);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-20, -22, 330, 34, 6); ctx.fill();   // barrel
  ctx.fillRect(285, -32, 14, 12);   // front sight
  ctx.beginPath(); ctx.roundRect(-150, -40, 160, 74, 14); ctx.fill();   // frame
  ctx.fillStyle = lin(ctx, -260, 0, -120, 0, [[0, '#2a1c2c'], [1, '#3e2a3a']]); ctx.beginPath(); ctx.moveTo(-140, -10); ctx.bezierCurveTo(-200, -6, -260, 20, -282, 60); ctx.lineTo(-240, 92); ctx.bezierCurveTo(-210, 60, -170, 40, -120, 34); ctx.closePath(); ctx.fill();   // grip
  ctx.strokeStyle = STEEL.mid; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(-110, 52, 26, Math.PI * .1, Math.PI * .95); ctx.stroke();   // trigger guard (empty: nobody's finger)
  ctx.fillStyle = lin(ctx, 0, -46, 0, 46, [[0, STEEL.rimHi], [.4, STEEL.hi], [1, STEEL.mid]]); ctx.beginPath(); ctx.roundRect(-96, -46, 96, 92, 18); ctx.fill();   // the cylinder from the side
  ctx.fillStyle = rgba('#03051a', .45); for (const yy of [-28, 0, 28]) { ctx.beginPath(); ctx.roundRect(-86, yy - 6, 76, 12, 6); ctx.fill(); }   // flutes
  ctx.strokeStyle = rgba(STEEL.rimHi, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-14, -21); ctx.lineTo(300, -21); ctx.stroke();
  ctx.restore();
}
