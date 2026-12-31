// Everything that part 4a (4.01 to 4.47) shows and that does not come from a library: Brenda and Brian in the snow, Georgena at the museum.
import {
  art, bk, blob, canvas, clamp, dress, flatLook, form, H, halo, limb, lin, mix, mixHex, orb, personF, personS, prng, rgba, s2, scaled, sh, soft, stage, trace, type, W, withUnit,
} from '../../../../bausatz/index.mjs';
import { aim, hand, handAt, handPath, mixPose, POSE } from './hands.mjs';
import { towel } from './hands_cloth.mjs';
import { darkness } from './hook2_parts.mjs';
import { SOFTWARE, WHO } from './look.mjs';
import { chestDoor, pilot, pole, thread, threadAt } from './robot.mjs';

const TAU = 2 * Math.PI;
export const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
// small outlines: a rounded rectangle, a dot, a line of one width, a ring
export const rr = (x, y, w, h, k = 6) => (q) => q.roundRect(x, y, w, h, k);
const dot = (x, y, r) => (q) => q.arc(x, y, r, 0, 7);
const stroke = (points, w) => limb(points, points.map(() => w));
const ring = (x, y, r, w) => (q) => { q.moveTo(x + r, y); q.arc(x, y, r, 0, TAU); q.moveTo(x + r - w, y); q.arc(x, y, r - w, 0, TAU, true); };
const all = () => box(-40, -40, W + 80, H + 80);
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
export function chairBack(ctx, x, y, h, { kind = 'brenda', who = WHO[kind], roll = 0, turn = 0, nod = 0, away = 1, flat = null, wear = kind === 'georgena' ? tousled(flat) : null, scarf = null, t = 0, l = 1, r = 1, shade = 0.55, light = '#fff6da', person = true } = {}) {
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
      for (const side of [-1, 1]) arm({ side });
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
      paint(rr(-13, top - 60, 26, 100, 8), C.base);
      paint(rr(-78, top - 98, 156, 68, 30), C.cushion, edge(-1, 90, 40), edge(1, 90, 40), (lit) => sh(0, top - 104, 0, top - 68, lit, 0.5));
    } else {
      for (const side of [-1, 1]) paint(rr(side * 104 - 14, top - 8, 28, 40, 12), ['#141a44', '#9fb0f0', '#0a0e30'], edge(side, 120, 98, 0.8));
    }
    // the small rear wheels are nearest to us
    for (const side of [-1, 1]) paint(rr(side * 118 - 17, -2 * C.caster, 34, 2 * C.caster, 15), ['#1a1f52', '#dfe6ff', '#090c2a'], edge(side, 140, 112, 0.7), (lit, dark) => sh(0, 4, 0, -C.caster, dark, 0.8));
  });
}
/** Georgena's short grey hair from behind, a little ruffled: wear for chairBack() */
export const tousled = (flat = null) => (c) => {
  form(c, (q) => blob(q, [[-52, 2], [-70, -14], [-66, -34], [-74, -52], [-62, -78], [-40, -98], [-8, -106], [6, -114], [18, -105], [46, -94], [64, -74], [73, -48], [67, -32], [71, -12], [54, 2], [0, -4]], { k: 0.9 }), flat ?? '#8b859c', ...(flat ? [] : [sh(-84, -96, -20, -56, '#f4f2fb', 0.9), sh(88, 6, 26, -40, '#4d486d', 0.8)]));
  if (flat) return;
  form(c, (q) => blob(q, [[14, -106], [-12, -102], [-46, -78], [-64, -44], [-58, -12], [-40, -24], [-30, -8], [-14, -30], [-4, -62]], { k: 0.8 }), '#a29cb4', sh(-70, -96, -24, -52, '#f7f5fc', 0.9), sh(6, 0, -26, -44, '#7d7793', 0.8)); // falls to the left of the parting
  form(c, (q) => blob(q, [[16, -106], [42, -88], [60, -56], [62, -18], [46, -30], [34, -8], [22, -36], [14, -70]], { k: 0.8 }), '#7a7492', sh(8, -104, 34, -60, '#cfcadf', 0.7), sh(76, -4, 36, -40, '#4d486d', 0.8));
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
/** Lays a figure on the ground as its own shadow: (x, y) = its feet, long = length per height, skew = to the right per height. draw(c) paints it flat with its feet at 0, 0 */
const cast = (ctx, x, y, { long = 0.5, skew = 0, a = 0.5 }, draw) => {
  asOne(ctx, a, (c) => {
    c.translate(x, y);
    c.transform(1, 0, -skew, -long, 0, 0);
    draw(c);
  });
};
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
  put(-3, -4, '#6f86cf', 0.9);
  put(0, 0, '#8ea4e6', 1);
  put(4, 5, '#a9bbf1', 0.9);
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
  form(ctx, box(-40, floor - 26, W + 80, 26), '#c5cff5', sh(960, 0, 200, 0, '#fff3d8', 0.7), sh(960, 0, 1720, 0, '#fff3d8', 0.7));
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
const dawnTo = (u) => mixHex(mixHex('#ffe3c2', '#fffdf4', Math.round(clamp(u * 2.4) * 16) / 16), '#c9b6ee', Math.round(clamp(u * 2.4 - 1.35) * 16) / 16);
/** One paper helper: a figure cut from card, arms a little open, feet at 0, 0, 100 high */
const cutOut = (c, colour, ...steps) => form(c, (q) => {
  q.moveTo(-15, 0); q.lineTo(-17, -46); q.lineTo(-31, -38); q.quadraticCurveTo(-37, -44, -31, -51); q.lineTo(-13, -72); q.quadraticCurveTo(-6, -76, -5, -78);
  q.arc(0, -88, 12, 2.2, 7.22); q.quadraticCurveTo(6, -76, 13, -72); q.lineTo(31, -51); q.quadraticCurveTo(37, -44, 31, -38); q.lineTo(17, -46); q.lineTo(15, 0); q.lineTo(4, 0); q.lineTo(0, -30); q.lineTo(-4, 0); q.closePath();
}, colour, ...steps);
/** Which of the 112 keep standing in 4.05, spread over the days as it happens */
export const KEPT = (() => {
  const r = prng(77);
  const order = Array.from({ length: DAYS * PER_DAY }, (_, i) => [r(), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
  return new Set(order.slice(0, 20));
})();
/** The upright sheet on the screen: [x, y, w, h] */
export const sheetRect = (S) => { const k = S.k(3.02); const [x, y] = S.pt(-1.55, 0, 3.02); return [x, y - k * 1.12, k * 1.52, k * 1.12]; };
/** Where helper i stands: [x, y of the feet, scale] */
export const helperAt = (S, i) => { const X = (i % PER_DAY - (PER_DAY - 1) / 2) * 0.176; const Z = 0.45 + (DAYS - 1 - Math.floor(i / PER_DAY)) * 0.36; return [...S.fl(X, Z), (S.k(Z) * 0.24) / 100]; };
/**
 * The sill. S = the camera (stage) · risen(i) 0..1 = helper i has unfolded · fallen(i) 0..1 = it lies down again · night 0..1 = every row has the light of its hour · people 0..1 = the two in front of it · taken = the helper that has left, left 1..0 = its shadow goes too
 */
export function paperHours(ctx, t, S, { risen = () => 1, fallen = () => 0, hours = 0, sheet: paper = 1, night = 0, title = 'ON PAPER', titled = 1, written = 1, swing = 0, people = 1, taken = -1, left = 0 } = {}) {
  const place = (i) => [(i % PER_DAY - (PER_DAY - 1) / 2) * 0.176, 0.45 + (DAYS - 1 - Math.floor(i / PER_DAY)) * 0.36];
  // outside, out of focus, the sun stands low
  form(ctx, all(), '#cfe0ff', sh(960, -300, 960, 260, '#a9c5fa', 0.6), orb(1360, 210, 900, '#fff6dc', 1));
  orb(1360, 210, 120, '#ffffff', 1)(ctx);
  ctx.drawImage(soft('s4a sill view', W, 420, (c) => {
    form(c, (q) => { q.moveTo(0, 210); q.bezierCurveTo(500, 120, 900, 190, 1200, 180); q.bezierCurveTo(1500, 150, 1700, 190, 1920, 170); q.lineTo(1920, 420); q.lineTo(0, 420); }, '#dbe5fd');
    for (let i = 0; i < 18; i++) fir(c, 40 + i * 110, 220 + 10 * Math.sin(i * 3), 90 + 40 * Math.sin(i * 5), { tone: ['#9db2ec', '#fffdf4', '#7f96dc'] });
  }, 26, 3), 0, S.fl(0, 4)[1] - 330, W, 420);
  // the window bar behind the sill
  const far = S.fl(0, 3.3)[1];
  form(ctx, box(-40, far - 26, W + 80, 30), '#b9c7f4', sh(1360, 0, 400, 0, '#fffaf0', 0.9));
  // the sill itself
  form(ctx, box(-40, far, W + 80, H - far + 60), '#eef1fd', sh(1360, far - 10, 1100, far + 460, '#fffdf4', 1), sh(-100, 1120, 760, 640, '#b9c6f3', 0.75), sh(1960, 1120, 1500, 760, '#b9c6f3', 0.6));
  const sun = [1.6, 1.5, 6.4];
  // the sheet with their number stands upright at the back
  if (paper > 0) {
    const [x0, y0] = S.pt(-1.55, 0, 3.02);
    const k = S.k(3.02);
    const [w, h] = [k * 1.52, k * 1.12 * paper];
    asOne(ctx, 0.5, (c) => { const [a, b, d, e] = [S.fl(-1.55, 3), S.fl(-0.03, 3), S.fl(-0.75, 1.5), S.fl(-2.7, 1.5)]; form(c, [a, b, pointBetween(b, d, paper), pointBetween(a, e, paper)], '#8296dc'); });
    ctx.save();
    ctx.translate(x0, y0);
    ctx.transform(1, 0, 0.03 + swing, 1, 0, 0);
    form(ctx, [[0, 0], [0, -h], [w, -h], [w, 0]], '#f7f3ea', sh(w * 1.1, -h * 0.9, w * 0.3, -h * 0.2, '#ffffff', 1), sh(-20, 0, w * 0.5, -h * 0.4, '#c5cdf0', 0.8));
    form(ctx, [[0, -h], [w, -h], [w, -h + 7], [0, -h + 7]], '#ffffff');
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
    const [a, b, c, d] = [S.fl(1.52, z0), S.fl(2.65, z0), S.fl(2.65, z1), S.fl(1.52, z1)];
    if (night > 0 && a[0] < W + 100) {
      form(ctx, [a, b, c, d], '#3a3f8c', sh(d[0] - 200, d[1] - 60, d[0] + 300, a[1], '#a99be6', 0.8), sh(b[0], b[1], a[0] + 300, a[1], '#1d2260', 0.8));
      const k = S.k(1.1);
      ctx.save();
      ctx.transform(1, 0, -0.1, 0.8, ...S.fl(1.86, 1.02));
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
      cutOut(c, '#7d92dc');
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
    const hue = mixHex('#fbfaff', dawnTo((i % PER_DAY) / (PER_DAY - 1)), Math.round(night * 16) / 16);
    ctx.save();
    ctx.translate(fx, fy);
    const angle = (1 - up) * Math.PI / 2; // folds backwards on its feet
    ctx.scale((k * 0.24) / 100, ((k * 0.24) / 100) * (Math.cos(angle) + Math.sin(angle) * 0.3));
    withUnit((k * 0.24) / 100, () => cutOut(ctx, up < 0.05 ? '#dfe5fa' : hue, sh(X > sun[0] ? -50 : 46, -104, X > sun[0] ? -8 : 4, -58, '#fffef8', 1), sh(X > sun[0] ? 40 : -40, 10, 4, -30, '#93a5e4', 0.9)));
    if (k > 420 && up > 0.6) type(ctx, '1', 0, -46, { size: 25, font: 'serif', color: SNOW.ink, align: 'center' });
    if (k > 1100 && up > 0.6) type(ctx, 'HOUR', 0, -37, { size: 8.2, font: 'sans', weight: 800, color: SNOW.ink, align: 'center' });
    ctx.restore();
  }
  // the two of them look down on it, close to the lens and out of focus
  for (const [side, make] of [[-1, (c) => { form(c, (q) => blob(q, [[250, 40], [330, 130], [336, 300], [250, 360], [130, 340], [120, 120]], { k: 0.8 }), '#7a5c3c', sh(420, 100, 280, 200, '#ffe2a8', 0.9)); form(c, (q) => blob(q, [[-60, 420], [130, 330], [300, 340], [420, 450], [470, 760], [-60, 760]], { k: 0.8 }), PLUM.coat[0], sh(520, 380, 330, 480, '#ffe6b8', 0.8)); }], [1, (c) => { form(c, (q) => blob(q, [[250, 40], [330, 130], [336, 280], [250, 350], [150, 330], [140, 120]], { k: 0.8 }), '#4a4450', sh(60, 100, 230, 200, '#ffe2a8', 0.9)); form(c, (q) => blob(q, [[100, 480], [170, 350], [330, 330], [560, 420], [560, 760], [70, 760]], { k: 0.8 }), WHO.brian.look.coat[0], sh(-40, 380, 150, 480, '#ffe6b8', 0.8)); }]]) {
    if (people > 0) ctx.drawImage(soft(`s4a shoulder ${side}`, 560, 700, make, 22, 3), side < 0 ? -190 - 420 * (1 - people) : W - 330 + 420 * (1 - people), 560 + 300 * (1 - people), 560, 700);
  }
}

// ── 4.06: the bell on their wall, big as a moon, and one paper helper who does not reach it ────────
/** The helper stands on her toes. reach 0..1 = one arm goes up · units as cutOut: 100 high, feet at 0, 0 */
export function reachingHelper(c, reach, flat = null) {
  const arm = [[9, -66], [mix(26, 20, reach), mix(-50, -92, reach)], [mix(36, 24, reach), mix(-36, -124, reach)]];
  const steps = flat ? [] : [sh(-40, -70, 0, -44, '#ffffff', 1), sh(40, 0, 2, -40, '#93a5e4', 0.85)];
  form(c, limb(arm, [6, 6, 5]), flat ?? '#fbfaff', ...steps);
  form(c, (q) => { q.moveTo(-15, 0); q.lineTo(-17, -46); q.lineTo(-31, -38); q.quadraticCurveTo(-37, -44, -31, -51); q.lineTo(-13, -72); q.quadraticCurveTo(-6, -76, -5, -78); q.arc(0, -88, 12, 2.2, 7.22); q.quadraticCurveTo(6, -76, 13, -72); q.lineTo(20, -60); q.lineTo(16, -46); q.lineTo(15, 0); q.lineTo(4, 0); q.lineTo(0, -30); q.lineTo(-4, 0); q.closePath(); }, flat ?? '#fbfaff', ...steps);
  if (!flat) { type(c, '1', 0, -44, { size: 25, font: 'serif', color: SNOW.ink, align: 'center' }); }
}
/** The wall outside, seen from the mat upwards. fall 0..1 = the draught lays her flat, helper false = without her */
export const BELL_DOOR = [110, 150, 420, 700];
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
  form(c, (q) => q.ellipse(knob[0], knob[1], 15 * Math.max(0.2, wide / 420), 15, 0, 0, 7), '#e8c05a', sh(knob[0] - 16, knob[1] - 16, knob[0] + 4, knob[1] + 4, '#fff6d8', 0.9));
}
export const BELL_HELPER = [1030, 968, 2.1];
export function bellWall(ctx, t, { reach = 0, hop = 0, fall = 0, helper = true } = {}) {
  form(ctx, all(), '#e9eefd', sh(-100, 100, 1300, 500, '#fffcf0', 1), sh(2000, 900, 1100, 500, '#a9baf0', 0.95));
  for (let i = 0; i < 7; i++) { // boards, they bend away upwards: we look from very low
    const y = 852 - i * (150 - 7 * i);
    const bow = 10 + i * 13;
    const curve = (off) => (c) => { c.moveTo(-60, y + bow * 0.7 + off); c.quadraticCurveTo(960, y - bow + off, 1980, y + bow * 0.7 + off); };
    form(ctx, (c) => { curve(0)(c); c.lineTo(1980, y + bow * 0.7 + 44); c.quadraticCurveTo(960, y - bow + 34, -60, y + bow * 0.7 + 44); }, null, sh(0, y - 40, 0, y + 46, '#8296dc', 0.42));
    ctx.strokeStyle = rgba('#7387d2', 0.8);
    ctx.lineWidth = 5;
    ctx.beginPath();
    curve(0)(ctx);
    ctx.stroke();
  }
  const [dx, dy, dw, dh] = BELL_DOOR; // the front door beside it
  asOne(ctx, 0.42, (c) => form(c, box(dx + 20, dy + 14, dw + 60, dh + 6), '#6176c6'));
  form(ctx, box(dx - 34, dy - 34, dw + 68, dh + 34), '#fbfcff', sh(dx - 40, dy - 40, dx + 60, dy + 60, '#ffffff', 1), sh(dx + dw + 60, dy + 700, dx + dw - 60, dy + 400, '#9fb0ec', 0.8));
  doorLeaf(ctx, BELL_DOOR, dw, 0);
  const [mx, my] = [1180, 262];
  asOne(ctx, 0.52, (c) => { form(c, (q) => q.ellipse(mx + 170, my + 120, 430, 424, 0, 0, 7), '#6176c6'); form(c, limb([[mx - 130, my - 260], [mx + 60, my - 190], [mx + 480, my + 320]], [150, 300, 420]), '#6176c6'); });
  form(ctx, (c) => c.arc(mx, my, 430, 0, 7), '#3f52a8', sh(mx - 420, my - 260, mx - 160, my - 90, '#b9c9ff', 0.95), sh(mx + 420, my + 330, mx + 110, my + 110, '#1f2b72', 0.9));
  form(ctx, (c) => c.arc(mx, my, 352, 0, 7), '#28357f', sh(mx + 350, my + 260, mx + 60, my + 60, '#7c93e4', 0.8));
  form(ctx, (c) => c.arc(mx, my + 4, 318, 0, 7), '#f3ecd9', sh(mx - 330, my - 230, mx + 10, my + 20, '#fffef6', 1), sh(mx + 300, my + 270, mx + 60, my + 60, '#a493cf', 0.95));
  form(ctx, (c) => c.arc(mx, my + 4, 232, 0, 7), '#efe5cf', sh(mx + 220, my + 190, mx - 40, my - 30, '#fffdf2', 0.9), sh(mx - 240, my - 170, mx - 60, my - 40, '#b9a8d6', 0.75));
  // ground: snow blown against the wall, a mat with frost on it
  form(ctx, (c) => { c.moveTo(-60, 880); c.quadraticCurveTo(300, 838, 760, 858); c.quadraticCurveTo(1300, 880, 1980, 830); c.lineTo(1980, 1140); c.lineTo(-60, 1140); }, SNOW.base, sh(-60, 780, 640, 1010, SNOW.lit, 0.95), sh(1980, 1140, 1100, 900, SNOW.shade, 0.8));
  form(ctx, [[700, 905], [1530, 905], [1650, 1052], [560, 1052]], '#6c7fcb', sh(580, 880, 1040, 980, '#d9e3ff', 0.85), sh(1660, 1060, 1220, 960, '#3c4d9c', 0.7));
  for (let i = 0; i < 26; i++) form(ctx, box(586 + i * 41, 1048, 9, 26), '#5b6ebd');
  const [hx, hy] = [1030, 968 - 18 * hop];
  if (!helper) { snowfall(ctx, t, { n: 46, size: 12, wind: 70, fall: 120, seed: 12 }); return; }
  const angle = fall * Math.PI / 2;
  const squash = Math.cos(angle) + 0.2 * Math.sin(angle);
  asOne(ctx, 0.6 * (1 - 0.7 * fall), (c) => { c.translate(1030, 968); c.transform(2.1, 0, -1.9, -0.62 * Math.max(0.05, 1 - fall), 18 * hop, 0); reachingHelper(c, reach, '#3b4c9e'); });
  ctx.save();
  ctx.translate(hx, hy);
  ctx.scale(2.1, 2.1 * squash);
  withUnit(2.1, () => reachingHelper(ctx, reach));
  ctx.restore();
  snowfall(ctx, t, { n: 46, size: 12, wind: 70, fall: 120, seed: 12 });
}

// ── 4.07: something very thin comes in ─────────────────────────────────────────────────────────────
export const ENTRANCE = { x: 1206, y: 196, w: 306, h: 548 };
/**
 * Their hall, camera close to the floor. outside(ctx) = what is seen through the open door · u 0..1 = how far it has come in · open 0..1 = the door leaf · pole false = nobody
 */
export const entranceAt = (u) => ({ x: mix(1376, 800, u), y: mix(752, 900, u), h: mix(420, 850, u) });
export function entrance(ctx, t, { outside = null, u = 0, open = 1, spin = 0, lean = 0, robot = true, shade = robot ? 1 : 0, roll = 0 } = {}) {
  const E = ENTRANCE;
  form(ctx, all(), '#9dabe6', sh(1360, 420, 700, 300, '#c9d3fa', 0.8), sh(-80, 200, 640, 420, '#5d6fc0', 0.9), sh(1990, 100, 1640, 340, '#6475c4', 0.7));
  for (let i = 0; i < 12; i++) form(ctx, box(-20 + i * 172, -20, 5, 700), rgba('#8393da', 0.6)); // panels
  form(ctx, box(-40, 640, W + 80, 14), '#cdd6f9');
  // the floor: boards that run towards us
  form(ctx, box(-40, 744, W + 80, 400), '#7f8fd6', sh(-40, 1100, 500, 860, '#4557ab', 0.9), sh(1980, 1100, 1700, 800, '#4e60b4', 0.8));
  const floorX = (x, y) => 1359 + (x - 1359) * (1 + (y - 744) * 0.0062);
  for (let i = -16; i < 12; i++) form(ctx, [[1359 + i * 74, 744], [1361 + i * 74, 744], [floorX(1361 + i * 74, 1120) + 3, 1120], [floorX(1359 + i * 74, 1120) - 3, 1120]], rgba('#5a6bbd', 0.55));
  // light falls in through the door, towards us and to the left
  const edge = mix(E.x + E.w, E.x + 20, 1 - open);
  const beam = [[E.x, 744], [edge, 744], [mix(E.x - 220, edge + 60, open), 1130], [E.x - 1130, 1130]];
  form(ctx, beam, '#e9edfd', sh(E.x + 100, 730, 700, 1060, '#fffbea', 1));
  // coats on hooks, something for the shoes: this is a home
  for (const [x, colours, l] of [[250, PLUM.coat, 330], [392, WHO.brian.look.coat, 380]]) {
    form(ctx, box(x - 5, 226, 10, 30), '#e4eaff');
    form(ctx, (c) => blob(c, [[x - 20, 250], [x + 20, 250], [x + 66, 330], [x + 74, 250 + l], [x - 74, 250 + l], [x - 66, 330]], { k: 0.6 }), colours[0], sh(x + 90, 300, x + 10, 360, '#ffedc4', 0.75), sh(x - 90, 500, x - 6, 420, colours[2], 0.8));
  }
  form(ctx, box(150, 222, 340, 12), '#dfe6ff', sh(500, 0, 200, 0, '#fff7e0', 0.8));
  // the opening
  const hole = box(E.x, E.y, E.w, E.h);
  within(ctx, hole, (c) => {
    if (outside) { outside(c); return; }
    form(c, box(E.x, E.y, E.w, E.h), '#ffffff', sh(E.x, E.y, E.x + 200, E.y + 420, '#d5e3ff', 0.9), sh(E.x + 150, E.y + E.h + 60, E.x + 150, E.y + 300, '#fffbe8', 1));
    for (let i = 0; i < 4; i++) fir(c, E.x + 40 + i * 86, E.y + 382 + 6 * i, 120 + 40 * ((i * 7) % 3), { tone: ['#b5c6f5', '#ffffff', '#93a8ea'] });
    snowfall(c, t, { n: 40, size: 6, area: [E.x, E.y, E.w, E.h] });
  });
  for (const [x, y, w, h] of [[E.x - 34, E.y - 34, 34, E.h + 34], [E.x + E.w, E.y - 34, 34, E.h + 34], [E.x - 34, E.y - 34, E.w + 68, 34]]) form(ctx, box(x, y, w, h), '#f4f6ff', sh(x + (x < E.x ? w : -20), 0, x + (x < E.x ? -40 : w + 20), 0, '#fffdf0', 0.9), sh(0, y - 10, 0, y + 700, '#b3c1f3', 0.5));
  // the leaf, opened into the room
  const swing = mix(E.w, 118, open);
  const lift = 46 * open;
  form(ctx, [[E.x + E.w, E.y], [E.x + E.w + (open > 0.5 ? 1 : -1) * swing, E.y - lift], [E.x + E.w + (open > 0.5 ? 1 : -1) * swing, 744 + lift * 1.1], [E.x + E.w, 744]], '#4c62ba', sh(E.x + E.w - 30, 0, E.x + E.w + 130, 0, '#b9c8fb', 0.9), sh(E.x + E.w + 130, 800, E.x + E.w + 20, 500, '#2a3a86', 0.7));
  form(ctx, (c) => c.ellipse(E.x + E.w + 100, 486, 9, 14, 0, 0, 7), '#ffe3a0');
  const at = entranceAt(u);
  if (shade > 0) asOne(ctx, 0.66 * shade, (c) => { c.translate(at.x, at.y); c.transform(1, 0, 1.75, -0.42, 0, 0); pole(c, 0, 0, at.h * 1.25, { yaw: 60, lift: 0.36, out: 0.24, tint: '#3c4da4', tag: 'ON TRIAL', spin }); });
  if (robot) pole(ctx, at.x, at.y, at.h, { yaw: 60, lift: 0.36, out: 0.24, tag: 'ON TRIAL', spin, lean, roll, light: 0.8, shine: 0.7, tone: { l: 0.25, r: 1, shade: 0.45, light: '#fff3d2' }, ground: 0 });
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
export function posterWall(ctx, t, { u = 1, brian = 0, hung = 0, swing = 0, robot = true, shade = robot ? 1 : 0, light = 1 } = {}) {
  const A = POSTER;
  // a white wall in the sun, the sun stands left
  form(ctx, all(), '#dde5fb', sh(-100, 0, 900, 500, '#fffdf2', 1), sh(2000, 900, 1300, 400, '#94a7e6', 0.9));
  for (let y = -10; y < 850; y += 46) form(ctx, box(-40, y + (y % 92 ? 3 : 0), W + 80, 3), rgba('#9db0ea', 0.55));
  shadowOn(ctx, [[1500, -40], [2000, -40], [2000, 860], [1800, 860]], '#6f84cf', 0.45); // the house next door
  shadowOn(ctx, box(A.x + 34, A.y + 34, A.w + 14, A.h + 14), '#5f73c2', 0.55);
  form(ctx, box(A.x - 18, A.y - 18, A.w + 36, A.h + 36), '#5167b8', sh(A.x - 30, 0, A.x + 160, 0, '#cdd9ff', 0.9), sh(A.x + A.w + 30, 760, A.x + 500, 500, '#26357d', 0.8));
  within(ctx, box(A.x, A.y, A.w, A.h), (c) => {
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
  });
  // snow lies on its frame
  form(ctx, (c) => { c.moveTo(A.x - 26, A.y - 10); c.quadraticCurveTo(A.x + 200, A.y - 46, A.x + 420, A.y - 30); c.quadraticCurveTo(A.x + 640, A.y - 50, A.x + A.w + 26, A.y - 8); }, '#ffffff', sh(A.x + A.w, A.y, A.x + 300, A.y - 20, SNOW.shade, 0.7));
  // pavement and snow
  form(ctx, box(-40, 836, W + 80, 320), SNOW.base, sh(-40, 780, 900, 960, SNOW.lit, 1), sh(1980, 1120, 1100, 900, SNOW.shade, 0.9));
  form(ctx, box(-40, 828, W + 80, 14), '#a5b6ec');
  form(ctx, (c) => { c.moveTo(-60, 1000); c.quadraticCurveTo(700, 958, 1980, 1010); c.lineTo(1980, 1140); c.lineTo(-60, 1140); }, '#f3f5ff', sh(-60, 940, 700, 1080, '#ffffff', 1), sh(1980, 1130, 1200, 1030, SNOW.shade, 0.9));
  const px = mix(330, POSTER_POLE.x, u);
  const P0 = POSTER_POLE;
  if (shade > 0) {
    asOne(ctx, 0.62 * shade, (c) => { // its shadow lies on the pavement, then climbs the wall as far as his knee
      form(c, [[px - 6, P0.y], [px + 6, P0.y], [px + 116, 838], [px + 104, 838]], '#24327c');
      pole(c, px + 110, 842, P0.h * 1.04, { yaw: 70, lift: 0.6, out: 0.5, tint: '#24327c' });
    });
  }
  if (brian > 0 && brian < 1.001) {
    const bx = mix(-260, P0.x - 104, brian);
    const walk = { ph: bx / (236 * 0.6), amp: clamp((1 - brian) * 8) };
    asOne(ctx, 0.62, (c) => { // his shadow goes the same way as that of the pole
      for (const s of [-8, 10]) form(c, [[bx + s - 8, P0.y + 4], [bx + s + 8, P0.y + 4], [bx + s + 118, 838], [bx + s + 100, 838]], '#24327c');
      within(c, box(-60, -60, W + 120, 898), (q) => personS(q, bx + 110, 842, 246, { look: flatLook('#24327c'), hair: 'short', ...walk }));
    });
    personS(ctx, bx, P0.y + 6, 236, { t, look: WHO.brian.look, hair: 'short', ...walk, arms: hung > 0.02 ? 'open' : 'down', act: hung < 1 ? Math.min(1, hung * 1.4) : 1, l: 1, r: 0.3, shade: 0.35 });
    if (hung < 1) { const [hx, hy] = pointBetween([bx + 4, P0.y - 222], [px - 18, P0.y - 178], hung); ctx.save(); ctx.translate(hx, hy - 50 * Math.sin(Math.PI * hung)); ctx.scale(0.25, 0.25); withUnit(0.25, () => feltHat(ctx)); ctx.restore(); }
  }
  if (robot) pole(ctx, px, P0.y, P0.h, { t, yaw: 92, lift: 0.6, out: 0.42, roll: px, light: 0.7, tone: { l: 1, r: 0.2, shade: 0.4, light: '#fff3d2' }, ground: 0, tag: null, hat: hung >= 1 ? (c) => { c.rotate(swing); c.translate(0, 40); feltHat(c); } : undefined });
}
/** Brian's hat, a felt one with a band, units of a body of 1000; origin = the middle under its crown */
export function feltHat(c) {
  form(c, (q) => blob(q, [[-118, 0], [-60, -20], [60, -20], [118, 0], [70, 20], [-70, 20]], { k: 0.9 }), '#54607f', sh(-130, -20, -20, 0, '#e6edff', 0.8), sh(130, 20, 20, 10, '#262f55', 0.8));
  form(c, (q) => blob(q, [[-66, -10], [-60, -84], [-24, -104], [0, -92], [24, -104], [60, -84], [66, -10], [0, 4]], { k: 0.7 }), '#66739a', sh(-80, -60, -10, -40, '#eef3ff', 0.85), sh(80, -20, 10, -40, '#2b3560', 0.8));
  form(c, [[-67, -34], [67, -34], [67, -10], [-67, -10]], '#2f3a72', sh(-70, 0, 0, 0, '#8e9fdc', 0.6));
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
  form(ctx, box(R.left, R.top, R.right - R.left, R.low - R.top), '#e6ebfc', sh(R.right + 60, 100, 700, 420, '#fffdf2', 0.95), sh(R.left - 40, 700, 900, 420, '#b2c0f2', 0.7));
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
    const look = dress(['#3d7f8f', '#c9f3f0', '#1b4557'], 'deep');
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

// ── 4.13 to 4.16: a ride on its gripper ────────────────────────────────────────────────────────────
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
function sandwichPlate(c, { rx = 210, ry = 74 } = {}) {
  form(c, (q) => q.ellipse(0, 12, rx, ry, 0, 0, 7), '#8b9ad8');
  form(c, (q) => q.ellipse(0, 0, rx, ry, 0, 0, 7), '#fbfaf6', sh(-rx, -ry, 0, 0, '#ffffff', 1), sh(rx * 1.05, ry, rx * 0.2, 0, '#a9b3e4', 0.9));
  form(c, (q) => q.ellipse(0, 2, rx * 0.7, ry * 0.66, 0, 0, 7), '#e9ebf8', sh(rx * 0.7, ry * 0.5, -rx * 0.2, 0, '#ffffff', 0.9), sh(-rx * 0.8, -ry * 0.5, 0, 0, '#aab5e6', 0.8));
  sandwich(c);
}
export function sandwich(c) {
  for (const [dx, dy] of [[-8, -4], [20, 14]]) {
    form(c, [[dx - 98, dy + 6], [dx + 92, dy + 4], [dx + 92, dy - 18], [dx - 98, dy - 16]], '#d9a86a', sh(dx - 100, 0, dx, 0, '#ffe3b0', 0.8));
    form(c, (q) => { q.moveTo(dx - 104, dy - 14); for (let i = 0; i <= 8; i++) q.quadraticCurveTo(dx - 92 + i * 24, dy - 14 + (i % 2 ? 9 : -9), dx - 80 + i * 23, dy - 20); q.lineTo(dx + 100, dy - 34); q.lineTo(dx - 104, dy - 34); }, '#7dbb78');
    form(c, [[dx - 98, dy - 26], [dx + 94, dy - 28], [dx + 94, dy - 42], [dx - 98, dy - 40]], '#f3d58a');
    form(c, [[dx - 98, dy - 38], [dx + 94, dy - 40], [dx + 30, dy - 96], [dx - 60, dy - 94]], '#efcf98', sh(dx - 100, dy - 100, dx, dy - 60, '#fff6da', 0.9), sh(dx + 110, dy - 30, dx + 20, dy - 70, '#b98753', 0.6));
  }
}
export const RIDE = 2500; // px between its first and its second stop
/** Where its plate stands when it has nudged him */
export const PLATE = [974, 670, 242];
/** own 1..0 = the gripper sinks out of the picture, only = nothing but the gripper, food false = its fingers are empty · pan = px the camera has gone along the wall · open 0..1 = the lid · glow = the light in it · push 0..1 = the nudge · turn = Brian's head */
export function gripperRide(ctx, t, { pan = 0, open = 0, push = 0, turn = 0, wide = 1, own = 1, only = false, food = true } = {}) {
  const taken = pan > 1180; // on the way it takes the plate from the shelf
  const g = [960 + 14 * Math.sin(1.7 * t) + 74 * push, 846 - 46 * push + 5 * Math.sin(2.3 * t) + 700 * (1 - own)];
  const gripper = () => { if (own > 0) fromTheGripper(ctx, ...g, { wide: taken ? 0.86 : wide, holds: taken ? (c) => { c.save(); c.translate(g[0], g[1] - 176); c.scale(1.15, 1.15); food && sandwichPlate(c); c.restore(); } : null }); };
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
    const stop = i === 0 || i === 6;
    ctx.save();
    ctx.translate(x, 180);
    ctx.scale(1.5, 1.5);
    if (stop) form(ctx, (c) => c.arc(0, 0, 52, 0, 7), '#ffcf6b', sh(-60, -50, 10, 0, '#fff0bd', 0.9));
    withUnit(1.5, () => PLAN[i === 0 ? 0 : i === 6 ? 1 : 2 + ((i + 24) % 24)](ctx, stop ? '#26368a' : '#aab5e3'));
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
    const give = 26 * push;
    ctx.save();
    ctx.translate(x + give, y - 4 * push);
    ctx.rotate(0.018 * push);
    personF(ctx, 0, 0, 1640, { t, back: 1, away: 1 - Math.abs(turn) * 0.6, turn, look: WHO.brian.look, hair: 'short', arms: 'down', l: 0.25, r: 1, shade: 0.45 });
    ctx.restore();
  }
  ctx.restore();
  return gripper();
}

export const BASIN = { x: 960, y: 1010, rx: 980, ry: 214 };
/**
 * 4.15 and 4.16, over the rim of the washbasin. come 0..1 = Brian's way in · roll 0..1 = the pole's way into the door frame · ask 0..1 = its lamp and WASH? · dry 0..1 = he stands beside it with the towel
 * face 0..1 = its screen turns to us · zoom 0..1 = the camera goes to the screen · water 0..1 · blank 0..1 = the screen goes dark · basin false = without it
 */
export const WASH_POLE = { x: 1150, y: 836, h: 640 };
const CLOSE = 3.9;
export function screenOnPole(u = 1) { // the little screen on the picture, [x, y, w, h]
  const P0 = WASH_POLE;
  const [sx, sy] = [P0.x + 2, P0.y - 0.942 * P0.h];
  const [w, h] = [0.168 * P0.h, 0.116 * P0.h];
  const z = mix(1, CLOSE, u);
  const [cx, cy] = [mix(sx, 960, u), mix(sy, 430, u)];
  return [cx - (w * z) / 2, cy - (h * z) / 2, w * z, h * z];
}
export function bathroom(ctx, t, { come = 1, roll = 1, ask = 0, dry = 0, face = 0, zoom = 0, water = 0, blank = 0, basin = true } = {}) {
  const P0 = WASH_POLE;
  const z = mix(1, CLOSE, zoom);
  const from = [P0.x + 2, P0.y - 0.942 * P0.h];
  placed(ctx, pointBetween(from, [960, 430], zoom), z, from, (c) => {
    // tiles; light comes through the door behind him and from a high window on the left
    form(c, all(), '#c4d6fb', sh(-100, 0, 800, 500, '#fffdf2', 0.95), sh(2000, 1000, 1300, 400, '#8298e2', 0.85));
    c.fillStyle = rgba('#ffffff', 0.75);
    for (let x = -30; x < W + 40; x += 118) c.fillRect(x, -60, 5, 820);
    for (let y = -40; y < 760; y += 118) c.fillRect(-60, y, W + 120, 5);
    form(c, box(-40, 744, W + 80, 420), '#93a5e6', sh(1000, 730, 900, 980, '#f3f1fb', 0.9), sh(-40, 1080, 500, 860, '#5c6fc2', 0.7));
    const D = { x: 700, y: 92, w: 620, h: 652 };
    form(c, box(D.x, D.y, D.w, D.h), '#fdf3dc', sh(D.x + 200, D.y - 60, D.x + 300, D.y + 500, '#fffef8', 1), sh(D.x + D.w + 40, 800, D.x + 300, 500, '#d9c8e6', 0.7));
    form(c, [[D.x, 744], [D.x + D.w, 744], [D.x + D.w + 330, 1100], [D.x - 330, 1100]], '#fff8e6', sh(960, 1120, 960, 800, '#c5d0f7', 0.7));
    for (const [x, y, w, h] of [[D.x - 40, D.y - 40, 40, D.h + 40], [D.x + D.w, D.y - 40, 40, D.h + 40], [D.x - 40, D.y - 40, D.w + 80, 40]]) form(c, box(x, y, w, h), '#eef2ff', sh(x + (x < 900 ? w + 10 : -10), 0, x + (x < 900 ? 0 : w), 0, '#fffdf4', 0.9), sh(0, y + 700, 0, y, '#aebdf2', 0.4));
    // a towel ring on the right
    { form(c, ring(1590, 372, 58, 9), '#eef2ff', sh(1530, 320, 1600, 380, '#ffffff', 1), sh(1650, 430, 1590, 380, '#6b7fd0', 0.8)); if (dry < 0.2) form(c, (q) => { q.moveTo(1536, 392); q.lineTo(1644, 392); q.lineTo(1652, 610); q.lineTo(1530, 606); }, '#efe5d0', sh(1520, 400, 1600, 480, '#fffdf0', 0.9), sh(1660, 620, 1600, 500, '#8f7fb2', 0.6)); if (dry < 0.2) for (const y of [548, 566]) form(c, box(1531, y, 121, 8), '#4f69c6'); }
    // the pole in the door, his hat on its hook
    const px = P0.x + 330 * (1 - roll);
    within(c, roll < 1 ? [[D.x, D.y], [D.x + D.w, D.y], [D.x + D.w, 1100], [D.x, 1100]] : all(), (q) => {
      cast(q, px, P0.y, { long: 0.42, skew: 0.35, a: 0.42 }, (s) => pole(s, 0, 0, P0.h, { yaw: 92, tint: '#5a6cc0' }));
      const turned = mix(-58, -92, face);
      pole(q, px, P0.y, P0.h, { t, yaw: 92, lift: 0.5, out: 0.3, look: turned, hat: (s) => { s.rotate(0.03 * Math.sin(1.6 * t)); s.translate(0, 40); feltHat(s); }, roll: px, light: Math.max(ask, 0.25), shine: Math.max(0.3, ask), tone: { l: 0.8, r: 0.7, shade: 0.5, light: '#fff3d2' }, ground: 0, tag: null, screen: (s, { w, h }) => {
        type(s, 'WASH?', 0, 14, { size: 44, font: 'sans', weight: 800, color: '#eaffff', align: 'center', a: ask * (1 - lin(0.4, 0.75, dry)) });
        if (blank > 0) form(s, box(-w / 2, -h / 2, w, h), rgba('#10173f', blank));
      } });
      if (ask > 0) halo(q, px - 4, P0.y - 0.86 * P0.h, 150, SOFTWARE.lit, 0.55 * ask);
    });
    // Brian
    const by = mix(772, 868, come);
    const bh = mix(520, 690, come);
    const bx = mix(970, 860, come) - 60 * dry;
    cast(c, bx, by, { long: 0.4, skew: -0.3, a: 0.42 }, (q) => personF(q, 0, 0, bh, { look: flatLook('#5a6cc0'), hair: 'short', ph: come * 2.4, amp: come < 1 ? 1 : 0 }));
    const him = (arms) => (q) => personF(q, bx, by, bh, { t, ph: come * 2.4, amp: clamp((1 - come) * 6), look: WHO.brian.look, hair: 'short', turn: mix(0.35 * ask, 0.3, dry) * (1 - dry), nod: 0.25 * dry, arms, l: 0.9, r: 0.8, shade: 0.5 });
    const takes = lin(0.34, 0.5, dry);
    if (takes < 1) him('down')(c);
    if (takes > 0) faded(c, takes, () => him('carry')(c));
    if (dry >= 0.2) { // the towel comes off its ring into his hands, he rubs them dry
      const away = 1 - s2(lin(0.2, 0.5, dry));
      const rub = Math.sin(9 * t) * 6 * (1 - away);
      const [tx, ty] = [bx + (1590 - bx) * away, by - 0.45 * bh + (500 - by + 0.45 * bh) * away - 90 * Math.sin(Math.PI * away)];
      const half = 0.1 * bh * (1 + 0.5 * away);
      form(c, (q) => blob(q, [[tx - 52 + rub, ty - half], [tx + 50 - rub, ty - half], [tx + 58, ty - half * 0.5], [tx + 44 + rub, ty + half * 0.8], [tx - 40 + rub, ty + half * 0.95], [tx - 56, ty - half * 0.4]], { k: 0.6 }), '#efe5d0', sh(tx - 90, ty - 0.17 * bh, tx, ty - 0.05 * bh, '#fffdf0', 0.9), sh(tx + 90, ty + 0.09 * bh, tx, ty - 0.05 * bh, '#8f7fb2', 0.6));
    }
    if (basin && zoom < 0.7) washBasin(c, t, { water });
  });
}
/** The near rim of the basin, big and white, with its tap. E = its ellipse · tap 0..1 = it comes up from below · plate 1 = still the plate it comes from */
export function washBasin(c, t, { water = 0, E = BASIN, tap = 1, plate = 0 } = {}) {
  form(c, (q) => q.ellipse(E.x, E.y + 40 - 28 * plate, E.rx, E.ry + 30 * (1 - plate), 0, 0, 7), '#7e92db');
  form(c, (q) => q.ellipse(E.x, E.y, E.rx, E.ry, 0, 0, 7), '#fbfbff', sh(E.x - E.rx, E.y - E.ry, E.x, E.y, '#ffffff', 1), sh(E.x + E.rx, E.y + 60, E.x + E.rx * 0.2, E.y - 40, '#a3b4ee', 0.9));
  form(c, (q) => q.ellipse(E.x, E.y + mix(22, 2, plate), E.rx * mix(0.9, 0.7, plate), E.ry * mix(0.84, 0.66, plate), 0, 0, 7), mixHex('#cfdaf9', '#e9ebf8', Math.round(plate * 16) / 16), sh(E.x, E.y - E.ry, E.x, E.y + 30, '#7f95de', 0.85 * (1 - plate)), sh(E.x - 700, E.y + 200, E.x - 100, E.y, '#ffffff', 0.7));
  if (tap <= 0) return;
  within(c, all(), () => { // it comes up from below
    c.translate(0, 560 * (1 - tap));
    if (water > 0) form(c, limb([[404, 800], [406, 900], [404, 1100]], [11 * water, 9 * water, 12 * water]), '#eaf6ff', sh(420, 0, 400, 0, '#7fb2ee', 0.8));
    form(c, limb([[214, 1130], [206, 860], [230, 716], [330, 690], [400, 730], [404, 800]], [46, 42, 36, 33, 30, 28]), '#aebbe9', sh(150, 700, 240, 760, '#ffffff', 1), sh(470, 860, 320, 760, '#4b5cab', 0.9));
    form(c, limb([[206, 700], [236, 640], [300, 622]], [20, 17, 15]), '#c9d3f5', sh(190, 640, 240, 660, '#ffffff', 0.9), sh(320, 680, 250, 660, '#5a6cba', 0.8));
  });
}

// ── the clip in its screen: audio/frame_c3.mjs puts every single picture of the clip in here ──────
export const FRAMED = { x: 340, y: 118, w: 1240, h: 698 };
/** The pole's own little screen, close: its shell, the dark glass, the clip in it. picture = one frame of the clip */
export function screenFrame(ctx, picture) {
  const F = FRAMED;
  form(ctx, all(), '#fdf3dc', sh(-60, -60, 900, 500, '#fffef8', 1), sh(2000, 1100, 1300, 600, '#d9c8e6', 0.8));
  form(ctx, box(1690, -40, 300, 1160), '#c4d6fb', sh(1660, 0, 1800, 0, '#ffffff', 0.9), sh(2000, 1100, 1800, 500, '#8298e2', 0.8));
  form(ctx, box(1660, -40, 34, 1160), '#eef2ff');
  form(ctx, box(870, 860, 180, 280), '#a9b2dc', sh(850, 0, 930, 0, '#ffffff', 0.95), sh(1070, 0, 960, 0, '#45539c', 0.9));
  form(ctx, rr(F.x - 96 + 26, F.y - 84 + 30, F.w + 192, F.h + 168, 110), rgba('#8f86bd', 0.4));
  form(ctx, rr(F.x - 96, F.y - 84, F.w + 192, F.h + 168, 110), '#aeb8e2', sh(F.x - 120, F.y - 100, F.x + 320, F.y + 260, '#ffffff', 1), sh(F.x + F.w + 120, F.y + F.h + 110, F.x + 800, F.y + 420, '#4a59a6', 0.95));
  form(ctx, rr(F.x - 46, F.y - 38, F.w + 92, F.h + 76, 66), '#121a4a', sh(F.x + F.w + 60, F.y + F.h + 40, F.x + 700, F.y + 400, '#3a4a9c', 0.7));
  within(ctx, rr(F.x, F.y, F.w, F.h, 22), (c) => c.drawImage(picture, F.x, F.y, F.w, F.h));
}

// ── 4.18 to 4.20: the front door, and out ──────────────────────────────────────────────────────────
export const FROSTED = { x: 690, y: 96, w: 540, h: 303.75 };
/** 4.18: Brenda at the door of the flat, hat and scarf on. glass(ctx) = what is in the frosted pane, null = snow light */
export function atTheDoor(ctx, t, { turn = 0, reach = 0, lamp = 1 } = {}) {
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
  pole(ctx, 214, 900, 560, { t, yaw: 58, lift: 0.4, out: 0.3, light: lamp, shine: 0.5, tone: { l: 0.1, r: 1, shade: 0.7, light: '#dfe8ff' }, tag: null });
  halo(ctx, 214, 420, 190, '#8ff0ff', 0.5 * lamp);
  const [bx, by, bh] = [960, 1010, 930];
  cast(ctx, bx, by, { long: 0.5, skew: 0, a: 0.6 }, (c) => chairBack(c, 0, 0, bh, { flat: '#4c5db4', wear: cap(undefined, '#4c5db4') }));
  chairBack(ctx, bx, by, bh, { t, turn, l: 1, r: 1, shade: 0.45, light: '#ffffff', wear: cap(), scarf: scarf(t) });
  if (reach > 0) { // her hand goes to the handle
    const hold = pointBetween([1128, 560], [1204, 452], reach);
    form(ctx, limb([[bx + 92, by - 0.62 * bh], [bx + 168, by - 0.55 * bh], hold], [44, 40, 30]), PLUM.coat[0], sh(1240, 380, 1130, 520, '#ffe9bd', 0.8));
    form(ctx, (c) => c.ellipse(hold[0] + 8, hold[1] - 12, 24, 30, 0.4, 0, 7), PLUM.skin[0], sh(1240, 420, 1200, 460, '#ffe9d0', 0.8));
  }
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
export function wheelAtDoor(ctx, t, { band = 0, turn = 0, lamp = 1, wheel = true } = {}) {
  const V = WHEEL;
  form(ctx, all(), '#7888d3', sh(1960, 200, 900, 420, mixHex('#a9b6ee', '#fffaea', Math.round(band * 16) / 16), 0.95), sh(-60, 200, 700, 500, '#3b4a9e', 0.95));
  // the hall behind, with his lamp
  form(ctx, box(130, 380, 250, 482), '#4a59ad', sh(420, 0, 200, 0, '#8d9ce2', 0.7));
  pole(ctx, 236, 868, 282, { t, yaw: 70, lift: 0.4, out: 0.3, light: lamp, shine: 0.6, tone: { l: 0, r: 1, shade: 0.8, light: '#c9d6ff' }, tag: null });
  halo(ctx, 238, 634, 190, '#8ff0ff', 0.9 * lamp);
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
/** Draws on a slanted board: its corners a (top left), b (top right), d (bottom left) become 0, 0 · 100, 0 · 0, 132 */
const onBoard = (ctx, [a, b, , d], draw) => {
  ctx.save();
  ctx.transform((b[0] - a[0]) / 100, (b[1] - a[1]) / 100, (d[0] - a[0]) / 132, (d[1] - a[1]) / 132, a[0], a[1]);
  draw(ctx);
  ctx.restore();
};
/** What is engraved on tile number n */
function engraved(c, n) {
  const [teal, blue, gold] = ['#2b8f86', '#3a56b8', '#e3a94c'];
  const kind = ((n * 7) % 5 + 5) % 5;
  const eye = (x, y, r, k) => { form(c, dot(x, y, r), k); form(c, dot(x, y, r * 0.62), '#fdf8ea'); form(c, dot(x, y, r * 0.34), k); };
  if (kind === 0) for (const [x, y, k] of [[30, 34, teal], [70, 34, blue], [30, 98, blue], [70, 98, teal]]) eye(x, y, 17, k);
  if (kind === 1) for (const [x, y] of [[28, 36], [50, 36], [72, 36], [28, 96], [50, 96], [72, 96]]) { form(c, rr(x - 6, y - 24, 12, 48, 6), y < 60 ? teal : blue); form(c, rr(x - 8, y - 3, 16, 6, 3), '#fdf8ea'); }
  if (kind === 2) { eye(50, 66, 34, teal); for (let i = 0; i < 8; i++) form(c, dot(50 + 25 * Math.cos(i * TAU / 8), 66 + 25 * Math.sin(i * TAU / 8), 4), gold); }
  if (kind === 3) { for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6; form(c, (q) => q.ellipse(50 + 21 * Math.cos(a), 54 + 21 * Math.sin(a), 17, 11, a, 0, 7), i % 2 ? '#c98bd0' : '#a99be6'); } form(c, dot(50, 54, 10), gold); form(c, limb([[50, 76], [54, 98], [48, 118]], [4, 4, 3]), teal); }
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
  onBoard(ctx, face, (c) => { engraved(c, n); if (side > 0) form(c, box(0, 0, 100, 132), rgba('#8f92d6', 0.35)); });
  const top = [S.pt(front, lift + high, near), S.pt(front, lift + high, far), S.pt(back, lift + high, far), S.pt(back, lift + high, near)];
  if (top[1][1] < top[0][1]) return;
  form(ctx, top, '#ffffff');
}
const LAST_TILE = 7;
/** set(i) 0..1 = tile i has dropped into its place, from far to near · last 0..1 = the plum hand sets the last one */
export function mahjongStreet(ctx, t, { set = () => 1, last = 1, cam = 0 } = {}) {
  const S = stage({ x: 0.05 - 0.12 * cam, h: 0.62, d: 1.15 - 0.2 * cam, yh: 430, f: 1500 });
  // evening light from the left, over the table
  form(ctx, all(), '#c8d8fb', sh(-100, 100, 1200, 420, '#fff6dc', 1), sh(2000, 0, 1200, 400, '#95a9ea', 0.8));
  ctx.drawImage(soft('s4a players', W, 700, (c) => { // three people round the table, out of focus
    for (const [x, look, hair, w] of [[420, WHO.wife.look, '#5b3a35', 300], [990, WHO.sisterOne.look, '#d7d3e0', 330], [1540, WHO.sisterTwo.look, '#2a2338', 300]]) {
      form(c, (q) => blob(q, [[x - w * 0.62, 700], [x - w * 0.55, 390], [x - w * 0.2, 300], [x + w * 0.2, 300], [x + w * 0.55, 390], [x + w * 0.62, 700]], { k: 0.8 }), look.coat[0], sh(x - w * 0.8, 300, x, 460, look.coat[1], 0.9));
      form(c, dot(x, 190, 92), look.skin[0], sh(x - 110, 130, x + 20, 200, '#ffe8c8', 0.9));
      form(c, (q) => { q.arc(x, 172, 100, Math.PI * 0.95, Math.PI * 2.05); q.closePath(); }, hair, sh(x - 120, 80, x, 170, '#fff0d2', 0.6));
    }
  }, 30, 4), 0, -70, W, 700);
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
      form(c, [S.fl(x + side * 0.62, Z - 0.38), S.fl(x, Z - 0.38), S.fl(far, Z - 0.38 - 0.24 * s), S.fl(far, Z + 0.38 - 0.28 * s), S.fl(x, Z + 0.38), S.fl(x + side * 0.62, Z + 0.38)], '#1b5561');
    }
  });
  // three pairs of hands: one lies on the cloth, two rest on their walls
  const lie = (c, x, y, size, look, side, roll, pose = POSE.relaxed) => hand(c, x, y, size, { look, side, yaw: 150, roll, pose, l: 1, r: 0.2, shade: 0.4 });
  ctx.drawImage(art('s4a hands on the cloth', 700, 400, (c) => { lie(c, 200, 200, 210, WHO.sisterOne.look, 'left', 196); lie(c, 480, 200, 210, WHO.sisterOne.look, 'right', 164); }), 610, 308, 700, 400);
  for (const [i, Z] of spots.entries()) for (const side of [-1, 1]) {
    const mine = side > 0 && i === LAST_TILE;
    const s = mine ? last : set(i, side);
    if (s <= 0) continue;
    const lift = mine ? 0.75 * (1 - s) : 3.2 * (1 - s) ** 2;
    block(ctx, S, side, Z, i * 2 + (side > 0 ? 1 : 0), lift);
    if (mine) { // her hand holds it from above
      const [hx, hy] = S.pt(1.66, lift + 1.02, Z);
      const o = { look: PLUM, side: 'left', pose: POSE.hover, yaw: 150, roll: 212, l: 1, r: 0.3, shade: 0.35 };
      hand(ctx, ...aim([hx - 30, hy + 58], 'middle', 560, o), 560, o);
    }
    if (i === 6 && side < 0) ctx.drawImage(art('s4a hands on the left wall', 700, 420, (c) => { lie(c, 270, 170, 300, WHO.wife.look, 'left', 200, POSE.hover); lie(c, 510, 190, 230, WHO.wife.look, 'right', 172, POSE.hover); }), 190, 40, 700, 420);
    if (i === 5 && side > 0) ctx.drawImage(art('s4a hands on the right wall', 600, 420, (c) => { lie(c, 170, 190, 200, WHO.sisterTwo.look, 'left', 190, POSE.hover); lie(c, 370, 170, 230, WHO.sisterTwo.look, 'right', 162, POSE.hover); }), 1110, 100, 600, 420);
  }
}

// ── 4.22: a few hours ──────────────────────────────────────────────────────────────────────────────
/** A mountain of foam out of balls, lit from the right. The ones that lie lower come first */
const foamHeap = (key, seed, balls, w, h) => art(`s4a foam ${key}`, w, h, (c) => {
  const r = prng(seed);
  const list = Array.from({ length: balls }, () => { const x = r(); const top = 0.06 + 0.5 * Math.abs(x - 0.5) ** 1.1 + 0.1 * Math.sin(9 * x + seed); return [x * w, h * mix(top, 1.05, r() ** 0.8), 26 + 62 * r()]; }).sort((a, b) => a[1] - b[1]);
  for (const [x, y, size] of list) form(c, dot(x, y + size, size), '#e6ebfd', orb(x + size * 0.35, y + size * 0.6, size * 0.95, '#fffbf0', 1), sh(x - size, y + size * 1.9, x + size * 0.1, y + size, '#9fb0ec', 0.85));
}, 1);
/** stretch 0..1 = the toes spread · drift = seconds, the foam sinks and steams · words 0..1 = A FEW HOURS on the tiles */
export function bathTime(ctx, t, { stretch = 0, words: said = 1 } = {}) {
  // tiled wall, the last sun comes through a window on the right
  form(ctx, all(), '#cbd8fb', sh(2000, 100, 700, 420, '#fff1d2', 0.95), sh(-100, 800, 700, 300, '#93a6e8', 0.85));
  ctx.fillStyle = rgba('#ffffff', 0.8);
  for (let x = 20; x < W; x += 132) ctx.fillRect(x, -10, 5, 800);
  for (let y = 60; y < 800; y += 132) ctx.fillRect(-10, y, W + 20, 5);
  form(ctx, [[560, 60], [1330, 34], [1330, 428], [560, 470]], '#ffe6b0', sh(1400, 20, 700, 400, '#fff7dc', 1));
  for (const [a, b] of [[[930, 40], [960, 456]]]) form(ctx, [[a[0], a[1]], [a[0] + 26, a[1]], [b[0], b[1]], [b[0] - 26, b[1]]], '#c9cdf2');
  // the closed door
  form(ctx, box(96, 60, 330, 700), '#e9eefe', sh(450, 0, 330, 0, '#fffaf0', 0.9));
  form(ctx, box(126, 92, 270, 668), '#7f94dd', sh(420, 60, 240, 300, '#c9d6ff', 0.8), sh(110, 760, 240, 500, '#5167b8', 0.8));
  for (const y of [130, 430]) form(ctx, box(160, y, 202, 250), '#6f86d6', sh(380, y - 10, 290, y + 80, '#b7c6fb', 0.7), sh(150, y + 260, 230, y + 160, '#4a60b4', 0.7));
  form(ctx, limb([[372, 440], [336, 442]], [8, 7]), '#ffe9b0');
  type(ctx, 'A FEW HOURS', 946, 292, { size: 128, font: 'serif', color: SNOW.ink, align: 'center', sp: 4, a: said });
  // the far rim with a folded towel, and two feet
  form(ctx, rr(520, 560, 1500, 300, 60), '#fbfbff', sh(2000, 540, 1300, 640, '#fff4da', 1), sh(500, 860, 900, 640, '#a9b8f0', 0.8));
  form(ctx, rr(520, 556, 1500, 34, 17), '#ffffff');
  asOne(ctx, 0.45, (c) => form(c, [[1450, 560], [1760, 560], [1690, 590], [1330, 590]], '#6f83d2'));
  towel(ctx, 1610, 500, 290, { layers: 3, l: 0.1, r: 1 });
  const lift = 16 * s2(stretch);
  ctx.drawImage(foamHeap('far', 5, 80, 1300, 360), 560, 590 + 6 * Math.sin(0.6 * t), 1300, 360);
  for (const [x, side] of [[846, -1], [1052, 1]]) { // soles that have earned it, toes up
    const lean = side * (0.1 + 0.05 * Math.sin(1.3 * t) + 0.09 * stretch);
    scaled(ctx, x, 720 - lift, 1.22, (c) => {
      const skin = WHO.you.look.skin;
      form(c, (q) => blob(q, [[-40, 30], [-46, -50], [-60, -120], [-52, -170], [0, -184], [52, -170], [58, -120], [44, -50], [40, 30]], { k: 0.8 }), skin[0], sh(80, -100, 0, -80, '#ffe9cd', 0.95), sh(-70, 20, 0, -70, '#7c4c4d', 0.6));
      for (let i = 0; i < 5; i++) {
        const u = (i - 2) / 2;
        const px = side * -46 + side * i * 23.5;
        const spread = 0.94 + 0.2 * stretch;
        form(c, (q) => q.ellipse(px * spread, -178 - (i === 0 ? 10 : 6 - 5 * i) - 9 * stretch, i === 0 ? 20 : 12.5, (i === 0 ? 27 : 20) + 5 * stretch, 0.1 * u * spread * side, 0, 7), skin[0], sh(px * spread + 26, -190, px * spread - 2, -180, '#fff0da', 0.95), sh(px * spread - 18, -170, px * spread + 4, -186, '#8a5852', 0.5));
      }
    }, lean);
  }
  // foam: three mountain ranges, the nearest one is ours
  ctx.drawImage(foamHeap('middle', 8, 110, 1500, 480), -160, 652 + 8 * Math.sin(0.7 * t + 1), 1500, 480);
  ctx.drawImage(foamHeap('right', 13, 110, 1300, 520), 980, 720 + 8 * Math.sin(0.55 * t + 2), 1300, 520);
  ctx.drawImage(foamHeap('near', 21, 130, 2200, 420), -140, 880 + 10 * Math.sin(0.5 * t), 2200, 420);
  for (let i = 0; i < 14; i++) { // single bubbles go up in the light
    const age = (t * 0.16 + i * 0.137) % 1;
    const [x, y, r] = [300 + ((i * 397) % 1400) + 26 * Math.sin(t + i), 900 - 720 * age, 9 + ((i * 5) % 16)];
    ctx.strokeStyle = rgba('#ffffff', 0.9 * (1 - age));
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    orb(x + r * 0.3, y - r * 0.3, r * 0.6, '#fff3cf', 0.8 * (1 - age))(ctx);
  }
}

// ── 4.23 and 4.24: your threshold, from straight above ─────────────────────────────────────────────
/** A ball robot from above, helmet r px wide; face = angle it looks to */
function helmetAbove(c, x, y, r, face = Math.PI / 2, { tone = ['#a4a9d2', '#fdf4dc', '#5a5fa6'], visor = 1 } = {}) {
  const [base, lit, dark] = tone;
  const round = (px, py, rad) => form(c, dot(px, py, rad), base, sh(px - rad * 0.4, py - rad * 1.1, px + rad * 0.1, py - rad * 0.1, lit, 0.95), sh(px + rad * 0.5, py + rad * 1.1, px, py + rad * 0.1, dark, 0.85));
  const [ux, uy] = [Math.cos(face), Math.sin(face)];
  for (const s of [-1, 1]) round(x - uy * s * r * 1.42, y + ux * s * r * 1.42, r * 0.56);
  form(c, (q) => q.ellipse(x - ux * r * 0.1, y - uy * r * 0.1, r * 1.22, r * 0.98, face + Math.PI / 2, 0, 7), '#8d93c6', sh(x - r, y - r * 1.4, x, y - r * 0.2, lit, 0.8), sh(x + r, y + r * 1.4, x, y + r * 0.1, dark, 0.8));
  round(x, y, r * 0.86);
  if (visor > 0.02) form(c, (q) => { q.arc(x, y, r * 0.87, face - 0.72 * visor, face + 0.72 * visor); q.arc(x - ux * r * 0.02, y - uy * r * 0.02, r * 0.6, face + 0.62 * visor, face - 0.62 * visor, true); q.closePath(); }, '#141a4c', sh(x - r, y - r, x + r * 0.3, y + r * 0.5, '#5b6bc6', 0.6));
}
/** You from above, facing up. spread 0..1 = arms out · turn = radians */
function youAbove(c, x, y, h, { spread = 1, turn = 0, look = WHO.you.look } = {}) {
  scaled(c, x, y, h / 1000, (q) => {
    const [coat, lit, dark] = look.coat;
    for (const s of [-1, 1]) {
      const end = [s * mix(170, 420, spread), mix(60, -60, spread)];
      form(q, limb([[s * 120, 10], [s * mix(180, 270, spread), mix(40, -40, spread)], end], [58, 50, 42]), coat, sh(s * 200 - 60, -160, s * 200, 0, lit, 0.9), sh(s * 200, 130, s * 200, 10, dark, 0.6));
      form(q, dot(end[0] + s * 34, end[1] - 6, 32), look.skin[0], sh(end[0], end[1] - 60, end[0] + s * 30, end[1], '#ffe5c4', 0.9));
    }
    form(q, (p) => p.ellipse(0, 10, 190, 96, 0, 0, 7), coat, sh(-60, -150, 0, 0, lit, 0.95), sh(60, 150, 0, 30, dark, 0.7));
    form(q, dot(0, -10, 84), look.hair, sh(-40, -120, 10, -10, '#8d98dc', 0.8));
  }, turn);
}
const GUEST = dress(['#c77fa0', '#ffe3ea', '#7a3f6b'], 'deep', { hair: '#2a2338' });
/** Somebody in a wheelchair from above, drives upwards. h = height standing */
export function chairAbove(c, x, y, h, { look = GUEST, turn = 0, flat = null } = {}) {
  scaled(c, x, y, h / 1000, (q) => {
    const paint = (path, base, ...steps) => form(q, path, flat ?? base, ...(flat ? [] : steps));
    for (const s of [-1, 1]) {
      paint(rr(s * 214 - 26, -190, 52, 250, 22), '#1a1f52', sh(0, -200, 0, -60, '#dfe6ff', 0.6));
      paint(rr(s * 130 - 16, 170, 32, 104, 14), '#1a1f52');
    }
    paint(rr(-170, -80, 340, 300, 60), '#39407f', sh(0, -120, 0, 80, '#cfdcff', 0.7), sh(0, 240, 0, 90, '#171c4c', 0.8));
    paint(rr(-84, -350, 168, 90, 20), '#39407f', sh(0, -360, 0, -300, '#cfdcff', 0.8));
    for (const s of [-1, 1]) paint(limb([[s * 62, -60], [s * 62, -250], [s * 60, -320]], [62, 52, 36]), look.legs[0], sh(0, -340, 0, -160, '#c8d6ff', 0.6));
    const [coat, lit, dark] = look.coat;
    for (const s of [-1, 1]) { paint(limb([[s * 120, 60], [s * 176, -30], [s * 176, -150]], [54, 48, 40]), coat, sh(s * 170 - 40, -200, s * 170, -40, lit, 0.9)); paint(dot(s * 176, -184, 32), look.skin[0]); }
    paint((p) => p.ellipse(0, 70, 178, 104, 0, 0, 7), coat, sh(-40, -80, 0, 70, lit, 0.95), sh(40, 200, 0, 90, dark, 0.7));
    paint(rr(-150, 140, 300, 46, 20), '#54407e', sh(0, 200, 0, 150, '#261d4d', 0.8));
    paint(dot(0, 40, 84), look.hair, sh(-40, -80, 10, 40, '#b9c4f4', 0.8));
  }, turn);
}
export const LINE_Y = 640;
/** Bubbles of the bath, one for every helmet: from here they come */
const FOAM_AT = (() => { const r = prng(12); return Array.from({ length: 15 }, (_, i) => [120 + (i % 8) * 240 + 90 * r(), 760 + (i > 7 ? 170 : 0) + 90 * r()]); })();
/** part 0..1 = the queue makes way · go 0..1 = the wheelchair's way from inside to the light · arms 0..1 · step = how far they press on · shadows 0..1
 * foam 1..0 = the helmets are still bubbles of the bath · queue true = draws only them */
export function doorFromAbove(ctx, t, { part = 0, go = 0, arms = 1, step = 0, helmets = 1, shadows = helmets, foam = 0, queue: only = false } = {}) {
  if (!only) {
  form(ctx, box(-40, -40, W + 80, LINE_Y + 40), '#f3f5ff', sh(500, -200, 900, 560, '#fffbe8', 1), sh(1990, 640, 1300, 300, '#bccaf6', 0.8));
  // paving under the snow
  ctx.fillStyle = rgba('#c5d1f8', 0.7);
  for (let y = 40; y < LINE_Y - 60; y += 150) ctx.fillRect(0, y, W, 5);
  // the house: walls cut through, boards inside, light through the opening
  form(ctx, box(-40, LINE_Y, W + 80, 500), '#8a78b8', sh(-40, 1100, 700, 800, '#4d4590', 0.9), sh(1980, 1100, 1200, 800, '#4d4590', 0.9));
  for (let x = -20; x < W; x += 118) form(ctx, box(x, LINE_Y, 4, 500), rgba('#5d5299', 0.7));
  const [d0, d1] = [610, 1310];
  form(ctx, [[d0, LINE_Y], [d1, LINE_Y], [d1 + 190, 1120], [d0 + 10, 1120]], '#efe0d2', sh(900, LINE_Y - 30, 1040, 1040, '#fff6de', 1));
  for (let x = 640; x < 1300; x += 118) form(ctx, [[x, LINE_Y], [x + 4, LINE_Y], [x + 60, 1120], [x + 54, 1120]], rgba('#b9a3c4', 0.6));
  form(ctx, rr(700, LINE_Y + 170, 520, 220, 18), '#6f7fd0', sh(700, LINE_Y + 140, 900, LINE_Y + 300, '#cdd9ff', 0.8));
  for (const [x, w] of [[-40, d0 + 40], [d1, W - d1 + 60]]) { form(ctx, box(x, LINE_Y - 46, w, 92), '#2f3a86', sh(x, LINE_Y - 70, x, LINE_Y + 10, '#b9c8ff', 0.6)); }
  form(ctx, box(d0, LINE_Y - 8, d1 - d0, 16), '#e8c05a', sh(0, LINE_Y - 14, 0, LINE_Y + 8, '#fff6d8', 0.8)); // the threshold is one line
  }
  // the queue
  const list = [];
  const r = prng(3);
  for (let row = 0; row < 5; row++) for (let col = 0; col < 3; col++) list.push([960 + (col - 1) * 226 + (row % 2 ? 34 : -34) + 26 * (r() - 0.5), LINE_Y - 126 - row * 168 + 20 * r() + 26 * step * (1 - 0.15 * row), col, row, r()]);
  const shift = ([x, y, col, row, seed]) => { const side = x < 960 ? -1 : 1; const go2 = s2(clamp(part * 1.6 - row * 0.14)); return [x + side * go2 * (col === 1 ? 330 : 190), y - 20 * go2 + 5 * Math.sin(2 * t + 9 * seed), Math.PI / 2 + side * go2 * 0.9 + 0.06 * Math.sin(1.4 * t + 7 * seed)]; };
  if (!only) asOne(ctx, 0.5 * shadows, (c) => { for (const h of list) { const [x, y] = shift(h); form(c, limb([[x, y], [x + 62, y + 190]], [96, 84]), '#5a66b6'); } const [yx, yy] = [960 - 250 * s2(go * 1.6), 846]; form(c, limb([[yx, yy + 8], [yx + 44, yy + 130]], [30, 26]), '#4c3f86'); form(c, limb([[yx - 60 * arms, yy], [yx + 30, yy + 80], [yx + 60 * arms + 30, yy + 10]], [10, 12, 10]), '#4c3f86'); if (go > 0 && go < 1) { const cy = mix(1230, -120, go); form(c, limb([[960, cy], [1000, cy + 120]], [56, 44]), '#5a66b6'); } });
  for (const h of [...list].reverse()) { const [x, y, face] = shift(h); if (helmets > 0) helmetAbove(ctx, ...pointBetween([x, y], FOAM_AT[h[2] + 3 * h[3]], foam), 84 * helmets * mix(1, 0.62, foam), face, foam > 0 ? { tone: ['#a4a9d2', '#fdf4dc', '#5a5fa6'].map((k, i) => mixHex(k, ['#eaeffe', '#ffffff', '#b3c2f3'][i], Math.round(foam * 12) / 12)), visor: 1 - foam } : {}); }
  if (only) return;
  youAbove(ctx, 960 - 250 * s2(go * 1.6), 830 + 4 * Math.sin(2 * t), 250, { spread: arms, turn: 0.5 * s2(go * 1.6) });
  if (go > 0 && go < 1) chairAbove(ctx, 960, mix(1230, -120, go), 420);
}

// ── 4.25: the body that keeps you in ───────────────────────────────────────────────────────────────
/** walk 0..1 = the small figure's way through the body · press 0..1 = both hands against the skin from inside · light 0..1 */
export const SEATED = { x: 900, y: 1990, h: 2120 };
export function bodyThatKeeps(ctx, t, { walk = 1, press = 1, feel = 0, glow = 1 } = {}) {
  // a window on the right gives the only light
  form(ctx, all(), '#b9c8f6', sh(1980, 200, 900, 460, '#fffbec', 1), sh(-80, 700, 700, 500, '#5b6cbd', 0.9));
  form(ctx, box(1430, 70, 560, 760), '#f4f8ff', sh(1990, 40, 1500, 500, '#ffffff', 1), sh(1430, 860, 1600, 560, '#cbdafb', 0.8));
  within(ctx, box(1430, 70, 560, 760), (c) => { for (let i = 0; i < 4; i++) fir(c, 1490 + i * 140, 700, 200 + 50 * ((i * 5) % 3), { tone: ['#b5c6f5', '#ffffff', '#93a8ea'] }); form(c, (q) => { q.moveTo(1400, 706); q.quadraticCurveTo(1700, 670, 2000, 700); q.lineTo(2000, 900); q.lineTo(1400, 900); }, '#f6f8ff', sh(1990, 640, 1600, 760, '#ffffff', 1)); snowfall(c, t, { n: 26, size: 7, area: [1430, 70, 560, 760] }); });
  for (const [x, y, w, h] of [[1396, 40, 36, 830], [1396, 40, 600, 34], [1396, 830, 600, 44], [1690, 70, 22, 760]]) form(ctx, box(x, y, w, h), '#e6ecfe', sh(x + w + 20, 0, x - 10, 0, '#ffffff', 0.9));
  const P0 = SEATED;
  asOne(ctx, 0.5, (c) => { c.translate(P0.x - 430, 40); c.transform(1, 0, 0.12, 1, 0, 0); c.translate(-P0.x, 0); chairSide(c, P0.x, P0.y, P0.h, { flat: '#3f4c9e', arms: 'none', rests: false }); }); // on the wall behind
  const dusk = ['#1f2866', '#a9bdff', '#0d1244'];
  const night = { look: { coat: dusk, skin: dusk, legs: dusk, shoe: dusk[0], hair: '#1b2360', jaw: 1 }, hair: 'bob' };
  ctx.drawImage(art('s4a seated body', W, H, (c) => chairSide(c, P0.x, P0.y, P0.h, { who: night, tone: { base: dusk, cushion: dusk }, arms: 'none', rests: false, l: 0, r: 1, shade: 0.8 })), 0, 0);
  if (glow <= 0) return;
  // the small one inside: at the end both hands lie on the skin
  const [x, y, h] = [mix(740, 898, walk), 948, 330];
  halo(ctx, x + 20, y - 170, 330, '#ffb866', 0.55 * glow);
  const pose = press > 0.02 ? { mix: ['walk', 'wall', s2(press)] } : 'walk';
  faded(ctx, glow, () => pilot(ctx, x, y + 6 * Math.sin(3 * feel), h, { t, yaw: 90, pose, ph: (x - 760) / (h * 0.427), amp: clamp((1 - walk) * 6), glasses: 0 }));
}

// ── 4.26 and 4.27: hands on a rock, and painted people who walk off with their shadows ─────────────
const OCHRE = ['#c07a4a', '#e0a26a', '#a5593f', '#d58c58'];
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
  form(c, all(), '#a294b0', sh(-100, -60, 900, 500, '#c8b6bd', 0.8), sh(2000, 1100, 1000, 600, '#6d6595', 0.9));
  const r = prng(44);
  for (let i = 0; i < 16; i++) { // the rock is folded: soft bulges, all lit from the upper left
    const [x, y, w] = [W * r(), H * r(), 200 + 360 * r()];
    const points = Array.from({ length: 9 }, (_, n) => { const a = (n / 9) * TAU; const q = w * (0.7 + 0.35 * r()); return [x + q * Math.cos(a), y + 0.62 * q * Math.sin(a)]; });
    form(c, (q) => blob(q, points, { k: 0.95 }), null, sh(x - w, y - w * 0.7, x - w * 0.1, y, '#d9c6c4', 0.55), sh(x + w * 0.9, y + w * 0.7, x + w * 0.1, y + w * 0.1, '#5d5688', 0.5));
  }
  for (let i = 0; i < 130; i++) {
    const [x, y, size, roll, left, k] = [W * r(), H * (0.02 + 0.92 * r()), 170 + 150 * r(), -34 + 68 * r(), r() < 0.5, OCHRE[Math.floor(r() * 4)]];
    if (Math.hypot(x - 1060, y - 540) < 300) continue;
    const o = { pose: r() < 0.5 ? POSE.open : POSE.spread, roll, side: left ? 'left' : 'right' };
    const path = handPath(x, y, size, o);
    if (r() < 0.4) { orb(x, y - size * 0.1, size * 0.62, k, 0.95)(c); printed(c, x, y, size, o, (q) => form(q, path, '#9c8eac')); } else printed(c, x, y, size, o, (q) => form(q, path, k, orb(x + 20, y, size * 0.5, '#e9c39c', 0.35)));
  }
}, 1);
/** Torchlight on the rock: warm in its middle, night outside */
function flicker(ctx, t, [x, y, r], dark) {
  const beat = 1 + 0.018 * Math.sin(11 * t) + 0.014 * Math.sin(17.3 * t + 1);
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  orb(x, y, r * beat, '#ffd08a', 0.95)(ctx);
  ctx.restore();
  darkness(ctx, [[x, y, r * beat, 1], [x + 40, y - 20, r * 0.7 * beat, 1]], { dark, colour: '#2b2b66', by: 'multiply' });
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
/** The wet print, still running. wet 0..1 */
function wetHand(ctx, wet) {
  const [x, y, size] = [1060, 452, 440];
  const o = { pose: POSE.open, roll: 4, side: 'left' };
  printed(ctx, x, y, size, o, (c) => {
    form(c, handPath(x + 5, y + 9, size, o), rgba('#54304a', 0.5));
    form(c, handPath(x, y, size, o), mixHex('#c07a4a', '#b9603a', wet), sh(x - 220, y - 420, x + 40, y, '#f0b27c', 0.8), sh(x + 240, y + 160, x + 30, y - 40, '#7a3b3f', 0.7));
  });
  within(ctx, handPath(x, y, size, o), (c) => { for (const [dx, dy, l] of [[-46, -30, 90], [26, -120, 60], [70, 30, 70]]) form(c, limb([[x + dx, y + dy], [x + dx + 14, y + dy - l]], [7, 4]), rgba('#fff0d8', 0.85 * wet)); });
  for (const [dx, len] of [[-30, 120], [38, 84], [84, 150]]) form(ctx, limb([[x + dx, y + 100], [x + dx + 3, y + 110 + len * wet]], [6, 7]), '#b9603a', sh(x + dx - 10, 0, x + dx + 4, 0, '#f4c096', 0.8));
}
/** 4.26 and 4.27. spot = [x, y, r] of the torch · wet 0..1 = how fresh one print is · go = px they have walked · off 0..1 = the painted ones come off the rock · coat 0..1 = the last one gets a yellow coat · last false = without the one in the coat */
export const LAST_WALKER = { x: 620, y: 800, h: 250 };
export function paintedPeople(ctx, t, { go = 0, off = 1, coat = 0, wet = 1, spot = [960, 620, 900], dark = 0.9, last = 1 } = {}) {
  ctx.drawImage(rockWall(), 0, 0);
  wetHand(ctx, wet);
  const ledge = 806;
  form(ctx, (c) => { c.moveTo(-60, ledge - 16); c.bezierCurveTo(400, ledge + 14, 900, ledge - 20, 1300, ledge + 6); c.bezierCurveTo(1600, ledge + 16, 1800, ledge - 10, 1990, ledge); c.lineTo(1990, 1140); c.lineTo(-60, 1140); }, '#8a7ba0', sh(400, ledge - 40, 700, ledge + 130, '#e3cabb', 0.9), sh(1000, 1140, 1000, 900, '#4a4380', 0.9));
  for (let i = last > 0 ? 0 : 1; i < 5; i++) faded(ctx, i ? 1 : last, () => {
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
const crest = (x) => 470 + 250 * (Math.abs(x - 1180) / 1180) ** 1.7;
export const HILL_YOU = { x: 690, y: 838, h: 118 };
/** walk = px along the road · cans 0..1 = the wedding car's tins hop over the crest and away · wave 0..1 = a white cloth waves there and sinks */
export function hillOfMissed(ctx, t, { walk = 0, cans = null, cloth = null, you = true, shade = you ? 1 : 0, word = 1 } = {}) {
  form(ctx, all(), '#6f8be0', sh(960, -80, 960, 360, '#3650b4', 0.9), sh(960, 620, 960, 240, '#ffdcb4', 1));
  halo(ctx, 1180, 480, 900, '#ffe9c2', 0.85);
  const r = prng(6);
  for (let i = 0; i < 26; i++) orb(W * r(), 250 * r(), 5 + 3 * r(), '#ffffff', 0.5 + 0.4 * Math.sin(2 * t + i))(ctx);
  if (cans !== null) { // tins jump behind the car that has gone already
    const words1 = lin(0.02, 0.2, cans);
    type(ctx, 'WEDDING', 1180, 268, { size: 150, font: 'serif', color: '#fffaf0', align: 'center', sp: 8, a: word * (words1 * (1 - lin(0.9, 1, cans))) });
    const lead = [1240 + 240 * cans, crest(1240) - 6 + 90 * cans];
    for (let i = 0; i < 6; i++) {
      const x = lead[0] - 64 - i * 70;
      const y = lead[1] - 26 - 62 * Math.abs(Math.sin(7.5 * cans * 2 + i * 1.35)) + 60 * cans * cans;
      ctx.strokeStyle = '#2b3576'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(...lead); ctx.quadraticCurveTo(mix(lead[0], x, 0.5), y - 26, x, y); ctx.stroke();
      ctx.save(); ctx.translate(x, y); ctx.rotate(1.1 * Math.sin(9 * cans + 2 * i));
      ctx.scale(1.7, 1.7);
      form(ctx, rr(-15, -20, 30, 40, 5), '#46549e', sh(-22, 0, -4, 0, '#fff2d0', 0.95));
      form(ctx, box(-15, -12, 30, 4), '#26306f');
      ctx.restore();
    }
  }
  if (cloth !== null) {
    type(ctx, 'GOODBYE', 1180, 268, { size: 150, font: 'serif', color: '#fffaf0', align: 'center', sp: 8, a: word * (lin(0.02, 0.18, cloth)) });
    const down = 190 * s2(lin(0.62, 1, cloth)) + 200 * (1 - s2(lin(0, 0.17, cloth)));
    const [hx, hy] = [1180, crest(1180) - 128 + down];
    const tilt = 0.55 * Math.sin(8.5 * cloth * 1.1) * (1 - 0.4 * lin(0.6, 1, cloth));
    form(ctx, limb([[1176, hy + 200], [1180, hy + 60], [hx + 60 * tilt, hy]], [15, 13, 10]), '#26306f');
    const at = [hx + 60 * tilt, hy];
    form(ctx, (c) => blob(c, [at, [at[0] + 60 - 70 * tilt, at[1] - 34], [at[0] + 128 - 130 * tilt, at[1] - 12 + 22 * Math.sin(12 * cloth)], [at[0] + 120 - 120 * tilt, at[1] + 42], [at[0] + 50 - 60 * tilt, at[1] + 34 + 14 * Math.sin(12 * cloth + 1)]], { k: 0.8 }), '#ffffff', sh(at[0] + 150, at[1] + 60, at[0] + 30, at[1], '#aab9f2', 0.8));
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
/** The two hands, open like bowls at both edges of the picture. shut 0..1 = they close round nothing */
export const TWO_HANDS = { left: [216, 806, 590], right: [1704, 806, 590] };
export const handOf = (side, shut, t) => {
  const pose = mixPose(mixPose(POSE.bowl, POSE.open, 0.35 + 0.06 * Math.sin(1.1 * t + side)), POSE.fist, shut);
  return { look: side < 0 ? WHO.you.look : OTHER, pose, side: side < 0 ? 'right' : 'left', yaw: 38 * -side * -1 * (side < 0 ? 1 : -1), roll: side < 0 ? 84 : -84, l: side < 0 ? 0.25 : 1, r: side < 0 ? 1 : 0.25, top: 0.7, under: 0, shade: 0.5 };
};
/** One of the two hands, large as the hills. hands 0..1 = it comes out of the middle to its edge, up 0..1 = from below into the picture */
export function bigHand(ctx, t, side, { hands = 1, up = 1, phone: tele = 0, shut = 0, shadow = 1 } = {}) {
  const [x, low, size] = side < 0 ? TWO_HANDS.left : TWO_HANDS.right;
  const y = low + 620 * (1 - up);
  const o = handOf(side, shut, t);
  const out = -(1 - hands) * 820 * side;
  asOne(ctx, 0.4 * hands * shadow, (c) => { c.translate(out - side * 6, 66); form(c, handPath(x, y, size, o), '#1f4a66'); });
  hand(ctx, x + out, y, size, side < 0 && tele > 0 ? { ...o, holds: undefined } : o);
  if (side < 0 && tele > 0) { // the telephone lies in it, no larger than a finger
    const at = handAt(x, y, size, o).palm;
    ctx.save(); ctx.translate(at[0] + 34, at[1] - 26 - 40 * (1 - tele)); ctx.rotate(-0.12); ctx.scale(1.5 * tele, 1.5 * tele);
    form(ctx, limb([[-62, 16], [-46, -26], [0, -42], [46, -26], [62, 16]], [15, 15, 14, 15, 15]), '#2f3a86', sh(-20, -70, 10, -24, '#b9c8ff', 0.8));
    for (const s of [-1, 1]) form(ctx, rr(s * 58 - 25, 4, 50, 30, 11), '#26307a', sh(s * 58 - 30, 0, s * 58 + 14, 20, '#b9c8ff', 0.7));
    ctx.restore();
  }
}
export const wayAcross = (u) => [mix(560, 1360, u) + 46 * Math.sin(u * TAU), 792 - 128 * Math.sin(Math.PI * u) + 16 * Math.sin(u * 12), 1 - 0.5 * Math.sin(Math.PI * u)];
/**
 * walk 0..1 = your way along the road · voice 0..1 = the ring of your voice flies over it · face 0..1 = the screen follows · phone 0..1 = the left hand holds a telephone · shut 0..1 · you 0..1 · hands 0..1 = they come out of the middle to the edges · without = −1 or 1: that hand is not there, 0 = neither
 */
export function betweenHands(ctx, t, { walk = 0.2, voice = null, face = null, phone: tele = 0, shut = 0, you = 1, shade = you, hands = 1, without = null } = {}) {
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
    form(q, (c) => { c.moveTo(-60, 640); c.bezierCurveTo(400, 560, 700, 640, 960, 610); c.bezierCurveTo(1300, 640, 1500, 560, 1990, 640); c.lineTo(1990, 1140); c.lineTo(-60, 1140); }, '#9fc7b8', sh(960, 560, 960, 800, '#fdf3cf', 0.9), sh(960, 1140, 960, 860, '#4f8f97', 0.85));
    // a river runs through the middle towards us
    form(q, (c) => { c.moveTo(930, 616); c.bezierCurveTo(1010, 680, 830, 720, 900, 800); c.bezierCurveTo(970, 880, 760, 960, 700, 1140); c.lineTo(1240, 1140); c.bezierCurveTo(1180, 980, 1090, 900, 1040, 800); c.bezierCurveTo(990, 720, 1090, 680, 962, 616); }, '#7fb0ee', sh(960, 610, 960, 900, '#fffbe6', 0.95), sh(960, 1140, 960, 960, '#4a78cf', 0.8));
    const r = prng(23);
    for (let i = 0; i < 34; i++) { const [x, y] = [420 + 1080 * r(), 640 + 210 * r()]; if (Math.abs(x - 960) < 120) continue; const h = 26 + (y - 620) * 0.34; asOne(q, 0.35, (c) => form(c, [[x - h * 0.2, y], [x + h * 0.2, y], [x + (x - 960) * 0.16, y + h * 0.9]], '#2f6d7c')); fir(q, x, y, h, { tone: ['#4f9d8f', '#fff3cc', '#2b6b78'] }); }
    // the long road, with a bridge
    const road = Array.from({ length: 40 }, (_, i) => wayAcross(i / 39));
    form(q, [...road.map(([x, y, w]) => [x, y - 13 * w]), ...[...road].reverse().map(([x, y, w]) => [x, y + 13 * w])], '#f3e6d0', sh(960, 540, 960, 800, '#ffffff', 0.7));
  }), 0, 0);
  for (const side of [-1, 1]) if (without !== 0 && without !== side) bigHand(ctx, t, side, { hands, phone: tele, shut });
  if (shade > 0) {
    const [x, y, k] = wayAcross(walk);
    const h = 104 * k;
    asOne(ctx, 0.5 * shade, (c) => form(c, limb([[x, y], [x + (x - 960) * 0.1, y + h * 0.7]], [9 * k, 6 * k]), '#1f4a66'));
    faded(ctx, you, () => personS(ctx, x, y + 2, h, { look: WHO.you.look, hair: 'short', ph: (walk * 900) / (h * 0.6), amp: 1, l: 0.7, r: 0.9, shade: 0.35 }));
  }
  const fly = (u, high) => [mix(470, 1440, u), 620 - high * Math.sin(Math.PI * u)];
  if (voice !== null && voice > 0 && voice < 1.02) {
    const [x, y] = fly(voice, 330);
    halo(ctx, x, y, 210, '#ffd08a', 0.9);
    for (const [size, a] of [[64, 1], [96, 0.6], [130, 0.3]]) { const beat = size * (1 + 0.08 * Math.sin(14 * t - size)); form(ctx, (c) => { c.ellipse(x, y, beat, beat * 0.92, 0, 0, TAU); c.moveTo(x + beat - 9, y); c.ellipse(x, y, beat - 9, beat * 0.92 - 9, 0, 0, TAU, true); }, rgba('#e98f3a', a)); }
    type(ctx, 'VOICE', x, y - 156, { size: 92, font: 'serif', color: SNOW.ink, align: 'center', sp: 4 });
  }
  if (face !== null && face > 0 && face < 1) {
    const [x, y] = fly(face, 250);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.12 + 0.24 * face);
    const small = 1 - s2(lin(0.86, 1, face)); // it lands in the other hand
    ctx.scale(small, small);
    halo(ctx, 0, 0, 260, '#ffffff', 0.9);
    form(ctx, rr(-74, -52, 148, 104, 15), '#2f3a86', sh(-90, -60, 0, 0, '#b9c8ff', 0.8));
    form(ctx, rr(-64, -42, 128, 84, 8), '#fdfbf2');
    within(ctx, rr(-64, -42, 128, 84, 8), (c) => { form(c, dot(0, -8, 22), WHO.you.look.coat[0]); form(c, (q) => q.ellipse(0, 46, 42, 32, 0, 0, 7), WHO.you.look.coat[0]); });
    ctx.restore();
    type(ctx, 'FACE', x, y - 92, { size: 92, font: 'serif', color: SNOW.ink, align: 'center', sp: 4, a: lin(0.02, 0.1, face) * (1 - lin(0.84, 0.94, face)) });
  }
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
  const q = [[806, 540], [964, 568], [964, 706], [806, 676]];
  form(ctx, [[794, 524], [978, 556], [978, 722], [794, 690]], '#ffffff', sh(990, 720, 860, 600, '#a9b9f2', 0.8));
  form(ctx, q, '#ffdc92', sh(780, 520, 900, 640, '#fff6d6', 0.9), sh(980, 720, 900, 640, '#f2ab62', 0.5));
  if (someone > 0) within(ctx, q, (c) => { faded(c, someone, () => { form(c, dot(888, 616 + 2 * Math.sin(1.3 * t), 27), '#46407f', sh(850, 580, 890, 616, '#ffe3ac', 0.5)); form(c, (z) => blob(z, [[836, 720], [842, 662], [888, 644], [934, 668], [942, 730]], { k: 0.8 }), '#46407f', sh(820, 640, 880, 680, '#ffe3ac', 0.5)); form(c, limb([[928, 690], [946, 650], [940, 618]], [11, 9, 8]), '#46407f'); }); });
  form(ctx, [[882, 552], [890, 554], [890, 694], [882, 692]], '#ffffff');
  form(ctx, [[806, 604], [964, 634], [964, 641], [806, 611]], '#ffffff');
}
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
  if (walker !== null) { const [x, y] = path(walker); const h = 96; asOne(ctx, 0.5, (c) => form(c, limb([[x, y], [x + 110, y + 42]], [9, 6]), '#5a6cc0')); personS(ctx, x, y, h, { look: GUEST, hair: 'bun', ph: x / (h * 0.6), amp: 1, l: 1, r: 0.3, shade: 0.4 }); }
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
  for (let i = 0; i < 9; i++) { form(c, box(60 + i * 230, 440, 14, 150), '#4a6394', sh(50 + i * 230, 0, 80 + i * 230, 0, '#dbe6ff', 0.7)); form(c, limb([[67 + i * 230, 446], [182 + i * 230, 520], [297 + i * 230, 446]], [3, 3, 3]), '#4a6394'); }
}
/** dark 0..1 = everything below her shoulders lies in the shade · name 0..1 · chair as chairBack */
export const AT_RIVER = { x: 1130, y: 1500, h: 1560 };
export function georgenasWindow(ctx, t, { name = 1, turn = 0, dark = 1 } = {}) {
  within(ctx, all(), (c) => riverView(c, t));
  rain(ctx, t, [60, 40, 1800, 900], { n: 90 });
  // frame: tall panes, a deep sill
  for (const [x, w] of [[-40, 104], [640, 30], [1640, 30], [1872, 90]]) form(ctx, box(x, -40, w, 1160), '#8ea1d8', sh(x + w + 10, 0, x, 0, '#ffffff', 0.7));
  form(ctx, box(-40, -40, W + 80, 78), '#8ea1d8', sh(0, 50, 0, -20, '#ffffff', 0.5));
  form(ctx, box(-40, 880, W + 80, 300), '#5a6cb4', sh(560, 870, 560, 920, '#f2f5ff', 0.95), sh(960, 1120, 960, 940, '#27336f', 0.9));
  type(ctx, 'GEORGENA', 352, 214, { size: 106, font: 'serif', color: SNOW.ink, align: 'center', sp: 4, a: name });
  type(ctx, 'MORAN', 352, 322, { size: 106, font: 'serif', color: SNOW.ink, align: 'center', sp: 4, a: name });
  const G = AT_RIVER;
  chairBack(ctx, G.x, G.y, G.h, { t, kind: 'georgena', turn, nod: 0.05 * Math.sin(0.8 * t), away: 1 - 0.5 * Math.abs(turn), l: 1, r: 0.55, shade: 0.4, light: '#ffffff' });
  form(ctx, all(), null, sh(G.x, 1180, G.x + 40, 520, '#101a4c', 0.94 * dark), sh(G.x + 300, 1080, G.x + 260, 660, '#101a4c', 0.6 * dark));
}

// ── 4.37 to 4.39: the whole coast between her and her sisters ──────────────────────────────────────
/** The gate of the pole here: a real small door on its mast, so that somebody can climb in */
export const MUSEUM_POLE = { x: 1392, y: 902, h: 470, door: [1392, 654, 92] };
export const HER_PANE = [150, 96, 520, 330]; // x, y, w, h
const coastLine = (u) => [mix(980, 560, u) + 60 * Math.sin(u * 9) + 26 * Math.sin(u * 23), mix(-60, 1140, u)];
/** The thread from her window to the little door */
export const LONG_THREAD = { from: [430, 372], to: [1366, 650], more: { slack: 0.1, sway: 9 } };
/**
 * run 0..1 = the amber figure on the thread, null = not there · inside 0..1 = it stands in the open door · both 0..1 = a second one climbs in beside it · wave 0..1 · wife 0..1 = she sits beside Georgena
 * grown 0..1 = the thread · names = [portland, san francisco]
 · part = 'back' without the sisters and the pole, 'front' only them */
export function theCoast(ctx, t, { run = null, inside = 0, open = 0, both = 0, wave = 0, wife = 0, grown = 0, names = [1, 1], sisters = 1, apart = 0, part = null } = {}) {
  const P0 = MUSEUM_POLE;
  const shade = '#6c6fb4';
  const crowd = [[1206 - apart, 896, 500, WHO.sisterOne, 1], [1640 + apart, 896, 480, WHO.sisterTwo, -1]];
  const wild = wave * Math.sin(17 * t);
  if (part !== 'front') {
    theLand(ctx, t, { wife, names });
    ctx.drawImage(art('s4a shadows at the museum', W, H, (q) => asOne(q, 0.5, (c) => { for (const [x, y, h, who] of crowd) { c.save(); c.translate(x, y); c.transform(1, 0, -0.9, -0.22, 0, 0); personF(c, 0, 0, h, { look: flatLook(shade), hair: who.hair }); c.restore(); } c.save(); c.translate(P0.x, P0.y); c.transform(1, 0, -0.9, -0.22, 0, 0); pole(c, 0, 0, P0.h, { yaw: 60, tint: shade }); c.restore(); })), 0, 0);
    // the thread comes round behind her sister to the little door
    const L = LONG_THREAD;
    if (grown > 0) thread(ctx, L.from, L.to, { ...L.more, t, grown, width: 4, pulse: inside > 0.5 ? (t * 0.55) % 1 : null, glow: 1 });
    if (run !== null) {
      const at = threadAt(L.from, L.to, clamp(run), { ...L.more, t });
      const [x, y] = Array.isArray(at) ? at : [at.x, at.y];
      const h = 124 * s2(lin(0, 0.07, run));
      halo(ctx, x, y - h * 0.5, 130, '#ffb866', 0.8 * lin(0, 0.07, run));
      if (h > 4) pilot(ctx, x, y + 4, h, { t, yaw: 90, pose: 'walk', ph: (run * 980) / (h * 0.427), amp: 1, glasses: 0 });
    }
  }
  if (part === 'back') return;
  if (sisters > 0) for (const [x, y, h, who, way] of crowd) personF(ctx, x, y, h, { t, look: who.look, hair: who.hair, turn: way * 0.8, nod: 0.12 * Math.sin(2.1 * t + x), arms: 'down', l: 1, r: 0.35, shade: 0.35 });
  pole(ctx, P0.x, P0.y, P0.h, { t, yaw: 62, lift: 0.62 + 0.3 * wave + 0.12 * wild, out: 0.12 + 0.2 * wave, grip: 0.2 + 0.4 * wild, twist: 0.5, look: -40 + 24 * wild, lean: 0.035 * wild, light: 0.4 + 0.5 * inside, lamp: inside > 0.4 ? SHELL_LIGHT : undefined, tone: { l: 1, r: 0.4, shade: 0.35, light: '#fff3d2' }, ground: 0, tag: null });
  const [dx, dy, dw] = P0.door;
  chestDoor(ctx, dx, dy, dw, { open, hinge: 'right', light: Math.max(inside, 0.2), inside: (c, { w, h }) => {
    form(c, box(-w, -h * 1.2, 2 * w, h * 1.4), '#ffe0a0', sh(-w, 0, w * 0.4, -h * 0.5, '#f5a94e', 0.7));
    if (inside > 0) pilot(c, -0.22 * w * both, 0, h * 0.8, { t, pose: 'steer', yaw: 10, glasses: 0 });
    if (both > 0) pilot(c, mix(0.9 * w, 0.24 * w, s2(both)), 0, h * 0.76, { t: t + 1, pose: both < 1 ? 'walk' : 'steer', yaw: both < 1 ? -90 : -10, ph: both * 2, amp: 1, glasses: 0, hair: 'bun' });
  } });
}
/** Sea and land, her room in the north, the museum in the south */
function theLand(ctx, t, { wife, names }) {
  // sea left, land right, one strip of daylight between
  form(ctx, all(), '#5f8fdc', sh(-100, 1100, 500, 500, '#3a62bd', 0.9), sh(900, 200, 300, 500, '#a9d0fa', 0.8));
  const shore = Array.from({ length: 41 }, (_, i) => coastLine(i / 40));
  for (const [off, a] of [[-74, 0.35], [-46, 0.55], [-22, 0.9]]) form(ctx, [...shore.map(([x, y]) => [x + off + 7 * Math.sin(1.2 * t + y * 0.02), y]), [2000, 1140], [2000, -60]], rgba('#ffffff', a));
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
  // her room in the north, cut open, under its own rain
  const [px, py, pw, ph] = HER_PANE;
  asOne(ctx, 0.4, (c) => form(c, [[px + pw + 20, py + 10], [px + pw + 96, py + 70], [px + pw + 96, py + ph + 100], [px + 80, py + ph + 100], [px, py + ph + 20]], '#274a8e'));
  form(ctx, rr(px - 22, py - 22, pw + 44, ph + 44, 10), '#eef2ff', sh(px + pw + 40, py + ph, px + 200, py + 100, '#9fb0ea', 0.8));
  within(ctx, box(px, py, pw, ph), (c) => {
    c.save(); c.translate(px, py - 14); c.scale(pw / W, pw / W); withUnit(pw / W, () => riverView(c, t)); c.restore();
    rain(c, t, [px, py, pw, ph], { n: 34, a: 0.8 });
    const [gx, gy, gh] = [px + mix(270, 200, s2(wife)), py + ph + 150, 470];
    chairBack(c, gx, gy, gh, { t, kind: 'georgena', turn: 0.2 * s2(wife), l: 1, r: 0.7, shade: 0.5 });
    if (wife > 0) { const wx = mix(px + pw + 120, px + 356, s2(wife)); personF(c, wx, gy + 4, 470, { t, back: 1, sit: 1, away: 0.9, turn: -0.3, look: WHO.wife.look, hair: 'bob', arms: 'down', l: 1, r: 0.6, shade: 0.5 }); }
    form(c, box(px, py + ph - 26, pw, 40), '#7488cc');
  });
  form(ctx, box(px + pw * 0.62 - 7, py, 14, ph * 0.93), '#eef2ff');
  type(ctx, 'PORTLAND', px + pw / 2, py + ph + 116, { size: 84, font: 'serif', color: '#ffffff', align: 'center', sp: 4, a: names[0] });
  // the museum in the south: broad steps, a tall gate, sun from the left
  ctx.drawImage(art('s4a museum', W, H, (q) => {
    asOne(q, 0.42, (c) => form(c, [[1990, 300], [2100, 340], [2100, 1100], [1300, 1100], [1300, 1000]], '#3f6a7c'));
    form(q, box(1130, 356, 800, 520), '#f7f1e6', sh(1080, 300, 1500, 640, '#fffef6', 1), sh(1960, 900, 1700, 560, '#b5b3e0', 0.8));
    form(q, [[1096, 362], [1540, 196], [1990, 362]], '#fdfaf2', sh(1080, 260, 1460, 330, '#ffffff', 1), sh(1990, 380, 1640, 300, '#b0b2e2', 0.8));
    form(q, box(1096, 356, 900, 26), '#cfcdea');
    form(q, (c) => { c.moveTo(1420, 876); c.lineTo(1420, 560); c.arc(1540, 560, 120, Math.PI, 0); c.lineTo(1660, 876); c.closePath(); }, '#3f61b8', sh(1660, 880, 1500, 600, '#1f3a86', 0.9), sh(1400, 440, 1500, 620, '#9fc4ff', 0.7)); // the tall gate, blue light in it
    for (const x of [1170, 1300, 1720, 1850]) form(q, box(x, 384, 62, 492), '#ffffff', sh(x + 76, 0, x + 20, 0, '#aeb2e4', 0.95));
    for (let i = 0; i < 5; i++) form(q, box(1100 - i * 44, 876 + i * 30, 900 + i * 44, 32), i % 2 ? '#ece6e4' : '#fbf6ec', sh(1060 - i * 44, 0, 1500, 0, '#ffffff', 0.9), sh(0, 910 + i * 30, 0, 890 + i * 30, '#b5b3dc', 0.5));
  }), 0, 0);
  type(ctx, 'SAN FRANCISCO', 1540, 334, { size: 74, font: 'serif', color: SNOW.ink, align: 'center', sp: 2, a: names[1] });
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
  const [hx, hy] = [-440, -96 + 64 * shake];
  form(c, limb([[-70, -290], [-240, -150 + 20 * shake], [hx + 60, hy + 4]], [52, 44, 34]), suit[0], lit(-300, -320, -200, -210), sh(-200, -110, -220, -190, suit[2], 0.8));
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
/** The water behind the glass with its light from above. Used again behind the mirror images */
export function blueWall(ctx, t, { fish = 1, floor = 938 } = {}) {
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
    const [x, y] = [960 + (500 + 60 * Math.sin(i)) * Math.cos(a), 300 + 130 * Math.sin(a) + 34 * Math.sin(i * 2.4)];
    const way = -Math.sin(a) > 0 ? 1 : -1;
    const s = 15 + 6 * Math.sin(i * 7);
    form(ctx, (c) => { c.moveTo(x + way * s * 1.6, y); c.quadraticCurveTo(x, y - s * 0.9, x - way * s * 1.2, y); c.lineTo(x - way * s * 2.1, y - s * 0.7); c.lineTo(x - way * s * 2.1, y + s * 0.7); c.lineTo(x - way * s * 1.2, y); c.quadraticCurveTo(x, y + s * 0.9, x + way * s * 1.6, y); }, Math.sin(a) < 0 ? '#eafcff' : '#1f56a8');
  }
}
export const TANK_CLOSE = { zoom: 3.3, from: [926, 762], at: [926, 566] };
/** drop 0..1 = the diver comes down · near 0..1 = the camera goes in · shake = −1..1 the common beat · signs: robot −1 flat … 1 closed, diver = a POSE · droop 0..1 = the gripper hangs its head · flip 0..1 · applause 0..1 · leave 0..1 = both go */
export function aquarium(ctx, t, { drop = 1, near = 0, shake = 0, grip = 1, sign = POSE.fist, droop = 0, flip = 0, applause = 0, leave = 0 } = {}) {
  const N = TANK_CLOSE;
  const z = N.zoom ** near;
  const u = N.zoom === 1 ? near : (z - 1) / (N.zoom - 1);
  placed(ctx, pointBetween(N.from, N.at, u), z, N.from, (c) => {
    blueWall(c, t);
    const [x, y, h] = [1080 + 300 * leave, mix(-160, 772, s2(drop)) - 1100 * leave, 250];
    if (applause > 0) bubbles(c, t, 1010, 860, { n: Math.round(190 * applause), spread: 900, high: 900, size: 15, a: Math.min(1, applause * 2), seed: 31 });
    bubbles(c, t, x - 24, y - 150, { n: 16, spread: 60, high: 420, size: 9 });
    scaled(c, x, y - 90 * Math.sin(Math.PI * flip), h / 1000, (q) => diver(q, t, { sign, shake, kick: Math.sin(Math.PI * flip) }), 0.06 * Math.sin(1.3 * t) + TAU * flip);
    // the glass has a frame; the hall in front of it is dark, blue light lies on its floor
    form(c, box(-200, 938, W + 400, 400), '#17225e', sh(960, 920, 960, 1040, '#6fb4ee', 0.95));
    form(c, box(-200, 926, W + 400, 16), '#0f1748');
    for (const px of [452, 1468]) form(c, box(px - 9, -200, 18, 1130), rgba('#173a86', 0.75), sh(px - 16, 0, px, 0, '#c9f3fb', 0.6));
    const P0 = { x: 806, y: 972 + 420 * s2(leave), h: 236 };
    cast(c, P0.x, P0.y, { long: 0.34, skew: -0.1, a: 0.6 }, (q) => pole(q, 0, 0, P0.h, { yaw: 88, tint: '#0c1240', lift: 0.7, out: 0.3 }));
    pole(c, P0.x, P0.y, P0.h, { t, yaw: 84, lift: 0.92 + 0.07 * shake - 0.12 * droop, out: 0.34, grip, droop, look: -30, nod: -0.7 * droop, light: 0.8, lamp: SHELL_LIGHT, shine: 0.8, tone: { l: 0.35, r: 1, shade: 0.45, light: '#c9f6ff' }, ground: 0, tag: null });
  });
}
const SHELL_LIGHT = '#ffc46b'; // a person is inside

// ── 4.43 to 4.46: the mirror image ─────────────────────────────────────────────────────────────────
export const MIRROR = [720, 250, 480]; // the clip opens from here
/** machine, porto, her 0..1 = what the image in the middle is: cool machine, rain and a window in Portland, Georgena · clear 0..1 = the bubbles have gone · rise 0..1 = the three come up in front of us · wall 0..1 = the water behind the glass */
export function inTheGlass(ctx, t, { machine = 0, porto = 0, her = 0, clear = 1, rise = 1, wall = 1 } = {}) {
  faded(ctx, wall, (c) => blueWall(c, t, { fish: 0.5 }));
  if (clear < 1) bubbles(ctx, t, 960, 1000, { n: Math.round(170 * (1 - clear)), spread: 1500, high: 1100, size: 22, seed: 31, a: (1 - clear) * lin(0, 0.35, rise) });
  // mirror images: paler than the people, higher than their heads, because the camera stands above them
  const image = (draw, alpha) => { if (alpha > 0.002) { ctx.save(); ctx.globalAlpha *= alpha; ctx.drawImage(draw, 0, 0); ctx.restore(); } };
  const low = 860;
  image(art('s4a mirror sisters', W, H, (c) => {
    personF(c, 470, low, 700, { look: WHO.sisterOne.look, hair: 'bob', turn: 0.35, l: 0.2, r: 1, shade: 0.3 });
    personF(c, 1452, low, 680, { look: WHO.sisterTwo.look, hair: 'short', turn: -0.35, l: 1, r: 0.2, shade: 0.3 });
    c.globalCompositeOperation = 'destination-out';
    c.fillStyle = 'rgba(0,0,0,0.34)';
    c.fillRect(0, 0, W, H);
    form(c, all(), null, sh(960, 900, 960, 560, '#000000', 1));
  }), lin(0.4, 1, rise));
  const blurred = soft('s4a mirror unclear', W, H, (c) => { form(c, (q) => blob(q, [[830, 860], [840, 470], [900, 396], [1020, 396], [1080, 470], [1090, 860]], { k: 0.7 }), '#cfe2f2'); form(c, dot(960, 320, 82), '#e6edf4'); }, 90, 4);
  image(blurred, 0.85 * (1 - Math.max(machine, porto, her)) * lin(0.4, 1, rise));
  image(art('s4a mirror machine', W, H, (c) => {
    pole(c, 960, low, 660, { yaw: 30, lift: 0.6, out: 0.3, light: 1, shine: 1, tone: { l: 1, r: 1, shade: 0.2, light: '#c9ffff' }, ground: 0, tag: null });
    c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(90,226,240,0.5)'; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'destination-out'; form(c, all(), null, sh(960, 900, 960, 600, '#000000', 1));
  }), machine * (1 - her));
  if (machine > 0) halo(ctx, 960, 300, 260, SOFTWARE.lit, 0.5 * machine * (1 - Math.max(porto, her)));
  if (porto > 0) { // a window far away shines through
    faded(ctx, porto * (1 - 0.72 * her), () => {
      const q = [MIRROR[0] - 10, 170, 500, 420];
      halo(ctx, 960, 380, 420, '#eaf4ff', 0.8);
      within(ctx, rr(...q, 12), (c) => { c.save(); c.translate(q[0], q[1] - 40); c.scale(0.3, 0.42); withUnit(0.36, () => riverView(c, t)); c.restore(); rain(c, t, q, { n: 60, a: 0.95 }); });
      for (const b of [[q[0] - 12, q[1] - 12, 524, 14], [q[0] - 12, q[1] + 418, 524, 16], [q[0] - 12, q[1], 14, 420], [q[0] + 498, q[1], 14, 420], [q[0] + 330, q[1], 10, 420]]) form(ctx, box(...b), rgba('#f4f8ff', 0.95));
    });
  }
  if (her > 0) {
    halo(ctx, 960, 420, 470, '#fff3d0', 0.6 * her);
    image(art('s4a mirror her', W, H, (c) => {
      // she sits upright, seen from the front, her chair behind her
      const [x, y, k] = [960, 1010, 0.92];
      scaled(c, x, y, k, (q) => {
        form(q, rr(-86, -870, 172, 84, 34), '#2f3f6e', sh(100, 0, 40, 0, '#ffdf9c', 0.9), sh(-100, 0, -40, 0, '#c8dcff', 0.8));
        form(q, rr(-132, -770, 264, 420, 60), '#2f3f6e', sh(150, 0, 96, 0, '#ffdf9c', 0.9), sh(-150, 0, -96, 0, '#c8dcff', 0.8));
        personF(q, 0, -96, 1000, { sit: 1, look: WHO.georgena.look, hair: 'short', arms: 'none', l: 0.7, r: 1, shade: 0.2 });
        for (const s of [-1, 1]) { form(q, limb([[s * 96, -648], [s * 166, -500], [s * 176, -440]], [47, 45, 40]), WHO.georgena.look.coat[0], sh(s * 230, 0, s * 168, 0, '#ffdf9c', s > 0 ? 1 : 0.7)); form(q, rr(s * 180 - 36, -424, 72, 40, 16), '#2f3f6e', sh(0, -430, 0, -400, '#c8dcff', 0.8)); }
      });
      c.globalCompositeOperation = 'destination-out'; form(c, all(), null, sh(960, 960, 960, 700, '#000000', 1));
    }), her);
  }
  // the hall, dark, with the three from behind
  faded(ctx, wall, () => { form(ctx, box(-40, 948, W + 80, 200), '#141d56', sh(960, 930, 960, 1040, '#5fa3e4', 0.95)); form(ctx, box(-40, 936, W + 80, 16), '#0d1444'); });
  const [fy, scale] = [1330 + 760 * (1 - rise), 820];
  for (const [x, who, way] of [[470, WHO.sisterOne, 0.35], [1452, WHO.sisterTwo, -0.35]]) personF(ctx, x, fy, scale, { t, back: 1, away: 1, turn: way * (0.6 + 0.4 * her), look: who.look, hair: who.hair, arms: 'down', l: x < 900 ? 0.3 : 1, r: x < 900 ? 1 : 0.3, shade: 0.8 });
  pole(ctx, 960, fy - 20, 690, { t, yaw: 176, lift: 0.7, out: 0.3, light: 0.6, lamp: SHELL_LIGHT, tone: { l: 0.7, r: 0.7, shade: 0.75, light: '#c9f6ff' }, ground: 0, tag: null });
}

/** The strip on the back wall as it stands on the screen: [x, y, w, h] */
export const BACK_STRIP = [ROOM.left, BAND[0], ROOM.right - ROOM.left, BAND[1] - BAND[0]];
/** Place and radius of picture 0 on the left wall */
export const FIRST_STOP = (() => { const p = onPlan(0.5); return [p.x, p.y, 40 * p.k * 0.84 * 1.1]; })();
