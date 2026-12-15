// Film 99 · B2 helpers (c05–c07, owned by B2). Everything here is a pure function of t, seeded randomness only, no setTransform.
// Imports the shared kit (never edited) and adds the parts only c05–c07 need: the camera helpers of c01, sayLine, a seated figure,
// the bathroom, the care-home corridor, the care machines on wheels, the lift aid, the ceiling sensor, the round seal (2.32–2.34),
// the armchair room, the street of the aides, the club room, Tuyen's room, the payroll sheet, pipes and tanks.
import { Path2D, createCanvas } from '@napi-rs/canvas';
import * as K from './f99_kit.mjs';
import { COAT } from './f10_editorial.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, measure, drift, prng, halo, lin, rad, stars, T,
  GOLD, CYAN, STEEL, NIGHT, SUN, VIOLET, COLD, PAPER, INK, AMBER, ROOM } = K;
// inkW(s, size, sp): the drawn width of a caps() label (capsW over-estimates letter-spaced caps), measured once per label on a
// scratch canvas made at module init and cached; used to lay out word-by-word labels with even gaps.
const INK_C = createCanvas(1600, 120), INK_X = INK_C.getContext('2d'), INK_W = new Map();
export function inkW(s, size = 24, sp = .16) {
  const k = s + '|' + size + '|' + sp; if (INK_W.has(k)) return INK_W.get(k);
  INK_X.clearRect(0, 0, 1600, 120); caps(INK_X, s, 10, 90, 1, { size, col: '#ffffff', spacing: sp });
  const d = INK_X.getImageData(0, 0, 1600, 120).data; let b = -1; for (let i = 0; i < 1600; i++) for (let j = 0; j < 120; j += 2) if (d[(j * 1600 + i) * 4 + 3] > 40 && i > b) b = i;
  const w = b < 0 ? 0 : b - 9; INK_W.set(k, w); return w;
}
export const PERSONC = { base: P.ind2, lit: mixHex(P.ind2, P.blue0, .85), shade: P.night1, deep: P.night0 };

// ---------------------------------------------------------------- camera (as in c01) + a line of serif words
export const camApply = (ctx, c) => { ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy); };
export const camPt = (c, x, y) => [W / 2 + (x - c.cx) * c.z, H / 2 + (y - c.cy) * c.z];
export const camRect = (c, x, y, w, h) => { const p = camPt(c, x, y); return [p[0], p[1], w * c.z, h * c.z]; };
// keys [{ t, z, cx, cy }] (increasing t); each key glides in over d s (sineIO) from .45 s before its time. o.lockY: world y lockY stays on
// screen y lockY (MR2: the tub rim and the handrail at y 640), cy is then derived from z.
export function camKeys(keys, d = 1.3, o = {}) {
  const v = (x, t) => (typeof x === 'function' ? x(t) : x);
  return (t) => { let z = v(keys[0].z, t), cx = v(keys[0].cx, t), cy = v(keys[0].cy ?? 540, t);
    for (let i = 1; i < keys.length; i++) { const k = keys[i], e = sineIO(span(t, k.t - .45, k.t - .45 + (k.d ?? d))); if (e <= 0) break; z = Math.exp(lerp(Math.log(z), Math.log(v(k.z, t)), e)); cx = lerp(cx, v(k.cx, t), e); cy = lerp(cy, v(k.cy ?? 540, t), e); }
    const zz = z * (1 + .006 * Math.sin(t * .4));
    if (o.lockY != null) cy = o.lockY - (o.lockY - H / 2) / zz;
    return { z: zz, cx: cx + drift(t, 6, 1), cy: cy + drift(t, 4, 3) }; };
}
// words [[text, time, warm]] rise on their spoken times; o { align, out 0..1 (fades the line), size }
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1; if (out <= 0) return;
  ctx.save(); ctx.globalAlpha *= clamp(out);
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35); if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
  ctx.restore();
}
// caps that rise in at t0 and sink out at t1 (u-based), centred by default
export function capsIn(ctx, s, x, y, t, t0, t1, o = {}) {
  const u = span(t, t0 - .1, t0 + .4) * (1 - span(t, t1 - .3, t1)); if (u <= 0) return;
  caps(ctx, s, x, y, u, { size: o.size ?? 26, col: o.col || P.cream, align: o.align ?? 'center', spacing: o.spacing ?? .22 });
}

// ---------------------------------------------------------------- a SEATED figure (you, a person, the carer)
// seated(ctx, x, y, h, t, o): (x, y) = the hip on the seat, h = the standing height. o { who: 'you' | 'person' | 'carer', view: 'side' | 'front',
//   dir ±1 (side view), floor (y of the floor), rise 0..1 (pushes up from the seat a little: trying to stand), robe (a belt: the bathrobe),
//   armR / armL / look / lean / cup / hair / bun / back, a }. Returns the hands.
export function seated(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return {};
  const dir = o.dir ?? 1, who = o.who ?? 'you', C = who === 'you' ? COAT : PERSONC, pants = who === 'you' ? P.ind1 : P.night1, front = o.view === 'front';
  const hy = y - (o.rise ?? 0) * h * .035, fl = o.floor ?? y + h * .44;
  ctx.save(); ctx.globalAlpha *= a;
  const legCol = mixHex(pants, P.blue1, .3);
  ctx.lineCap = 'round'; ctx.strokeStyle = legCol; ctx.lineWidth = h * .066;
  if (front) {   // knees toward us: two shins straight down from the seat, the coat over the lap
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * h * .05, hy + h * .05); ctx.lineTo(x + s * h * .055, fl - h * .03); ctx.stroke(); ctx.fillStyle = P.night0; ctx.beginPath(); ctx.ellipse(x + s * h * .06, fl - h * .012, h * .04, h * .02, 0, 0, 7); ctx.fill(); }
    const lp = new Path2D(); lp.moveTo(x - h * .12, hy - h * .07); lp.lineTo(x + h * .12, hy - h * .07); lp.quadraticCurveTo(x + h * .145, hy + h * .02, x + h * .12, hy + h * .1); lp.quadraticCurveTo(x, hy + h * .125, x - h * .12, hy + h * .1); lp.quadraticCurveTo(x - h * .145, hy + h * .02, x - h * .12, hy - h * .07); lp.closePath();
    ctx.fillStyle = lin(ctx, x - h * .14, 0, x + h * .14, 0, [[0, C.shade], [.45, C.base], [1, C.lit]]); ctx.fill(lp);
    ctx.fillStyle = rgba(C.deep, .3); ctx.fillRect(x - h * .004, hy - h * .05, h * .008, h * .15);
  } else {        // side view: thigh forward under the coat, the shin down to the floor
    const kx = x + dir * h * .24, ky = hy + h * .005;
    ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(kx + dir * h * .025, fl - h * .03); ctx.stroke();
    ctx.fillStyle = P.night0; ctx.beginPath(); ctx.ellipse(kx + dir * h * .06, fl - h * .012, h * .056, h * .022, 0, 0, 7); ctx.fill();
    const lp = new Path2D(); lp.moveTo(x - dir * h * .11, hy - h * .08); lp.quadraticCurveTo(x + dir * h * .1, hy - h * .088, kx + dir * h * .035, ky - h * .035);
    lp.quadraticCurveTo(kx + dir * h * .065, ky + h * .02, kx + dir * h * .035, ky + h * .07); lp.lineTo(kx - dir * h * .03, ky + h * .075);
    lp.quadraticCurveTo(x + dir * h * .05, hy + h * .04, x - dir * h * .11, hy + h * .02); lp.closePath();
    ctx.fillStyle = lin(ctx, x, hy - h * .09, x, hy + h * .07, [[0, C.lit], [.45, C.base], [1, C.shade]]); ctx.fill(lp);
  }
  // the upper body: the standing figure with its hip on the seat, cut at the seat
  ctx.save(); ctx.beginPath(); ctx.rect(x - h, hy - h * 1.3, h * 2, h * 1.3 + h * .012); ctx.clip();
  const fo = { view: front ? undefined : 'side', dir: front ? 1 : dir, look: o.look ?? .1, lean: o.lean ?? .015, armR: o.armR ?? (front ? [.3, .2] : [.55, 1.25]), armL: o.armL ?? (front ? [-.3, -.2] : [.35, 1.1]), light: o.light ?? 1, back: o.back ?? .3 };
  for (const k of ['cup', 'hair', 'bun', 'rim']) if (o[k] !== undefined) fo[k] = o[k];
  const fy = hy + h * .47;
  const hands = who === 'you' ? K.elder(ctx, x, fy, h, { cane: false, ...fo }) : who === 'carer' ? K.carer(ctx, x, fy, h, t, { bag: false, ...fo }) : K.person(ctx, x, fy, h, { long: true, ...fo });
  ctx.restore();
  if (o.robe) { ctx.fillStyle = mixHex(COAT.shade, COAT.deep, .3); ctx.beginPath(); ctx.roundRect(x - h * (front ? .13 : .1), hy - h * .085, h * (front ? .26 : .2), h * .022, h * .01); ctx.fill(); if (front) { ctx.fillRect(x + h * .03, hy - h * .07, h * .016, h * .07); } }
  ctx.restore(); return hands || {};
}

// ---------------------------------------------------------------- MR2 · the bathroom (2.36–2.38): tub rim at y 640 (K.RAIL_Y)
// bathroom(ctx, t, o): world = design space at z 1. Window upper left (morning sun), tiled wall, the tub (side on, x 330..1250, rim 632..648),
//   the grab rail on the wall, a towel, the doorway right (x 1440..1700), the floor at y 800. o { sun 0..1, steam 0..1, spill 0..1 (light from
//   the doorway) }
export const BATH = { tub: [330, 640, 920, 160], rimY: 640, door: [1440, 300, 260, 500], floor: 800, win: [170, 140, 330, 300], you: [640, 642] };
export function bathroom(ctx, t, o = {}) {
  const sun = o.sun ?? 1, [wx, wy, ww, wh] = BATH.win, [dx, dy, dw, dh] = BATH.door, fl = BATH.floor;
  // wall: warm tiles, darker away from the window
  ctx.fillStyle = lin(ctx, 0, -300, 0, fl, [[0, mixHex(ROOM.wall, NIGHT.a, .35)], [.6, ROOM.wall], [1, mixHex(ROOM.wallLit, VIOLET.b, .3)]]); ctx.fillRect(-700, -500, 3400, fl + 500);
  ctx.fillStyle = rad(ctx, wx + ww * .6, wy + wh * .9, 1300, [[0, rgba(SUN.gold, .2 * sun)], [.5, rgba(SUN.deep, .07 * sun)], [1, rgba(SUN.deep, 0)]]); ctx.fillRect(-700, -500, 3400, fl + 500);
  ctx.strokeStyle = rgba(P.night0, .16); ctx.lineWidth = 2; ctx.beginPath();
  for (let y = 430; y < fl; y += 46) { ctx.moveTo(-700, y); ctx.lineTo(dx, y); ctx.moveTo(dx + dw, y); ctx.lineTo(2700, y); }
  for (let x = -690; x < 2700; x += 46) { if (x > dx - 4 && x < dx + dw + 4) continue; ctx.moveTo(x, 430); ctx.lineTo(x, fl); } ctx.stroke();
  ctx.fillStyle = rgba(mixHex(ROOM.wallLit, SUN.deep, .25), .55); ctx.fillRect(-700, 422, dx + 700, 8); ctx.fillRect(dx + dw, 422, 2000, 8);   // tile edge
  // the window: morning sun (the hero light)
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.beginPath(); ctx.roundRect(wx - 16, wy - 16, ww + 32, wh + 32, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, mixHex(SUN.hot, SUN.core, .3 * sun)], [.6, mixHex(SUN.gold, SUN.hot, .5)], [1, mixHex(SUN.deep, SUN.gold, .5)]]); ctx.fillRect(wx, wy, ww, wh);
  halo(ctx, wx + ww * .62, wy + wh * .55, 170, .55 * sun, SUN.hot, SUN.core);
  ctx.fillStyle = mixHex(NIGHT.b, ROOM.wood, .3); ctx.fillRect(wx + ww / 2 - 5, wy, 10, wh); ctx.fillRect(wx, wy + wh * .45 - 5, ww, 10);
  ctx.fillStyle = mixHex(ROOM.woodLit, SUN.gold, .2); ctx.fillRect(wx - 26, wy + wh + 12, ww + 52, 14);   // sill
  // the light beam from the window onto the tub (soft, additive)
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, wx, wy, wx + 900, fl, [[0, rgba(SUN.hot, .13 * sun)], [1, rgba(SUN.gold, .0)]]);
  ctx.beginPath(); ctx.moveTo(wx + 10, wy + 10); ctx.lineTo(wx + ww, wy + 30); ctx.lineTo(1180 + drift(t, 8, 2), fl + 40); ctx.lineTo(420, fl + 40); ctx.closePath(); ctx.fill(); ctx.restore();
  dustMotes(ctx, t, [wx + 60, wy + 120, 700, 520], sun);
  // the towel on its hook
  ctx.fillStyle = rgba(P.night0, .35); ctx.beginPath(); ctx.roundRect(1288, 372, 92, 170, 10); ctx.fill();
  ctx.fillStyle = lin(ctx, 1280, 0, 1370, 0, [[0, mixHex(PAPER.body, VIOLET.a, .35)], [1, mixHex(PAPER.lit, SUN.hot, .15)]]); ctx.beginPath(); ctx.roundRect(1282 + drift(t, 1.2, 4), 362, 86, 172, 10); ctx.fill();
  ctx.fillStyle = mixHex(STEEL.shade, NIGHT.a, .3); ctx.fillRect(1318, 350, 14, 14);
  // the grab rail on the wall above the tub
  ctx.fillStyle = mixHex(STEEL.shade, NIGHT.b, .35); for (const x of [700, 1030]) ctx.fillRect(x - 7, 500, 14, 26);
  ctx.strokeStyle = lin(ctx, 0, 496, 0, 512, [[0, STEEL.lit], [1, STEEL.shade]]); ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(690, 504); ctx.lineTo(1040, 504); ctx.stroke();
  ctx.fillStyle = rgba(SUN.hot, .35 * sun); ctx.fillRect(690, 497, 350, 3);
  // the doorway: the corridor beyond, a cool spill on the floor
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.fillRect(dx - 14, dy - 14, dw + 28, dh + 14);
  ctx.fillStyle = lin(ctx, dx, dy, dx + dw, dy + dh, [[0, mixHex(NIGHT.c, COLD.deep, .4)], [1, mixHex(NIGHT.b, COLD.deep, .2)]]); ctx.fillRect(dx, dy, dw, dh);
  ctx.fillStyle = rgba(COLD.lit, .07 + .05 * (o.spill ?? 0)); ctx.beginPath(); ctx.moveTo(dx, fl); ctx.lineTo(dx + dw, fl); ctx.lineTo(dx + dw - 40, fl + 150); ctx.lineTo(dx - 160, fl + 150); ctx.closePath(); ctx.fill();
  ctx.fillStyle = mixHex(ROOM.wood, NIGHT.b, .35); ctx.beginPath(); ctx.moveTo(dx + dw, dy); ctx.lineTo(dx + dw + 70, dy + 30); ctx.lineTo(dx + dw + 70, fl + 14); ctx.lineTo(dx + dw, fl); ctx.closePath(); ctx.fill();   // the open door leaf
  // floor
  ctx.fillStyle = lin(ctx, 0, fl, 0, fl + 420, [[0, mixHex(ROOM.floor, VIOLET.a, .25)], [1, P.night0]]); ctx.fillRect(-700, fl, 3400, 700);
  ctx.fillStyle = rgba(SUN.gold, .1 * sun); ctx.beginPath(); ctx.ellipse(760, fl + 70, 520, 46, 0, 0, 7); ctx.fill();
  // the tub (side on): body, rounded rim (y 632..649, centred on K.RAIL_Y like the corridor's handrail 632..648), a tap, a little steam
  const [tx, ty, tw, th] = BATH.tub;
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.ellipse(tx + tw / 2, fl + 6, tw * .55, 18, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, ty, 0, ty + th, [[0, mixHex(PAPER.body, VIOLET.c, .42)], [.5, mixHex(PAPER.edge, NIGHT.d, .55)], [1, mixHex(NIGHT.c, VIOLET.a, .5)]]); ctx.beginPath(); ctx.roundRect(tx + 8, ty + 6, tw - 16, th - 6, [6, 6, 30, 30]); ctx.fill();
  ctx.fillStyle = lin(ctx, tx, 0, tx + tw, 0, [[0, rgba(SUN.hot, .22 * sun)], [.5, rgba(SUN.hot, .06 * sun)], [1, rgba(SUN.hot, 0)]]); ctx.beginPath(); ctx.roundRect(tx + 8, ty + 6, tw - 16, th - 6, [6, 6, 30, 30]); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, ty - 9, 0, ty + 9, [[0, mixHex(PAPER.lit, SUN.hot, .35)], [.55, mixHex(PAPER.body, VIOLET.c, .25)], [1, mixHex(PAPER.edge, NIGHT.d, .45)]]); ctx.beginPath(); ctx.roundRect(tx - 6, ty - 8, tw + 12, 17, 8.5); ctx.fill();
  ctx.fillStyle = rgba(SUN.core, .55 * sun); ctx.fillRect(tx + 4, ty - 7, tw * .55, 2);
  ctx.strokeStyle = mixHex(STEEL.lit, SUN.hot, .2); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(tx + tw - 40, ty - 8); ctx.lineTo(tx + tw - 40, ty - 70); ctx.quadraticCurveTo(tx + tw - 40, ty - 96, tx + tw - 80, ty - 92); ctx.stroke();
  const st = o.steam ?? .7; if (st > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const ph = (t * .09 + i / 6) % 1, x = tx + 160 + i * 140 + Math.sin(t * .5 + i) * 18, y = ty - 10 - ph * 170; ctx.fillStyle = rgba(P.cream, .05 * st * Math.sin(Math.PI * ph)); ctx.beginPath(); ctx.ellipse(x, y, 34 + ph * 40, 14 + ph * 10, .2, 0, 7); ctx.fill(); } ctx.restore(); }
}
// slow dust in a beam of light (seeded)
export function dustMotes(ctx, t, [x, y, w, h], a = 1) {
  const r = prng(41); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) { const px = x + ((r() * w + t * (4 + r() * 5)) % w), py = y + ((r() * h - t * (2 + r() * 3)) % h + h) % h, s = 1.2 + r() * 1.6; ctx.fillStyle = rgba(SUN.core, .28 * a * (.5 + .5 * Math.sin(t * 1.3 + i))); ctx.beginPath(); ctx.arc(px, py, s, 0, 7); ctx.fill(); }
  ctx.restore();
}

// ---------------------------------------------------------------- the care machines (disc head on a wheeled base; never a humanoid, never touches a person)
// careBot(ctx, x, y, h, t, o): (x, y) = floor point, h = height to the top of the disc. o { dir, roll (wheel phase), q 0..1 (a cyan question
//   mark above the head), ledger 0..1 (a cyan tablet with record lines), carry 'box' | 'crate' | null, load, blink, plug [x, y] (a cable to a
//   socket), a, off 0..1 (switched off: the head dims) }. Returns { head: [x, y, r], box }.
export function careBot(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return {}; const dir = o.dir ?? 1, off = clamp(o.off ?? 0), body = mixHex(NIGHT.d, COLD.deep, .55), lit = mixHex(body, CYAN.deep, .45 * (1 - off)), res = {};
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x, y, h * .24, h * .025, 0, 0, 7); ctx.fill();
  // wheels + base
  for (const s of [-1, 1]) { const wx = x + s * h * .13; ctx.fillStyle = P.night0; ctx.beginPath(); ctx.arc(wx, y - h * .045, h * .045, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(STEEL.shade, .8); ctx.lineWidth = Math.max(1, h * .008); const q = (o.roll ?? 0) + s; ctx.beginPath(); ctx.moveTo(wx, y - h * .045); ctx.lineTo(wx + Math.cos(q) * h * .035, y - h * .045 + Math.sin(q) * h * .035); ctx.stroke(); }
  ctx.fillStyle = lin(ctx, x - h * .2, 0, x + h * .2, 0, [[0, mixHex(body, P.night0, .35)], [.55, body], [1, lit]]); ctx.beginPath(); ctx.roundRect(x - h * .2, y - h * .2, h * .4, h * .13, h * .05); ctx.fill();
  // the column
  ctx.fillStyle = lin(ctx, x - h * .1, 0, x + h * .1, 0, [[0, mixHex(body, P.night0, .3)], [.6, body], [1, lit]]); ctx.beginPath(); ctx.roundRect(x - h * .09, y - h * .62, h * .18, h * .44, h * .06); ctx.fill();
  ctx.fillStyle = rgba(CYAN.body, .45 * (1 - off)); ctx.fillRect(x + dir * h * .07 - 1, y - h * .58, 2, h * .34);
  const bl = o.blink ? (Math.sin(t * 6) > 0 ? 1 : .2) : .4 + .25 * Math.sin(t * 2.1 + x); ctx.fillStyle = rgba(CYAN.body, bl * (1 - off * .8)); ctx.beginPath(); ctx.arc(x - dir * h * .035, y - h * .5, h * .014, 0, 7); ctx.fill();
  // neck + disc head
  ctx.fillStyle = mixHex(body, P.night0, .2); ctx.fillRect(x - h * .022, y - h * .72, h * .044, h * .12);
  const hy = y - h * .86; ctx.save(); ctx.globalAlpha *= 1 - off * .75; K.machine(ctx, x, hy, h * .13, t, { think: .3 }); ctx.restore(); res.head = [x, hy, h * .13];
  if (off > 0) { ctx.fillStyle = rgba(mixHex(body, P.night0, .2), off * .85); ctx.beginPath(); ctx.arc(x, hy, h * .13, 0, 7); ctx.fill(); }
  // arms + load
  if (o.carry) { const held = o.load ?? 1, bw = h * .36, bh = h * .24; const bx = x + dir * h * .12 - bw / 2, byy = y - h * .5;
    K.crate(ctx, bx, byy, bw, bh, t, { goods: o.carry === 'box' }); res.box = [bx, byy, bw, bh];
    ctx.strokeStyle = mixHex(body, P.night0, .1); ctx.lineWidth = h * .035; ctx.lineCap = 'round'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * h * .08, y - h * .52); ctx.lineTo(bx + (s > 0 ? bw : 0), byy + bh * .5); ctx.stroke(); } }
  if ((o.ledger ?? 0) > 0) { const lu = clamp(o.ledger), tx = x + dir * h * .2, ty = y - h * .62, tw = h * .3, th = h * .22;
    ctx.strokeStyle = mixHex(body, P.night0, .1); ctx.lineWidth = h * .03; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + dir * h * .06, y - h * .5); ctx.lineTo(tx - dir * tw * .4, ty + th * .6); ctx.stroke();
    ctx.save(); ctx.translate(tx, ty); ctx.rotate(-dir * .12); halo(ctx, 0, 0, tw * 1.4, .35 * lu, rgba(CYAN.body, 1), CYAN.core);
    ctx.fillStyle = mixHex(NIGHT.a, CYAN.deep, .45); ctx.beginPath(); ctx.roundRect(-tw / 2, -th / 2, tw, th, h * .02); ctx.fill();
    ctx.fillStyle = rgba(CYAN.body, .85); for (let i = 0; i < 4; i++) { const k = clamp(lu * 4.2 - i); if (k > 0) ctx.fillRect(-tw * .38, -th * .32 + i * th * .19, tw * (.6 + .15 * ((i * 7) % 3) / 2) * k, Math.max(1.5, th * .07)); }
    ctx.restore(); }
  if (o.plug) { ctx.strokeStyle = mixHex(PAPER.edge, NIGHT.b, .25); ctx.lineWidth = Math.max(2, h * .016); ctx.beginPath(); ctx.moveTo(x - dir * h * .2, y - h * .14); ctx.quadraticCurveTo((x + o.plug[0]) / 2, y + h * .02, o.plug[0], o.plug[1]); ctx.stroke(); }
  if ((o.q ?? 0) > 0) { const qu = expoOut(clamp(o.q)); T(ctx, '?', x + dir * h * .02, hy - h * .2 - qu * h * .06, { size: h * .32, serif: true, col: CYAN.core, align: 'center', a: clamp(o.q * 2) }); }
  ctx.restore(); return res;
}
// liftAid(ctx, x, y, h, t, o): a mobile lift aid: wheeled base, a mast, a boom, a strap with a LAUNDRY CRATE (loads, never a person).
//   o { lift 0..1 (the crate rises), a, mast (true: the mast glows gold: it becomes the dividing line) }. Returns { mast: [x, top] }.
export function liftAid(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return {}; const body = mixHex(NIGHT.d, COLD.deep, .55), lift = clamp(o.lift ?? 0);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x + h * .15, y, h * .36, h * .025, 0, 0, 7); ctx.fill();
  ctx.fillStyle = mixHex(body, P.night0, .2); ctx.beginPath(); ctx.roundRect(x - h * .1, y - h * .07, h * .55, h * .05, h * .02); ctx.fill();
  for (const wx of [x - h * .07, x + h * .41]) { ctx.fillStyle = P.night0; ctx.beginPath(); ctx.arc(wx, y - h * .025, h * .028, 0, 7); ctx.fill(); }
  ctx.fillStyle = lin(ctx, x - h * .04, 0, x + h * .04, 0, [[0, mixHex(body, P.night0, .3)], [1, mixHex(body, CYAN.deep, .35)]]); ctx.fillRect(x - h * .035, y - h * .95, h * .07, h * .9);
  ctx.fillRect(x - h * .035, y - h * .95, h * .5, h * .05);
  ctx.fillStyle = rgba(CYAN.body, .55); ctx.fillRect(x + h * .02, y - h * .9, 2, h * .8);
  K.machine(ctx, x, y - h * .62, h * .06, t, { think: .2 });
  const sx = x + h * .42, sy = y - h * .9, cy = lerp(y - h * .3, y - h * .62, sineIO(lift)) + drift(t, 2, 5);
  ctx.strokeStyle = mixHex(STEEL.shade, NIGHT.b, .2); ctx.lineWidth = Math.max(2, h * .012); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, cy - h * .14); ctx.moveTo(sx, cy - h * .14); ctx.lineTo(sx - h * .14, cy - h * .02); ctx.moveTo(sx, cy - h * .14); ctx.lineTo(sx + h * .14, cy - h * .02); ctx.stroke();
  // the laundry crate: folded towels in it
  ctx.fillStyle = mixHex(PAPER.body, VIOLET.a, .3); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.roundRect(sx - h * .12 + i * h * .08, cy - h * .05 - (i % 2) * h * .01, h * .08, h * .05, h * .012); ctx.fill(); }
  ctx.fillStyle = lin(ctx, 0, cy - h * .02, 0, cy + h * .13, [[0, mixHex(STEEL.shade, NIGHT.d, .3)], [1, mixHex(NIGHT.c, COLD.deep, .4)]]); ctx.beginPath(); ctx.roundRect(sx - h * .15, cy - h * .02, h * .3, h * .14, h * .02); ctx.fill();
  ctx.fillStyle = rgba(STEEL.lit, .4); ctx.fillRect(sx - h * .15, cy - h * .02, h * .3, 2);
  ctx.restore(); return { mast: [x, y - h * .95] };
}
// sensor(ctx, x, y, s, t, o): a ceiling sensor: a small disc, cyan rings pulsing downward. o { u 0..1, a }
export function sensor(ctx, x, y, s, t, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = mixHex(NIGHT.d, COLD.deep, .5); ctx.beginPath(); ctx.ellipse(x, y, s, s * .38, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(CYAN.body, .5 + .5 * u); ctx.beginPath(); ctx.ellipse(x, y + s * .15, s * .32, s * .14, 0, 0, 7); ctx.fill();
  if (u > 0) for (let i = 0; i < 3; i++) { const ph = (t * .55 + i / 3) % 1; ctx.strokeStyle = rgba(CYAN.body, .35 * u * (1 - ph)); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y + s * .3 + ph * s * 2.2, s * (.5 + ph * 1.8), s * (.15 + ph * .5), 0, 0, Math.PI); ctx.stroke(); }
  ctx.restore();
}

// ---------------------------------------------------------------- the care-home corridor (3.01–3.08): handrail at y 640 (K.RAIL_Y)
// corridor(ctx, t, o): a long corridor in world space x -700 … 4300 (home 1 until x 2050, a pillar, home 2 after). Ceiling at y 120, floor y 800.
//   o { lights (ceiling light alpha) }
export const COR = { rail: 640, floor: 800, ceil: 190, split: 2050, doors1: [60, 700, 1340], doors2: [2280, 3500] };
export function corridor(ctx, t, o = {}) {
  const fl = COR.floor, ce = COR.ceil;
  ctx.fillStyle = lin(ctx, 0, ce, 0, fl, [[0, mixHex(ROOM.wall, NIGHT.a, .45)], [.55, mixHex(ROOM.wall, COLD.deep, .2)], [1, mixHex(ROOM.wallLit, NIGHT.c, .4)]]); ctx.fillRect(-900, ce, COR.split + 900, fl - ce);
  ctx.fillStyle = lin(ctx, 0, ce, 0, fl, [[0, mixHex(ROOM.wall, NIGHT.a, .35)], [.55, mixHex(ROOM.wall, VIOLET.a, .25)], [1, mixHex(ROOM.wallLit, VIOLET.b, .35)]]); ctx.fillRect(COR.split, ce, 2700, fl - ce);
  // ceiling + lights
  ctx.fillStyle = lin(ctx, 0, -300, 0, ce, [[0, P.night0], [1, mixHex(NIGHT.b, COLD.deep, .3)]]); ctx.fillRect(-900, -400, 5600, ce + 400);
  for (let x = -600; x < 4600; x += 420) { ctx.fillStyle = rgba(P.cream, .75); ctx.beginPath(); ctx.roundRect(x - 70, ce - 4, 140, 8, 4); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, ce, 0, ce + 360, [[0, rgba(P.cream, .1 * (o.lights ?? 1))], [1, rgba(P.cream, 0)]]); ctx.beginPath(); ctx.moveTo(x - 70, ce); ctx.lineTo(x + 70, ce); ctx.lineTo(x + 230, ce + 360); ctx.lineTo(x - 230, ce + 360); ctx.closePath(); ctx.fill(); }
  // sliding doors: frames, frosted warm panes (rooms behind)
  const door = (x, warm) => { ctx.fillStyle = mixHex(ROOM.wood, NIGHT.b, .35); ctx.fillRect(x - 10, 300, 340, fl - 300);
    for (const k of [0, 1]) { const px = x + k * 160 + (k ? drift(t, 1.5, x) : 0); ctx.fillStyle = lin(ctx, 0, 310, 0, fl, [[0, mixHex(PAPER.body, warm ? SUN.deep : COLD.base, .55)], [1, mixHex(PAPER.edge, NIGHT.d, .6)]]); ctx.globalAlpha = .55; ctx.fillRect(px + 8, 312, 144, fl - 320); ctx.globalAlpha = 1;
      ctx.fillStyle = rgba(P.night0, .35); for (let j = 1; j < 4; j++) ctx.fillRect(px + 8, 312 + j * (fl - 320) / 4, 144, 3); ctx.fillRect(px + 78, 312, 3, fl - 320); } };
  COR.doors1.forEach((x, i) => door(x, i !== 1)); COR.doors2.forEach((x) => door(x, true));
  // the pillar between the two homes
  ctx.fillStyle = lin(ctx, COR.split - 60, 0, COR.split + 60, 0, [[0, mixHex(NIGHT.a, P.night0, .4)], [1, mixHex(NIGHT.b, VIOLET.a, .3)]]); ctx.fillRect(COR.split - 60, ce - 20, 120, fl - ce + 20);
  // the handrail along the whole wall (wood, gold-lit top), brackets
  ctx.fillStyle = mixHex(STEEL.shade, NIGHT.b, .4); for (let x = -660; x < 4400; x += 260) { if (Math.abs(x - COR.split) < 80) continue; ctx.fillRect(x - 5, COR.rail + 4, 10, 24); }
  ctx.fillStyle = lin(ctx, 0, COR.rail - 9, 0, COR.rail + 9, [[0, mixHex(ROOM.woodLit, SUN.hot, .35)], [.5, ROOM.woodLit], [1, mixHex(ROOM.wood, NIGHT.a, .4)]]);
  ctx.beginPath(); ctx.roundRect(-900, COR.rail - 8, COR.split - 60 + 900, 16, 8); ctx.fill(); ctx.beginPath(); ctx.roundRect(COR.split + 60, COR.rail - 8, 2900, 16, 8); ctx.fill();
  ctx.fillStyle = rgba(SUN.hot, .35); ctx.fillRect(-900, COR.rail - 7, 5600, 2);
  // floor
  ctx.fillStyle = lin(ctx, 0, fl, 0, fl + 400, [[0, mixHex(ROOM.floor, COLD.deep, .2)], [1, P.night0]]); ctx.fillRect(-900, fl, 5600, 700);
  ctx.fillStyle = rgba(P.cream, .05); for (let x = -600; x < 4600; x += 420) { ctx.beginPath(); ctx.ellipse(x, fl + 60, 210, 26, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.fillRect(-900, fl - 6, 5600, 8);   // skirting
}
// a wall socket
export function socket(ctx, x, y) { ctx.fillStyle = mixHex(PAPER.edge, NIGHT.c, .5); ctx.beginPath(); ctx.roundRect(x - 13, y - 17, 26, 34, 4); ctx.fill(); ctx.fillStyle = P.night0; ctx.fillRect(x - 6, y - 7, 3, 9); ctx.fillRect(x + 3, y - 7, 3, 9); }

// ---------------------------------------------------------------- the round seal (2.32–2.34): three sectors, each lights on its word
// SEAL sectors: [a0, a1, line1, line2]; S3 starts at -π/2 like the slice.
export const SEAL = [[5 * Math.PI / 6, 3 * Math.PI / 2, 'FOR', 'EVERYONE'], [Math.PI / 6, 5 * Math.PI / 6, 'A FIXED', 'SHARE'], [-Math.PI / 2, Math.PI / 6, 'OF SOMETHING', 'THAT GROWS']];
// sealSector(ctx, cx, cy, r, a0, a1, t, o): o { lit 0..1, label [l1, l2], la (label alpha), a, gap }
export function sealSector(ctx, cx, cy, r, a0, a1, t, o = {}) {
  const a = o.a ?? 1, lit = clamp(o.lit ?? 0); if (a <= 0 || r <= 1) return; const m = (a0 + a1) / 2, g = (o.gap ?? 4) / r;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rad(ctx, cx + Math.cos(m) * r * .35, cy + Math.sin(m) * r * .35, r * 1.1, [[0, mixHex(GOLD.lit, GOLD.core, lit * .6)], [.6, mixHex(GOLD.base, GOLD.lit, lit * .7)], [1, mixHex(GOLD.shade, GOLD.base, lit * .6)]]);
  ctx.beginPath(); ctx.moveTo(cx + Math.cos(m) * 4, cy + Math.sin(m) * 4); ctx.arc(cx, cy, r, a0 + g, a1 - g); ctx.closePath(); ctx.fill();
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.core, .16 * lit); ctx.fill(); ctx.restore(); }
  const la = o.la ?? 1; if (o.label && la > 0) { const lx = cx + Math.cos(m) * r * .56, ly = cy + Math.sin(m) * r * .56, sz = Math.max(10, r * .085);
    ctx.globalAlpha *= la * (.45 + .55 * lit); T(ctx, o.label[0], lx, ly - sz * .2, { size: sz, weight: 700, col: PAPER.ink, align: 'center', spacing: .16 }); T(ctx, o.label[1], lx, ly + sz * 1.05, { size: sz, weight: 700, col: PAPER.ink, align: 'center', spacing: .16 }); }
  ctx.restore();
}
// the seal's rim (a cream ring, a thin gold ring) around (cx, cy, r)
export function sealRim(ctx, cx, cy, r, t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = rgba(P.cream, .9); ctx.lineWidth = Math.max(2, r * .03); ctx.beginPath(); ctx.arc(cx, cy, r * 1.04, 0, 7); ctx.stroke();
  ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = Math.max(1, r * .012); ctx.setLineDash([r * .05, r * .04]); ctx.beginPath(); ctx.arc(cx, cy, r * 1.11, t * .05, t * .05 + Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
}

// ---------------------------------------------------------------- the park, more pairs (3.09: everybody, not a few). Only YOU wear yellow.
// pairI(ctx, x, y, h, t, o): two indigo people arm in arm walking toward us (an older one with white hair + cane, the younger one with a warm rim)
export function pairI(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const ph = o.walk ?? t * 3.2, dx = h * .16, sw = o.swap ? -1 : 1;
  ctx.save(); ctx.globalAlpha *= a;
  K.person(ctx, x + dx * sw, y - Math.abs(Math.sin(ph + 1.2)) * h * .006, h, { view: 'back', walk: ph, armL: [-.36, -1.25], long: !!o.long, rim: mixHex(GOLD.lit, P.blue0, .35), back: .3, hair: o.hair2, bun: o.bun2 });
  K.person(ctx, x - dx * sw, y - Math.abs(Math.sin(ph)) * h * .006, h * .93, { view: 'back', walk: ph + Math.PI, armR: [.38, 1.3], long: true, hair: '#cfcbe0', bun: !!o.bun, cane: o.cane ? 'L' : undefined, caneCol: mixHex(P.night0, GOLD.shade, .35), lean: .04, back: .45, rim: mixHex(GOLD.lit, P.blue0, .5) });
  ctx.restore();
}
// a park lamp (the subscribe light): post at (x, y) (foot), height h; o { on 0..1, ring 0..1 (a soft pulse ring) }. Returns the lamp [x, y, r].
export function parkLamp(ctx, x, y, h, t, o = {}) {
  const on = clamp(o.on ?? 0), lx = x, ly = y - h;
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .3); ctx.fillRect(x - 4, ly, 8, h); ctx.fillRect(x - 16, y - 8, 32, 8);
  ctx.fillStyle = mixHex(NIGHT.b, VIOLET.a, .4); ctx.beginPath(); ctx.moveTo(lx - 22, ly - 4); ctx.lineTo(lx + 22, ly - 4); ctx.lineTo(lx + 12, ly - 22); ctx.lineTo(lx - 12, ly - 22); ctx.closePath(); ctx.fill();
  if (on > 0) { halo(ctx, lx, ly + 6, 120 + 30 * on, .7 * on, SUN.hot, SUN.core); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, ly, 0, y, [[0, rgba(SUN.hot, .22 * on)], [1, rgba(SUN.hot, 0)]]); ctx.beginPath(); ctx.moveTo(lx - 14, ly + 4); ctx.lineTo(lx + 14, ly + 4); ctx.lineTo(lx + 110, y + 10); ctx.lineTo(lx - 110, y + 10); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = mixHex(SUN.gold, SUN.core, on * .8); ctx.globalAlpha = .35 + .65 * on; ctx.beginPath(); ctx.ellipse(lx, ly + 2, 14, 9, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  const rg = o.ring ?? 0; if (rg > 0) { const ph = (t * .6) % 1; ctx.strokeStyle = rgba(SUN.hot, .5 * rg * (1 - ph)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(lx, ly + 2, 26 + ph * 70, 0, 7); ctx.stroke(); }
  return [lx, ly + 2, 26];
}
