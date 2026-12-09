// Film 81 · B3 helpers (c08–c10), built on lib/f81_kit.mjs (never edits it). Same rules as the kit: pure functions of t, no setTransform,
// no canvas / pattern per frame, design space 1920×1080, nothing important below y 860.
//   sayLine      a serif line whose words rise on their spoken times (as in c01)
//   quoteWords   a quote laid out word by word (exact wording), returns the screen rect of every word (for carriers)
//   slotFn       carrier: a horizontal line of A (the ground) opens as a slot in which B appears
//   liftFn       carrier: A lifts up and out, B rises in from below (both live, each clipped to its frame)
//   firmIcon · govIcon · rack · deskGlyph · outlineFigure · phoneArc   small flat parts
//   officeInside the lit office seen from inside: desks with the team, the glass entrance door on the right that you hold open
import * as K from './f81_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, measure, maskLine, rise, GOLD, STEEL, CYAN, NIGHT, INK, AMBER } = K;

export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}

// quoteWords(ctx, t, o): o { x, y, w, size, words: [[word, time, warm]], a } → [[x, y, w, h]] per word (layout is time independent)
export function quoteWords(ctx, t, o) {
  const size = o.size ?? 64, rects = []; let xx = o.x, yy = o.y;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  K.T(ctx, '“', o.x - size * .55, o.y + size * .35, { size: size * 1.9, serif: true, col: P.halo0, a: span(t, o.words[0][1] - .3, o.words[0][1] + .2) * .85 });
  for (const [wd, tw, warm] of o.words) {
    const ww = measure(wd + ' ', size, true); if (xx + ww - o.x > o.w && xx > o.x) { xx = o.x; yy += size * 1.22; }
    const k = span(t, tw - .08, tw + .3); if (k > 0) maskLine(ctx, [[wd, warm || 0]], xx, yy, size, rise(k), { glow: true });
    rects.push([xx, yy - size * .8, measure(wd, size, true), size]); xx += ww;
  }
  ctx.restore(); return rects;
}

// slotFn(y, o): the line at height y in A (the street's ground, a track) opens into a slot; B appears inside it and the slot grows to the frame
export const slotFn = (y, o = {}) => (ctx, u, dA, dB) => {
  const e = quartIO(u), yy = lerp(y, o.to ?? H / 2, e), hh = lerp(0, H * 1.7, quartIO(span(u, .12, 1)));
  dA(ctx); ctx.save(); ctx.beginPath(); ctx.rect(0, yy - hh * (o.up ?? .55), W, hh); ctx.clip(); dB(ctx); ctx.restore();
  const x0 = lerp(o.x0 ?? 0, -40, e), x1 = lerp(o.x1 ?? W, W + 40, e);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(o.col || GOLD.core, .85 * (1 - span(u, .65, 1))); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x0, yy - hh * (o.up ?? .55)); ctx.lineTo(x1, yy - hh * (o.up ?? .55)); ctx.moveTo(x0, yy + hh * (1 - (o.up ?? .55))); ctx.lineTo(x1, yy + hh * (1 - (o.up ?? .55))); ctx.stroke(); ctx.restore();
};
// liftFn(o): A rises up and out, B rises in from below, like a paper sheet pushed up (o.k = travel as a fraction of H, default 1)
export const liftFn = (o = {}) => (ctx, u, dA, dB) => {
  const e = quartIO(u), d = H * (o.k ?? 1);
  ctx.save(); ctx.translate(0, -d * e); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(0, d * (1 - e)); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const y = H * (1 - e) * (o.k ?? 1) + (H - d) * 0;
  ctx.fillStyle = K.lin(ctx, 0, y - 50, 0, y + 50, [[0, rgba(GOLD.lit, 0)], [.5, rgba(GOLD.lit, .22 * Math.sin(Math.PI * u))], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(0, y - 50, W, 100); ctx.restore();
};

// firmIcon(ctx, x, y, w, h, o): a flat office block (bottom centre x, y): a slab with a grid of windows; o { col (rim), lit 0..1, a, seed }
export function firmIcon(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const col = o.col || STEEL.base, lit = o.lit ?? .6, r = K.prng(o.seed ?? 3);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = mixHex(NIGHT.b, NIGHT.c, .6); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, 4); ctx.fill();
  ctx.strokeStyle = rgba(col, .55); ctx.lineWidth = 2; ctx.stroke();
  const cols = Math.max(2, Math.round(w / 34)), rows = Math.max(2, Math.round(h / 40)), cw = (w - 20) / cols, rh = (h - 30) / rows;
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const on = r() < .6; ctx.fillStyle = on ? rgba(GOLD.lit, lit * (.55 + .2 * Math.sin(t * .5 + i * 3 + j))) : rgba(NIGHT.a, .8); ctx.fillRect(x - w / 2 + 10 + j * cw + cw * .2, y - h + 12 + i * rh + rh * .2, cw * .6, rh * .55); }
  ctx.restore();
}
// govIcon(ctx, x, y, w, h, t, o): a flat civic building (bottom centre): steps, four columns, a pediment. No flag, no emblem.
export function govIcon(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const col = o.col || STEEL.base;
  ctx.save(); ctx.globalAlpha *= a; const base = mixHex(NIGHT.b, NIGHT.c, .6);
  ctx.fillStyle = base; ctx.fillRect(x - w / 2, y - h * .1, w, h * .1); ctx.fillRect(x - w * .46, y - h * .16, w * .92, h * .06);
  for (let i = 0; i < 4; i++) { const cx = x - w * .36 + i * w * .24; ctx.fillStyle = mixHex(base, STEEL.shade, .5); ctx.fillRect(cx - w * .05, y - h * .74, w * .1, h * .58); ctx.fillStyle = rgba(col, .35); ctx.fillRect(cx - w * .05, y - h * .74, 2, h * .58); }
  ctx.fillStyle = base; ctx.fillRect(x - w * .48, y - h * .8, w * .96, h * .07);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h * .8); ctx.lineTo(x, y - h); ctx.lineTo(x + w / 2, y - h * .8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(col, .55); ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}
// rack(ctx, x, y, w, h, t, o): a cyan compute block (bottom left x, y): a tall slab with slots and small breathing lights. o { u 0..1 rise, a, seed }
export function rack(ctx, x, y, w, h, t, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; const e = expoOut(clamp(u)), r = K.prng(o.seed ?? 7), hh = h * e;
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 3);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, x + w / 2, y - hh / 2, w * 1.3, [[0, rgba(CYAN.body, .16)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(x - w, y - hh - w, w * 3, hh + w * 2); ctx.restore();
  ctx.fillStyle = K.lin(ctx, x, 0, x + w, 0, [[0, mixHex(NIGHT.c, CYAN.deep, .45)], [1, mixHex(NIGHT.b, CYAN.deep, .25)]]); ctx.beginPath(); ctx.roundRect(x, y - hh, w, hh, 6); ctx.fill();
  ctx.strokeStyle = rgba(CYAN.body, .6); ctx.lineWidth = 2; ctx.stroke();
  const n = Math.floor(h / 44); for (let i = 0; i < n; i++) { const yy = y - hh + 16 + i * 44 * e; if (yy > y - 20) break;
    ctx.fillStyle = rgba(NIGHT.a, .7); ctx.fillRect(x + 12, yy, w - 24, 26 * e);
    for (let k = 0; k < 3; k++) { const ph = r() * 6.3, sp = .8 + r() * 2.2; ctx.fillStyle = rgba(CYAN.core, .35 + .55 * (.5 + .5 * Math.sin(t * sp + ph))); ctx.fillRect(x + w - 30 - k * 12, yy + 10 * e, 6, 6 * e); } }
  ctx.restore();
}
// deskGlyph(ctx, x, y, s, on): a tiny desk with a lamp dot (the 50 % grid): on 0..1 lamp light
export function deskGlyph(ctx, x, y, s, on, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = mixHex(NIGHT.c, NIGHT.edge, .4); ctx.fillRect(x - s / 2, y - s * .3, s, s * .12); ctx.fillRect(x - s * .4, y - s * .2, s * .08, s * .2); ctx.fillRect(x + s * .32, y - s * .2, s * .08, s * .2);
  if (on > 0) { ctx.fillStyle = rgba(GOLD.lit, .9 * on); ctx.beginPath(); ctx.arc(x - s * .25, y - s * .5, s * .1, 0, 7); ctx.fill(); K.halo(ctx, x - s * .25, y - s * .5, s * .7, .25 * on, P.halo0, GOLD.core); }
  else { ctx.fillStyle = rgba(INK.sub, .25); ctx.beginPath(); ctx.arc(x - s * .25, y - s * .5, s * .08, 0, 7); ctx.fill(); }
  ctx.restore();
}
// outlineFigure(ctx, x, y, h, o): a dashed outline of a standing figure (the shape still to be filled: LEARNING). o { col, a, dash }
export function outlineFigure(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = o.col || GOLD.lit; ctx.lineWidth = Math.max(2, h * .012); ctx.setLineDash([h * .035, h * .025]); ctx.lineDashOffset = -t * 10;
  const hr = h * .085; ctx.beginPath(); ctx.arc(x, y - h + hr, hr, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - h * .09, y); ctx.lineTo(x - h * .1, y - h * .42); ctx.lineTo(x - h * .17, y - h * .44); ctx.quadraticCurveTo(x - h * .2, y - h * .76, x - h * .1, y - h * .78); ctx.lineTo(x + h * .1, y - h * .78);
  ctx.quadraticCurveTo(x + h * .2, y - h * .76, x + h * .17, y - h * .44); ctx.lineTo(x + h * .1, y - h * .42); ctx.lineTo(x + h * .09, y); ctx.lineTo(x + h * .01, y); ctx.lineTo(x, y - h * .36); ctx.lineTo(x - h * .01, y); ctx.closePath(); ctx.stroke();
  ctx.setLineDash([]); ctx.restore();
}
// phoneArc(ctx, x0, y0, x1, y1, u, o): a call line travelling back from (x0, y0) to (x1, y1) on an arc, a small ring where it lands
export function phoneArc(ctx, x0, y0, x1, y1, u, t, o = {}) {
  if (u <= 0) return; const col = o.col || AMBER.base, e = sineIO(clamp(u)), mx = (x0 + x1) / 2, my = Math.min(y0, y1) - (o.lift ?? 140);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash([10, 9]); ctx.lineDashOffset = -t * 30; ctx.beginPath();
  for (let k = 0; k <= 40 * e; k++) { const s = k / 40, x = (1 - s) ** 2 * x0 + 2 * (1 - s) * s * mx + s * s * x1, y = (1 - s) ** 2 * y0 + 2 * (1 - s) * s * my + s * s * y1; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke(); ctx.setLineDash([]);
  if (e > .95) { const r = span(u, .95, 1.6); ctx.strokeStyle = rgba(col, .9 * (1 - r)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x1, y1, 10 + 40 * expoOut(r), 0, 7); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x1, y1, 6, 0, 7); ctx.fill(); }
  ctx.restore();
}

// officeInside(ctx, t, o): the lit office from inside (5.26–5.29). World: floor y 820, desks along the back, the glass entrance door on the right
//   (frame x 1380–1700, top 230) with the night street behind it; the leaf (hinged on the right jamb) swings in toward the camera.
//   o { cam, open 0..1, you { x, a, walk, armUp 0..1 }, guest 0..1 (walks in from outside, past you, to a desk), team 0..1 (the desks' lamps) }
//   returns { door: screen rect of the door frame, lamp: screen point of the brightest lamp }
export const OI = { gy: 780, dx: 1400, dw: 300, top: 200 };
export function officeInside(ctx, t, o = {}) {
  const c = o.cam || {}, open = clamp(o.open ?? 0), team = o.team ?? 1, res = {};
  K.view(ctx, c, .6, () => {   // the back wall, far: deep indigo, a long window band with the night city behind the team
    ctx.fillStyle = K.lin(ctx, 0, -200, 0, OI.gy, [[0, P.night1], [.5, NIGHT.a], [1, NIGHT.b]]); ctx.fillRect(-W, -H, W * 3, OI.gy + H);
    ctx.fillStyle = K.lin(ctx, 0, 140, 0, 440, [[0, P.night0], [1, P.ind0]]); ctx.fillRect(-300, 140, 1700, 300);
    K.stars(ctx, 26, 40, t, [-300, 150, 1700, 150], .5);
    const r = K.prng(61); let x = -300; while (x < 1400) { const w = 50 + r() * 90, h = 40 + r() * 110; ctx.fillStyle = mixHex(P.night1, P.ind0, .4 + r() * .4); ctx.fillRect(x, 440 - h, w, h);
      for (let k = 0; k < 2; k++) if (r() < .6) { ctx.fillStyle = rgba(GOLD.lit, .2 + .1 * Math.sin(t * .4 + k + x)); ctx.fillRect(x + 8 + r() * (w - 20), 440 - 12 - r() * (h - 20), 7, 9); } x += w + 4 + r() * 20; }
    ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); for (let k = 0; k < 6; k++) ctx.fillRect(-300 + k * 300, 140, 10, 300); ctx.fillRect(-300, 436, 1700, 12); ctx.fillRect(-300, 134, 1700, 10);
    ctx.fillStyle = rgba(GOLD.lit, .14); ctx.fillRect(-300, 448, 1700, 2);
  });
  K.view(ctx, c, 1, () => {
    // floor
    ctx.fillStyle = K.lin(ctx, 0, OI.gy, 0, H + 200, [[0, mixHex(NIGHT.b, GOLD.shade, .1)], [.5, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, OI.gy, W * 4, H);
    ctx.fillStyle = rgba(GOLD.lit, .18); ctx.fillRect(-W, OI.gy, W * 4, 2);
    // the right wall with the door: the wall itself, then the glass (night outside)
    const { dx, dw, top, gy } = OI, g = clamp(o.guest ?? 0);
    ctx.fillStyle = K.lin(ctx, dx - 60, 0, dx + dw + 200, 0, [[0, mixHex(NIGHT.c, GOLD.shade, .2)], [1, NIGHT.b]]); ctx.fillRect(dx - 60, -H, W, gy + H); ctx.fillStyle = rgba(GOLD.lit, .2); ctx.fillRect(dx - 60, -H, 3, gy + H);
    ctx.save(); ctx.beginPath(); ctx.rect(dx, top, dw, gy - top); ctx.clip();
    ctx.fillStyle = K.lin(ctx, 0, top, 0, gy, [[0, P.night0], [.7, P.night1], [1, mixHex(NIGHT.a, P.blue0, .2)]]); ctx.fillRect(dx, top, dw, gy - top);
    K.stars(ctx, 44, 18, t, [dx, top, dw, 300], .6);
    ctx.fillStyle = rgba(P.blue0, .5); ctx.fillRect(dx, gy - 30, dw, 30);   // the pavement outside
    // the guest outside, before stepping in

    if (g > 0 && g < .45) { const k = g / .45, gx = lerp(dx + dw + 60, dx + dw * .55, sineIO(k)); ctx.save(); ctx.globalAlpha *= clamp(k * 4) * .9; K.person(ctx, gx, gy - 6, 210, { pose: 'walk', walk: t * 4.4, dir: -1, light: -1 }); ctx.restore(); }
    ctx.restore();
    // the frame
    ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.beginPath(); ctx.rect(dx - 14, top - 14, dw + 28, gy - top + 14); ctx.rect(dx, top, dw, gy - top); ctx.fill('evenodd');
    // the leaf: hinged on the right jamb, swings in toward us; closed it fills the frame
    const e = sineIO(open), fxL = lerp(dx, dx + dw * .52, e), grow = 70 * e;
    ctx.fillStyle = rgba(mixHex(P.night1, P.blue0, .3), .55); ctx.beginPath(); ctx.moveTo(dx + dw, top); ctx.lineTo(fxL, top - grow); ctx.lineTo(fxL, gy + grow * .5); ctx.lineTo(dx + dw, gy); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = mixHex(NIGHT.a, P.night0, .3); ctx.lineWidth = 12; ctx.stroke();
    ctx.strokeStyle = rgba(GOLD.lit, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(fxL, top - grow); ctx.lineTo(fxL, gy + grow * .5); ctx.stroke();
    res.edge = K.viewPt(c, 1, fxL, lerp(top - grow, gy + grow * .5, .5));
    // the desks of the team (lamps on), left of the door, back row
    const desks = [[200, .9], [560, 1], [920, .95]];
    desks.forEach(([x, l], i) => { const d = K.desk(ctx, x, gy - 30, 300, t, { who: 'person', whoH: 270, dir: i === 1 ? 1 : -1, lamp: team * l * (.92 + .08 * Math.sin(t * .7 + i)) }); if (d) K.halo(ctx, d.lamp[0], d.lamp[1] + 20, 300, .22 * team * l, P.halo0, GOLD.core); if (i === 1 && d) res.lamp = K.viewPt(c, 1, ...d.lamp); });
    // the guest inside, after stepping through (in front of the desks)
    if (g >= .45) { const k = (g - .45) / .55, gx = lerp(dx + dw * .55, 1100, sineIO(k)), walking = k < 1;
      K.person(ctx, gx, gy + 6, lerp(240, 270, k), walking ? { pose: 'walk', walk: t * 4.4, dir: -1, light: 1 } : { pose: 'stand', dir: -1, look: .2 + .04 * Math.sin(t * .8), light: 1 }); }
    // you: in the room, then at the door holding the leaf's edge
    const Y = o.you || {}; if ((Y.a ?? 1) > 0) { ctx.save(); ctx.globalAlpha *= Y.a ?? 1; const up = clamp(Y.armUp ?? 0);
      K.you(ctx, Y.x ?? 1300, gy + 8, 290, Y.walk != null ? { pose: 'walk', walk: Y.walk, dir: 1, back: .5 } : { pose: 'stand', dir: 1, look: .12 + .04 * Math.sin(t * .6), back: .55, armR: [lerp(.1, 1.55, up), lerp(.2, 1.45, up)] }); ctx.restore(); }
    res.door = K.viewRect(c, 1, dx - 14, top - 14, dw + 28, gy - top + 14);
  });
  return res;
}
