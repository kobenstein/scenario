// Film 99 kit · "Your Retirement in 2050 If We Get AI Right" · owned by the LEAD (builders import, never edit; wishes go into the report,
// own helpers into lib/f99_b1.mjs / f99_b2.mjs / f99_b3.mjs). Gallery: node tools/kit99.mjs /tmp/claude-0/f99/kit (→ kit.jpg via tools/sheet.py)
// Base: lib/f95_kit.mjs (camera view(), number graphics, carriers) → lib/base_kit.mjs (type, documents, stamps, name cards, the machine disc,
// portal / pull / iris / slide) → lib/f10_editorial.mjs (palette P, du() = the yellow coat, person(), finish()). Only the generic parts of
// f95_kit are re-exported here (the road, the levers and the kitchen table of film 95 are NOT part of this film).
// RULES for every draw function in this film:
//   · pure function of t, seeded randomness only (prng), no canvas / pattern object created per frame
//   · NEVER ctx.setTransform / resetTransform (the carriers wrap whole shots in ctx.transform); use save / translate / scale / restore
//   · design space 1920×1080; the subtitle band (y > 860) carries no type and no key object; top left (x < 1160, y < 100) = HUD tag,
//     top right (x > 1500, y < 170) = the WHEN stamp (scenes/hud.mjs)
//   · colour code (docs/MOTION.md §4): YOU = the only yellow coat (the elder in 2050: white hair in a bun, a cane; today: youNow) ·
//     the carer = indigo long coat, dark bun, a warm gold rim (a person: warm light, never cyan) · people, pay, pensions, time = gold / cream ·
//     machines / A.I. / chips / the machine economy = cyan (the helper is a small disc-head machine, never a humanoid face or an eye) ·
//     institutions, statistics = pale steel on night blue · crash, risk, the cut = cold steel. NO red, NO pink, NO logos, NO flags, NO faces,
//     NO clock faces, NO hourglass (the time of a person is THE HOUR RING).
//   · REGELN §1.9: care is never handed to a machine. Machines lift, carry, keep records; people give time. A machine never touches a person.
import { Path2D } from '@napi-rs/canvas';
import * as K95 from './f95_kit.mjs';
import { finish as edFinish } from './f10_editorial.mjs';
export const {
  W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, lin, prng, drift, halo, stars, dust, du, person, glowText,
  T, big, caps, capsW, measure, wrap, rise, maskLine, wordsIn, ground, doc, postCard, stamp, nameCard, quoteCard, source, mark, lightCone,
  portal, pull, iris, slide, back, bump, ease, INK, PAPER, CYAN, GOLD, STEEL, AMBER, NIGHT, SUN, VIOLET, COLD, lerpPt, view, viewPt, viewRect,
  others, desk, bigNum, unitGrid, hbars, band, plate, revealFn, panFn, machine, discHead, gauge, cells, timeStrip, schematic, question, uiBar, uiCheck,
} = K95;
// the print finish (grain + vignette). Lead calm pass 16.12.: grain 12 → 9, floor 3 → 2.5, new grain every 4th frame (7.5 Hz) instead of every
// 3rd: the grain flicker drove the mafd median (calm.py, 720p) of the busiest chunks; A/B on 20-s windows: c02 .44 → .33, c07 .33 → .30,
// c09 .71 → .38, static share unchanged (a calmer camera float was measured too, .23–.29, but doubled the near-static frames: not taken).
export const PRINT99 = { grain: 9, floor: 2.5, vig: .5, grainHz: 7.5 };
export const finish = (ctx, t) => edFinish(ctx, t, PRINT99);
// the warm wood / room tones of the 2050 flat (gold mixed into night blue: no brown blocks)
export const ROOM = { wall: '#1c2560', wallLit: '#2b3574', floor: '#141c4c', wood: mixHex('#3a2c4e', GOLD.shade, .35), woodLit: mixHex('#5a4660', GOLD.base, .35) };
// fixed places (the seams between chunks rhyme on them, docs/MOTION.md §6)
export const ECON = { x: 960, y: 500, r: 260 };                                       // the machine-economy disc (c04→c05 wedge, c07→c08, MR3)
export const SEAM_WEDGE = { x: 960, y: 500, r: 260, a0: -Math.PI / 2, a1: -Math.PI / 2 + .9 };   // the hollow wedge of c04→c05
// the ground of the c04→c05 pause (2.24 "…runs out with it." → 2.25 "What's missing is something that grows"): the pool of light sinks as the
// gas money runs out and comes back up with the growing disc. c04's end and c05's start draw this same ground, so their blend shows one
// picture and the pause never freezes (lead fix: the hold was static on both sides). Outside the pause = the default ground. r25 = R['2.25']
export function seamGround(t, r25) {
  const k = span(t, r25 - 1.05, r25 + .15) * (1 - sineIO(span(t, r25 + .15, r25 + 1.6)));
  return { glow: [960, 486, 900 - 110 * k, .5 - .3 * k] };
}
export const KNOT = { x: 960, y: 520 };                                              // MR1: the envelope in the knot (1.26 → 2.01)
export const RAIL_Y = 640;                                                           // MR2: the tub rim → the care-home handrail (2.38 → 3.01)
const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
export { zoomAt };

// ======================================================================= people
// youNow(ctx, x, y, h, o): YOU today (the viewer, any age, yellow coat, hood down). Same options as du().
export const youNow = (ctx, x, y, h, o = {}) => du(ctx, x, y, h, { hood: false, ...o });
// elder(ctx, x, y, h, o): YOU in 2050 (thumbnail A): yellow coat, white hair in a bun, a slight stoop, a cane in the left hand (o.cane false: none).
//   All du() options (pose, walk, view, look, cup, armR / armL, dir, light, back). Returns the hands { R, L }.
export const elder = (ctx, x, y, h, o = {}) => du(ctx, x, y, h, { hood: false, hair: '#d9d5e8', bun: true, lean: .045, cane: 'L', caneCol: mixHex(P.night0, GOLD.shade, .35), ...o });
// carer(ctx, x, y, h, t, o): THE CARER: indigo long coat, dark hair in a bun, a warm gold rim (she is a person: warm, never cyan), a shoulder
//   bag (o.bag false: none). All person() options. Returns the hands { R, L } and bag: [x, y] (its centre, for the pay slip of H.08).
export function carer(ctx, x, y, h, t, o = {}) {
  const dir = o.dir ?? 1, hands = person(ctx, x, y, h, { long: true, bun: true, hair: '#0d1236', rim: mixHex(GOLD.lit, P.blue0, .25), light: 1, back: .25, ...o });
  if (o.bag === false) return hands;
  const bx = x - dir * h * .1, by = y - h * .5;
  ctx.save(); ctx.strokeStyle = mixHex(NIGHT.a, GOLD.shade, .3); ctx.lineWidth = Math.max(1.5, h * .01); ctx.beginPath(); ctx.moveTo(x + dir * h * .07, y - h * .79); ctx.lineTo(bx, by - h * .06); ctx.stroke();
  ctx.fillStyle = lin(ctx, bx - h * .07, 0, bx + h * .07, 0, [[0, mixHex(NIGHT.b, GOLD.shade, .25)], [1, mixHex(NIGHT.d, GOLD.base, .35)]]); ctx.beginPath(); ctx.roundRect(bx - h * .075, by - h * .06, h * .15, h * .12, h * .02); ctx.fill();
  ctx.fillStyle = rgba(GOLD.lit, .45); ctx.fillRect(bx - h * .075, by - h * .06, h * .15, Math.max(1, h * .006)); ctx.restore();
  return { ...hands, bag: [bx, by] };
}
// pair(ctx, x, y, h, t, o): THE TUESDAY WALK (leitbild): you (left) arm in arm with the carer (right), walking TOWARD the camera.
//   (x, y) = the point between their feet. o { walk (phase, default t * 3.2), still (true: standing), dir, a }
export function pair(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const ph = o.still ? null : (o.walk ?? t * 3.2), dx = h * .16;
  ctx.save(); ctx.globalAlpha *= a;
  carer(ctx, x + dx, y - (ph == null ? 0 : Math.abs(Math.sin(ph + 1.2)) * h * .006), h, t, { view: 'back', walk: ph ?? undefined, armL: [-.36, -1.25], armR: ph == null ? [.12, .05] : undefined, look: .05, bag: false });
  elder(ctx, x - dx, y - (ph == null ? 0 : Math.abs(Math.sin(ph)) * h * .006), h * .93, { view: 'back', walk: ph == null ? undefined : ph + Math.PI, armR: [.38, 1.3], armL: [-.15, -.05], look: .1 + drift(t, .04, 3), light: 1, back: .55 });
  ctx.restore();
}

// ======================================================================= the helper machine (never a humanoid, never touches a person)
// helper(ctx, x, y, h, t, o): a small disc-head machine: a squat capsule body on two short legs, the head a cyan disc with a ring, two plain
//   arms holding what it carries in front of it. (x, y) = between its feet, h = height to the top of the disc.
//   o { carry: 'box' (groceries: bread, apples, a bottle) | 'bags' | 'crate' (plain) | 'chip' | null, step (phase: legs alternate), dir ±1,
//   load 0..1 (the box is still held: 1, set down: 0 → the box stays where o.drop = [x, y] says), a }
//   Returns { box: [x, y, w, h], head: [x, y, r] }.
export function helper(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return {}; const dir = o.dir ?? 1, ph = o.step, walking = ph != null, bob = walking ? Math.abs(Math.sin(ph)) * h * .03 : drift(t, h * .006, x * .01);
  const body = mixHex(NIGHT.d, COLD.deep, .55), lit = mixHex(body, CYAN.deep, .45), res = {};
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x, y, h * .2, h * .022, 0, 0, 7); ctx.fill();
  // legs
  for (const s of [-1, 1]) { const lift = walking ? Math.max(0, Math.sin(ph + (s > 0 ? 0 : Math.PI))) * h * .05 : 0; ctx.fillStyle = mixHex(body, P.night0, .3); ctx.beginPath(); ctx.roundRect(x + s * h * .07 - h * .03, y - h * .2 - lift, h * .06, h * .2, h * .02); ctx.fill(); ctx.fillStyle = P.night0; ctx.beginPath(); ctx.roundRect(x + s * h * .07 - h * .045, y - h * .03 - lift, h * .09, h * .035, h * .012); ctx.fill(); }
  const by = y - bob;
  // body: a squat capsule
  ctx.fillStyle = lin(ctx, x - h * .18, 0, x + h * .18, 0, [[0, mixHex(body, P.night0, .35)], [.55, body], [1, lit]]); ctx.beginPath(); ctx.roundRect(x - h * .16, by - h * .6, h * .32, h * .42, h * .1); ctx.fill();
  ctx.fillStyle = rgba(CYAN.body, .5); ctx.fillRect(x + dir * h * .135 - 1, by - h * .52, 2, h * .28);   // rim light
  ctx.fillStyle = rgba(CYAN.body, .35 + .25 * Math.sin(t * 2.1 + x)); ctx.beginPath(); ctx.arc(x - dir * h * .07, by - h * .5, h * .012, 0, 7); ctx.fill();   // a status light
  // neck + the disc head
  ctx.fillStyle = mixHex(body, P.night0, .2); ctx.fillRect(x - h * .02, by - h * .7, h * .04, h * .1);
  machine(ctx, x, by - h * .84, h * .13, t, { think: .3 }); res.head = [x, by - h * .84, h * .13];
  // what it carries, held in front of the body by two plain arms
  const c = o.carry, held = o.load ?? 1;
  if (c) {
    const bw = c === 'chip' ? h * .26 : h * .36, bh = c === 'chip' ? h * .26 : h * .24;
    let bx = x + dir * h * .06 - bw / 2, byy = by - h * .5;
    if (held < 1 && o.drop) { bx = lerp(o.drop[0] - bw / 2, bx, held); byy = lerp(o.drop[1] - bh, byy, held); }
    if (c === 'bags') { for (const s of [-1, 1]) bag(ctx, x + s * h * .2, by - h * .3, h * .2, t); res.box = [x - h * .3, by - h * .42, h * .6, h * .24]; }
    else { const box = [bx, byy, bw, bh]; if (c === 'chip') chip(ctx, bx + bw / 2, byy + bh / 2, bw * .8, t); else crate(ctx, ...box, t, { goods: c === 'box' }); res.box = box; }
    if (held > .02 && c !== 'bags') { ctx.strokeStyle = mixHex(body, P.night0, .1); ctx.lineWidth = h * .035; ctx.lineCap = 'round'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * h * .15, by - h * .5); ctx.lineTo(res.box[0] + (s > 0 ? res.box[2] : 0), res.box[1] + res.box[3] * .5); ctx.stroke(); } }
    if (c === 'bags') { ctx.strokeStyle = mixHex(body, P.night0, .1); ctx.lineWidth = h * .035; ctx.lineCap = 'round'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * h * .15, by - h * .52); ctx.lineTo(x + s * h * .2, by - h * .4); ctx.stroke(); } }
  }
  ctx.restore(); return res;
}
// crate(ctx, x, y, w, h, t, o): an open grocery box (o.goods: bread, apples, a bottle sticking out) — warm paper colours, no brands
export function crate(ctx, x, y, w, h, t, o = {}) {
  if (o.goods !== false) {
    ctx.fillStyle = mixHex(PAPER.body, GOLD.base, .45); ctx.beginPath(); ctx.ellipse(x + w * .32, y + h * .05, w * .24, h * .2, -.25, 0, 7); ctx.fill();           // bread
    ctx.fillStyle = rgba(GOLD.shade, .7); for (let i = 0; i < 3; i++) ctx.fillRect(x + w * (.2 + i * .1), y - h * .06 + i * h * .02, w * .03, h * .14);
    ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(x + w * .66, y - h * .42, w * .1, h * .5, w * .03); ctx.fill();                               // a bottle
    ctx.fillStyle = AMBER.base; for (const [ax, r] of [[.56, .1], [.76, .09], [.88, .085]]) { ctx.beginPath(); ctx.arc(x + w * ax, y + h * .02, w * r, 0, 7); ctx.fill(); }   // apples (amber)
  }
  ctx.fillStyle = lin(ctx, x, y, x, y + h, [[0, mixHex(PAPER.edge, GOLD.shade, .3)], [1, mixHex(PAPER.edge, NIGHT.b, .55)]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 3); ctx.fill();
  ctx.fillStyle = rgba(PAPER.lit, .5); ctx.fillRect(x, y, w, 2); ctx.fillStyle = rgba(NIGHT.a, .35); ctx.fillRect(x + w * .45, y + h * .3, w * .1, h * .14);
}
// bag(ctx, x, y, h, t): a paper grocery bag (centre bottom at x, y)
export function bag(ctx, x, y, h, t) {
  ctx.fillStyle = AMBER.base; ctx.beginPath(); ctx.arc(x - h * .12, y - h * .95, h * .14, 0, 7); ctx.fill(); ctx.fillStyle = mixHex(PAPER.body, GOLD.base, .4); ctx.beginPath(); ctx.ellipse(x + h * .1, y - h * 1.0, h * .1, h * .2, .3, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, x - h * .3, 0, x + h * .3, 0, [[0, mixHex(PAPER.edge, NIGHT.b, .4)], [1, mixHex(PAPER.body, GOLD.shade, .2)]]); ctx.beginPath(); ctx.moveTo(x - h * .3, y - h * .85); ctx.lineTo(x + h * .3, y - h * .85); ctx.lineTo(x + h * .27, y); ctx.lineTo(x - h * .27, y); ctx.closePath(); ctx.fill();
}
// chip(ctx, x, y, s, t, o): a chip (the machine economy's smallest unit; thumbnail B): a dark square, a cyan core, pins on four sides
export function chip(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  if (o.glow !== 0) halo(ctx, 0, 0, s * 1.3, .35 * (o.glow ?? 1), rgba(CYAN.body, 1), CYAN.core);
  ctx.fillStyle = mixHex(CYAN.deep, P.night0, .3); for (let i = 0; i < 5; i++) { const q = (i - 2) * s * .16; for (const [dx, dy, w, h] of [[q - s * .03, -s * .62, s * .06, s * .14], [q - s * .03, s * .48, s * .06, s * .14], [-s * .62, q - s * .03, s * .14, s * .06], [s * .48, q - s * .03, s * .14, s * .06]]) ctx.fillRect(dx, dy, w, h); }
  ctx.fillStyle = lin(ctx, -s / 2, -s / 2, s / 2, s / 2, [[0, mixHex(NIGHT.d, CYAN.deep, .5)], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(-s / 2, -s / 2, s, s, s * .08); ctx.fill();
  ctx.fillStyle = rad(ctx, 0, 0, s * .3, [[0, CYAN.core], [.6, CYAN.body], [1, CYAN.deep]]); ctx.beginPath(); ctx.roundRect(-s * .22, -s * .22, s * .44, s * .44, s * .04); ctx.fill();
  ctx.restore();
}

// ======================================================================= THE LEITBILD: the park under the golden sun (thumbnail A)
// park(ctx, t, o): night-blue sky, a HUGE golden sun on the horizon, haze bands, low hills, a far city with warm windows, round trees, the
//   path toward us; on it the pair (you + the carer) and a step behind the helper with two grocery bags; birds. Parallax via view().
//   o { cam { x, y, z, fx, fy } (view camera), sun 0..1 (brightness), pair { x, y, h, walk, still } | false, helper { x, y, h, step } | false,
//   birds (n, 0 = none), birdsU 0..1 (they lift off and fly), birdsT0 (the flock's local clock starts here: pass the shot's start), warm 0..1
//   (dawn → full morning), a }
//   Returns { sun: [x, y, r] on screen (for the carriers) }.
export const PARK = { sun: [960, 560, 330], hor: 700, pair: [960, 835, 285], helper: [1190, 800, 120] };
export function park(ctx, t, o = {}) {
  const c = o.cam || {}, sunA = o.sun ?? 1, wm = o.warm ?? .5, [sx, sy, sr] = PARK.sun;
  view(ctx, c, .04, () => {
    ctx.fillStyle = lin(ctx, 0, -200, 0, PARK.hor, [[0, P.night0], [.35, mixHex(NIGHT.b, VIOLET.a, .3)], [.68, mixHex(VIOLET.b, SUN.deep, .25 + .2 * wm)], [1, mixHex(SUN.deep, SUN.gold, .35 + .3 * wm)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    stars(ctx, 99, 60, t, [0, 0, W, H * .32], .45 * (1 - wm * .6));
  });
  view(ctx, c, .14, () => {   // the sun: core, halo, slow haze bands across it
    halo(ctx, sx, sy, sr * 2.6, .55 * sunA, SUN.haze, SUN.hot);
    ctx.fillStyle = rad(ctx, sx - sr * .15, sy - sr * .2, sr * 1.1, [[0, SUN.core], [.45, SUN.hot], [.85, SUN.gold], [1, mixHex(SUN.gold, SUN.deep, .5)]]); ctx.beginPath(); ctx.arc(sx, sy, sr * (1 + .006 * Math.sin(t * .7)), 0, 7); ctx.fill();
    for (let i = 0; i < 4; i++) { const yy = sy - sr * .1 + i * sr * .22 + drift(t, 6, i), ww = sr * (2.2 - i * .2); ctx.fillStyle = rgba(mixHex(SUN.deep, VIOLET.b, .4), .16 + i * .04); ctx.beginPath(); ctx.roundRect(sx - ww / 2 + drift(t, 30, i * 2), yy, ww, 9 + i * 3, 6); ctx.fill(); }
  });
  view(ctx, c, .28, () => {   // the far city on the horizon, warm windows, a few cyan machine lights (cranes)
    const r = prng(9); ctx.fillStyle = mixHex(VIOLET.a, SUN.deep, .22);
    for (let x = -300; x < W + 300; x += 34 + r() * 30) { const hh = 30 + r() * 110 * (1 - Math.abs(x - sx) / 1400), ww = 30 + r() * 40; ctx.fillRect(x, PARK.hor - hh, ww, hh + 20); if (r() < .5) for (let k = 0; k < 4; k++) { ctx.fillStyle = rgba(SUN.hot, .55 + .2 * Math.sin(t * .5 + x)); ctx.fillRect(x + 6 + r() * (ww - 12), PARK.hor - hh + 8 + r() * (hh - 14), 3, 4); ctx.fillStyle = mixHex(VIOLET.a, SUN.deep, .22); } }
    for (const [cx, ch] of [[380, 190], [1560, 160]]) { ctx.fillStyle = mixHex(VIOLET.a, SUN.deep, .18); ctx.fillRect(cx, PARK.hor - ch, 5, ch); ctx.fillRect(cx - 60, PARK.hor - ch, 130, 4); machine(ctx, cx + 2, PARK.hor - ch - 12, 7, t, { a: .8 }); }
  });
  view(ctx, c, .45, () => {   // low hills with a gold rim, a strip of water catching the sun
    for (const [y0, col, amp, ph] of [[PARK.hor - 10, mixHex(VIOLET.a, NIGHT.c, .5), 26, 0], [PARK.hor + 30, mixHex(NIGHT.c, VIOLET.a, .3), 34, 2]]) {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-400, H + 200); for (let x = -400; x <= W + 400; x += 40) ctx.lineTo(x, y0 - amp * Math.sin(x * .004 + ph) - amp * .5 * Math.sin(x * .011 + ph)); ctx.lineTo(W + 400, H + 200); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba(SUN.hot, .25); ctx.lineWidth = 2; ctx.beginPath(); for (let x = -400; x <= W + 400; x += 40) { const yy = y0 - amp * Math.sin(x * .004 + ph) - amp * .5 * Math.sin(x * .011 + ph); x === -400 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
    }
    ctx.fillStyle = lin(ctx, sx - 500, 0, sx + 500, 0, [[0, rgba(SUN.gold, 0)], [.5, rgba(SUN.hot, .5)], [1, rgba(SUN.gold, 0)]]); ctx.fillRect(sx - 600, PARK.hor + 52 + drift(t, 2, 1), 1200, 5);
  });
  view(ctx, c, .75, () => {   // round trees left and right, lamp posts
    const r = prng(31);
    for (const [x0, x1, y0] of [[-260, 560, 790], [1360, 2180, 790]]) for (let i = 0; i < 6; i++) {
      const x = lerp(x0, x1, (i + .3 * r()) / 6), rr = 70 + r() * 70, y = y0 - rr * .6 + r() * 30, sw = drift(t + i, 3, i);
      ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .3); ctx.fillRect(x - 6, y, 12, y0 + 120 - y);
      ctx.fillStyle = lin(ctx, x - rr, 0, x + rr, 0, [[0, mixHex(NIGHT.a, VIOLET.a, .2)], [.7, mixHex(NIGHT.c, VIOLET.b, .45)], [1, mixHex(VIOLET.b, SUN.deep, .5)]]); ctx.beginPath(); ctx.arc(x + sw, y - rr * .4, rr, 0, 7); ctx.fill();
      ctx.strokeStyle = rgba(SUN.hot, .22); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + sw, y - rr * .4, rr - 2, -1.2 + (x < sx ? .3 : -.3), .3 + (x < sx ? .3 : -.3)); ctx.stroke();
    }
  });
  view(ctx, c, 1, () => {   // the grass, the path toward us, the pair, the helper
    ctx.fillStyle = lin(ctx, 0, PARK.hor + 40, 0, H, [[0, mixHex(NIGHT.c, VIOLET.a, .35)], [1, NIGHT.a]]); ctx.fillRect(-400, PARK.hor + 40, W + 800, H);
    ctx.fillStyle = lin(ctx, 0, PARK.hor + 40, 0, H + 100, [[0, mixHex(SUN.deep, VIOLET.b, .35)], [.5, mixHex(VIOLET.b, NIGHT.c, .5)], [1, mixHex(NIGHT.c, VIOLET.a, .4)]]);
    ctx.beginPath(); ctx.moveTo(sx - 40, PARK.hor + 40); ctx.lineTo(sx + 40, PARK.hor + 40); ctx.quadraticCurveTo(sx + 190, 900, sx + 360, H + 100); ctx.lineTo(sx - 360, H + 100); ctx.quadraticCurveTo(sx - 190, 900, sx - 40, PARK.hor + 40); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, PARK.hor + 40, 0, 900, [[0, rgba(SUN.hot, .35)], [1, rgba(SUN.hot, 0)]]); ctx.beginPath(); ctx.moveTo(sx - 30, PARK.hor + 40); ctx.lineTo(sx + 30, PARK.hor + 40); ctx.lineTo(sx + 120, 900); ctx.lineTo(sx - 120, 900); ctx.closePath(); ctx.fill();
    const hp = o.helper; if (hp) helper(ctx, hp.x ?? PARK.helper[0], hp.y ?? PARK.helper[1], hp.h ?? PARK.helper[2], t, { carry: 'bags', step: hp.step ?? t * 3.2, dir: -1, ...hp });
    const pp = o.pair; if (pp) pair(ctx, pp.x ?? PARK.pair[0], pp.y ?? PARK.pair[1], pp.h ?? PARK.pair[2], t, pp);
  });
  if ((o.birds ?? 7) > 0) view(ctx, c, .35, () => birds(ctx, t, { n: o.birds ?? 7, x: o.birdsX ?? 1330, y: o.birdsY ?? 400, u: o.birdsU ?? .3, t0: o.birdsT0 ?? 0 }));
  return { sun: viewPt(c, .14, sx, sy).slice(0, 2).concat([sr * Math.pow(c.z ?? 1, .14)]) };
}
// birds(ctx, t, o): a small flock (flat V shapes, wings beating), drifting slowly left; o.u 0..1 = how far they have flown (0 = settled on
//   a line, 1 = far up). o { n, x, y, u, spread, col, a, t0 }
//   The drift runs on a LOCAL clock t - t0 (o.t0 = when the flock enters, default 0; park() passes o.birdsT0): on the film clock a flock
//   drawn at t ≈ 340 s had drifted ~4000 px off screen. Past 600 px the drift eases out (max ~800 px): the flock never leaves the sky.
export function birds(ctx, t, o = {}) {
  const n = o.n ?? 7, r = prng(o.seed ?? 77), u = clamp(o.u ?? .3), sp = o.spread ?? 260, lt = t - (o.t0 ?? 0); ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col || mixHex(NIGHT.a, VIOLET.a, .3); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const far = (d) => (d < 600 ? d : 600 + 200 * Math.tanh((d - 600) / 200));
  for (let i = 0; i < n; i++) {
    const bx = (o.x ?? 1200) + (r() - .5) * sp - far(lt * (8 + r() * 6)) - u * 300 * (.6 + r() * .6), by = (o.y ?? 330) + (r() - .5) * sp * .45 - u * 220 * (.6 + r() * .6) + Math.sin(t * .8 + i) * 6, s = 9 + r() * 7, f = Math.sin(t * (7 + r() * 3) + i * 2) * .7;
    ctx.lineWidth = Math.max(1.5, s * .22); ctx.beginPath(); ctx.moveTo(bx - s, by - s * .4 * f); ctx.quadraticCurveTo(bx - s * .4, by - s * .5 * f - s * .1, bx, by); ctx.quadraticCurveTo(bx + s * .4, by - s * .5 * f - s * .1, bx + s, by - s * .4 * f); ctx.stroke();
  }
  ctx.restore();
}

// ======================================================================= THE STAIRWELL HOUSE (H.02–H.10 and again 6.01–6.05, same layout)
// house(ctx, t, o): a three-storey city house opened like a doll's house, drawn in its own design space (use view() / zoomAt for the camera).
//   Left the stairwell (two flights, the round window full of low gold sun), right your flat on the top floor (the coat hook with the old work
//   bag, the window, the kitchen table with two chairs and a hanging lamp), below a neighbour's flat (dim) and the street door.
//   o { sun 0..1 (morning light through the round window), door 0..1 (your door opens inward), bell 0..1 (the bell button glows), ring (time
//   since the ring, for the pulses; null = none), lamp 0..1, dust 0..1 (dust on the old work bag), cups 0..2 (cups on the table),
//   neighbour (false: no figure in the flat below), a }
//   Returns HS (the layout) — every point in house space: win [x, y, r], door [x, y, w, h], bell [x, y], table [x, top-y], tableW, chairs,
//   window [x, y, w, h], hook [x, y], landing [x, y] (in front of your door), stairAt(u) → [x, y] on the stairs (u 0 = street door, .5 =
//   first-floor landing, 1 = your landing).
export const HS = {
  x0: 290, x1: 1650, roof: 150, top: 470, f2: 780, gy: 1090, wall: 770,
  win: [530, 300, 75], door: [774, 300, 84, 170], bell: [748, 392], landing: [705, 470],
  table: [1210, 392], tableW: 300, window: [1430, 200, 160, 205], hook: [912, 236], you: [1470, 470],
};
const FLIGHTS = [[[300, 1090], [300, 1090]], [[720, 1090], [340, 780]], [[340, 780], [705, 470]]];
HS.stairAt = (u) => { u = clamp(u); if (u < .5) { const e = u / .5; return [lerp(720, 340, e), lerp(1090, 780, e)]; } const e = (u - .5) / .5; return [lerp(340, 705, e), lerp(780, 470, e)]; };
function flight(ctx, p, q, n, col, lit) {
  const dx = (q[0] - p[0]) / n, dy = (q[1] - p[1]) / n; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(p[0], p[1]);
  for (let i = 0; i < n; i++) { ctx.lineTo(p[0] + dx * i, p[1] + dy * (i + 1)); ctx.lineTo(p[0] + dx * (i + 1), p[1] + dy * (i + 1)); }
  ctx.lineTo(q[0], q[1] + 40); ctx.lineTo(p[0] + dx * .5, p[1] + 40); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = lit; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i < n; i++) { ctx.moveTo(p[0] + dx * i, p[1] + dy * (i + 1)); ctx.lineTo(p[0] + dx * (i + 1), p[1] + dy * (i + 1)); } ctx.stroke();
}
export function house(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return HS; const sun = o.sun ?? 1, lamp = o.lamp ?? .8; const { x0, x1, roof, top, f2, gy, wall } = HS;
  ctx.save(); ctx.globalAlpha *= a;
  // outside: the morning sky and the neighbouring roofs
  ctx.fillStyle = lin(ctx, 0, -400, 0, gy, [[0, P.night0], [.45, mixHex(NIGHT.b, VIOLET.a, .4)], [.8, mixHex(VIOLET.b, SUN.deep, .3 * sun)], [1, mixHex(VIOLET.b, SUN.gold, .3 * sun)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  halo(ctx, 120, 420, 700, .35 * sun, SUN.haze, SUN.hot);
  const r = prng(4); ctx.fillStyle = mixHex(VIOLET.a, NIGHT.c, .4);
  for (let x = -600; x < W + 600; x += 120 + r() * 80) { if (x > x0 - 140 && x < x1 + 20) continue; const hh = 380 + r() * 260; ctx.fillRect(x, gy - hh - 200, 110 + r() * 60, hh + 400); for (let k = 0; k < 5; k++) { ctx.fillStyle = rgba(SUN.hot, .4 + .2 * r()); ctx.fillRect(x + 14 + r() * 80, gy - hh - 150 + r() * hh, 10, 14); ctx.fillStyle = mixHex(VIOLET.a, NIGHT.c, .4); } }
  // the shell (roof, outer walls)
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .25); ctx.beginPath(); ctx.moveTo(x0 - 40, roof + 6); ctx.lineTo(x0 + 80, roof - 70); ctx.lineTo(x1 - 80, roof - 70); ctx.lineTo(x1 + 40, roof + 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(SUN.hot, .25 * sun); ctx.fillRect(x0 + 80, roof - 72, x1 - x0 - 160, 3);
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .15); ctx.fillRect(x0 - 24, roof, x1 - x0 + 48, gy - roof + 60);
  // the stairwell (inside)
  ctx.fillStyle = lin(ctx, x0, roof, wall, gy, [[0, ROOM.wallLit], [1, ROOM.wall]]); ctx.fillRect(x0, roof + 10, wall - x0, gy - roof - 10);
  // the round window: the low gold sun in it, a patch of light thrown across the stairs
  const [wx, wy, wr] = HS.win;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, wx, wy, wx + 300, wy + 400, [[0, rgba(SUN.hot, .22 * sun)], [1, rgba(SUN.hot, 0)]]); ctx.beginPath(); ctx.moveTo(wx - wr * .7, wy + wr * .7); ctx.lineTo(wx + wr * .7, wy - wr * .7); ctx.lineTo(wx + 360, wy + 260); ctx.lineTo(wx + 120, wy + 420); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .2); ctx.beginPath(); ctx.arc(wx, wy, wr + 12, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(wx, wy, wr, 0, 7); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, wy - wr, 0, wy + wr, [[0, mixHex(VIOLET.b, SUN.deep, .4)], [1, mixHex(SUN.deep, SUN.gold, .6)]]); ctx.fillRect(wx - wr, wy - wr, wr * 2, wr * 2);
  ctx.fillStyle = rad(ctx, wx + 8, wy + 22, wr * .9, [[0, SUN.core], [.5, SUN.hot], [1, mixHex(SUN.gold, SUN.deep, .3)]]); ctx.save(); ctx.globalAlpha *= .4 + .6 * sun; ctx.beginPath(); ctx.arc(wx + 8, wy + 22, wr * .78, 0, 7); ctx.fill(); ctx.restore();
  ctx.fillStyle = rgba(mixHex(SUN.deep, VIOLET.b, .4), .5); for (let i = 0; i < 3; i++) ctx.fillRect(wx - wr, wy + 4 + i * 20 + drift(t, 2, i), wr * 2, 5);
  ctx.restore();
  ctx.strokeStyle = mixHex(NIGHT.a, GOLD.shade, .3); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(wx - wr, wy); ctx.lineTo(wx + wr, wy); ctx.moveTo(wx, wy - wr); ctx.lineTo(wx, wy + wr); ctx.stroke();
  halo(ctx, wx, wy, wr * 2.6, .4 * sun, SUN.haze, SUN.hot);
  // floors of the stairwell (landings) and the flights
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .2); ctx.fillRect(x0, top, 470, 18); ctx.fillRect(x0, f2, 120, 18);
  flight(ctx, [720, 1090], [340, 780], 9, ROOM.floor, rgba(SUN.hot, .22 * sun + .08));
  flight(ctx, [340, 780], [705, 470], 9, ROOM.floor, rgba(SUN.hot, .3 * sun + .08));
  ctx.strokeStyle = mixHex(NIGHT.edge, GOLD.shade, .3); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(352, 730); ctx.lineTo(700, 420); ctx.moveTo(705, 1040); ctx.lineTo(350, 735); ctx.stroke();   // handrails
  // the wall between stairwell and flat, with your door
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .2); ctx.fillRect(wall - 10, roof + 10, 20, gy - roof);
  const [dx, dy, dw, dh] = HS.door, op = clamp(o.door ?? 0);
  ctx.fillStyle = lin(ctx, dx, dy, dx + dw, dy, [[0, mixHex(SUN.hot, PAPER.lit, .3)], [1, mixHex(SUN.gold, ROOM.wallLit, .3)]]); ctx.save(); ctx.globalAlpha *= op; ctx.fillRect(dx, dy, dw, dh); ctx.restore();   // the bright opening
  const pw = dw * Math.cos(op * Math.PI * .46); ctx.fillStyle = lin(ctx, dx, dy, dx + dw, dy + dh, [[0, ROOM.woodLit], [1, ROOM.wood]]); ctx.beginPath(); ctx.roundRect(dx + dw - pw, dy, pw, dh, 3); ctx.fill();
  ctx.fillStyle = rgba(SUN.hot, .35 * sun); ctx.fillRect(dx + dw - pw, dy, 2, dh);
  if (op < .9) { ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(dx + dw - pw + Math.max(10, pw * .14), dy + dh * .55, 4.5, 0, 7); ctx.fill(); }
  // the bell button (stairwell side)
  const [bx, by] = HS.bell, bl = clamp(o.bell ?? 0);
  ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .3); ctx.beginPath(); ctx.roundRect(bx - 9, by - 13, 18, 26, 4); ctx.fill();
  ctx.fillStyle = mixHex(GOLD.shade, GOLD.core, bl); ctx.beginPath(); ctx.arc(bx, by, 5, 0, 7); ctx.fill(); if (bl > 0) halo(ctx, bx, by, 40 + 30 * bl, .6 * bl, GOLD.lit, GOLD.core);
  if (o.ring != null && o.ring >= 0 && o.ring < 2.2) for (let i = 0; i < 2; i++) { const p = (o.ring - i * .35) / 1.4; if (p <= 0 || p >= 1) continue; ctx.strokeStyle = rgba(GOLD.lit, .8 * (1 - p)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, by, 12 + p * 90, 0, 7); ctx.stroke(); }
  // your flat (top floor)
  ctx.fillStyle = lin(ctx, wall, roof, x1, top, [[0, ROOM.wall], [.7, ROOM.wallLit], [1, mixHex(ROOM.wallLit, SUN.deep, .2 * sun)]]); ctx.fillRect(wall + 10, roof + 10, x1 - wall - 10, top - roof - 10);
  ctx.fillStyle = ROOM.floor; ctx.fillRect(wall + 10, top - 6, x1 - wall - 10, 24); ctx.fillStyle = rgba(SUN.hot, .2 * sun); ctx.fillRect(wall + 10, top - 6, x1 - wall - 10, 2);
  // the window (the city morning outside)
  const [nx, ny, nw, nh] = HS.window;
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .2); ctx.fillRect(nx - 10, ny - 10, nw + 20, nh + 26);
  ctx.save(); ctx.beginPath(); ctx.rect(nx, ny, nw, nh); ctx.clip(); ctx.fillStyle = lin(ctx, 0, ny, 0, ny + nh, [[0, mixHex(NIGHT.b, VIOLET.b, .5)], [1, mixHex(VIOLET.b, SUN.gold, .45 * sun)]]); ctx.fillRect(nx, ny, nw, nh);
  ctx.fillStyle = mixHex(VIOLET.a, NIGHT.c, .3); for (let i = 0; i < 6; i++) { const hh = 40 + ((i * 37) % 70); ctx.fillRect(nx + i * 28 - 4, ny + nh - hh, 24, hh); } machine(ctx, nx + nw * .7, ny + nh * .3 + drift(t, 3, 2), 5, t, { a: .7 }); ctx.restore();
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .2); ctx.fillRect(nx + nw / 2 - 3, ny, 6, nh); ctx.fillRect(nx, ny + nh * .45, nw, 6);
  // the coat hook with the old work bag (dusty: unused for years)
  const [hx, hy] = HS.hook; ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .4); ctx.fillRect(hx - 30, hy - 6, 60, 8); ctx.beginPath(); ctx.arc(hx, hy + 4, 5, 0, 7); ctx.fill();
  ctx.strokeStyle = mixHex(NIGHT.c, GOLD.shade, .3); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx - 18, hy + 52); ctx.quadraticCurveTo(hx, hy - 4, hx + 18, hy + 52); ctx.stroke();
  ctx.fillStyle = lin(ctx, hx - 40, 0, hx + 40, 0, [[0, mixHex(NIGHT.c, P.shade1, .25)], [1, mixHex(NIGHT.d, P.shade1, .35)]]); ctx.beginPath(); ctx.roundRect(hx - 40, hy + 46, 80, 64, 8); ctx.fill();
  const du0 = o.dust ?? 1; if (du0 > 0) { const rd = prng(12); ctx.fillStyle = rgba(P.shade1, .55 * du0); for (let i = 0; i < 40; i++) ctx.fillRect(hx - 38 + rd() * 76, hy + 47 + rd() * 14, 2, 2); ctx.fillStyle = rgba(P.cream, .1 * du0); ctx.fillRect(hx - 40, hy + 46, 80, 4); }
  // a shelf, a plant
  ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .3); ctx.fillRect(1010, 250, 170, 6); [[1020, 34, AMBER.shade], [1036, 40, P.blue1], [1054, 30, GOLD.shade], [1068, 38, P.blue2], [1120, 26, AMBER.shade]].forEach(([x, h2, c]) => { ctx.fillStyle = c; ctx.fillRect(x, 250 - h2, 13, h2); });
  ctx.fillStyle = mixHex(NIGHT.c, VIOLET.b, .4); ctx.beginPath(); ctx.ellipse(1608, 400 + drift(t, 1, 3), 28, 50, .1, 0, 7); ctx.fill(); ctx.fillStyle = ROOM.wood; ctx.fillRect(1592, 430, 32, 40);
  // the hanging lamp, the table, two chairs, cups
  const [tx, ty] = HS.table, tw = HS.tableW;
  ctx.strokeStyle = mixHex(NIGHT.edge, GOLD.shade, .3); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx, roof + 10); ctx.lineTo(tx, 250); ctx.stroke();
  ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .5); ctx.beginPath(); ctx.moveTo(tx - 40, 276); ctx.lineTo(tx + 40, 276); ctx.lineTo(tx + 18, 250); ctx.lineTo(tx - 18, 250); ctx.closePath(); ctx.fill();
  if (lamp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 276, 0, ty, [[0, rgba(GOLD.lit, .22 * lamp)], [1, rgba(GOLD.lit, .05 * lamp)]]); ctx.beginPath(); ctx.moveTo(tx - 38, 276); ctx.lineTo(tx + 38, 276); ctx.lineTo(tx + tw * .62, ty); ctx.lineTo(tx - tw * .62, ty); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.fillStyle = rgba(GOLD.core, lamp); ctx.beginPath(); ctx.ellipse(tx, 277, 16, 5, 0, 0, 7); ctx.fill(); }
  for (const s of [-1, 1]) { const cx = tx + s * (tw * .5 + 20); ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .3); ctx.fillRect(cx - 4 * s, top - 150, 8, 150); ctx.fillRect(cx - 34 * (s > 0 ? 1 : 0) - 0, top - 70, 34, 7); ctx.fillRect(cx - (s > 0 ? 30 : -26), top - 70, 4, 70); }
  ctx.fillStyle = lin(ctx, 0, ty, 0, ty + 16, [[0, ROOM.woodLit], [1, ROOM.wood]]); ctx.fillRect(tx - tw / 2, ty, tw, 14); ctx.fillStyle = rgba(GOLD.lit, .35 * lamp); ctx.fillRect(tx - tw / 2, ty, tw, 2);
  ctx.fillStyle = ROOM.wood; ctx.fillRect(tx - tw / 2 + 14, ty + 14, 10, top - ty - 14); ctx.fillRect(tx + tw / 2 - 24, ty + 14, 10, top - ty - 14);
  for (let i = 0; i < Math.round(o.cups ?? 0); i++) { const cx = tx + (i ? 70 : -80); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.moveTo(cx - 12, ty - 22); ctx.lineTo(cx + 12, ty - 22); ctx.lineTo(cx + 9, ty); ctx.lineTo(cx - 9, ty); ctx.closePath(); ctx.fill(); ctx.strokeStyle = PAPER.lit; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx + 14, ty - 12, 6, -1.4, 1.4); ctx.stroke();
    ctx.strokeStyle = rgba(P.cream, .25); ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k < 12; k++) { const yy = ty - 28 - k * 3; ctx.lineTo(cx + Math.sin(t * 2 + k * .6 + i) * 4, yy); } ctx.stroke(); }
  // the floor below: a neighbour's flat (dim, a lamp), the street door
  ctx.fillStyle = lin(ctx, wall, top, x1, f2, [[0, mixHex(ROOM.wall, NIGHT.a, .35)], [1, mixHex(ROOM.wall, NIGHT.a, .15)]]); ctx.fillRect(wall + 10, top + 18, x1 - wall - 10, f2 - top - 18);
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .2); ctx.fillRect(wall + 10, f2, x1 - wall - 10, 18);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 1320, f2 - 120, 260, [[0, rgba(GOLD.lit, .16)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(1060, top + 18, 520, f2 - top - 18); ctx.restore();
  if (o.neighbour !== false) person(ctx, 1320, f2, 150, { pose: 'stand', dir: -1, look: -.2 + drift(t, .05, 5), light: 1, back: .3 });   // o.neighbour false: the flat below stays empty (a framing that would cut him)
  ctx.fillStyle = lin(ctx, wall, f2, x1, gy, [[0, mixHex(ROOM.wall, NIGHT.a, .45)], [1, mixHex(ROOM.wall, NIGHT.a, .3)]]); ctx.fillRect(wall + 10, f2 + 18, x1 - wall - 10, gy - f2 - 18);
  ctx.restore();
  return HS;
}

// ======================================================================= the city of 2050 (H.12; again in c06 / c10 if wanted)
// city(ctx, t, o): morning city: far skyline with warm windows, rooftop fields (gold rows), a crane with a cyan disc, small helpers carrying
//   crates along a raised walk, people walking (tiny, indigo) — machines doing the work, people living. Parallax via view().
//   o { cam, sun 0..1, machines 0..1, people 0..1, yours 0..1 (your window lit gold), a }
//   Returns { yours: [x, y, w, h] on screen (your window), row: [x, y, w, h] on screen (the row of 12 windows of your house) }.
export const CITY = { yours: [915, 446, 26, 34], row: [792, 446, 336, 34] };
export function city(ctx, t, o = {}) {
  const c = o.cam || {}, sun = o.sun ?? 1, mc = o.machines ?? 1, pp = o.people ?? 1;
  view(ctx, c, .05, () => { ctx.fillStyle = lin(ctx, 0, -200, 0, 760, [[0, P.night0], [.4, mixHex(NIGHT.b, VIOLET.a, .4)], [.85, mixHex(VIOLET.b, SUN.deep, .35 * sun)], [1, mixHex(SUN.deep, SUN.gold, .4 * sun)]]); ctx.fillRect(-W, -H, W * 3, H * 3); stars(ctx, 7, 40, t, [0, 0, W, 260], .3); });
  view(ctx, c, .12, () => { halo(ctx, 1520, 640, 520, .5 * sun, SUN.haze, SUN.hot); ctx.fillStyle = rad(ctx, 1520, 640, 150, [[0, SUN.core], [.6, SUN.hot], [1, SUN.gold]]); ctx.beginPath(); ctx.arc(1520, 640, 140, 0, 7); ctx.fill(); });
  view(ctx, c, .3, () => { const r = prng(21); for (let x = -400; x < W + 400; x += 50 + r() * 40) { const hh = 160 + r() * 220, w = 46 + r() * 50; ctx.fillStyle = mixHex(VIOLET.a, NIGHT.c, .35); ctx.fillRect(x, 720 - hh, w, hh + 300); for (let k = 0; k < 6; k++) { ctx.fillStyle = rgba(SUN.hot, .35 + .25 * r()); ctx.fillRect(x + 6 + r() * (w - 14), 720 - hh + 10 + r() * (hh - 20), 4, 6); } }
    for (const cx of [300, 1700]) { ctx.fillStyle = mixHex(VIOLET.a, NIGHT.c, .3); ctx.fillRect(cx, 300, 8, 420); const sw = Math.sin(t * .25 + cx) * .15; ctx.save(); ctx.translate(cx + 4, 300); ctx.rotate(sw); ctx.fillRect(-140, -6, 300, 8); ctx.strokeStyle = rgba(CYAN.body, .5); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(120, 0); ctx.lineTo(120, 120 + 20 * Math.sin(t * .6)); ctx.stroke(); crate(ctx, 104, 120 + 20 * Math.sin(t * .6), 32, 22, t, { goods: false }); ctx.restore(); machine(ctx, cx + 4, 290, 10, t, { a: mc }); } });
  view(ctx, c, .6, () => {   // the mid row: your house in the middle (12 windows), rooftop fields, helpers on the roofs
    const r = prng(5);
    for (const [x, w, hh] of [[180, 300, 420], [520, 230, 360], [780, 360, 400], [1180, 260, 330], [1470, 330, 440]]) {
      ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, mixHex(NIGHT.c, VIOLET.a, .4)], [1, mixHex(NIGHT.d, VIOLET.b, .5)]]); ctx.fillRect(x, 820 - hh, w, hh + 300);
      for (let k = 0; k < 4; k++) { ctx.fillStyle = rgba(mixHex(GOLD.base, VIOLET.b, .3), .65); ctx.fillRect(x + 12, 820 - hh - 10 + k * 0 - 4 - k * 6, w - 24, 3); }   // rooftop field rows
      if (mc > 0) { const q = t * .22 + x; helper(ctx, x + 40 + (w - 80) * (.5 - .5 * Math.cos(q)), 820 - hh - 2, 46, t, { carry: 'crate', step: t * 5 + x, a: mc, dir: Math.sin(q) >= 0 ? 1 : -1 }); }
      if (x === 780) continue;
      for (let row = 0; row < Math.floor(hh / 70); row++) for (let col = 0; col < Math.floor(w / 44); col++) { const lit = r() < .55; ctx.fillStyle = lit ? rgba(SUN.hot, .5 + .3 * r()) : rgba(NIGHT.a, .6); ctx.fillRect(x + 14 + col * 44, 820 - hh + 30 + row * 70, 24, 32); }
    }
    // your house: the row of 12 windows (the envelopes of H.11 land here) and your window
    const [rx, ry] = CITY.row; for (let i = 0; i < 12; i++) { const yours = i === 4; ctx.fillStyle = yours ? mixHex(rgba(SUN.hot, 1), GOLD.core, (o.yours ?? 0) * .6) : rgba(SUN.hot, .55); ctx.fillRect(rx + i * 28, ry, 20, 34); }
    for (let row = 1; row < 5; row++) for (let i = 0; i < 12; i++) { ctx.fillStyle = (i * 7 + row * 3) % 5 < 3 ? rgba(SUN.hot, .45) : rgba(NIGHT.a, .55); ctx.fillRect(rx + i * 28, ry + row * 66, 20, 34); }
    if ((o.yours ?? 0) > 0) halo(ctx, CITY.yours[0] + 10, ry + 17, 70, .6 * o.yours, GOLD.lit, GOLD.core);
  });
  view(ctx, c, 1, () => {   // the near walk: helpers carrying, people walking (tiny), a railing
    ctx.fillStyle = lin(ctx, 0, 820, 0, H + 200, [[0, mixHex(NIGHT.b, VIOLET.a, .3)], [1, NIGHT.a]]); ctx.fillRect(-400, 820, W + 800, H);
    ctx.fillStyle = rgba(SUN.hot, .25 * sun); ctx.fillRect(-400, 820, W + 800, 3);
    const r = prng(17);
    for (let i = 0; i < 9; i++) { const sp = 24 + r() * 26, dir = r() < .5 ? 1 : -1, x0 = r() * (W + 600) - 300, x = ((x0 + dir * t * sp) % (W + 600) + W + 600) % (W + 600) - 300, isM = i % 3 === 0;
      if (isM) helper(ctx, x, 850, 70, t, { carry: 'crate', step: t * 6 + i, dir, a: mc });
      else person(ctx, x, 852, 92 + r() * 14, { walk: t * 4.4 + i, dir, light: 1, back: .35, long: r() < .4, a: pp }); }
  });
  return { yours: viewRect(c, .6, ...CITY.yours), row: viewRect(c, .6, ...CITY.row) };
}

// ======================================================================= MOTIF 1 · the pension envelope (and its pay slips and coins)
// envelope(ctx, x, y, w, t, o): THE PENSION ENVELOPE, centre (x, y), width w (height .62 w): cream paper, a gold seal on the flap.
//   o { open 0..1 (the flap folds up and back), label (small caps on its face, e.g. 'PENSION'), stamp { text, u, col } (lands on it),
//   rot, glow 0..1 (gold light from inside when open), a, two (0..1: split into two parts — c10: wages + the machine share; the right half
//   turns gold) }. Returns [x0, y0, w, h] (unrotated).
export function envelope(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1, h = w * .62; if (a <= 0) return [x - w / 2, y - h / 2, w, h];
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate((o.rot ?? 0) + drift(t, .004, x * .01));
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + w * .03, -h / 2 + w * .04, w, h, w * .03); ctx.fill();
  const op = clamp(o.open ?? 0);
  if ((o.glow ?? 0) > 0 && op > .1) halo(ctx, 0, -h * .45, w * 1.1, .7 * o.glow * op, GOLD.lit, GOLD.core);
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [.65, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, w * .025); ctx.fill();
  const two = clamp(o.two ?? 0); if (two > 0) { ctx.fillStyle = rgba(GOLD.base, .55 * two); ctx.beginPath(); ctx.roundRect(w * .02, -h / 2, w * .48, h, [0, w * .025, w * .025, 0]); ctx.fill(); ctx.fillStyle = rgba(PAPER.ink, .6 * two); ctx.fillRect(-1, -h / 2 + h * .1, 2, h * .8 * two); }
  ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = Math.max(1, w * .006); ctx.beginPath(); ctx.moveTo(-w / 2, h / 2); ctx.lineTo(-w * .08, h * .02); ctx.moveTo(w / 2, h / 2); ctx.lineTo(w * .08, h * .02); ctx.stroke();
  // the flap: closed (pointing down) → open (folded up behind the top edge)
  const fy = lerp(h * .1, -h * .62, sineIO(op)); ctx.fillStyle = lin(ctx, 0, -h / 2, 0, fy, [[0, PAPER.body], [1, mixHex(PAPER.lit, PAPER.edge, op * .5)]]); ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(0, fy); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.stroke();
  if (op < .5) { const sr = w * .07 * (1 - op * 2); ctx.fillStyle = rad(ctx, -sr * .3, fy - sr * .3, sr * 1.3, [[0, GOLD.core], [.5, GOLD.base], [1, GOLD.shade]]); ctx.beginPath(); ctx.arc(0, fy - sr * .2, sr, 0, 7); ctx.fill(); }
  if (o.label) T(ctx, o.label, 0, h * .36, { size: Math.max(9, w * .055), weight: 600, col: PAPER.ink2, align: 'center', spacing: .2 });
  ctx.restore();
  const st = o.stamp; if (st && (st.u ?? 1) > 0) stamp(ctx, st.text, x + w * .08, y + h * .12, st.u ?? 1, { size: st.size ?? w * .085, col: st.col || mixHex(GOLD.shade, PAPER.ink, .3), rot: st.rot ?? -.12 });
  return [x - w / 2, y - h / 2, w, h];
}
// paySlip(ctx, x, y, w, t, o): a pay slip (centre x, y; height .5 w): cream, a gold strip, grey lines. o { text (caps on it), rot, a, ghost (true:
//   only a dashed outline: the slip the machine does NOT have), fade 0..1 }
export function paySlip(ctx, x, y, w, t, o = {}) {
  const a = (o.a ?? 1) * (1 - clamp(o.fade ?? 0)); if (a <= 0) return; const h = w * .5;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate((o.rot ?? 0) + drift(t, .006, x * .02));
  if (o.ghost) { ctx.setLineDash([6, 5]); ctx.strokeStyle = rgba(INK.sub, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 4); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); return; }
  ctx.fillStyle = rgba(P.night0, .4); ctx.fillRect(-w / 2 + 4, -h / 2 + 5, w, h);
  ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 4); ctx.fill();
  ctx.fillStyle = GOLD.base; ctx.fillRect(-w / 2, -h / 2, w * .08, h);
  ctx.fillStyle = rgba(PAPER.ink2, .35); for (let i = 0; i < 3; i++) ctx.fillRect(-w * .32, -h * .22 + i * h * .22, w * (i === 2 ? .4 : .7), Math.max(2, h * .07));
  if (o.text) T(ctx, o.text, w * .04, -h * .26, { size: Math.max(10, w * .085), weight: 600, col: PAPER.ink, align: 'center', spacing: .14 });
  ctx.restore();
}
// coin(ctx, x, y, r, o): a gold coin; o { tilt 0..1 (seen edge-on when 1), a, steel (true: a cold steel coin: money from elsewhere / the cut) }
export function coin(ctx, x, y, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const C = o.steel ? STEEL : GOLD, sy = 1 - .8 * clamp(o.tilt ?? 0);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(1, sy);
  ctx.fillStyle = C.shade; ctx.beginPath(); ctx.arc(0, r * .12, r, 0, 7); ctx.fill();
  ctx.fillStyle = rad(ctx, -r * .3, -r * .35, r * 1.3, [[0, C.core], [.5, C.lit], [1, C.base]]); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(C.shade, .6); ctx.lineWidth = Math.max(1, r * .1); ctx.beginPath(); ctx.arc(0, 0, r * .7, 0, 7); ctx.stroke(); ctx.restore();
}
// pensionBox(ctx, x, y, w, t, o): the PENSION box the workers' coins drop into (H.14, 1.16–1.17): a slot on top, label. o { label, fill 0..1, a }
export function pensionBox(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * .7; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, mixHex(NIGHT.d, GOLD.shade, .3)], [1, mixHex(NIGHT.edge, GOLD.base, .35)]]); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, 8); ctx.fill();
  ctx.fillStyle = NIGHT.a; ctx.fillRect(x - w * .25, y - h + 10, w * .5, 7);
  const f = clamp(o.fill ?? 0); if (f > 0) { ctx.fillStyle = rgba(GOLD.lit, .35); ctx.fillRect(x - w / 2 + 6, y - 6 - (h - 30) * f, w - 12, (h - 30) * f); }
  if (o.label !== '') T(ctx, o.label ?? 'PENSION', x, y - h * .38, { size: Math.max(12, w * .09), weight: 600, col: P.cream, align: 'center', spacing: .2 });
  ctx.restore();
}

// ======================================================================= MOTIF 2 · the slice of the machine economy
// econDisc(ctx, x, y, r, t, o): THE MACHINE ECONOMY: a big dark disc with a cyan rim, chips and data-center blocks on it (cyan), turning slowly.
//   o { u 0..1 (rim draws in), cut { a0, a1, lift 0..1, u 0..1 (the gold slice is cut out and lifted outward; a dashed hollow stays) },
//   slices [{ a0, a1, col, u, lift }] (thin wedges marked on the disc: Norway's 1.28 %, the index funds' ≈ 15 %), spin (rad offset), a }
//   Returns { x, y, r, slice: [x, y] (the lifted slice's centroid) }.
const ECON_PARTS = (() => { const r = prng(808), out = []; for (let i = 0; i < 70; i++) { const rr = .22 + .7 * Math.sqrt(r()), q = r() * Math.PI * 2; out.push([rr, q, r() < .7 ? 0 : 1, .5 + r() * .7, r() * 6]); } return out; })();
export function econDisc(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1, u = clamp(o.u ?? 1), res = { x, y, r }; if (a <= 0 || u <= 0) return res; const spin = (o.spin ?? 0) + t * .015;
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x, y, r * 1.7, .35 * u, rgba(CYAN.body, 1), CYAN.core);
  const cut = o.cut, hole = cut && (cut.u ?? 1) > 0;
  const body = () => { ctx.fillStyle = rad(ctx, x - r * .2, y - r * .25, r * 1.2, [[0, mixHex(NIGHT.d, CYAN.deep, .35)], [.7, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.arc(x, y, r * (.85 + .15 * expoOut(u)), 0, 7); ctx.fill(); };
  if (hole) { ctx.save(); ctx.beginPath(); ctx.rect(x - r * 2, y - r * 2, r * 4, r * 4); ctx.moveTo(x, y); ctx.arc(x, y, r * 1.3, cut.a0, cut.a1); ctx.closePath(); ctx.clip('evenodd'); body(); parts(1); ctx.restore(); }
  // o.sweep: the body is drawn by the radius sweeping round with the rim (from 12 o'clock), instead of the whole dark disc appearing at once
  // (lead pass, c02 1.08: it popped in in one frame at 81.47 s)
  else if (o.sweep && u < 1) { const q0 = -Math.PI / 2; ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 1.05, q0, q0 + Math.PI * 2 * sineIO(u)); ctx.closePath(); ctx.clip(); body(); parts(1); ctx.restore(); }
  else { body(); parts(1); }
  function parts(k) { for (const [rr, q, kind, s, ph] of ECON_PARTS) { const qq = q + spin, px = x + Math.cos(qq) * rr * r, py = y + Math.sin(qq) * rr * r, ap = clamp(u * 3 - rr * 1.5) * k; if (ap <= 0) continue; ctx.globalAlpha = a * ap * (.65 + .35 * Math.sin(t * 1.3 + ph));
    if (kind === 0) { ctx.fillStyle = CYAN.body; const sz = r * .035 * s; ctx.fillRect(px - sz / 2, py - sz / 2, sz, sz); } else { ctx.fillStyle = mixHex(CYAN.deep, CYAN.body, .4); ctx.fillRect(px - r * .03, py - r * .05 * s, r * .06, r * .1 * s); } } ctx.globalAlpha = a; }
  // rim + inner rings
  ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = Math.max(2, r * .025); ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sineIO(u)); ctx.stroke();
  ctx.strokeStyle = rgba(CYAN.body, .22); ctx.lineWidth = 1.5; for (const k of [.45, .7]) { ctx.beginPath(); ctx.arc(x, y, r * k, 0, Math.PI * 2 * u); ctx.stroke(); }
  for (const s of o.slices || []) { if ((s.u ?? 1) <= 0) continue; const e = sineIO(s.u ?? 1), lf = (s.lift ?? 0) * r * .12, m = (s.a0 + s.a1) / 2; ctx.save(); ctx.translate(Math.cos(m) * lf, Math.sin(m) * lf); ctx.fillStyle = rgba(s.col || GOLD.lit, .85); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, s.a0, lerp(s.a0, s.a1, e)); ctx.closePath(); ctx.fill(); ctx.restore(); }
  if (hole) {
    const lf = (cut.lift ?? 0) * r * .32, m = (cut.a0 + cut.a1) / 2, ox = Math.cos(m) * lf, oy = Math.sin(m) * lf;
    ctx.setLineDash([8, 7]); ctx.strokeStyle = rgba(GOLD.lit, .55 * cut.u); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, cut.a0, cut.a1); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
    slice(ctx, x + ox, y + oy, r, cut.a0, cut.a1, t, { a: cut.u });
    res.slice = [x + ox + Math.cos(m) * r * .55, y + oy + Math.sin(m) * r * .55];
  }
  ctx.restore(); return res;
}
// slice(ctx, x, y, r, a0, a1, t, o): THE SLICE: a gold wedge (apex at x, y) with the cyan rim arc on its outer edge and cyan chips on it.
//   o { a, glow 0..1, label (caps along its middle) }
export function slice(ctx, x, y, r, a0, a1, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const m = (a0 + a1) / 2; ctx.save(); ctx.globalAlpha *= a;
  if ((o.glow ?? .6) > 0) halo(ctx, x + Math.cos(m) * r * .6, y + Math.sin(m) * r * .6, r * .9, .45 * (o.glow ?? .6), GOLD.lit, GOLD.core);
  ctx.fillStyle = rad(ctx, x + Math.cos(m) * r * .3, y + Math.sin(m) * r * .3, r, [[0, GOLD.core], [.45, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, a0, a1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .6); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = CYAN.body; ctx.lineWidth = Math.max(2, r * .025); ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke();
  const rr = prng(3); for (let i = 0; i < 10; i++) { const q = lerp(a0 + .06, a1 - .06, rr()), d = r * (.35 + .55 * rr()); if (Math.abs(q - m) * d > (a1 - a0) * d * .45) continue; ctx.fillStyle = rgba(CYAN.deep, .8); const s = r * .03; ctx.fillRect(x + Math.cos(q) * d - s / 2, y + Math.sin(q) * d - s / 2, s, s); }
  if (o.label) caps(ctx, o.label, x + Math.cos(m) * r * .6, y + Math.sin(m) * r * .6 + 8, 1, { size: 20, col: PAPER.ink, align: 'center' });
  ctx.restore();
}
// vault(ctx, x, y, r, t, o): THE PENSION FUND as a round vault door (thumbnail B): a heavy steel-gold door with a wheel; o.open 0..1 swings it
//   aside on its left hinge and the gold light inside shows; o.inside(ctx, x, y, r) draws what the fund holds (clipped to the opening).
//   o { label ('PENSION FUND'), glow 0..1 (gold leaking at the seam before it opens), a }
export function vault(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const op = clamp(o.open ?? 0), gl = o.glow ?? 0; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.beginPath(); ctx.arc(x, y, r * 1.18, 0, 7); ctx.fill();   // the wall ring
  ctx.strokeStyle = rgba(STEEL.shade, .6); ctx.lineWidth = r * .04; ctx.stroke();
  // the opening (the fund's inside: gold)
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); ctx.fillStyle = rad(ctx, x, y, r, [[0, mixHex(GOLD.base, NIGHT.d, .1)], [.7, mixHex(GOLD.shade, NIGHT.b, .5)], [1, NIGHT.a]]); ctx.fillRect(x - r, y - r, r * 2, r * 2);
  if (o.inside && op > 0) o.inside(ctx, x, y, r); ctx.restore();
  if (gl > 0 && op < .98) halo(ctx, x, y, r * 1.6, .45 * gl, GOLD.lit, GOLD.core);
  // the door: an ellipse narrowing toward the hinge at the left
  if (op < .995) {
    const k = Math.cos(op * Math.PI * .48), cx = x - r * 1.15 + r * 1.15 * k;
    ctx.save(); ctx.translate(cx, y); ctx.scale(k, 1);
    ctx.fillStyle = lin(ctx, -r, -r, r, r, [[0, mixHex(STEEL.shade, GOLD.shade, .45)], [.5, mixHex(NIGHT.edge, GOLD.shade, .35)], [1, mixHex(NIGHT.b, STEEL.deep, .5)]]); ctx.beginPath(); ctx.arc(0, 0, r * .98, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(GOLD.lit, .45); ctx.lineWidth = r * .02; ctx.beginPath(); ctx.arc(0, 0, r * .86, 0, 7); ctx.stroke();
    for (let i = 0; i < 12; i++) { const q = i / 12 * Math.PI * 2; ctx.fillStyle = rgba(GOLD.lit, .55); ctx.beginPath(); ctx.arc(Math.cos(q) * r * .92, Math.sin(q) * r * .92, r * .025, 0, 7); ctx.fill(); }
    const wq = t * .05 + op * 2.4; ctx.strokeStyle = mixHex(GOLD.lit, P.cream, .3); ctx.lineWidth = r * .05; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = wq + i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(Math.cos(q) * r * .3, Math.sin(q) * r * .3); ctx.lineTo(-Math.cos(q) * r * .3, -Math.sin(q) * r * .3); ctx.stroke(); }
    ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(0, 0, r * .07, 0, 7); ctx.fill();
    ctx.restore();
    if (gl > 0) { ctx.strokeStyle = rgba(GOLD.core, .7 * gl); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r * 1.0, 0, 7); ctx.stroke(); }
  }
  if (o.label !== '') caps(ctx, o.label ?? 'PENSION FUND', x, y - r * 1.18 - 28, 1, { size: 22, col: GOLD.lit, align: 'center', spacing: .3 });
  ctx.restore();
}
// lock(ctx, x, y, s, u, o): a padlock (c08 "lock it"): gold body, steel shackle that drops shut with o.closed 0..1. u 0..1 rises in.
export function lock(ctx, x, y, s, u, o = {}) {
  if (u <= 0) return; const cl = clamp(o.closed ?? 1), e = expoOut(clamp(u)); ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y + (1 - e) * 30);
  ctx.strokeStyle = STEEL.lit; ctx.lineWidth = s * .12; ctx.lineCap = 'round'; ctx.beginPath(); const lift = (1 - back(cl)) * s * .35; ctx.moveTo(-s * .28, -s * .05 - lift); ctx.lineTo(-s * .28, -s * .4 - lift); ctx.arc(0, -s * .4 - lift, s * .28, Math.PI, 0); ctx.lineTo(s * .28, -s * .05 - (cl < 1 ? lift : 0)); ctx.stroke();
  ctx.fillStyle = lin(ctx, -s * .45, 0, s * .45, 0, [[0, GOLD.shade], [.5, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(-s * .45, -s * .1, s * .9, s * .7, s * .1); ctx.fill();
  ctx.fillStyle = GOLD.deep; ctx.beginPath(); ctx.arc(0, s * .2, s * .07, 0, 7); ctx.fill(); ctx.fillRect(-s * .025, s * .2, s * .05, s * .16); ctx.restore();
}

// ======================================================================= MOTIF 3 · THE HOUR RING (the time a person gives)
// hourRing(ctx, x, y, r, t, o): a thin gold ring that closes itself at a calm, even pace (u 0..1 = how much of the hour has been given);
//   a faint full track under it, a bright head. No hands, no ticks, no numbers (never a clock face). o { u, label (caps under it),
//   w (line width), a, col }
export function hourRing(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1, u = clamp(o.u ?? 1); if (a <= 0) return; const col = o.col || GOLD.lit, lw = o.w ?? Math.max(2.5, r * .02);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = rgba(col, .14); ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  if (u > 0) { const q0 = -Math.PI / 2, q1 = q0 + Math.PI * 2 * Math.min(u, .9995); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .25); ctx.lineWidth = lw * 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, q0, q1); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, q0, q1); ctx.stroke();
    if (u < 1) { halo(ctx, x + Math.cos(q1) * r, y + Math.sin(q1) * r, lw * 9, .7, col, GOLD.core); } else halo(ctx, x, y - r, lw * 6, .3 + .1 * Math.sin(t * 1.7), col, GOLD.core); }
  if (o.label) caps(ctx, o.label, x, y + r + 44, clamp(u * 2.5), { size: o.size ?? 24, col: GOLD.lit, align: 'center', spacing: .28 });
  ctx.restore();
}

// ======================================================================= numbers: the ratio graphic (dataviz: one hue, direct labels)
// figGlyph(ctx, x, y, s, col, o): an upright person glyph (head + body), feet at (x, y), height s; o { frac 0..1 (only the left part: the
//   partial person of 1.8), elder (true: a slight stoop + a cane), a }
export function figGlyph(ctx, x, y, s, col, o = {}) {
  const fr = clamp(o.frac ?? 1), a = o.a ?? 1; if (fr <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  if (fr < 1) { ctx.save(); ctx.beginPath(); ctx.rect(x - s * .3, y - s * 1.1, s * .6 * fr, s * 1.2); ctx.clip(); }
  ctx.fillStyle = col; const lean = o.elder ? .07 : 0;
  ctx.beginPath(); ctx.arc(x + lean * s, y - s * .84, s * .14, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .22, y); ctx.lineTo(x - s * .19 + lean * s * .5, y - s * .5); ctx.quadraticCurveTo(x - s * .18 + lean * s, y - s * .66, x + lean * s, y - s * .67); ctx.quadraticCurveTo(x + s * .18 + lean * s, y - s * .66, x + s * .19 + lean * s * .5, y - s * .5); ctx.lineTo(x + s * .22, y); ctx.closePath(); ctx.fill();
  if (o.elder) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, s * .045); ctx.beginPath(); ctx.moveTo(x + s * .3, y - s * .42); ctx.lineTo(x + s * .34, y); ctx.stroke(); }
  if (fr < 1) { ctx.restore(); ctx.setLineDash([4, 4]); ctx.strokeStyle = rgba(col, .45); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y - s * .84, s * .14, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
  ctx.restore();
}
// ratioRow(ctx, t, o): one row of the ratio graphic: LABEL · one older person (steel) │ v people of working age (gold, whole + partial) · the
//   number in serif. o { x (label right edge), y (baseline of the glyphs), s (glyph height 86), gap, label, v, u 0..1 (row builds: label,
//   elder, then the working-age glyphs left → right, then the number), slips 0..1 (pay slips over the working-age glyphs; < 1 thins them),
//   bills 0..n (envelopes stacked over the elder), parts { label, elder, number } (alpha of those parts: show the working-age glyphs
//   alone, e.g. when a carrier lands on them before the row is spoken), a }. Returns { elder: [x, y], end: x (after the last glyph) }.
export function ratioRow(ctx, t, o = {}) {
  const x = o.x ?? 520, y = o.y ?? 400, s = o.s ?? 86, g = o.gap ?? s * .62, u = clamp(o.u ?? 1), v = o.v ?? 1.8, a = o.a ?? 1; if (u <= 0 || a <= 0) return {};
  ctx.save(); ctx.globalAlpha *= a;
  const pa = o.parts || {};
  caps(ctx, o.label || '', x, y - s * .3, span(u, 0, .3) * (pa.label ?? 1), { size: 26, col: P.cream, align: 'right', spacing: .2 });
  const ex = x + 80; figGlyph(ctx, ex, y, s, mixHex(STEEL.lit, P.cream, .3), { elder: true, a: span(u, .1, .35) * (pa.elder ?? 1) });
  ctx.fillStyle = rgba(INK.sub, .45 * span(u, .2, .4) * (pa.elder ?? 1)); ctx.fillRect(ex + s * .55, y - s * 1.05, 2, s * 1.1);
  const n = Math.ceil(v), wx0 = ex + s * .55 + g * .9; let endX = wx0;
  for (let i = 0; i < n; i++) { const fr = Math.min(1, v - i), k = span(u, .3 + i * .12, .55 + i * .12); if (k <= 0) continue; const gx = wx0 + i * g; figGlyph(ctx, gx, y + (1 - expoOut(k)) * 16, s, GOLD.lit, { frac: fr, a: clamp(k * 2) }); endX = gx + g * .5 * (fr < 1 ? fr : 1);
    const sl = o.slips; if (sl != null) { const keep = clamp(sl * n - i); paySlip(ctx, gx, y - s * 1.25 + drift(t, 2, i), s * .5, t, { a: k * keep * (fr < 1 ? fr : 1), rot: -.08 + i * .05 }); } }
  const b = o.bills ?? 0; for (let i = 0; i < Math.ceil(b); i++) envelope(ctx, ex, y - s * 1.2 - i * s * .2, s * .62, t, { a: clamp(b - i), rot: (i % 2 ? .05 : -.04) });
  const nx = wx0 + n * g + 10; T(ctx, String(v), nx, y - s * .2, { size: 78, serif: true, col: P.cream, a: span(u, .75, 1) * (pa.number ?? 1) });
  ctx.restore(); return { elder: [ex, y], end: nx + measure(String(v), 78, true) };
}

// ======================================================================= the world, abstract (no flags, no borders)
// coarse polygons [lon, lat] (abstract: good enough to recognise a coast, never a political map)
const CONT = [
  [[-166, 68], [-156, 71], [-128, 70], [-95, 72], [-80, 70], [-64, 60], [-56, 52], [-60, 46], [-70, 43], [-75, 38], [-80, 32], [-80, 26], [-82, 30], [-90, 30], [-97, 27], [-97, 22], [-92, 19], [-87, 21], [-88, 16], [-84, 11], [-79, 8], [-84, 9], [-90, 13], [-96, 16], [-105, 20], [-110, 24], [-112, 30], [-117, 32], [-122, 37], [-124, 42], [-124, 48], [-130, 54], [-140, 60], [-152, 59], [-162, 59], [-166, 62]],
  [[-50, 60], [-42, 60], [-20, 70], [-20, 80], [-60, 82], [-72, 78], [-55, 68]],
  [[-80, 9], [-75, 11], [-62, 11], [-52, 5], [-35, -5], [-38, -14], [-40, -22], [-48, -27], [-53, -34], [-58, -38], [-65, -41], [-68, -50], [-70, -55], [-74, -50], [-73, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -6], [-80, 0], [-78, 5]],
  [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [0, 50], [8, 54], [5, 58], [5, 62], [15, 69], [28, 71], [40, 68], [60, 70], [80, 73], [100, 77], [120, 73], [140, 72], [160, 70], [180, 68], [180, 64], [170, 60], [162, 58], [156, 51], [142, 53], [140, 46], [132, 43], [128, 38], [126, 35], [122, 31], [121, 25], [110, 21], [108, 18], [109, 12], [105, 9], [103, 1], [100, 6], [98, 14], [94, 17], [90, 22], [85, 20], [80, 15], [77, 8], [72, 20], [67, 25], [57, 25], [52, 28], [56, 22], [59, 22], [52, 15], [43, 13], [35, 28], [34, 32], [36, 36], [28, 36], [26, 40], [23, 38], [20, 40], [16, 38], [12, 44], [8, 44], [4, 43], [-2, 37]],
  [[-17, 21], [-16, 12], [-8, 5], [5, 5], [9, 4], [9, -1], [12, -6], [13, -12], [12, -18], [15, -27], [18, -34], [20, -35], [26, -34], [32, -29], [35, -24], [40, -16], [40, -10], [39, -5], [42, 0], [51, 11], [43, 12], [37, 20], [34, 28], [32, 31], [25, 32], [20, 31], [10, 33], [10, 37], [0, 36], [-6, 36], [-10, 30], [-13, 27]],
  [[114, -22], [114, -34], [118, -35], [124, -33], [132, -32], [138, -35], [141, -38], [150, -37], [153, -30], [153, -25], [146, -19], [142, -11], [136, -12], [131, -11], [126, -14], [121, -19]],
  [[130, 31], [132, 34], [135, 34], [140, 35], [141, 38], [142, 42], [145, 44], [141, 45], [140, 41], [139, 38], [136, 36], [132, 35], [130, 33]],
  [[-5, 50], [1, 51], [0, 53], [-2, 56], [-3, 58], [-6, 58], [-5, 54], [-3, 53], [-5, 52]],
  [[166, -46], [172, -41], [174, -36], [176, -37], [178, -38], [175, -41], [171, -44], [168, -47]],
  [[95, 5], [105, -6], [115, -8], [120, -9], [125, -8], [140, -4], [150, -10], [141, -9], [132, -2], [119, 1], [117, 7], [110, 2], [103, -1], [98, 3]],
  [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
];
const inPoly = (px, py, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c; } return c; };
const DOTS = (() => { const out = []; for (let lat = 80; lat >= -56; lat -= 2.5) for (let lon = -178; lon <= 180; lon += 2.5) if (CONT.some((p) => inPoly(lon, lat, p))) out.push([lon, lat]); return out; })();
// places on the world map (lon, lat); the labels are what the script says (no flags)
export const PLACES = {
  NZ: { ll: [174.8, -41.3], label: 'NEW ZEALAND' }, MEXICO: { ll: [-99.1, 19.4], label: 'MEXICO' }, BOLIVIA: { ll: [-68.1, -16.5], label: 'BOLIVIA' },
  JAPAN: { ll: [139.7, 35.7], label: 'JAPAN' }, VIETNAM: { ll: [105.8, 21.0], label: 'VIETNAM' }, STGALLEN: { ll: [9.37, 47.42], label: 'ST. GALLEN' },
  CALIFORNIA: { ll: [-119.4, 36.8], label: 'CALIFORNIA' }, CANADA: { ll: [-79.4, 43.7], label: 'CANADA' }, NORWAY: { ll: [10.75, 59.9], label: 'NORWAY' },
  USA: { ll: [-98, 39], label: 'UNITED STATES' }, CHINA: { ll: [104, 35], label: 'CHINA' }, GERMANY: { ll: [10.4, 51.2], label: 'GERMANY' },
};
// worldMap(o): the projection of a map box (equirectangular, lat 80 … -56): returns ll → [x, y]
export const worldProj = (o = {}) => { const x0 = o.x ?? 160, y0 = o.y ?? 150, w = o.w ?? 1600, h = w * (136 / 360); return ([lon, lat]) => [x0 + (lon + 180) / 360 * w, y0 + (80 - lat) / 136 * h]; };
// worldDots(ctx, t, o): the world as a field of small dots (steel on night blue), places marked with a gold dot + label.
//   o { x, y, w (map box; height = w · 136/360), u 0..1 (dots appear west → east), places { KEY: u 0..1 } (gold markers), hi (one KEY:
//   its marker pulses), dotCol, a }. Returns the projection fn.
export function worldDots(ctx, t, o = {}) {
  const pr = worldProj(o), u = clamp(o.u ?? 1), a = o.a ?? 1, w = o.w ?? 1600, ds = Math.max(1.5, w / 600); if (a <= 0) return pr; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = o.dotCol || rgba(STEEL.base, .5);
  for (const ll of DOTS) { const k = clamp(u * 1.4 - (ll[0] + 180) / 360 * .4); if (k <= 0) continue; const [x, y] = pr(ll); ctx.globalAlpha = a * k; ctx.beginPath(); ctx.arc(x, y, ds, 0, 7); ctx.fill(); }
  ctx.globalAlpha = a;
  for (const [key, pu] of Object.entries(o.places || {})) { const P0 = PLACES[key]; if (!P0 || pu <= 0) continue; const [x, y] = pr(P0.ll), hot = o.hi === key;
    halo(ctx, x, y, 40 + (hot ? 20 * Math.sin(t * 2.2) ** 2 : 0), .55 * pu, GOLD.lit, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, y, 6 * expoOut(pu), 0, 7); ctx.fill();
    if (o.labels !== false) caps(ctx, P0.label, x + 16, y - 14, pu, { size: 20, col: P.cream }); }
  ctx.restore(); return pr;
}
// outline(ctx, key, x, y, w, h, t, o): ONE country / region as a coarse flat shape fitted into the box (no flag, no borders around it):
//   keys CALIFORNIA, MEXICO, BOLIVIA, NZ, VIETNAM, JAPAN, SWITZERLAND. o { u 0..1 (rises + fills), col (fill), rim, mark: [lon, lat] (a gold
//   dot: St. Gallen in SWITZERLAND), label (caps under it), a }. Returns the ll → [x, y] fit.
export const REGIONS = {
  CALIFORNIA: [[[-124.2, 42], [-120, 42], [-120, 39], [-114.6, 35], [-114.7, 32.7], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-121.9, 36.6], [-122.5, 37.8], [-123.8, 39.8], [-124.3, 40.4]]],
  MEXICO: [[[-117, 32.5], [-114.8, 32.5], [-111, 31.3], [-108.2, 31.3], [-106.5, 31.8], [-104.5, 29.6], [-103, 29], [-101.4, 29.8], [-99.5, 27.5], [-97.2, 25.9], [-97.7, 22], [-96.5, 19.5], [-94.5, 18.2], [-91, 18.7], [-90.5, 21], [-87, 21.5], [-87.5, 18.5], [-89.1, 17.8], [-90.4, 16], [-92.2, 14.5], [-94, 16], [-96.5, 15.7], [-101, 17.3], [-105.5, 20.5], [-105.7, 22.7], [-109, 25.5], [-112, 29], [-114.5, 31]], [[-117, 32.4], [-114.3, 30.5], [-112, 27], [-109.8, 23.2], [-110.5, 23.4], [-112.2, 25], [-114.3, 28], [-116.3, 30.5]]],
  BOLIVIA: [[[-69.5, -11], [-65.3, -9.8], [-62.2, -13.5], [-60.5, -14], [-60, -16.3], [-58.3, -16.3], [-58, -19.8], [-59.1, -19.3], [-61.7, -19.6], [-62.7, -22.2], [-65, -22.1], [-67.2, -22.8], [-68.6, -21], [-69, -18.2], [-69.6, -17.3], [-68.8, -14.4], [-69, -12.7]]],
  NZ: [[[172.7, -34.4], [174.3, -35.6], [175.9, -37.2], [178.5, -37.7], [177.9, -39.2], [176.8, -40], [175.3, -41.6], [174.6, -41.3], [175, -39.9], [173.8, -39.2], [174.6, -38.2], [174.5, -36.8], [173, -35.3]], [[172.7, -40.5], [174.3, -41.7], [173.2, -43], [172.7, -43.8], [171.2, -44.5], [170.6, -45.9], [169, -46.7], [166.5, -46], [166.8, -45.2], [168.4, -44], [170.6, -42.8], [172.1, -41.2]]],
  VIETNAM: [[[102.2, 22.4], [103.9, 22.6], [105.4, 23.2], [106.7, 22.8], [107.9, 21.5], [106.6, 20.3], [105.8, 19], [106.4, 18.1], [107.8, 16.3], [108.9, 15.2], [109.4, 12.6], [109.2, 11.5], [107.7, 10.4], [106.6, 9.5], [105, 8.6], [104.8, 10.2], [105.1, 10.9], [106.2, 11.7], [107.5, 12.3], [107.6, 14.1], [107.4, 16], [106.4, 16.6], [105, 18.2], [104, 19.4], [104.4, 20.4], [103.1, 20.8], [102.2, 21.8]]],
  JAPAN: [[[130.9, 34], [132.6, 35.4], [135.8, 35.6], [136.8, 37.3], [139.5, 38.2], [140, 40.5], [141.4, 41.4], [141.9, 39.9], [141, 38.3], [140.9, 36.8], [140.6, 35.2], [139.2, 34.9], [137, 34.6], [135.1, 33.6], [133.5, 34.4], [131.8, 33.9]], [[129.8, 33.3], [131.1, 33.9], [131.9, 32.9], [131.3, 31.4], [130.2, 31.2], [129.8, 32.6]], [[132.5, 33.2], [134, 34.3], [134.7, 33.8], [133.2, 32.8]], [[140, 41.6], [141.2, 41.8], [143.3, 42], [145.5, 43.3], [144.6, 44.1], [141.9, 45.5], [141.4, 43.3], [140.2, 42.8]]],
  SWITZERLAND: [[[6, 46.2], [7.1, 45.9], [8.4, 46.3], [9, 45.8], [10.4, 46.4], [10.5, 46.9], [9.6, 47.5], [8.6, 47.8], [7.6, 47.6], [6.9, 47.4], [6, 46.9], [6.1, 46.4]]],
};
export function outline(ctx, key, x, y, w, h, t, o = {}) {
  const polys = REGIONS[key], u = clamp(o.u ?? 1), a = o.a ?? 1; if (!polys || u <= 0 || a <= 0) return null;
  let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9; for (const p of polys) for (const [lo, la] of p) { mnx = Math.min(mnx, lo); mxx = Math.max(mxx, lo); mny = Math.min(mny, la); mxy = Math.max(mxy, la); }
  const cl = Math.cos((mny + mxy) / 2 * Math.PI / 180), sw = (mxx - mnx) * cl, sh = mxy - mny, k = Math.min(w / sw, h / sh), ox = x + (w - sw * k) / 2, oy = y + (h - sh * k) / 2;
  const fit = ([lo, la]) => [ox + (lo - mnx) * cl * k, oy + (mxy - la) * k];
  ctx.save(); ctx.globalAlpha *= a * clamp(u * 2.5); ctx.translate(0, (1 - expoOut(u)) * 40);
  const path = new Path2D(); for (const p of polys) p.forEach((ll, i) => { const [px, py] = fit(ll); i ? path.lineTo(px, py) : path.moveTo(px, py); }), path.closePath();
  ctx.fillStyle = o.col || lin(ctx, x, y, x + w, y + h, [[0, mixHex(STEEL.deep, STEEL.base, .35)], [1, mixHex(NIGHT.d, STEEL.shade, .4)]]); ctx.fill(path);
  ctx.strokeStyle = o.rim || rgba(STEEL.lit, .55); ctx.lineWidth = 2; ctx.stroke(path);
  if (o.mark) { const [mx, my] = fit(o.mark); halo(ctx, mx, my, 50, .6, GOLD.lit, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(mx, my, 7, 0, 7); ctx.fill(); }
  if (o.label) caps(ctx, o.label, x + w / 2, y + h + 46, span(u, .4, 1), { size: 24, col: P.cream, align: 'center', spacing: .25 });
  ctx.restore(); return fit;
}

// ======================================================================= the three pieces (2.10–2.34), SCENARIO years, the WHEN stamp
// piece(ctx, x, y, s, t, o): a puzzle piece (centre x, y, side s): o { tabs [top, right, bottom, left] (1 = knob out, -1 = hole, 0 = flat),
//   col, label (serif, centred), sub (caps under it), u 0..1 (rises), rot, a, hot 0..1 (gold rim glow) }. Returns the path's bbox [x, y, w, h].
export function piece(ctx, x, y, s, t, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return [x - s / 2, y - s / 2, s, s]; const tabs = o.tabs || [0, 1, 0, -1], e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= a * clamp(u * 3); ctx.translate(x, y + (1 - e) * 50); ctx.rotate((o.rot ?? 0) * (1 - e * .0) + drift(t, .006, x * .01));
  const p = new Path2D(), h = s / 2, k = s * .17;
  const edge = (x0, y0, x1, y1, tb) => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = (x1 - x0) / s, dy = (y1 - y0) / s, nx = dy, ny = -dx; if (!tb) { p.lineTo(x1, y1); return; }
    p.lineTo(mx - dx * k * .8, my - dy * k * .8); p.bezierCurveTo(mx - dx * k * 1.4 + nx * k * tb * 1.3, my - dy * k * 1.4 + ny * k * tb * 1.3, mx + dx * k * 1.4 + nx * k * tb * 1.3, my + dy * k * 1.4 + ny * k * tb * 1.3, mx + dx * k * .8, my + dy * k * .8); p.lineTo(x1, y1); };
  p.moveTo(-h, -h); edge(-h, -h, h, -h, tabs[0]); edge(h, -h, h, h, tabs[1]); edge(h, h, -h, h, tabs[2]); edge(-h, h, -h, -h, tabs[3]); p.closePath();
  ctx.fillStyle = rgba(P.night0, .45); ctx.save(); ctx.translate(6, 9); ctx.fill(p); ctx.restore();
  ctx.fillStyle = o.col || lin(ctx, -h, -h, h, h, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.fill(p);
  ctx.strokeStyle = rgba(GOLD.lit, .35 + .6 * (o.hot ?? 0)); ctx.lineWidth = 2 + 2 * (o.hot ?? 0); ctx.stroke(p);
  if (o.label) T(ctx, o.label, 0, s * .06, { size: s * .2, serif: true, col: PAPER.ink, align: 'center' });
  if (o.sub) T(ctx, o.sub, 0, s * .28, { size: Math.max(12, s * .07), weight: 600, col: PAPER.ink2, align: 'center', spacing: .16 });
  ctx.restore(); return [x - s / 2, y - s / 2, s, s];
}
// scenCard(ctx, year, x, y, u, o): a SCENARIO milestone: the year in big serif (gold), SCENARIO in caps under it inside a dashed frame
//   (a possible path, never a forecast). o { size (110), sub (default 'SCENARIO'), line (caps under the frame: what happens), a }
export function scenCard(ctx, year, x, y, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 110, a = o.a ?? 1; ctx.save(); ctx.globalAlpha *= a;
  big(ctx, [[String(year), .8]], x, y, size, u, { align: 'center' });
  const sw = capsW(o.sub ?? 'SCENARIO', 20, .3) + 36, k = span(u, .3, 1); ctx.setLineDash([7, 6]); ctx.strokeStyle = rgba(GOLD.lit, .7 * k); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x - sw / 2, y + size * .22, sw, 40, 20); ctx.stroke(); ctx.setLineDash([]);
  caps(ctx, o.sub ?? 'SCENARIO', x, y + size * .22 + 27, k, { size: 20, col: GOLD.lit, align: 'center', spacing: .3 });
  if (o.line) wrap(o.line, 24, o.w ?? 520, false, 600).forEach((ln, i) => caps(ctx, ln, x, y + size * .22 + 86 + i * 34, span(u, .45 + i * .1, 1), { size: 24, col: P.cream, align: 'center' }));
  ctx.restore();
}
// whenStamp(ctx, t, o): THE WHEN STAMP (top right, scenes/hud.mjs): the time a picture is in: '2050' (+ SCENARIO) or 'TODAY'. A roll
//   between two values: o { text, prev (the value before), u 0..1 (roll progress: prev slides up and out, text rises in), sub, prevSub, x (right
//   edge 1812), y (baseline 96), a }
export function whenStamp(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const x = o.x ?? 1812, y = o.y ?? 96, size = 54, u = clamp(o.u ?? 1), e = quartIO(u);
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x - 460, y - size * 1.05, 470, size * 1.3); ctx.clip();
  const one = (s, dy, al) => { if (!s || al <= 0) return; T(ctx, s, x, y + dy, { size, serif: true, col: s === 'TODAY' ? P.cream : GOLD.lit, align: 'right', a: al }); };
  if (u < 1 && o.prev) one(o.prev, -e * size * 1.2, 1 - e); one(o.text, (1 - e) * size * 1.2, u < 1 ? e : 1);
  ctx.restore();
  const sub = u < .5 ? (o.prevSub ?? '') : (o.sub ?? ''), sa = u < .5 ? 1 - u * 2 : (u - .5) * 2;
  if (sub) caps(ctx, sub, x, y + 34, 1, { size: 16, col: sub === 'SCENARIO' ? GOLD.lit : INK.sub, align: 'right', spacing: .3, a: a * sa });
}
// balance(ctx, x, y, w, t, o): a balance beam (fulcrum at x, y; beam length w): o { tilt -1..1 (+ = right side down), left(ctx, px, py),
//   right(ctx, px, py) (draw on the pans, py = pan top), u 0..1 (rises in), a }
export function balance(ctx, x, y, w, t, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return; const q = (o.tilt ?? 0) * .2 + drift(t, .006, 2); ctx.save(); ctx.globalAlpha *= a * clamp(u * 2.5);
  ctx.fillStyle = mixHex(NIGHT.edge, STEEL.shade, .5); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 50, y + 230); ctx.lineTo(x + 50, y + 230); ctx.closePath(); ctx.fill();
  const ends = [-1, 1].map((s) => [x + Math.cos(q) * s * w / 2, y + Math.sin(q) * s * w / 2]);
  ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...ends[0]); ctx.lineTo(...ends[1]); ctx.stroke();
  ends.forEach(([ex, ey], i) => { ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 60, ey + 110); ctx.moveTo(ex, ey); ctx.lineTo(ex + 60, ey + 110); ctx.stroke(); ctx.fillStyle = mixHex(STEEL.shade, NIGHT.d, .3); ctx.beginPath(); ctx.ellipse(ex, ey + 112, 80, 12, 0, 0, 7); ctx.fill(); const fn = i ? o.right : o.left; if (fn) fn(ctx, ex, ey + 104); });
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill(); ctx.restore();
}
// bubble(ctx, x, y, r, t, o): a thin glass bubble around something (c08: is A.I. a bubble?): o { u 0..1 (grows round it), pop 0..1 (bursts
//   into arcs flying out), a }
export function bubble(ctx, x, y, r, t, o = {}) {
  const u = clamp(o.u ?? 1), pop = clamp(o.pop ?? 0), a = o.a ?? 1; if (u <= 0 || a <= 0 || pop >= 1) return; const rr = r * (.6 + .4 * expoOut(u)) * (1 + .012 * Math.sin(t * 1.3));
  ctx.save(); ctx.globalAlpha *= a * clamp(u * 2) * (1 - pop);
  if (pop <= 0) { ctx.fillStyle = rad(ctx, x - rr * .3, y - rr * .35, rr * 1.3, [[0, rgba(P.cream, .08)], [.8, rgba(P.cream, .03)], [1, rgba(P.cream, .12)]]); ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2.5; ctx.stroke(); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, rr * .86, -2.6, -2.0); ctx.stroke(); }
  else for (let i = 0; i < 10; i++) { const q0 = i / 10 * Math.PI * 2, d = rr * (1 + expoOut(pop) * .5); ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x + Math.cos(q0 + .3) * (d - rr), y + Math.sin(q0 + .3) * (d - rr), rr, q0, q0 + .35 * (1 - pop)); ctx.stroke(); }
  ctx.restore();
}

// ======================================================================= carriers for this film
// circleMatch(from, to, o): a shape rhyme between two round objects (the sun ↔ the round stairwell window, H.01 → H.02 and back at 6.06;
//   the vault ↔ the slice). A pushes into its circle `from` ([x, y, r] on screen, or fn(t) → it); B is drawn so that its circle `to` sits exactly
//   on A's circle, clipped to it; then the clip opens to the full frame while B eases back to its own framing. Use as out: { k: 'fn', fn }.
//   o { pushA (A's zoom at the end, 1.8), open (u at which the clip has opened fully, .8), rim (colour of the opening's edge) }
export const circleMatch = (from, to0, o = {}) => (ctx, u, dA, dB, t) => {
  const f = typeof from === 'function' ? from(t) : from, to = typeof to0 === 'function' ? to0(t) : to0, e = sineIO(u), zA = Math.pow(o.pushA ?? 1.8, e);
  ctx.save(); ctx.translate(f[0], f[1]); ctx.scale(zA, zA); ctx.translate(-f[0], -f[1]); dA(ctx); ctx.restore();
  const rA = f[2] * zA, k = Math.exp(lerp(Math.log(rA / to[2]), 0, quartIO(span(u, .15, 1)))), cx = lerp(f[0], to[0], quartIO(span(u, .15, 1))), cy = lerp(f[1], to[1], quartIO(span(u, .15, 1)));
  const R = Math.exp(lerp(Math.log(rA), Math.log(Math.hypot(W, H)), quartIO(span(u, .2, o.open ?? .8))));
  ctx.save(); ctx.globalAlpha *= smooth(span(u, 0, .22)); ctx.beginPath(); ctx.arc(cx, cy, Math.max(R, to[2] * k), 0, 7); ctx.clip(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-to[0], -to[1]); dB(ctx); ctx.restore();
  if (u < .9) { ctx.save(); ctx.strokeStyle = rgba(o.rim || SUN.hot, .6 * (1 - u / .9)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, Math.max(R, to[2] * k), 0, 7); ctx.stroke(); ctx.restore(); }
};
// tilt(o): a vertical camera move across a boundary (cut on action, not a wipe): A slides up (o.dir 1) and B comes up from below, both live;
//   o.carrier(ctx, u, t) draws what travels across (falling envelopes) on top.
export const tilt = (o = {}) => (ctx, u, dA, dB, t) => {
  const e = quartIO(u), d = (o.dir ?? 1) * H;
  ctx.save(); ctx.translate(0, -d * e); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(0, d * (1 - e)); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.carrier) o.carrier(ctx, u, t);
};
