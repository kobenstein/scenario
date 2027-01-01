// Everything that part 4a (4.01 to 4.47) shows and that does not come from a library: Brenda and Brian in the snow, Georgena at the museum.
import {
  art, bk, blob, canvas, circlePts, clamp, dress, even, flatLook, form, H, halo, handShape, limb, lin, mix, mixHex, morph, orb, P, personF, personS, personT, prng, rgba, rrPts, s2, scaled, sh, soft, stage, trace, type, W, withUnit,
} from '../../../../bausatz/index.mjs';
import { makeThing, plateLight, space } from '../../../../bausatz/hands-solid.mjs';
import { hull } from '../../../../bausatz/hands-shape.mjs';
import { coatBody, coatCut, collar, halves, HIP, hoodBehind, neckline } from '../../../../bausatz/coat.mjs';
import { breath, headF, joint, legShape, shading, SHOE_SIDE, shoeFront } from '../../../../bausatz/person-parts.mjs';
import { seenFrom, sliceAt } from '../../../../bausatz/slices.mjs';
import { aim, hand, handAt, handPath, mixPose, POSE } from './hands.mjs';
import { towel } from './hands_cloth.mjs';
import { jacketOnHook } from './home_hall.mjs';
import { bell } from './home_rings.mjs';
import { SOFTWARE, WHO } from './look.mjs';
import { leafMap, paintLeaf } from './home_door.mjs';
import { ARM, chestDoor, giant, giantAt, pilot, pilotAt, pole, poleAt, thread, threadAt } from './robot.mjs';

const TAU = 2 * Math.PI;
export const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
// small outlines: a rounded rectangle, a dot, a line of one width, a ring
export const rr = (x, y, w, h, k = 6) => (q) => q.roundRect(x, y, w, h, k);
const dot = (x, y, r) => (q) => q.arc(x, y, r, 0, 7);
const stroke = (points, w) => limb(points, points.map(() => w));
const ring = (x, y, r, w) => (q) => { q.moveTo(x + r, y); q.arc(x, y, r, 0, TAU); q.moveTo(x + r - w, y); q.arc(x, y, r - w, 0, TAU, true); };
const all = () => box(-40, -40, W + 80, H + 80);
/** sh() in full colour that starts inside the picture: a strip over its start line closes the hairline between the solid and the grainy half */
const closed = (x0, y0, x1, y1, colour) => (ctx) => {
  sh(x0, y0, x1, y1, colour)(ctx);
  ctx.save();
  ctx.translate(x0, y0);
  ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
  ctx.fillStyle = colour;
  ctx.fillRect(-4, -4000, 7, 8000);
  ctx.restore();
};
/** Draws only inside an outline (points or path function) */
export const within = (ctx, outline, draw) => {
  ctx.save();
  ctx.beginPath();
  if (typeof outline === 'function') outline(ctx);
  else trace(ctx, outline);
  ctx.clip();
  draw(ctx);
  ctx.restore();
};
export const faded = (ctx, alpha, draw) => {
  if (alpha <= 0.002) return;
  ctx.save();
  ctx.globalAlpha *= Math.min(1, alpha);
  draw(ctx);
  ctx.restore();
};
export const veil = (ctx, colour, alpha) => { if (alpha > 0.002) { ctx.fillStyle = rgba(colour, clamp(alpha)); ctx.fillRect(-60, -60, W + 120, H + 120); } };
export const pointBetween = (a, b, u) => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
/** Draws a picture so that its point `from` lies at `at`, zoom times as big */
export const placed = (ctx, at, zoom, from, draw) => {
  ctx.save();
  ctx.translate(...at);
  ctx.scale(zoom, zoom);
  ctx.translate(-from[0], -from[1]);
  withUnit(zoom, () => draw(ctx));
  ctx.restore();
};
/** Everything light throws a shadow on: a flat dark shape laid over what is there */
const shadowOn = (ctx, path, colour = '#3e56a8', alpha = 0.5) => form(ctx, path, rgba(colour, alpha));

// ── the two wheelchairs. Other parts may use them too. ─────────────────────────────────────────────
/**
 * chairSide(ctx, x, y, h, options) and chairBack(ctx, x, y, h, options): somebody in a wheelchair, from the side (faces right) and from behind.
 * (x, y) = the ground under the chair, between its wheels · h = height of the person if she stood up, in px, so she fits everybody else in the picture
 * kind = 'brenda' (electric: broad base, big front wheels with spokes, joystick) | 'georgena' (electric and high: tall back with a rest for the head, her arms lie on broad pads)
 * who = one of WHO, sits in it · roll = px it has rolled, turns the wheels · flip = faces left (side view) · away, turn, nod = her head as in personS / personF · arms = 'desk' | 'down' | 'none'
 * wear(ctx) = what she has on her head, origin in the middle of her head, units of the body (1000 = h) · l, r, shade, light = as everywhere, light = colour of the lit edges
 * tone = other colours for the chair: { base, cushion } · rests false = without the arm rest (side view)
 * flat = one colour: a silhouette, for shadows · person false = the empty chair
 * busy(c, side) = from behind only: draws the arm of this side itself (units of the body, behind the back rest) and returns true, so that it does not lie on its rest as well
 * CHAIR gives the measures in shares of h: seat, eye height, wheel radius, half its length.
 */
export const CHAIR = {
  brenda: { lift: 78, wheel: 128, front: 92, rear: -176, caster: 52, back: -640, tall: 0, base: ['#39407f', '#cfdcff', '#171c4c'], cushion: ['#54407e', '#e6c9ff', '#261d4d'], metal: '#c9d2f2', cap: '#e8c05a', spokes: 9 },
  georgena: { lift: 96, wheel: 104, front: 20, rear: -196, caster: 58, back: -612, tall: 1, base: ['#254a5e', '#bfe9f2', '#0c2536'], cushion: ['#2f3f6e', '#c8dcff', '#141d42'], metal: '#b9d0dc', cap: '#8fd3d6', spokes: 6 },
};
const chairLook = (look, flat) => (flat ? flatLook(flat) : look);
/** A wheel seen from the side: rubber, rim, spokes that shine on the side of the light */
export function chairWheel(ctx, x, y, r, turn, kind = 'brenda', { flat = null, l = 1, light = '#fff6da', far = false } = {}) {
  const { metal, cap, spokes } = CHAIR[kind];
  if (flat) { form(ctx, (c) => c.arc(x, y, r, 0, 7), flat); return; }
  form(ctx, (c) => c.arc(x, y, r, 0, 7), far ? '#10143a' : '#1a1f52', !far && sh(x - r * 1.02, y - r * 0.7, x - r * 0.55, y - r * 0.3, light, 0.5 * l), !far && sh(x + r, y + r, x + r * 0.2, y + r * 0.3, '#090c2a', 0.8));
  form(ctx, (c) => c.arc(x, y, r * 0.79, 0, 7), far ? '#1a2050' : '#2c3474', orb(x - r * 0.3, y - r * 0.4, r * 0.9, '#5a68b8', 0.6 * l));
  if (far) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.lineCap = 'round';
  for (let i = 0; i < spokes; i++) {
    const a = turn + (i / spokes) * TAU;
    const glint = clamp(0.55 + 0.45 * Math.cos(a + 2.2));
    ctx.strokeStyle = mixHex('#7f89c4', mixHex(metal, light, 0.5), Math.round(glint * 12) / 12);
    ctx.lineWidth = r * 0.042;
    for (const off of [-0.09, 0.09]) { // two and two
      ctx.beginPath();
      ctx.moveTo(Math.cos(a + 3 * off) * r * 0.17, Math.sin(a + 3 * off) * r * 0.17);
      ctx.lineTo(Math.cos(a + off * 0.4) * r * 0.74, Math.sin(a + off * 0.4) * r * 0.74);
      ctx.stroke();
    }
  }
  ctx.restore();
  form(ctx, ring(x, y, r * 0.79, r * 0.08), metal, sh(x + r * 0.8, y + r * 0.6, x - r * 0.1, y - r * 0.1, '#5e6aa8', 0.9), sh(x - r * 0.8, y - r * 0.7, x - r * 0.3, y - r * 0.2, light, 0.9 * l));
  form(ctx, (c) => c.arc(x, y, r * 0.2, 0, 7), cap, sh(x + r * 0.2, y + r * 0.2, x - r * 0.05, y - r * 0.05, '#3a3560', 0.7), sh(x - r * 0.2, y - r * 0.2, x, y, light, 0.8 * l));
}
export function chairSide(ctx, x, y, h, { kind = 'brenda', who = WHO[kind], roll = 0, flip = false, turn = 1, nod = 0, away = 0, arms = 'desk', wear = null, scarf = null, t = 0, l = 1, r = 0.4, shade = 0.5, front = 0, light = '#fff6da', flat = null, person = true, lean = 0, tone = null, rests = true } = {}) {
  const C = { ...CHAIR[kind], ...tone };
  scaled(ctx, x, y, h / 1000, (c) => {
    const paint = (path, [base, lit, dark], ...steps) => form(c, path, flat ?? base, ...(flat ? [] : steps.map((s) => s(lit, dark))));
    const rr = (px, py, w, hh, k) => (q) => q.roundRect(px, py, w, hh, k);
    const angle = roll / (h / 1000) / C.wheel;
    const seat = -265 - C.lift;
    chairWheel(c, C.front + 26, -C.wheel + 4, C.wheel * 0.96, angle, kind, { flat, far: true });
    chairWheel(c, C.rear + 24, -C.caster, C.caster, 0, kind, { flat, far: true });
    // foot plate on its arm
    paint((q) => { q.moveTo(120, seat + 40); q.lineTo(158, seat + 40); q.lineTo(236, -96); q.lineTo(296, -92); q.lineTo(296, -70); q.lineTo(196, -70); q.closePath(); }, C.base, (lit) => sh(300, -90, 190, -200, lit, 0.45 * r));
    // the back, a little inclined
    const top = C.back - C.lift;
    paint((q) => { q.moveTo(-184, seat + 20); q.quadraticCurveTo(-214, mix(top, seat, 0.55), -188, top + 24); q.quadraticCurveTo(-180, top, -156, top + 2); q.quadraticCurveTo(-122, top + 4, -118, top + 40); q.quadraticCurveTo(-134, mix(top, seat, 0.55), -92, seat + 20); q.closePath(); }, C.cushion, (lit) => sh(-210, 0, -150, 0, lit, 0.75 * l), (lit, dark) => sh(-90, 0, -150, 0, dark, 0.7));
    if (C.tall) {
      paint(rr(-168, top - 60, 24, 90, 10), C.base);
      paint(rr(-170, top - 116, 74, 78, 30), C.cushion, (lit) => sh(-172, 0, -128, 0, lit, 0.7 * l), (lit, dark) => sh(-80, 0, -120, 0, dark, 0.6));
    }
    // seat
    paint(rr(-176, seat - 4, 336, 56, 24), C.cushion, (lit) => sh(0, seat - 12, 0, seat + 22, lit, 0.35), (lit, dark) => sh(0, seat + 60, 0, seat + 18, dark, 0.9));
    if (person) personS(c, 0, -C.lift, 1000, { t, sit: 1, look: chairLook(who.look, flat), hair: who.hair, turn, nod, away, arms, l, r, shade, front, lean });
    // motor and frame
    paint((q) => blob(q, [[-206, seat + 62], [-60, seat + 48], [118, seat + 50], [134, -196], [96, -150], [-150, -120], [-214, -150]], { k: 0.45 }), C.base, (lit) => sh(-230, -300, -130, -240, lit, 0.7 * l), (lit, dark) => sh(0, -90, 0, -220, dark, 0.75));
    if (!flat) form(c, rr(-150, seat + 92, 120, 12, 6), rgba(C.base[1], 0.5));
    // arm rest over the thigh, on its post, with the stick
    const rest = -590 - C.lift + 214 + (C.tall ? 6 : 0) + 24;
    if (rests) {
    paint(rr(18, rest + 18, 26, seat - rest + 34, 10), C.base, (lit) => sh(10, 0, 34, 0, lit, 0.5 * l));
    paint(rr(-60, rest, C.tall ? 330 : 262, 30, 15), C.cushion, (lit) => sh(0, rest - 4, 0, rest + 18, lit, 0.8), (lit, dark) => sh(0, rest + 34, 0, rest + 12, dark, 0.8));
    if (!C.tall) {
      paint(rr(186, rest - 14, 54, 26, 9), C.base, (lit) => sh(0, rest - 20, 0, rest, lit, 0.6));
      paint((q) => { q.moveTo(208, rest - 12); q.lineTo(204, rest - 38); q.lineTo(222, rest - 38); q.lineTo(218, rest - 12); }, C.base);
      form(c, (q) => q.arc(213, rest - 42, 12, 0, 7), flat ?? '#141a44');
    }
    }
    chairWheel(c, C.front, -C.wheel, C.wheel, angle, kind, { flat, l, light });
    chairWheel(c, C.rear, -C.caster, C.caster, roll / (h / 1000) / C.caster, kind, { flat, l, light });
    if (person && wear) { c.save(); c.translate(-22, -922 - C.lift + 214); c.rotate(-0.1); wear(c); c.restore(); }
    if (person && scarf) { c.save(); c.translate(-36, -800 - C.lift + 214); scarf(c); c.restore(); }
  }, 0, flip);
}
export function chairBack(ctx, x, y, h, { kind = 'brenda', who = WHO[kind], roll = 0, turn = 0, nod = 0, away = 1, flat = null, wear = kind === 'georgena' ? tousled(flat) : null, scarf = null, t = 0, l = 1, r = 1, shade = 0.55, light = '#fff6da', person = true, busy = null } = {}) {
  const C = CHAIR[kind];
  scaled(ctx, x, y, h / 1000, (c) => {
    const paint = (path, [base, lit, dark], ...steps) => form(c, path, flat ?? base, ...(flat ? [] : steps.map((s) => s(lit, dark))));
    const rr = (px, py, w, hh, k) => (q) => q.roundRect(px, py, w, hh, k);
    const seat = -265 - C.lift;
    const edge = (side, x0, x1, strength = 0.8) => (lit) => sh(side * x0, 0, side * x1, 0, lit, strength * (side < 0 ? l : r));
    for (const side of [-1, 1]) { // the big front wheels, edge on
      paint(rr(side * 196 - 27, -2 * C.wheel, 54, 2 * C.wheel, 24), ['#1a1f52', '#dfe6ff', '#090c2a'], edge(side, 232, 196, 0.55), (lit, dark) => sh(0, 0, 0, -C.wheel, dark, 0.8));
      if (!flat) for (let i = 0; i < 9; i++) { // tread
        const a = ((((i / 9) * Math.PI + roll / (h / 1000) / C.wheel) % Math.PI) + Math.PI) % Math.PI;
        if (a > 0.4 && a < 2.74) form(c, box(side * 196 - 24, -C.wheel - C.wheel * 0.97 * Math.cos(a) - 3, 48, 7 * Math.sin(a) + 1), '#0a0e30');
      }
    }
    if (person) {
      const arm = ({ side }) => { // her sleeves lie on the rests
        const [coat, lit, dark] = chairLook(who.look, flat).coat;
        form(c, limb([[side * 96, -768 - C.lift + 214], [side * 168, -620 - C.lift + 214], [side * 176, -560 - C.lift + 214]], [47, 45, 40]), coat, ...(flat ? [] : [sh(side * 60, 0, side * 150, 0, dark, 0.7), sh(side * 224, 0, side * 172, 0, lit, side < 0 ? l : r)]));
      };
      personF(c, 0, -C.lift, 1000, { t, sit: 1, back: 1, arms: 'none', look: chairLook(who.look, flat), hair: who.hair, turn, nod, away, l, r, shade });
      for (const side of [-1, 1]) if (!busy || !busy(c, side)) arm({ side });
    }
    if (person && wear) { c.save(); c.translate(turn * 6, -922 - C.lift + 214); wear(c); c.restore(); }
    if (person && scarf) { c.save(); c.translate(0, -806 - C.lift + 214); scarf(c); c.restore(); }
    // arm rests, seen from their end
    const rest = -548 - C.lift + 214;
    for (const side of [-1, 1]) {
      paint(rr(side * 180 - 15, rest + 10, 30, 190, 10), C.base, edge(side, 200, 172, 0.7));
      paint(rr(side * 180 - 34, rest - 6, 68, 34, 15), C.cushion, (lit) => sh(0, rest - 12, 0, rest + 12, lit, 0.7), (lit, dark) => sh(0, rest + 34, 0, rest + 10, dark, 0.8));
    }
    // motor
    paint((q) => blob(q, [[-150, seat + 60], [150, seat + 60], [168, -170], [140, -84], [-140, -84], [-168, -170]], { k: 0.45 }), C.base, edge(-1, 182, 110), edge(1, 182, 110), (lit, dark) => sh(0, -70, 0, -210, dark, 0.75));
    if (!flat) {
      for (const [i, w] of [92, 92, 92].entries()) form(c, rr(-w / 2, -224 + i * 24, w, 9, 4), '#0f1438');
      for (const side of [-1, 1]) form(c, (q) => q.arc(side * 116, -214, 9, 0, 7), '#ffcf7a');
    }
    // back rest
    const top = C.back - C.lift;
    const wide = C.tall ? 128 : 122;
    for (const side of [-1, 1]) paint(rr(side * (wide - 14) - 9, top + 14, 18, seat - top, 8), C.base, edge(side, wide + 4, wide - 20, 0.9));
    paint((q) => blob(q, C.tall
      ? [[-wide * 0.8, top + 22], [0, top], [wide * 0.8, top + 22], [wide, top + 130], [wide * 0.9, seat - 60], [wide * 0.96, seat + 62], [-wide * 0.96, seat + 62], [-wide * 0.9, seat - 60], [-wide, top + 130]]
      : [[-wide * 0.86, top + 16], [0, top + 4], [wide * 0.86, top + 16], [wide, top + 70], [wide, seat - 30], [wide * 0.86, seat + 60], [0, seat + 70], [-wide * 0.86, seat + 60], [-wide, seat - 30], [-wide, top + 70]], { k: 0.75 }), C.cushion,
    edge(-1, wide + 6, wide - 62), edge(1, wide + 6, wide - 62), (lit) => sh(0, top - 10, 0, top + 70, lit, 0.4), (lit, dark) => sh(0, seat + 80, 0, seat - 130, dark, 0.8));
    if (!flat) form(c, rr(-wide * 0.62, top + 92, wide * 1.24, 7, 3), rgba(C.cushion[2], 0.8));
    if (!flat && C.tall) form(c, rr(-wide * 0.6, top + 210, wide * 1.2, 7, 3), rgba(C.cushion[2], 0.8));
    if (C.tall) {
      paint(rr(-11, top - 60, 22, 88, 7), ['#2b3566', '#a9b8ee', '#141a44'], (lit) => sh(-16, 0, -2, 0, lit, 0.8), (lit, dark) => sh(16, 0, 2, 0, dark, 0.7));
      paint(rr(-78, top - 98, 156, 68, 30), C.cushion, edge(-1, 90, 40), edge(1, 90, 40), (lit) => sh(0, top - 104, 0, top - 68, lit, 0.5));
    } else {
      for (const side of [-1, 1]) paint(rr(side * 104 - 14, top - 8, 28, 40, 12), ['#141a44', '#9fb0f0', '#0a0e30'], edge(side, 120, 98, 0.8));
    }
    // the small rear wheels are nearest to us
    for (const side of [-1, 1]) paint(rr(side * 118 - 17, -2 * C.caster, 34, 2 * C.caster, 15), ['#1a1f52', '#dfe6ff', '#090c2a'], edge(side, 140, 112, 0.7), (lit, dark) => sh(0, 4, 0, -C.caster, dark, 0.8));
  });
}
/** Georgena's short grey hair from behind, a little ruffled: wear for chairBack(). It goes down behind the rest of her head, its strands come from one whirl */
export const tousled = (flat = null) => (c) => {
  const hair = flat ?? '#8b859c';
  const strand = (points, w, colour, ...steps) => form(c, limb(points, w), flat ?? colour, ...(flat ? [] : steps));
  form(c, (q) => blob(q, [[-56, 30], [-70, -8], [-71, -44], [-56, -82], [-26, -104], [8, -110], [40, -99], [63, -72], [72, -36], [69, -4], [56, 30], [0, 36]], { k: 0.9 }), hair, ...(flat ? [] : [sh(-90, -90, -22, -46, '#f6f4fc', 0.85), sh(96, 10, 30, -34, '#4d486d', 0.85)]));
  for (const [x0, y0, x1, y1, x2, y2] of [[-50, -70, -68, -62, -80, -40], [-58, -36, -71, -24, -79, -2], [-54, -8, -66, 6, -71, 27], [50, -72, 67, -60, 78, -40], [58, -38, 71, -24, 78, -3], [54, -8, 66, 6, 70, 27], [-8, -94, 2, -108, 16, -116]]) strand([[x0, y0], [x1, y1], [x2, y2]], y2 < -100 ? [8, 6, 1] : [13, 10, 1.2], x2 < 0 ? '#928ca4' : '#7d7793'); // tufts break the outline
  if (flat) return;
  for (const [x1, y1, x2, y2, tone] of [[-34, -86, -58, -30, '#c9c4d8'], [-20, -70, -44, 0, '#a9a3bb'], [-8, -62, -22, 16, '#bdb8cd'], [4, -58, 2, 26, '#7a7492'], [18, -64, 24, 14, '#a39db6'], [32, -74, 46, 0, '#6f6988'], [42, -88, 62, -30, '#8f89a4'], [-44, -84, -66, -46, '#d6d1e2'], [-10, -92, -40, -88, '#cfcadd'], [20, -92, 46, -84, '#a39db6']]) {
    strand([[8, -80], [(x1 + 8) / 2, (y1 - 80) / 2 - 4], [x1, y1], [(x1 + x2) / 2 + (x2 < 8 ? -5 : 5), (y1 + y2) / 2], [x2, y2]], [2, 4, 5.5, 5, 1.5], tone);
  }
};
/** The same hair from the front: it frames her face and hides her ears. Origin = middle of the head */
const tousledFront = (flat = null) => (c) => {
  const [hair, lit, dark] = ['#8b859c', '#f6f4fc', '#565074'];
  const strand = (points, w, colour) => form(c, limb(points, w), flat ?? colour);
  // the mass of it with a hole for the face, and a few fine ends that break its outline
  for (const [x0, y0, x1, y1, x2, y2] of [[-56, -76, -68, -70, -80, -58], [-64, -44, -74, -36, -83, -22], [-62, -8, -70, 4, -78, 20], [56, -78, 67, -70, 77, -57], [64, -44, 74, -35, 82, -20], [60, -8, 69, 4, 76, 21], [-14, -102, -2, -112, 14, -117], [-44, -90, -48, -99, -46, -108], [34, -98, 46, -104, 57, -105]]) strand([[x0, y0], [x1, y1], [x2, y2]], [9, 6, 0.8], x2 < 0 ? '#a49eb6' : '#7d7793');
  form(c, (q) => blob(q, [[-50, 26], [-66, 24], [-73, -6], [-74, -44], [-60, -82], [-30, -105], [8, -111], [42, -101], [66, -74], [74, -38], [71, -4], [63, 24], [49, 26], [45, 6], [42, -18], [30, -34], [6, -42], [-18, -36], [-35, -26], [-43, -10], [-46, 8]], { k: 0.85 }), flat ?? hair, ...(flat ? [] : [sh(-94, -80, -30, -40, lit, 0.85), sh(98, -10, 40, -30, dark, 0.8)]));
  if (flat) return;
  for (const [x1, y1, x2, y2, tone] of [[-30, -88, -40, -26, '#c9c4d8'], [-16, -78, -24, -30, '#b9b3ca'], [0, -72, -4, -34, '#a29cb5'], [18, -76, 16, -36, '#8f89a4'], [34, -82, 34, -26, '#776f90'], [-46, -78, -62, -20, '#d6d1e2'], [-54, -46, -62, 14, '#bdb8cd'], [48, -78, 62, -20, '#7f7896'], [56, -46, 62, 14, '#6b6486']]) {
    strand([[6, -94], [(x1 + 6) / 2, (y1 - 94) / 2 - 3], [x1, y1], [(x1 + x2) / 2 + (x2 < 0 ? -4 : 4), (y1 + y2) / 2], [x2, y2]], [2, 4, 6, 5.5, 1.6], tone);
  }
};
/** A knitted cap with a bobble, origin = middle of the head as in `wear` */
export const cap = (colours = ['#7fa5ee', '#f2f7ff', '#3d56a8'], flat = null) => (c) => {
  const [base, lit, dark] = colours;
  form(c, (q) => q.arc(0, -100, 25, 0, 7), flat ?? lit, ...(flat ? [] : [orb(6, -92, 26, base, 0.7)]));
  form(c, (q) => blob(q, [[-60, -14], [-62, -48], [-38, -84], [0, -94], [38, -84], [62, -48], [60, -14], [0, -6]], { k: 0.8 }), flat ?? base, ...(flat ? [] : [sh(-68, -40, -28, -30, lit, 0.7), sh(70, -20, 14, -30, dark, 0.7)]));
  form(c, (q) => q.roundRect(-66, -30, 132, 32, 14), flat ?? lit, ...(flat ? [] : [sh(72, 0, 0, -10, base, 0.8)]));
};
/** A scarf round her neck, origin = the neck. blow 0..1 = its end flies out behind her (to the left) */
export const scarf = (t, blow = 0, flat = null, colours = ['#f3e2bc', '#fffaf0', '#b59a86']) => (c) => {
  const [base, lit, dark] = colours;
  const end = Array.from({ length: 5 }, (_, i) => { const u = i / 4; return [mix(-34 - 6 * u, -40 - 250 * u, blow), mix(10 + 150 * u, 10 - 40 * u + 26 * Math.sin(9 * t - 4 * u) * u, blow)]; });
  form(c, limb(end, [24, 27, 29], 20), flat ?? base, ...(flat ? [] : [sh(-90, 0, -30, 20, lit, 0.5), sh(0, 170, 0, 40, dark, 0.6 * (1 - blow))]));
  form(c, (q) => blob(q, [[-66, -22], [0, -34], [66, -22], [72, 8], [40, 30], [-40, 30], [-72, 8]], { k: 0.7 }), flat ?? base, ...(flat ? [] : [sh(-76, 0, -30, 0, lit, 0.7), sh(0, 36, 0, 0, dark, 0.6)]));
};

// ── snow, light and shadow: what every picture here is made of ─────────────────────────────────────
export const SNOW = { base: '#e3e9fb', lit: '#fffdf2', shade: '#9fb2ea', deep: '#6f86cf', ink: '#2c3a86' };
const PLUM = WHO.brenda.look;
const [sheet, sheetCtx] = canvas(W / 2, H / 2);
/** Draws flat things as one: where they overlap they do not get darker. For shadows that move. */
export const asOne = (ctx, alpha, draw) => {
  if (alpha <= 0.002) return;
  const m = ctx.getTransform();
  sheetCtx.reset();
  sheetCtx.setTransform(m.a / 2, m.b / 2, m.c / 2, m.d / 2, m.e / 2, m.f / 2);
  draw(sheetCtx);
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.drawImage(sheet, 0, 0);
  ctx.restore();
};
const [glassPage, glassCtx] = canvas(W, H);
/** Like asOne, but in full sharpness: a picture in the picture that is pale or cut as one. cut(c) works on the finished page, e.g. with a mask */
export const onOnePage = (ctx, alpha, draw, cut = null) => {
  if (alpha <= 0.002) return;
  const m = ctx.getTransform();
  glassCtx.reset();
  glassCtx.setTransform(m);
  draw(glassCtx);
  if (cut) { glassCtx.save(); cut(glassCtx); glassCtx.restore(); }
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(glassPage, 0, 0);
  ctx.restore();
};
/** Lays a figure on the ground as its own shadow: (x, y) = its feet, long = length per height, skew = to the right per height. draw(c) paints it flat with its feet at 0, 0 */
const cast = (ctx, x, y, { long = 0.5, skew = 0, a = 0.5 }, draw) => {
  asOne(ctx, a, (c) => {
    c.translate(x, y);
    c.transform(1, 0, -skew, -long, 0, 0);
    draw(c);
  });
};
export const castOn = cast;
export { thread };
/** Falling snow, lit by the sun. n flakes, size in px, wind = px per second */
export function snowfall(ctx, t, { n = 60, size = 7, wind = 40, fall = 70, seed = 4, a = 0.9, colour = '#ffffff', area = [0, 0, W, H] } = {}) {
  const r = prng(seed);
  const [x0, y0, w, h] = area;
  ctx.save();
  for (let i = 0; i < n; i++) {
    const [px, py, near, phase] = [r(), r(), 0.35 + 0.65 * r() ** 2, 7 * r()];
    const x = x0 + ((((px * w + wind * near * t + 18 * Math.sin(0.9 * t + phase)) % w) + w) % w);
    const y = y0 + ((((py * h + fall * near * t) % h) + h) % h);
    ctx.fillStyle = rgba(colour, a * (0.45 + 0.55 * near));
    ctx.beginPath();
    ctx.arc(x, y, size * near, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}
/** A window with one cross, seen from outside. glow 0..1 = the light behind it, colour = of that light */
function sash(ctx, x, y, w, h, { glow = 0, colour = '#ffd987', frame = '#fbfcff', bar = 0.07, pane = '#a9bcf0' } = {}) {
  const b = w * bar;
  form(ctx, box(x - w / 2 - 2 * b, y - h / 2 - 2 * b, w + 4 * b, h + 4 * b), frame, sh(x + w * 0.7, 0, x, 0, SNOW.shade, 0.7));
  form(ctx, box(x - w / 2, y - h / 2, w, h), mixHex(pane, colour, Math.round(glow * 16) / 16), glow > 0.3 ? sh(x, y + h * 0.7, x, y - h * 0.2, '#ffb95e', 0.55 * glow) : sh(x - w * 0.5, y - h * 0.6, x + w * 0.2, y + h * 0.1, '#dfe8ff', 0.8), glow <= 0.3 && sh(x + w * 0.6, y + h * 0.6, x, y, '#6f86cf', 0.6));
  ctx.fillStyle = frame;
  ctx.fillRect(x - b / 2, y - h / 2, b, h);
  ctx.fillRect(x - w / 2, y - b / 2, w, b);
}
/** A young fir under snow, foot at (x, y) */
function fir(ctx, x, y, h, { tone = ['#7d93d8', '#ffffff', '#566cba'] } = {}) {
  const [base, lit, dark] = tone;
  for (let i = 0; i < 4; i++) {
    const [top, low, half] = [y - h + i * h * 0.19, y - h * (0.56 - i * 0.18), h * (0.13 + i * 0.065)];
    form(ctx, (c) => { c.moveTo(x, top); c.quadraticCurveTo(x + half * 0.4, mix(top, low, 0.6), x + half, low); c.quadraticCurveTo(x, low + h * 0.05, x - half, low); c.quadraticCurveTo(x - half * 0.4, mix(top, low, 0.6), x, top); }, base, sh(x - half, low, x + half * 0.3, low - h * 0.06, lit, 0.95), sh(x + half, low, x, low - h * 0.05, dark, 0.7));
  }
}

// ── 4.01: a white house in New Hampshire, one warm window ──────────────────────────────────────────
export const HOUSE = { x: 1180, y: 430, w: 90, h: 110 };
/** The big bare tree at the left edge and its branches: also used flat, as the shadow it throws */
const treeLimbs = [
  [[[96, 1130], [104, 760], [86, 420], [120, 80], [110, -80]], [86, 68, 58, 44, 38]],
  [[[100, 470], [230, 330], [370, 250], [520, 90], [600, -40]], [34, 27, 21, 14, 9]],
  [[[320, 276], [440, 268], [560, 210]], [15, 10, 4]],
  [[[100, 250], [10, 150], [-60, 110]], [30, 22, 16]],
  [[[430, 180], [440, 90], [410, 0]], [12, 8, 4]],
];
function bareTree(ctx, flat = null) {
  for (const [points, widths] of treeLimbs) {
    const path = limb(points, widths);
    form(ctx, path, flat ?? '#4b579f', ...(flat ? [] : [sh(20, 0, 110, 60, '#cfdcff', 0.85), sh(210, 0, 110, 0, '#262f70', 0.8)]));
  }
  if (flat) return;
  for (const [points, w] of [[[[196, 336], [300, 254], [372, 218], [470, 118]], 15], [[[330, 258], [440, 252], [540, 206]], 9]]) form(ctx, limb(points, [w * 0.5, w, w, w * 0.4]), '#fffdf4');
}
/** The house front with its porch. sun 0..1 = how much of the shadows is there */
function whiteHouse(ctx, t, sun) {
  const [left, right, base, eave] = [760, 1660, 716, 262];
  form(ctx, box(1400, -70, 74, 260), '#c3b7dc', sh(1390, 0, 1440, 0, '#fff4e2', 0.9), sh(1480, 0, 1440, 0, '#7c7fc4', 0.8)); // chimney
  const wall = [[left, base], [left, eave], [1210, 34], [right, eave], [right, base]];
  form(ctx, wall, '#eff3fe', sh(left - 60, 200, 1280, 320, SNOW.lit, 0.9), sh(right + 40, 800, 1240, 420, '#a9bbf0', 0.95));
  within(ctx, wall, (c) => {
    c.fillStyle = rgba('#8ea3df', 0.42);
    for (let y = 60; y < base; y += 24) c.fillRect(left, y, right - left, 3);
    shadowOn(c, [[left - 10, eave + 6], [1210, 40], [right + 10, eave + 6], [right + 10, eave + 52], [1210, 92], [left - 10, eave + 52]], '#6f86cf', 0.5 * sun);
    faded(c, 0.5 * sun, () => c.drawImage(art('s4a tree shadow', W, H, (q) => { q.translate(700, 146); q.transform(1.02, 0.1, 0, 0.92, 0, 0); bareTree(q, '#5a71c4'); }), 0, 0)); // the tree on the wall
  });
  // the roof edges carry snow
  form(ctx, [[left - 58, eave + 34], [left - 70, eave - 4], [1210, -46], [right + 70, eave - 4], [right + 58, eave + 34], [1210, 34]], '#fbfcff', sh(right + 60, 300, 1210, 60, SNOW.shade, 0.9), sh(1210, -60, 1150, 60, '#ffffff', 0.4));
  form(ctx, [[left - 58, eave + 34], [left - 46, eave + 50], [1210, 52], [right + 46, eave + 50], [right + 58, eave + 34], [1210, 34]], '#8093d6');
  for (const [x, y, w, h] of [[930, 430, 90, 110], [930, 610, 90, 120], [1180, 612, 90, 120]]) {
    sash(ctx, x, y, w, h);
    form(ctx, box(x - w / 2 - 14, y + h / 2 + 6, w + 28, 12), '#ffffff');
    shadowOn(ctx, [[x + w / 2 + 6, y - h / 2 - 10], [x + w / 2 + 26, y - h / 2 + 14], [x + w / 2 + 26, y + h / 2 + 30], [x + w / 2 + 6, y + h / 2 + 8]], SNOW.deep, 0.4 * sun);
  }
  // door with a small roof, and a ramp that nobody has walked on
  form(ctx, box(1402, 486, 134, 230), '#5f78c9', sh(1390, 0, 1460, 0, '#b8c9fb', 0.7), sh(1540, 700, 1440, 600, '#37468f', 0.8));
  form(ctx, box(1424, 512, 90, 70), '#cfdcff', sh(1420, 510, 1490, 570, '#ffffff', 0.9));
  form(ctx, (c) => c.arc(1418, 612, 6, 0, 7), '#ffe9b0');
  form(ctx, [[1372, 482], [1384, 440], [1554, 440], [1574, 482]], '#fbfcff', sh(1590, 0, 1440, 0, SNOW.shade, 0.8));
  shadowOn(ctx, [[1386, 482], [1574, 482], [1610, 540], [1430, 512]], '#4a5fb4', 0.45 * sun);
  form(ctx, [[1390, 700], [1550, 700], [1376, 790], [1090, 790]], '#f6f8ff', sh(1080, 790, 1330, 740, SNOW.lit, 0.9), sh(1560, 720, 1380, 760, SNOW.shade, 0.7));
  form(ctx, [[1550, 700], [1564, 716], [1390, 806], [1376, 790]], '#8ea3df');
  for (let i = 0; i < 6; i++) { // its rail
    const u = i / 5;
    const [px, py] = [mix(1392, 1096, u), mix(702, 792, u)];
    form(ctx, box(px - 4, py - 74, 8, 78), '#fbfcff', sh(px + 8, 0, px - 2, 0, SNOW.deep, 0.8));
  }
  form(ctx, [[1386, 618], [1398, 618], [1100, 712], [1088, 712]], '#ffffff');
}
/** A snow plough, small and far away; (x, y) = the road under it */
function plough(ctx, x, y, t) {
  scaled(ctx, x, y, 1, (c) => {
    for (let i = 0; i < 16; i++) { // what it throws up
      const age = (t * 1.7 + i / 16) % 1;
      form(c, (q) => q.arc(64 - 110 * age + 8 * Math.sin(9 * i), -14 - 78 * Math.sin(Math.PI * age) * (0.6 + 0.4 * Math.sin(5 * i)), 5 + 13 * age, 0, 7), rgba('#ffffff', 0.95 * (1 - age)));
    }
    form(c, box(-66, -50, 74, 38), '#4f93ad', sh(-70, -50, -30, -30, '#d9f6fb', 0.8), sh(10, -10, -30, -30, '#255a75', 0.7));
    form(c, (q) => { q.moveTo(8, -12); q.lineTo(8, -62); q.lineTo(38, -62); q.lineTo(50, -38); q.lineTo(50, -12); }, '#62aac0', sh(0, -60, 40, -30, '#e6fbff', 0.7));
    form(c, [[14, -56], [35, -56], [44, -38], [14, -38]], '#5b70c4');
    form(c, (q) => { q.moveTo(58, -36); q.quadraticCurveTo(50, -16, 64, 2); q.lineTo(74, 2); q.quadraticCurveTo(62, -16, 68, -36); }, '#8fa5e6');
    for (const px of [-44, -14, 32]) form(c, (q) => q.arc(px, -8, 11, 0, 7), '#232c6b');
    const flash = 0.5 + 0.5 * Math.sin(11 * t);
    halo(c, 20, -68, 34, '#ffb84d', 0.7 * flash);
    form(c, box(14, -70, 12, 8), '#ffd27a');
  });
}
/** Letters stamped into the snow, in perspective; (x, y) = left end of the baseline */
function stampedInSnow(ctx, text, x, y, { size = 150, a = 1, sp = 14 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.transform(1, 0, -0.32, 0.56, 0, 0);
  const put = (dx, dy, color, alpha) => type(ctx, text, dx, dy, { size, font: 'sans', weight: 800, sp, color, a: a * alpha });
  put(7, 7, '#ffffff', 1);
  put(-3, -4, '#33479c', 0.9);
  put(0, 0, '#526ac4', 1);
  put(4, 5, '#6f88da', 0.9);
  ctx.restore();
}
/**
 * 4.01. white 1..0 = everything is overexposed, only the window is there; warm = light in the window
 */
export function houseInSnow(ctx, t, { white = 0, warm = 1, ploughAt = 0 } = {}) {
  const sun = 1 - white;
  form(ctx, all(), '#cfe0fc', sh(-200, 120, 1500, 420, '#fff3d6', 0.9), sh(1900, -200, 1300, 260, '#a9c4f6', 0.8));
  halo(ctx, -40, 380, 700, '#fff6dc', 0.9);
  form(ctx, (c) => { c.moveTo(-60, 640); c.bezierCurveTo(200, 470, 420, 520, 640, 590); c.bezierCurveTo(1100, 460, 1500, 520, 2000, 560); c.lineTo(2000, 800); c.lineTo(-60, 800); }, '#c0d0f7', sh(-60, 500, 700, 640, '#fff8e6', 0.9), sh(1980, 700, 1300, 600, '#93a9e4', 0.7));
  const r = prng(31);
  for (let i = 0; i < 17; i++) fir(ctx, 190 + i * 36 + 14 * r(), 646 + 22 * r(), 60 + 60 * r(), { tone: ['#8fa5e4', '#ffffff', '#6a80cb'] });
  for (let i = 0; i < 8; i++) fir(ctx, 1690 + i * 40, 690 + 12 * r(), 130 + 90 * r());
  whiteHouse(ctx, t, sun);
  // the ground: road, bank, field
  form(ctx, (c) => { c.moveTo(-60, 668); c.bezierCurveTo(400, 690, 700, 716, 1010, 716); c.lineTo(1700, 716); c.lineTo(1990, 700); c.lineTo(1990, 1140); c.lineTo(-60, 1140); }, SNOW.base, sh(-60, 760, 1000, 860, SNOW.lit, 0.95), sh(1990, 1100, 1100, 860, SNOW.shade, 0.7));
  form(ctx, (c) => { c.moveTo(-60, 700); c.bezierCurveTo(360, 712, 660, 748, 980, 806); c.lineTo(900, 822); c.bezierCurveTo(620, 768, 340, 744, -60, 740); }, '#b7c7f2', sh(-60, 700, 500, 760, '#dfe8ff', 0.7), sh(980, 820, 640, 760, '#8297da', 0.7));
  form(ctx, [[1390, 700], [1550, 700], [1376, 790], [1090, 790]], '#f6f8ff', sh(1080, 790, 1330, 740, SNOW.lit, 0.9), sh(1560, 720, 1380, 760, SNOW.shade, 0.7));
  shadowOn(ctx, [[1660, 716], [2000, 742], [2000, 860], [1376, 792], [1560, 712]], SNOW.deep, 0.42 * sun); // the house throws its own to the right
  plough(ctx, mix(-90, 560, ploughAt), mix(712, 742, ploughAt), t);
  form(ctx, (c) => { c.moveTo(-60, 830); c.bezierCurveTo(300, 760, 700, 838, 1100, 826); c.bezierCurveTo(1500, 812, 1700, 880, 1990, 850); c.lineTo(1990, 1140); c.lineTo(-60, 1140); }, SNOW.base, sh(0, 740, 260, 1000, SNOW.lit, 0.9), sh(1990, 1140, 900, 930, SNOW.shade, 0.75), sh(700, 1160, 700, 960, '#b9c8f3', 0.6));
  faded(ctx, 0.62 * sun, () => { // the tree's shadow crosses the whole field
    form(ctx, (c) => { c.moveTo(80, 1140); c.bezierCurveTo(400, 1010, 900, 930, 1990, 902); c.lineTo(1990, 936); c.bezierCurveTo(1000, 970, 520, 1060, 330, 1140); }, '#8297da');
    form(ctx, (c) => { c.moveTo(760, 968); c.bezierCurveTo(1100, 900, 1300, 862, 1500, 848); c.lineTo(1506, 854); c.bezierCurveTo(1310, 876, 1130, 920, 850, 962); }, '#8297da');
  });
  stampedInSnow(ctx, 'NEW HAMPSHIRE', 330, 844, { size: 128, a: sun });
  bareTree(ctx);
  snowfall(ctx, t, { n: 90, size: 7 });
  veil(ctx, '#fdfdff', white);
  halo(ctx, HOUSE.x, HOUSE.y, 260, '#ffd58a', 0.55 * warm);
  sash(ctx, HOUSE.x, HOUSE.y, HOUSE.w, HOUSE.h, { glow: warm });
  form(ctx, box(HOUSE.x - 60, HOUSE.y + 61, 120, 12), mixHex('#ffffff', '#fff0c8', 0.6));
}

// ── 4.02: Brenda and Brian at their big window, seen from behind ───────────────────────────────────
export const BIG = { x: 960, y: 372, w: 1300, h: 760, bar: 34 };
/** What they look at: a field nobody has walked on, a path, a door far away */
function fieldOutside(ctx, t) {
  const at = (n) => BIG.y + n;
  form(ctx, all(), '#dbe8ff', sh(1700, -160, 900, 200, '#a7c2f8', 0.8), orb(742, at(-90), 640, '#fff8e4', 1));
  orb(742, at(-90), 74, '#ffffff', 1)(ctx);
  form(ctx, (c) => { c.moveTo(200, at(40)); c.bezierCurveTo(480, at(-70), 760, at(-14), 1000, at(16)); c.bezierCurveTo(1250, at(-60), 1500, at(-34), 1760, at(10)); c.lineTo(1760, 1080); c.lineTo(200, 1080); }, '#c3d2f8', sh(740, at(-60), 760, at(120), '#fff6df', 0.8));
  const r = prng(9);
  for (let i = 0; i < 26; i++) fir(ctx, 300 + i * 52 + 26 * r(), at(44 + 14 * r()), 60 + 70 * r(), { tone: ['#96abe8', '#fffdf4', '#7188d2'] });
  form(ctx, (c) => { c.moveTo(200, at(44)); c.quadraticCurveTo(900, at(24), 1760, at(50)); c.lineTo(1760, 1080); c.lineTo(200, 1080); }, '#e8eefd', sh(742, at(20), 742, at(330), '#fffdf0', 0.95), sh(1760, at(330), 1300, at(120), SNOW.shade, 0.6));
  // the far door and the path to it
  form(ctx, box(1236, at(-70), 170, 122), '#f8faff', sh(1200, 0, 1330, 0, SNOW.lit, 0.9), sh(1430, 0, 1320, 0, SNOW.shade, 0.9));
  form(ctx, [[1212, at(-62)], [1321, at(-138)], [1430, at(-62)]], '#ffffff', sh(1440, at(-60), 1320, at(-110), SNOW.shade, 0.8));
  form(ctx, box(1300, at(-26), 44, 78), '#5f78c9');
  form(ctx, (c) => { c.moveTo(1302, at(52)); c.bezierCurveTo(1290, at(120), 980, at(130), 1010, at(220)); c.bezierCurveTo(1030, at(300), 860, at(330), 760, at(420)); c.lineTo(1180, at(420)); c.bezierCurveTo(1240, at(320), 1230, at(280), 1190, at(220)); c.bezierCurveTo(1150, at(150), 1350, at(126), 1342, at(52)); }, '#f9fbff', sh(700, at(300), 1100, at(200), '#ffffff', 0.9), sh(1260, at(380), 1010, at(280), '#b3c3f3', 0.85));
  for (const [x, y, h] of [[470, 190, 210], [560, 250, 120], [1530, 230, 250]]) {
    shadowOn(ctx, [[x - h * 0.1, at(y)], [x + h * 0.1, at(y)], [x + (x - 742) * 0.5 + h * 0.2, at(y + 170)], [x + (x - 742) * 0.5 - h * 0.2, at(y + 170)]], SNOW.shade, 0.7);
    fir(ctx, x, at(y), h, { tone: ['#7d93d8', '#fffdf4', '#566cba'] });
  }
  snowfall(ctx, t, { n: 70, size: 6, wind: 24, area: [300, 0, 1320, 800] });
}
/**
 * 4.02 (also the end of the way in through the window). names = [brenda, brian] 0..1 their names on the glass · hand 0..1 = his hand lies on her chair · glow = the light in the window it comes from
 */
export function atTheWindow(ctx, t, { names = [1, 1], hand: laid = 1, glow = 0, turn = [0, 0], frame = null, part = null } = {}) {
  if (part !== 'people') theWindow(ctx, t, { names, glow, frame });
  if (part !== 'window') theTwo(ctx, t, { laid, turn });
}
function theWindow(ctx, t, { names, glow, frame }) {
  const [left, right, top, low] = [BIG.x - BIG.w / 2, BIG.x + BIG.w / 2, BIG.y - BIG.h / 2, BIG.y + BIG.h / 2];
  const dim = mixHex('#8d9fe0', '#ffffff', frame ?? 0);
  // the room: wall in shade, everything the window reaches is light
  form(ctx, all(), '#a9b6ea', sh(-60, 200, 340, 330, '#7486d0', 0.8), sh(1980, 200, 1600, 330, '#7486d0', 0.8));
  halo(ctx, BIG.x, BIG.y, 1120, '#fff2cf', 0.5);
  within(ctx, box(left, top, BIG.w, BIG.h), (c) => {
    fieldOutside(c, t);
    veil(c, '#ffd987', glow);
  });
  const floor = 800;
  form(ctx, box(-40, floor, W + 80, 320), '#8c9ddd', sh(-40, 1100, 620, 940, '#5e70bf', 0.8), sh(1960, 1100, 1300, 940, '#5e70bf', 0.8));
  form(ctx, box(-40, floor - 26, W + 80, 26), '#efe6e0', sh(0, 0, 460, 0, '#7f90d4', 1), sh(1920, 0, 1460, 0, '#7f90d4', 1)); // the skirting lies in the shade at both ends
  form(ctx, [[left + 40, floor], [right - 40, floor], [right + 420, 1120], [left - 420, 1120]], '#e9ebfb', sh(960, floor - 20, 960, 1100, '#fff8e2', 0.95), sh(120, 1080, 640, 960, '#b2c0f2', 0.7), sh(1800, 1080, 1280, 960, '#b2c0f2', 0.7)); // light on the floor
  form(ctx, [[BIG.x - 18, floor], [BIG.x + 18, floor], [BIG.x + 52, 1120], [BIG.x - 52, 1120]], '#93a5e2');
  // frame, sill and curtains
  const b = BIG.bar;
  for (const [x, y, w, h] of [[left - b, top - b, b, BIG.h + 2 * b], [right, top - b, b, BIG.h + 2 * b], [BIG.x - b / 2, top, b, BIG.h], [left, BIG.y - 150 - b / 2, BIG.w, b]]) form(ctx, box(x, y, w, h), dim, sh(x + (x < BIG.x ? w : 0), 0, x + (x < BIG.x ? 0 : w), 0, '#fff6dc', 0.55));
  form(ctx, box(left - 90, low, BIG.w + 180, 40), '#cfd8f8', sh(0, low - 6, 0, low + 30, '#fffaf0', 0.95));
  form(ctx, box(left - 90, low + 40, BIG.w + 180, 12), '#6d7fcb');
  for (const side of [-1, 1]) {
    const x = side < 0 ? left - 30 : right + 30;
    form(ctx, (c) => { c.moveTo(x + side * 170, -40); c.lineTo(x - side * 70, -40); c.bezierCurveTo(x - side * (40 + 8 * Math.sin(t)), 260, x - side * 20, 460, x + side * 40, 560); c.bezierCurveTo(x + side * 20, 700, x - side * 10, 780, x + side * 10, 834); c.lineTo(x + side * 180, 834); }, '#dfe5fb', sh(x - side * 80, 0, x + side * 30, 0, '#fffaea', 0.9), sh(x + side * 190, 0, x + side * 60, 0, '#7687d0', 0.85));
  }
  // their names stand on the glass
  type(ctx, 'BRENDA MARQUIS', 640, 142, { size: 74, font: 'serif', color: SNOW.ink, align: 'center', a: names[0] });
  type(ctx, 'BRIAN', 1284, 142, { size: 74, font: 'serif', color: SNOW.ink, align: 'center', a: names[1] });
}
/** Brenda and Brian from behind, and their shadows towards us */
function theTwo(ctx, t, { laid, turn }) {
  const [bx, by, bh] = [700, 962, 900];
  const [mx, my, mh] = [1080, 950, 860];
  ctx.drawImage(art('s4a shadows of the two', W, H, (q) => {
    cast(q, bx, by, { long: 0.5, skew: -0.12, a: 0.62 }, (c) => chairBack(c, 0, 0, bh, { flat: '#5668bb', wear: cap(undefined, '#5668bb') }));
    cast(q, mx, my, { long: 0.55, skew: 0.3, a: 0.62 }, (c) => personF(c, 0, 0, mh, { back: 1, look: flatLook('#5668bb'), hair: 'short' }));
  }), 0, 0);
  personF(ctx, mx, my, mh, { t, back: 1, away: 1, look: WHO.brian.look, hair: 'short', arms: 'none', turn: turn[1], l: 1, r: 0.5, shade: 0.6 });
  const [coat, lit, dark] = WHO.brian.look.coat;
  const f = mh / 1000;
  form(ctx, limb([[mx + 104 * f, my - 768 * f], [mx + 142 * f, my - 610 * f], [mx + 140 * f, my - 450 * f]], [46 * f, 40 * f, 30 * f]), coat, sh(mx + 190 * f, 0, mx + 130 * f, 0, lit, 0.7), sh(mx + 60 * f, 0, mx + 120 * f, 0, dark, 0.7));
  form(ctx, (c) => c.ellipse(mx + 141 * f, my - 418 * f, 24 * f, 34 * f, 0, 0, 7), WHO.brian.look.skin[0], sh(mx + 170 * f, 0, mx + 136 * f, 0, '#ffe2c0', 0.7));
  chairBack(ctx, bx, by, bh, { t, kind: 'brenda', turn: turn[0], l: 0.7, r: 1 });
  const handle = [bx + 104 * 0.9, by - 726 * 0.9 + 2];
  const rest = [mx - 142 * f, my - 440 * f];
  const reach = pointBetween(rest, handle, laid);
  const elbow = pointBetween([mx - 150 * f, my - 600 * f], [mx - 196 * f, my - 628 * f], laid);
  form(ctx, limb([[mx - 104 * f, my - 768 * f], elbow, reach], [46 * f, 41 * f, 30 * f]), coat, sh(mx - 420 * f, my - 740 * f, mx - 170 * f, my - 650 * f, lit, 0.9), sh(mx - 60 * f, my - 560 * f, mx - 140 * f, my - 640 * f, dark, 0.7));
  form(ctx, (c) => c.ellipse(reach[0] - 8, reach[1] - 2, 32, 22, -0.25, 0, 7), WHO.brian.look.skin[0], sh(reach[0] - 40, reach[1] - 20, reach[0], reach[1], '#ffe2c0', 0.8));
}

// ── 4.03 to 4.05: 112 paper hours on the window sill ───────────────────────────────────────────────
const DAYS = 7;
const PER_DAY = 16;
const SILL_SUN = [1.6, 1.5, 6.4]; // where the sun stands behind the sill, in metres of the stage
const dawnTo = (u) => mixHex(mixHex('#eaa57c', '#d3dcfa', Math.round(clamp(u * 2.3) * 16) / 16), '#8d79d4', Math.round(clamp(u * 2.3 - 1.2) * 16) / 16);
/** One paper helper: a figure cut from card, arms a little open, feet at 0, 0, 100 high */
const cutOut = (c, colour, ...steps) => form(c, (q) => {
  q.moveTo(-15, 0); q.lineTo(-17, -46); q.lineTo(-31, -38); q.quadraticCurveTo(-37, -44, -31, -51); q.lineTo(-13, -72); q.quadraticCurveTo(-6, -76, -5, -78);
  q.arc(0, -88, 12, 2.2, 7.22); q.quadraticCurveTo(6, -76, 13, -72); q.lineTo(31, -51); q.quadraticCurveTo(37, -44, 31, -38); q.lineTo(17, -46); q.lineTo(15, 0); q.lineTo(4, 0); q.lineTo(0, -30); q.lineTo(-4, 0); q.closePath();
}, colour, ...steps);
/** Helper i, standing: from far they stand in their own shade (dark 1), close by every hour has its colour, from the morning to the evening. The sun is always behind them: a bright edge, and they themselves in shade.
 * way = the side the sun is not on · haze 0..1 = how far back his row stands */
const standing = (c, i, dark, way, haze = 0) => {
  const hour = mixHex(dawnTo((i % PER_DAY) / (PER_DAY - 1)), '#b9b2ea', Math.round(0.62 * haze * 16) / 16);
  cutOut(c, '#fff0cc');
  c.translate(-mix(1.7, 2.6, dark) * way, mix(1.5, 2.2, dark)); // a narrow bright edge where the sun comes round it
  cutOut(c, mixHex(hour, '#8a93e2', dark), ...(dark < 1 ? [sh(40 * way, -108, 14 * way, -84, '#fff6dc', 0.75 * (1 - dark))] : []), sh(mix(-32, -40, dark) * way, mix(16, 12, dark), mix(8, 4, dark), mix(-58, -40, dark), mixHex(mixHex(hour, '#3a3a94', 0.6), '#4a5bbd', dark), 0.95));
};
export const helperInRow = (c, i) => { standing(c, i, 1, ((i % PER_DAY) - (PER_DAY - 1) / 2) * 0.176 > SILL_SUN[0] ? -1 : 1); type(c, '1', 0, -46, { size: 25, font: 'serif', color: '#1f2a72', align: 'center' }); };
/** Which of the 112 keep standing in 4.05, spread over the days as it happens */
export const KEPT = (() => {
  const r = prng(77);
  const order = Array.from({ length: DAYS * PER_DAY }, (_, i) => [r(), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
  return new Set(order.slice(0, 20));
})();
/** The upright sheet on the screen: [x, y, w, h] */
/** The lines of a week on a sheet w × h, origin = its lower left corner: seven columns, sixteen lines */
export function weekLines(c, w, h, a) {
  c.fillStyle = rgba('#7f93dc', a);
  for (let i = 0; i <= DAYS; i++) c.fillRect(w * (0.08 + 0.12 * i) - w * 0.0012, -h * 0.9, w * 0.0024, h * 0.8);
  for (let i = 0; i <= PER_DAY; i++) c.fillRect(w * 0.08, -h * (0.1 + 0.05 * i) - w * 0.0006, w * 0.84, w * 0.0012);
}
export const sheetRect = (S) => { const k = S.k(3.02); const [x, y] = S.pt(-1.55, 0, 3.02); return [x, y - k * 1.12, k * 1.52, k * 1.12]; };
/** Where helper i stands: [x, y of the feet, scale] */
export const helperAt = (S, i) => { const X = (i % PER_DAY - (PER_DAY - 1) / 2) * 0.176; const Z = 0.45 + (DAYS - 1 - Math.floor(i / PER_DAY)) * 0.36; return [...S.fl(X, Z), (S.k(Z) * 0.24) / 100]; };
/**
 * The sill. S = the camera (stage) · risen(i) 0..1 = helper i has unfolded · fallen(i) 0..1 = it lies down again · night 0..1 = every row has the light of its hour · people 0..1 = the two in front of it · taken = the helper that has left, left 1..0 = its shadow goes too
 */
export function paperHours(ctx, t, S, { risen = () => 1, fallen = () => 0, hours = 0, sheet: paper = 1, night = 0, title = 'ON PAPER', titled = 1, written = 1, swing = 0, people = 1, taken = -1, left = 0, plan = null } = {}) {
  const place = (i) => [(i % PER_DAY - (PER_DAY - 1) / 2) * 0.176, 0.45 + (DAYS - 1 - Math.floor(i / PER_DAY)) * 0.36];
  // outside, out of focus: the sun stands low behind the firs, so every paper figure has the light in its back
  form(ctx, all(), '#8fa6ee', sh(960, -200, 960, 240, '#4f69cf', 0.95), sh(960, 660, 960, 170, '#ffd3a0', 1), orb(1360, 230, 720, '#fff2d2', 1));
  orb(1360, 230, 92, '#ffffff', 1)(ctx);
  ctx.drawImage(soft('s4a sill at dusk', W, 420, (c) => {
    form(c, (q) => { q.moveTo(0, 210); q.bezierCurveTo(500, 120, 900, 190, 1200, 180); q.bezierCurveTo(1500, 150, 1700, 190, 1920, 170); q.lineTo(1920, 420); q.lineTo(0, 420); }, '#a9aee9', sh(1360, 120, 1000, 300, '#ffe2bb', 0.9));
    for (let i = 0; i < 18; i++) fir(c, 40 + i * 110, 220 + 10 * Math.sin(i * 3), 100 + 44 * Math.sin(i * 5), { tone: ['#5064c0', '#ffdcae', '#3a4aa2'] });
  }, 22, 3), 0, S.fl(0, 4)[1] - 330, W, 420);
  // the window bar behind the sill
  const far = S.fl(0, 3.3)[1];
  form(ctx, box(-40, far - 26, W + 80, 30), '#4b5dbc', sh(1360, 0, 700, 0, '#ffdfae', 0.9));
  // the sill itself
  form(ctx, box(-40, far, W + 80, H - far + 60), '#d3cdef', closed(1360, far - 30, 1080, far + 520, '#ffe9c9'), sh(-100, 1120, 760, 640, '#7a8adb', 0.9), sh(1980, 1120, 1480, 760, '#7a8adb', 0.8));
  const sun = SILL_SUN;
  // the sheet with their number stands upright at the back
  if (paper > 0) {
    const [x0, y0] = S.pt(-1.55, 0, 3.02);
    const k = S.k(3.02);
    const [w, h] = [k * 1.52, k * 1.12 * paper];
    asOne(ctx, 0.5, (c) => { const [a, b, d, e] = [S.fl(-1.55, 3), S.fl(-0.03, 3), S.fl(-0.75, 1.5), S.fl(-2.7, 1.5)]; form(c, [a, b, pointBetween(b, d, paper), pointBetween(a, e, paper)], '#5a6cc8'); });
    ctx.save();
    ctx.translate(x0, y0);
    ctx.transform(1, 0, 0.03 + swing, 1, 0, 0);
    form(ctx, [[0, 0], [0, -h], [w, -h], [w, 0]], '#f0e8ea', sh(w * 1.1, -h * 0.9, w * 0.3, -h * 0.2, '#fff8e6', 1), sh(-20, 0, w * 0.55, -h * 0.4, '#a4b0ea', 0.9));
    form(ctx, [[0, -h], [w, -h], [w, -h + 7], [0, -h + 7]], '#fff6dc');
    if (plan && plan.gone < 1) { // their week: seven days, sixteen hours each, hour after hour is marked. full 0..1 · gone 0..1 = it leaves the sheet, day after day
      for (let i = 0; i < DAYS * PER_DAY; i++) {
        const [day, hour] = [Math.floor(i / PER_DAY), i % PER_DAY];
        const on = s2(clamp((plan.full * 1.12 - i / (DAYS * PER_DAY)) / 0.12)) * (1 - s2(clamp((plan.gone * 1.5 - day / DAYS) / 0.5)));
        if (on <= 0) continue;
        ctx.fillStyle = rgba('#8d98ea', 0.3 + 0.55 * on);
        ctx.fillRect(w * (0.084 + 0.12 * day), -h * (0.896 - 0.05 * hour), w * 0.112 * on, h * 0.042);
      }
      weekLines(ctx, w, h, 0.75 * (1 - s2(plan.gone)));
    }
    if (paper > 0.9) {
      const label = { size: k * 0.078, font: 'sans', weight: 700, sp: k * 0.01, color: SNOW.ink, align: 'center', a: written };
      type(ctx, title, w / 2, -h * 0.83, { ...label, a: titled });
      type(ctx, String(Math.round(hours)), w / 2, -h * 0.44, { size: k * 0.5, font: 'serif', color: SNOW.ink, align: 'center', a: written });
      type(ctx, 'HOURS A WEEK', w / 2, -h * 0.29, label);
    }
    ctx.restore();
  }
  { // the rest of the day: eight dark hours at the end of the row that we go along
    const [z0, z1] = [0.82, 1.66];
    const away = 0.7 * s2(lin(0.5, 1, 1 - night)); // when the camera goes back it is pulled out of the picture to the right
    const [a, b, c, d] = [S.fl(1.46 + away, z0), S.fl(2.65 + away, z0), S.fl(2.65 + away, z1), S.fl(1.46 + away, z1)];
    if (night > 0 && d[0] < W + 100) {
      form(ctx, [a, b, c, d], '#3a3f8c', sh(d[0] - 200, d[1] - 60, d[0] + 300, a[1], '#a99be6', 0.8), sh(b[0], b[1], a[0] + 300, a[1], '#1d2260', 0.8));
      const k = S.k(1.1);
      ctx.save();
      ctx.transform(1, 0, -0.1, 0.8, ...S.fl(1.8 + away, 1.02));
      type(ctx, 'SLEEP', 0, 0, { align: 'center', size: k * 0.16, font: 'sans', weight: 800, sp: k * 0.02, color: '#dfe5ff' });
      ctx.restore();
    }
  }
  // shadows first: every one points away from the sun
  asOne(ctx, 0.62, (c) => {
    for (let i = 0; i < DAYS * PER_DAY; i++) {
      const up = i === taken ? left : risen(i) * (1 - fallen(i));
      if (up < 0.03) continue;
      const [X, Z] = place(i);
      const [fx, fy] = S.fl(X, Z);
      const k = S.k(Z);
      if (fx < -500 || fx > W + 500 || fy > H + 260) continue;
      const reach = 0.5 / (sun[1] - 0.24);
      const [tx, ty] = S.fl(X + (X - sun[0]) * reach * 0.55, Math.max(0.08, Z + (Z - sun[2]) * reach * 0.3 * up));
      c.save();
      c.transform((k * 0.24) / 100, 0, -(tx - fx) / 100, -(ty - fy) / 100, fx, fy);
      if (i === taken) c.scale(left, left);
      cutOut(c, '#4456b6');
      c.restore();
    }
  });
  for (let i = 0; i < DAYS * PER_DAY; i++) {
    const [X, Z] = place(i);
    const [fx, fy] = S.fl(X, Z);
    const k = S.k(Z);
    if (fx < -200 || fx > W + 200 || fy > H + 400) continue;
    if (i === taken) continue;
    const [r, f] = [risen(i), fallen(i)];
    const up = r * (1 - f);
    if (r <= 0) continue;
    const dark = Math.round((1 - night) * 16) / 16;
    ctx.save();
    ctx.translate(fx, fy);
    const angle = (1 - up) * Math.PI / 2; // folds backwards on its feet
    ctx.scale((k * 0.24) / 100, ((k * 0.24) / 100) * (Math.cos(angle) + Math.sin(angle) * 0.3));
    withUnit((k * 0.24) / 100, () => {
      if (up < 0.05) { cutOut(ctx, '#f4eef6', sh(-40, 10, 4, -30, '#b3b6ea', 0.7)); return; }
      standing(ctx, i, dark, X > sun[0] ? -1 : 1, 1 - Math.floor(i / PER_DAY) / (DAYS - 1));
    });
    const front = i >= (DAYS - 1) * PER_DAY;
    if (k > 420 && up > 0.6) type(ctx, '1', 0, front ? -49 : -46, { size: 25, font: 'serif', color: '#1f2a72', align: 'center' });
    if (k > 1480 && up > 0.6 && front) type(ctx, 'HOUR', 0, -40, { size: 8.2, font: 'sans', weight: 800, color: SNOW.ink, align: 'center', a: s2(lin(1480, 1720, k)) }); // not before it stands above the subtitles
    ctx.restore();
  }
  // the two of them look down on it, close to the lens and out of focus
  for (const [side, make] of [[-1, (c) => { form(c, (q) => blob(q, [[250, 40], [330, 130], [336, 300], [250, 360], [130, 340], [120, 120]], { k: 0.8 }), '#7a5c3c', sh(420, 100, 280, 200, '#ffe2a8', 0.9)); form(c, (q) => blob(q, [[-60, 420], [130, 330], [300, 340], [420, 450], [470, 760], [-60, 760]], { k: 0.8 }), PLUM.coat[0], sh(520, 380, 330, 480, '#ffe6b8', 0.8)); }], [1, (c) => { form(c, (q) => blob(q, [[250, 40], [330, 130], [336, 280], [250, 350], [150, 330], [140, 120]], { k: 0.8 }), '#4a4450', sh(60, 100, 230, 200, '#ffe2a8', 0.9)); form(c, (q) => blob(q, [[100, 480], [170, 350], [330, 330], [560, 420], [560, 760], [70, 760]], { k: 0.8 }), WHO.brian.look.coat[0], sh(-40, 380, 150, 480, '#ffe6b8', 0.8)); }]]) {
    if (people > 0) ctx.drawImage(soft(`s4a shoulder ${side}`, 560, 700, make, 22, 3), side < 0 ? -190 - 420 * (1 - people) : W - 330 + 420 * (1 - people), 560 + 300 * (1 - people), 560, 700);
  }
}

// ── 4.06: the bell on their wall, big as a moon, and one paper helper who does not reach it ────────
/** The helper stands on her toes. reach 0..1 = one arm goes up · units as cutOut: 100 high, feet at 0, 0 */
export function reachingHelper(c, reach, flat = null, tone = '#fbfaff') {
  const arm = [[9, -66], [mix(26, 20, reach), mix(-50, -92, reach)], [mix(36, 24, reach), mix(-36, -124, reach)]];
  const steps = flat ? [] : [sh(-40, -70, 0, -44, '#ffffff', 1), sh(40, 0, 2, -40, '#93a5e4', 0.85)];
  form(c, limb(arm, [6, 6, 5]), flat ?? tone, ...steps);
  form(c, (q) => { q.moveTo(-15, 0); q.lineTo(-17, -46); q.lineTo(-31, -38); q.quadraticCurveTo(-37, -44, -31, -51); q.lineTo(-13, -72); q.quadraticCurveTo(-6, -76, -5, -78); q.arc(0, -88, 12, 2.2, 7.22); q.quadraticCurveTo(6, -76, 13, -72); q.lineTo(20, -60); q.lineTo(16, -46); q.lineTo(15, 0); q.lineTo(4, 0); q.lineTo(0, -30); q.lineTo(-4, 0); q.closePath(); }, flat ?? tone, ...steps);
  if (!flat) { type(c, '1', 0, -44, { size: 25, font: 'serif', color: SNOW.ink, align: 'center' }); }
}
/** The wall outside, seen from the mat upwards. fall 0..1 = the draught lays her flat, helper false = without her and without the flakes, which fall before her */
export const BELL_DOOR = [-330, -260, 700, 1120]; // so large that we see only its edge and its knob
/** The leaf of the front door in its hole [x, y, w, h]; wide = as wide as we see it, tip = how far its free edge is away, in px */
export function doorLeaf(c, [x, y, , h], wide, tip) {
  const at = (u, v) => [x + wide * u, y + tip * u + (h - 2 * tip * u) * v];
  const flat = (u0, v0, u1, v1) => [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];
  form(c, flat(0, 0, 1, 1), '#5f78c9', sh(x - 20, 0, x + wide * 0.7, 0, '#b8c9fb', 0.7), sh(x + wide + 10, 900, x + wide * 0.5, 500, '#37468f', 0.8));
  for (const [v0, v1] of [[0.07, 0.43], [0.52, 0.93]]) {
    form(c, flat(0.13, v0, 0.87, v1), '#3f4f9f');
    form(c, flat(0.16, v0 + 0.02, 0.87, v1), '#6f88d6', sh(x + wide * 0.1, y + h * v0, x + wide * 0.6, y + h * v1, '#c3d2ff', 0.6));
  }
  const knob = at(0.93, 0.5);
  const r = (15 * h) / 700;
  form(c, (q) => q.ellipse(knob[0], knob[1], r * Math.max(0.2, wide / (0.6 * h)), r, 0, 0, 7), '#e8c05a', sh(knob[0] - r, knob[1] - r, knob[0] + r * 0.3, knob[1] + r * 0.3, '#fff6d8', 0.9), sh(knob[0] + r, knob[1] + r, knob[0], knob[1], '#8a5530', 0.7));
}
export const BELL_HELPER = [1030, 968, 2.1];
const snowBlown = (ctx) => form(ctx, (c) => { c.moveTo(-60, 880); c.quadraticCurveTo(300, 838, 760, 858); c.quadraticCurveTo(1300, 880, 1980, 830); c.lineTo(1980, 1140); c.lineTo(-60, 1140); }, '#a5b5f2', closed(200, 780, 980, 1010, '#fff0d6'), sh(1980, 1140, 1000, 880, '#4c60bd', 0.9));
export const flakes = (ctx, t) => snowfall(ctx, t, { n: 46, size: 12, wind: 70, fall: 120, seed: 12 });
/** What lies and falls before the front door, to be drawn over a leaf that opens: the edge of the drift and the flakes. a = how much of the flakes */
export const beforeTheDoor = (ctx, t, a = 1) => within(ctx, box(...BELL_DOOR), (c) => { snowBlown(c); faded(c, a, (q) => flakes(q, t)); });
export function bellWall(ctx, t, { reach = 0, hop = 0, fall = 0, helper = true } = {}) {
  // the wall lies in the shade, warm light only reaches it from the upper left
  form(ctx, all(), '#3f52ac', sh(-60, -80, 1250, 420, '#a9b4f4', 0.95), sh(2000, 900, 1000, 380, '#1f2b76', 0.95));
  halo(ctx, 430, -120, 900, '#ffd8a0', 0.9);
  for (let i = 0; i < 7; i++) { // boards, they bend away upwards: we look from very low
    const y = 852 - i * (150 - 7 * i);
    const bow = 10 + i * 13;
    const curve = (off) => (c) => { c.moveTo(-60, y + bow * 0.7 + off); c.quadraticCurveTo(960, y - bow + off, 1980, y + bow * 0.7 + off); };
    form(ctx, (c) => { curve(0)(c); c.lineTo(1980, y + bow * 0.7 + 44); c.quadraticCurveTo(960, y - bow + 34, -60, y + bow * 0.7 + 44); }, null, sh(0, y - 40, 0, y + 46, '#1c2870', 0.55));
    ctx.strokeStyle = rgba('#18225f', 0.75);
    ctx.lineWidth = 5;
    ctx.beginPath();
    curve(0)(ctx);
    ctx.stroke();
  }
  const [dx, dy, dw, dh] = BELL_DOOR; // the front door beside it
  asOne(ctx, 0.5, (c) => form(c, [[dx + dw + 60, dy], [dx + dw + 150, dy], [dx + dw + 190, dy + dh], [dx + dw + 60, dy + dh]], '#141d58'));
  form(ctx, box(dx - 60, dy - 60, dw + 124, dh + 60), '#dfe4ff', sh(dx + dw + 70, 0, dx + dw - 10, 260, '#fff0d2', 0.95), sh(dx + dw + 60, dy + dh + 80, dx + dw - 40, dy + dh - 460, '#7689dc', 0.9));
  doorLeaf(ctx, BELL_DOOR, dw, 0);
  const [mx, my] = [1190, 236]; // the bell of the film, brass, as big as a moon
  asOne(ctx, 0.55, (c) => form(c, (q) => q.ellipse(mx + 96, my + 128, 452, 448, 0, 0, 7), '#111a55'));
  bell(ctx, mx, my, 430, { light: -2.5, shadow: '#141d58' });
  // ground: snow blown against the wall, a mat with frost on it
  snowBlown(ctx);
  form(ctx, [[700, 905], [1530, 905], [1650, 1052], [560, 1052]], '#3f50a6', sh(560, 880, 1020, 1000, '#a9b8f4', 0.8), sh(1660, 1060, 1220, 960, '#1f2b76', 0.8));
  for (let i = 0; i < 26; i++) form(ctx, box(586 + i * 41, 1048, 9, 26), '#33429a');
  const [hx, hy] = [1030, 968 - 18 * hop];
  if (!helper) return; // whoever draws her draws the flakes too, they fall before her
  const angle = fall * Math.PI / 2;
  const squash = Math.cos(angle) + 0.2 * Math.sin(angle);
  asOne(ctx, 0.6 * (1 - 0.7 * fall), (c) => { c.translate(1030, 968); c.transform(2.1, 0, -1.9, -0.62 * Math.max(0.05, 1 - fall), 18 * hop, 0); reachingHelper(c, reach, '#141d58'); });
  ctx.save();
  ctx.translate(hx, hy);
  ctx.scale(2.1, 2.1 * squash);
  withUnit(2.1, () => reachingHelper(ctx, reach));
  ctx.restore();
  flakes(ctx, t);
}

/** A coat that hangs by its loop, (x, y) = the hook, l = its length. The light comes from the right */
function coatOnHook(c, x, y, l, [base, lit, dark]) {
  const glow = mixHex(lit, '#ffedc4', 0.5);
  c.save(); c.translate(x, y);
  form(c, stroke([[0, -14], [0, 4], [9, 10], [16, 2]], 4.5), '#f4f6ff');
  for (const side of [-1, 1]) form(c, limb([[side * 44, 38], [side * 74, 120], [side * 80, 210], [side * 76, 0.66 * l]], [22, 25, 23, 21]), mixHex(base, dark, 0.35), sh(side * 104, 120, side * 60, 130, side > 0 ? glow : dark, side > 0 ? 0.9 : 0.7)); // sleeves
  form(c, (q) => { q.moveTo(-16, 8); q.quadraticCurveTo(-54, 20, -68, 58); q.quadraticCurveTo(-60, 0.5 * l, -78, l - 6); q.quadraticCurveTo(0, l + 10, 78, l - 6); q.quadraticCurveTo(60, 0.5 * l, 68, 58); q.quadraticCurveTo(54, 20, 16, 8); q.closePath(); }, base, sh(92, 60, 12, 110, glow, 0.95), sh(-90, l, -10, 0.5 * l, dark, 0.9), sh(0, l + 20, 0, 0.72 * l, dark, 0.6));
  for (const [fx, bend, to] of [[-34, -16, 0.92], [30, 14, 0.94], [-8, -6, 0.7]]) form(c, limb([[fx * 0.3, 60], [fx, 0.45 * l], [fx + bend, to * l]], [1.4, 4.5, 1.4]), rgba(dark, 0.55)); // folds
  form(c, stroke([[4, 44], [5, l - 2]], 2.2), rgba(dark, 0.9));
  for (let i = 0; i < 4; i++) form(c, dot(14, 78 + i * 0.17 * l, 4.6), glow);
  form(c, [[-22, 6], [0, 46], [24, 6], [34, 34], [6, 76], [-32, 34]], mixHex(base, lit, 0.22), sh(40, 10, 0, 40, glow, 0.8)); // collar
  form(c, (q) => { q.moveTo(-14, 8); q.quadraticCurveTo(0, 20, 14, 8); q.lineTo(2, 40); q.closePath(); }, dark);
  c.restore();
}
/** The tag it carries, larger than on the robot of the library, so that it can be read from far. (x, y) = its string, w = its width in px */
export function trialTag(ctx, x, y, w, spin = 0) {
  const turned = Math.cos(spin);
  const wide = Math.max(0.03, Math.abs(turned));
  ctx.save(); ctx.translate(x, y); ctx.scale(w / 178, w / 178);
  form(ctx, stroke([[-7, -34], [0, -16], [0, 14]], 2.6), '#fff6dc');
  ctx.scale(wide, 1);
  const paper = (d) => (q) => { q.moveTo(-69 + d, d * 1.5); q.lineTo(69 + d, d * 1.5); q.lineTo(89 + d, 20 + d * 1.5); q.lineTo(89 + d, 82 + d * 1.5); q.lineTo(-89 + d, 82 + d * 1.5); q.lineTo(-89 + d, 20 + d * 1.5); q.closePath(); };
  form(ctx, paper(5), rgba('#1a2160', 0.4));
  form(ctx, paper(0), mixHex('#ffe08a', '#a8682c', 0.45 * (1 - wide)), sh(89, 82, -18, 0, '#e0a23c', 0.7), sh(-89, 0, 0, 33, '#fff6d6', 0.8));
  form(ctx, dot(0, 15, 6), '#8a6a55');
  type(ctx, 'ON TRIAL', 0, 62, { size: 33, font: 'sans', weight: 800, sp: 1.4, align: 'center', color: '#1c2566' });
  ctx.restore();
}

// ── 4.07: something very thin comes in ─────────────────────────────────────────────────────────────
export const ENTRANCE = { x: 1206, y: 196, w: 306, h: 548 };
/** The shadow of the pole in the hall: long, towards us and to the left, away from the light in the door */
export const hallShadow = (ctx, at, shade, options) => { if (shade > 0) asOne(ctx, 0.66 * shade, (c) => { c.translate(at.x, at.y); c.transform(1, 0, 1.75, -0.42, 0, 0); pole(c, 0, 0, at.h * 1.25, { tint: '#3c4da4', tag: 'ON TRIAL', ...options }); }); };
/**
 * Their hall, camera close to the floor. outside(ctx) = what is seen through the open door · u 0..1 = how far it has come in · open 0..1 = the door leaf · pole false = nobody
 */
export const entranceAt = (u) => ({ x: mix(1376, 800, u), y: mix(752, 900, u), h: mix(420, 850, u) });
export function entrance(ctx, t, { outside = null, u = 0, open = 1, spin = 0, lean = 0, robot = true, shade = robot ? 1 : 0, roll = 0 } = {}) {
  const E = ENTRANCE;
  form(ctx, all(), '#9dabe6', closed(1360, 420, 700, 300, mixHex('#9dabe6', '#c9d3fa', 0.8)), sh(-80, 200, 640, 420, '#5d6fc0', 0.9), sh(1990, 100, 1640, 340, '#6475c4', 0.7));
  for (let i = 0; i < 12; i++) form(ctx, box(-20 + i * 172, -20, 5, 700), rgba('#8393da', 0.6)); // panels
  form(ctx, box(-40, 640, W + 80, 14), '#cdd6f9');
  // the floor: boards that run towards us
  form(ctx, box(-40, 744, W + 80, 400), '#7f8fd6', sh(-40, 1100, 500, 860, '#4557ab', 0.9), sh(1980, 1100, 1700, 800, '#4e60b4', 0.8));
  const floorX = (x, y) => 1359 + (x - 1359) * (1 + (y - 744) * 0.0062);
  for (let i = -16; i < 12; i++) form(ctx, [[1359 + i * 74, 744], [1361 + i * 74, 744], [floorX(1361 + i * 74, 1120) + 3, 1120], [floorX(1359 + i * 74, 1120) - 3, 1120]], rgba('#5a6bbd', 0.55));
  // light falls in through the door, towards us and to the left
  const edge = mix(E.x + E.w, E.x + 20, 1 - open);
  const beam = [[E.x, 744], [edge, 744], [mix(E.x - 220, edge + 60, open), 1130], [E.x - 1130, 1130]];
  form(ctx, beam, '#e9edfd', closed(E.x + 100, 730, 700, 1060, '#fffbea'));
  // coats on hooks, something for the shoes: this is a home
  form(ctx, rr(128, 206, 404, 26, 8), '#dfe6ff', sh(540, 0, 220, 0, '#fff7e0', 0.8), sh(120, 236, 200, 214, '#8fa0e0', 0.7));
  ctx.drawImage(art('s4a coats', 480, 520, (c) => { coatOnHook(c, 118, 30, 356, PLUM.coat); coatOnHook(c, 336, 30, 418, WHO.brian.look.coat); }), 108, 206, 480, 520);
  // the opening
  const hole = box(E.x - 2, E.y - 2, E.w + 4, E.h + 2); // 2 px under the frame: edge to edge, the wall comes through as a thin line, on and off during the slow zoom
  within(ctx, hole, (c) => {
    if (outside) { outside(c); return; }
    form(c, hole, '#ffffff', sh(E.x, E.y, E.x + 200, E.y + 420, '#d5e3ff', 0.9), sh(E.x + 150, E.y + E.h + 60, E.x + 150, E.y + 300, '#fffbe8', 1));
    for (let i = 0; i < 4; i++) fir(c, E.x + 40 + i * 86, E.y + 382 + 6 * i, 120 + 40 * ((i * 7) % 3), { tone: ['#b5c6f5', '#ffffff', '#93a8ea'] });
    snowfall(c, t, { n: 40, size: 6, area: [E.x, E.y, E.w, E.h] });
  });
  for (const [x, y, w, h] of [[E.x - 34, E.y - 34, 34, E.h + 34], [E.x + E.w, E.y - 34, 34, E.h + 34], [E.x - 34, E.y - 34, E.w + 68, 34]]) form(ctx, box(x, y, w, h), '#f4f6ff', sh(x + (x < E.x ? w + 2 : -20), 0, x + (x < E.x ? -40 : w + 20), 0, '#fffdf0', 0.9), sh(0, y - 10, 0, y + 700, '#b3c1f3', 0.5));
  // the leaf, opened into the room
  const swing = mix(E.w, 118, open);
  const lift = 46 * open;
  form(ctx, [[E.x + E.w, E.y], [E.x + E.w + (open > 0.5 ? 1 : -1) * swing, E.y - lift], [E.x + E.w + (open > 0.5 ? 1 : -1) * swing, 744 + lift * 1.1], [E.x + E.w, 744]], '#4c62ba', sh(E.x + E.w - 30, 0, E.x + E.w + 130, 0, '#b9c8fb', 0.9), sh(E.x + E.w + 130, 800, E.x + E.w + 20, 500, '#2a3a86', 0.7));
  form(ctx, (c) => c.ellipse(E.x + E.w + 100, 486, 9, 14, 0, 0, 7), '#ffe3a0');
  const at = entranceAt(u);
  hallShadow(ctx, at, shade, { yaw: 60, lift: 0.36, out: 0.24, spin });
  if (robot) onTrial(ctx, at, { yaw: 60, lift: 0.36, out: 0.24, lean, roll, tone: { l: 0.25, r: 1, shade: 0.45, light: '#fff3d2' } }, spin);
}
/** The pole with its large tag. at = { x, y, h } */
export function onTrial(ctx, { x, y, h }, options, spin = 0, tag = 1) {
  pole(ctx, x, y, h, { light: 0.8, shine: 0.7, ground: 0, tag: null, ...options });
  if (tag <= 0) return;
  const [tx, ty] = poleAt(x, y, h, options).tag;
  faded(ctx, tag, () => trialTag(ctx, tx, ty - 0.03 * h, 74 + 0.18 * h, spin));
}

// ── 4.08 and 4.09: the hero on the poster and the coat hanger below him ────────────────────────────
export const POSTER = { x: 560, y: -4, w: 820, h: 716 };
/** Broad shoulders, steel, from below against the light: everything the pole is not. (x, y) = between his feet, h = his height */
function steelHero(ctx, x, y, h, t) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const steel = '#46589f';
    const rim = (x0, x1, y0 = 0, y1 = 0, a = 0.95) => sh(x0, y0, x1, y1, '#fff1c9', a);
    const deep = (x0, y0, x1, y1) => sh(x0, y0, x1, y1, '#1c2763', 0.85);
    const cape = 14 * Math.sin(2.2 * t);
    form(c, (q) => { q.moveTo(-220, -800); q.bezierCurveTo(-420, -560, -470 - cape, -330, -560 - cape, -120); q.quadraticCurveTo(-330, -190, -190, -130); q.lineTo(190, -130); q.quadraticCurveTo(330, -190, 540 - cape, -90); q.bezierCurveTo(470, -330, 420, -560, 220, -800); }, '#7e6bb8', rim(-620, -430, -300, -330), rim(620, 430, -300, -330), deep(0, -60, 0, -520));
    for (const s of [-1, 1]) {
      form(c, (q) => { q.moveTo(s * 18, -400); q.lineTo(s * 150, -400); q.lineTo(s * 190, -170); q.lineTo(s * 168, -40); q.lineTo(s * 226, 0); q.lineTo(s * 70, 0); q.lineTo(s * 78, -170); q.closePath(); }, steel, rim(s * 230, s * 150), deep(s * 20, 0, s * 130, -180));
      form(c, (q) => q.roundRect(s * 128 - 56, -196, 112, 40, 14), '#8fa2e0', rim(s * 210, s * 130));
    }
    form(c, (q) => blob(q, [[-250, -820], [0, -850], [250, -820], [300, -700], [170, -470], [140, -380], [-140, -380], [-170, -470], [-300, -700]], { k: 0.4 }), '#5c70bd', rim(-320, -190, -640, -600), rim(320, 190, -640, -600), deep(0, -340, 0, -680));
    form(c, [[-150, -760], [-14, -740], [-14, -640], [-120, -620]], '#7288d4', rim(-160, -60, -760, -690, 0.8));
    form(c, [[150, -760], [14, -740], [14, -640], [120, -620]], '#7288d4', rim(160, 60, -760, -690, 0.8));
    for (const s of [-1, 1]) { // fists on his hips
      form(c, limb([[s * 292, -770], [s * 400, -590], [s * 176, -452]], [74, 62, 48]), steel, rim(s * 470, s * 350, -640, -620), deep(s * 190, -400, s * 330, -560));
      form(c, (q) => q.arc(s * 288, -782, 92, 0, 7), '#6a7fcb', rim(s * 400, s * 290, -850, -780), deep(s * 210, -690, s * 290, -770));
      form(c, (q) => q.arc(s * 170, -446, 52, 0, 7), '#7e92da', rim(s * 236, s * 160, -470, -446));
    }
    form(c, (q) => q.roundRect(-66, -990, 132, 158, [54, 54, 40, 40]), '#6a7fcb', rim(-82, -30), rim(82, 30), deep(0, -820, 0, -900));
    form(c, [[-48, -930], [48, -930], [38, -900], [-38, -900]], '#141b4d');
  });
}
/** 4.08: his poster. u 0..1 = how far the pole has rolled along below it · brian 0..1 = how far he has come · hung 0..1 = the hat's way from his head to the hook · swing = radians the hat swings */
export const POSTER_POLE = { x: 1010, y: 912, h: 212 };
/** Where his hat hangs on it: origin and scale of feltHat, drop = from the tip of the hook to its brim */
export const HUNG_HAT = (() => { const [x, y] = poleAt(POSTER_POLE.x, POSTER_POLE.y, POSTER_POLE.h, { yaw: 92, lift: 0.6, out: 0.42 }).hook; return { x, y: y + 8.5, size: 0.25, drop: 34 }; })();
export function posterWall(ctx, t, { u = 1, brian = 0, grab = 0, hung = 0, free = 0, swing = 0, robot = true, hat: hanging = true, hatShade = 1, shade = robot ? 1 : 0, light = 1, stands = null } = {}) {
  const A = POSTER;
  // a white wall in the sun, the sun stands left
  form(ctx, all(), '#dde5fb', sh(-100, 0, 900, 500, '#fffdf2', 1), sh(2000, 900, 1300, 400, '#94a7e6', 0.9));
  for (let y = -10; y < 850; y += 46) form(ctx, box(-40, y + (y % 92 ? 3 : 0), W + 80, 3), rgba('#9db0ea', 0.55));
  shadowOn(ctx, [[1500, -40], [2000, -40], [2000, 860], [1800, 860]], '#6f84cf', 0.45); // the house next door
  shadowOn(ctx, box(A.x + 34, A.y + 34, A.w + 14, A.h + 14), '#5f73c2', 0.55);
  form(ctx, box(A.x - 18, A.y - 18, A.w + 36, A.h + 36), '#5167b8', sh(A.x - 30, 0, A.x + 160, 0, '#cdd9ff', 0.9), sh(A.x + A.w + 30, 760, A.x + 500, 500, '#26357d', 0.8));
  within(ctx, box(A.x, A.y, A.w, A.h), (cut) => onOnePage(cut, 1, (c) => { // on one page: painted layer by layer into the cut, its light sky shines through along the edges as a hairline
    c.translate(0, A.y - 24);
    form(c, all(), '#f1c9a4', orb(970, 330, 620, '#fff4cf', 1), sh(A.x, A.y, 900, 400, '#b99ad8', 0.75), sh(A.x + A.w, A.y, 1030, 400, '#b99ad8', 0.75));
    for (let i = 0; i < 18; i++) { // rays behind him
      const a = (i / 18) * TAU + 0.02 * t;
      form(c, [[970, 330], [970 + 1000 * Math.cos(a), 330 + 1000 * Math.sin(a)], [970 + 1000 * Math.cos(a + 0.16), 330 + 1000 * Math.sin(a + 0.16)]], rgba('#fffaf0', 0.5 * light));
    }
    orb(970, 250, 260, '#ffffff', 0.9 * light)(c);
    form(c, (q) => { q.moveTo(500, 600); q.lineTo(640, 560); q.lineTo(700, 580); q.lineTo(790, 520); q.lineTo(900, 590); q.lineTo(1050, 560); q.lineTo(1180, 510); q.lineTo(1290, 570); q.lineTo(1440, 540); q.lineTo(1440, 800); q.lineTo(500, 800); }, '#6b63a8', sh(970, 500, 970, 660, '#f6c9a0', 0.7));
    steelHero(c, 970, 700, 640, t);
    form(c, box(500, 640, 960, 200), '#2b3885', sh(960, 620, 960, 700, '#8b7cc6', 0.8));
    type(c, 'COMING SOON', 970, 716, { size: 84, font: 'serif', color: '#fff4d6', align: 'center', sp: 6 });
  }));
  // snow lies on its frame
  form(ctx, (c) => { c.moveTo(A.x - 26, A.y - 10); c.quadraticCurveTo(A.x + 200, A.y - 46, A.x + 420, A.y - 30); c.quadraticCurveTo(A.x + 640, A.y - 50, A.x + A.w + 26, A.y - 8); }, '#ffffff', sh(A.x + A.w, A.y, A.x + 300, A.y - 20, SNOW.shade, 0.7));
  // pavement and snow
  form(ctx, box(-40, 836, W + 80, 320), SNOW.base, sh(-40, 780, 900, 960, SNOW.lit, 1), sh(1980, 1120, 1100, 900, SNOW.shade, 0.9));
  form(ctx, box(-40, 828, W + 80, 14), '#a5b6ec');
  form(ctx, (c) => { c.moveTo(-60, 1000); c.quadraticCurveTo(700, 958, 1980, 1010); c.lineTo(1980, 1140); c.lineTo(-60, 1140); }, '#f3f5ff', sh(-60, 940, 700, 1080, '#ffffff', 1), sh(1980, 1130, 1200, 1030, SNOW.shade, 0.9));
  const px = mix(330, POSTER_POLE.x, u);
  const P0 = POSTER_POLE;
  if (shade > 0) {
    const S0 = stands ?? { x: px, y: P0.y, h: P0.h }; // stands = where it is on its way here, if somebody else draws it
    asOne(ctx, 0.62 * shade, (c) => { // its shadow lies on the pavement, then climbs the wall as far as his knee
      form(c, [[S0.x - 6, S0.y], [S0.x + 6, S0.y], [S0.x + 116, 838], [S0.x + 104, 838]], '#24327c');
      pole(c, S0.x + 110, 842, S0.h * 1.04, { yaw: 70, lift: 0.6, out: 0.5, tint: '#24327c' });
    });
  }
  let lets = null; // his arm while his hand lets go: in front of the hat on the hook
  if (brian > 0 && brian < 1.001) {
    const bx = mix(-260, P0.x - 92, brian);
    const walk = { ph: bx / (236 * 0.6), amp: clamp((1 - brian) * 8) };
    const own = grab > 0; // his arm is ours as soon as it goes for the hat
    const hat = [mix(17, (px - P0.x + HUNG_HAT.x - bx) / 0.236, hung), mix(-966, (HUNG_HAT.y - P0.y - 6) / 0.236, hung) - 64 * Math.sin(Math.PI * hung)]; // in units of his body
    const hatOn = (c, flat = null) => { c.save(); c.translate(...hat); c.scale(0.25 / 0.236, 0.25 / 0.236); c.rotate(0.12 * Math.sin(Math.PI * hung) + (hung >= 1 ? swing : 0)); withUnit(0.25 / 0.236, () => feltHat(c, flat)); c.restore(); };
    const sag = -0.46 * walk.amp * Math.cos(TAU * walk.ph - 0.3);
    const down = [-10 + 326 * Math.sin(sag), -762 + 326 * Math.cos(sag)];
    const crown = [hat[0] + 2, hat[1] - 96];
    const to = free > 0 ? pointBetween(crown, [30, -440], free) : pointBetween(down, crown, grab);
    const by = 90 * Math.sin(Math.PI * (free > 0 ? free : grab)); // in a curve in front of him
    const wall = (more) => within(more, box(-60, -60, W + 120, 898), (q) => { // what of his shadow stands on the wall: he, his hat, and the arm that hangs it up
      personS(q, bx + 110, 842, 246, { look: flatLook('#24327c'), hair: 'short', ...walk, arms: own ? 'none' : 'down' });
      scaled(q, bx + 110, 842, 0.246, (c) => {
        if (own) { const { elbow, wrist } = bent([-10, -762], [to[0] + by, to[1]], 178, 178); form(c, limb([[-10, -762], elbow, wrist], [50, 45, 32]), '#24327c'); form(c, dot(wrist[0] + 14, wrist[1], 30), '#24327c'); }
        if (hatShade >= 1) hatOn(c, '#24327c');
      });
    });
    asOne(ctx, 0.62, (c) => { // his shadow goes the same way as that of the pole
      for (const s of [-8, 10]) form(c, [[bx + s - 8, P0.y + 4], [bx + s + 8, P0.y + 4], [bx + s + 118, 838], [bx + s + 100, 838]], '#24327c');
      wall(c);
    });
    if (hatShade < 1) asOne(ctx, 0.62 * hatShade, (c) => scaled(c, bx + 110, 842, 0.246, (q) => hatOn(q, '#24327c'))); // the hat has left its hook
    personS(ctx, bx, P0.y + 6, 236, { t, look: WHO.brian.look, hair: 'short', ...walk, arms: own ? 'none' : 'down', l: 1, r: 0.3, shade: 0.35 });
    const hands = () => scaled(ctx, bx, P0.y + 6, 0.236, (c) => {
      if (!own) { hatOn(c); return; }
      armOf(c, WHO.brian.look, [-10, -762], [to[0] + by, to[1]], () => { if (hung < 1) hatOn(c); });
    });
    if (hung < 1) hands(); else lets = hands;
  }
  if (robot) pole(ctx, px, P0.y, P0.h, { t, yaw: 92, lift: 0.6, out: 0.42, roll: px, light: 0.7, tone: { l: 1, r: 0.2, shade: 0.4, light: '#fff3d2' }, ground: 0, tag: null, hat: hung >= 1 && hanging ? (c) => { const k = HUNG_HAT.size / (P0.h / 1000); c.rotate(swing); c.scale(k, k); c.translate(0, HUNG_HAT.drop); withUnit(k, () => feltHat(c)); } : undefined });
  if (lets) lets();
}
/** Where the elbow of an arm with two bones a and b is, and its wrist if the point is too far away */
function bent(from, to, a, b, way = 1) {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const far = Math.max(1, Math.hypot(dx, dy));
  const d = Math.min(far, a + b - 2);
  const [ux, uy] = [dx / far, dy / far];
  const along = clamp((a * a - b * b + d * d) / (2 * d), -a, a);
  const out = way * Math.sqrt(Math.max(0, a * a - along * along));
  return { elbow: [from[0] + ux * along - uy * out, from[1] + uy * along + ux * out], wrist: [from[0] + ux * d, from[1] + uy * d] };
}
/** An arm that reaches a point, seen from the side, in units of a body of 1000. between() draws what the hand holds, behind the fingers; false = the hand is drawn by somebody else. Returns where the wrist and the elbow are */
function armOf(c, look, from, to, between = null, { a = 178, b = 178, glare = 0.7 } = {}) {
  const { elbow, wrist } = bent(from, to, a, b);
  const [coat, lit, dark] = look.coat;
  if (between) between();
  const [px, py] = [(wrist[0] - elbow[0]) / b, (wrist[1] - elbow[1]) / b];
  if (between !== false) form(c, limb([[wrist[0] - px * 10, wrist[1] - py * 10], [wrist[0] + px * 26, wrist[1] + py * 26], [wrist[0] + px * 48, wrist[1] + py * 48 + 6]], [23, 25, 15]), look.skin[0], sh(wrist[0] - 40, wrist[1] - 30, wrist[0] + 10, wrist[1], '#ffe2c0', 0.8));
  if (between !== false) form(c, limb([[wrist[0] + px * 8 - py * 16, wrist[1] + py * 8 + px * 16], [wrist[0] + px * 30 - py * 30, wrist[1] + py * 30 + px * 30]], [10, 8]), look.skin[0]);
  const back = Math.min(from[0] - 50, elbow[0] - 45);
  form(c, limb([from, elbow, wrist], [50, 45, 30]), coat, sh(back - 14, elbow[1] - 40, back + 40, elbow[1] - 20, lit, glare), sh(elbow[0] + 60, elbow[1] + 70, elbow[0] - 10, elbow[1] - 10, dark, 0.7));
  return { wrist, elbow };
}
/** Brian's hat, a felt one with a band, units of a body of 1000; origin = the middle under its crown. flat = one colour, for its shadow */
export function feltHat(c, flat = null) {
  if (flat) { form(c, (q) => blob(q, [[-118, 0], [-60, -20], [60, -20], [118, 0], [70, 20], [-70, 20]], { k: 0.9 }), flat); form(c, (q) => blob(q, [[-66, -10], [-60, -84], [-24, -104], [0, -92], [24, -104], [60, -84], [66, -10], [0, 4]], { k: 0.7 }), flat); return; }
  form(c, (q) => blob(q, [[-118, 0], [-60, -20], [60, -20], [118, 0], [70, 20], [-70, 20]], { k: 0.9 }), '#54607f', sh(-130, -20, -20, 0, '#e6edff', 0.8), sh(130, 20, 20, 10, '#262f55', 0.8));
  const crown = (q) => blob(q, [[-66, -10], [-60, -84], [-24, -104], [0, -92], [24, -104], [60, -84], [66, -10], [0, 4]], { k: 0.7 });
  form(c, crown, '#66739a', sh(-80, -60, -10, -40, '#eef3ff', 0.85), sh(80, -20, 10, -40, '#2b3560', 0.8));
  within(c, crown, (q) => form(q, limb([[-8, -110], [2, -74], [12, -42]], [16, 15, 5]), null, sh(-20, -70, 10, -76, '#26305c', 0.85))); // the crease in its crown: one edge, and the shade runs out
  form(c, [[-67, -34], [67, -34], [67, -10], [-67, -10]], '#2f3a72', sh(-70, 0, 0, 0, '#8e9fdc', 0.6));
  for (const y of [-31, -13]) form(c, box(-67, y, 134, 1), rgba('#a9b7ee', 0.55));
  form(c, [[34, -23], [56, -39], [58, -5]], '#3f4c92', sh(30, -40, 46, -20, '#b4c1f4', 0.75)); // its bow
  form(c, [[34, -23], [14, -37], [12, -8]], '#3f4c92', sh(8, -40, 24, -20, '#b4c1f4', 0.85));
  form(c, rr(29, -31, 10, 17, 3), '#55639f', sh(27, -34, 34, -22, '#dfe6ff', 0.8));
  form(c, limb([[-112, 3], [-68, 15], [0, 18], [68, 15], [112, 3]], [1, 2, 2.4, 2, 1]), '#2f3a72');
}

// ── 4.10: the tiny door in the mast ────────────────────────────────────────────────────────────────
export const MAST_DOOR = { x: 960, y: 590, w: 236 };
/** open 0..1 · knock 0..1 = the knuckles touch · hand 0..1 = how far the hand is in the picture · note 0..1 = the note comes towards us, null = none · brim 0..1 = the hat slips down over the picture */
export function mastDoor(ctx, t, { open = 0, knock = 0, hand: shown = 1, note = 0, brim = 0 } = {}) {
  form(ctx, all(), '#dfe7fc', sh(-100, 100, 1000, 500, '#fffdf2', 1), sh(2000, 1000, 1200, 500, '#8fa3e4', 0.95));
  ctx.drawImage(soft('s4a poster far', W, H, (c) => { form(c, box(1240, -40, 760, 900), '#c9a7c9', orb(1500, 300, 500, '#ffe9cf', 1)); form(c, box(1540, 200, 300, 700), '#5c6cb6'); form(c, box(1240, 700, 760, 160), '#3f4d9c'); form(c, box(-40, 930, 2000, 200), '#f6f8ff'); }, 60, 4), 0, 0, W, H);
  const [left, right] = [716, 1204];
  shadowOn(ctx, [[right, -40], [right + 250, -40], [right + 250, 1120], [right, 1120]], '#6a7fcb', 0.28);
  form(ctx, box(left, -40, right - left, 1180), '#a9b2dc', sh(left - 60, 0, left + 190, 0, '#fffdf4', 1), sh(right + 40, 0, right - 250, 0, '#45539c', 0.95), sh(right - 400, 0, right - 300, 0, '#a9b2dc', 0));
  for (const y of [330, 900]) form(ctx, box(left - 18, y - 24, right - left + 36, 48), '#7f8bc4', sh(left - 60, 0, left + 160, 0, '#ffffff', 0.95), sh(right + 60, 0, right - 180, 0, '#2f3b80', 0.95));
  const D = MAST_DOOR;
  chestDoor(ctx, D.x, D.y, D.w, { open, handle: s2(lin(0, 0.12, open)), hinge: 'left', inside: (c, { w, h }) => {
    form(c, box(-w, -h * 1.2, 2 * w, h * 1.4), '#27336f', sh(-w * 0.9, -h, w * 0.2, -h * 0.3, '#8ea1e6', 0.6));
    form(c, box(-w, -h * 0.13, 2 * w, h * 0.2), '#5b6cbb', sh(-w, -h * 0.13, w * 0.3, 0, '#dfe6ff', 0.7));
    if (note !== null && note < 0.02) foldedNote(c, 4, -h * 0.12, w * 0.6);
  } });
  // the brim of the hat over it all
  if (brim > -1) { ctx.save(); ctx.translate(900, 40 + 40 * brim - 700 * Math.max(0, -brim)); ctx.rotate(-0.05 - 0.06 * brim); ctx.scale(7.4, 7.4); withUnit(7.4, () => feltHat(ctx)); ctx.restore(); }
  if (note !== null && note >= 0.02) { const n = s2(note); foldedNote(ctx, mix(D.x + 4, 960, n), mix(D.y + D.w * 0.66, 720, n), mix(D.w * 0.6, 760, n)); }
  if (shown > 0) {
    const tip = [D.x + 76 + 74 * (1 - knock) + 900 * (1 - shown), D.y - 60 - 10 * (1 - knock) + 260 * (1 - shown)];
    asOne(ctx, 0.4 * shown, (c) => form(c, limb([[tip[0] + 40 + 40 * (1 - knock), tip[1] + 36], [tip[0] + 260, tip[1] + 100], [tip[0] + 900, tip[1] + 330]], [22, 70, 110]), '#3a4a97'));
    const o = { look: WHO.brian.look, pose: POSE.point, side: 'left', yaw: 70, roll: -72, l: 1, r: 0.2, shade: 0.3 };
    hand(ctx, ...aim(tip, 'index', 620, o), 620, o);
  }
}
/**
 * A sheet folded three times, it stands like a screen; (x, y) = the middle of its lower edge, w = width.
 * flat 0..1 = it is pulled out to the band [x, y, w, h], and its lines become the pictures of the plan
 */
export function foldedNote(c, x, y, w, { flat = 0, band = [0, 0, 0, 0] } = {}) {
  const h = w * 0.9;
  const [bx, by, bw, bh] = band;
  const fold = [[-0.5, 0], [-0.2, 0.07], [0.14, -0.02], [0.46, 0.06]].map(([u, d], i) => pointBetween([x + u * w, y + d * w], [bx + (i / 3) * bw, by + bh], flat));
  const high = mix(h, bh, flat);
  const ink = 1 - lin(0.1, 0.6, flat);
  for (let i = 0; i < 3; i++) {
    const [[ax, ay], [ex, ey]] = [fold[i], fold[i + 1]];
    form(c, [[ax, ay], [ax, ay - high], [ex + flat, ey - high], [ex + flat, ey]], mixHex(['#fffdf5', '#c9cbea', '#f6f1e6'][i], '#fbf7ec', Math.round(flat * 16) / 16), flat < 1 && sh(mix(ax, ex, i === 1 ? 1.2 : -0.1), 0, mix(ax, ex, 0.5), 0, i === 1 ? '#8f97cf' : '#ffffff', 0.7 * (1 - flat)));
    if (ink > 0) for (let n = 0; n < 5; n++) form(c, [[0.16, 0.84], [0.8, 0.84], [0.8, 0.8], [0.16, 0.8]].map(([u, v]) => [mix(ax, ex, u), mix(ay, ey, u) - high * (v - n * 0.15)]), rgba('#3f55ad', 0.75 * ink));
  }
  if (flat <= 0) return;
  within(c, [...fold.map(([px, py]) => [px, py - high]), ...[...fold].reverse()], () => {
    for (const e of [0.06, 0.9]) form(c, box(bx - 60, mix(y - h, by, flat) + high * e, bw + 120, bh * 0.04), rgba('#4f69c6', flat));
    faded(c, lin(0.4, 0.95, flat), () => { for (let i = 8; i < 19; i++) { c.save(); c.translate(bx + ((i - 7.5) / 11) * bw, by + bh / 2); c.scale((bw / 880) * 0.505, (bh / 128) * 0.551); withUnit(bh / 128, () => PLAN[i](c, '#a9b4e2')); c.restore(); } });
  });
}

// ── 4.11 and 4.12: Brian's plan runs round the room ────────────────────────────────────────────────
const fillAll = (c, colour, ...paths) => { for (const p of paths) form(c, p, colour); };
/** 27 little pictures, each in a field 100 × 100 round 0, 0: f(c, colour) */
export const PLAN = [
  (c, k) => fillAll(c, k, (q) => { q.roundRect(-34, -20, 68, 40, 20); q.rect(3, -14, -6, 28); }), // medicine
  (c, k) => fillAll(c, k, [[-36, 6], [36, 6], [30, 16], [-30, 16]], (q) => { q.moveTo(-28, 0); q.quadraticCurveTo(0, -46, 28, 0); q.closePath(); }), // lunch
  (c, k) => fillAll(c, k, (q) => { q.moveTo(0, -36); q.quadraticCurveTo(28, -2, 22, 14); q.arc(0, 12, 23, 0, Math.PI); q.quadraticCurveTo(-28, -2, 0, -36); }), // wash
  (c, k) => fillAll(c, k, (q) => { q.moveTo(-18, -36); q.lineTo(8, -36); q.lineTo(8, 2); q.lineTo(30, 14); q.quadraticCurveTo(38, 32, 20, 34); q.lineTo(-10, 28); q.quadraticCurveTo(-18, 24, -18, 10); }), // sock
  (c, k) => fillAll(c, k, [[-22, -34], [22, -34], [16, 36], [-16, 36]]), // glass
  (c, k) => fillAll(c, k, rr(-32, -34, 29, 31, 2), rr(3, -34, 29, 31, 2), rr(-32, 3, 29, 31, 2), rr(3, 3, 29, 31, 2)), // window
  (c, k) => fillAll(c, k, (q) => { q.roundRect(-36, -14, 72, 46, 8); q.moveTo(-2, 9); q.arc(-16, 9, 14, 0, 7, true); }, stroke([[-24, -16], [22, -38]], 3), dot(20, 0, 5), dot(20, 18, 5)), // radio
  (c, k) => fillAll(c, k, dot(0, 0, 18), ...Array.from({ length: 8 }, (_, i) => stroke([[26 * Math.cos(i * TAU / 8), 26 * Math.sin(i * TAU / 8)], [37 * Math.cos(i * TAU / 8), 37 * Math.sin(i * TAU / 8)]], 4))), // sun
  (c, k) => fillAll(c, k, rr(-34, -6, 68, 22, 5), rr(-38, -28, 8, 60, 3), rr(30, -2, 8, 34, 3), rr(-28, -20, 24, 14, 6)), // bed
  (c, k) => fillAll(c, k, stroke([[-34, 22], [26, -22]], 4), stroke([[14, -28], [32, -40]], 7)), // brush
  (c, k) => fillAll(c, k, (q) => { q.moveTo(-34, -16); q.lineTo(-6, -16); q.lineTo(12, 2); q.quadraticCurveTo(38, 8, 36, 24); q.lineTo(-34, 24); }), // shoe
  (c, k) => fillAll(c, k, rr(-36, -20, 72, 14, 4), ...Array.from({ length: 8 }, (_, i) => rr(-35 + i * 9.2, -10, 5, 34, 2))), // comb
  (c, k) => fillAll(c, k, ring(-16, 0, 18, 8), rr(0, -4, 38, 8, 3), rr(22, 0, 7, 16, 2), rr(32, 0, 6, 12, 2)), // key
  (c, k) => fillAll(c, k, [[-36, -24], [-3, -18], [-3, 28], [-36, 22]], [[36, -24], [3, -18], [3, 28], [36, 22]]), // book
  (c, k) => fillAll(c, k, rr(-14, 6, 28, 28, 3), limb([[0, 6], [-4, -14], [-24, -30]], [3, 8, 2]), limb([[0, 6], [6, -16], [24, -34]], [3, 9, 2])), // plant
  (c, k) => fillAll(c, k, rr(-38, 6, 76, 10, 5), rr(-22, -26, 44, 34, 10)), // hat
  (c, k) => fillAll(c, k, [[-12, -34], [12, -34], [36, -6], [24, 4], [20, 0], [20, 36], [-20, 36], [-20, 0], [-24, 4], [-36, -6]]), // shirt
  (c, k) => fillAll(c, k, (q) => { q.arc(0, -2, 34, Math.PI, 0); q.closePath(); }, stroke([[0, -2], [0, 26], [10, 32]], 4)), // umbrella
  (c, k) => fillAll(c, k, rr(-18, -36, 36, 72, 8)), // phone
  (c, k) => fillAll(c, k, [[-16, -34], [16, -34], [28, 0], [-28, 0]], rr(-3, 0, 6, 30, 1), rr(-18, 28, 36, 7, 3)), // lamp
  (c, k) => fillAll(c, k, (q) => { q.rect(-22, -36, 44, 72); q.moveTo(17, 2); q.arc(12, 2, 5, 0, 7, true); }), // door
  (c, k) => fillAll(c, k, dot(-14, 22, 13), dot(20, 14, 13), rr(-6, -34, 6, 56, 1), rr(28, -40, 6, 54, 1), [[-6, -34], [34, -42], [34, -28], [-6, -20]]), // music
  (c, k) => fillAll(c, k, rr(-22, -36, 8, 70, 3), rr(-22, -2, 44, 10, 3), rr(14, 0, 8, 34, 3)), // chair
  (c, k) => fillAll(c, k, [[0, -40], [22, -10], [-22, -10]], [[0, -22], [30, 18], [-30, 18]], rr(-5, 18, 10, 18, 1)), // tree
  (c, k) => fillAll(c, k, ring(0, 0, 34, 7), stroke([[0, 0], [0, -20]], 4), stroke([[0, 0], [14, 8]], 4)), // clock
  (c, k) => fillAll(c, k, rr(-32, -26, 64, 46, 5), rr(-14, 22, 28, 8, 2)), // television
  (c, k) => fillAll(c, k, (q) => { q.arc(0, 0, 34, -1.9, 1.9, false); q.arc(-20, 0, 32, 1.45, -1.45, true); q.closePath(); }), // moon
];
const ROOM = { vx: 960, vy: 404, left: 520, right: 1400, top: 96, low: 676 };
const roomAt = (x, y, k) => [ROOM.vx + (x - ROOM.vx) * k, ROOM.vy + (y - ROOM.vy) * k];
const BAND = [330, 458];
/** A place on the frieze: 0 … 27 along the walls → { x, y, k = size, sx = squeeze, side } */
function onPlan(i) {
  const [n1, n2] = [8, 19];
  if (i >= n1 && i <= n2) return { x: mix(ROOM.left, ROOM.right, (i - n1) / (n2 - n1)), y: (BAND[0] + BAND[1]) / 2, k: 1, side: 0 };
  const far = i < n1 ? n1 - i : i - n2;
  const k = 1 / (1 - 0.0765 * far); // even steps along the wall in space
  const [x, y] = roomAt(i < n1 ? ROOM.left : ROOM.right, (BAND[0] + BAND[1]) / 2, k);
  return { x, y, k, side: i < n1 ? -1 : 1 };
}
/** Where the pole stands when it is at place i of the plan */
export const poleOnPlan = (i) => { const p = onPlan(i); const k = p.k * (p.side ? 0.94 : 1.16); const [x, y] = roomAt(p.x === undefined ? 960 : ROOM.vx + (p.x - ROOM.vx) / p.k, ROOM.low, k); return { x: p.side ? mix(ROOM.vx, x, 0.86) : x, y, h: 372 * k, yaw: p.side ? p.side * (90 + 55 * (1 - 1 / p.k)) : 172 }; };
/**
 * grown = how much of the strip has unrolled from its middle to both ends (0 … 27) · lit(i) 0..1 = picture i is on · tram = place of the pole on the plan, null = no pole · title, count 0..1 = the two lines on the wall · people 0..1 · brian 0..1 = his way in from the right
 */
export function planRoom(ctx, t, { grown = 27, strip: shown = 1, lit = () => 0, tram = 0, title = 1, count = 0, people = 1, brian: here = 1, counted = 27 } = {}) {
  const R = ROOM;
  const corner = (x, y) => [[x, y], roomAt(x, y, 3.2)];
  // back wall, side walls, ceiling, floor. The light comes in from the right.
  form(ctx, box(R.left - 2, R.top - 2, R.right - R.left + 4, R.low - R.top + 4), '#e6ebfc', sh(R.right + 60, 100, 700, 420, '#fffdf2', 0.95), sh(R.left - 40, 700, 900, 420, '#b2c0f2', 0.7)); // 2 px under its neighbours: edge to edge, the dark ground comes through as a thin line, on and off during the slow zoom
  const quad = (a, b) => { const [p, q] = corner(...a); const [r, s] = corner(...b); return [p, q, s, r]; };
  form(ctx, quad([R.left, R.top], [R.left, R.low]), '#d3dcf9', sh(R.left + 10, 0, 60, 0, '#fffcef', 0.8), sh(-60, 1100, 300, 700, '#8d9fe2', 0.8));
  form(ctx, quad([R.right, R.top], [R.right, R.low]), '#a3b2ec', sh(1960, 0, 1500, 0, '#7f91d8', 0.9), sh(R.right, 1000, 1500, 500, '#c5cffa', 0.6));
  form(ctx, quad([R.left, R.top], [R.right, R.top]), '#c4cff6', sh(960, -60, 960, 100, '#93a5e6', 0.7));
  form(ctx, quad([R.left, R.low], [R.right, R.low]), '#c8b9cf', sh(1900, 700, 900, 900, '#fff3da', 0.8), sh(-40, 1100, 700, 800, '#8277b8', 0.85));
  // sunlight with the window's cross lies on the left wall and the floor
  for (const [a, b] of [[0.18, 0.48], [0.52, 0.82]]) form(ctx, [[mix(560, 1240, a), 730], [mix(560, 1240, b), 730], [mix(200, 1240, b), 980], [mix(200, 1240, a), 980]], '#fff6de');
  for (const [u0, u1] of [[1.25, 1.62], [1.7, 2.2]]) for (const [y0, y1] of [[180, 300], [480, 610]]) form(ctx, [roomAt(R.left, y0, u0), roomAt(R.left, y0, u1), roomAt(R.left, y1, u1), roomAt(R.left, y1, u0)], '#fffbe9');
  for (const [x, y] of [[R.left, R.top], [R.right, R.top], [R.left, R.low], [R.right, R.low]]) { const [p, q] = corner(x, y); form(ctx, stroke([p, q], 2), '#8fa1e3'); }
  // the strip
  const strip = (from, to) => {
    const [a, b] = [onPlan(from), onPlan(to)];
    const half = (BAND[1] - BAND[0]) / 2;
    return [[a.x, a.y - half * a.k], [b.x, b.y - half * b.k], [b.x, b.y + half * b.k], [a.x, a.y + half * a.k]];
  };
  const parts = [[0, 8], [8, 19], [19, 27]];
  const [lo, hi] = [13.5 - grown / 2, 13.5 + grown / 2];
  if (shown > 0) for (const [from, to] of parts) {
    const [start, end] = [Math.max(from, lo), Math.min(to, hi)];
    if (end <= start) continue;
    const q = strip(start, end);
    form(ctx, q.map(([x, y]) => [x - 8, y + 14]), rgba('#6f82cf', 0.45));
    form(ctx, q, from === 19 ? '#dfe0f2' : '#fbf7ec', from === 0 ? sh(0, 300, 520, 400, '#e5e2f3', 0.6) : null);
    for (const e of [0.06, 0.9]) { const line = [0, 1, 1, 0].map((s, i) => pointBetween(q[s ? 1 : 0], q[s ? 2 : 3], e + (i > 1 ? 0.04 : 0))); form(ctx, line, '#4f69c6'); }
  }
  if (grown < 27 && shown > 0) for (const e of [onPlan(lo), onPlan(hi)]) { const half = ((BAND[1] - BAND[0]) / 2) * e.k; form(ctx, (c) => c.roundRect(e.x - 16 * e.k, e.y - half * 1.06, 32 * e.k, half * 2.12, 14 * e.k), '#efe8d8', sh(e.x - 18 * e.k, 0, e.x + 6 * e.k, 0, '#ffffff', 0.9), sh(e.x + 18 * e.k, 0, e.x - 2, 0, '#8d8fcf', 0.9)); }
  if (shown > 0) for (let i = 0; i < 27; i++) {
    if (i + 0.15 < lo || i + 0.85 > hi) continue;
    const [a, p, b] = [onPlan(i), onPlan(i + 0.5), onPlan(i + 1)];
    const wide = Math.abs(b.x - a.x) / 104;
    const tall = p.k * 0.84;
    const on = lit(i);
    ctx.save();
    ctx.translate(p.x, p.y);
    if (p.side) ctx.transform(1, ((b.y - a.y) || 0) / (b.x - a.x || 1), 0, 1, 0, 0);
    const pop = 1 + 0.22 * Math.sin(Math.PI * Math.min(1, on));
    ctx.scale(wide * 0.82 * pop, tall * 0.82 * pop);
    if (on > 0.02) form(ctx, (c) => c.arc(0, 0, 50, 0, 7), mixHex('#fbf7ec', '#ffcf6b', Math.round(on * 12) / 12));
    ctx.scale(0.8, 0.8);
    PLAN[i](ctx, mixHex('#a9b4e2', '#26368a', Math.round(on * 12) / 12));
    ctx.restore();
  }
  type(ctx, 'BRIAN’S PLAN', 960, 236, { size: 104, font: 'serif', color: SNOW.ink, align: 'center', sp: 4, a: title });
  if (count > 0) type(ctx, `${counted} THINGS`, 960, 590, { size: 104, font: 'serif', color: SNOW.ink, align: 'center', sp: 4, a: count });
  const shadow = '#5c67b4';
  const at = tram === null ? null : poleOnPlan(tram);
  const drawPole = () => {
    cast(ctx, at.x, at.y, { long: 0.16, skew: -0.8, a: 0.5 }, (c) => pole(c, 0, 0, at.h, { yaw: at.yaw, tint: shadow, lift: 0.86, out: 0.5 }));
    pole(ctx, at.x, at.y, at.h, { t, yaw: at.yaw, lift: 0.86, out: 0.5, grip: 0.4, roll: at.x, light: 1, tone: { l: 0.3, r: 1, shade: 0.35, light: '#fff3d2' }, ground: 0, tag: null });
  };
  if (at && at.h < 520) drawPole();
  if (people > 0) {
    const brian = [mix(2140, 1296, here), mix(858, 806, here), mix(560, 470, here)];
    const steps = { ph: here * 5.2, amp: clamp((1 - here) * 7) };
    cast(ctx, ...brian.slice(0, 2), { long: 0.2, skew: -0.9, a: 0.5 }, (c) => personF(c, 0, 0, brian[2], { back: 1, look: flatLook(shadow), hair: 'short', ...steps }));
    personF(ctx, ...brian, { t, back: 1, away: 1, ...steps, turn: mix(-0.6, 0.2 * Math.sin(0.9 * t), here), look: WHO.brian.look, hair: 'short', arms: 'pocket', l: 0.3, r: 1, shade: 0.4 });
    const visitor = [1628, 930, 700];
    const look = dress(['#6b5648', '#ffe3ba', '#35283a'], 'deep'); // umber: petrol belongs to Georgena
    cast(ctx, ...visitor.slice(0, 2), { long: 0.2, skew: -0.9, a: 0.5 }, (c) => personS(c, 0, 0, visitor[2], { look: flatLook(shadow), hair: 'bun' }));
    personS(ctx, ...visitor, { t, look, hair: 'bun', arms: 'down', turn: 1, nod: -0.15, l: 0.3, r: 0.9, shade: 0.5 });
    const [bx, by] = [visitor[0] + 8, visitor[1] - 262];
    form(ctx, limb([[bx - 34, by], [bx, by - 46], [bx + 34, by]], [5, 5, 5]), '#e8d9b8');
    form(ctx, [[bx - 62, by - 4], [bx + 62, by - 4], [bx + 50, by + 150], [bx - 50, by + 150]], '#eadcbd', sh(bx + 80, by, bx, by + 60, '#fffdf0', 0.9), sh(bx - 70, by + 160, bx, by + 60, '#a68fb0', 0.7));
    form(ctx, limb([[bx + 20, by - 4], [bx + 30, by - 66], [bx + 60, by - 92]], [10, 16, 5]), '#6fae7c');
    const brenda = [352, 948, 690];
    cast(ctx, ...brenda.slice(0, 2), { long: 0.2, skew: -0.9, a: 0.5 }, (c) => chairSide(c, 0, 0, brenda[2], { flip: true, flat: shadow }));
    chairSide(ctx, ...brenda, { t, flip: true, nod: -0.2, l: 0.9, r: 0.3, shade: 0.4 });
  }
  if (at && at.h >= 520) drawPole();
}

// ── 4.13 to 4.16: a ride on its gripper, from the first light of the day to the evening ─────────────
/** The hour lies over the picture: nothing round (x, y), where the light is, and its full colour from `far` px on. share 0..1 */
function theHour(ctx, [x, y], near, far, colour, share) {
  if (share <= 0.004) return;
  const g = ctx.createRadialGradient(x, y, Math.max(0, near), x, y, Math.max(near + 1, far));
  for (const [at, a] of [[0, 0], [0.25, 0.16], [0.5, 0.5], [0.75, 0.84], [1, 1]]) g.addColorStop(at, rgba(colour, a * share));
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = g;
  ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.restore();
}
/** The gripper from behind, as if the camera sat on it. (x, y) = its knuckle, wide 0..1 = how far it is open, holds(ctx) = between the fingers, origin there */
function fromTheGripper(ctx, x, y, { wide = 1, holds = null } = {}) {
  const steel = '#b9c2e8';
  form(ctx, limb([[x + 60, 1240], [x + 20, y + 130], [x, y + 20]], [150, 84, 62]), steel, sh(x - 170, 0, x - 10, 0, '#ffffff', 0.9), sh(x + 190, 0, x + 20, 0, '#5a69b4', 0.95));
  form(ctx, (c) => c.ellipse(x + 8, y + 74, 92, 30, 0.02, 0, 7), '#8b98d4', sh(x - 90, 0, x, 0, '#ffffff', 0.7), sh(x + 100, 0, x, 0, '#3e4b95', 0.8));
  holds?.(ctx);
  for (const s of [-1, 1]) {
    const [kx, ky] = [x + s * mix(120, 196, wide), y - 96];
    const [tx, ty] = [x + s * mix(74, 214, wide), y - 270];
    form(ctx, limb([[x, y + 10], [kx, ky], [tx, ty]], [50, 38, 30]), '#1f2b6b', sh(kx - 90, ky - 60, kx + 10, ky, '#8ea2ef', 0.75), sh(kx + 90, ky + 80, kx, ky, '#0c1136', 0.8));
    form(ctx, limb([[mix(kx, tx, 0.45), mix(ky, ty, 0.45)], [tx, ty - 16]], [44, 40]), '#f2ead8', sh(tx - 60, ty - 40, tx, ty + 10, '#fffef7', 0.95), sh(tx + 66, ty + 60, tx + 6, ty + 10, '#9a90c4', 0.9));
  }
  form(ctx, (c) => c.arc(x, y + 8, 46, 0, 7), '#2b3a84', sh(x - 50, y - 40, x, y, '#a9b9f7', 0.8));
}
/** A plate with a sandwich, its ellipse 2 rx wide, seen from above the gripper; origin = middle of the plate */
function sandwichPlate(c, { rx = 210, ry = 74, bread = true } = {}) {
  form(c, (q) => q.ellipse(0, 12, rx, ry, 0, 0, 7), '#8b9ad8');
  form(c, (q) => q.ellipse(0, 0, rx, ry, 0, 0, 7), '#fbfaf6', sh(-rx, -ry, 0, 0, '#ffffff', 1), sh(rx * 1.05, ry, rx * 0.2, 0, '#a9b3e4', 0.9));
  form(c, (q) => q.ellipse(0, 2, rx * 0.7, ry * 0.66, 0, 0, 7), '#e9ebf8', sh(rx * 0.7, ry * 0.5, -rx * 0.2, 0, '#ffffff', 0.9), sh(-rx * 0.8, -ry * 0.5, 0, 0, '#aab5e6', 0.8));
  if (bread) sandwich(c);
}
export function sandwich(c) {
  for (const [dx, dy] of [[-8, -4], [20, 14]]) {
    form(c, [[dx - 98, dy + 6], [dx + 92, dy + 4], [dx + 92, dy - 18], [dx - 98, dy - 16]], '#d9a86a', sh(dx - 100, 0, dx, 0, '#ffe3b0', 0.8));
    form(c, (q) => { q.moveTo(dx - 104, dy - 14); for (let i = 0; i <= 8; i++) q.quadraticCurveTo(dx - 92 + i * 24, dy - 14 + (i % 2 ? 9 : -9), dx - 80 + i * 23, dy - 20); q.lineTo(dx + 100, dy - 34); q.lineTo(dx - 104, dy - 34); }, '#7dbb78');
    form(c, [[dx - 98, dy - 26], [dx + 94, dy - 28], [dx + 94, dy - 42], [dx - 98, dy - 40]], '#f3d58a');
    form(c, [[dx - 98, dy - 38], [dx + 94, dy - 40], [dx + 30, dy - 96], [dx - 60, dy - 94]], '#efcf98', sh(dx - 100, dy - 100, dx, dy - 60, '#fff6da', 0.9), sh(dx + 110, dy - 30, dx + 20, dy - 70, '#b98753', 0.6));
  }
}
/** A picture of the plan that is on: 0 = pills, 1 = lunch */
function stopSign(ctx, [x, y], which) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1.5, 1.5);
  form(ctx, (c) => c.arc(0, 0, 52, 0, 7), '#ffcf6b', sh(-60, -50, 10, 0, '#fff0bd', 0.9));
  withUnit(1.5, () => PLAN[which](ctx, '#26368a'));
  ctx.restore();
}
export const RIDE = 2500; // px between its first and its second stop
/** Where its plate stands when it has nudged him */
export const PLATE = [974, 670, 242];
/** Where the gripper holds it, as long as it does not nudge */
export const plateNow = (t) => [960 + 14 * Math.sin(1.7 * t), PLATE[1] + 5 * Math.sin(2.3 * t)];
/** How his left hand holds the bread: its fingers behind it, its thumb in front */
const LUNCH_HAND = { side: 'left', yaw: 64, roll: -86, l: 0.25, r: 1, top: 0.6, shade: 0.5, sleeve: false };
const LUNCH_K = 1.15; // the bread on the plate
const LUNCH_SIZE = 236; // his hand
/** Brian's arm over the plate. take 0..1 = his hand goes to the bread, lift 0..1 = up with it. (x, y) = where he stands, bread = where it lies on the plate */
function takesLunch(ctx, t, x, y, { take, lift, bread }) {
  const k = 1.64;
  const at = [mix(bread[0], x - 330, lift), mix(bread[1], bread[1] - 70, lift) - 26 * Math.sin(Math.PI * lift)];
  const o = { ...LUNCH_HAND, look: WHO.brian.look, pose: mixPose(POSE.open, POSE.mug, s2(lin(0.6, 1, take))), roll: LUNCH_HAND.roll + 26 * (1 - take) + 12 * lift, t };
  const palm = pointBetween([x - 60, 1330], [at[0] + 40, at[1] - 22], take);
  palm[0] -= 150 * Math.sin(Math.PI * take) * (1 - take);
  const { wrist } = handAt(...palm, LUNCH_SIZE, o);
  const [shoulder, cuff] = [[-10, -762], [(x - wrist[0] - 14) / k, (wrist[1] - y) / k]]; // in units of his body, which faces the other way round
  const { elbow } = bent(shoulder, cuff, 178, 178);
  o.elbow = [x - elbow[0] * k, y + elbow[1] * k];
  hand(ctx, ...palm, LUNCH_SIZE, { ...o, only: 'behind' });
  if (take >= 1) { ctx.save(); ctx.translate(...at); ctx.rotate(-0.1 * lift); ctx.scale(LUNCH_K, LUNCH_K); withUnit(LUNCH_K, () => sandwich(ctx)); ctx.restore(); }
  hand(ctx, ...palm, LUNCH_SIZE, { ...o, only: 'before' });
  scaled(ctx, x, y, k, (c) => armOf(c, WHO.brian.look, shoulder, cuff, false, { glare: 0.6 * s2(lin(0, 0.45, take)) }), 0, true); // the light comes onto his sleeve as it turns to the window, not from one picture to the next
}
/** about 0..1 = Brian turns round to the plate, take 0..1 = his hand goes to the bread, lift 0..1 = up with it, only 'arm' = nothing but this arm · own 1..0 = the gripper sinks out of the picture, only = nothing but the gripper, plate false = its fingers are empty · pan = px the camera has gone along the wall · open 0..1 = the lid · glow = the light in it · push 0..1 = the nudge */
export function gripperRide(ctx, t, { pan = 0, open = 0, push = 0, about = 0, take = 0, lift = 0, wide = 1, own = 1, only = false, plate = true } = {}) {
  const taken = pan > 1180; // on the way it takes the plate from the shelf
  const g = [960 + 14 * Math.sin(1.7 * t) + 74 * push, 846 - 46 * push + 5 * Math.sin(2.3 * t) + 700 * (1 - own)];
  const gripper = () => { if (own > 0) fromTheGripper(ctx, ...g, { wide: taken ? 0.86 : wide, holds: taken ? (c) => { c.save(); c.translate(g[0], g[1] - 176); c.scale(1.15, 1.15); plate && sandwichPlate(c, { bread: take < 1 }); c.restore(); } : null }); };
  const his = [960 + RIDE + 190 - pan + 26 * push + 236 * s2(about), 1910 - 4 * push]; // where he stands in the picture
  const arm = () => { if (take > 0) takesLunch(ctx, t, ...his, { take, lift, bread: plateNow(t) }); };
  if (only === 'arm') return arm();
  if (only) return gripper();
  form(ctx, all(), '#dfe6fb', sh(2020, 100, 700, 560, '#fffbee', 0.95), sh(-100, 1100, 700, 600, '#a5b5ee', 0.85));
  ctx.save();
  ctx.translate(-pan, 0);
  const seen = (x, w = 400) => x - pan > -w && x - pan < W + w;
  // the plan above, at its stops
  form(ctx, box(-1200, 62, RIDE + 4400, 236), '#fbf7ec');
  form(ctx, box(-1200, 78, RIDE + 4400, 10), '#4f69c6');
  form(ctx, box(-1200, 272, RIDE + 4400, 10), '#4f69c6');
  for (let i = -3; i < 13; i++) {
    const x = 960 + i * (RIDE / 6);
    if (!seen(x)) continue;
    if (i === 0 || i === 6) continue; // the two that are on shine through every hour, they come last
    ctx.save();
    ctx.translate(x, 180);
    ctx.scale(1.5, 1.5);
    withUnit(1.5, () => PLAN[2 + ((i + 24) % 24)](ctx, '#aab5e3'));
    ctx.restore();
  }
  // the shelf
  form(ctx, box(-1200, 742, RIDE + 1300, 40), '#f7f8ff', sh(0, 730, 0, 790, '#ffffff', 0.9));
  form(ctx, box(-1200, 782, RIDE + 1300, 74), '#8c9ddd', sh(0, 776, 0, 870, '#5c6dbb', 0.7));
  // first stop: the box with its seven compartments
  if (pan < 1900) {
    const [w, h, x0, y0] = [196, 262, 960 - 686 - 98 + 98, 742];
    shadowOn(ctx, [[x0 - 150, y0 - h * 0.8], [x0 + 6, y0 - h], [x0 + 6, y0], [x0 - 200, y0]], '#6c80d0', 0.45);
    form(ctx, rr(x0 - 16, y0 - h - 18, w * 7 + 32, h + 18, 26), '#6f8fe0', sh(x0 + w * 7 + 40, 0, x0 + w * 4, 0, '#dcebff', 0.8), sh(x0 - 30, y0 + 20, x0 + 500, y0 - 200, '#3f57b4', 0.7));
    for (let i = 0; i < 7; i++) {
      const x = x0 + i * w;
      const mine = i === 3;
      form(ctx, rr(x + 10, y0 - h + 2, w - 20, h - 22, 20), mine ? mixHex('#4d66c4', '#ffe29a', Math.round(open * 16) / 16) : '#a9c1f7', mine ? sh(x + w, y0 - h, x + 40, y0 - 30, '#fff9e4', open) : sh(x + w, y0 - h - 10, x + 40, y0 - 60, '#eef5ff', 0.8), !mine && sh(x, y0, x + 90, y0 - 110, '#6f8ce0', 0.8));
      if (!mine) { form(ctx, rr(x + w / 2 - 20, y0 - 50, 40, 12, 6), '#7f9be8'); continue; }
      form(ctx, box(x + 14, y0 - 78, w - 28, 54), mixHex('#3d54b0', '#f6bf6c', Math.round(open * 16) / 16), sh(x + w, 0, x + 20, 0, '#fff0c2', 0.8 * open));
      form(ctx, (c) => c.ellipse(x + w * 0.38, y0 - 62, 30, 17, 0, 0, 7), '#ffffff', sh(x + 40, y0 - 40, x + 90, y0 - 66, '#a7a4dc', 0.9));
      form(ctx, limb([[x + w * 0.6, y0 - 54], [x + w * 0.8, y0 - 70]], [15, 15]), '#7fd0c4', sh(x + w * 0.9, y0 - 90, x + w * 0.7, y0 - 60, '#e9fffb', 0.9));
      const wide1 = (w - 16) * Math.cos(open * 2.05); // the leaf swings out like a window
      const near = 1 + 0.16 * Math.sin(open * 2.05);
      const leaf = [[x + 8, y0 - h + 2], [x + 8 + wide1, y0 - h / 2 - 10 - (h / 2 - 12) * near], [x + 8 + wide1, y0 - h / 2 - 10 + (h / 2 - 12) * near], [x + 8, y0 - 20]];
      form(ctx, leaf, '#a9c1f7', sh(x + 8 + wide1, y0 - h, x + 30, y0 - 60, '#f2f8ff', 0.9));
      form(ctx, stroke([pointBetween(leaf[0], leaf[1], 0.5), pointBetween(leaf[3], leaf[2], 0.5)], 4), '#6d88de');
      form(ctx, stroke([pointBetween(leaf[0], leaf[3], 0.5), pointBetween(leaf[1], leaf[2], 0.5)], 4), '#6d88de');
    }
    if (open > 0) form(ctx, [[x0 + 3 * w + 14, 744], [x0 + 4 * w - 14, 744], [x0 + 4 * w - 60, 782], [x0 + 3 * w - 110, 782]], rgba('#ffe7a6', 0.9 * open));
  }
  const plateAt = [960 + 1180, 742 - 60];
  if (!taken) { ctx.save(); ctx.translate(...plateAt); ctx.scale(1.15, 1.15); sandwichPlate(ctx); ctx.restore(); }
  // second stop: Brian, from behind, at his window
  if (pan > 700) {
    const [x, y] = [960 + RIDE + 190, 1910];
    form(ctx, box(x - 60, 330, 900, 900), '#d5e4ff', sh(x + 760, 300, x + 200, 800, '#fffbe6', 1));
    for (const [a, b, c, d] of [[x - 96, 300, 36, 900], [x + 330, 300, 30, 900], [x - 96, 300, 1000, 36]]) form(ctx, box(a, b, c, d), '#ffffff', sh(a - 20, 0, a + 60, 0, '#93a6e6', 0.7));
    ctx.save();
    ctx.translate(his[0] + pan, his[1]);
    ctx.rotate(0.018 * push);
    const him = { t, look: WHO.brian.look, hair: 'short', shade: 0.45 };
    if (about < 1) personT(ctx, 0, 0, 1640, { ...him, u: 1 - about, side: -1, back: 1, l: 0.25, r: 1 }); // from the first picture on, not personF before it: the light on his sleeve would jump as he starts to turn
    else personS(ctx, 0, 0, 1640, { ...him, flip: true, arms: take > 0 ? 'none' : 'down', nod: -0.2 * lift, l: 1, r: 0.25 });
    ctx.restore();
  }
  ctx.restore();
  theHour(ctx, [1900, 420], 200, 2100, '#7f8fe2', 0.8 * lin(1500, RIDE, pan)); // noon stands in his window, the wall away from it lies in the shade
  const early = 1 - s2(lin(250, 1700, pan)); // at the pills the day has not begun: the only light is in their compartment
  const sun = [960 - pan, 640];
  halo(ctx, ...sun, 680, '#ffc76a', 0.62 * open * early);
  gripper();
  theHour(ctx, sun, 130 * open, mix(60, 1180, open), '#4c5cc4', 0.88 * early);
  for (const i of [0, 1]) if (seen(960 + i * RIDE)) stopSign(ctx, [960 + i * RIDE - pan, 180], i);
  arm();
}

export const BASIN = { x: 960, y: 1010, rx: 980, ry: 214 };
const TOWEL = { x: 588, y: 318 }; // the middle of its ring
const LINEN = ['#efe5d0', '#fffdf0', '#8f7fb2'];
/** The towel on its ring, (x, y) = where it is folded over it */
function hungTowel(c, x, y) {
  form(c, (q) => { q.moveTo(x - 50, y + 38); q.quadraticCurveTo(x, y + 52, x + 50, y + 38); q.lineTo(x + 56, y + 246); q.quadraticCurveTo(x, y + 254, x - 56, y + 246); q.closePath(); }, LINEN[0], sh(x - 70, y + 40, x + 6, y + 120, LINEN[1], 0.9), sh(x + 74, y + 260, x + 14, y + 150, LINEN[2], 0.6));
  for (const d of [186, 206]) form(c, [[x - 55, y + d], [x + 55, y + d + 1], [x + 55, y + d + 9], [x - 55, y + d + 8]], '#4f69c6');
}
/**
 * Brian's two arms while he washes, in front of the rim of the basin. body = [x, y, h] of his figure · reach 0..1 = from where personF lets them hang to the water · rub 0..1 = one hand slides over the other, foam · tap = where the water falls
 */
const UNDER_TAP = [404, 936];
function washesHands(c, t, [bx, by, bh], reach, rub) {
  const unit = bh / 1000;
  const { look } = WHO.brian;
  const [coat, lit, dark] = look.coat;
  const on = (x, y) => [bx + x * unit, by + (y - breath(t)) * unit];
  const slide = 17 * Math.sin(10.5 * t) * rub;
  const size = 0.17 * bh;
  const place = (side) => { // the middle of each palm: down and forward over the rim in a bow
    const [x0, y0] = on(134 * side, -440);
    const [x1, y1] = [UNDER_TAP[0] + side * (36 + slide), UNDER_TAP[1] + side * -9 + 3 * Math.sin(5 * t) * rub];
    return [mix(x0, x1, reach), mix(y0, y1, reach) - 40 * unit * Math.sin(Math.PI * reach)];
  };
  const near = s2(lin(0.44, 0.76, reach)); // far away a mitten is enough, over the rim it is a hand that grows because it comes towards us, and its sleeve slips back
  const grown = size * mix(0.46, 1, near);
  for (const side of [-1, 1]) {
    const palm = place(side);
    const from = on(98 * side, -768);
    const { elbow } = bent(from, palm, 176 * unit, 172 * unit, -side);
    const long = Math.max(1, Math.hypot(palm[0] - elbow[0], palm[1] - elbow[1]));
    if (near <= 0) scaled(c, ...palm, unit, (q) => handShape(q, look, 0, 0, Math.atan2(palm[1] - elbow[1], palm[0] - elbow[0]), side, 1, side));
    else hand(c, ...palm, grown, { look, side: side < 0 ? 'right' : 'left', pose: mixPose(POSE.flat, POSE.relaxed, 0.55 + 0.25 * Math.sin(10.5 * t + side)), yaw: 180 - 24 * side, roll: -side * mix(150, 106, reach), elbow, sleeve: false, l: 0.9, r: 0.35, top: 0.6, shade: 0.55 });
    const wrist = pointBetween(palm, elbow, mix(24 * unit, 0.66 * grown, near) / long);
    const outline = limb([from, elbow, wrist], [47 * unit, 46 * unit, 32 * unit]);
    const outer = Math.max(...outline.map(([px]) => side * px));
    form(c, outline, coat, sh(from[0] - side * 58 * unit, from[1], from[0] + side * 62 * unit, from[1], dark, 0.45), sh(side * (outer + 22 * unit), elbow[1], side * (outer - 44 * unit), elbow[1] + 10, lit, side < 0 ? 0.9 : 0.8), near > 0 && sh(elbow[0] - side * 70 * unit, elbow[1] + 60 * unit, elbow[0] + side * 4 * unit, elbow[1] - 16 * unit, dark, 0.6 * near));
  }
  if (rub > 0) { // foam between his hands and on them
    const r = prng(23);
    for (let i = 0; i < 26; i++) {
      const [a, far, big] = [TAU * r(), r(), r()];
      const [x, y] = [84 * far * Math.cos(a), 26 + 34 * far * Math.sin(a)];
      const grown = s2(clamp(rub * 1.7 - 0.7 * r()));
      if (grown > 0.02) lather(c, UNDER_TAP[0] + x + 0.6 * slide * Math.cos(a), UNDER_TAP[1] + y + 2.5 * Math.sin(3 * t + 2 * i), (6 + 17 * big * (1 - 0.6 * far)) * grown * unit / 1.18, { warm: 0.5, deep: 0.7 });
    }
  }
  c.save(); c.translate(bx, by); c.scale(unit, unit); c.translate(0, -breath(t)); withUnit(unit, () => collar(c, look, seenFrom(0), { l: 0.9, r: 0.8 })); c.restore(); // it lies over his shoulders
}
/**
 * 4.15 and 4.16, over the rim of the washbasin. come 0..1 = Brian's way in, out from behind the left side of the door · roll 0..1 = the pole's way in, from behind the right side · ask 0..1 = its lamp and WASH?
 * step 0..1 = he comes up to the basin · water, rub 0..1 = the tap runs, his hands are under it · done 0..1 = a tick stands where WASH? stood · face, zoom 0..1 = the camera goes to the little screen · basin: false = drawn by somebody else
 */
export const WASH_POLE = { x: 1208, y: 942, h: 830 }; // as far beside the door frame as the clip wants it that opens on its screen
const CLOSE = 2496 / WASH_POLE.h;
export function screenOnPole(u = 1) { // the little screen on the picture, [x, y, w, h]
  const P0 = WASH_POLE;
  const [sx, sy] = [P0.x + 2, P0.y - 0.942 * P0.h];
  const [w, h] = [0.168 * P0.h, 0.116 * P0.h];
  const z = mix(1, CLOSE, u);
  const [cx, cy] = [mix(sx, 960, u), mix(sy, 430, u)];
  return [cx - (w * z) / 2, cy - (h * z) / 2, w * z, h * z];
}
export function bathroom(ctx, t, { come = 1, roll = 1, ask = 0, step = 0, water = 0, rub = 0, done = 0, face = 0, zoom = 0, basin = true } = {}) {
  const P0 = WASH_POLE;
  const z = mix(1, CLOSE, zoom);
  const from = [P0.x + 2, P0.y - 0.942 * P0.h];
  placed(ctx, pointBetween(from, [960, 430], zoom), z, from, (c) => {
    // tiles; light comes through the door behind him and from a high window on the left
    form(c, all(), '#c4d6fb', sh(-100, 0, 800, 500, '#fffdf2', 0.95), sh(2000, 1000, 1270, 374, '#8298e2', 0.85)); // the second one is long enough for the library's finest grain from the start: any shorter, and the whole wall gets another grain in the middle of the slow zoom
    c.fillStyle = rgba('#ffffff', 0.75);
    for (let x = -30; x < W + 40; x += 118) c.fillRect(x, -60, 5, 820);
    for (let y = -40; y < 760; y += 118) c.fillRect(-60, y, W + 120, 5);
    form(c, box(-40, 744, W + 80, 420), '#93a5e6', sh(1000, 730, 900, 980, '#f3f1fb', 0.9), sh(-40, 1080, 500, 860, '#5c6fc2', 0.7));
    const D = { x: 700, y: 92, w: 620, h: 652 };
    form(c, box(D.x, D.y, D.w, D.h + 2), '#fdf3dc', sh(D.x + 200, D.y - 60, D.x + 300, D.y + 500, '#fffef8', 1), sh(D.x + D.w + 40, 800, D.x + 300, 500, '#d9c8e6', 0.7));
    form(c, [[D.x, 744], [D.x + D.w, 744], [D.x + D.w + 330, 1100], [D.x - 330, 1100]], '#fff8e6', sh(960, 1120, 960, 800, '#c5d0f7', 0.7));
    for (const [x, y, w, h] of [[D.x - 40, D.y - 40, 40, D.h + 40], [D.x + D.w, D.y - 40, 40, D.h + 40], [D.x - 40, D.y - 40, D.w + 80, 40]]) form(c, box(x, y, w, h), '#eef2ff', sh(x + (x < 900 ? w + 10 : -10), 0, x + (x < 900 ? 0 : w), 0, '#fffdf4', 0.9), sh(0, y + 700, 0, y, '#aebdf2', 0.4));
    // on the left a ring with a towel, on the right a shelf with their two brushes
    form(c, ring(TOWEL.x, TOWEL.y, 54, 9), '#eef2ff', sh(TOWEL.x - 60, TOWEL.y - 54, TOWEL.x + 10, TOWEL.y + 8, '#ffffff', 1), sh(TOWEL.x + 60, TOWEL.y + 58, TOWEL.x, TOWEL.y + 8, '#6b7fd0', 0.8));
    form(c, dot(TOWEL.x, TOWEL.y - 58, 12), '#dfe6ff', sh(TOWEL.x - 14, TOWEL.y - 72, TOWEL.x, TOWEL.y - 58, '#ffffff', 1));
    hungTowel(c, TOWEL.x, TOWEL.y + 14);
    shadowOn(c, box(1470, 484, 316, 20), '#5a6cc0', 0.35);
    form(c, rr(1456, 462, 316, 20, 6), '#f3f5ff', sh(1450, 455, 1560, 480, '#ffffff', 1), sh(1790, 490, 1640, 470, '#8fa1e4', 0.8));
    for (const [x, tilt, tone] of [[1522, -0.2, PLUM.coat], [1552, 0.24, WHO.brian.look.coat]]) { c.save(); c.translate(x, 454); c.rotate(tilt); form(c, rr(-5, -128, 10, 124, 5), tone[0], sh(-10, 0, 3, 0, tone[1], 0.8)); form(c, rr(-9, -142, 18, 34, 5), '#ffffff', sh(12, 0, -4, 0, '#a9b8ec', 0.8)); c.restore(); }
    form(c, [[1494, 384], [1580, 384], [1572, 462], [1502, 462]], rgba('#dcecff', 0.82), sh(1490, 380, 1530, 430, '#ffffff', 1), sh(1590, 460, 1550, 420, '#7f95e0', 0.7));
    form(c, (q) => { q.roundRect(1656, 388, 58, 74, 12); q.rect(1676, 366, 18, 24); }, '#e6b58c', sh(1650, 380, 1690, 420, '#fff0d8', 0.9), sh(1722, 462, 1684, 420, '#8f6a90', 0.7));
    theHour(c, [1010, 430], 330, 1240, '#5465c8', 0.86 * (1 - s2(lin(0, 0.7, zoom)))); // evening: the only light comes through the door
    // both come in from the bright hall, he from behind the left side of the door, the pole from behind the right one. Only what stands behind the wall is cut by it
    const doorway = (inside, draw) => within(c, inside ? all() : [[D.x, D.y], [D.x + D.w, D.y], [D.x + D.w, 1100], [D.x, 1100]], draw);
    const px = mix(1470, P0.x, 1 - (1 - roll) ** 1.7);
    const [py, ph] = [mix(772, P0.y, roll), mix(526, P0.h, roll)];
    if (roll > 0) doorway(roll > 0.72, (q) => {
      cast(q, px, py, { long: 0.42, skew: 0.35, a: 0.42 }, (s) => pole(s, 0, 0, ph, { yaw: 92, tint: '#5a6cc0' }));
      pole(q, px, py, ph, { t, yaw: 92, lift: 0.5, out: 0.3 * s2(lin(0.74, 1, roll)), look: mix(-58, -92, face), roll: px, light: Math.max(ask, 0.25), shine: Math.max(0.3, ask), tone: { l: 0.8, r: 0.7, shade: 0.5, light: '#fff3d2' }, ground: 0, tag: null, screen: (s, { w, h }) => {
        type(s, 'WASH?', 0, 12, { size: 39, font: 'sans', weight: 800, color: '#eaffff', align: 'center', a: ask * (1 - lin(0, 0.3, done)) });
        const drawn = lin(0.3, 1, done);
        if (drawn > 0) { // it is drawn like a tick with a pen: first the short stroke, then the long one
          const [a, b, d] = [[-0.3 * h, 0.03 * h], [-0.07 * h, 0.25 * h], [0.34 * h, -0.24 * h]];
          form(s, limb([a, ...(drawn > 0.35 ? [b, pointBetween(b, d, (drawn - 0.35) / 0.65)] : [pointBetween(a, b, drawn / 0.35)])], [0.052 * h, 0.052 * h, 0.052 * h]), '#eaffff');
        }
      } });
      if (ask > 0) halo(q, px - 4, py - 0.86 * ph, 0.234 * ph, SOFTWARE.lit, 0.55 * ask);
    });
    // Brian: he comes in, then up to the basin
    const far = mix(772, 868, come);
    const [bx, by, bh] = [mix(mix(586, 860, 1 - (1 - come) ** 1.8), 470, step), mix(far, 1500, step), mix(mix(520, 690, come), 1180, step)];
    const walks = clamp((1 - come) * 6) + Math.sin(Math.PI * step);
    const ph0 = come * 2.4 + 1.6 * step;
    doorway(come > 0.55, (q) => {
      cast(q, bx, by, { long: 0.4, skew: -0.3, a: 0.42 }, (z) => personF(z, 0, 0, bh, { look: flatLook('#5a6cc0'), hair: 'short', ph: ph0, amp: Math.min(1, walks) }));
      personF(q, bx, by, bh, { t, ph: ph0, amp: Math.min(1, walks), look: WHO.brian.look, hair: 'short', turn: mix(0.3 * (1 - come), 0.35 * ask, come) * (1 - step) - 0.12 * step, nod: -0.9 * s2(lin(0.5, 1, step)), arms: step > 0 ? 'none' : 'down', l: 0.9, r: 0.8, shade: 0.5 });
    });
    if (basin && zoom < 0.7) washBasin(c, t, { water, dim: 1 });
    if (step > 0) washesHands(c, t, [bx, by, bh], s2(lin(0.1, 1, step)), rub); // over the rim
  });
}
/** The near rim of the basin, big and white, with its tap. E = its ellipse · tap 0..1 = it comes up from below · plate 1 = still the plate it comes from · dim 0..1 = evening, light only from the door behind it */
export function washBasin(c, t, { water = 0, E = BASIN, tap = 1, plate = 0, dim = 0 } = {}) {
  const at = (day, evening) => mixHex(day, evening, Math.round(dim * 16) / 16);
  form(c, (q) => q.ellipse(E.x, E.y + 40 - 28 * plate, E.rx, E.ry + 30 * (1 - plate), 0, 0, 7), at('#7e92db', '#3f4fae'));
  form(c, (q) => q.ellipse(E.x, E.y, E.rx, E.ry, 0, 0, 7), at('#fbfbff', '#aab8f0'), sh(E.x - E.rx, E.y - E.ry, E.x, E.y, at('#ffffff', '#6f82d6'), 1), sh(E.x + E.rx, E.y + 60, E.x + E.rx * 0.2, E.y - 40, at('#a3b4ee', '#5a6cc6'), 0.9), dim > 0 && orb(E.x + 40, E.y - E.ry * 1.25, E.rx * 0.62, '#fff6df', dim));
  form(c, (q) => q.ellipse(E.x, E.y + mix(22, 2, plate), E.rx * mix(0.9, 0.7, plate), E.ry * mix(0.84, 0.66, plate), 0, 0, 7), at(mixHex('#cfdaf9', '#e9ebf8', Math.round(plate * 16) / 16), '#8597e2'), sh(E.x, E.y - E.ry, E.x, E.y + 30, at('#7f95de', '#3c4ba6'), 0.85 * (1 - plate)), sh(E.x - 700, E.y + 200, E.x - 100, E.y, at('#ffffff', '#b9c6f6'), 0.7));
  if (tap <= 0) return;
  within(c, all(), () => { // it comes up from below
    c.translate(0, 560 * (1 - tap));
    if (water > 0) form(c, limb([[404, 800], [406, 900], [404, 1100]], [11 * water, 9 * water, 12 * water]), '#eaf6ff', sh(420, 0, 400, 0, '#7fb2ee', 0.8));
    form(c, limb([[214, 1130], [206, 860], [230, 716], [330, 690], [400, 730], [404, 800]], [46, 42, 36, 33, 30, 28]), at('#aebbe9', '#7484d2'), dim < 1 && sh(150, 700, 240, 760, '#ffffff', 1 - dim), sh(470, 860, 320, 760, at('#4b5cab', '#fff3da'), 0.9), dim > 0 && sh(120, 900, 250, 800, '#2c3788', 0.9 * dim));
    form(c, limb([[206, 700], [236, 640], [300, 622]], [20, 17, 15]), at('#c9d3f5', '#8d9be0'), dim < 1 && sh(190, 640, 240, 660, '#ffffff', 0.9 * (1 - dim)), sh(320, 680, 250, 660, at('#5a6cba', '#fff3da'), 0.8));
  });
}

// ── the clip in its screen: audio/frame_c3.mjs puts every single picture of the clip in here ──────
export const FRAMED = { x: 586, y: 130, w: 1150, h: 647 }; // on the right, so that the name and the source of every clip (x 80 to 466) stand beside it on the wall and not half on its rim
/** The pole's own little screen, close: its shell, the dark glass, the clip in it. picture = one frame of the clip, null = none · wide = the wall behind it has no end, for the way in and out · mast = its left edge and its width */
export function screenFrame(ctx, picture, { wide = false, mast: [mx, mw] = [870, 180] } = {}) {
  const F = FRAMED;
  ctx.save(); // the wall is measured with a shell 866 high whose middle is [960, 467]
  ctx.translate(F.x + F.w / 2, F.y + F.h / 2);
  ctx.scale((F.h + 168) / 866, (F.h + 168) / 866);
  ctx.translate(-960, -467);
  const [top, high, foot] = wide ? [-3000, 9000, 5000] : [-60, 1240, 340];
  form(ctx, box(wide ? -4000 : -360, top, wide ? 13000 : 2200, high), '#fdf3dc', closed(-240, -165, 900, 500, '#fffef8'), sh(2000, 1100, 1300, 600, '#d9c8e6', 0.8));
  if (wide) { // the door of the bathroom round it, where it stands at the end of 4.16: when the clip fills the picture its frame has gone out of it
    const [jamb, beam, thick] = [1804, -95, 347];
    form(ctx, box(jamb + thick, top, 9000, high), '#c4d6fb', sh(jamb + thick, 0, jamb + 2 * thick, 0, '#ffffff', 0.5), sh(jamb + 900, 1100, jamb + 400, 500, '#8298e2', 0.8));
    form(ctx, box(jamb, top, thick, high), '#eef2ff', sh(jamb - 80, 0, jamb + thick, 0, '#fffdf4', 0.9));
    form(ctx, box(-4000, beam - thick, 4000 + jamb + thick, thick), '#eef2ff');
  }
  form(ctx, box(mx, 860, mw, foot), '#a9b2dc', sh(mx - 20, 0, mx + 60, 0, '#ffffff', 0.95), sh(mx + mw + 20, 0, mx + 90, 0, '#45539c', 0.9));
  ctx.restore();
  form(ctx, rr(F.x - 96 + 26, F.y - 84 + 30, F.w + 192, F.h + 168, 110), rgba('#8f86bd', 0.4));
  form(ctx, rr(F.x - 96, F.y - 84, F.w + 192, F.h + 168, 110), '#aeb8e2', sh(F.x - 120, F.y - 100, F.x + 320, F.y + 260, '#ffffff', 1), sh(F.x + F.w + 120, F.y + F.h + 110, F.x + 800, F.y + 420, '#4a59a6', 0.95));
  form(ctx, rr(F.x - 46, F.y - 38, F.w + 92, F.h + 76, 66), '#121a4a', sh(F.x + F.w + 60, F.y + F.h + 40, F.x + 700, F.y + 400, '#3a4a9c', 0.7));
  if (picture) within(ctx, rr(F.x, F.y, F.w, F.h, 22), (c) => c.drawImage(picture, F.x, F.y, F.w, F.h));
}

// ── 4.18 to 4.20: the front door, and out ──────────────────────────────────────────────────────────
const FROSTED = { x: 690, y: 96, w: 540, h: 303.75 };
const HALL_POLE = { x: 214, y: 900, h: 560, yaw: 58 };
/** Where its little screen is in the picture when it looks at us, [x, y, w, h] */
export const HALL_SCREEN = [220, 372, 102, 73];
/** 4.18: Brenda at the door of the flat, hat and scarf on. look = degrees the screen of his pole is turned: −58 = it still looks at us, 0 = it looks after her */
export function atTheDoor(ctx, t, { turn = 0, reach = 0, lamp = 1, look = 0 } = {}) {
  form(ctx, all(), '#93a3e2', sh(960, 300, 300, 420, '#d5defb', 0.75), sh(-60, 200, 420, 420, '#5566ba', 0.9), sh(1980, 200, 1500, 420, '#5566ba', 0.9));
  form(ctx, box(-40, 836, W + 80, 320), '#7283cf', sh(-40, 1100, 460, 900, '#3f51a6', 0.9), sh(1980, 1100, 1460, 900, '#3f51a6', 0.9));
  form(ctx, box(-40, 812, W + 80, 24), '#c6d0f7');
  form(ctx, [[740, 836], [1180, 836], [1500, 1120], [420, 1120]], '#e7ecfd', sh(960, 820, 960, 1080, '#fffdf2', 1));
  // the door with its frosted pane
  form(ctx, box(584, 18, 752, 818), '#eef1fe', sh(570, 0, 620, 0, '#8d9fe0', 0.8), sh(1350, 0, 1300, 0, '#8d9fe0', 0.8));
  form(ctx, box(628, 56, 664, 780), '#5a72c8', sh(960, 380, 960, 900, '#33479b', 0.9), sh(620, 60, 760, 160, '#a8bbf8', 0.6));
  const F = FROSTED;
  form(ctx, box(F.x - 16, F.y - 16, F.w + 32, F.h + 32), '#dfe7ff');
  form(ctx, box(F.x, F.y, F.w, F.h), '#eef4ff', orb(F.x + 180, F.y + 110, 360, '#fffbe4', 1), sh(F.x + F.w + 60, F.y + F.h, F.x + 340, F.y + 120, '#bdd0fb', 0.8));
  halo(ctx, 960, 250, 620, '#f4f7ff', 0.55);
  for (const [y, h] of [[452, 150], [634, 150]]) form(ctx, box(690, y, 540, h), '#4c63ba', sh(680, y - 10, 760, y + 60, '#2e4193', 0.8), sh(1240, y + h + 10, 1130, y + h - 60, '#93a9f1', 0.7));
  form(ctx, rr(1238, 424, 18, 74, 9), '#ffe9b0', sh(1236, 0, 1250, 0, '#ffffff', 0.8));
  form(ctx, limb([[1247, 446], [1200, 448]], [9, 7]), '#ffe9b0');
  // someone stays behind: his pole with its lamp, far left in the dark of the hall
  pole(ctx, HALL_POLE.x, HALL_POLE.y, HALL_POLE.h, { t, yaw: HALL_POLE.yaw, look, lift: 0.4, out: 0.3, light: lamp, shine: 0.5, tone: { l: 0.1, r: 1, shade: 0.7, light: '#dfe8ff' }, tag: null });
  halo(ctx, 214, 420, 190, '#8ff0ff', 0.5 * lamp);
  const [bx, by, bh] = [960, 1010, 930];
  cast(ctx, bx, by, { long: 0.5, skew: 0, a: 0.6 }, (c) => chairBack(c, 0, 0, bh, { flat: '#4c5db4', wear: cap(undefined, '#4c5db4') }));
  const toHandle = (c, side) => { // the arm that lay on the rest goes up to the handle: she has two of them, not three
    if (side < 0 || reach <= 0) return false;
    const [coat, lit, dark] = PLUM.coat;
    const handle = [(1216 - bx) / (bh / 1000), (447 - by) / (bh / 1000)];
    const out = Math.sin(Math.PI * reach);
    const elbow = pointBetween([168, -484], [204, -500], reach);
    const wrist = pointBetween([176, -424], [handle[0] - 14, handle[1] + 34], reach);
    wrist[0] += 34 * out;
    const to = Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]);
    const way = [mix(1, 0.86, reach), 0.5 * reach]; // where the light on her sleeve comes from
    form(c, (q) => q.ellipse(wrist[0] + 24 * Math.cos(to), wrist[1] + 24 * Math.sin(to), 34 * s2(lin(0, 0.3, reach)), 25, to, 0, 7), PLUM.skin[0], sh(handle[0] + 34, handle[1] - 30, handle[0] - 10, handle[1] + 14, '#ffe9d0', 0.8));
    form(c, limb([[96, -632], elbow, wrist], [47, 46, mix(40, 31, reach)]), coat, sh(60, 0, 150, 0, dark, 0.7), sh(elbow[0] + 58 * way[0], elbow[1] + 58 * way[1], elbow[0] + mix(4, 20, reach) * way[0], elbow[1] + mix(4, 20, reach) * way[1], lit, 0.95));
    return true;
  };
  chairBack(ctx, bx, by, bh, { t, turn, l: 1, r: 1, shade: 0.45, light: '#ffffff', wear: cap(), scarf: scarf(t), busy: toHandle });
}

/** Her front wheel, as large as the picture: rubber with tread, rim, nine pairs of spokes. (x, y) = its axle */
export function greatWheel(ctx, x, y, r, turn, { lit = 1, light = [-0.8, -0.6] } = {}) {
  const [lx, ly] = light;
  form(ctx, (c) => c.arc(x, y, r, 0, 7), '#1b2260', sh(x + lx * r * 1.1, y + ly * r * 1.1, x + lx * r * 0.55, y + ly * r * 0.55, '#a9bcff', 0.75 * lit), sh(x - lx * r, y - ly * r, x - lx * r * 0.3, y - ly * r * 0.3, '#080b2c', 0.9));
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = rgba('#080b2c', 0.85);
  ctx.lineWidth = r * 0.022;
  for (let i = 0; i < 36; i++) { // tread
    const a = turn + (i / 36) * TAU;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9);
    ctx.lineTo(Math.cos(a + 0.05) * r * 1.0, Math.sin(a + 0.05) * r * 1.0);
    ctx.stroke();
  }
  ctx.restore();
  form(ctx, ring(x, y, r * 0.8, r * 0.1), '#cfd8f6', sh(x + lx * r, y + ly * r, x + lx * r * 0.3, y + ly * r * 0.3, '#ffffff', 1), sh(x - lx * r, y - ly * r, x - lx * r * 0.2, y - ly * r * 0.2, '#5364b0', 0.95));
  ctx.save();
  ctx.translate(x, y);
  ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const a = turn + (i / 9) * TAU;
    const glint = clamp(0.5 + 0.5 * Math.cos(a - Math.atan2(ly, lx)));
    ctx.strokeStyle = mixHex('#7886cb', '#ffffff', Math.round(glint * lit * 14) / 14);
    ctx.lineWidth = r * 0.026;
    for (const off of [-0.1, 0.1]) {
      ctx.beginPath();
      ctx.moveTo(Math.cos(a + 3 * off) * r * 0.16, Math.sin(a + 3 * off) * r * 0.16);
      ctx.lineTo(Math.cos(a + off * 0.4) * r * 0.72, Math.sin(a + off * 0.4) * r * 0.72);
      ctx.stroke();
    }
  }
  ctx.restore();
  form(ctx, (c) => c.arc(x, y, r * 0.19, 0, 7), '#e8c05a', sh(x + lx * r * 0.24, y + ly * r * 0.24, x, y, '#fff6d8', 0.95), sh(x - lx * r * 0.24, y - ly * r * 0.24, x, y, '#6b4b78', 0.8));
  form(ctx, (c) => c.arc(x, y, r * 0.08, 0, 7), '#fbe7b0');
}
export const WHEEL = { x: 900, y: 520, r: 420 };
/** 4.19: the wheel stands before the threshold. band 0..1 = the door is open that far · turn = radians of the wheel · lamp 0..1 = his lamp, back in the hall · wheel false = without it */
export function wheelAtDoor(ctx, t, { band = 0, turn = 0, lamp = 1, wheel = true, far = 0 } = {}) {
  const V = WHEEL;
  form(ctx, all(), '#7888d3', sh(1960, 200, 900, 420, mixHex('#a9b6ee', '#fffaea', Math.round(band * 16) / 16), 0.95), sh(-60, 200, 700, 500, '#3b4a9e', 0.95));
  ctx.save(); // far = px she still has to roll to the door, so long the hall lies that much further on
  ctx.translate(far, 0);
  // the hall behind, with his lamp
  form(ctx, box(130, 380, 250, 482), '#4a59ad', sh(420, 0, 200, 0, '#8d9ce2', 0.7));
  pole(ctx, 236, 868, 282, { t, yaw: 70, lift: 0.4, out: 0.3, light: lamp, shine: 0.6, tone: { l: 0, r: 1, shade: 0.8, light: '#c9d6ff' }, tag: null });
  halo(ctx, 238, 634, 190, '#8ff0ff', 0.9 * lamp);
  { // Brian stands beside it and waves after her
    const [x, y, h] = [330, 868, 246];
    const wave = s2(lin(0.1, 0.6, band));
    personS(ctx, x, y, h, { t, look: WHO.brian.look, hair: 'short', arms: 'none', l: 0.9, r: 0.5, shade: 0.7 });
    scaled(ctx, x, y, h / 1000, (c) => armOf(c, WHO.brian.look, [-10, -762], [mix(30, 206 + 40 * Math.sin(9 * t), wave), mix(-470, -990, wave)], null, { glare: 0.5 }));
  }
  ctx.restore();
  const ground = V.y + V.r;
  form(ctx, box(-40, ground - 60, W + 80, 400), '#6676c8', sh(1900, ground - 80, 700, 1040, mixHex('#8d9ce2', '#fff8e2', Math.round(band * 16) / 16), 0.95), sh(-40, 1100, 560, 960, '#303f92', 0.9));
  // the door opens at the right: a band of day
  const x0 = mix(1920, 1410, band);
  form(ctx, box(x0, -40, 600, 960), '#eaf1ff', sh(1960, 100, 1500, 500, '#ffffff', 1), sh(x0 - 40, 900, x0 + 300, 600, '#c5d5fb', 0.7));
  if (band > 0.1) within(ctx, box(x0, -40, 600, 960), (c) => { for (let i = 0; i < 4; i++) fir(c, 1500 + i * 130, 690 + (i % 2) * 20, 190 + 50 * ((i * 5) % 3), { tone: ['#a9bcf2', '#ffffff', '#869cdf'] }); form(c, (q) => { q.moveTo(1300, 700); q.quadraticCurveTo(1660, 660, 1990, 700); q.lineTo(1990, 960); q.lineTo(1300, 960); }, '#f3f6ff', sh(1980, 600, 1500, 800, '#ffffff', 1), sh(1300, 960, 1560, 820, SNOW.shade, 0.8)); snowfall(c, t, { n: 40, size: 9, wind: -50, area: [1300, 0, 640, 900] }); });
  form(ctx, box(x0 - 74, -40, 74, 1000), '#4a60b8', sh(x0 + 10, 0, x0 - 80, 0, '#eaf0ff', 0.95 * Math.min(1, 0.3 + band)));
  form(ctx, [[x0 - 80, ground - 60], [1990, ground - 60], [1990, ground + 30], [x0 - 200, ground + 30]], '#c3cdf3', sh(1990, ground - 70, 1400, ground, '#ffffff', 1), sh(x0 - 220, ground + 30, x0 + 100, ground, '#7a89d0', 0.8)); // threshold
  form(ctx, [[x0 - 200, ground + 30], [1990, ground + 30], [1990, ground + 56], [x0 - 240, ground + 56]], '#5364b4');
  // shadow away from the door
  asOne(ctx, 0.62 * Math.min(1, 0.35 + band), (c) => form(c, (q) => q.ellipse(V.x - 480, ground + 70, 780, 92, -0.03, 0, 7), '#26337f'));
  // what is above the wheel: a bit of her chair, her knee and boots, cropped
  const C = CHAIR.brenda;
  form(ctx, (c) => blob(c, [[-60, 160], [420, 130], [980, 160], [1070, 330], [960, 470], [300, 540], [-60, 500]], { k: 0.5 }), C.base[0], sh(1120, 200, 820, 330, '#dfe8ff', 0.8), sh(-60, 600, 300, 380, C.base[2], 0.9));
  form(ctx, limb([[700, 30], [1180, 60], [1250, 420], [1240, 740]], [150, 140, 104, 82]), '#121945', sh(1400, 200, 1210, 300, '#cddaff', 0.85));
  form(ctx, (c) => blob(c, [[1140, 730], [1330, 724], [1400, 790], [1476, 822], [1470, 868], [1150, 868]], { k: 0.6 }), '#0a0e30', sh(1500, 760, 1350, 820, '#dbe6ff', 0.9));
  form(ctx, rr(1010, 866, 500, 34, 14), C.base[0], sh(1530, 850, 1300, 890, '#e6edff', 0.9));
  form(ctx, limb([[-60, 40], [560, 20], [880, -60]], [190, 170, 120]), PLUM.coat[0], sh(960, 160, 640, 40, '#ffe3bf', 0.7));
  if (wheel) greatWheel(ctx, V.x, V.y, V.r, turn, { lit: 0.35 + 0.65 * band, light: [0.86, -0.5] });
}

/**
 * 4.20: the camera sits on her wheel. The wheel stands still, the white street turns round it once. angle = radians the wheel has rolled
 */
const STREET_R = 402;
function streetRound(ctx, t, angle) {
  const V = WHEEL;
  ctx.save();
  ctx.translate(V.x, V.y);
  ctx.rotate(-angle);
  const g = STREET_R; // the street is a line, g below the axle; the camera rolls with the wheel
  const shift = -angle * g;
  const big = 2600;
  form(ctx, box(-big, -big, 2 * big, big + g), '#bcd3fc', orb(-900, -760, 1300, '#fff6dc', 1));
  orb(-700, -640, 130, '#ffffff', 1)(ctx);
  form(ctx, (c) => { c.moveTo(-big, g - 170); c.bezierCurveTo(-1200, g - 420, -500, g - 200, 200, g - 330); c.bezierCurveTo(900, g - 460, 1600, g - 200, big, g - 260); c.lineTo(big, g + 20); c.lineTo(-big, g + 20); }, '#c9d6fa', sh(-1400, g - 500, 0, g - 60, '#fffaf0', 0.9));
  for (let i = -3; i <= 4; i++) { // houses and trees go by
    const x = i * 760 + shift + 260;
    const tall = 470 + 90 * ((i * i) % 3);
    form(ctx, box(x, g - tall, 400, tall), i % 2 ? '#f6f8ff' : '#dfe5fb', sh(x - 40, g - tall, x + 220, g - 100, '#fffdf2', 0.95), sh(x + 430, g, x + 220, g - 200, '#8fa2e6', 0.85));
    form(ctx, [[x - 40, g - tall + 10], [x + 200, g - tall - 210], [x + 440, g - tall + 10]], '#ffffff', sh(x + 460, g - tall, x + 200, g - tall - 80, SNOW.shade, 0.9));
    for (const [dx, dy] of [[70, 330], [250, 330], [70, 160]]) sash(ctx, x + dx + 40, g - dy, 80, 96, { glow: dx === 250 ? 1 : 0 });
    form(ctx, box(x + 240, g - 210, 96, 210), '#5f78c9', sh(x + 220, 0, x + 300, 0, '#c9d6ff', 0.7));
    fir(ctx, x + 560, g + 4, 440, { tone: ['#6f87d4', '#ffffff', '#4a60b4'] });
  }
  form(ctx, box(-big, g, 2 * big, big), '#eaf0ff', sh(-1200, g - 60, -400, g + 500, '#fffef4', 1), sh(big, g + 900, 600, g + 200, SNOW.shade, 0.8));
  form(ctx, [[60, g], [520, g + 12], [1500, g + 170], [900, g + 190]], rgba('#7f93dc', 0.55)); // the shadow of the wheel on the snow
  ctx.restore();
}
export function outSheGoes(ctx, t, { angle = 0, fast = 1 } = {}) {
  const V = WHEEL;
  streetRound(ctx, t, angle);
  // her chair and she turn with the world, seen from the wheel
  ctx.save();
  ctx.translate(V.x, V.y);
  ctx.rotate(-angle);
  const C = CHAIR.brenda;
  const u = STREET_R / (C.wheel * 0.96);
  chairSide(ctx, -C.front * u, STREET_R, 1000 * u, { t, who: WHO.brenda, wear: cap(), scarf: scarf(t * 2, 1), l: 1, r: 0.5, shade: 0.35 });
  ctx.restore();
  greatWheel(ctx, V.x, V.y, V.r, 0.35, { lit: 1, light: [-Math.sin(angle + 1), -Math.cos(angle + 1)] });
  // snow it throws up
  const r = prng(20);
  for (let i = 0; i < 90; i++) {
    const [a0, speed, size, at] = [r(), 0.5 + r(), 0.3 + r(), r()];
    const age = (t * 2.2 + at) % 1;
    const a = Math.PI / 2 - angle + 0.2 + a0 * 0.9;
    const d = V.r * (0.98 + 1.1 * age * speed);
    ctx.fillStyle = rgba('#ffffff', 0.95 * (1 - age) * Math.min(1, age * 9) * fast);
    ctx.beginPath();
    ctx.arc(V.x + Math.cos(a + 0.5 * age) * d, V.y + Math.sin(a + 0.5 * age) * d, 20 * size * (1 - 0.5 * age), 0, 7);
    ctx.fill();
  }
}

// ── 4.21: mahjong, its tiles as high as houses ─────────────────────────────────────────────────────
/** What is engraved on tile number n, on a face 100 wide and 132 high · at(x, y) = where a point of the face lies in the picture: on a tile that stands beside the street its signs run away from us with it */
export function engraved(c, n, at = null) {
  const lies = (points) => points.map(([x, y]) => at(x, y));
  const dot = (x, y, r) => (at ? lies(circlePts(x, y, r, 48)) : (q) => q.arc(x, y, r, 0, 7));
  const bar = (x, y, w, h, k) => (at ? lies(rrPts(x, y, w, h, k, 48)) : rr(x, y, w, h, k));
  const petal = (x, y, rx, ry, a) => (at ? lies(circlePts(0, 0, 1, 40).map(([u, v]) => [x + rx * u * Math.cos(a) - ry * v * Math.sin(a), y + rx * u * Math.sin(a) + ry * v * Math.cos(a)])) : (q) => q.ellipse(x, y, rx, ry, a, 0, 7));
  const [teal, blue, gold] = ['#2b8f86', '#3a56b8', '#e3a94c'];
  const kind = ((n * 7) % 5 + 5) % 5;
  const eye = (x, y, r, k) => { form(c, dot(x, y, r), k); form(c, dot(x, y, r * 0.62), '#fdf8ea'); form(c, dot(x, y, r * 0.34), k); };
  if (kind === 0) for (const [x, y, k] of [[30, 34, teal], [70, 34, blue], [30, 98, blue], [70, 98, teal]]) eye(x, y, 17, k);
  if (kind === 1) for (const [x, y] of [[28, 36], [50, 36], [72, 36], [28, 96], [50, 96], [72, 96]]) { form(c, bar(x - 6, y - 24, 12, 48, 6), y < 60 ? teal : blue); form(c, bar(x - 8, y - 3, 16, 6, 3), '#fdf8ea'); }
  if (kind === 2) { eye(50, 66, 34, teal); for (let i = 0; i < 8; i++) form(c, dot(50 + 25 * Math.cos(i * TAU / 8), 66 + 25 * Math.sin(i * TAU / 8), 4), gold); }
  if (kind === 3) { for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6; form(c, petal(50 + 21 * Math.cos(a), 54 + 21 * Math.sin(a), 17, 11, a), i % 2 ? '#c98bd0' : '#a99be6'); } form(c, dot(50, 54, 10), gold); const stalk = limb([[50, 76], [54, 98], [48, 118]], [4, 4, 3]); form(c, at ? lies(stalk) : stalk, teal); }
  if (kind === 4) for (const [x, y, k] of [[28, 26, blue], [50, 66, teal], [72, 106, gold]]) eye(x, y, 18, k);
}
/** One tile as a block in the camera S: it stands at X, Z, its face looks along X. side = −1 stands left of the street, 1 right · lift = metres above the cloth */
function block(ctx, S, side, Z, n, lift = 0, { deep = 0.62, wide = 0.76, high = 1, X = 1.35 } = {}) {
  const [near, far] = [Z - wide / 2, Z + wide / 2];
  const [front, back] = [side * X, side * (X + deep)];
  const q = (x, z) => [S.pt(x, lift + high, z), S.pt(x, lift, z)];
  const [[ft, fb], [gt, gb], [bt, bb]] = [q(front, near), q(front, far), q(back, near)];
  const mid = side * (X + deep * 0.62);
  const [mt, mb] = q(mid, near);
  // the end that looks to us: ivory, then its teal back
  form(ctx, [ft, mt, mb, fb], side < 0 ? '#e2dcea' : '#fbf5e6', side < 0 ? sh(fb[0], fb[1], mt[0], mt[1], '#b4b0dc', 0.8) : sh(ft[0] - 60, ft[1], mt[0], mb[1], '#ffffff', 1));
  form(ctx, [mt, bt, bb, mb], side < 0 ? '#1f7f7c' : '#49b3a6', sh(bb[0], bb[1] + 20, mt[0], mt[1], '#125a60', 0.8));
  const face = side < 0 ? [ft, gt, gb, fb] : [gt, ft, fb, gb];
  form(ctx, face, side < 0 ? '#fffaf0' : '#c9c4e6', side < 0 ? sh(ft[0], ft[1], gb[0], gb[1], '#ffffff', 0.7) : sh(fb[0], fb[1], gt[0], gt[1], '#9a98d2', 0.9));
  engraved(ctx, n, (x, y) => S.pt(front, lift + high * (1 - y / 132), side < 0 ? mix(near, far, x / 100) : mix(far, near, x / 100)));
  if (side > 0) form(ctx, face, rgba('#8f92d6', 0.35));
  const top = [S.pt(front, lift + high, near), S.pt(front, lift + high, far), S.pt(back, lift + high, far), S.pt(back, lift + high, near)];
  if (top[1][1] < top[0][1]) return;
  form(ctx, top, '#ffffff');
}
const LAST_TILE = 7;
/** The three she plays with, in colours that nobody else in the film wears */
const PLAYERS = [
  { x: 424, k: 1.28, up: 60, hair: '#5b3a35', look: dress(['#7d5540', '#ffe0b4', '#432a2c'], 'light') },
  { x: 990, k: 1.16, up: 62, hair: '#d7d3e0', look: dress(['#4b4a6c', '#ffe9c8', '#23224a'], 'light') },
  { x: 1530, k: 1.28, up: 60, hair: '#2a2338', look: dress(['#8c7a72', '#fff0d2', '#4d4056'], 'brown') },
];
/** set(i) 0..1 = tile i has dropped into its place, from far to near · rest = [left, right] 0..1 = the two outer players lay their hands on their walls, once these stand · last 0..1 = the plum hand sets the last one · come 0..1 = before that she brings it in from the right */
export function mahjongStreet(ctx, t, { set = () => 1, rest: [restL, restR] = [1, 1], last = 1, come = 1, cam = 0 } = {}) {
  const S = stage({ x: 0.05 - 0.12 * cam, h: 0.62, d: 1.15 - 0.2 * cam, yh: 430, f: 1500 });
  // evening light from the left, over the table
  form(ctx, all(), '#8b9fe8', sh(-200, 60, 900, 360, '#ffe9bf', 1), sh(1980, 0, 1150, 360, '#4355b4', 0.9));
  ctx.drawImage(art('s4a players', W, 700, (c) => { // three people round the table, cut off at the chin: it is their hands that count
    for (const { x, look, hair, k, up } of PLAYERS) scaled(c, x, 700 - up, k, (q) => { // origin = the middle of the lap
      form(q, (o) => blob(o, [[-190, 260], [-178, -300], [-70, -398], [70, -398], [178, -300], [190, 260]], { k: 0.8 }), look.coat[0], sh(-260, -400, 20, -240, look.coat[1], 0.9), sh(260, -200, 40, -240, look.coat[2], 0.7));
      form(q, (o) => o.ellipse(0, -392, 78, 40, 0, 0, 7), look.coat[2], sh(-90, -420, 0, -380, look.coat[1], 0.35)); // the opening of the collar
      form(q, rr(-44, -470, 88, 92, 30), look.skin[0], sh(0, -480, 0, -396, look.skin[2] ?? '#7c4c4d', 0.75), sh(-60, -400, -10, -400, '#ffe8c8', 0.7));
      form(q, (o) => { o.moveTo(-92, -540); o.bezierCurveTo(-92, -450, -40, -416, 0, -416); o.bezierCurveTo(40, -416, 92, -450, 92, -540); o.closePath(); }, look.skin[0], sh(-110, -560, 20, -490, '#ffe8c8', 0.9), sh(100, -440, 10, -498, look.skin[2] ?? '#7c4c4d', 0.5));
      for (const side of [-1, 1]) form(q, (o) => o.ellipse(side * 94, -536, 26, 60, 0, 0, 7), hair, sh(-130, -600, side * 90, -520, '#fff0d2', 0.6));
    });
  }), 0, -70, W, 700);
  const horizon = S.fl(0, 11)[1];
  form(ctx, box(-40, horizon, W + 80, H - horizon + 60), '#3f9a86', sh(-60, 700, 900, 760, '#a5e0bf', 0.9), sh(1980, 1100, 1000, 760, '#1d5c66', 0.9));
  form(ctx, box(-40, horizon - 18, W + 80, 20), '#b88a78', sh(-40, 0, 1200, 0, '#ffe9c4', 0.9));
  const spots = Array.from({ length: 11 }, (_, i) => 9.2 - i * 0.79);
  asOne(ctx, 0.55, (c) => { // houses throw long shadows across the street
    for (const [i, Z] of spots.entries()) for (const side of [-1, 1]) {
      const s = set(i, side);
      if (s <= 0 || (side > 0 && i === LAST_TILE)) continue;
      const x = side * 1.35;
      const far = x + 2.3 * s;
      const k = s2(lin(0, 0.4, s)); // the shadow comes with the tile, it is not suddenly there
      form(c, [S.fl(x + side * 0.62 * k, Z - 0.38 * k), S.fl(x, Z - 0.38 * k), S.fl(far, Z - 0.38 * k - 0.24 * s), S.fl(far, Z + 0.38 * k - 0.28 * s), S.fl(x, Z + 0.38 * k), S.fl(x + side * 0.62 * k, Z + 0.38 * k)], '#1b5561');
    }
  });
  // three pairs of hands: one lies on the cloth, two rest on their walls. Every arm melts into the coat behind it, which has its colour
  const tap = (k) => 9 * Math.max(0, Math.sin(2.3 * t + k)) ** 6; // now and then a finger taps
  const pair = ({ x, look }, two, [from, to], rest = 1) => {
    for (const [i, [hx, hy, size, bend]] of two.entries()) {
      const k = clamp(1.2 * rest - 0.2 * i);
      if (k <= 0) continue;
      const up = 480 * (1 - k) ** 3; // it comes down from the chin and lies still
      onOnePage(ctx, 1, (c) => hand(c, hx, hy - up - tap(i + x), size, { look, side: i ? 'left' : 'right', yaw: 158, roll: i ? 190 : 170, pitch: 24, pose: POSE.rest, elbow: [x + bend, from - 40 - up], l: 1, r: 0.2, shade: 0.45 }),
        (c) => { c.globalCompositeOperation = 'destination-in'; const g = c.createLinearGradient(0, from - up, 0, to - up); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(-60, -60, W + 120, H + 120); });
    }
  };
  const [left, middle, right] = PLAYERS;
  pair(middle, [[862, 520, 190, -176], [1112, 522, 190, 172]], [300, 410]);
  const wall = (nearer) => { // a tile that stands nearer to us than the hands on its wall covers their sleeves
    for (const [i, Z] of spots.entries()) for (const side of [-1, 1]) {
      const mine = side > 0 && i === LAST_TILE;
      const s = mine ? come : set(i, side);
      if (s <= 0 || nearer !== i > (side < 0 ? LAST_TILE + 1 : LAST_TILE)) continue;
      ctx.save();
      if (mine) ctx.translate(900 * (1 - come), 420 * (1 - come)); // it comes in between the fingers
      block(ctx, S, side, Z, i * 2 + (side > 0 ? 1 : 0), mine ? 0.62 * (1 - last) : 3.2 * (1 - s) ** 2);
      ctx.restore();
    }
  };
  wall(false);
  const [wl, wr] = [S.pt(-1.42, 1, spots[7]), S.pt(1.42, 1, spots[4])];
  pair(left, [[wl[0] - 150, wl[1] + 6, 262, -190], [wl[0] + 96, wl[1] + 74, 236, 110]], [90, 190], restL);
  pair(right, [[wr[0] - 6, wr[1] + 26, 196, -110], [wr[0] + 176, wr[1] - 30, 220, 190]], [90, 190], restR);
  wall(true);
  // the fourth hand comes from where we sit, in a plum sleeve, and brings the last tile
  const [gx, gy] = S.pt(1.42, 0.62 * (1 - last) + 0.62, spots[LAST_TILE] - 0.2);
  const rest = s2(lin(0.9, 1, last)); // it is in, the hand lets go
  const o = { look: PLUM, side: 'right', yaw: 168, roll: -52 + 8 * rest, pitch: -18, pose: mixPose(POSE.pinch3, POSE.rest, rest), elbow: [2130, 900], l: 1, r: 0.2, top: 0.5, shade: 0.55 };
  const [bx, by] = [gx + 96 + 20 * rest + 900 * (1 - come), gy + 60 + 26 * rest + 420 * (1 - come)];
  asOne(ctx, 0.45, (c) => { c.translate(-36, 70); form(c, handPath(bx, by, 430, o), '#15434f'); });
  hand(ctx, bx, by, 430, o);
}

// ── 4.22: a few hours ──────────────────────────────────────────────────────────────────────────────
/** One ball of foam in the last sun: warm from the right, blue where it lies in the shade */
export const lather = (c, x, y, r, { warm = 1, deep = 1 } = {}) => form(c, dot(x, y, r), '#d3dcfb', orb(x + r * 0.36, y - r * 0.42, r * 0.95, '#fff1d8', warm), sh(x - r, y + r * 0.7, x + r * 0.2, y - r * 0.1, '#7086dc', deep), sh(x + r * 0.2, y + r * 1.05, x + r * 0.1, y + r * 0.3, '#5c6fcb', 0.7 * deep));
/** A mountain of foam. ridge(u) 0..1 = how deep under the upper edge it begins, u from left to right. The balls that lie higher come first */
const foamHeap = (key, seed, balls, w, h, ridge, [least, most] = [30, 92]) => art(`s4a lather ${key}`, w, h, (c) => {
  const r = prng(seed);
  const list = Array.from({ length: balls }, (_, i) => { const u = (i + r()) / balls; const deep = r() ** 1.25; const size = mix(least, most, r() ** 1.7); return [u * w, h * mix(ridge(u), 1.04, deep) + size * 0.7, size]; }).sort((a, b) => a[1] - b[1]);
  for (const [x, y, size] of list) lather(c, x, y, size, { warm: 0.55 + 0.45 * (1 - y / h), deep: 0.72 + 0.28 * (y / h) });
}, 1);
/** One of your own feet, seen from where you lie: ankle at 0, 0, toes up, its big toe on the inner side. side −1 = the left one */
function ownFoot(c, side, stretch) {
  const skin = WHO.you.look.skin;
  const lit = '#ffdca8';
  form(c, (q) => blob(q, [[-46, 90], [-40, 10], [-52, -70], [-66, -142], [-54, -186], [0, -200], [58, -190], [66, -140], [50, -66], [40, 10], [48, 90]].map(([x, y]) => [side * x, y]), { k: 0.8 }), skin[0], sh(86, -110, 6, -96, lit, 0.95), sh(-80, 40, 6, -40, '#643a42', 0.8), sh(0, 100, 0, 0, '#643a42', 0.6));
  for (const [x, long] of [[-20, 108], [6, 100], [28, 86]]) form(c, stroke([[side * x * 0.5, -62], [side * x, -62 - long]], 2.2), rgba('#643a42', 0.28)); // the sinews when it stretches
  for (let i = 4; i >= 0; i--) {
    const x = side * ((-44 + 25.5 * i) * (0.97 + 0.2 * stretch) + (i ? 4 : -2));
    const [rx, ry] = i === 0 ? [21, 32] : [13.5 - 0.5 * i, 24 - 1.8 * i];
    const y = -198 + [0, -4, 0, 9, 21][i] - 12 * stretch;
    const tilt = side * (-0.12 + 0.09 * i) * (1 + stretch);
    form(c, (q) => q.ellipse(x, y, rx, ry + 5 * stretch, tilt, 0, TAU), skin[0], sh(x + rx * 1.4, y - 8, x - 2, y + 2, lit, 0.95), sh(x - rx * 1.3, y + 14, x + 2, y - 4, '#643a42', 0.6));
    form(c, (q) => q.ellipse(x, y - ry * 0.42 - 4 * stretch, rx * 0.56, ry * 0.36, tilt, 0, TAU), '#f0c9ae', sh(x + rx, y - ry, x, y - ry * 0.4, '#fff4e4', 0.9));
  }
}
/** The far end of the bath: its rim, a curve that comes towards us on both sides */
const TUB = { x: 960, y: 1130, rx: 1010, ry: 560 };
const onRim = (x) => TUB.y - TUB.ry * Math.sqrt(Math.max(0, 1 - ((x - TUB.x) / TUB.rx) ** 2));
/** You lie in the bath and see your own feet. stretch 0..1 = the toes spread · words 0..1 = A FEW HOURS, written on the steamed window */
export function bathTime(ctx, t, { stretch = 0, words: said = 1 } = {}) {
  ctx.drawImage(art('s4a bathroom', W, H, (q) => {
    // tiled wall, the last sun comes in low
    form(q, all(), '#7f93e2', orb(1130, 250, 900, '#ffdca6', 1), sh(-100, 200, 620, 420, '#4357b4', 0.95), sh(960, 1100, 960, 420, '#4a5cba', 0.6));
    q.fillStyle = rgba('#e6ebff', 0.4);
    for (let x = 486; x < W; x += 118) q.fillRect(x, -10, 5, 760);
    for (let y = 50; y < 760; y += 118) q.fillRect(436, y, W, 5);
    // the closed door, your coat on its hook
    form(q, box(30, 24, 396, 760), '#5b6fd0', sh(460, 0, 330, 0, '#ffe6bd', 0.9));
    form(q, box(66, 60, 324, 724), '#33449c', sh(430, 80, 190, 260, '#93a7f4', 0.7), sh(60, 780, 240, 520, '#1a2566', 0.9));
    form(q, box(104, 96, 248, 560), '#3a4ca8', sh(380, 90, 240, 200, '#93a7f4', 0.6), sh(90, 660, 220, 470, '#1a2566', 0.8));
    form(q, limb([[372, 470], [336, 472]], [9, 8]), '#ffdf9c');
    form(q, dot(228, 150, 9), '#ffdf9c');
    scaled(q, 228, 150, 350, (c) => jacketOnHook(c, { key: '#7f8fe6', shadow: '#2a2f78', dim: 0.35 }));
    // the window, steamed up: low sun, dark firs
    form(q, box(556, 40, 806, 452), '#34439a', sh(1400, 40, 1240, 120, '#ffe6bd', 0.9));
    form(q, box(582, 64, 754, 404), '#ffc98c', sh(960, 30, 960, 330, '#a9b7f4', 0.9), orb(1130, 330, 330, '#fff6d6', 1));
    orb(1130, 330, 60, '#ffffff', 1)(q);
    within(q, box(582, 64, 754, 404), (c) => { const r = prng(8); for (let i = 0; i < 17; i++) { const x = 590 + i * 46 + 20 * r(); fir(c, x, 486, 70 + 74 * r(), { tone: ['#6a62b4', '#ffd29a', '#3b3c8c'] }); } form(c, box(582, 64, 754, 404), rgba('#fff0d4', 0.26)); });
    form(q, box(944, 64, 26, 404), '#34439a', sh(980, 0, 960, 0, '#ffe6bd', 0.8));
    form(q, rr(540, 484, 838, 26, 6), '#dfe5ff', sh(1400, 480, 900, 500, '#fff1d8', 1), sh(500, 512, 640, 490, '#6f83dc', 0.8));
    // a stool with the towel, behind the bath
    form(q, box(1530, 640, 24, 260), '#2a3478'); form(q, box(1760, 640, 24, 260), '#2a3478');
    form(q, rr(1492, 612, 330, 32, 10), '#5a4a86', sh(1500, 600, 1640, 630, '#ffdcae', 0.9), sh(1830, 640, 1700, 620, '#2c2456', 0.7));
    towel(q, 1650, 536, 268, { layers: 4, l: 0.9, r: 0.2 });
    // the bath
    form(q, (c) => c.ellipse(TUB.x, TUB.y, TUB.rx + 34, TUB.ry + 30, 0, 0, TAU), '#e4e9ff', sh(1130, 520, 1130, 660, '#fff3dc', 1), sh(-60, 900, 360, 760, '#7f93e2', 0.9), sh(1990, 980, 1600, 820, '#8f9fe6', 0.8));
    form(q, (c) => c.ellipse(TUB.x, TUB.y + 16, TUB.rx - 22, TUB.ry - 20, 0, 0, TAU), '#8a9ce8', sh(960, 560, 960, 760, '#5064c4', 0.95), sh(300, 700, 700, 860, '#c9d3fb', 0.6));
    // its tap
    const [tx, ty] = [1300, onRim(1300) - 12];
    form(q, limb([[tx, ty + 24], [tx, ty - 60], [tx - 20, ty - 104], [tx - 70, ty - 112], [tx - 104, ty - 84], [tx - 106, ty - 58]], [17, 15, 14, 13, 13, 14]), '#aab8f4', sh(tx + 20, ty - 110, tx - 30, ty - 60, '#fffaf0', 1), sh(tx - 120, ty - 40, tx - 50, ty - 90, '#4a5cba', 0.7));
    form(q, limb([[tx + 34, ty - 34], [tx, ty - 40]], [10, 8]), '#dfe6ff', sh(tx + 40, ty - 50, tx, ty - 30, '#ffffff', 1));
    form(q, rr(tx - 34, ty + 8, 68, 22, 9), '#c9d3fb', sh(tx + 40, ty, tx - 10, ty + 20, '#fffaf0', 1));
  }), 0, 0);
  for (const [word, x, align] of [['A FEW', 922, 'right'], ['HOURS', 992, 'left']]) type(ctx, word, x, 300, { size: 118, font: 'serif', color: '#2f2a72', align, sp: 3, a: said }); // one word on each pane
  { // now and then a drop falls from it
    const u = (t * 0.55) % 1;
    const [x, y] = [1194, onRim(1300) - 52];
    if (u < 0.5) form(ctx, (c) => c.ellipse(x, y + 5 + 5 * lin(0, 0.36, u) + 330 * lin(0.36, 0.5, u) ** 2, 5, 7 + 5 * lin(0.36, 0.5, u), 0, 0, TAU), '#f4f8ff', sh(x - 8, y, x + 2, y, '#8fa3ee', 0.8));
  }
  ctx.drawImage(foamHeap('far', 5, 90, 1500, 330, (u) => 0.32 + 0.28 * Math.abs(u - 0.5)), 210, 660 + 5 * Math.sin(0.6 * t), 1500, 330);
  for (const side of [-1, 1]) { // your feet, toes up, against the last sun
    const lean = side * (0.12 + 0.045 * Math.sin(1.3 * t + side) + 0.09 * stretch);
    scaled(ctx, 868 + side * 102, 846 - 14 * s2(stretch), 1.24, (c) => ownFoot(c, side, stretch), lean);
  }
  for (const [x, y, r] of [[690, 892, 66], [1046, 890, 70], [770, 912, 60], [966, 910, 64], [866, 926, 72]]) lather(ctx, x, y + 5 * Math.sin(0.6 * t), r); // your legs go under
  // the foam in front: two mountains with a valley between them, through which we look at the feet
  ctx.drawImage(foamHeap('left', 8, 150, 1060, 640, (u) => 0.1 + 0.4 * s2(lin(0.3, 0.9, u)) + 0.04 * Math.sin(13 * u)), -170, 540 + 8 * Math.sin(0.7 * t + 1), 1060, 640);
  ctx.drawImage(foamHeap('right', 13, 150, 1180, 600, (u) => 0.1 + 0.34 * s2(lin(0.72, 0.05, u)) + 0.04 * Math.sin(11 * u + 1)), 900, 590 + 8 * Math.sin(0.55 * t + 2), 1180, 600);
  ctx.drawImage(foamHeap('near', 21, 130, 2260, 360, (u) => 0.2 - 0.12 * Math.abs(u - 0.5), [60, 128]), -170, 850 + 10 * Math.sin(0.5 * t), 2260, 360);
  for (let i = 0; i < 14; i++) { // single bubbles go up into the light
    const age = (t * 0.17 + i * 0.137) % 1;
    const [x, y, r] = [260 + ((i * 397) % 1420) + 30 * Math.sin(t + i), 930 - 760 * age, 13 + ((i * 7) % 20)];
    const a = Math.min(1, 6 * age) * (1 - lin(0.8, 1, age));
    form(ctx, dot(x, y, r), rgba('#ffffff', 0.12 * a)); // skin of a bubble: a bright rim, a window in it
    form(ctx, ring(x, y, r, 2.6), rgba(['#fff6e2', '#ffd9b0', '#cfe0ff'][i % 3], 0.95 * a));
    orb(x + r * 0.34, y - r * 0.36, r * 0.5, '#ffffff', 0.9 * a)(ctx);
  }
}

/** Somebody who goes past, in a blue nobody in this story wears */
const GUEST = dress(['#3a57a6', '#ffe0b4', '#1a2a63'], 'deep', { hair: '#2a2338' });
// ── 4.23 and 4.24: who wants in, and who gets to go out ───────────────────────────────────────────
/** From your hall through the open front door, at the height of your eyes. Metres: X right, Z away from us, the door stands at Z = 0 */
const HALLWAY = stage({ x: 0, h: 1.5, d: 4.2, yh: 430, f: 1260 });
const OPENING = { half: 1.4, leaf: 2.8 };
const SUN = [960, 392];
const SUNLIT = '#fffbe9';
/** Snow and sky behind the crowd, the low sun straight ahead */
const snowyWay = () => art('s4a way out', W, H, (q) => {
  form(q, all(), '#b9cdf8', orb(SUN[0], SUN[1], 760, '#fff3cf', 1), sh(960, -80, 960, 300, '#8fabef', 0.8));
  orb(SUN[0], SUN[1], 190, '#ffffff', 1)(q);
  const hill = (y, high, colour, lit, a) => form(q, (c) => { c.moveTo(-60, y); c.bezierCurveTo(260, y - high, 640, y - high * 0.9, 960, y - high * 0.15); c.bezierCurveTo(1240, y - high * 0.8, 1640, y - high * 1.2, 1980, y - high * 0.2); c.lineTo(1980, 1100); c.lineTo(-60, 1100); }, colour, orb(SUN[0], SUN[1] + 20, 620, lit, a));
  hill(452, 130, '#a9bdf3', '#fff2d2', 1);
  for (const [x, y, h] of [[566, 452, 120], [640, 444, 92], [706, 450, 128], [768, 448, 82], [1146, 446, 88], [1214, 452, 130], [1290, 446, 96], [1352, 454, 136]]) fir(q, x, y, h, { tone: ['#8ea4e6', '#fffaf0', '#6c84d2'] });
  hill(470, 24, '#eef2ff', '#fffdf0', 1);
  form(q, [[930, 462], [990, 462], [1560, 1100], [360, 1100]], '#fffdf3', sh(380, 1100, 760, 760, '#d5defb', 0.8), sh(1540, 1100, 1160, 760, '#d5defb', 0.8)); // the trodden path
});
/** The hall with a hole where the door stands open: wall, side walls, boards */
const hallWalls = () => art('s4a hall walls', W, H, (q) => {
  const S = HALLWAY;
  const [x0, x1, low] = [S.X(-OPENING.half), S.X(OPENING.half), S.Y(0)];
  const [L, R] = [S.X(-2.75), S.X(2.75)];
  const wall = ['#6d7cd0', '#a9b8f4', '#3a479c'];
  form(q, (c) => { c.rect(-40, -40, W + 80, low + 40); c.rect(x1, -60, x0 - x1, low + 80); }, wall[0], orb(x0, 560, 420, wall[1], 0.9), orb(x1, 560, 420, wall[1], 0.9), sh(960, -60, 960, 420, wall[2], 0.7));
  form(q, box(L, low - 46, x0 - 62 - L, 46), '#8795e0', sh(0, low - 50, 0, low - 30, '#dfe6ff', 0.9), sh(L, 0, L + 200, 0, wall[2], 0.7)); // skirting
  form(q, box(x1 + 62, low - 46, R - x1 - 62, 46), '#8795e0', sh(0, low - 50, 0, low - 30, '#dfe6ff', 0.9), sh(R, 0, R - 200, 0, wall[2], 0.7));
  for (const side of [-1, 1]) { // the two long walls run towards us
    const at = (Z, y) => S.pt(side * 2.75, y, Z);
    form(q, [at(0, 9), at(0, 0), at(-3.9, 0), at(-3.9, 9)], '#4f5db6', sh(side < 0 ? L + 10 : R - 10, 0, side < 0 ? L - 190 : R + 190, 0, '#8c9bea', 0.8), sh(side < 0 ? -60 : W + 60, 0, side < 0 ? L - 40 : R + 40, 0, '#262f78', 0.95));
    form(q, [at(0, 0.16), at(0, 0), at(-3.9, 0), at(-3.9, 0.16)], '#7685d8', sh(side < 0 ? -60 : W + 60, 0, side < 0 ? L - 20 : R + 20, 0, '#2c3784', 0.95));
  }
  // a rail with hooks: an umbrella, a bag in the colour of nobody here
  form(q, rr(L + 70, 404, 250, 26, 10), '#f1e7da', sh(0, 400, 0, 424, '#ffffff', 0.9), sh(0, 436, 0, 416, '#a794c4', 0.8));
  for (const x of [L + 110, L + 195, L + 280]) form(q, limb([[x, 418], [x, 446], [x + 12, 452]], [6, 6, 5]), P.g2, sh(x + 14, 0, x - 4, 0, '#fff3c8', 0.9));
  form(q, limb([[L + 112, 446], [L + 112, 470], [L + 112, 700]], [7, 7, 4]), '#e8c36c');
  form(q, [[L + 104, 486], [L + 122, 486], [L + 138, 660], [L + 116, 706], [L + 92, 660]], '#2f8a94', sh(L + 146, 0, L + 112, 0, '#b7f0ea', 0.8), sh(L + 84, 0, L + 108, 0, '#14505e', 0.8));
  form(q, limb([[L + 240, 560], [L + 262, 470], [L + 282, 448], [L + 300, 470], [L + 322, 560]], [5, 5, 5, 5, 5]), '#a5602f');
  form(q, rr(L + 226, 552, 112, 122, 18), '#b8703a', sh(L + 350, 0, L + 270, 0, '#ffd9a2', 0.85), sh(0, 690, 0, 620, '#6b3530', 0.8));
  // boards
  form(q, [[L, low], [R, low], S.pt(2.75, 0, -3.9), S.pt(-2.75, 0, -3.9)], '#6a51a8', sh(960, low - 20, 960, low + 260, '#b59ae0', 0.75), sh(-60, 0, 420, 0, '#35286e', 0.95), sh(W + 60, 0, 1500, 0, '#35286e', 0.95));
  q.strokeStyle = rgba('#2d2262', 0.55);
  for (let i = -8; i <= 8; i++) { const a = S.pt(i * 0.34, 0, 0); const b = S.pt(i * 0.34, 0, -3.9); q.lineWidth = 2.4; q.beginPath(); q.moveTo(...a); q.lineTo(...b); q.stroke(); }
  // casing, cream
  const c = 62;
  for (const [a, b, dir] of [[x0 - c, x0, 1], [x1, x1 + c, -1]]) {
    form(q, box(a, -60, b - a, low + 60), '#f1e7da', sh(dir > 0 ? a - 6 : b + 6, 0, dir > 0 ? a + 40 : b - 40, 0, '#a794c4', 0.85), sh(dir > 0 ? b + 4 : a - 4, 0, dir > 0 ? b - 26 : a + 26, 0, '#ffffff', 1));
    form(q, box(dir > 0 ? a + 16 : b - 20, -60, 4, low + 60), rgba('#9683b8', 0.7));
  }
  form(q, [[x0 - 4, low - 6], [x1 + 4, low - 6], [x1 + 26, low + 22], [x0 - 26, low + 22]], '#e8c36c', sh(0, low - 8, 0, low + 10, '#fff6cf', 1), sh(0, low + 26, 0, low + 12, '#8a5f58', 0.8)); // threshold of brass
}, 1);
/**
 * Everybody who would like to come in. waits = how he stands in the crowd: head = [x, y] of his helmet in the picture, h = his height in px, and a pose of giant().
 * lets = where he stands when he has made way: [X, Z] in metres, and his pose there. late = seconds he takes to notice. act = what he does while he waits. The one who waves is the one who bows to her
 */
const CALLERS = [
  { head: [648, 84], h: 1040, waits: { yaw: 10, tilt: 0.25, nod: 0.1, bow: 0.2, crouch: 0.3 }, lets: [-1.95, 9.2], pose: { yaw: 50, bow: 0.3, nod: 0 }, late: 0.3 },
  { head: [862, 62], h: 1030, waits: { yaw: -4, tilt: -0.15, nod: 0.1, bow: 0.2, crouch: 0.3 }, lets: [-1.95, 6.7], pose: { yaw: 50, bow: 0.34, nod: 0 }, late: 0.22, act: 'toes' },
  { head: [1078, 76], h: 1030, waits: { yaw: 6, tilt: 0.1, nod: 0.1, bow: 0.2, crouch: 0.3 }, lets: [1.95, 7], pose: { yaw: -50, bow: 0.34, nod: 0 }, late: 0.26 },
  { head: [1294, 92], h: 1040, waits: { yaw: -12, tilt: -0.2, nod: 0.1, bow: 0.2, crouch: 0.3 }, lets: [1.95, 9.6], pose: { yaw: -50, bow: 0.3, nod: 0 }, late: 0.34 },
  { head: [706, 292], h: 1160, waits: { yaw: 14, tilt: -0.6, nod: 0.3, bow: 0.4, crouch: 0.5 }, lets: [-1.95, 4.5], pose: { yaw: 50, bow: 0.42, nod: 0 }, late: 0.12, act: 'tilt' },
  { head: [966, 250], h: 1130, waits: { yaw: 0, tilt: 0.1, nod: 0.3, bow: 0.4, crouch: 0.5 }, lets: [2.1, 12.4], pose: { yaw: -50, bow: 0.3, nod: 0 }, late: 0.14 },
  { head: [1226, 290], h: 1160, waits: { yaw: -12, tilt: 0.25, nod: 0.3, bow: 0.4, crouch: 0.5 }, lets: [1.95, 4.8], pose: { yaw: -50, bow: 0.42, nod: 0 }, late: 0.16 },
  { head: [668, 640], h: 1290, waits: { yaw: 8, tilt: 0.3, nod: 0.7, bow: 0.7, crouch: 0.8 }, lets: [-1.95, 2.7], pose: { yaw: 54, bow: 0.66, nod: 0 }, late: 0, act: 'wave' },
  { head: [1244, 664], h: 1290, waits: { yaw: -22, tilt: -0.55, nod: 0.7, bow: 0.7, crouch: 0.8 }, lets: [1.95, 2.9], pose: { yaw: -50, bow: 0.5, nod: 0.05 }, late: 0.05 },
];
const HIS = 3.9; // metres he stands high out there. They bend down to her, so that one sees their faces under the door
/** Where caller number i stands and how, `gone` seconds after they have begun to make way. whisper 0..1 = they look at each other first */
function callerNow(c, i, t, gone, whisper) {
  const u = s2(lin(c.late, c.late + 0.95, gone));
  const wait = 1 - u;
  const [X, Z] = c.lets;
  const keys = ['yaw', 'tilt', 'nod', 'bow', 'crouch'];
  const pose = Object.fromEntries(keys.map((key) => [key, mix(c.waits[key] ?? 0, c.pose[key] ?? 0, u)]));
  const side = c.head[0] < 960 ? -1 : 1;
  const phase = t * (1.1 + 0.13 * (i % 3)) + 2.1 * i;
  pose.turn = wait * (0.16 * Math.sin(phase) * (1 - whisper) + whisper * 0.62 * (i % 2 ? -1 : 1)) + 0.2 * u * -side;
  pose.tilt += wait * 0.1 * Math.sin(1.7 * phase);
  pose.nod += 0.08 * wait * Math.sin(1.3 * phase + 1);
  if (c.act === 'tilt') pose.tilt += wait * 0.35 * Math.sin(1.9 * t);
  const walk = Math.sin(Math.PI * u);
  const out = { ...pose, t: t + i, l: mix(0.8, side < 0 ? 0.25 : 1, u), r: mix(0.8, side < 0 ? 1 : 0.25, u), shade: mix(0.72, 0.6, u), light: SUNLIT, far: 2800, eyes: 1, amp: 0.7 * walk, ph: 1.1 * u };
  if (c.act === 'wave') out.right = { mix: [null, { at: [232, -700, 260], fingers: [0.4 * Math.sin(7.5 * t), -1, 0.1], palm: [0, 0.1, 1], elbow: [1, 0.8, 0], hand: 'open' }, wait] };
  if (c.act === 'wave' && u > 0) out.left = { mix: [null, ARM.chest, u] }; // and then he bows
  const at = giantAt(0, 0, 1000, { ...out, amp: 0 }).head;
  const k = HALLWAY.k(Z);
  const [gx, gy] = HALLWAY.fl(X, Z);
  const h = c.h * ((HIS * k) / c.h) ** u;
  const hop = c.act === 'toes' ? -26 * wait * Math.max(0, Math.sin(4.2 * t)) ** 0.6 : 0;
  const push = wait * 7 * Math.sin(1.7 * t + 0.5 * i);
  return { x: mix(c.head[0] - (at.x * c.h) / 1000, gx, u) + push * 0.4, y: mix(c.head[1] - (at.y * c.h) / 1000, gy, u) + hop + push * 0.5, h, Z: mix(0.3 + (7 - Math.min(7, Math.floor(c.head[1] / 90))) * 0.2, Z, u), options: out, u };
}
/** The joints of your arm, seen from behind. lifted 0 = it hangs and the elbow points away from your back, 1 = the elbow is below the arm */
function yourJoints(side, to, lifted) {
  const from = [side * 92, -762];
  const { elbow, wrist } = bent(from, to, 178, 176, side);
  return { from, wrist, elbow: pointBetween([side * 139, -592], elbow, s2(lin(0, 0.6, lifted))) };
}
/** One arm of yours, seen from behind, in units of a body of 1000. to = the wrist · lifted as in yourJoints() · palm up = the hand stands upright against somebody */
function yourArm(c, side, to, { stop = 0, lifted = 1, t = 0 } = {}) {
  const [coat, lit, dark] = WHO.you.look.coat;
  const { from, elbow, wrist } = yourJoints(side, to, lifted);
  const along = Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]);
  const turned = mix(along + Math.PI / 2, side * 0.12, stop);
  hand(c, wrist[0] + Math.sin(turned) * 40, wrist[1] - Math.cos(turned) * 40, 92, { side: side < 0 ? 'left' : 'right', yaw: 180, roll: (turned * 180) / Math.PI, pose: mixPose(POSE.relaxed, POSE.spread, stop), look: WHO.you.look, elbow, t, l: 0.5, r: 0.5, top: 0.6, shade: 0.5 });
  const part = (p, q, w0, w1) => { // each half of the sleeve is round: bright where it looks at the sky, dark below
    const [dx, dy] = [q[0] - p[0], q[1] - p[1]];
    const d = Math.hypot(dx, dy) || 1;
    const n = dx * side > 0 ? [(dy / d) * side, (-dx / d) * side] : [-dy / d * side, dx / d * side];
    const m = pointBetween(p, q, 0.5);
    form(c, limb([p, m, q], [w0, (w0 + w1) / 2, w1]), coat, sh(m[0] - n[0] * 58, m[1] - n[1] * 58, m[0] - n[0] * 6, m[1] - n[1] * 6, dark, 0.8), sh(m[0] + n[0] * 62, m[1] + n[1] * 62, m[0] + n[0] * 12, m[1] + n[1] * 12, '#ffe9a8', 0.95));
  };
  part(from, elbow, 56, 47);
  part(elbow, wrist, 48, 38);
}
/** You in your own door, from behind. arms 0..1 = spread across it · aside 0..1 = you have stepped to the right · look 0..1 = you look down at who comes past you · wave 0..1 */
function youInTheDoor(ctx, t, { arms = 1, aside = 0, look = 0, wave = 0, flat = null, at = null } = {}) {
  const P = at ?? { x: 960 + 372 * aside, y: 996, h: 660 };
  const who = flat ? { look: flatLook(flat), hair: 'short' } : WHO.you;
  const step = Math.sin(Math.PI * aside);
  personF(ctx, P.x, P.y, P.h, { t, ...who, back: 1, arms: 'none', turn: -0.9 * look, nod: -0.5 * look, away: 1 - 0.75 * look, lean: 24 * step, ph: 1.5 * aside, amp: 0.8 * step, l: 0.9, r: 0.9, shade: 0.6 });
  const strain = 6 * Math.sin(7 * t) * arms;
  scaled(ctx, P.x, P.y, P.h / 1000, (c) => {
    for (const side of [-1, 1]) {
      const spread = [side * 446, -808 + side * strain];
      const down = [side * 150, -430];
      const hello = [side * (250 + 36 * Math.sin(8 * t)), -1022];
      const up = side > 0 ? wave : 0;
      const a = pointBetween(down, spread, s2(arms));
      const to = pointBetween(a, hello, s2(up));
      to[0] += side * 200 * Math.sin(Math.PI * s2(up)) ** 2; // out and round, not across the back
      const lifted = Math.max(s2(arms), s2(up));
      if (flat) form(c, limb([[side * 92, -762], yourJoints(side, to, lifted).elbow, to], [56, 47, 38]), flat);
      else yourArm(c, side, to, { stop: Math.max(arms, up), lifted, t });
    }
  });
}
/** Her way out: metres beside the middle and away from us, v = metres she has rolled */
const herWay = (v) => { const Z = -3.3 + v; return [-1.05 * (1 - s2(lin(-3, -0.5, Z))), Z]; };
/**
 * 4.23, 4.24: gone = seconds since they began to make way (below 0: they wait) · whisper 0..1 = they look at each other · rolled = metres she has rolled, null = she is not here yet
 * arms, aside, look, wave = yours, see above · you, people, her false = without · herShadow = how long the part of her shadow is that lies in the hall, 0 = it has got up
 */
export function atYourDoor(ctx, t, { gone = -1, whisper = 0, rolled = null, arms = 1, aside = 0, look = 0, wave = 0, you = true, her = true, herShadow = 1, people = true, inFront = null } = {}) {
  const S = HALLWAY;
  ctx.drawImage(snowyWay(), 0, 0, W, H);
  const queue = CALLERS.map((c, i) => callerNow(c, i, t, gone, whisper)).sort((a, b) => b.Z - a.Z);
  const clear = s2(lin(0.1, 1.1, gone));
  const [hx, hZ] = rolled === null ? [0, -9] : herWay(rolled);
  const hk = S.k(hZ);
  const [px, py] = S.fl(hx, hZ);
  const brenda = (c) => chairBack(c, px, py, 1.75 * hk, { t, roll: rolled * hk, turn: 0.35 * Math.sin(1.3 * t) * lin(0.4, 1.4, hZ), l: 0.9, r: 0.9, shade: 0.5, light: '#ffffff', wear: cap(), scarf: scarf(t) });
  if (clear > 0) asOne(ctx, 0.42 * clear, (c) => { for (const q of queue) { c.save(); c.translate(q.x, q.y); c.transform(1, 0, (960 - q.x) / 900, -0.42, 0, 0); giant(c, 0, 0, q.h, { ...q.options, mode: 'flat', tint: '#5068c0', eyes: 0, think: 0 }); c.restore(); } });
  const shadowOfHer = (c, colour, a) => cast(c, px, py, { long: 0.95, skew: (px - 960) / 1500, a }, (q) => { chairBack(q, 0, 0, 1.75 * hk, { flat: colour, wear: cap(undefined, colour) }); form(q, box(-0.4 * hk, -0.52 * hk, 0.8 * hk, 0.36 * hk), colour); });
  if (rolled !== null && hZ > 0) shadowOfHer(ctx, '#5a70c8', 0.8);
  let drawn = rolled === null || hZ <= 0 || !her;
  if (people) for (const q of queue) {
    if (!drawn && q.Z < hZ) { brenda(ctx); drawn = true; }
    giant(ctx, q.x, q.y, q.h, q.options);
  }
  if (!drawn) brenda(ctx);
  snowfall(ctx, t, { n: 26, size: 6, wind: 26, fall: 90, seed: 9, a: 0.9, area: [520, -20, 880, 920] });
  ctx.drawImage(hallWalls(), 0, 0, W, H);
  // the light that comes in: as much as they let past
  const low = S.Y(0);
  const wide = mix(0.5, 1, clear) * (S.X(OPENING.half) - 960);
  form(ctx, [[960 - wide, low + 14], [960 + wide, low + 14], [960 + 2.6 * wide, 1110], [960 - 2.6 * wide, 1110]], null, sh(960, low - 60, 960, 1180, '#fff4d8', mix(0.5, 1, clear)));
  if (clear > 0) for (const side of [-1, 1]) form(ctx, side < 0 ? box(-40, -40, S.X(-OPENING.half) + 40, low + 40) : box(S.X(OPENING.half), -40, 640, low + 40), null, orb(960 + side * 430, 620, 420, '#fff3d4', 0.6 * clear));
  if (rolled !== null && herShadow > 0.01) { ctx.save(); ctx.beginPath(); ctx.rect(-40, low + 20, W + 80, 300); ctx.clip(); ctx.translate(0, (low + 20) * (1 - herShadow)); ctx.scale(1, herShadow); shadowOfHer(ctx, '#45338c', 0.8); ctx.restore(); }
  // the leaf, open towards us
  paintLeaf(ctx, leafMap(S, { open: 1, side: -1, into: -1, width: OPENING.leaf, swing: 1.4 }), { dark: '#122463', base: '#22409f', lit: '#5f8af0', brass: [P.g4, P.g3, P.g1] }, { light: 1, edge: '#7d9cee' });
  const mine = { arms, aside, look, wave };
  const Y = { x: 960 + 372 * aside, y: 996, h: 660 };
  if (you) cast(ctx, Y.x, Y.y - 8, { long: 0.4, skew: (Y.x - 960) / 1200, a: 0.6 }, (c) => youInTheDoor(c, t, { ...mine, flat: '#3d2f80', at: { x: 0, y: 0, h: Y.h } }));
  const front = rolled !== null && hZ <= 0 && her;
  if (front && hZ > -0.86) { brenda(ctx); }
  if (you) youInTheDoor(ctx, t, { ...mine, at: Y });
  if (front && hZ <= -0.86) brenda(ctx);
  inFront?.(ctx);
}

/** One ball of bath foam, as a picture. grey 0..1 = on its way to being a helmet */
const ballPicture = (i, grey) => art(`s4a ball ${i} ${grey}`, 300, 300, (c) => {
  const k = grey / 6;
  form(c, dot(150, 150, 140), mixHex('#d3dcfb', '#8288c0', k), orb(150 + 50, 150 - 58, 134, mixHex('#fff1d8', '#dfe2f6', k), 0.75 + 0.1 * i), sh(10, 250, 180, 136, mixHex('#7086dc', '#5c62a8', k), 0.75), sh(178, 300, 164, 192, mixHex('#5c6fcb', '#4a4f92', k), 0.6));
}, 1);
const BALLS = (() => { // a wall of foam that covers the picture, row by row from below
  const r = prng(44);
  const list = [];
  for (let row = 0; row < 10; row++) for (let col = 0; col < 15; col++) list.push({ x: -70 + col * 146 + (row % 2) * 73 + 34 * (r() - 0.5), y: 1120 - row * 128 + 34 * (r() - 0.5), size: 112 + 40 * r(), row, kind: Math.floor(3 * r()), late: r() });
  return list;
})();
/**
 * The bath becomes the crowd, ball by ball: the foam climbs until it fills the picture (u .5), then it slides down the walls and bursts in the door, and every ball where a helmet is opens into a face.
 * Draw the bath behind it up to FOAM_FULL, the door from then on
 */
export const FOAM_FULL = 0.5;
export function foamIntoFaces(ctx, t, u) {
  const put = (b, x, y, size, grey = 0) => { if (size > 1) ctx.drawImage(ballPicture(b.kind, grey), x - size * 1.071, y - size * 1.071, size * 2.143, size * 2.143); };
  const order = [...BALLS].sort((a, b) => b.y - a.y).reverse();
  for (const b of order) {
    const inDoor = b.x > 560 && b.x < 1360 && b.y < 880;
    const come = s2(lin(0.03 * b.row + 0.03 * b.late, 0.2 + 0.03 * b.row + 0.03 * b.late, u));
    if (come <= 0) continue;
    const y = mix(b.y + 420 + 20 * b.row, b.y, come) + 4 * Math.sin(2 * t + 9 * b.late);
    const go = inDoor ? lin(0.54 + 0.12 * b.late, 0.68 + 0.14 * b.late, u) : lin(0.52 + 0.018 * (9 - b.row) + 0.03 * b.late, 0.86 + 0.01 * (9 - b.row) + 0.03 * b.late, u);
    if (go >= 1) continue;
    if (inDoor) put(b, b.x, y, b.size * mix(0.6, 1, come) * (1 - go ** 2));
    else put(b, b.x, y + 1320 * go ** 2, b.size * mix(0.6, 1, come));
  }
  CALLERS.forEach((c, i) => { // the balls that are helmets
    const late = 0.018 * ((i * 5) % 9);
    const come = s2(lin(0.14 + late, 0.46, u));
    if (come <= 0) return;
    const open = s2(lin(0.6 + late, 0.8 + late, u));
    if (open >= 1) return;
    const size = mix(40, 0.128 * c.h, come);
    const [x, y] = [mix(960 + (c.head[0] - 960) * 1.4, c.head[0], come), mix(1180, c.head[1], come)];
    ctx.save();
    if (open > 0) { ctx.beginPath(); ctx.rect(-50, -50, W + 100, H + 100); ctx.arc(x, y, size * 1.08 * open, 0, 7, true); ctx.clip('evenodd'); }
    put({ kind: i % 3 }, x, y, size, Math.round(6 * s2(lin(0.44 + late, 0.62 + late, u))));
    ctx.restore();
  });
}

// ── 4.25: the body that keeps you in ───────────────────────────────────────────────────────────────
/** walk 0..1 = the small figure's way through the body · press 0..1 = both hands against the skin from inside · light 0..1 */
export const SEATED = { x: 900, y: 1990, h: 2120 };
const DUSK = ['#1f2866', '#a9bdff', '#0d1244'];
const NIGHT = { look: { coat: DUSK, skin: DUSK, legs: DUSK, shoe: DUSK[0], hair: '#1b2360', jaw: 1 }, hair: 'bob' };
/** Her silhouette alone, P = { x, y, h } as SEATED */
export const seatedShadow = (c, P, colour = DUSK[0]) => chairSide(c, P.x, P.y, P.h, { who: NIGHT, flat: colour, arms: 'none', rests: false });
/** lit 0..1 = the light of the window on her · part = 'room' only what is behind her, 'body' only her and the small one inside · shadow = where her shadow on the wall comes from */
export function bodyThatKeeps(ctx, t, { walk = 1, press = 1, feel = 0, glow = 1, lit = 1, part = null, shadow = SEATED } = {}) {
  if (part !== 'body') {
  // a window on the right gives the only light
  form(ctx, all(), '#b9c8f6', sh(1980, 200, 900, 460, '#fffbec', 1), sh(-80, 700, 700, 500, '#5b6cbd', 0.9));
  form(ctx, box(1430, 70, 560, 760), '#f4f8ff', sh(1990, 40, 1500, 500, '#ffffff', 1), sh(1430, 860, 1600, 560, '#cbdafb', 0.8));
  within(ctx, box(1430, 70, 560, 760), (c) => { for (let i = 0; i < 4; i++) fir(c, 1490 + i * 140, 700, 200 + 50 * ((i * 5) % 3), { tone: ['#b5c6f5', '#ffffff', '#93a8ea'] }); form(c, (q) => { q.moveTo(1400, 706); q.quadraticCurveTo(1700, 670, 2000, 700); q.lineTo(2000, 900); q.lineTo(1400, 900); }, '#f6f8ff', sh(1990, 640, 1600, 760, '#ffffff', 1)); snowfall(c, t, { n: 26, size: 7, area: [1430, 70, 560, 760] }); });
  for (const [x, y, w, h] of [[1396, 40, 36, 830], [1396, 40, 600, 34], [1396, 830, 600, 44], [1690, 70, 22, 760]]) form(ctx, box(x, y, w, h), '#e6ecfe', sh(x + w + 20, 0, x - 10, 0, '#ffffff', 0.9));
  const off = shadow.h / SEATED.h;
  asOne(ctx, 0.5, (c) => { c.translate(shadow.x - 430 * off, 40 * off); c.transform(1, 0, 0.12, 1, 0, 0); c.translate(-shadow.x, 0); chairSide(c, shadow.x, shadow.y, shadow.h, { flat: '#3f4c9e', arms: 'none', rests: false }); }); // on the wall behind
  }
  if (part === 'room') return;
  const P0 = SEATED;
  if (lit < 1) seatedShadow(ctx, P0);
  faded(ctx, lit, (q) => q.drawImage(art('s4a seated body', W, H, (c) => chairSide(c, P0.x, P0.y, P0.h, { who: NIGHT, tone: { base: DUSK, cushion: DUSK }, arms: 'none', rests: false, l: 0, r: 1, shade: 0.8 })), 0, 0));
  if (glow <= 0) return;
  // the small one inside: at the end both hands lie on the skin
  const [x, y, h] = [mix(740, 898, walk), 948, 330];
  halo(ctx, x + 20, y - 170, 330, '#ffb866', 0.55 * glow);
  const pose = press > 0.02 ? { mix: ['walk', 'wall', s2(press)] } : 'walk';
  faded(ctx, glow, () => pilot(ctx, x, y + 6 * Math.sin(3 * feel), h, { t, yaw: 90, pose, ph: (x - 760) / (h * 0.427), amp: clamp((1 - walk) * 6), glasses: 0, knit: 1, wear: { trousers: '#a85d33', shoe: '#6b3520' } }));
}

// ── 4.26 and 4.27: hands on a rock, and painted people who walk off with their shadows ─────────────
const OCHRE = ['#b3622f', '#cf7f42', '#8f4530', '#c06d38'];
const LIMESTONE = '#cfb7a3';
/** A print has no arm: draws only what lies above the heel of the hand */
function printed(c, x, y, size, o, draw) {
  const [wx, wy] = handAt(x, y, size, o).wrist;
  const up = Math.atan2(y - wy, x - wx) + Math.PI / 2;
  c.save();
  c.translate(wx, wy);
  c.rotate(up);
  c.beginPath();
  c.moveTo(-size, -size * 1.4); c.lineTo(size, -size * 1.4); c.lineTo(size, -size * 0.2); c.quadraticCurveTo(size * 0.2, -size * 0.06, 0, -size * 0.05); c.quadraticCurveTo(-size * 0.2, -size * 0.06, -size, -size * 0.2); c.closePath();
  c.rotate(-up);
  c.translate(-wx, -wy);
  c.clip();
  draw(c);
  c.restore();
}
/** Handprints as they were blown or pressed on the rock; the wet one is not among them */
const rockWall = () => art('s4a rock', W, H, (c) => {
  form(c, all(), LIMESTONE, sh(-100, -60, 900, 500, '#f1dcbd', 0.8), sh(2000, 1100, 1000, 600, '#8d6c80', 0.9));
  const r = prng(44);
  for (let i = 0; i < 16; i++) { // the rock is folded: soft bulges, all lit from the upper left
    const [x, y, w] = [W * r(), H * r(), 200 + 360 * r()];
    const points = Array.from({ length: 9 }, (_, n) => { const a = (n / 9) * TAU; const q = w * (0.7 + 0.35 * r()); return [x + q * Math.cos(a), y + 0.62 * q * Math.sin(a)]; });
    form(c, (q) => blob(q, points, { k: 0.95 }), null, sh(x - w, y - w * 0.7, x - w * 0.1, y, '#f7e6c8', 0.6), sh(x + w * 0.9, y + w * 0.7, x + w * 0.1, y + w * 0.1, '#7a5674', 0.5));
  }
  for (let i = 0; i < 130; i++) {
    const [x, y, size, roll, left, k] = [W * r(), H * (0.02 + 0.92 * r()), 170 + 150 * r(), -34 + 68 * r(), r() < 0.5, OCHRE[Math.floor(r() * 4)]];
    if (Math.hypot(x - 1060, y - 540) < 300) continue;
    const o = { pose: r() < 0.5 ? POSE.open : POSE.spread, roll, side: left ? 'left' : 'right' };
    const path = handPath(x, y, size, o);
    if (r() < 0.4) { orb(x, y - size * 0.1, size * 0.62, k, 0.95)(c); printed(c, x, y, size, o, (q) => form(q, path, '#d6c0aa')); } else printed(c, x, y, size, o, (q) => form(q, path, k, orb(x + 20, y, size * 0.5, '#e9c39c', 0.35)));
  }
}, 1);
/** Torchlight on the rock: warm in its middle, and night outside. It falls off softly, a flame has no edge */
function flicker(ctx, t, [x, y, r], dark) {
  const beat = 1 + 0.018 * Math.sin(11 * t) + 0.014 * Math.sin(17.3 * t + 1);
  const R = r * beat;
  const [px, py] = [x + 7 * Math.sin(7.1 * t), y + 5 * Math.sin(9.7 * t)];
  const layer = (by, far, stops) => {
    const g = ctx.createRadialGradient(px, py, 0, px, py, far);
    for (const [at, colour, a] of stops) g.addColorStop(at, rgba(colour, a));
    ctx.globalCompositeOperation = by;
    ctx.fillStyle = g;
    ctx.fillRect(-60, -60, W + 120, H + 120);
  };
  ctx.save();
  layer('soft-light', 1.1 * R, [[0, '#ffdf9c', 0.95], [0.45, '#ffb760', 0.7], [1, '#ff9a4a', 0]]);
  layer('multiply', 1.6 * R, [[0, '#ffffff', 0], [0.26, '#ffdcb0', 0.12], [0.46, '#b57a78', 0.55 * dark], [0.66, '#54427c', 0.84 * dark], [0.86, '#2b2860', 0.96 * dark], [1, '#232258', dark]]);
  ctx.restore();
}
/** One painted walker, 100 high, feet at 0, 0, walking right. ph = phase of the step · paint = its colour · yellow 0..1 = it gets a coat */
function stickWalker(c, ph, paint, { yellow = 0, lean = 0.16 } = {}) {
  const swing = Math.sin(ph * TAU);
  c.save();
  c.rotate(lean);
  form(c, limb([[0, -46], [13 * swing + 3, -24], [20 * swing, 0]], [6, 5, 4]), paint);
  form(c, limb([[0, -46], [-13 * swing + 3, -24], [-20 * swing, 0]], [6, 5, 4]), paint);
  form(c, limb([[0, -44], [2, -76]], [7, 8]), paint);
  form(c, dot(5, -90, 10), paint);
  if (yellow > 0) faded(c, yellow, () => form(c, [[-4, -80], [10, -80], [15, -36], [-15, -34]], WHO.you.look.coat[0], sh(26, -80, 0, -60, WHO.you.look.coat[1], 0.8)));
  form(c, limb([[2, -74], [-10, -66], [-4, -80]], [5, 5, 4]), paint);
  c.restore();
}
/** The heavy shadow somebody pulls: a sack out of dusk. (0, 0) = where it touches the ground at its front end, size = its length; the string goes to hold */
export function shadowSack(c, size, hold, t, { colours = ['#3b3f86', '#8f9ae2', '#181c52'], seed = 0 } = {}) {
  const s = size;
  const b = 0.02 * Math.sin(3 * t + seed);
  form(c, limb([hold, [hold[0] - 0.2 * s, hold[1] * 0.75 - 0.05 * s], [-0.1 * s, -0.2 * s]], [0.012 * s, 0.014 * s, 0.03 * s]), colours[0]);
  form(c, (q) => blob(q, [[-0.06 * s, -0.17 * s], [-0.2 * s, -0.32 * s], [-0.52 * s, (-0.52 - b) * s], [-0.86 * s, -0.42 * s], [-1.02 * s, -0.16 * s], [-0.96 * s, 0.02 * s], [-0.5 * s, 0.035 * s], [-0.14 * s, 0.01 * s]], { k: 0.9 }), colours[0], sh(-0.1 * s, -0.6 * s, -0.5 * s, -0.2 * s, colours[1], 0.85), sh(-1.05 * s, 0.1 * s, -0.55 * s, -0.12 * s, colours[2], 0.9));
  form(c, (q) => blob(q, [[-0.02 * s, -0.24 * s], [-0.13 * s, -0.17 * s], [-0.05 * s, -0.12 * s], [0.01 * s, -0.15 * s]], { k: 0.6 }), colours[0]);
}
/** The wet print, still running. wet 0..1 · glow 0..1 = it shines like the small figure whose hand it was */
export const PRINT = [1060, 452, 440];
export function wetHand(ctx, wet, [x, y, size] = PRINT, glow = 0) {
  const k = size / PRINT[2];
  const o = { pose: POSE.open, roll: 4, side: 'left' };
  const shine = Math.round(glow * 24) / 24;
  const tone = (ochre, light) => mixHex(ochre, light, shine);
  printed(ctx, x, y, size, o, (c) => {
    if (glow < 1) form(c, handPath(x + 5 * k, y + 9 * k, size, o), rgba('#54304a', 0.5 * (1 - glow)));
    form(c, handPath(x, y, size, o), tone(mixHex('#b3622f', '#b9552c', wet), '#ffc27a'), sh(x - 220 * k, y - 420 * k, x + 40 * k, y, tone('#f0b27c', '#fff0cf'), 0.8), sh(x + 240 * k, y + 160 * k, x + 30 * k, y - 40 * k, tone('#7a3b3f', '#e88f3e'), 0.7));
  });
  if (glow >= 1) return;
  within(ctx, handPath(x, y, size, o), (c) => { for (const [dx, dy, l] of [[-46, -30, 90], [26, -120, 60], [70, 30, 70]]) form(c, limb([[x + dx * k, y + dy * k], [x + (dx + 14) * k, y + (dy - l) * k]], [7 * k, 4 * k]), rgba('#fff0d8', 0.85 * wet * (1 - glow))); });
  const run = Math.min(1, 5 * (1 - glow)); // they well up, they are not suddenly there
  for (const [dx, len] of [[-30, 120], [38, 84], [84, 150]]) form(ctx, limb([[x + dx * k, y + 100 * k], [x + (dx + 3) * k, y + (100 + 10 * run + len * wet * (1 - glow)) * k]], [6 * k * run, 7 * k * run]), tone('#b9552c', '#ffc27a'), sh(x + (dx - 10) * k, 0, x + (dx + 4) * k, 0, '#f4c096', 0.8));
}
/** 4.26 and 4.27. spot = [x, y, r] of the torch · wet 0..1 = how fresh one print is · go = px they have walked · off 0..1 = the painted ones come off the rock · coat 0..1 = the last one gets a yellow coat · last false = without the one in the coat · print 0 = the wet one is drawn by somebody else */
export const LAST_WALKER = { x: 620, y: 800, h: 250 };
export function paintedPeople(ctx, t, { go = 0, off = 1, coat = 0, wet = 1, print = 1, spot = [960, 620, 900], dark = 0.9, last = 1 } = {}) {
  ctx.drawImage(rockWall(), 0, 0);
  if (print > 0) wetHand(ctx, wet, PRINT, 1 - print);
  const ledge = 806;
  form(ctx, (c) => { c.moveTo(-60, ledge - 16); c.bezierCurveTo(400, ledge + 14, 900, ledge - 20, 1300, ledge + 6); c.bezierCurveTo(1600, ledge + 16, 1800, ledge - 10, 1990, ledge); c.lineTo(1990, 1140); c.lineTo(-60, 1140); }, '#a98677', closed(400, ledge - 40, 700, ledge + 130, mixHex('#a98677', '#f0d3a8', 0.9)), sh(1000, 1140, 1000, 900, '#54386a', 0.9));
  for (let i = last > 0 ? 0 : 1; i < 5; i++) (i || last >= 1 ? faded : onOnePage)(ctx, i ? 1 : last, (ctx) => {
    const h = [250, 214, 240, 196, 226][i];
    const x = LAST_WALKER.x + i * 350 - (i > 3 ? 1750 : 0) + go;
    const y = ledge - 6;
    const paint = i % 2 ? '#7a3b3a' : '#5b2f3c';
    asOne(ctx, 0.5 * off, (c) => { c.translate(x + 12, y + 8); c.transform(1, 0, -0.7, -0.34, 0, 0); c.scale(h / 100, h / 100); stickWalker(c, x / (h * 0.8), '#3a3168'); });
    ctx.save();
    ctx.translate(x - h * 0.34, y + 6);
    if (off > 0.05) shadowSack(ctx, h * 1.02 * off, [h * 0.27, -h * 0.72], t, { seed: i });
    ctx.restore();
    ctx.save();
    ctx.translate(x - 5 * off, y - 2 * off);
    ctx.scale(h / 100, h / 100);
    stickWalker(ctx, x / (h * 0.8), paint, { lean: 0.2 * off, yellow: i === 0 ? coat : 0 });
    ctx.restore();
  });
  flicker(ctx, t, spot, dark);
}

// ── 4.28 to 4.30: what you missed, behind one hill ─────────────────────────────────────────────────
/** A tin on a string, 36 × 46 round the origin */
function tin(c) {
  form(c, (q) => { q.moveTo(-18, -18); q.lineTo(-18, 18); q.ellipse(0, 18, 18, 7, 0, Math.PI, 0, true); q.lineTo(18, -18); q.ellipse(0, -18, 18, 7, 0, 0, Math.PI, true); }, '#8492e0', sh(-20, 0, -4, 0, '#fffaf0', 1), sh(20, 0, 4, 0, '#2c3888', 0.9));
  for (const y of [-6, 6]) form(c, (q) => { q.moveTo(-18, y); q.quadraticCurveTo(0, y + 12, 18, y); q.lineTo(18, y + 4); q.quadraticCurveTo(0, y + 16, -18, y + 4); }, '#4453a8');
  form(c, (q) => q.ellipse(0, -18, 18, 7, 0, 0, TAU), '#fff3d6', sh(14, -12, -6, -20, '#a9b6f2', 0.8));
}
/** The car of a wedding from the side, about 400 wide and 200 high, its wheels stand on 0. It drives to the right, her veil blows out of the window */
function weddingCar(c, t) {
  const [base, lit, dark] = ['#2b3682', '#ffe7bd', '#111850'];
  const veil = Array.from({ length: 10 }, (_, i) => { const v = i / 9; return [-46 - 190 * v, -150 - 26 * v + 20 * v * Math.sin(5 * v - 11 * t), mix(7, 30, v)]; });
  form(c, [...veil.map(([x, y, w]) => [x, y - w]), ...[...veil].reverse().map(([x, y, w]) => [x, y + w])], '#fffdf6', sh(-150, -100, -140, -160, '#a9b6f2', 0.7));
  form(c, (q) => { q.moveTo(-124, -90); q.bezierCurveTo(-104, -170, -62, -196, 0, -196); q.bezierCurveTo(62, -196, 96, -156, 120, -90); q.closePath(); }, base, sh(0, -204, 0, -150, lit, 0.95));
  form(c, (q) => { q.moveTo(-98, -98); q.bezierCurveTo(-88, -146, -60, -172, -8, -174); q.lineTo(-8, -98); q.closePath(); }, '#ffd284', sh(-50, -90, -50, -150, '#fff1c6', 0.8));
  form(c, (q) => { q.moveTo(8, -98); q.lineTo(8, -174); q.bezierCurveTo(52, -172, 80, -140, 96, -98); q.closePath(); }, '#ffd284', sh(50, -90, 50, -150, '#fff1c6', 0.8));
  form(c, dot(-44, -130, 18), '#3a2437'); form(c, (q) => q.ellipse(-44, -92, 30, 22, 0, 0, TAU), '#fffdf6'); form(c, (q) => { q.moveTo(-24, -138); q.quadraticCurveTo(-40, -160, -64, -140); q.lineTo(-76, -104); q.quadraticCurveTo(-60, -112, -56, -134); }, '#fffdf6'); // she
  form(c, dot(44, -130, 18), '#2a2338'); form(c, (q) => q.ellipse(44, -92, 32, 22, 0, 0, TAU), '#1a2160'); // he drives
  form(c, (q) => { q.moveTo(-204, -34); q.bezierCurveTo(-210, -84, -168, -108, -112, -108); q.lineTo(112, -108); q.bezierCurveTo(176, -104, 210, -78, 212, -34); q.closePath(); }, base, sh(0, -116, 0, -78, lit, 0.9), sh(0, -26, 0, -62, dark, 0.8));
  for (const [x1, y1] of [[204, -66], [168, -40]]) form(c, stroke([[x1, y1], [112, -106]], 5), '#fffdf6'); // the ribbon on its bonnet
  form(c, dot(206, -62, 11), '#fff1c6');
  for (const x of [-116, 124]) { form(c, dot(x, -30, 35), '#0d1340', sh(x - 20, -70, x - 10, -36, '#7f8bd8', 0.6)); form(c, dot(x, -30, 15), '#c9d3ff', sh(x + 14, -20, x, -30, '#3a478f', 0.8)); }
}
const crest = (x) => 470 + 250 * (Math.abs(x - 1180) / 1180) ** 1.7;
export const HILL_YOU = { x: 690, y: 838, h: 118 };
/** walk = px along the road · cans 0..1 = the wedding car's tins hop over the crest and away · wave 0..1 = a white cloth waves there and sinks */
export function hillOfMissed(ctx, t, { walk = 0, cans = null, cloth = null, you = true, shade = you ? 1 : 0, word = 1 } = {}) {
  form(ctx, all(), '#6f8be0', sh(960, -80, 960, 360, '#3650b4', 0.9), closed(960, 620, 960, 240, '#ffdcb4'));
  halo(ctx, 1180, 480, 900, '#ffe9c2', 0.85);
  const r = prng(6);
  for (let i = 0; i < 26; i++) orb(W * r(), 250 * r(), 5 + 3 * r(), '#ffffff', 0.5 + 0.4 * Math.sin(2 * t + i))(ctx);
  if (cans !== null) { // the car comes up over the hill with its nose first, its tins jump behind it, it dips down on the other side and is gone
    type(ctx, 'WEDDING', 1180, 196, { size: 150, font: 'serif', color: '#fffaf0', align: 'center', sp: 8, a: word * lin(0.3, 0.42, cans) * (1 - lin(0.9, 0.98, cans)) });
    const x = mix(890, 1500, cans);
    const slope = Math.atan2(crest(x + 60) - crest(x - 60), 120);
    ctx.save();
    ctx.translate(x, crest(x) + 10 + 250 * (1 - s2(lin(0, 0.4, cans))) + 260 * lin(0.74, 1, cans) ** 2);
    ctx.rotate(slope + 0.012 * Math.sin(30 * cans) - 0.3 * (1 - s2(lin(0.06, 0.44, cans))) + 0.3 * lin(0.7, 1, cans) ** 1.5);
    ctx.scale(0.86, 0.86);
    for (let i = 0; i < 5; i++) {
      const [tx, ty] = [-262 - 62 * i, -28 - 70 * Math.abs(Math.sin(11 * cans + 1.3 * i))];
      form(ctx, stroke([[-196, -44], [mix(-196, tx, 0.55), (ty - 44) / 2 + 12], [tx + 14, ty]], 2.4), '#fff3d6');
      ctx.save(); ctx.translate(tx, ty); ctx.rotate(1.2 * Math.sin(8 * cans + 2.1 * i)); tin(ctx); ctx.restore();
    }
    weddingCar(ctx, t);
    ctx.restore();
  }
  if (cloth !== null) { // somebody waves from the top, goes on over the hill, and is gone
    type(ctx, 'GOODBYE', 1180, 196, { size: 150, font: 'serif', color: '#fffaf0', align: 'center', sp: 8, a: word * lin(0, 0.1, cloth) });
    const h = 214;
    const wave = Math.sin(13 * cloth);
    const y = crest(1180) + 34 + 230 * (1 - s2(lin(0, 0.3, cloth))) + 210 * lin(0.5, 1, cloth) ** 1.6;
    const raise = 0.9 + 0.1 * wave;
    const lean = 26 * wave;
    personF(ctx, 1150, y, h, { t, look: dress(['#2f3b8c', '#ffe9c2', '#141b55'], 'light', { hair: '#1a1f52' }), hair: 'bun', back: true, away: 1, arms: 'reach', raise, lean, l: 0.8, r: 1, shade: 0.5 });
    const [px, py] = [1150 + ((mix(212, 178, raise) + lean) * h) / 1000, y - (mix(586, 1086, raise) * h) / 1000 - 6];
    const edge = Array.from({ length: 9 }, (_, i) => { const v = i / 8; return [px + (0.62 + 0.38 * wave) * 124 * v, py - 26 * v + 18 * v * Math.sin(5.2 * v - 15 * cloth) + 34 * v * v, mix(5, 40, v ** 0.7)]; });
    form(ctx, [...edge.map(([ex, ey, w]) => [ex, ey - w]), ...[...edge].reverse().map(([ex, ey, w]) => [ex + 6, ey + w])], '#ffffff', sh(px + 60, py + 70, px + 40, py + 4, '#9fb0f2', 0.8));
  }
  const edge = Array.from({ length: 33 }, (_, i) => [-60 + i * 64, crest(-60 + i * 64)]);
  form(ctx, [...edge, [1990, 1140], [-60, 1140]], '#33428f', sh(1180, 420, 1180, 640, '#8c93dc', 0.75), sh(960, 1140, 960, 820, '#1a2260', 0.95));
  // the road up to where nobody is any more
  const road = (u) => [mix(420, 1190, u) + 210 * Math.sin(u * 5.2), mix(900, crest(1190) + 6, u ** 0.8), mix(74, 4, u ** 0.7)];
  const pts = Array.from({ length: 22 }, (_, i) => road(i / 21));
  form(ctx, [...pts.map(([x, y, w]) => [x - w * 1.6, y]), ...pts.reverse().map(([x, y, w]) => [x + w * 1.6, y])], '#7f8fdc', sh(1180, 480, 700, 860, '#d8dcfa', 0.8));
  form(ctx, (c) => { c.moveTo(-60, 846); c.quadraticCurveTo(800, 826, 1990, 858); c.lineTo(1990, 1140); c.lineTo(-60, 1140); }, '#28357f', sh(700, 830, 700, 900, '#7f8bd8', 0.8), sh(960, 1140, 960, 940, '#121848', 0.9));
  // a small house to measure by, then you and what you pull
  const Y = HILL_YOU;
  const x = Y.x + walk;
  form(ctx, box(1500, 748, 120, 96), '#28336f', sh(1490, 740, 1560, 800, '#8c97e0', 0.6)); form(ctx, [[1484, 752], [1560, 694], [1636, 752]], '#1c2560', sh(1470, 700, 1550, 740, '#a7b0ee', 0.7)); form(ctx, box(1548, 780, 24, 28), '#ffd98f');
  if (shade > 0) asOne(ctx, 0.5 * shade, (c) => form(c, limb([[x, Y.y + 4], [x - 90, Y.y + 26]], [16, 10]), '#0d1240'));
  if (!you) return;
  ctx.save();
  ctx.translate(x - 44, Y.y + 6);
  shadowSack(ctx, 560, [38, -72], t, { colours: ['#1d2462', '#7f8ee6', '#0d1240'] });
  ctx.restore();
  personS(ctx, x, Y.y + 4, Y.h, { t, look: WHO.you.look, hair: 'short', ph: x / (Y.h * 0.6), amp: 0.8, lean: 0.16, arms: 'pull', l: 0.2, r: 1, shade: 0.4 });
}

// ── 4.31 to 4.34: a country between two hands ──────────────────────────────────────────────────────
const OTHER = dress(['#7d62b8', '#ffe3bf', '#3d2f74'], 'brown');
/** The receiver of an old telephone, x along its handle, its two capsules look at z. true size: a little longer than a hand */
const RECEIVER = ['#28327c', '#94a8fb', '#0d1342'];
export const receiver = makeThing({ long: 1180, hold: [0, 0] }, (c, { tilt, turn, light, shade, flat }) => {
  const view = space({ tilt, turn });
  const more = { light, shade, flatColour: flat };
  const round = (x, r, z) => Array.from({ length: 36 }, (_, i) => view.at(x + r * Math.cos((i / 36) * TAU), r * Math.sin((i / 36) * TAU), z));
  const bend = (x) => 150 * (Math.abs(x) / 470) ** 2.4;
  const spine = Array.from({ length: 15 }, (_, i) => -470 + (940 * i) / 14).map((x) => ({ p: view.at(x, 0, bend(x)), r: 58 + 16 * (Math.abs(x) / 470) ** 2 }));
  const handle = limb(spine.map(({ p }) => [p[0], p[1]]), spine.map(({ p, r }) => r * p[3]));
  const cap = (x) => {
    const body = hull([...round(x, 168, 96), ...round(x, 178, 150), ...round(x, 164, 262)]);
    form(c, body, flat ?? RECEIVER[0], ...(flat ? [] : plateLight(body, light, RECEIVER, shade)));
    if (flat || view.way([0, 0, 1])[2] < 0.04) return;
    const face = round(x, 164, 262);
    form(c, face, '#3b48a0', ...plateLight(face, light, ['#3b48a0', '#c9d4ff', '#1a2162'], shade * 0.7));
    for (let i = 0; i < 7; i++) { const [px, py] = i ? [x + 82 * Math.cos((i / 6) * TAU), 82 * Math.sin((i / 6) * TAU)] : [x, 0]; form(c, Array.from({ length: 14 }, (_, n) => view.at(px + 17 * Math.cos((n / 14) * TAU), py + 17 * Math.sin((n / 14) * TAU), 262)), '#0c1140'); }
  };
  const bar = () => {
    form(c, handle, flat ?? RECEIVER[0], ...(flat ? [] : [...plateLight(spine.flatMap(({ p, r }) => [[p[0] - r, p[1] - r], [p[0] + r, p[1] + r]]), light, RECEIVER, shade, { most: 150, litTo: 0.8 })]));
  };
  const facesUs = view.way([0, 0, 1])[2] >= 0;
  const ends = [-470, 470].sort((a, b) => view.at(a)[2] - view.at(b)[2]);
  if (facesUs) bar();
  cap(ends[0]);
  if (!facesUs) bar();
  cap(ends[1]);
  return spine.map(({ p }) => [p[0], p[1]]);
});
/** The two hands, open like bowls at both edges of the picture. shut 0..1 = they close round nothing */
export const TWO_HANDS = { left: [216, 806, 590], right: [1704, 806, 590] };
export const handOf = (side, shut, t) => {
  const pose = mixPose(mixPose(POSE.bowl, POSE.open, 0.35 + 0.06 * Math.sin(1.1 * t + side)), POSE.fist, shut);
  return { look: side < 0 ? WHO.you.look : OTHER, pose, side: side < 0 ? 'right' : 'left', yaw: 38 * -side * -1 * (side < 0 ? 1 : -1), roll: side < 0 ? 84 : -84, l: side < 0 ? 0.25 : 1, r: side < 0 ? 1 : 0.25, top: 0.7, under: 0, shade: 0.5 };
};
/** How your hand holds the receiver: from below, its two capsules look over the country */
const WITH_RECEIVER = { side: 'right', yaw: 26, pitch: -50, roll: 84, pose: POSE.grip, l: 0.25, r: 1, top: 0.7, under: 0, shade: 0.5 };
/** One of the two hands, large as the hills. hands 0..1 = it comes out of the middle to its edge, up 0..1 = from below into the picture, sunk = px it has gone down to fetch something, receiver = it holds one */
export function bigHand(ctx, t, side, { hands = 1, up = 1, sunk = 0, receiver: tele = false, shut = 0, shadow = 1 } = {}) {
  const [x, low, size] = side < 0 ? TWO_HANDS.left : TWO_HANDS.right;
  const y = low + 620 * (1 - up) + sunk;
  if (y > 1500) return;
  const out = -(1 - hands) * 820 * side;
  if (side < 0 && tele) {
    const o = { ...WITH_RECEIVER, look: WHO.you.look, t, yaw: WITH_RECEIVER.yaw + 3 * Math.sin(0.9 * t) };
    asOne(ctx, 0.4 * shadow, (c) => { c.translate(20, 84); form(c, handPath(x - 6, y - 26, size, o), '#1f4a66'); });
    hand(ctx, x - 6, y - 26, size, { ...o, holds: receiver.held() });
    return;
  }
  const o = handOf(side, shut, t);
  asOne(ctx, 0.4 * hands * shadow, (c) => { c.translate(out - side * 6, 66); form(c, handPath(x, y, size, o), '#1f4a66'); });
  hand(ctx, x + out, y, size, o);
}
/** Your picture on a small screen, 320 × 226 round the origin */
function yourPicture(ctx, t) {
  form(ctx, rr(-160, -113, 320, 226, 30), '#27327c', sh(-170, -120, -20, 20, '#c3d0ff', 0.9), sh(170, 120, 60, 20, '#0d1342', 0.7));
  within(ctx, rr(-143, -96, 286, 192, 16), (c) => {
    form(c, box(-150, -100, 300, 200), '#5f73cf', sh(-150, 100, 60, -60, '#2b3787', 0.8), orb(96, -70, 190, '#fff0c4', 1));
    personF(c, -4 + 4 * Math.sin(1.7 * t), 618, 694, { t, look: WHO.you.look, hair: 'short', nod: 0.12 * Math.sin(5.2 * t), l: 0.25, r: 1, shade: 0.5 });
  });
}
export const STEPS_ACROSS = 8; // pairs of steps from one hand to the other, an even walk however small you get
export const wayAcross = (u) => [mix(560, 1360, u) + 46 * Math.sin(u * TAU), 792 - 128 * Math.sin(Math.PI * u) + 16 * Math.sin(u * 12), 1 - 0.5 * Math.sin(Math.PI * u)];
const meadow = (c) => { c.moveTo(-60, 640); c.bezierCurveTo(400, 560, 700, 640, 960, 610); c.bezierCurveTo(1300, 640, 1500, 560, 1990, 640); c.lineTo(1990, 1140); c.lineTo(-60, 1140); };
const bezier = ([a, b, c, d], v) => a * (1 - v) ** 3 + 3 * b * v * (1 - v) ** 2 + 3 * c * v * v * (1 - v) + d * v ** 3;
/** The river below its bridge, v 0..1 towards us: [left bank, right bank, y] */
const riverAt = (v) => [bezier([900, 970, 760, 700], v), bezier([1040, 1090, 1180, 1240], v), bezier([800, 885, 965, 1140], v)];
/** What moves in the country while nobody does anything: light runs down the river, the shadows of two clouds cross the meadow */
function breathOfLand(ctx, t) {
  within(ctx, meadow, (c) => asOne(c, 0.2, (q) => {
    for (const [from, y, k] of [[-95, 742, 1], [1010, 668, 0.62]]) { // from = where it is at 11:43
      const x = from + 40 * k * (t - 703);
      form(q, (w) => { for (const [dx, dy, rx, ry] of [[0, 0, 250, 42], [170, -20, 190, 34], [-190, 16, 170, 30], [60, 26, 210, 30]]) { w.moveTo(x + (dx + rx) * k, y + dy * k); w.ellipse(x + dx * k, y + dy * k, rx * k, ry * k, 0, 0, TAU); } }, '#1f5f78');
    }
  }));
  const r = prng(61);
  for (let i = 0; i < 20; i++) {
    const [side, wide, start] = [r(), r(), r()];
    const v = (start + 0.15 * (t - 703)) % 1;
    const [x0, x1, y] = riverAt((v + 1) % 1);
    const a = 0.8 * Math.sin(Math.PI * ((v + 1) % 1)) ** 0.7;
    form(ctx, (c) => c.ellipse(mix(x0, x1, 0.16 + 0.68 * side), y, (x1 - x0) * (0.05 + 0.07 * wide), 1.6 + 3.4 * ((v + 1) % 1), 0, 0, TAU), rgba('#f2f9ff', a));
  }
}
/**
 * walk 0..1 = your way along the road · voice 0..1 = the ring of your voice flies over it · face 0..1 = the screen follows · receiver = the left hand holds one, sunk = px it has gone down for it · take 0..1 = the right hand catches · shut 0..1 · you 0..1 · hands 0..1 = they come out of the middle to the edges · without = −1 or 1: that hand is not there, 0 = neither
 */
export function betweenHands(ctx, t, { walk = 0.2, voice = null, face = null, receiver: tele = false, sunk = 0, take = 0, shut = 0, you = 1, shade = you, hands = 1, without = null } = {}) {
  ctx.drawImage(art('s4a country', W, H, (q) => {
    form(q, all(), '#cfe0ff', sh(960, -200, 960, 300, '#a3c0f8', 0.7), orb(960, 330, 900, '#fff4d2', 1));
    orb(960, 316, 92, '#ffffff', 1)(q);
    // three ranges, the sun behind them
    const range = (seed, base, high, tone) => { const r = prng(seed); const pts = [[-60, 1140]]; for (let x = -60; x <= 1990; x += 128) pts.push([x + 40 * r(), base - high * (0.25 + 0.75 * r()) * (0.35 + Math.min(1, Math.abs(x - 960) / 620))]); pts.push([1990, 1140]); form(q, pts, tone[0], sh(960, base - high * 1.1, 960, base + 20, tone[1], 0.7), sh(960, base + 210, 960, base + 40, tone[2], 0.6)); return pts; };
    range(12, 560, 260, ['#adc0f5', '#e6eeff', '#cfdcff']);
    const near = range(17, 640, 270, ['#7f98e2', '#e9efff', '#b9c9fb']);
    for (let i = 2; i < near.length - 2; i++) { // snow on every peak, down its own two slopes
      const [before, top, after] = [near[i - 1], near[i], near[i + 1]];
      if (top[1] > before[1] || top[1] > after[1]) continue;
      const [l, m] = [pointBetween(top, before, 0.36), pointBetween(top, after, 0.36)];
      form(q, [top, m, pointBetween(l, m, 0.72).map((v, n) => v + 14 * n), pointBetween(l, m, 0.5).map((v, n) => v - 8 * n), pointBetween(l, m, 0.26).map((v, n) => v + 18 * n), l], '#ffffff', sh(top[0] + (top[0] < 960 ? -60 : 60), top[1] + 60, top[0], top[1] + 20, '#b9c9fb', 0.8));
    }
    form(q, meadow, '#9fc7b8', sh(960, 560, 960, 800, '#fdf3cf', 0.9), sh(960, 1140, 960, 860, '#4f8f97', 0.85));
    // a river runs through the middle towards us
    form(q, (c) => { c.moveTo(930, 616); c.bezierCurveTo(1010, 680, 830, 720, 900, 800); c.bezierCurveTo(970, 880, 760, 960, 700, 1140); c.lineTo(1240, 1140); c.bezierCurveTo(1180, 980, 1090, 900, 1040, 800); c.bezierCurveTo(990, 720, 1090, 680, 962, 616); }, '#7fb0ee', sh(960, 610, 960, 900, '#fffbe6', 0.95), sh(960, 1140, 960, 960, '#4a78cf', 0.8));
    const r = prng(23);
    for (let i = 0; i < 34; i++) { const [x, y] = [420 + 1080 * r(), 640 + 210 * r()]; if (Math.abs(x - 960) < 120) continue; const h = 26 + (y - 620) * 0.34; asOne(q, 0.35, (c) => form(c, [[x - h * 0.2, y], [x + h * 0.2, y], [x + (x - 960) * 0.16, y + h * 0.9]], '#2f6d7c')); fir(q, x, y, h, { tone: ['#4f9d8f', '#fff3cc', '#2b6b78'] }); }
    // the long road, with a bridge
    const road = Array.from({ length: 80 }, (_, i) => wayAcross(-0.86 + (2.72 * i) / 79)); // under both hands and on to the edges of the picture
    // where it meets the river: an arch of stone under it, its shade on the water, a rail on the far side
    const over = Array.from({ length: 13 }, (_, i) => wayAcross(0.445 + (0.18 * i) / 12));
    asOne(q, 0.4, (c) => form(c, limb([[950, 690], [1024, 712]], [16, 16]), '#2f5fb8'));
    form(q, [...over, ...[...over].reverse().map(([x, y], i) => [x, y + 9 + 19 * Math.abs(i / 6 - 1) ** 2.2])], '#b6a6c4', sh(940, 640, 960, 690, '#f1e3d6', 0.9), sh(1040, 720, 1000, 690, '#7f7fb4', 0.8));
    for (let i = 0; i <= 12; i += 3) form(q, limb([[over[i][0], over[i][1] - 5], [over[i][0], over[i][1] - 21]], [3, 3]), '#cdbccb');
    form(q, limb(over.map(([x, y]) => [x, y - 21]), over.map(() => 3.4)), '#e9dad4');
    form(q, [...road.map(([x, y, w]) => [x, y - 13 * w]), ...[...road].reverse().map(([x, y, w]) => [x, y + 13 * w])], '#f3e6d0', sh(960, 540, 960, 800, '#ffffff', 0.7));
  }), 0, 0);
  breathOfLand(ctx, t);
  const there = (side) => without !== 0 && without !== side;
  if (there(-1)) bigHand(ctx, t, -1, { hands, receiver: tele, sunk, shut });
  const showFace = () => { // thrown up by your hand, over the country and down behind the other one
    const [x, y] = [[330, 1330], [470, 250], [1180, 120], [1640, 846]].reduce((sum, [px, py], i) => { const k = [(1 - face) ** 3, 3 * face * (1 - face) ** 2, 3 * face ** 2 * (1 - face), face ** 3][i]; return [sum[0] + k * px, sum[1] + k * py]; }, [0, 0]);
    const k = 1 - 0.42 * s2(lin(0.72, 1, face));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.2 + 0.42 * face);
    ctx.scale(k, k);
    halo(ctx, 0, 0, 330, '#fff6dc', 0.8 * lin(0.22, 0.4, face) * (1 - lin(0.66, 0.8, face)));
    yourPicture(ctx, t);
    ctx.restore();
    const a = lin(0.2, 0.3, face) * (1 - lin(0.74, 0.86, face));
    if (a > 0) type(ctx, 'FACE', x, y - 146, { size: 92, font: 'serif', color: SNOW.ink, align: 'center', sp: 4, a });
  };
  const flying = face !== null && face > 0 && face < 1;
  if (flying && face > 0.6) showFace();
  if (shade > 0) { // you walk before your own hand and in behind the fingers of the other one
    const [x, y, k] = wayAcross(walk);
    const h = 104 * k;
    asOne(ctx, 0.5 * shade * (1 - lin(1, 1.08, walk)), (c) => form(c, limb([[x, y], [x + (x - 960) * 0.1, y + h * 0.7]], [9 * k, 6 * k]), '#1f4a66'));
    faded(ctx, you, () => personS(ctx, x, y + 2, h, { look: WHO.you.look, hair: 'short', ph: STEPS_ACROSS * walk, amp: 1, l: 0.7, r: 0.9, shade: 0.35 }));
  }
  if (there(1)) bigHand(ctx, t, 1, { hands, shut: Math.max(shut, 0.16 * take) });
  const fly = (u, high) => [mix(474, 1440, u), 620 - high * Math.sin(Math.PI * u) + 310 * (1 - u) ** 4 + 120 * u ** 4]; // out of the mouthpiece, down into the other hand
  if (voice !== null && voice > 0 && voice < 1) {
    const [x, y] = fly(voice, 330);
    const near = s2(lin(0, 0.12, voice)) * (1 - s2(lin(0.88, 1, voice)));
    halo(ctx, x, y, 210 * mix(0.3, 1, near), '#ffd08a', 0.9 * near);
    for (const [size, a] of [[64, 1], [96, 0.6], [130, 0.3]]) { const beat = size * mix(0.3, 1, near) * (1 + 0.08 * Math.sin(14 * t - size)); form(ctx, (c) => { c.ellipse(x, y, beat, beat * 0.92, 0, 0, TAU); c.moveTo(x + beat - 9, y); c.ellipse(x, y, beat - 9, beat * 0.92 - 9, 0, 0, TAU, true); }, rgba('#e98f3a', a * near)); }
    type(ctx, 'VOICE', x, y - 156, { size: 92, font: 'serif', color: SNOW.ink, align: 'center', sp: 4, a: lin(0.08, 0.18, voice) * (1 - lin(0.8, 0.9, voice)) });
  }
  if (flying && face <= 0.6) showFace();
}

// ── 4.35: a house without a door ───────────────────────────────────────────────────────────────────
/** where its chimney can be held */
export const CHIMNEY = [1044, 214];
export function theHouse(ctx, t, someone) {
  // two walls and the roof, seen a little from above
  const [a, b, c1] = [[690, 742], [1090, 812], [1300, 706]];
  const up = 330;
  form(ctx, [a, b, [b[0], b[1] - up], [a[0], a[1] - up]], '#fdfcf8', sh(640, 400, 1000, 640, '#ffffff', 1), sh(1100, 860, 900, 640, '#cdd6f8', 0.7));
  form(ctx, [b, c1, [c1[0], c1[1] - up], [1196, 300], [b[0], b[1] - up]], '#8fa2e4', sh(1310, 700, 1140, 560, '#b7c5f7', 0.6), sh(1090, 830, 1200, 640, '#6077cb', 0.7));
  for (let i = 1; i < 12; i++) { const h = (i * up) / 12; form(ctx, [[a[0], a[1] - h], [b[0], b[1] - h], [b[0], b[1] - h + 3], [a[0], a[1] - h + 3]], rgba('#aebdf0', 0.7)); form(ctx, [[b[0], b[1] - h], [c1[0], c1[1] - h], [c1[0], c1[1] - h + 3], [b[0], b[1] - h + 3]], rgba('#6b80d0', 0.6)); }
  form(ctx, [[a[0] - 40, a[1] - up + 14], [b[0] - 8, b[1] - up + 34], [1196, 268], [806, 206]], '#ffffff', sh(640, 260, 960, 420, '#fffdf4', 1), sh(1200, 480, 1040, 360, '#c3cff7', 0.7));
  form(ctx, [[b[0] - 8, b[1] - up + 34], [b[0] + 14, b[1] - up + 24], [1204, 282], [1328, c1[1] - up + 12], [1332, c1[1] - up - 8], [1196, 262]], '#d5defa');
  form(ctx, [[1000, 300], [1056, 310], [1056, 190], [1000, 182]], '#d9cfe6', sh(990, 0, 1040, 0, '#ffffff', 0.9)); form(ctx, [[1056, 310], [1088, 296], [1088, 178], [1056, 190]], '#8d8cc8');
  // the only window, on the sunny side
  form(ctx, [[794, 524], [978, 556], [978, 722], [794, 690]], '#ffffff', sh(990, 720, 860, 600, '#a9b9f2', 0.8));
  paneLight(ctx);
  if (someone > 0) within(ctx, PANE, (c) => faded(c, someone, () => chairBack(c, SITS.x, SITS.y, SITS.h, { t, kind: 'georgena', flat: SITS.tone })));
  paneBars(ctx);
}
/** Who sits in that window: feet, height standing, colour. PANE = its four corners, paneBars = the cross in it */
export const SITS = { x: 890, y: 958, h: 430, tone: '#3b3677' };
export const PANE = [[806, 540], [964, 568], [964, 706], [806, 676]];
export const paneLight = (ctx) => form(ctx, PANE, '#ffdc92', sh(780, 520, 900, 640, '#fff6d6', 0.9), sh(980, 720, 900, 640, '#f2ab62', 0.5));
export const paneBars = (ctx) => { form(ctx, [[882, 552], [890, 554], [890, 694], [882, 692]], '#ffffff'); form(ctx, [[806, 604], [964, 634], [964, 641], [806, 611]], '#ffffff'); };
/** way 0..1 = the path arrives and goes past · someone 0..1 = in the only window · small 0..1 = the walker on it */
export function houseWithoutDoor(ctx, t, { way = 1, someone = 1, walker = null, above = 0, body = true } = {}) {
  form(ctx, all(), '#e6edff', sh(-100, -100, 900, 600, '#fffdf0', 1), sh(1990, 1120, 1000, 500, '#a5b7f0', 0.95));
  const r = prng(15);
  for (let i = 0; i < 9; i++) { const y = 120 + i * 122; form(ctx, (c) => { c.moveTo(-60, y + 50 * r()); c.bezierCurveTo(500, y - 60 + 60 * r(), 1300, y + 110 * r(), 1990, y - 30 + 50 * r()); c.lineTo(1990, y + 34); c.bezierCurveTo(1300, y + 120, 500, y, -60, y + 70); }, null, sh(0, y - 40, 0, y + 80, '#b9c8f7', 0.32)); }
  // the path: up from the left, straight at the house, then round it
  const bends = [[-80, 1040], [260, 1000], [560, 900], [840, 862], [1120, 896], [1380, 800], [1620, 640], [2040, 560]];
  const path = (u) => {
    const f = clamp(u) * (bends.length - 1);
    const i = Math.min(bends.length - 2, Math.floor(f));
    const w = f - i;
    const g = (n) => bends[clamp(n, 0, bends.length - 1)];
    return [0, 1].map((k) => 0.5 * (2 * g(i)[k] + (g(i + 1)[k] - g(i - 1)[k]) * w + (2 * g(i - 1)[k] - 5 * g(i)[k] + 4 * g(i + 1)[k] - g(i + 2)[k]) * w * w + (3 * g(i)[k] - 3 * g(i + 1)[k] + g(i + 2)[k] - g(i - 1)[k]) * w ** 3));
  };
  const line = Array.from({ length: 81 }, (_, i) => path((i / 80) * way));
  const half = line.map(([, y]) => mix(13, 34, (y - 520) / 520));
  form(ctx, [...line.map(([x, y], i) => [x - half[i] * 0.4, y - half[i]]), ...line.map(([x, y], i) => [x + half[i] * 0.4, y + half[i]]).reverse()], '#b3a7cc', sh(300, 780, 700, 960, '#e4dcec', 0.8), sh(1990, 480, 1200, 860, '#8f8fd0', 0.6));
  // its shadow is longer than the house
  if (above !== null) asOne(ctx, 0.55 * (1 - 0.7 * clamp(above / 500)), (c) => { c.translate(above * 0.5, above * 0.22); form(c, [[690, 742], [1160, 812], [1990, 1130], [1990, 960], [1490, 600], [1300, 630]], '#5a6cc0'); });
  if (above !== null && body) placed(ctx, [0, -above], 1, [0, 0], () => theHouse(ctx, t, someone));
  if (walker !== null) { const [x, y] = path(walker); const h = 96; asOne(ctx, 0.5, (c) => form(c, limb([[x, y], [x + 110, y + 42]], [9, 6]), '#5a6cc0')); personS(ctx, x, y, h, { look: GUEST, hair: 'bun', ph: 12 * walker, amp: 1, l: 1, r: 0.3, shade: 0.4 }); }
}

// ── 4.36: Georgena at her window ───────────────────────────────────────────────────────────────────
/** Rain on a pane: long drops that run down. area = [x, y, w, h] */
function rain(ctx, t, [x, y, w, h], { n = 60, colour = '#ffffff', a = 0.6, seed = 2 } = {}) {
  const r = prng(seed);
  for (let i = 0; i < n; i++) {
    const [px, phase, speed, long] = [r(), r(), 0.7 + 0.8 * r(), 26 + 60 * r()];
    const v = (phase + t * speed * 0.9) % 1.15;
    ctx.fillStyle = rgba(colour, a * (0.4 + 0.6 * r()));
    ctx.beginPath();
    ctx.roundRect(x + px * w, y - long + v * h, 3, long, 1.5);
    ctx.fill();
  }
}
/** What she sees: a river with a bridge, wooded hills, rain. Also small, in the pictures from above */
export function riverView(c, t) {
  form(c, all(), '#cfdcf4', sh(960, -100, 960, 420, '#f4f6ff', 0.9));
  halo(c, 560, 240, 640, '#ffffff', 0.9);
  form(c, (q) => { q.moveTo(-60, 420); q.bezierCurveTo(300, 300, 640, 400, 960, 360); q.bezierCurveTo(1300, 320, 1600, 420, 1990, 330); q.lineTo(1990, 700); q.lineTo(-60, 700); }, '#a4b9e2', sh(960, 260, 960, 460, '#dfe9ff', 0.8));
  form(c, (q) => { q.moveTo(-60, 500); q.bezierCurveTo(400, 420, 700, 500, 1000, 470); q.bezierCurveTo(1400, 430, 1700, 500, 1990, 440); q.lineTo(1990, 760); q.lineTo(-60, 760); }, '#6f8fb8', sh(960, 380, 960, 540, '#b9cdee', 0.8));
  form(c, box(-60, 560, W + 120, 620), '#a9c4ec', sh(560, 520, 560, 900, '#f6f9ff', 1), sh(1990, 1100, 1200, 700, '#6b8fc9', 0.8));
  for (let i = 0; i < 9; i++) form(c, (q) => q.ellipse(300 + 170 * i + 40 * Math.sin(0.5 * t + i), 620 + ((i * 71) % 260), 120, 4, 0, 0, 7), rgba('#ffffff', 0.7));
  form(c, box(-60, 522, W + 120, 14), '#4a6394'); // bridge
  { // a small boat goes by
    const [x, y] = [330 + 46 * (t - 716), 664 + 3 * Math.sin(1.7 * t)];
    form(c, (q) => q.ellipse(x + 8, y + 26, 128, 7, 0, 0, 7), rgba('#4a6394', 0.45));
    form(c, (q) => { q.moveTo(x - 92, y - 8); q.lineTo(x + 100, y - 12); q.quadraticCurveTo(x + 86, y + 22, x + 58, y + 24); q.lineTo(x - 74, y + 24); q.closePath(); }, '#2f4a80', sh(x - 100, y - 10, x - 20, y, '#8fabe0', 0.7));
    form(c, box(x - 66, y - 46, 74, 38), '#e8edfb', sh(x + 30, 0, x - 20, 0, '#9fb3e2', 0.9)); form(c, box(x - 74, y - 54, 90, 9), '#2f4a80');
    for (const dx of [-54, -30, -6]) form(c, box(x + dx, y - 38, 15, 16), '#ffd98f');
  }
  for (let i = 0; i < 9; i++) { form(c, box(60 + i * 230, 440, 14, 150), '#4a6394', sh(50 + i * 230, 0, 80 + i * 230, 0, '#dbe6ff', 0.7)); form(c, limb([[67 + i * 230, 446], [182 + i * 230, 520], [297 + i * 230, 446]], [3, 3, 3]), '#4a6394'); }
}
/** dark 0..1 = everything below her shoulders lies in the shade · name 0..1 · chair as chairBack · only = 'room' without her or 'her' alone, flat = her outline in one colour */
export const AT_RIVER = { x: 1130, y: 1500, h: 1560 };
export function georgenasWindow(ctx, t, { name = 1, turn = 0, dark = 1, only = null, flat = null } = {}) {
  const G = AT_RIVER;
  if (only !== 'her') {
    within(ctx, all(), (c) => riverView(c, t));
    rain(ctx, t, [60, 40, 1800, 900], { n: 90 });
    // frame: tall panes, a deep sill
    for (const [x, w] of [[-40, 104], [640, 30], [1640, 30], [1872, 90]]) form(ctx, box(x, -40, w, 1160), '#8ea1d8', sh(x + w + 10, 0, x, 0, '#ffffff', 0.7));
    form(ctx, box(-40, -40, W + 80, 78), '#8ea1d8', sh(0, 50, 0, -20, '#ffffff', 0.5));
    form(ctx, box(-40, 880, W + 80, 300), '#5a6cb4', sh(560, 870, 560, 920, '#f2f5ff', 0.95), sh(960, 1120, 960, 940, '#27336f', 0.9));
    type(ctx, 'GEORGENA', 352, 214, { size: 106, font: 'serif', color: SNOW.ink, align: 'center', sp: 4, a: name });
    type(ctx, 'MORAN', 352, 322, { size: 106, font: 'serif', color: SNOW.ink, align: 'center', sp: 4, a: name });
  }
  if (only === 'room') return;
  chairBack(ctx, G.x, G.y, G.h, { t, kind: 'georgena', turn, nod: 0.05 * Math.sin(0.8 * t), away: 1 - 0.5 * Math.abs(turn), l: 1, r: 0.55, shade: 0.4, light: '#ffffff', flat });
  if (!flat) form(ctx, all(), null, sh(G.x, 1180, G.x + 40, 520, '#101a4c', 0.94 * dark), sh(G.x + 300, 1080, G.x + 260, 660, '#101a4c', 0.6 * dark));
}

// ── 4.37 to 4.39: the whole coast between her and her sisters ──────────────────────────────────────
/** The gate of the pole here: a real small door on its mast, so that somebody can climb in */
export const MUSEUM_POLE = { x: 1392, y: 902, h: 470, door: [1392, 654, 92] };
export const HER_PANE = [150, 96, 520, 330]; // x, y, w, h
const coastLine = (u) => [mix(980, 560, u) + 60 * Math.sin(u * 9) + 26 * Math.sin(u * 23), mix(-60, 1140, u)];
/** The thread from her window to the little door */
export const LONG_THREAD = { from: [448, 368], to: [1366, 650], more: { slack: 0.1, sway: 9 } };
/** The two who steer it from there: Georgena with her ruffled grey hair, her wife with the brown bob. They are of light like everybody at the controls, but they wear jumpers, and one knows them again */
const OF_LIGHT = {
  georgena: { jumper: '#ffc474', trousers: '#9a5730', shoe: '#5c2f1c', hair: '#dccbb4' },
  wife: { jumper: '#ef9445', trousers: '#7b4227', shoe: '#4c2617', hair: '#7a4526' },
};
function ofLight(c, who, x, y, h, options) {
  const wear = OF_LIGHT[who];
  const o = { glasses: 0, knit: 1, ...options, wear };
  const { head: { x: hx, y: hy, r } } = pilotAt(x, y, h, o);
  const at = (points) => points.map(([px, py]) => [hx + px * r, hy + py * r]);
  if (who === 'wife') form(c, (q) => blob(q, at([[-0.84, 0.96], [-1.04, 0.2], [-0.92, -0.66], [0, -1.14], [0.92, -0.66], [1.04, 0.2], [0.84, 0.96], [0, 0.7]]), { k: 0.7 }), wear.hair, sh(hx - 1.2 * r, hy, hx - 0.4 * r, hy, '#ffcf8a', 0.7));
  else for (const [a, long] of [[-3.0, 1.12], [-2.72, 1.24], [-2.4, 1.2], [-2.08, 1.32], [-1.76, 1.22], [-1.46, 1.34], [-1.14, 1.22], [-0.8, 1.26], [-0.46, 1.2], [-0.16, 1.12]]) form(c, limb(at([[0.5 * Math.cos(a), 0.5 * Math.sin(a) - 0.05], [0.8 * Math.cos(a), 0.86 * Math.sin(a) - 0.05], [0.86 * long * Math.cos(a - 0.12), long * Math.sin(a - 0.12) - 0.03]]), [0.3 * r, 0.24 * r, 0.03 * r]), wear.hair);
  pilot(c, x, y, h, o);
}
/** The thin pole and the real little door on its mast, open, with whoever steers it. P = { x, y, h } · look = options of pole() · door = options of chestDoor() */
const DOOR_AT = [(902 - 654) / 470, 92 / 470]; // its middle over the floor and its width, in shares of h
export const doorOf = ({ x, y, h }) => [x, y - DOOR_AT[0] * h, DOOR_AT[1] * h];
export function steeredPole(ctx, P, look, door) {
  pole(ctx, P.x, P.y, P.h, { ground: 0, tag: null, ...look });
  chestDoor(ctx, ...doorOf(P), { hinge: 'right', ...door });
}
/** What stands behind the little door: inside 0..1 = Georgena is in it, both 0..1 = her wife climbs in beside her · beat −1..1 = her fist goes up and down as the gripper does · lost, glad 0..1 = how they take it */
const inTheDoor = (t, { inside = 1, both = 1, beat = 0, plays = 0, lost = 0, glad = 0 } = {}) => (c, { w, h }) => {
  form(c, box(-w, -h * 1.2, 2 * w, h * 1.4), '#ffe0a0', sh(-w, 0, w * 0.4, -h * 0.5, '#f5a94e', 0.7));
  const fist = { nod: -0.05, turn: 0.35, right: { at: [150, -720 + 150 * beat, 170], fingers: [0.1, -0.5, 1], palm: [-1, 0, 0], elbow: [1, 0.9, -0.4], hand: 'fist' } };
  const hang = { bow: 0.2, nod: 0.9 };
  const poseOf = (own) => { const usual = plays > 0 ? { mix: ['steer', own, plays] } : 'steer'; const sad = lost > 0 ? { mix: [usual, hang, lost] } : usual; return glad > 0 ? { mix: [sad, 'wave', glad] } : sad; };
  if (inside > 0) ofLight(c, 'georgena', -0.22 * w * both, 0, h * 0.8, { t, pose: poseOf(fist), yaw: 10 });
  if (both > 0) ofLight(c, 'wife', mix(0.9 * w, 0.24 * w, s2(both)), 0, h * 0.76, { t: t + 1, pose: both < 1 ? 'walk' : poseOf('steer'), yaw: both < 1 ? -90 : -10, ph: both * 2, amp: 1 });
};
/** The pole as it stands between the sisters. wave 0..1 = it waves · door = { open, inside, both } */
export const museumPole = (t, { wave = 0, inside = 0, open = 0, both = 0 } = {}) => {
  const wild = wave * Math.sin(17 * t);
  return {
    P: { x: MUSEUM_POLE.x, y: MUSEUM_POLE.y, h: MUSEUM_POLE.h },
    look: { t, yaw: 62, lift: 0.62 + 0.3 * wave + 0.12 * wild, out: 0.12 + 0.2 * wave, grip: 0.2 + 0.4 * wild, twist: 0.5, look: -40 + 24 * wild, lean: 0.035 * wild, light: 0.4 + 0.5 * inside, lamp: inside > 0.4 ? SHELL_LIGHT : undefined, shine: 0.7, tone: { l: 1, r: 0.4, shade: 0.35, light: '#fff3d2' } },
    door: { open, light: Math.max(inside, 0.2), inside: inTheDoor(t, { inside, both }) },
    shadow: { colour: '#6c6fb4', long: 0.22, skew: 0.9, a: 0.5 },
  };
};
/**
 * somebodyHere(ctx, x, y, h, options): one of the two sisters, half turned. She bends, shifts her weight, reaches for things and steps. Same units and same coat as personF.
 * yaw = degrees her body turns to the right of the picture · face = degrees her head turns, nod −1..1 = up, tilt = radians her head leans to the right
 * bow = radians from the hip, to the right of the picture · hips = [x, y] her weight · feet = [left, right], each [x, y over the ground]
 * left, right = the arms as they lie in the picture: { at: [x, y] of the palm, upright units, turn = radians of the fingers, thumb, bend = side of the elbow, size = 0 in the pocket }
 * warm = { at: [x, y] in the picture, r, a }: a second light, it falls on everything of her that is near it */
function somebodyHere(ctx, x, y, h, { t = 0, look, hair, yaw = 0, face = yaw, nod = 0, tilt = 0, bow = 0, hips = [0, 0], feet = [[-46, 0], [46, 0]], left, right, l = 1, r = 0.35, shade = 0.4, warm = null } = {}) {
  const k = h / 1000;
  const turned = (yaw * Math.PI) / 180;
  const [across, ahead] = [Math.cos(turned), Math.sin(turned)];
  const seen = seenFrom(turned);
  const near = yaw >= 0 ? -1 : 1; // the side of the picture on which the arm and the leg lie that are closer to us
  const [coat, coatLit, coatDark] = look.coat;
  const lit = (...steps) => shading(look, ...steps);
  const light = { l, r };
  const paint = (q) => scaled(q, x, y, k, (c) => {
    const drop = hips[1] - breath(t);
    // legs: the far one first
    for (const side of [-near, near]) {
      const [fx, up] = feet[side < 0 ? 0 : 1];
      const hip = [hips[0] + side * 46 * across, -470 + drop * 0.5];
      const ankle = [fx - 5 * ahead, -42 - up];
      const long = Math.max(422, Math.hypot(ankle[0] - hip[0], ankle[1] - hip[1] - 8) + 0.8); // a leg that carries her is straight
      const knee = joint([hip[0], hip[1] + 8], ankle, 0.504 * long, 0.496 * long, ahead < 0 ? -1 : 1);
      const base = side === near || look.flat ? look : { ...look, legs: [mixHex(look.legs[0], look.legs[2], 0.6 * Math.abs(ahead)), look.legs[1], look.legs[2]] };
      const bones = [hip, knee, ankle];
      legShape(c, base, bones, [60, 46, 31], { dark: [0, -360, 0, -170] });
      const [out, in_] = [Math.min(knee[0], ankle[0]), Math.max(knee[0], ankle[0])];
      form(c, limb(bones, [60, 46, 31]), null, ...lit(sh(out - 48, 0, out - 24, 0, look.legs[1], 0.7 * l), sh(in_ + 48, 0, in_ + 24, 0, look.legs[1], 0.5 * r)));
      const way = ahead < 0 ? -1 : 1;
      const shoe = even(shoeFront(0, 0), 48);
      const sideShoe = even(SHOE_SIDE.map(([px, py, corner]) => [px * way, py - 4, corner]), 48);
      const outline = morph(sideShoe, shoe, s2(lin(0.95, 0.1, Math.abs(ahead))));
      form(c, outline.map(([px, py]) => [px + fx, py - up]), look.shoe, ...lit(sh(fx - 38, 0, fx - 16, 0, coatLit, 0.5 * l), sh(fx + 44, 0, fx + 22, 0, coatLit, 0.5 * r)));
    }
    c.translate(hips[0], drop);
    const cloth = { t, l, r, shade };
    const [skirt, torso] = halves(coatCut());
    const arm = (side) => {
      const way = side < 0 ? left : right;
      const close = side === near;
      // where her hand is, seen from her bent body
      const [dx, dy] = [way.at[0] - hips[0], way.at[1] - drop - HIP];
      const palm = [dx * Math.cos(bow) + dy * Math.sin(bow), HIP + dy * Math.cos(bow) - dx * Math.sin(bow)];
      const turn = (way.turn ?? Math.PI / 2) - bow;
      const wrist = [palm[0] - 25 * Math.cos(turn), palm[1] - 25 * Math.sin(turn)];
      const shoulder = [side * 96 * across + (close ? -6 : 10) * ahead, -764 - 12 * lin(-640, -900, wrist[1])];
      const reach = Math.max(1, Math.hypot(wrist[0] - shoulder[0], wrist[1] - shoulder[1]) / 282); // a stretched arm brings its shoulder along
      const elbow = joint(shoulder, wrist, 150 * reach, 134 * reach, way.bend ?? -side);
      const outline = limb([shoulder, elbow, wrist], close ? [49, 46, 31] : [45, 41, 30]);
      const xs = outline.map(([px]) => px);
      const [from, to] = [Math.min(...xs), Math.max(...xs)];
      const size = way.size ?? 1;
      const showHand = () => { if (size > 0.02) handShape(c, look, palm[0], palm[1], turn, l > r ? -1 : 1, 1.08 * size, way.thumb ?? 1); };
      if (!close) showHand();
      if (close && !look.flat) within(c, (q) => { blob(q, seen.outline(torso)); blob(q, seen.outline(skirt)); }, () => shadowOn(c, limb([shoulder, elbow, wrist].map(([px, py]) => [px + 9, py + 13]), [51, 48, 34]), coatDark, 0.55)); // its shadow on her coat
      form(c, outline, close ? coat : mixHex(coatDark, coat, 0.55), ...lit(
        side < 0 ? sh(to + 24, -640, to - 76, -650, coatDark, shade * 0.9) : sh(from - 24, -640, from + 76, -650, coatDark, shade * 0.9),
        sh(from - 4, 0, from + (close ? 40 : 30), 0, coatLit, l * (close ? 1 : 0.6)), sh(to + 4, 0, to - 34, 0, coatLit, r)));
      if (close) showHand();
    };
    const upper = (draw) => { c.save(); c.translate(0, HIP); c.rotate(bow); c.translate(0, -HIP); draw(); c.restore(); };
    upper(() => arm(-near));
    coatBody(c, look, seen, skirt, { ...cloth, l: 0, r: 0 });
    const edges = seen.outline(skirt).map(([px]) => px); // its light: as wide as on a coat of one piece
    const chest = sliceAt(coatCut(), -640);
    const inward = mix(8, 32, seen.sideways);
    form(c, seen.outline(skirt).map(([px, py]) => [px * 0.985, py - 3]), null, ...lit(sh(Math.min(...edges) - 4, -560, seen.edge(chest, -1)[0] + inward, -560, coatLit, l), sh(Math.max(...edges) + 4, -560, seen.edge(chest, 1)[0] - inward, -560, coatLit, r)));
    upper(() => {
      hoodBehind(c, look, seen, light);
      coatBody(c, look, seen, torso, { ...cloth, hem: false });
      if (!look.flat) { // the zip goes on over the hip
        c.save(); c.globalAlpha *= 0.8; c.strokeStyle = coatDark; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath();
        blob(c, [-800, -690, -560, HIP].map((py) => seen.on(sliceAt(coatCut(), py), 0.06)), { close: false });
        c.stroke(); c.restore();
      }
      arm(near);
      neckline(c, look, seen);
      c.save();
      c.translate(12 * ahead, -922);
      c.rotate(tilt - 0.35 * bow + 0.012 * Math.sin(0.8 * t));
      headF(c, look, hair, face / 90, nod, light);
      c.restore();
      collar(c, look, seen, light);
    });
  });
  if (!warm || warm.a <= 0.01) { paint(ctx); return; }
  onOnePage(ctx, 1, paint, (c) => { // the light from the little door stays on her, it does not fall past her
    c.globalCompositeOperation = 'source-atop';
    orb(...warm.at, warm.r, SHELL_LIGHT, warm.a, 1.7)(c);
  });
}
/** Two poses of somebodyHere, u 0..1 from one to the other */
const poseMix = (a, b, u) => (typeof b === 'number' ? mix(a ?? b, b, u) : Array.isArray(b) ? b.map((v, i) => poseMix(a[i], v, u)) : Object.fromEntries(Object.keys(b).map((key) => [key, poseMix(a[key], b[key], u)])));
/** Both feet on a way of `far` units in n steps: [left, right] as somebodyHere wants them, seen from the body that goes along */
const stepping = (feet, far, n, u) => {
  const first = far < 0 ? 0 : 1; // the foot on the side she goes to starts
  return feet.map(([x, up], side) => {
    const turns = [0, 1, 2, 3, 4, 5].filter((i) => i < n && i % 2 === (side === first ? 0 : 1));
    const gone = turns.reduce((sum, i) => sum + s2(lin(i / n, (i + 1) / n, u)), 0) / turns.length;
    const lift = turns.reduce((sum, i) => sum + Math.sin(Math.PI * lin(i / n, (i + 1) / n, u)), 0);
    return [x + far * (gone - s2(u)), up + 26 * lift];
  });
};
/**
 * The two sisters beside the robot, as [x, y, h, who, options of somebodyHere].
 * they = { north = they look up to where she lives, comes = they see her come down the thread, bend = the elder one leans down to the little door, a hand on its mast, step = the younger one comes closer,
 * touch = she lays a hand on its screen as on a shoulder, free = both let go of it, wave = she waves back } , each 0..1 · pole = its P and look, apart = px each of them has stepped aside, out of `way` */
function sistersNow(t, they, { P, look }, apart = 0, way = 190) {
  const { north = 0, comes = 0, bend = 0, step = 0, touch = 0, free: gone = 0, wave = 0 } = they;
  const free = s2(gone);
  const at = poleAt(P.x, P.y, P.h, look);
  const go = apart / way;
  const idle = (speed, late) => Math.sin(speed * t + late);
  const down = Math.PI / 2;
  // the elder one: a hand in her pocket, then down to the door
  const one = { x: 1188 - apart, y: 896, h: 500 };
  const inOne = ([px, py]) => [(px - one.x) / 0.5, (py - one.y) / 0.5];
  const oneStands = {
    yaw: 34, face: 26 + 22 * idle(0.62, 0.4), nod: 0.08 * idle(0.9, 1), tilt: 0.03 * idle(0.7, 2), bow: 0.015 * idle(0.62, 0), hips: [-9 + 8 * idle(0.62, -0.6), 3], feet: [[-40, 0], [58, 0]],
    left: { at: [-62, -446], turn: 1.1, size: 0, thumb: 1, bend: 1 }, right: { at: [112 + 3 * idle(0.62, 0), -448], turn: down + 0.05, size: 1, thumb: 1, bend: -1 },
  };
  const oneBends = {
    yaw: 58, face: 74 + 5 * idle(1.1, 0), nod: -0.35 + 0.16 * idle(2.3, 0.4), tilt: 0.1 + 0.03 * idle(1.1, 1), bow: 0.47 + 0.012 * idle(1.3, 0), hips: [-40, 8], feet: [[-58, 0], [66, 0]],
    left: { at: [46, -352], turn: 1.25, size: 1, thumb: 1, bend: 1 }, right: { at: inOne([P.x - 6, P.y - 0.80 * P.h]), turn: -0.5, size: 1, thumb: -1, bend: -1 },
  };
  const oneGlad = {
    yaw: 46, face: 66 + 8 * idle(2.1, 0), nod: 0.05 + 0.2 * idle(5.2, 0), tilt: -0.05, bow: 0.1 + 0.015 * idle(5.2, 0.6), hips: [-14, 3], feet: [[-50, 0], [62, 0]],
    left: { at: [52, -690], turn: -0.55, size: 1, thumb: -1, bend: 1 }, right: { at: [98, -452], turn: down, size: 1, thumb: 1, bend: -1 },
  };
  const first = poseMix(poseMix(oneStands, oneBends, bend), oneGlad, free);
  first.face = mix(mix(first.face, -52, north), mix(-60, 66, s2(lin(0, 0.4, bend))), comes * (1 - s2(lin(0.5, 1, bend))) * (1 - free)); // she follows her with her head, from behind her shoulder to the door
  first.nod = mix(first.nod, 0.35, north);
  first.nod = mix(first.nod, 0.1, comes * (1 - bend) * (1 - free));
  // the younger one: both hands at her front, a step, a hand on its shoulder, and she waves back
  const from = 1628;
  const close = 1576;
  const two = { x: mix(mix(from, close, s2(step)), 1646, free) + apart, y: 896, h: 480 };
  const inTwo = ([px, py]) => [(px - two.x) / 0.48, (py - two.y) / 0.48];
  const twoStands = {
    yaw: -36, face: -24 + 20 * idle(0.55, 2.4), nod: 0.08 * idle(0.8, 0), tilt: 0.03 * idle(0.6, 0), bow: 0.015 * idle(0.55, 1), hips: [8 + 8 * idle(0.55, 1.4), 3], feet: [[-56, 0], [42, 0]],
    left: { at: [-112, -452], turn: down, size: 1, thumb: 1, bend: 1 }, right: { at: [-16, -640], turn: 3.5, size: 1, thumb: 1, bend: -1 },
  };
  const [sx, sy] = at.screen;
  const twoTouches = {
    yaw: -46, face: -66 + 5 * idle(0.9, 0), nod: -0.18 + 0.1 * idle(1.7, 1), tilt: -0.13 + 0.02 * idle(1.1, 0), bow: -0.14 + 0.01 * idle(1.2, 0), hips: [14, 4], feet: [[-60, 0], [46, 0]],
    left: { at: inTwo([sx + 41, sy - 12]), turn: Math.PI + 0.35, size: 1, thumb: 1, bend: 1 }, right: { at: [88, -446], turn: down + 0.1, size: 1, thumb: 1, bend: -1 },
  };
  const swing = Math.sin(9 * t);
  const twoWaves = {
    yaw: -34, face: -58, nod: 0.05 + 0.08 * swing, tilt: -0.08, bow: 0.05, hips: [6, 3], feet: [[-56, 0], [44, 0]],
    left: { at: [-96, -452], turn: down, size: 1, thumb: 1, bend: 1 }, right: { at: [176 + 16 * swing, -872 + 4 * swing], turn: -down + 0.3 * swing, size: 1, thumb: -1, bend: -1 },
  };
  const second = poseMix(poseMix(twoStands, twoTouches, touch), twoWaves, free);
  second.right = poseMix(second.right, twoWaves.right, wave * (1 - free));
  second.face = mix(mix(second.face, -74, north), -62, comes * (1 - touch) * (1 - free));
  second.nod = mix(second.nod, 0.35, north * (1 - touch));
  second.feet = free > 0 ? stepping(second.feet, (1646 - close) / 0.48, 2, gone) : stepping(second.feet, (close - from) / 0.48, 2, step);
  if (go > 0) { first.feet = stepping(first.feet, -way / 0.5, 4, go); second.feet = stepping(second.feet, way / 0.48, 4, go); }
  return [[one, WHO.sisterOne, first], [two, WHO.sisterTwo, second]];
}
/**
 * run 0..1 = the amber figure on the thread, null = not there · inside 0..1 = it stands in the open door · both 0..1 = a second one climbs in beside it · wave 0..1 · wife 0..1 = she sits beside Georgena
 * grown 0..1 = the thread · names = [portland, san francisco]
 * they = what the sisters do, see sistersNow
 * spare 0..1 = the shadows of the sisters leave out the place of the shadow that somebody else draws for the pole: two of them would be darker than one
 * part = 'back' without the sisters and the pole, 'front' only them · robot false = the pole, its shadow and its thread are drawn by somebody else */
export function theCoast(ctx, t, { run = null, inside = 0, open = 0, both = 0, wave = 0, wife = 0, grown = 0, names = [1, 1], sisters = 1, they = {}, apart = 0, pulse = null, part = null, robot = true, spare = 0 } = {}) {
  const P0 = MUSEUM_POLE;
  const shade = '#6c6fb4';
  const thePole = museumPole(t, { wave, inside, open, both });
  const crowd = sisters > 0 ? sistersNow(t, they, thePole, apart) : [];
  if (part !== 'front') {
    theLand(ctx, t, { wife, names });
    asOne(ctx, 0.5, (c) => { // the shadows do what they do
      const lay = (x, y, draw) => { c.save(); c.translate(x, y); c.transform(1, 0, -0.9, -0.22, 0, 0); draw(c); c.restore(); };
      for (const [{ x, y, h }, who, o] of crowd) lay(x, y, (q) => somebodyHere(q, 0, 0, h, { ...o, t, look: flatLook(shade), hair: who.hair }));
      if (robot) lay(P0.x, P0.y, (q) => pole(q, 0, 0, P0.h, { ...thePole.look, tint: shade, ground: 0 }));
      else if (spare > 0) { c.save(); c.globalCompositeOperation = 'destination-out'; onOnePage(c, spare, (z) => { z.save(); z.translate(P0.x, P0.y); z.transform(1, 0, -0.9, -0.22, 0, 0); pole(z, 0, 0, P0.h, { ...thePole.look, tint: shade, ground: 0 }); z.restore(); }); c.restore(); }
    });
    // the thread comes round behind her sister to the little door
    const L = LONG_THREAD;
    if (grown > 0 && robot) thread(ctx, L.from, L.to, { ...L.more, t, grown, width: 4, pulse, glow: 1 });
    if (run !== null) {
      const at = threadAt(L.from, L.to, clamp(run), { ...L.more, t });
      const [x, y] = Array.isArray(at) ? at : [at.x, at.y];
      const h = 124 * s2(lin(0, 0.07, run));
      halo(ctx, x, y - h * 0.5, 130, '#ffb866', 0.8 * lin(0, 0.07, run));
      if (h > 4) ofLight(ctx, 'georgena', x, y + 4, h, { t, yaw: 90, pose: 'walk', ph: 4.6 * run, amp: 1 });
    }
  }
  if (part === 'back') return;
  if (robot) steeredPole(ctx, thePole.P, thePole.look, thePole.door);
  const warm = { at: [P0.door[0], P0.door[1] - 20], r: 262, a: 0.9 * s2(open) * (0.45 + 0.55 * inside) * (1 - clamp(apart / 60)) };
  for (const [{ x, y, h }, who, o] of crowd) somebodyHere(ctx, x, y, h, { ...o, t: t + (who === WHO.sisterTwo ? 1.7 : 0), look: who.look, hair: who.hair, l: 1, r: 0.35, shade: 0.35, warm });
}
/** Sea and land, her room in the north, the museum in the south */
function theLand(ctx, t, { wife, names }) {
  // sea left, land right, one strip of daylight between
  form(ctx, all(), '#5f8fdc', sh(-100, 1100, 500, 500, '#3a62bd', 0.9), closed(900, 200, 300, 500, mixHex('#5f8fdc', '#a9d0fa', 0.8)));
  const shore = Array.from({ length: 41 }, (_, i) => coastLine(i / 40));
  for (const [off, a] of [[-74, 0.35], [-46, 0.55], [-22, 0.9]]) form(ctx, [...shore.map(([x, y]) => [x + off + (7 - 0.12 * off) * Math.sin(1.2 * t + y * 0.02) + off * 0.35 * Math.sin(0.9 * t + 0.6), y]), [2000, 1140], [2000, -60]], rgba('#ffffff', a));
  ctx.drawImage(art('s4a coast land', W, H, (q) => {
    form(q, [...shore, [2000, 1140], [2000, -60]], '#bcd8b4', sh(700, 1000, 1300, 500, '#fff3cf', 0.95), sh(1500, -120, 1200, 420, '#6f9cae', 0.85));
    form(q, [...shore.map(([x, y]) => [x - 4, y]), ...[...shore].reverse().map(([x, y]) => [x + 34, y])], '#fbeccb', sh(500, 900, 900, 300, '#ffffff', 0.7));
    const r = prng(91);
    for (let i = 0; i < 40; i++) { // forest in the north, dry hills in the south
      const u = r();
      const [cx, cy] = coastLine(u);
      const x = cx + 90 + r() * 900;
      if (cy > 480 && x > 900) continue;
      if (cy < 460) fir(q, x, cy + 40, 54, { tone: ['#4c8f8c', '#dff3dc', '#2a5d74'] });
      else form(q, (c) => { c.moveTo(x - 60, cy); c.quadraticCurveTo(x, cy - 58, x + 60, cy); c.closePath(); }, '#d9cf9a', sh(x - 60, cy - 50, x + 10, cy - 10, '#fff6d8', 0.9), sh(x + 60, cy, x + 10, cy - 20, '#9db08a', 0.8));
    }
  }), 0, 0);
  for (let i = 0; i < 6; i++) { // gulls glide down the coast
    const u = ((t * 0.05 + i * 0.173) % 1.2) - 0.1;
    const [x, y] = [coastLine(u)[0] + 60 + 120 * Math.sin(i * 5), coastLine(u)[1]];
    const [flap, w] = [6 * Math.sin(6 * t + 2 * i) * (Math.sin(0.9 * t + i) > 0 ? 1 : 0.2), 26 + 5 * (i % 3)];
    for (const [dx, dy, colour] of [[34, 46, rgba('#274a6e', 0.35)], [0, 0, '#ffffff']]) form(ctx, limb([[x - w + dx, y - 5 - flap + dy], [x - w * 0.45 + dx, y - 12 + dy], [x + dx, y + dy], [x + w * 0.45 + dx, y - 12 + dy], [x + w + dx, y - 5 - flap + dy]], [1.5, 4, 5, 4, 1.5]), colour);
  }
  // her room in the north, cut open, under its own rain
  const [px, py, pw, ph] = HER_PANE;
  asOne(ctx, 0.4, (c) => form(c, [[px + pw + 20, py + 10], [px + pw + 96, py + 70], [px + pw + 96, py + ph + 100], [px + 80, py + ph + 100], [px, py + ph + 20]], '#274a8e'));
  form(ctx, rr(px - 22, py - 22, pw + 44, ph + 44, 10), '#eef2ff', sh(px + pw + 40, py + ph, px + 200, py + 100, '#9fb0ea', 0.8));
  within(ctx, box(px, py, pw, ph), (c) => {
    const small = (pw / W) * 1.02; // exactly the picture we come from
    c.save(); c.translate(px + pw / 2 - small * (W / 2), py + ph / 2 - small * (H / 2)); c.scale(small, small); withUnit(small, () => riverView(c, t)); c.restore();
    form(c, box(px, py - 4, pw, 28), '#8ea1d8', sh(0, py + 30, 0, py, '#ffffff', 0.5));
    rain(c, t, [px, py, pw, ph], { n: 34, a: 0.8 });
    for (const x of [655, 1655]) { const at = px + pw / 2 + small * (x - W / 2); form(c, box(at - 5, py, 10, ph * 0.93), '#c6d0f2', sh(at + 8, 0, at - 6, 0, '#ffffff', 0.8)); } // the frame of her window, as in the picture before: behind the two of them
    const near = s2(wife);
    const [gx, gy, gh] = [px + pw / 2 + small * (AT_RIVER.x - W / 2) - 106 * near, py + ph / 2 + small * (AT_RIVER.y - H / 2) + 42 * near, small * AT_RIVER.h + 38 * near];
    chairBack(c, gx, gy, gh, { t, kind: 'georgena', turn: 0.2 * s2(wife), l: 1, r: 0.7, shade: 0.5 });
    if (wife > 0) { const wx = mix(px + pw + 120, px + 356, s2(wife)); personF(c, wx, gy + 4, 470, { t, back: 1, sit: 1, away: 0.9, turn: -0.3, look: WHO.wife.look, hair: 'bob', arms: 'down', l: 1, r: 0.6, shade: 0.5 }); }
    form(c, box(px, py + ph - 26, pw, 40), '#7488cc');
  });
  type(ctx, 'PORTLAND', px + pw / 2, py + ph + 116, { size: 84, font: 'serif', color: '#ffffff', align: 'center', sp: 4, a: names[0] });
  // the museum in the south: broad steps, a tall gate, sun from the left
  ctx.drawImage(art('s4a museum', W, H, (q) => {
    asOne(q, 0.42, (c) => form(c, [[1990, 300], [2100, 340], [2100, 1100], [1300, 1100], [1300, 1000]], '#3f6a7c'));
    form(q, box(1130, 356, 800, 520), '#f7f1e6', sh(1080, 300, 1500, 640, '#fffef6', 1), sh(1960, 900, 1700, 560, '#b5b3e0', 0.8));
    form(q, [[1096, 362], [1540, 196], [1990, 362]], '#fdfaf2', sh(1080, 260, 1460, 330, '#ffffff', 1), sh(1990, 380, 1640, 300, '#b0b2e2', 0.8));
    form(q, box(1096, 356, 900, 26), '#cfcdea');
    form(q, (c) => { c.moveTo(1420, 876); c.lineTo(1420, 560); c.arc(1540, 560, 120, Math.PI, 0); c.lineTo(1660, 876); c.closePath(); }, '#3f61b8', sh(1660, 880, 1500, 600, '#1f3a86', 0.9), sh(1400, 440, 1500, 620, '#9fc4ff', 0.7)); // the tall gate, blue light in it
    for (const x of [1170, 1300, 1720, 1850]) form(q, box(x, 384, 62, 492), '#ffffff', sh(x + 76, 0, x + 20, 0, '#aeb2e4', 0.95));
    for (let i = 0; i < 7; i++) form(q, box(1100 - i * 44, 876 + i * 30, 900 + i * 44, 32), i % 2 ? '#ece6e4' : '#fbf6ec', sh(1060 - i * 44, 0, 1500, 0, '#ffffff', 0.9), sh(0, 910 + i * 30, 0, 890 + i * 30, '#b5b3dc', 0.5));
  }), 0, 0);
  type(ctx, 'SAN FRANCISCO', 1540, 332, { size: 66, font: 'serif', color: SNOW.ink, align: 'center', sp: 2, a: names[1] });
}

// ── 4.40 to 4.42: the aquarium, high as a cathedral ────────────────────────────────────────────────
/** A diver, 1000 units from mask to fins, floating upright, origin at the belt, looks left at us sideways. sign = pose of the hand · hold 0..1 = the arm is out to the glass · beat = shakes */
function diver(c, t, { sign = POSE.fist, shake = 0, kick = 0 } = {}) {
  const suit = ['#26337c', '#9ff0ee', '#0c1446'];
  const lit = (x0, y0, x1, y1, a = 0.85) => sh(x0, y0, x1, y1, suit[1], a);
  for (const s of [1, -1]) { // legs and fins, paddling
    const w = 34 * Math.sin(3.4 * t + (s > 0 ? 0 : 2.6)) + kick * 60 * s;
    form(c, limb([[s * 44, 20], [s * 58 + w * 0.4, 240], [s * 62 + w, 430]], [74, 58, 38]), suit[0], lit(-130, 100, 10, 200));
    form(c, (q) => blob(q, [[s * 62 + w - 34, 420], [s * 62 + w + 34, 420], [s * 80 + 1.5 * w + 72, 660], [s * 74 + 1.5 * w, 640], [s * 70 + 1.5 * w - 62, 664]], { k: 0.5 }), '#e8c05a', sh(-100 + w, 460, 60 + w, 580, '#fff6d8', 0.9), sh(140 + w, 680, 60 + w, 560, '#8a6b8c', 0.8));
  }
  form(c, rr(60, -330, 104, 330, 48), '#8ea2ea', sh(50, -300, 130, -200, '#eaf4ff', 0.9), sh(180, 0, 100, -160, '#35449a', 0.8)); // tank
  form(c, (q) => blob(q, [[-96, -330], [-20, -366], [80, -336], [104, -180], [84, 40], [-84, 44], [-110, -160]], { k: 0.8 }), suit[0], lit(-150, -300, -10, -200), sh(130, 40, 20, -120, suit[2], 0.8));
  form(c, box(-92, 6, 180, 26), '#e8c05a');
  form(c, limb([[-70, -286], [-96, -100], [-60, 40]], [44, 38, 30]), suit[0], lit(-150, -200, -70, -160)); // the resting arm
  form(c, dot(-10, -440, 92), suit[0], lit(-130, -500, 0, -440), sh(100, -370, 10, -430, suit[2], 0.8));
  form(c, rr(-104, -486, 104, 74, 24), '#e8c05a'); form(c, rr(-94, -476, 84, 54, 18), '#bff3f5', sh(-100, -490, -40, -430, '#ffffff', 0.9), sh(0, -420, -50, -450, '#4a9ac0', 0.7));
  form(c, limb([[-70, -396], [-30, -350], [70, -340], [110, -300]], [13, 11, 10, 10]), '#141c55');
  form(c, dot(-78, -396, 20), '#c9d6f8');
  const [hx, hy] = [-440, -96 - 64 * shake]; // down on the beat, together with the gripper
  form(c, limb([[-70, -290], [-240, -150 - 20 * shake], [hx + 60, hy + 4]], [52, 44, 34]), suit[0], lit(-300, -320, -200, -210), sh(-200, -110, -220, -190, suit[2], 0.8));
  within(c, box(-900, -700, 900 + hx + 96, 1400), () => hand(c, hx - 30, hy, 250, { look: { ...WHO.sisterOne.look, coat: suit }, side: 'left', pose: sign, yaw: 150, roll: -84, l: 1, r: 0.4, shade: 0.3 }));
  form(c, limb([[hx + 84, hy - 34], [hx + 80, hy + 44]], [13, 13]), '#e8c05a', sh(hx + 60, hy - 50, hx + 86, hy, '#fff6d8', 0.9)); // the cuff
}
/** Bubbles that rise from (x, y). n of them, spread px */
function bubbles(ctx, t, x, y, { n = 40, spread = 100, high = 700, size = 14, seed = 5, a = 0.9 } = {}) {
  const r = prng(seed);
  for (let i = 0; i < n; i++) {
    const [dx, phase, s, speed] = [r() - 0.5, r(), r(), 0.25 + 0.35 * r()];
    const age = (phase + t * speed) % 1;
    const px = x + dx * spread * (0.4 + age) + 14 * Math.sin(3 * t + 9 * phase);
    const py = y - high * age;
    const rad = size * (0.3 + s) * (0.6 + 0.6 * age);
    const fade = a * Math.min(1, age * 8) * (1 - age ** 3);
    ctx.fillStyle = rgba('#d9fbff', 0.35 * fade);
    ctx.strokeStyle = rgba('#ffffff', fade);
    ctx.lineWidth = Math.max(1.2, rad * 0.14);
    ctx.beginPath(); ctx.arc(px, py, rad, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = rgba('#ffffff', fade);
    ctx.beginPath(); ctx.arc(px - rad * 0.35, py - rad * 0.35, rad * 0.22, 0, 7); ctx.fill();
  }
}
/** The water behind the glass with its light from above. Used again behind the mirror images. swarm = px the fish swim lower */
export function blueWall(ctx, t, { fish = 1, floor = 938, swarm = 0 } = {}) {
  form(ctx, all(), '#3d86d6', sh(960, -160, 960, 560, '#c9f3fb', 1), sh(960, 1140, 960, 560, '#143a8c', 0.95), sh(-120, 500, 420, 500, '#1f55b0', 0.6), sh(2040, 500, 1500, 500, '#1f55b0', 0.6));
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 6; i++) { // shafts of light, all from the same hole in the roof of water
    const sway = 34 * Math.sin(0.35 * t + i * 1.7);
    const x = 420 + i * 220;
    const low = 960 + (x - 960) * 2.1 + sway;
    const wide = 46 + 26 * ((i * 5) % 3);
    form(ctx, [[x - wide * 0.4, -40], [x + wide * 0.4, -40], [low + wide * 2, 1000], [low - wide * 2, 1000]], null, sh(x, -60, low, 940, '#bdf0ff', 0.55));
  }
  ctx.restore();
  // weed as high as towers, cropped by both edges
  const r = prng(8);
  for (let i = 0; i < 13; i++) {
    const left = i % 2 === 0;
    const x = left ? 330 * r() - 40 : 1980 - 330 * r();
    const high = 560 + 460 * r();
    const pts = Array.from({ length: 6 }, (_, n) => [x + (26 + 9 * n) * Math.sin(0.8 * t + i + n * 0.9) * (n / 5), floor + 20 - (high * n) / 5]);
    form(ctx, limb(pts, [22, 26, 24, 20, 14, 6]), ['#1c6a86', '#1f7f7c', '#195a94'][i % 3], sh(x + (left ? 60 : -60), 0, x, 0, '#8ff0d8', 0.7));
  }
  if (fish <= 0) return;
  for (let i = 0; i < 26; i++) { // one swarm turns through the light
    const a = 0.32 * t + i * 0.21;
    const [x, y] = [960 + (500 + 60 * Math.sin(i)) * Math.cos(a), 300 + swarm + 130 * Math.sin(a) + 34 * Math.sin(i * 2.4)];
    fishAt(ctx, x, y, 15 + 6 * Math.sin(i * 7), clamp(-Math.sin(a) * 5, -1, 1), clamp(0.5 - 1.6 * Math.sin(a)));
  }
}
/** One fish, s = half its length. way −1..1 = where it swims to, in between it turns and is short · lit 0..1 = the light from above is on it */
function fishAt(ctx, x, y, s, way, lit) {
  const w = Math.abs(way) < 0.16 ? 0.16 * (way < 0 ? -1 : 1) : way;
  form(ctx, (c) => { c.moveTo(x + w * s * 1.6, y); c.quadraticCurveTo(x, y - s * 0.9, x - w * s * 1.2, y); c.lineTo(x - w * s * 2.1, y - s * 0.7); c.lineTo(x - w * s * 2.1, y + s * 0.7); c.lineTo(x - w * s * 1.2, y); c.quadraticCurveTo(x, y + s * 0.9, x + w * s * 1.6, y); }, mixHex('#1f56a8', '#eafcff', Math.round(lit * 10) / 10));
}
export const TANK_CLOSE = { zoom: 3.1, from: [926, 762], at: [926, 545] };
/** near 0..1 → how the hall before the glass lies in the picture: { z, at } = its scale, and where its point TANK_CLOSE.from is */
export const tankView = (near) => { const N = TANK_CLOSE; const z = N.zoom ** near; return { z, at: pointBetween(N.from, N.at, (z - 1) / (N.zoom - 1)) }; };
/** The pole before the glass, with the two in it */
export const tankPole = (t, { shake = 0, grip = 1, droop = 0, leave = 0, plays = 0, glad = 0 } = {}) => ({
  P: { x: 806, y: 972 + 420 * s2(leave), h: 236 },
  look: { t, yaw: 84, lift: 0.92 + 0.07 * shake - 0.12 * droop, out: 0.34, grip, twist: 0, droop, look: -30, nod: -0.7 * droop, lean: 0, light: 0.8, lamp: SHELL_LIGHT, shine: 0.8, tone: { l: 0.35, r: 1, shade: 0.45, light: '#c9f6ff' } },
  door: { open: 0.92, light: 1, inside: inTheDoor(t, { beat: Math.min(1.6, -shake), plays, lost: droop * (1 - glad), glad }) },
  shadow: { colour: '#0c1240', long: 0.34, skew: -0.1, a: 0.6 },
});
/** The thread from Portland to the little door: it comes in from the left. P = where the pole stands */
export const tankThread = (P) => ({ from: [-90, 742], to: [doorOf(P)[0] - 0.28 * doorOf(P)[2], doorOf(P)[1] - 0.05 * doorOf(P)[2]], more: { slack: 0.07, sway: 7 }, width: 2.1 });

/** drop 0..1 = the diver comes down · near 0..1 = the camera goes in · shake = −1..1 the common beat · signs: robot −1 flat … 1 closed, diver = a POSE · droop 0..1 = the gripper hangs its head · flip 0..1 · applause 0..1 · leave 0..1 = both go
 * plays, glad 0..1 = what the two in the pole do · pulse = lights that run along the thread · robot false = the pole, its shadow and its thread are drawn by somebody else */
export function aquarium(ctx, t, { drop = 1, near = 0, shake = 0, grip = 1, sign = POSE.fist, droop = 0, flip = 0, applause = 0, leave = 0, plays = 0, glad = 0, pulse = null, robot = true } = {}) {
  const N = TANK_CLOSE;
  const { z, at } = tankView(near);
  const far = z ** 0.42; // the water lies far behind the diver: it grows less when the camera goes in, its light and its fish stay in the picture
  placed(ctx, [N.from[0], at[1] + (938 - N.from[1]) * z], far, [N.from[0], 938], (c) => blueWall(c, t, { swarm: 110 * near }));
  placed(ctx, at, z, N.from, (c) => {
    const [x, y, h] = [1080 + 300 * leave, mix(-160, 772, s2(drop)) - 1100 * leave, 250];
    if (applause > 0) bubbles(c, t, 1010, 860, { n: Math.round(190 * applause), spread: 900, high: 900, size: 15, a: Math.min(1, applause * 2), seed: 31 });
    const turned = 0.06 * Math.sin(1.3 * t) + TAU * flip;
    const by = y - 90 * Math.sin(Math.PI * flip);
    bubbles(c, t, x - 24 * Math.cos(turned) + 120 * Math.sin(turned), by - 24 * Math.sin(turned) - 120 * Math.cos(turned), { n: 16, spread: 60, high: 420, size: 9 }); // from his mouth, wherever that is
    scaled(c, x, by, h / 1000, (q) => diver(q, t, { sign, shake, kick: Math.sin(Math.PI * flip) }), turned);
    // the glass has a frame; the hall in front of it is dark, blue light lies on its floor
    form(c, box(-200, 938, W + 400, 400), '#17225e', sh(960, 920, 960, 1040, '#6fb4ee', 0.95));
    form(c, box(-200, 926, W + 400, 16), '#0f1748');
    for (const px of [452, 1468]) form(c, box(px - 9, -200, 18, 1130), rgba('#173a86', 0.75), sh(px - 16, 0, px, 0, '#c9f3fb', 0.6));
    for (const [px, wide, a] of [[1024, 118, 0.13], [1176, 30, 0.1]]) form(c, [[px, -200], [px + wide, -200], [px + wide - 452, 926], [px - 452, 926]], rgba('#eafaff', a)); // the pane between him and them
    if (!robot) return;
    const { P, look, door, shadow } = tankPole(t, { shake, grip, droop, leave, plays, glad });
    const T = tankThread(P);
    thread(c, T.from, T.to, { ...T.more, t, width: T.width, pulse, glow: 1 });
    cast(c, P.x, P.y, shadow, (q) => pole(q, 0, 0, P.h, { yaw: 88, tint: shadow.colour, lift: 0.7, out: 0.3 }));
    steeredPole(c, P, look, door);
  });
}
const SHELL_LIGHT = '#ffc46b'; // a person is inside

// ── 4.43 to 4.46: the mirror image ─────────────────────────────────────────────────────────────────
export const MIRROR = [720, 250, 480]; // the clip opens from here: her head and shoulders in the glass
/**
 * The hall before the glass, in metres. We look over the shoulders of the three: the mirror shows everybody as far behind the glass as he stands before it, so he is smaller there, nearer to the middle and,
 * because the camera is above their heads, higher. near = metres the camera goes in; her face in the glass stays where the clip opens. real(x, tall), image(x, tall) → feet and height on the screen, sill = the lower edge of the glass
 */
const HALL = { one: -0.62, her: 0.3, two: 1.16, up: 2.5 }; // where the three stand, how high the camera is
const hall = (near) => {
  const [F, before, behind] = [1500, 2.45 - near, 4.2 - near];
  const [vx, vy] = [960 - (F * HALL.her) / behind, 402 - (F * (HALL.up - 1.335)) / behind];
  const at = (z) => (x, tall) => ({ x: vx + (F * x) / z, y: vy + (F * HALL.up) / z, h: (F * tall) / z });
  return { real: at(before), image: at(behind), sill: vy + (F * (HALL.up - 0.386)) / ((before + behind) / 2) };
};
const IN_BLUE = { // the two before the glass: dark, their edges lit by the water
  one: dress(['#1c2668', '#a9ecff', '#0a1040'], 'light', { hair: '#6b6a96' }),
  two: dress(['#37296f', '#a9ecff', '#160f3c'], 'light', { hair: '#7f6b5c' }),
};
/** Georgena in her high chair as her sisters see her, units of the body (1000 = h), the ground at 0. flat = [colour of the chair, her colour] of a silhouette */
function chairFront(c, { t = 0, flat = null, l = 1, r = 1, nod = 0 } = {}) {
  const { look, hair } = WHO.georgena;
  const C = CHAIR.georgena;
  const [warm, cold, dark] = ['#ffdf9c', '#c8dcff', '#141d42'];
  const [chair, she] = flat ?? [];
  const paint = (path, base, ...steps) => form(c, path, chair ?? base, ...(flat ? [] : steps));
  const both = (draw) => { for (const s of [-1, 1]) draw(s, s < 0 ? l : r); };
  const [top, rest] = [C.back - C.lift, -438];
  both((s, a) => paint(rr(s * 196 - 27, -2 * C.wheel, 54, 2 * C.wheel, 24), '#1a1f52', sh(s * 236, 0, s * 194, 0, warm, 0.6 * a), sh(0, 0, 0, -C.wheel, '#090c2a', 0.8)));
  paint(rr(-88, top - 104, 176, 74, 34), C.cushion[0], sh(96, 0, 58, 0, warm, 0.9 * r), sh(-96, 0, -58, 0, warm, 0.8 * l));
  paint((q) => blob(q, [[-122, top + 14], [0, top - 10], [122, top + 14], [150, top + 120], [146, -360], [-146, -360], [-150, top + 120]], { k: 0.7 }), C.cushion[0], sh(162, 0, 106, 0, warm, 0.95 * r), sh(-162, 0, -106, 0, warm, 0.85 * l));
  paint(rr(-132, -330, 264, 220, 40), C.base[0], sh(0, -340, 0, -240, cold, 0.4), sh(0, -110, 0, -230, C.base[2], 0.9));
  paint(rr(-128, -58, 256, 26, 11), C.base[0], sh(0, -62, 0, -40, cold, 0.8));
  personF(c, 0, -C.lift, 1000, { t, sit: 1, nod, look: flat ? flatLook(she) : look, hair, arms: 'none', l, r, shade: 0.35 });
  c.save();
  c.translate(0, -C.lift - 922 + 214 - breath(t) - 10 * nod);
  c.rotate(0.012 * Math.sin(t * 0.8));
  tousledFront(she)(c);
  c.restore();
  const [coat, lit, deep] = flat ? [she] : look.coat;
  both((s, a) => { // her arms lie on the rests, their front ends to us
    paint(rr(s * 172 - 15, rest + 8, 30, 210, 10), C.base[0], sh(s * 194, 0, s * 164, 0, warm, 0.6 * a));
    paint(rr(s * 172 - 40, rest - 4, 80, 42, 18), C.cushion[0], sh(0, rest - 10, 0, rest + 16, cold, 0.7), sh(0, rest + 44, 0, rest + 14, dark, 0.8));
    form(c, limb([[s * 96, -650], [s * 160, -520], [s * 170, rest - 26]], [47, 47, 38]), coat, ...(flat ? [] : [sh(s * 60, 0, s * 146, 0, deep, 0.75), sh(s * 226, 0, s * 176, 0, lit, a)]));
    form(c, (q) => blob(q, [[s * 142, rest - 14], [s * 158, rest - 34], [s * 184, rest - 34], [s * 202, rest - 12], [s * 198, rest + 20], [s * 172, rest + 27], [s * 146, rest + 18]], { k: 0.8 }), flat ? she : look.skin[0], ...(flat ? [] : [sh(s * 214, rest, s * 176, rest, look.skin[1], 0.9 * a), sh(0, rest + 40, 0, rest + 8, look.skin[2], 0.6)]));
    if (!flat) for (const f of [-1, 0, 1]) form(c, limb([[s * 172 + f * 14, rest - 4], [s * 172 + f * 14, rest + 21]], [1.7, 1.7]), look.skin[2]);
  });
}
/**
 * What the glass shows in the middle: machine, porto, her 0..1 = a cool machine · rain and a window in Portland, before it somebody who sits · Georgena, sharp and warm. All 0 = no more than somebody, unclear
 * clear 0..1 = the bubbles have gone · rise 0..1 = the three come up in front of us · wall 0..1 = the water behind the glass · near = metres the camera has gone in · turn 0..1 = the sisters look at her
 */
export function inTheGlass(ctx, t, { machine = 0, porto = 0, her = 0, clear = 1, rise = 1, wall = 1, near = 0, turn = 0 } = {}) {
  const S = hall(near);
  const there = lin(0.4, 1, rise);
  faded(ctx, wall, (c) => placed(c, [960, 402], (S.sill - 402) / 536, [960, 402], (q) => blueWall(q, t, { swarm: -120 })));
  if (clear < 1) bubbles(ctx, t, 960, 1000, { n: Math.round(170 * (1 - clear)), spread: 1500, high: 1100, size: 22, seed: 31, a: (1 - clear) * lin(0, 0.35, rise) });
  const [one, two, mid] = [S.image(HALL.one, 1.66), S.image(HALL.two, 1.62), S.image(HALL.her, 1.66)];
  const toFloor = (c) => { // the images get lost towards the ground, without grain
    const g = c.createLinearGradient(0, mid.y - 0.42 * mid.h, 0, mid.y + 6);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.86)');
    c.globalCompositeOperation = 'destination-out';
    c.fillStyle = g; c.fillRect(-60, -60, W + 120, H + 120);
  };
  const at = (c, draw) => scaled(c, mid.x, mid.y, mid.h / 1000, draw);
  const rainy = porto * (1 - her);
  if (rainy > 0) { // her window far away shines through, and it rains in the picture
    const [w, h] = [580, 600];
    const [x, y] = [mid.x - w / 2, mid.y - 1.08 * mid.h];
    onOnePage(ctx, rainy, (c) => {
      within(c, box(x, y, w, h), (q) => {
        q.save(); q.translate(x - 90, y - 40); q.scale(0.42, 0.56); withUnit(0.48, () => riverView(q, t)); q.restore();
        rain(q, t, [x, y, w, h], { n: 90, a: 0.95 });
        for (const px of [0.16, 0.84]) form(q, box(x + px * w - 7, y - 10, 14, h + 20), '#f4f8ff', sh(x + px * w + 10, 0, x + px * w - 6, 0, '#a9bbec', 0.8));
        form(q, box(x - 10, y + 0.14 * h, w + 20, 13), '#f4f8ff');
      });
    }, (c) => { // soft on all four sides
      c.globalCompositeOperation = 'destination-in';
      for (const [x1, y1] of [[1, 0], [0, 1]]) {
        const g = c.createLinearGradient(x, y, x + x1 * w, y + y1 * h);
        for (const [k, a] of [[0, 0], [0.2, 1], [y1 ? 0.62 : 0.8, 1], [1, 0]]) g.addColorStop(k, `rgba(0,0,0,${a})`);
        c.fillStyle = g; c.fillRect(-60, -60, W + 120, H + 120);
      }
    });
  }
  if (her > 0) { orb(mid.x, mid.y - 0.66 * mid.h, 0.95 * mid.h, '#ffe0a0', 0.62 * her)(ctx); halo(ctx, mid.x, mid.y - 0.74 * mid.h, 0.62 * mid.h, '#ffeec4', 0.8 * her); }
  // the images of the sisters: the light in the water shines through them
  const looks = 0.35 + 0.4 * turn;
  onOnePage(ctx, 0.76 * there, (c) => {
    personF(c, one.x, one.y, one.h, { t, look: WHO.sisterOne.look, hair: 'bob', turn: looks, l: 0.4, r: 1, shade: 0.3 });
    personF(c, two.x, two.y, two.h, { t: t + 2, look: WHO.sisterTwo.look, hair: 'short', turn: -looks, l: 1, r: 0.4, shade: 0.3 });
  }, toFloor);
  const unclear = there * (1 - Math.max(machine, porto, her));
  if (unclear > 0) { // somebody stands there, more is not to be seen
    const [w, h] = [760, 1240];
    const page = art('s4a mirror unclear', w, h, (c) => { c.translate(w / 2, h - 140); chairFront(c, { flat: ['#9fd0f0', '#d6f1fb'] }); });
    const wave = (y) => (1.5 - 0.5 * clear) * (22 * Math.sin(0.019 * y + 2.6 * t) + 13 * Math.sin(0.047 * y - 3.7 * t)); // the water goes over the glass in waves, the outline never holds still
    onOnePage(ctx, 0.78 * unclear, (c) => at(c, (q) => { for (let y = 0; y < h; y += 5) q.drawImage(page, 0, y, w, 6, wave(y) - w / 2, 140 - h + y, w, 6); }), toFloor);
  }
  if (machine * (1 - porto) > 0) {
    const on = machine * (1 - porto);
    const P0 = S.image(HALL.her, 1.41);
    halo(ctx, P0.x, P0.y - 0.86 * P0.h, 340, SOFTWARE.lit, 0.8 * on);
    onOnePage(ctx, on, (c) => {
      pole(c, P0.x, P0.y, P0.h, { t, yaw: 12, lift: 0.62, out: 0.34, light: 1, shine: 1, tone: { l: 1, r: 1, shade: 0.2, light: '#e2ffff' }, ground: 0, tag: null });
      c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(96,230,248,0.6)'; c.fillRect(-60, -60, W + 120, H + 120);
    }, toFloor);
    halo(ctx, P0.x, P0.y - 0.93 * P0.h, 130, SOFTWARE.lit, 0.45 * on);
  }
  const sits = Math.max(porto, her);
  if (sits > 0) onOnePage(ctx, sits, (c) => {
    if (her < 1) at(c, (q) => chairFront(q, { t, flat: ['#5f86c6', '#24417f'] }));
    if (her > 0) faded(c, her, () => at(c, (q) => chairFront(q, { t, nod: 0.1 * her })));
  }, toFloor);
  if (rainy > 0) rain(ctx, t + 0.4, [mid.x - 0.2 * mid.h, mid.y - 0.95 * mid.h, 0.4 * mid.h, 0.8 * mid.h], { n: 34, a: 0.8 * rainy, seed: 9 }); // it runs through her as well
  // the hall, dark, with the three from behind
  faded(ctx, wall, () => { form(ctx, box(-60, S.sill + 12, W + 120, 400), '#10184c', sh(960, S.sill - 6, 960, S.sill + 96, '#5fa3e4', 0.95)); form(ctx, box(-60, S.sill, W + 120, 16), '#0b1140'); });
  const under = 760 * (1 - rise);
  for (const [who, x, tall, hair, way] of [['one', HALL.one, 1.66, 'bob', 1], ['two', HALL.two, 1.62, 'short', -1]]) {
    const p = S.real(x, tall);
    personF(ctx, p.x, p.y + under, p.h, { t: t + (way < 0 ? 2 : 0), back: 1, away: 1 - 0.3 * turn, turn: way * (0.25 + 0.6 * turn), look: IN_BLUE[who], hair, arms: 'down', l: way > 0 ? 0.35 : 1, r: way > 0 ? 1 : 0.35, shade: 0.9 });
  }
  const p = S.real(HALL.her, 1.41);
  pole(ctx, p.x, p.y + under, p.h, { t, yaw: 176, lift: 0.7, out: 0.3, light: 0.6, lamp: SHELL_LIGHT, shine: 0.6, tone: { l: 0.9, r: 0.7, shade: 0.75, light: '#c9f6ff' }, ground: 0, tag: null });
}

/** The strip on the back wall as it stands on the screen: [x, y, w, h] */
export const BACK_STRIP = [ROOM.left, BAND[0], ROOM.right - ROOM.left, BAND[1] - BAND[0]];
/** Place and radius of picture 0 on the left wall */
export const FIRST_STOP = (() => { const p = onPlan(0.5); return [p.x, p.y, 40 * p.k * 0.84 * 1.1]; })();
