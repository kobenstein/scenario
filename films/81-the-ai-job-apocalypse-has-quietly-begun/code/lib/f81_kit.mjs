// Film 81 kit · "The AI Job Apocalypse Has Quietly Begun" · owned by the LEAD (builders import, never edit; wishes go into the report, own
// helpers into lib/f81_b1.mjs / f81_b2.mjs / f81_b3.mjs). Base: lib/base_kit.mjs (type, documents, posts, quote / name cards, machine disc,
// carriers) on lib/f10_editorial.mjs (palette P, du() = you in the yellow coat, person(), finish()).
// RULES for every draw function in this film:
//   · pure function of t, seeded randomness only (prng), no canvas / pattern object created per frame
//   · NEVER ctx.setTransform / resetTransform (the carriers wrap whole shots in ctx.transform); use save / translate / scale / restore
//   · design space 1920×1080; the subtitle band (y > 860) carries no type and no key object; top left (x < 960, y < 100) = HUD tag,
//     top right (x > 1380, y < 150) = the DOOR COUNTER (scenes/hud.mjs)
//   · colour code (docs/MOTION.md §4): people, work, the way in = gold · you = the yellow coat (nobody else wears yellow) · machines / AI =
//     cyan · institutions, data sources, statistics = pale steel on night blue · evidence (memo, survey, paper) = cream paper, indigo ink ·
//     DOOR 1 gold · DOOR 2 steel · DOOR 3 amber · A NEW DOOR warm white-gold. NO red, NO logos, NO ladders, NO clock faces, NO locks.
//   · figures stand upright (REGELN §13.14); people are editorial silhouettes without faces
import { Path2D } from '@napi-rs/canvas';
import * as B from './base_kit.mjs';
export * from './base_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, rad, lin, prng, drift, halo, stars, T, big, caps, capsW, measure, wrap, rise, maskLine, INK, PAPER, CYAN, du, person, back } = B;
export const PRINT81 = { grain: 12, floor: 3, vig: .5 };
export const GOLD = { core: '#fff6d6', lit: '#f6dc96', base: '#e2b862', shade: '#9a7038', deep: '#4a3320' };
export const STEEL = { core: '#eef6ff', lit: '#cfe0f4', base: '#a9c8ea', shade: '#55719f', deep: '#1c2a55' };
export const AMBER = { core: '#fff0dc', lit: '#ffc988', base: '#ffb35c', shade: '#a8612a', deep: '#4a2410' };
export const NIGHT = { a: '#0b1338', b: '#111b4a', c: '#18245c', d: '#22306e', edge: '#2c3d84' };
export const lerpPt = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
export const bump = (t, t0, d) => Math.sin(Math.PI * span(t, t0, t0 + d));

// ======================================================================= camera for a composed world (no setTransform)
// view(ctx, c, d, fn): draws fn in a plane at depth d (0 far … 1 focus … >1 near). c = { x, y, z, fx, fy }: pan (px at the focus plane),
// zoom z, zoom centre (fx, fy). Far planes move and zoom less → parallax.
export function view(ctx, c, d, fn) {
  const z = Math.pow(c.z ?? 1, d), fx = c.fx ?? W / 2, fy = c.fy ?? H / 2;
  ctx.save(); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx - (c.x ?? 0) * d, -fy - (c.y ?? 0) * d); fn(z); ctx.restore();
}
export const viewPt = (c, d, x, y) => { const z = Math.pow(c.z ?? 1, d), fx = c.fx ?? W / 2, fy = c.fy ?? H / 2; return [fx + (x - fx - (c.x ?? 0) * d) * z, fy + (y - fy - (c.y ?? 0) * d) * z, z]; };
export const viewRect = (c, d, x, y, w, h) => { const p = viewPt(c, d, x, y), q = viewPt(c, d, x + w, y + h); return [p[0], p[1], q[0] - p[0], q[1] - p[1]]; };

// ======================================================================= THE DOORS (the film's clock: three doors + the new one)
// DOORS[i] = { n, name, col (its light), deep, sign } · i 0 THE WAY IN (gold, an arrow stepping in) · 1 THE JOB OPENING (steel, an empty
// dashed frame = a posting that never gets posted) · 2 THE WAY BACK (amber, a return arrow) · 3 A NEW DOOR (white-gold, an open wedge).
export const DOORS = [
  { n: 1, name: 'THE WAY IN', col: GOLD.lit, core: GOLD.core, deep: GOLD.shade, sign: 'in' },
  { n: 2, name: 'THE JOB OPENING', col: STEEL.base, core: STEEL.core, deep: STEEL.shade, sign: 'frame' },
  { n: 3, name: 'THE WAY BACK', col: AMBER.base, core: AMBER.core, deep: AMBER.shade, sign: 'back' },
  { n: 4, name: 'A NEW DOOR', col: P.core1, core: '#ffffff', deep: GOLD.base, sign: 'open' },
];
// doorSign(ctx, i, x, y, s, u, o): the sign of door i centred at (x, y), size s (line width ≈ s/9). u 0..1 draws it on. o { col, a }
export function doorSign(ctx, i, x, y, s, u = 1, o = {}) {
  if (u <= 0) return; const D = DOORS[i], col = o.col || D.col, e = sineIO(clamp(u)), lw = Math.max(2, s / 9);
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 3); ctx.translate(x, y); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const fw = s * .5, fh = s * .8;
  if (D.sign === 'in') {   // a door frame and an arrow stepping in over the threshold
    ctx.globalAlpha *= .55; ctx.strokeRect(-fw * .1, -fh / 2, fw, fh); ctx.globalAlpha /= .55;
    const ax = lerp(-s * .62, fw * .45, e); ctx.beginPath(); ctx.moveTo(-s * .62, 0); ctx.lineTo(ax, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ax - s * .16, -s * .16); ctx.lineTo(ax, 0); ctx.lineTo(ax - s * .16, s * .16); ctx.stroke();
  } else if (D.sign === 'frame') {   // an empty dashed frame: the posting that never gets posted
    ctx.setLineDash([s * .12, s * .1]); ctx.lineDashOffset = 0; const k = e;
    ctx.beginPath(); ctx.rect(-fw * .8, -fh / 2, fw * 1.6 * k, fh); ctx.stroke(); ctx.setLineDash([]);
  } else if (D.sign === 'back') {   // a return arrow: out, round, back in
    ctx.beginPath(); ctx.moveTo(s * .45, -s * .22); ctx.lineTo(-s * .1, -s * .22); ctx.arc(-s * .1, 0, s * .22, -Math.PI / 2, -Math.PI / 2 - Math.PI * e, true); ctx.stroke();
    if (e > .9) { const ex = -s * .1, ey = s * .22; ctx.beginPath(); ctx.moveTo(ex + s * .15, ey - s * .14); ctx.lineTo(ex + s * .02, ey); ctx.lineTo(ex + s * .15, ey + s * .14); ctx.stroke(); }
  } else {   // an open door: frame + a wedge of light falling out
    ctx.strokeRect(-fw / 2, -fh / 2, fw, fh); ctx.globalAlpha *= .6 * e; ctx.beginPath(); ctx.moveTo(-fw / 2, fh / 2); ctx.lineTo(fw / 2, fh / 2); ctx.lineTo(fw * 1.3, fh * .75); ctx.lineTo(-fw * 1.3, fh * .75); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

// doorLeaf(ctx, x, y, w, h, t, o): ONE glass office door standing on the ground, (x, y) = bottom left of the frame. The glass is lit from inside.
//   o { col (the light inside, default gold), lit 0..1 (light on), open 0..1 (the leaf swings inward on its left hinge: the opening widens
//   and light spills onto the ground), heavy 0..1 (thicker, darker frame: the door gets heavy), spill 0..1, frame (frame colour), a,
//   inside(ctx, x, y, w, h) (draws in the door's glass, already clipped), handle (true) }. Returns { rect: [x, y-h, w, h], gap: [x0, x1] }
export function doorLeaf(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; const col = o.col || GOLD.lit, lit = o.lit ?? 1, open = clamp(o.open ?? 0), heavy = clamp(o.heavy ?? 0);
  const fr = 10 + 14 * heavy, top = y - h, breath = 1 + .03 * Math.sin(t * .9 + x * .01);
  ctx.save(); ctx.globalAlpha *= a;
  // light spill on the ground in front (grows with lit and open)
  const sp = (o.spill ?? 1) * lit * (.35 + .65 * open);
  if (sp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y, 0, y + h * .42, [[0, rgba(mixHex(col, GOLD.base, .5), .3 * sp * breath)], [.6, rgba(mixHex(col, GOLD.shade, .4), .08 * sp)], [1, rgba(col, 0)]]);
    const gw = w * (.55 + .45 * open); ctx.beginPath(); ctx.moveTo(x + fr, y); ctx.lineTo(x + fr + gw, y); ctx.lineTo(x + w * 1.6 + gw * .4, y + h * .42); ctx.lineTo(x - w * .7, y + h * .42); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // the halo of the lit door
  if (lit > 0) halo(ctx, x + w / 2, top + h * .45, Math.max(w, h) * .62, .2 * lit, rgba(col, 1), mixHex(col, '#ffffff', .5));
  // the glass (inside light): the back of the room, a ceiling plane, a floor
  const gx = x + fr, gy = top + fr, gw = w - fr * 2, gh = h - fr * 2;
  ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
  ctx.fillStyle = lin(ctx, gx, gy, gx + gw, gy + gh, [[0, mixHex(NIGHT.b, mixHex(col, '#ffffff', .45), lit)], [.55, mixHex(NIGHT.b, col, lit * .95)], [1, mixHex(NIGHT.b, mixHex(col, GOLD.shade, .45), lit)]]); ctx.fillRect(gx, gy, gw, gh);
  ctx.fillStyle = rgba(mixHex(col, '#ffffff', .6), .35 * lit); ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.lineTo(gx + gw, gy + gh * .12); ctx.lineTo(gx + gw * .2, gy + gh * .2); ctx.closePath(); ctx.fill();   // ceiling
  ctx.fillStyle = rgba(mixHex(col, GOLD.shade, .5), .3 * lit); ctx.fillRect(gx, gy + gh * .86, gw, gh * .14);   // floor inside
  if (o.inside) o.inside(ctx, gx, gy, gw, gh);
  // the leaf: when it opens, the glass leaf narrows toward the hinge (left) and the gap on the right shows the room brighter
  // the leaf's darkening, its edge and the sheen cross-fade with how far the door is open (ok = 0 shut … 1 from open ≈ .25): no pop at open > 0
  const ok = sineIO(clamp(open * 4));
  if (open > 0) { const lw = gw * (1 - .78 * sineIO(open));
    ctx.fillStyle = rgba(mixHex(col, '#ffffff', .7), .22 * lit); ctx.fillRect(gx + lw, gy, gw - lw, gh);
    ctx.fillStyle = rgba(NIGHT.a, .28 * ok); ctx.fillRect(gx, gy, lw, gh); ctx.save(); ctx.globalAlpha *= ok; ctx.fillStyle = mixHex(NIGHT.c, NIGHT.a, heavy); ctx.fillRect(gx + lw - 6, gy, 6, gh); ctx.restore(); }
  if (ok < 1) { ctx.save(); ctx.globalAlpha *= 1 - ok; ctx.fillStyle = lin(ctx, gx, gy, gx + gw, gy, [[0, rgba('#ffffff', .05)], [.4, rgba('#ffffff', .11)], [.42, rgba('#ffffff', 0)], [1, rgba('#ffffff', .03)]]); ctx.fillRect(gx, gy, gw, gh); ctx.restore(); }   // a soft glass sheen
  ctx.restore();
  // the frame (dark metal), heavier when heavy
  ctx.fillStyle = mixHex(NIGHT.c, P.night0, .3 + .5 * heavy); ctx.beginPath(); ctx.rect(x, top, w, h); ctx.rect(gx, gy, gw, gh); ctx.fill('evenodd');
  ctx.fillStyle = rgba(mixHex(col, '#ffffff', .3), .25 * lit); ctx.fillRect(x, top, w, 2.5);   // light on the top edge
  if (o.handle !== false && open < .5) { ctx.save(); ctx.globalAlpha *= clamp((.5 - open) / .15); const hx = gx + gw * .1, hy = top + h * .45; ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.beginPath(); ctx.roundRect(hx - 5, hy - h * .09, 10, h * .18, 5); ctx.fill(); ctx.fillStyle = rgba(col, .35 * lit); ctx.fillRect(hx - 5, hy - h * .09, 2, h * .18); ctx.restore(); }
  ctx.restore();
  return { rect: [x, top, w, h], glass: [gx, gy, gw, gh] };
}

// ======================================================================= THE LEITBILD: the glass door at night (thumbnail A)
// A tall glass office door in a dark wall, lit gold from inside; behind the glass a machine sits at a desk (seated silhouette, its head a disc
// with a cyan ring); a small paper sign NOT HIRING on the glass; outside on the night ground, tiny, you in the yellow coat with a folder.
// glassDoor(ctx, t, o): full frame. o {
//   cam { x, y, z, fx, fy } · open 0..1 (the door swings open, light floods the street) · sign 0..1 (NOT HIRING visible; 0 = gone) ·
//   signTurn 0..1 (the sign is being turned by someone inside: 1 = shows its back) · machine 0..1 · inside 0..1 (light) ·
//   you { x, y, h, pose, look, walk, dir, a, folder (true), armR, lean } (you holding the door: place you at the opening and pose the arm
//   with armR / lean, as c09 / c10 do; there is no separate 'hold' switch) ·
//   guest 0..1 (a young figure steps in through the open door) · stars 0..1 · a }
// returns { door: [x, y, w, h] (screen, the glass), sign: [x, y, w, h], you: [x, y] (head), handle: [x, y] }
export const GD = { x: 1250, w: 500, top: 70, gy: 842, wall: 1040 };
export function glassDoor(ctx, t, o = {}) {
  const c = o.cam || {}, a = o.a ?? 1, open = clamp(o.open ?? 0), inside = o.inside ?? 1, res = {};
  ctx.save(); ctx.globalAlpha *= a;
  // the sky (far): night indigo, stars thin out toward the wall
  view(ctx, c, .15, () => {
    ctx.fillStyle = lin(ctx, 0, -300, 0, GD.gy, [[0, P.night0], [.55, P.night1], [1, mixHex(P.ind0, P.blue0, .35)]]); ctx.fillRect(-W, -H, W * 3, GD.gy + H);
    stars(ctx, 81, 110, t, [-300, -200, GD.wall + 200, 700], .55 * (o.stars ?? 1));
  });
  // the city far behind, very faint (d .35): a few low blocks, a handful of warm windows (life goes on)
  view(ctx, c, .35, () => {
    const r = prng(18); let x = -300;
    while (x < GD.wall + 100) { const w = 60 + r() * 110, h = 50 + r() * 150; ctx.fillStyle = mixHex(P.night1, P.ind0, .5 + r() * .4); ctx.fillRect(x, GD.gy - 40 - h, w, h + 40);
      for (let k = 0; k < 3; k++) if (r() < .5) { ctx.fillStyle = rgba(GOLD.lit, .18 + .12 * Math.sin(t * .4 + k + x)); ctx.fillRect(x + 10 + r() * (w - 24), GD.gy - 30 - r() * h, 8, 10); }
      x += w + 6 + r() * 30; }
  });
  // the wall of the building (d 1) with the door; one ground (d 1)
  view(ctx, c, 1, () => {
    // ground: one surface from the wall to the front, a lighter pavement slab toward the door
    ctx.fillStyle = lin(ctx, 0, GD.gy - 60, 0, H + 200, [[0, NIGHT.b], [.35, mixHex(NIGHT.a, P.night0, .3)], [1, P.night0]]); ctx.beginPath(); ctx.moveTo(-W, GD.gy - 50); ctx.lineTo(GD.wall, GD.gy - 4); ctx.lineTo(W * 2, GD.gy); ctx.lineTo(W * 2, H * 2); ctx.lineTo(-W, H * 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(P.blue0, .18); ctx.beginPath(); ctx.moveTo(-W, GD.gy - 50); ctx.lineTo(GD.wall, GD.gy - 4); ctx.lineTo(GD.wall, GD.gy + 2); ctx.lineTo(-W, GD.gy - 44); ctx.closePath(); ctx.fill();   // the kerb catches a little sky
    // the wall
    ctx.fillStyle = lin(ctx, GD.wall, 0, W + 200, 0, [[0, mixHex(P.ind1, P.blue0, .35)], [.12, P.ind0], [1, mixHex(P.night1, P.ind0, .4)]]); ctx.fillRect(GD.wall, -H, W * 2, GD.gy + H);
    ctx.fillStyle = rgba(P.blue0, .5); ctx.fillRect(GD.wall, -H, 6, GD.gy + H);   // the wall's lit edge
    // the door (the glass, the room inside, the machine at its desk)
    const dx = GD.x, dw = GD.w, dh = GD.gy - GD.top;
    const R = doorLeaf(ctx, dx, GD.gy, dw, dh, t, { col: GOLD.lit, lit: inside, open, spill: 1.25, inside: (cx, gx, gy, gw, gh) => {
      // the room: a back wall corner, a desk, the machine in its chair (thumbnail A)
      cx.fillStyle = rgba(GOLD.core, .35 * inside); cx.beginPath(); cx.moveTo(gx + gw * .62, gy); cx.lineTo(gx + gw * .62, gy + gh * .84); cx.lineTo(gx + gw, gy + gh * .9); cx.lineTo(gx + gw, gy); cx.closePath(); cx.fill();
      if ((o.machine ?? 1) > 0) seatedMachine(cx, gx + gw * .78, gy + gh * .9, gh * .52, t, { a: o.machine ?? 1, desk: gx + gw * .16 });
      if ((o.guest ?? 0) > 0) { const k = clamp(o.guest); cx.save(); cx.globalAlpha *= clamp(k * 3); person(cx, lerp(gx + gw * .95, gx + gw * .55, sineIO(k)), gy + gh * .96, gh * .5, { pose: 'walk', walk: t * 4.4, dir: -1, light: -1, long: false }); cx.restore(); }
    } });
    res.door = viewRect(c, 1, ...R.glass);
    // the sign on the glass: a cream paper sheet, slightly tilted, NOT HIRING (rebuilt, plain type)
    const sg = o.sign ?? 1, st = clamp(o.signTurn ?? 0);
    if (sg > 0) { const sx = dx + 56, sy = GD.top + 210, sw = 170, sh = 84, flip = Math.cos(Math.PI * st);
      ctx.save(); ctx.globalAlpha *= clamp(sg * 2); ctx.translate(sx + sw / 2, sy + sh / 2 + (1 - sg) * 30); ctx.rotate(-.035 + drift(t, .004, 2)); ctx.scale(Math.max(.02, Math.abs(flip)), 1);
      ctx.fillStyle = rgba(P.night0, .35); ctx.fillRect(-sw / 2 + 5, -sh / 2 + 7, sw, sh);
      ctx.fillStyle = flip >= 0 ? lin(ctx, 0, -sh / 2, 0, sh / 2, [[0, PAPER.lit], [1, PAPER.body]]) : PAPER.edge; ctx.fillRect(-sw / 2, -sh / 2, sw, sh);
      if (flip >= 0) { T(ctx, 'NOT', 0, -6, { size: 30, weight: 600, col: PAPER.ink, align: 'center', spacing: .18 }); T(ctx, 'HIRING', 0, 28, { size: 30, weight: 600, col: PAPER.ink, align: 'center', spacing: .18 }); }
      ctx.restore(); res.sign = viewRect(c, 1, sx, sy, sw, sh); }
    res.handle = viewPt(c, 1, R.glass[0] + R.glass[2] * .1, GD.top + dh * .45);
    // you, tiny, outside in the yellow coat (or holding the door from inside)
    const Y = o.you || {}; if ((Y.a ?? 1) > 0) {
      const ux = Y.x ?? 900, uy = Y.y ?? 930, uh = Y.h ?? 150;
      ctx.save(); ctx.globalAlpha *= Y.a ?? 1;
      const hands = du(ctx, ux, uy, uh, Y.walk != null ? { pose: 'walk', walk: Y.walk, dir: Y.dir ?? 1, light: 1, back: .5 } : { pose: Y.pose || (Y.folder === false ? 'stand' : 'hold'), look: Y.look ?? .35, dir: Y.dir ?? 1, light: 1, back: .55 + .3 * inside, armR: Y.armR, lean: Y.lean });
      if (Y.folder !== false && Y.walk == null && hands && hands.R) { const [hx, hy] = hands.R; ctx.save(); ctx.translate(hx, hy); ctx.rotate(.08); ctx.fillStyle = lin(ctx, -uh * .1, 0, uh * .1, 0, [[0, PAPER.edge], [1, PAPER.lit]]); ctx.fillRect(-uh * .02, -uh * .16, uh * .13, uh * .17); ctx.restore(); }
      ctx.restore(); res.you = viewPt(c, 1, ux, uy - uh);
    }
  });
  ctx.restore();
  return res;
}
// seatedMachine(ctx, x, y, h, t, o): the machine at its desk (inside the glass door, thumbnail A): an office chair (x, y = the chair's
// foot on the floor), a body in the chair facing left, arms to a laptop on the desk, its head a smooth disc with a cyan ring. Flat, a
// silhouette in the gold light; no face, no robot detail. o { a, desk (x of the desk's left end), typing (true) }
export function seatedMachine(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const s = h, sil = mixHex(GOLD.shade, NIGHT.c, .55), silLit = mixHex(GOLD.shade, GOLD.lit, .25);
  ctx.save(); ctx.globalAlpha *= a * .92;
  const deskY = y - s * .46, deskX0 = o.desk ?? x - s * 1.1, deskX1 = x - s * .18;
  // the desk: a flat top and one panel leg
  ctx.fillStyle = mixHex(sil, NIGHT.b, .25); ctx.fillRect(deskX0, deskY, deskX1 - deskX0, s * .05); ctx.fillRect(deskX0 + s * .06, deskY, s * .06, y - deskY);
  // the laptop: a tilted screen with a faint cyan glow
  const lx = deskX0 + (deskX1 - deskX0) * .55; ctx.fillStyle = sil; ctx.save(); ctx.translate(lx, deskY); ctx.rotate(-.32); ctx.fillRect(-s * .02, -s * .24, s * .03, s * .24); ctx.restore();
  ctx.fillRect(lx - s * .02, deskY - s * .015, s * .24, s * .018);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, lx + s * .04, deskY - s * .1, s * .22, [[0, rgba(CYAN.body, .18)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(lx - s * .3, deskY - s * .4, s * .6, s * .4); ctx.restore();
  // the chair: seat, back, a stem and a star foot
  ctx.fillStyle = mixHex(sil, NIGHT.a, .35); ctx.beginPath(); ctx.roundRect(x - s * .1, y - s * .5, s * .36, s * .07, s * .03); ctx.fill();
  ctx.beginPath(); ctx.roundRect(x + s * .16, y - s * .95, s * .12, s * .5, s * .05); ctx.fill();
  ctx.fillRect(x + s * .06, y - s * .44, s * .04, s * .36); ctx.fillRect(x - s * .1, y - s * .08, s * .38, s * .03);
  for (const fx of [-.1, .08, .26]) { ctx.beginPath(); ctx.arc(x + s * fx, y - s * .03, s * .025, 0, 7); ctx.fill(); }
  // the body: hips on the seat, a leaning torso, thighs forward, shins down, an arm to the keys
  const hip = [x + s * .1, y - s * .52], sh = [x - s * .02, y - s * 1.02], bob = Math.sin(t * 1.3) * s * .004;
  ctx.fillStyle = sil; ctx.strokeStyle = sil; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.lineWidth = s * .13; ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(hip[0] - s * .3, hip[1] + s * .02); ctx.lineTo(hip[0] - s * .32, y - s * .02); ctx.stroke();   // leg
  const tor = new Path2D(); tor.moveTo(hip[0] + s * .1, hip[1] + s * .02); tor.bezierCurveTo(hip[0] + s * .14, hip[1] - s * .25, sh[0] + s * .16, sh[1] + s * .08, sh[0] + s * .06, sh[1] - s * .02);
  tor.quadraticCurveTo(sh[0] - s * .06, sh[1] - s * .05, sh[0] - s * .14, sh[1] + s * .06); tor.bezierCurveTo(sh[0] - s * .16, sh[1] + s * .25, hip[0] - s * .14, hip[1] - s * .1, hip[0] - s * .12, hip[1] + s * .04); tor.closePath();
  ctx.fill(tor); ctx.fillStyle = rgba(silLit, .35); ctx.save(); ctx.clip(tor); ctx.fillRect(sh[0] + s * .02, sh[1] - s * .1, s * .2, s * .7); ctx.restore();
  const kx = lx + s * .1 + Math.sin(t * 7) * s * .006 * (o.typing === false ? 0 : 1), ky = deskY - s * .03;
  ctx.strokeStyle = sil; ctx.lineWidth = s * .075; ctx.beginPath(); ctx.moveTo(sh[0] - s * .06, sh[1] + s * .1); ctx.quadraticCurveTo(sh[0] - s * .16, sh[1] + s * .36, kx + s * .04, ky); ctx.stroke();   // arm
  // the head: a smooth disc with a cyan ring on its side (the machine is a circle, MOTION §5)
  const hx = sh[0] - s * .05, hy = sh[1] - s * .17 + bob, hr = s * .135;
  ctx.fillStyle = sil; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, 7); ctx.fill(); ctx.fillStyle = rgba(silLit, .4); ctx.beginPath(); ctx.arc(hx + hr * .25, hy - hr * .2, hr * .7, -1.2, .6); ctx.fill();
  ctx.strokeStyle = CYAN.body; ctx.lineWidth = s * .018; ctx.globalAlpha *= .85 + .15 * Math.sin(t * 1.7); ctx.beginPath(); ctx.ellipse(hx + hr * .38, hy + hr * .05, hr * .26, hr * .3, 0, 0, 7); ctx.stroke();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, hx + hr * .38, hy, hr * .7, [[0, rgba(CYAN.body, .35)], [1, rgba(CYAN.deep, 0)]]); ctx.beginPath(); ctx.arc(hx + hr * .38, hy, hr * .7, 0, 7); ctx.fill(); ctx.restore();
  ctx.restore();
}

// ======================================================================= THE STREET OF THREE DOORS (the film's clock in big)
// street(ctx, t, o): one long ground line, a long low façade, three tall doors spaced along it (numbered), each with its own light.
//   o { cam, lit: [l1, l2, l3] 0..1 (the door's colour light), open: [..] 0..1, heavy: [..] 0..1, shut: [..] 0..1 (dark, closed: the light
//   inside drops to a thin line), names: [..] 0..1 (name + sign under the door), nums (1), you { x, h, pose, walk, a } (on the ground), a }
// returns { doors: [[x, y, w, h] screen rects of the glass], gy }
export const STREET = { gy: 800, xs: [420, 960, 1500], w: 250, h: 420 };
export function street(ctx, t, o = {}) {
  const c = o.cam || {}, a = o.a ?? 1, res = { doors: [], gy: STREET.gy };
  ctx.save(); ctx.globalAlpha *= a;
  view(ctx, c, .2, () => { ctx.fillStyle = lin(ctx, 0, -300, 0, STREET.gy, [[0, P.night0], [.6, P.night1], [1, P.ind0]]); ctx.fillRect(-W, -H, W * 3, STREET.gy + H); stars(ctx, 33, 80, t, [-400, -200, W + 800, 300], .45); });
  view(ctx, c, 1, () => {
    const gy = STREET.gy;
    // the façade: one long low building across the whole street (ONE wall, ONE ground; REGELN §13.11)
    ctx.fillStyle = lin(ctx, 0, gy - 600, 0, gy, [[0, mixHex(P.ind0, P.night1, .4)], [1, P.ind1]]); ctx.fillRect(-W, gy - 560, W * 4, 560);
    ctx.fillStyle = rgba(P.blue0, .35); ctx.fillRect(-W, gy - 562, W * 4, 3);
    for (let k = -6; k < 16; k++) { ctx.fillStyle = rgba(P.night0, .22); ctx.fillRect(k * 270 + 135, gy - 560, 4, 560); }   // pilasters
    // ground
    ctx.fillStyle = lin(ctx, 0, gy, 0, H + 200, [[0, mixHex(NIGHT.a, P.blue0, .12)], [.4, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, gy, W * 4, H);
    ctx.fillStyle = rgba(P.blue0, .4); ctx.fillRect(-W, gy, W * 4, 2);
    STREET.xs.forEach((cx, i) => {
      const D = DOORS[i], li = (o.lit || [])[i] ?? 0, op = (o.open || [])[i] ?? 0, hv = (o.heavy || [])[i] ?? 0, sh = (o.shut || [])[i] ?? 0;
      const lit = clamp(.25 + .75 * li) * (1 - .82 * sh), x = cx - STREET.w / 2;
      const R = doorLeaf(ctx, x, gy, STREET.w, STREET.h, t, { col: li > 0 ? mixHex(GOLD.lit, D.col, clamp(li * 1.5)) : GOLD.lit, lit, open: op, heavy: hv, spill: .9 });
      res.doors.push(viewRect(c, 1, ...R.glass));
      if (o.nums !== 0) T(ctx, String(D.n), cx, gy - STREET.h - 34, { size: 46, serif: true, col: mixHex(INK.sub, D.col, li), align: 'center', glow: li > .5 });
      const nu = (o.names || [])[i] ?? 0;
      if (nu > 0) { doorSign(ctx, i, cx, gy + 62, 44, nu); caps(ctx, D.name, cx, gy + 128, nu, { size: 24, col: D.col, align: 'center', spacing: .2 }); }
    });
    const Y = o.you; if (Y && (Y.a ?? 1) > 0) { ctx.save(); ctx.globalAlpha *= Y.a ?? 1; du(ctx, Y.x, gy + 8, Y.h ?? 120, Y.walk != null ? { pose: 'walk', walk: Y.walk, dir: Y.dir ?? 1, light: 1, back: .4 } : { pose: Y.pose || 'stand', look: Y.look ?? .3, light: 1, back: .5, armR: Y.armR, lean: Y.lean }); ctx.restore(); }
  });
  ctx.restore();
  return res;
}

// doorIcon(ctx, x, y, h, i, st, t): a small flat door (the counter): (x, y) = bottom centre. st { lit 0..1, open 0..1, shut 0..1, heavy 0..1, a }
export function doorIcon(ctx, x, y, h, i, st = {}, t = 0) {
  const a = st.a ?? 1; if (a <= 0) return; const D = DOORS[i], w = h * .56, lit = st.lit ?? 0, open = st.open ?? 0, shut = st.shut ?? 0, heavy = st.heavy ?? 0;
  ctx.save(); ctx.globalAlpha *= a;
  const glow = lit * (1 - .8 * shut);
  ctx.fillStyle = mixHex(NIGHT.b, D.col, .25 + .7 * glow); ctx.fillRect(x - w / 2, y - h, w, h);
  if (open > 0) { ctx.fillStyle = rgba(D.core, .7 * glow); ctx.fillRect(x - w / 2 + w * (1 - .7 * open), y - h, w * .7 * open, h); ctx.fillStyle = rgba(D.col, .3 * glow); ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w * .9, y + h * .2); ctx.lineTo(x - w * .9, y + h * .2); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = mixHex(INK.sub, D.col, lit); ctx.lineWidth = 2 + 3 * heavy; ctx.strokeRect(x - w / 2, y - h, w, h);
  if (shut > 0) { ctx.fillStyle = rgba(P.night0, .55 * shut); ctx.fillRect(x - w / 2, y - h, w, h); ctx.fillStyle = rgba(D.col, .8 * shut); ctx.fillRect(x - w / 2, y - h * .5 - 1, w, 2); }
  ctx.restore();
}

// doorCounter(ctx, t, o): THE DOOR COUNTER, top right (x 1400–1840, y 40–150): three small doors 1 · 2 · 3 with numbers and a one-word state.
//   o { st: [{lit, open, shut, heavy, label}] × 3, cur (index of the door in focus, -1 none), u 0..1 (in), a }
export function doorCounter(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const st = o.st || [{}, {}, {}], cur = o.cur ?? -1;
  ctx.save(); ctx.globalAlpha *= rise(u) * (o.a ?? 1); ctx.translate(0, (1 - rise(u)) * -16);
  const x0 = 1468, gap = 132, y = 112;
  ctx.fillStyle = rgba(P.blue0, .5); ctx.fillRect(x0 - 50, y + 3, gap * 2 + 100, 2);
  for (let i = 0; i < 3; i++) {
    const x = x0 + i * gap, s = st[i] || {}, foc = i === cur ? 1 : 0;
    doorIcon(ctx, x, y, 54 + 8 * foc, i, { lit: s.lit ?? (foc ? 1 : .35), open: s.open, shut: s.shut, heavy: s.heavy }, t);
    T(ctx, String(i + 1), x - 26 - 4 * foc, y - 34, { size: 22, serif: true, col: foc ? DOORS[i].col : INK.sub, align: 'right' });
    if (s.label) caps(ctx, s.label, x, y + 30, 1, { size: 13, col: foc ? DOORS[i].col : INK.sub, align: 'center', spacing: .14 });
  }
  ctx.restore();
}

// chapterCard(ctx, t, i, u, o): the big chapter card: DOOR n OF 3 (serif), the door's sign big, the name in caps, a door outline around it.
//   i 0..2 = DOOR n OF 3 · i 3 = A NEW DOOR. u 0..1 in, o.out 0..1 (lifts away), o { x, y (centre), name (0..1, the name may come later) }
export function chapterCard(ctx, t, i, u, o = {}) {
  if (u <= 0) return; const D = DOORS[i], x = o.x ?? W / 2, y = o.y ?? 470, out = clamp(o.out ?? 0), e = expoOut(clamp(u)), nu = o.name ?? u;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (1 - out); ctx.translate(0, -60 * sineIO(out));
  // the door outline: a tall frame of light around the card
  const fw = 520, fh = 600, k = lerp(.86, 1, e);
  ctx.strokeStyle = rgba(D.col, .55); ctx.lineWidth = 3; ctx.strokeRect(x - fw / 2 * k, y - fh / 2 * k, fw * k, fh * k);
  halo(ctx, x, y - 40, 420, .16 * e, rgba(D.col, 1), D.core);
  doorSign(ctx, i, x, y - 120, 150, span(u, .2, 1));
  big(ctx, i < 3 ? `Door ${D.n} of 3` : 'A new door', x, y + 70, 96, span(u, .1, .9), { align: 'center' });
  if (i < 3) caps(ctx, D.name, x, y + 150, nu, { size: 30, col: D.col, align: 'center', spacing: .26 });
  ctx.restore();
}

// ======================================================================= people, desks, offices
export const you = (ctx, x, y, h, o = {}) => du(ctx, x, y, h, { pose: 'stand', look: .15, light: 1, back: .4, ...o });
export function others(ctx, t, x, y, n, h, o = {}) {
  const r = prng(o.seed ?? 5), gap = o.gap ?? h * .42;
  for (let i = 0; i < n; i++) { const hh = h * (.9 + r() * .16), xx = x + (i - (n - 1) / 2) * gap + (r() - .5) * gap * .3; person(ctx, xx, y + (r() - .5) * 6, hh, { pose: o.pose || 'stand', dir: r() < .5 ? 1 : -1, long: r() < .4, look: .1 + .05 * Math.sin(t * .6 + i), light: 1, armR: o.armR, ...(o.each ? o.each(i) : {}) }); }
}
// desk(ctx, x, y, w, t, o): a work desk seen from the front, (x, y) = centre of the floor line under it; a lamp, a screen.
//   o { who: null | 'person' | 'you' (stands behind the desk, the desk hides the legs: reads as seated), whoH, dir, lamp 0..1, screen 0..1,
//   screenFn(ctx, x, y, w, h) (draws on the screen), empty (true: a pulled-out chair, nobody), a, col (lamp light) }
// returns { lamp: [x, y], screen: [x, y, w, h], top: y of the desk top }
export function desk(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; const h = w * .36, top = y - h, lamp = o.lamp ?? 1, col = o.col || GOLD.lit, res = {};
  ctx.save(); ctx.globalAlpha *= a;
  if (lamp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x - w * .28, top - w * .1, w * .75, [[0, rgba(col, .28 * lamp)], [1, rgba(col, 0)]]); ctx.fillRect(x - w * 1.1, top - w * .9, w * 2.2, w * 1.4); ctx.restore(); }
  // the chair behind (empty: pulled out to the side)
  if (o.empty) { ctx.fillStyle = mixHex(NIGHT.c, P.night0, .2); ctx.beginPath(); ctx.roundRect(x + w * .3, top - w * .3, w * .16, w * .32, 6); ctx.fill(); ctx.fillRect(x + w * .28, top + h * .2, w * .22, w * .04); ctx.fillRect(x + w * .37, top + h * .24, w * .03, h * .7); }
  const who = o.who; if (who) { const hh = o.whoH ?? w * 1.05; (who === 'you' ? du : person)(ctx, x + w * .06, top + hh * .5, hh, { pose: 'stand', dir: o.dir ?? -1, look: o.look ?? -.15 + .04 * Math.sin(t * .8 + x), light: 1, back: .5, long: false }); }
  // the screen
  const sw = w * .42, sh = w * .26, sx = x - w * .02, sy = top - sh - w * .05, scr = o.screen ?? 1;
  ctx.fillStyle = NIGHT.a; ctx.fillRect(sx + sw * .45, top - w * .05, sw * .1, w * .05);
  ctx.fillStyle = mixHex(NIGHT.b, mixHex(CYAN.deep, GOLD.shade, .5), .5 * scr); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 4); ctx.fill();
  if (o.screenFn && scr > 0) { ctx.save(); ctx.beginPath(); ctx.rect(sx + 4, sy + 4, sw - 8, sh - 8); ctx.clip(); o.screenFn(ctx, sx + 4, sy + 4, sw - 8, sh - 8); ctx.restore(); }
  res.screen = [sx, sy, sw, sh];
  // the lamp: a thin arm and a shade, the bulb
  const lx = x - w * .4, ly = top; ctx.strokeStyle = mixHex(NIGHT.edge, GOLD.shade, .3); ctx.lineWidth = Math.max(2, w * .012); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + w * .05, ly - w * .22); ctx.lineTo(lx + w * .14, ly - w * .27); ctx.stroke();
  ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .4); ctx.beginPath(); ctx.moveTo(lx + w * .1, ly - w * .3); ctx.lineTo(lx + w * .2, ly - w * .24); ctx.lineTo(lx + w * .16, ly - w * .19); ctx.closePath(); ctx.fill();
  if (lamp > 0) { ctx.fillStyle = rgba(GOLD.core, lamp); ctx.beginPath(); ctx.arc(lx + w * .17, ly - w * .21, Math.max(2, w * .018), 0, 7); ctx.fill(); }
  res.lamp = [lx + w * .17, ly - w * .21];
  // the desk top and its front panel
  ctx.fillStyle = lin(ctx, 0, top, 0, y, [[0, mixHex(NIGHT.d, GOLD.shade, .25 * lamp)], [.08, NIGHT.c], [1, NIGHT.a]]); ctx.fillRect(x - w / 2, top, w, h);
  ctx.fillStyle = rgba(GOLD.lit, .3 * lamp); ctx.fillRect(x - w / 2, top, w, 2.5);
  res.top = top; ctx.restore(); return res;
}
// office(ctx, t, o): a flat cut-away office building at night: n floors × k desks (silhouettes at the lit desks), the ground floor with
//   the glass entrance door; outside on the street a row of small waiting figures. o { cam, floors (3), per (5), lit 0..1, door { lit, open },
//   queue 0..1 (the waiting figures), empty: (f, k) => true for an empty desk, who: (f, k) => 'you' for your desk, a }
// returns { door: [x, y, w, h] screen, floorY: [y of each floor line, top to bottom], desks: [[x, y]] }
export const OFFICE = { x: 520, w: 880, gy: 860, fh: 170, floors: 3 };
export function office(ctx, t, o = {}) {
  const c = o.cam || {}, a = o.a ?? 1, nF = o.floors ?? OFFICE.floors, per = o.per ?? 5, res = { floorY: [], desks: [] };
  ctx.save(); ctx.globalAlpha *= a;
  view(ctx, c, .2, () => { ctx.fillStyle = lin(ctx, 0, -400, 0, OFFICE.gy, [[0, P.night0], [1, P.ind0]]); ctx.fillRect(-W, -H, W * 3, OFFICE.gy + H); stars(ctx, 12, 70, t, [-300, -300, W + 600, 500], .45); });
  view(ctx, c, 1, () => {
    const X = OFFICE.x, Wd = OFFICE.w, gy = OFFICE.gy, fh = OFFICE.fh, top = gy - fh * (nF + 1);
    ctx.fillStyle = lin(ctx, 0, gy, 0, H + 300, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, gy, W * 3, H);
    ctx.fillStyle = rgba(P.blue0, .4); ctx.fillRect(-W, gy, W * 3, 2);
    // the building shell
    ctx.fillStyle = lin(ctx, X, 0, X + Wd, 0, [[0, P.ind1], [1, mixHex(P.night1, P.ind0, .5)]]); ctx.fillRect(X - 30, top - 30, Wd + 60, gy - top + 30);
    ctx.fillStyle = rgba(P.blue0, .5); ctx.fillRect(X - 30, top - 30, Wd + 60, 4);
    for (let f = 0; f < nF; f++) {   // the cut-away floors (top = f 0)
      const fy = top + (f + 1) * fh; res.floorY.push(fy);
      ctx.fillStyle = mixHex(NIGHT.b, GOLD.shade, .22 * (o.lit ?? 1)); ctx.fillRect(X, fy - fh + 10, Wd, fh - 10);
      ctx.fillStyle = rad(ctx, X + Wd / 2, fy - fh * .4, Wd * .6, [[0, rgba(GOLD.lit, .2 * (o.lit ?? 1))], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(X, fy - fh + 10, Wd, fh - 10);
      ctx.fillStyle = NIGHT.a; ctx.fillRect(X - 30, fy, Wd + 60, 10);
      for (let k = 0; k < per; k++) { const dx = X + Wd * (k + .5) / per, em = o.empty ? o.empty(f, k) : false, w2 = o.who ? o.who(f, k) : null;
        desk(ctx, dx, fy, Wd / per * .62, t, { who: em ? null : (w2 || 'person'), whoH: fh * .78, empty: em, lamp: em ? .35 : 1, dir: k % 2 ? -1 : 1 }); res.desks.push([dx, fy]); }
    }
    // the ground floor: lobby + the glass entrance door in the middle
    ctx.fillStyle = mixHex(NIGHT.b, P.ind1, .4); ctx.fillRect(X, gy - fh + 10, Wd, fh - 10);
    const dw = 150, dh = fh - 24, dX = X + Wd / 2 - dw / 2, D = o.door || {};
    const R = doorLeaf(ctx, dX, gy, dw, dh, t, { lit: D.lit ?? .8, open: D.open ?? 0, heavy: D.heavy ?? 0, spill: 1 });
    res.door = viewRect(c, 1, ...R.rect);
    // the queue outside: small upright figures waiting at the door, nobody goes in
    const q = o.queue ?? 0; for (let i = 0; i < 6 && q > 0; i++) { const k = clamp(q * 1.5 - i * .1); if (k <= 0) continue; ctx.save(); ctx.globalAlpha *= k; person(ctx, dX - 80 - i * 64, gy + 6, 96 + (i * 13) % 20, { pose: 'stand', dir: 1, look: .2 + .08 * Math.sin(t * .5 + i), light: 1, long: i % 3 === 1 }); ctx.restore(); }
  });
  ctx.restore();
  return res;
}

// ======================================================================= paper: application cards, memos, the news
// appCard(ctx, x, y, s, t, o): an application (a small cream card with a folded corner and three ink lines) centred at (x, y), width s.
//   o { rot, a, label (small caps on it, e.g. 'APPLICATION'), ghost (outline only), col }
export function appCard(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = s, h = s * .66;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  if (o.ghost) { ctx.strokeStyle = rgba(o.col || P.cream, .6); ctx.lineWidth = 2; ctx.setLineDash([8, 7]); ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.setLineDash([]); if (o.label) caps(ctx, o.label, 0, 8, 1, { size: Math.max(12, s * .15), col: rgba(o.col || P.cream, .7), align: 'center' }); ctx.restore(); return; }
  ctx.fillStyle = rgba(P.night0, .4); ctx.fillRect(-w / 2 + 4, -h / 2 + 6, w, h);
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2 - s * .14, -h / 2); ctx.lineTo(w / 2, -h / 2 + s * .14); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAPER.edge; ctx.beginPath(); ctx.moveTo(w / 2 - s * .14, -h / 2); ctx.lineTo(w / 2 - s * .14, -h / 2 + s * .14); ctx.lineTo(w / 2, -h / 2 + s * .14); ctx.closePath(); ctx.fill();
  if (o.label && s > 90) T(ctx, o.label, -w / 2 + s * .1, -h / 2 + s * .2, { size: s * .085, weight: 600, col: PAPER.ink2, spacing: .14 });
  ctx.fillStyle = rgba(PAPER.ink, .45); for (let i = 0; i < 3; i++) ctx.fillRect(-w / 2 + s * .1, -h / 2 + s * (.3 + i * .1), w * (i === 2 ? .4 : .72), Math.max(1.5, s * .025));
  ctx.restore();
}
// tvPlate(ctx, x, y, w, h, t, fn, o): a flat evening-news screen (no channel, no logo): a dark rounded plate, a thin lower bar with a
//   caps line, the picture drawn by fn(ctx, x, y, w, h) clipped inside. o { a, bar (text), dim 0..1 (the screen dims) }
export function tvPlate(ctx, x, y, w, h, t, fn, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 8, y + 14, w, h, 14); ctx.fill();
  ctx.fillStyle = rad(ctx, x + w / 2, y + h * .45, w * .7, [[0, '#24366f'], [1, '#0c1440']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.clip(); if (fn) fn(ctx, x, y, w, h);
  if (o.bar) { ctx.fillStyle = rgba(P.night0, .75); ctx.fillRect(x, y + h - 58, w, 58); ctx.fillStyle = rgba(STEEL.base, .9); ctx.fillRect(x, y + h - 58, 8, 58); T(ctx, o.bar, x + 28, y + h - 20, { size: 22, weight: 600, col: STEEL.lit, spacing: .16 }); }
  if ((o.dim ?? 0) > 0) { ctx.fillStyle = rgba(P.night0, .75 * o.dim); ctx.fillRect(x, y, w, h); }
  ctx.restore(); ctx.strokeStyle = rgba(STEEL.base, .4); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.stroke();
  ctx.restore();
}
// factoryGate(ctx, x, y, w, h, close, t): a flat factory gate silhouette on a ground line y: two pillars, a sawtooth roof behind, two gate
//   wings (bars) that swing in from the sides; close 0..1 (1 = shut). For H.03 they stop half-way.
export function factoryGate(ctx, x, y, w, h, close, t) {
  ctx.save(); const sil = mixHex(P.ind2, P.blue1, .35);
  ctx.fillStyle = mixHex(P.night1, P.ind0, .6); for (let i = 0; i < 4; i++) { const bx = x - w * .7 + i * w * .45; ctx.beginPath(); ctx.moveTo(bx, y - h * .55); ctx.lineTo(bx + w * .3, y - h * .95); ctx.lineTo(bx + w * .3, y - h * .55); ctx.closePath(); ctx.fill(); ctx.fillRect(bx, y - h * .55, w * .45, h * .55); }
  ctx.fillRect(x + w * .55, y - h * 1.35, w * .07, h * .8);   // a chimney
  ctx.fillStyle = sil; ctx.fillRect(x - w / 2 - 22, y - h * .62, 22, h * .62); ctx.fillRect(x + w / 2, y - h * .62, 22, h * .62);
  const k = sineIO(close), half = w / 2;
  for (const s of [-1, 1]) { const x0 = s < 0 ? x - half : x + half, len = half * k;
    ctx.strokeStyle = rgba(STEEL.base, .8); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, y - h * .5); ctx.lineTo(x0 - s * len, y - h * .5); ctx.moveTo(x0, y - 8); ctx.lineTo(x0 - s * len, y - 8); ctx.stroke();
    ctx.lineWidth = 3; for (let b = 1; b <= 6; b++) { const bx = x0 - s * len * b / 6; ctx.beginPath(); ctx.moveTo(bx, y - h * .5); ctx.lineTo(bx, y - 8); ctx.stroke(); } }
  ctx.restore();
}

// ======================================================================= number graphics (dataviz: one hue, direct labels, source line)
// bigNum(ctx, s, x, y, size, u, o): a hero number in serif (warm gold glow), rising; o { align, warm 0..1 }
export function bigNum(ctx, s, x, y, size, u, o = {}) { return big(ctx, [[s, o.warm ?? .6]], x, y, size, u, { align: o.align }); }
// monthTiles(ctx, t, o): a strip of month tiles (the 37 months OCT 2023 … OCT 2026, each "below the year before"). Shows the SIGN only, never
//   an invented height. o { x, y (top-left of the strip), n (37), tw (tile w), th, gap, fill 0..1 (how many tiles have appeared, left→right),
//   minus 0..1 (how many have turned to the gold minus), from: [year, month0] (2023, 9 = OCT), last 0..1 (the last tile opens with o.lastLabel),
//   years (true: year marks under the strip), a }. Returns { x1 (right end), tiles: [[x, y, w, h]] }
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
export function monthTiles(ctx, t, o = {}) {
  const n = o.n ?? 37, tw = o.tw ?? 38, th = o.th ?? 64, gap = o.gap ?? 6, x = o.x ?? 120, y = o.y ?? 420, fill = o.fill ?? 1, minus = o.minus ?? 1, a = o.a ?? 1, res = { tiles: [] };
  if (a <= 0) return res; const [y0, m0] = o.from || [2023, 9];
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const k = clamp(fill * n - i), m = clamp(minus * n - i); const xx = x + i * (tw + gap); res.tiles.push([xx, y, tw, th]); if (k <= 0) continue;
    const e = expoOut(k); ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.translate(xx + tw / 2, y + th / 2 + (1 - e) * 14);
    ctx.fillStyle = mixHex(NIGHT.c, GOLD.shade, .55 * m); ctx.beginPath(); ctx.roundRect(-tw / 2, -th / 2, tw, th, 4); ctx.fill();
    ctx.strokeStyle = rgba(mixHex(STEEL.lit, GOLD.lit, m), .5 + .3 * m); ctx.lineWidth = 1.5; ctx.stroke();   // rim: the empty months read before they turn
    ctx.fillStyle = rgba(GOLD.lit, .9 * m); ctx.fillRect(-tw * .28, -2, tw * .56 * sineIO(m), 4);   // the minus
    ctx.restore();
    const mi = (m0 + i) % 12, yr = y0 + Math.floor((m0 + i) / 12);
    if (o.years !== false && (mi === 0 || i === 0) && k > .5) { caps(ctx, String(yr), xx, y + th + 30, 1, { size: 16, col: INK.sub }); ctx.fillStyle = rgba(INK.sub, .5); ctx.fillRect(xx, y + th + 8, 1.5, 10); }
  }
  res.x1 = x + n * (tw + gap) - gap;
  ctx.restore(); return res;
}
// unitGrid(ctx, t, o): n small upright figure glyphs in a grid (a unit chart: 1 glyph = 1 %, or 1 unit); k of them lit in the hue.
//   o { x, y (top-left), n (100), cols (20), s (glyph height), gap, k (number lit, may be fractional for the build), col (lit hue), u 0..1 (in),
//   dim (others' alpha), order: 'row' | 'col', a }
export function unitGrid(ctx, t, o = {}) {
  const n = o.n ?? 100, cols = o.cols ?? 20, s = o.s ?? 34, gx = o.gap ?? s * 1.1, gyy = s * 1.35, u = o.u ?? 1, k = o.k ?? 0, col = o.col || GOLD.lit;
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols), cI = i % cols, x = (o.x ?? 200) + cI * gx, y = (o.y ?? 300) + r * gyy, ap = clamp(u * (n / 14) - (r + cI) * .07); if (ap <= 0) continue;
    const on = clamp(k - i), c = mixHex(mixHex(P.blue2, INK.sub, .3), col, on);
    ctx.save(); ctx.globalAlpha *= ap * (on > 0 ? 1 : (o.dim ?? .55)); ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(x, y - s * .78, s * .16, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - s * .22, y); ctx.lineTo(x - s * .2, y - s * .44); ctx.quadraticCurveTo(x - s * .19, y - s * .58, x, y - s * .59); ctx.quadraticCurveTo(x + s * .19, y - s * .58, x + s * .2, y - s * .44); ctx.lineTo(x + s * .22, y); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
// hbars(ctx, t, o): horizontal bars from a zero line (dataviz: one hue, thin, rounded data end, direct labels, no legend for one series).
//   o { x (zero line), y (first bar centre), max (value at full length), L (px for max), rows: [{ label, v, text, u 0..1 }], gap, th (bar
//   thickness 22), col, dir (1 right, -1 left: for negative changes), a, labelW }
export function hbars(ctx, t, o = {}) {
  const x = o.x ?? 700, y = o.y ?? 400, L = o.L ?? 800, th = o.th ?? 22, gap = o.gap ?? 96, col = o.col || GOLD.lit, dir = o.dir ?? 1;
  if ((o.a ?? 1) <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  const n = o.rows.length, z = clamp(Math.max(0, ...o.rows.map((r) => r.u ?? 1)) * 3);   // the zero line arrives with the first bar
  if (z > 0) { ctx.fillStyle = rgba(INK.sub, .5 * z); ctx.fillRect(x - 1, y - gap * .5, 2, gap * n); }
  o.rows.forEach((r, i) => {
    const yy = y + i * gap, u = r.u ?? 1; if (u <= 0) return; const len = L * Math.abs(r.v) / o.max * expoOut(u);
    caps(ctx, r.label, dir > 0 ? x - 24 : x + 24, yy + 8, clamp(u * 3), { size: 22, col: P.cream, align: dir > 0 ? 'right' : 'left' });
    ctx.fillStyle = mixHex(col, GOLD.shade, r.mute ? .7 : 0); ctx.beginPath(); if (dir > 0) ctx.roundRect(x + 2, yy - th / 2, Math.max(1, len), th, [0, 4, 4, 0]); else ctx.roundRect(x - 2 - len, yy - th / 2, Math.max(1, len), th, [4, 0, 0, 4]); ctx.fill();
    if (r.text) T(ctx, r.text, dir > 0 ? x + len + 22 : x - len - 22, yy + 14, { size: 40, serif: true, col: P.cream, align: dir > 0 ? 'left' : 'right', a: span(u, .5, 1) });
  });
  ctx.restore();
}
// band(ctx, x0, x1, y, t, o): a calm horizontal line of light (the flat number: unemployment, layoffs). o { u 0..1 drawn left→right, col,
//   w (line width), wave 0..1 (a dashed ghost wave above it that flattens as wave → 0), waveH, a }
export function band(ctx, x0, x1, y, t, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; const col = o.col || GOLD.lit, xe = lerp(x0, x1, sineIO(u));
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y - 40, 0, y + 40, [[0, rgba(col, 0)], [.5, rgba(col, .12)], [1, rgba(col, 0)]]); ctx.fillRect(x0, y - 40, xe - x0, 80); ctx.restore();
  ctx.strokeStyle = col; ctx.lineWidth = o.w ?? 3; ctx.lineCap = 'round'; ctx.beginPath(); for (let x = x0; x <= xe; x += 8) { const yy = y + Math.sin(x * .012 + t * .6) * .9; x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
  const wv = o.wave ?? 0; if (wv > 0) { const wh = (o.waveH ?? 220) * wv; ctx.strokeStyle = rgba(P.cream, .5 * clamp(wv * 1.4)); ctx.lineWidth = 2.5; ctx.setLineDash([10, 9]); ctx.lineDashOffset = -t * 14;
    ctx.beginPath(); for (let x = x0; x <= x1; x += 6) { const p = (x - x0) / (x1 - x0), env = Math.sin(Math.PI * clamp((p - .3) / .55)) ** 2, yy = y - wh * env * (1 + .08 * Math.sin(p * 30 + t)); x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); ctx.setLineDash([]); }
  ctx.restore();
}
// countGate(ctx, t, o): the counter that counts people, not doors (H.14, 3.33, E.02): a slim upright gate with a counter plate above; small
//   figures pass it from left to right (each one ticks the count); o.door 0..1 = a door outline glides through and does NOT tick.
//   o { x, y (ground), pass 0..1 (how far the line of figures has walked), door 0..1, label (plate caps), a }
export function countGate(ctx, t, o = {}) {
  const x = o.x ?? 960, y = o.y ?? 700, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const pass = o.pass ?? 0, N = 7; let passed = 0;
  ctx.fillStyle = rgba(P.blue0, .4); ctx.fillRect(x - 820, y, 1640, 2);
  for (let i = 0; i < N; i++) { const p = pass * (N + 2) - i, px = x - 640 + p * 260; if (px < x - 760 || px > x + 760) { if (px > x) passed++; continue; } if (px > x) passed++;
    person(ctx, px, y, 120, { pose: 'walk', walk: t * 4.6 + i * 1.7, dir: 1, light: 1, long: i % 3 === 1 }); }
  const dk = o.door ?? 0; if (dk > 0) { const dxp = lerp(x - 700, x + 560, sineIO(dk)), dh = 230, dw = 120; ctx.save(); ctx.globalAlpha *= clamp(dk * 4) * clamp((1 - dk) * 6 + .35);
    ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.setLineDash([12, 8]); ctx.strokeRect(dxp - dw / 2, y - dh, dw, dh); ctx.setLineDash([]); ctx.restore(); }
  // the gate and its plate
  ctx.fillStyle = mixHex(STEEL.deep, NIGHT.d, .3); ctx.fillRect(x - 8, y - 300, 16, 300); ctx.fillStyle = rgba(STEEL.base, .6); ctx.fillRect(x - 8, y - 300, 3, 300);
  const pw = 360, ph = 120; ctx.fillStyle = rgba(NIGHT.a, .92); ctx.beginPath(); ctx.roundRect(x - pw / 2, y - 300 - ph - 20, pw, ph, 12); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .6); ctx.lineWidth = 2; ctx.stroke();
  caps(ctx, o.label ?? 'UNEMPLOYMENT RATE', x, y - 300 - ph + 18, 1, { size: 18, col: STEEL.lit, align: 'center' });
  // no invented number: every person who passes adds one tally stroke (groups of five); the newest stroke flashes as it lands
  const tal = Math.max(0, passed), gw = 66, n5 = Math.ceil(tal / 5) || 1, tx0 = x - (n5 * gw - 18) / 2, ty = y - 300 - 82;
  for (let k = 0; k < tal; k++) { const g = Math.floor(k / 5), j = k % 5, gx = tx0 + g * gw, hot = k === tal - 1 ? clamp(1 - (pass * (N + 2) % 1) * 2) : 0;
    ctx.strokeStyle = mixHex(P.cream, GOLD.lit, hot); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath();
    if (j < 4) { ctx.moveTo(gx + j * 12, ty); ctx.lineTo(gx + j * 12, ty + 44); } else { ctx.moveTo(gx - 6, ty + 36); ctx.lineTo(gx + 44, ty + 8); } ctx.stroke(); }
  ctx.restore();
}
// plate(ctx, x, y, w, h, u, o): a rebuilt document plate on night blue (paper title, research note, survey): o { head (caps), title (serif),
//   lines: [caps lines], col (rule colour), a, rot }. Rises in with u. Returns [x, y, w, h].
export function plate(ctx, x, y, w, h, t, u, o = {}) {
  if (u <= 0) return [x, y, w, h]; const e = expoOut(clamp(u)), pad = 44;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 60); ctx.rotate((o.rot ?? 0) + drift(t, .002, 4)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(10, 16, w, h, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 8); ctx.fill();
  let yy = pad + 8; if (o.head) { T(ctx, o.head, pad, yy, { size: 17, weight: 600, col: PAPER.ink2, spacing: .16 }); yy += 18; ctx.fillStyle = rgba(o.col || PAPER.ink, .6); ctx.fillRect(pad, yy, w - pad * 2, 2); yy += 54; }
  if (o.title) for (const ln of wrap(o.title, o.titleSize ?? 48, w - pad * 2)) { T(ctx, ln, pad, yy, { size: o.titleSize ?? 48, serif: true, col: PAPER.ink }); yy += (o.titleSize ?? 48) * 1.12; }
  yy += 14; for (const ln of o.lines || []) { T(ctx, ln, pad, yy, { size: 17, weight: 600, col: PAPER.ink2, spacing: .12 }); yy += 30; }
  ctx.restore(); return [x, y, w, h];
}

// ======================================================================= carriers for this film (use in a shot's out: { k: 'fn', fn })
// revealFn(rect, o): B opens inside a rounded rect that grows from `rect` (an object of A: a door, a tile, a screen) to the full frame;
//   A stays underneath and drifts back a little. o { radius, pushA (A's zoom at the end, 1.06), edge (colour of the opening's rim) }
export const revealFn = (rect, o = {}) => (ctx, u, dA, dB, t) => {
  const e = quartIO(u), r = typeof rect === 'function' ? rect(t) : rect, x = lerp(r[0], -20, e), y = lerp(r[1], -20, e), w = lerp(r[2], W + 40, e), h = lerp(r[3], H + 40, e), z = lerp(1, o.pushA ?? 1.06, e);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); dA(ctx); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, (o.radius ?? 6) * (1 - e)); ctx.clip(); dB(ctx); ctx.restore();
  if (e < .97) { ctx.save(); ctx.strokeStyle = rgba(o.edge || GOLD.core, .8 * (1 - e)); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, h, (o.radius ?? 6) * (1 - e)); ctx.stroke(); ctx.restore(); }
};
// panFn(o): a camera pan that follows motion across the boundary: A slides out, B slides in from the other side (o.dir -1 = the camera
//   pans right, everything moves left), both drawn live; o.carrier(ctx, u, t) draws the travelling object on top (cut on action, not a wipe).
export const panFn = (o = {}) => (ctx, u, dA, dB, t) => {
  const e = quartIO(u), d = (o.dir ?? -1) * W;
  // each shot is clipped to its own frame (ground() fills 3× the frame and would otherwise cover the other shot)
  ctx.save(); ctx.translate(d * e, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(-d * (1 - e), 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.carrier) o.carrier(ctx, u, t);
};
