// Your front door from above, and as one of the hundreds of doors in an endless wall
import { blob, clamp, form, freeze, H, limb, memo, mix, mixHex, orb, P, plate, canvas, prng, rgba, scaled, sh, W } from '../../../../bausatz/index.mjs';
import { box, grid, openRoom, paintSurface, patch, smooth } from './home_stage.mjs';
import { LEAF } from './home_door.mjs';
import { GLOW, lightOf } from './home_light.mjs';
import { lightRing } from './home_rings.mjs';

// ── from above: x to the right, y = into the house, one unit = one metre, the outer face of the wall is y = 0 ──
const VIEWS = {
  swing: { x: 0, h: 0.2, d: 9.2, yh: 540, f: 2200 },
  mat: { x: 0, h: -0.98, d: 4.6, yh: 540, f: 2200 },
};
const half = LEAF.width / 2;
const THICK = 0.32;
const GROUND = { side: 'back', at: 0, u: [-6.4, 6.4], v: [-4.6, 4.6] };
const PORCH = { ...GROUND, v: [-4.6, 0] };
const HALL = { ...GROUND, v: [THICK, 4.6] };
const MAT = { x: [-1.35, 1.35], y: [-1.62, -0.32] };
const HINGE = [-half, 0.16];
const LAMP = [2.62, -0.5];
const BELL = [2.32, 0];
const POOL = { x: 0, y: -0.97, r: 2.05 };
const SUN = [0.52, 1]; // the way the morning light goes
/** Metres, plan of the door. hinge, lamp, bell = [x, y] */
export const PLAN = { hinge: HINGE, wall: THICK, mat: MAT, lamp: LAMP, bell: BELL, pool: POOL };

/** Floor and wall. lit = in the direct light, otherwise in the shade */
const paintPlan = (lit) => (ctx, S, L) => {
  const sunny = L.sun > 0;
  const deep = L.porch[0][1];
  const lip = lit ? L.key : L.cool;
  const outside = ([x, y]) => (lit ? (sunny ? 0.68 : 0.36 + 0.62 * Math.exp(-(((x - POOL.x) ** 2 + (y - POOL.y) ** 2) / 3.4))) : sunny ? 0.38 : 0.13);
  const inside = ([, y]) => (lit ? (sunny ? 0.86 : 0.6) : 0.17 + 0.05 * clamp((y - 0.3) / 4));
  paintSurface(ctx, S, PORCH, outside, L.porch, { grain: 0.5, seed: 81 });
  grid(ctx, S, PORCH, { du: 0.34, gap: 0.022 }, { dark: deep, depth: 0.6, lit: lip, light: (p) => 0.1 + 0.6 * outside(p) });
  paintSurface(ctx, S, HALL, inside, L.floor, { grain: 0.5, seed: 82 });
  grid(ctx, S, HALL, { du: 0.3, gap: 0.018 }, { dark: L.floor[0][1], depth: 0.6, lit: lip, light: (p) => 0.1 + 0.5 * inside(p) });
  // runner in the hall, mat outside
  const strip = (plane, x0, x1, y0, y1, colour) => form(ctx, patch(S, plane, x0, y0, x1, y1), colour);
  strip(HALL, -1.15, 1.15, 0.95, 4.6, rgba(L.wall[1][1], lit ? 0.5 : 0.7));
  for (const s of [-1, 1]) { strip(HALL, s * 0.98 - 0.035, s * 0.98 + 0.035, 0.95, 4.6, rgba(lip, lit ? 0.75 : 0.4)); strip(HALL, s * 0.86 - 0.012, s * 0.86 + 0.012, 0.95, 4.6, rgba(lip, lit ? 0.7 : 0.35)); }
  strip(HALL, -1.15, 1.15, 0.95, 1.0, rgba(lip, lit ? 0.75 : 0.4));
  const [sand, stripe] = lit ? [mixHex('#e2c48e', L.key, 0.4), mixHex('#24358f', L.key, 0.12)] : [mixHex('#d8c096', L.shadow, 0.55), mixHex('#24358f', L.shadow, 0.6)];
  strip(PORCH, MAT.x[0] + 0.03, MAT.x[1] + 0.07, MAT.y[0] - 0.05, MAT.y[1], rgba(deep, 0.6));
  strip(PORCH, ...MAT.x, ...MAT.y, sand);
  for (let i = 0; i < 13; i += 2) strip(PORCH, mix(...MAT.x, i / 13), mix(...MAT.x, (i + 1) / 13), ...MAT.y, stripe);
  paintSurface(ctx, S, { ...PORCH, u: MAT.x, v: MAT.y }, (p) => (lit ? 0.75 * outside(p) - 0.2 : 0.3), lit ? [[0, L.key, 0], [1, L.key, 0.6]] : [[0, deep, 0], [1, deep, 0.7]], { grain: 0.8, step: 2, seed: 83 });
  const random = prng(9);
  random();
  for (let i = 0; i < 90; i++) { // short bristles
    const [x, y] = [mix(...MAT.x, random()), mix(...MAT.y, random())];
    strip(PORCH, x, x + 0.008, y, y + 0.05 + 0.05 * random(), rgba(i % 2 ? sand : stripe, 0.5));
  }
};

/** Walls cut open, frame, sill, bush: everything that stands on that floor */
function paintStanding(ctx, S, L) {
  const [dark, base, bright] = L.casing;
  const deep = L.facade[0][1];
  const piece = (x0, y0, x1, y1) => patch(S, GROUND, x0, y0, x1, y1);
  form(ctx, piece(-half, 0, half, THICK), mixHex(L.porch[2][1], L.white[0], 0.4), sh(0, S.Y(THICK, 0), 0, S.Y(0, 0), mixHex(deep, L.shadow, 0.3), 0.8)); // sill
  form(ctx, piece(-half, 0.1, half, 0.2), L.brass[1], sh(S.X(half, 0), 0, S.X(-half, 0), 0, L.brass[0]));
  for (const s of [-1, 1]) {
    const [near, far] = [s * (half + 0.2), s * 6.6];
    const [x0, x1] = [Math.min(near, far), Math.max(near, far)];
    form(ctx, piece(x0, THICK, x1, THICK + 0.24), rgba(L.floor[0][1], 0.55)); // the wall's own shade at its foot
    form(ctx, piece(x0, 0, x1, THICK), mixHex(deep, P.ink, 0.45), sh(0, S.Y(-0.1, 0), 0, S.Y(THICK, 0), mixHex(L.facade[1][1], L.air, 0.25), 0.9));
    form(ctx, piece(x0, -0.035, x1, 0.02), mixHex(L.facade[2][1], bright, 0.45));
    form(ctx, piece(x0, THICK - 0.02, x1, THICK), mixHex(deep, L.cool, 0.5));
    const [c0, c1] = [Math.min(s * half, s * (half + 0.24)), Math.max(s * half, s * (half + 0.24))];
    form(ctx, piece(c0, -0.09, c1, THICK + 0.09), base, sh(S.X(c0, 0), S.Y(-0.09, 0), S.X(c1, 0) + 40, S.Y(0.4, 0), bright, 0.9), sh(0, S.Y(THICK + 0.1, 0), 0, S.Y(0, 0), dark, 0.9));
  }
  // lamp on its arm, bell, bush: seen from above they are circles
  const k = S.k(0);
  const round = (x, y, r, colour, ...steps) => form(ctx, (q) => q.arc(S.X(x, 0), S.Y(y, 0), r * k, 0, 7), colour, ...steps);
  form(ctx, piece(LAMP[0] - 0.03, LAMP[1], LAMP[0] + 0.03, 0), L.brass[0]);
  form(ctx, piece(LAMP[0] - 0.12, -0.05, LAMP[0] + 0.12, 0), L.brass[1]);
  round(...LAMP, 0.27, L.lamp ? '#fff6d8' : L.white[1], sh(S.X(LAMP[0] + 0.27, 0), S.Y(LAMP[1] + 0.2, 0), S.X(LAMP[0] - 0.1, 0), S.Y(LAMP[1] - 0.1, 0), L.lamp ? P.g2 : L.white[0], 0.9));
  round(LAMP[0], LAMP[1], 0.12, L.brass[0], sh(S.X(LAMP[0] - 0.12, 0), S.Y(LAMP[1] - 0.12, 0), S.X(LAMP[0], 0), S.Y(LAMP[1], 0), L.brass[2]));
  form(ctx, piece(BELL[0] - 0.15, -0.03, BELL[0] + 0.15, 0.0), L.brass[1]);
  form(ctx, (q) => q.arc(S.X(BELL[0], 0), S.Y(-0.03, 0), 0.075 * k, 0, Math.PI), L.brass[2]);
  const [bx, by, r] = [-3.0, -0.95, 0.62];
  const [shade, body, edge] = [mixHex(deep, '#0c2a3a', 0.45), mixHex(L.facade[1][1], '#1c5a68', 0.55), mixHex(L.key, L.wood[2], 0.25)];
  round(bx + 0.34, by + 0.5, r * 0.98, rgba(deep, 0.5));
  const random = prng(5);
  random();
  const [cx, cy] = [S.X(bx, 0), S.Y(by, 0)];
  form(ctx, (q) => blob(q, Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * Math.PI * 2; const d = r * k * (0.96 + 0.1 * (random() - 0.4)); return [cx + Math.cos(a) * d, cy + Math.sin(a) * d]; })), body, sh(cx + r * k, cy - r * k, cx - 0.1 * r * k, cy, shade), orb(cx - 0.4 * r * k, cy + 0.45 * r * k, r * k, edge, 0.75));
  for (let i = 0; i < 60; i++) {
    const [a, d] = [random() * 7, r * k * Math.sqrt(random()) * 0.92];
    const [px, py] = [cx + Math.cos(a) * d, cy + Math.sin(a) * d];
    form(ctx, (q) => q.ellipse(px, py, 0.055 * k, 0.026 * k, a + random(), 0, 7), rgba((px - cx) * 0.6 < (py - cy) ? edge : shade, 0.2 + 0.4 * random()));
  }
}

/**
 * doorAbove({ view, cam, light, open, inward, outward, pool, handle }): your door exactly from above, the hall at the top of the picture, the mat below
 * view: 'swing' the whole door with both quarter circles · 'mat' close to the mat in the light of the outdoor lamp
 * light: 'dawn' (default for swing), 'evening' (default for mat) or any other · open −1..1: 1 = inside, −1 = outside
 * inward, outward 0..1 = how much of the golden quarter circle is drawn on either side (default: as far as the door stands open) · pool 0..1 the circle of light around the mat
 * → { S, L, at, back(ctx), front(ctx) }. Things that lie on the floor go between them, the door is in front.
 *   at.hinge, at.tip { x, y, k } · at.mat { x0, y0, x1, y1 } · at.you inside, at.giant outside { x, y, k } · at.bell, at.lamp, at.pool { x, y, r } · at.point(x, y) metres → { x, y, k }
 */
export function doorAbove({ view = 'swing', cam = {}, light = view === 'mat' ? 'evening' : 'dawn', open = 0, inward = Math.max(0, open), outward = Math.max(0, -open), pool = 1 } = {}) {
  const room = openRoom('door from above', VIEWS, { view, cam, light });
  const { S, L } = room;
  const k = S.k(0);
  const point = (x, y) => ({ x: S.X(x, 0), y: S.Y(y, 0), k });
  const turn = (open * Math.PI) / 2;
  const tip = [HINGE[0] + Math.cos(turn) * LEAF.width, HINGE[1] + Math.sin(turn) * LEAF.width];
  const [hx, hy] = [S.X(HINGE[0], 0), S.Y(HINGE[1], 0)];
  const sunny = L.sun > 0;
  const map = (points) => points.map(([x, y]) => [S.X(x, 0), S.Y(y, 0)]);
  const away = ([x, y], way = 9) => [x + SUN[0] * way, y + SUN[1] * way];
  const quarter = (ctx, share, side) => {
    if (share <= 0) return;
    const path = (q) => { q.moveTo(hx, hy); q.arc(hx, hy, LEAF.width * k, 0, (-side * share * Math.PI) / 2, side > 0); q.closePath(); };
    form(ctx, path, rgba(P.g2, sunny ? 0.42 : 0.3), (q) => lightRing(q, hx, hy, LEAF.width * k, { width: 2.7 * k, colour: P.g2, edge: P.g0 }));
  };
  return {
    S, L,
    at: {
      hinge: point(...HINGE), tip: point(...tip), you: point(0, 1.9), giant: point(0, -0.97), bell: { ...point(BELL[0], -0.05), r: 0.15 * k }, lamp: { ...point(...LAMP), r: 0.27 * k },
      mat: { x0: S.X(MAT.x[0], 0), y0: S.Y(MAT.y[1], 0), x1: S.X(MAT.x[1], 0), y1: S.Y(MAT.y[0], 0) }, pool: { ...point(POOL.x, POOL.y), r: POOL.r * k }, point,
    },
    back(ctx) {
      const shade = (c) => room.paint(c, 'shade', [GROUND], paintPlan(false));
      const bright = (c) => room.paint(c, 'light', [GROUND], paintPlan(true));
      shade(ctx);
      if (sunny) { // the sun comes over the porch and through the door as far as the leaf lets it
        form(ctx, patch(S, GROUND, -7, -5, 7, 0.02), null, bright);
        const opening = [[-half, 0.05], [half, 0.05]];
        if (open !== 0) form(ctx, map([...opening, away(opening[1]), away(opening[0])]), null, bright);
        if (open > 0) form(ctx, map([HINGE, tip, away(tip), away(HINGE)]), null, (c) => form(c, patch(S, GROUND, -7, THICK, 7, 5), null, shade));
        if (open < 0) form(ctx, map([HINGE, tip, away(tip), away(HINGE)]), null, shade);
      } else if (pool > 0) {
        const [x, y, r] = [S.X(POOL.x, 0), S.Y(POOL.y, 0), POOL.r * k * pool];
        form(ctx, (q) => q.arc(x, y, r, 0, 7), null, (c) => form(c, patch(S, GROUND, -7, -5, 7, 0.02), null, bright));
        ctx.save();
        ctx.beginPath();
        ctx.rect(-300, S.Y(0, 0), 2600, 2000);
        ctx.clip();
        lightRing(ctx, x, y, r, { width: 0.2 * k, colour: P.g3, edge: P.g1, alpha: 0.8 });
        ctx.restore();
      }
      quarter(ctx, inward, 1);
      quarter(ctx, outward, -1);
    },
    front(ctx) {
      room.paint(ctx, 'standing', [GROUND], paintStanding);
      const { dark, base, lit } = L.door;
      const ends = [Math.sin(turn) * 0.05, -Math.cos(turn) * 0.05]; // across the leaf
      const across = (u, out) => [HINGE[0] + Math.cos(turn) * u - (ends[0] / 0.05) * out, HINGE[1] + Math.sin(turn) * u - (ends[1] / 0.05) * out];
      form(ctx, map([across(0, -0.085), across(3, -0.085), across(3.03, 0.045), across(0.03, 0.045)]), rgba(P.ink, 0.3));
      for (const side of [-1, 1]) { // a lever on either side
        const [a, b, c] = map([across(LEAF.width - 0.2, side * 0.04), across(LEAF.width - 0.2, side * 0.13), across(LEAF.width - 0.47, side * 0.13)]);
        form(ctx, (q) => blob(q, limb([a, b, c], [0.026 * k, 0.026 * k, 0.024 * k], 16), { k: 0.4 }), L.brass[side > 0 ? 2 : 1]);
      }
      form(ctx, map([across(0, -0.05), across(3, -0.05), across(3, 0.05), across(0, 0.05)]), base, sh(...map([across(0.4, 0)])[0], ...map([across(2.8, 0)])[0], mixHex(base, lit, 0.7)), sh(...map([across(0, 0)])[0], ...map([across(1, 0)])[0], dark, 0.7));
      form(ctx, map([across(0, 0.032), across(3, 0.032), across(3, 0.05), across(0, 0.05)]), mixHex(lit, L.key, sunny ? 0.5 : 0.2));
      form(ctx, (q) => q.arc(hx, hy, 0.075 * k, 0, 7), L.brass[1], sh(hx - 0.07 * k, hy + 0.07 * k, hx + 0.02 * k, hy - 0.02 * k, L.brass[2]));
    },
  };
}

// ── the endless wall ──
const COLOURS = ['#4f63b8', '#2c7f8c', '#6a4f9e', '#7a86c4', '#3d6f9f', '#8a7bb0', '#54708c', '#9a8fc0', '#2f5f86', '#b8a27a', '#5a5796', '#3a8f8a', '#c3b6d8', '#6f7fa8'];
const SHAPES = ['two', 'four', 'planks', 'glass', 'six', 'arch', 'round', 'double', 'letter'];
/** What door number n of the wall looks like: { shape, colour, trim, top, wide } */
export function doorStyle(n) {
  const random = prng(977 + 131 * n);
  random();
  const pick = (list) => list[Math.floor(random() * list.length)];
  return { shape: pick(SHAPES), colour: pick(COLOURS), trim: pick(['pale', 'dark', 'own']), top: pick(['none', 'fan', 'roof', 'none', 'lamp']), wide: 0.86 + 0.22 * random() };
}
export const YOURS = { shape: 'two', colour: '#1b3a9a', trim: 'pale', top: 'fan', wide: 1.12, yours: true };

/** Draws one door with its frame, 100 units = height of the leaf, origin on the threshold */
function drawDoor(ctx, { shape, colour, trim, top, wide, yours }, L, open, glow, bell) {
  const w = (shape === 'double' ? 62 : 46) * wide;
  const [dark, base, lit] = yours ? [L.door.dark, L.door.base, L.door.lit] : [mixHex(colour, L.shadow, 0.72), mixHex(colour, L.air, 0.5), mixHex(colour, L.key, 0.35)];
  const frame = trim === 'pale' ? [L.casing[0], mixHex(L.casing[1], L.casing[0], 0.25), L.casing[2]] : trim === 'dark' ? [L.facade[0][1], L.facade[1][1], L.facade[2][1]] : [dark, mixHex(base, dark, 0.5), lit];
  const arch = shape === 'arch' ? 16 : 0;
  const outline = (grow, foot = 0) => (q) => { const x = w / 2 + grow; q.moveTo(-x, foot); q.lineTo(-x, -100 + arch - grow); if (arch) q.quadraticCurveTo(0, -100 - arch * 0.9 - grow * 1.4, x, -100 + arch - grow); else q.lineTo(x, -100 - grow); q.lineTo(x, foot); q.closePath(); };
  form(ctx, [[-w / 2 - 3, 0], [w / 2 + 13, 0], [w / 2 + 13, -98], [w / 2 + 6, -104]], rgba(L.facade[0][1], 0.4));
  form(ctx, outline(6), frame[1], sh(-w / 2 - 7, -60, w * 0.1, -50, frame[2], 0.85), sh(w / 2 + 6, 0, w * 0.1, 0, frame[0], 0.9));
  if (top === 'fan' && !arch) {
    form(ctx, box(-w / 2 - 6, -126, w / 2 + 6, -104), frame[1], sh(-w / 2 - 7, 0, w * 0.2, 0, frame[2], 0.7));
    for (const i of [0, 1, 2]) form(ctx, box(-w / 2 + (i * w) / 3 + 1, -123, -w / 2 + ((i + 1) * w) / 3 - 1, -108), open > 0 || yours ? glow[3] : mixHex(L.facade[0][1], L.air, 0.35));
  }
  if (top === 'roof') { form(ctx, [[-w / 2 - 12, -107], [0, -128], [w / 2 + 12, -107], [w / 2 + 12, -103], [-w / 2 - 12, -103]], frame[1], sh(-w / 2 - 12, -110, w * 0.2, -110, frame[2])); }
  if (top === 'lamp') { form(ctx, (q) => q.arc(0, -116, 4.4, 0, 7), P.g1); form(ctx, box(-1, -123, 1, -119), L.brass[0]); }
  form(ctx, outline(0), glow[2], sh(0, 0, 0, -90, glow[4]));
  const turn = open * 1.35;
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  form(ctx, outline(0), null, (c) => { // the leaf, hinge left, it opens inwards
    c.transform(cos, -0.16 * sin * (cos > 0.02 ? 1 : 0), 0, 1, -w / 2, 0);
    if (cos < 0.03) return;
    c.translate(w / 2, 0);
    form(c, box(-w / 2, -130, w / 2, 3), base, sh(-w * 0.55, 0, w * 0.1, 0, lit, 0.55), sh(w * 0.55, 0, 0, 0, dark, 0.9));
    const panel = (x0, y0, x1, y1, fill = null) => {
      form(c, box(x0, y0, x1, y1), dark);
      form(c, box(x0 + 1.4, y0 + 1.8, x1, y1), fill ?? mixHex(base, dark, 0.25), !fill && sh(0, y0, 0, mix(y0, y1, 0.6), dark, 0.7), fill && sh(x0, y0, x1, y1, mixHex(fill, L.key, 0.4), 0.6));
      form(c, box(x0, y1 - 1.6, x1, y1), lit);
    };
    const a = w / 2 - 7;
    const pane = mixHex(L.facade[0][1], glow[3], yours ? 0 : 0.62);
    if (shape === 'two' || shape === 'letter') { panel(-a, -92, a, shape === 'two' ? -46 : -40); panel(-a, -38, a, -7); }
    if (shape === 'letter') form(c, box(-9, -30, 9, -26), L.brass[1]);
    if (shape === 'four') for (const s of [-1, 1]) { panel(s > 0 ? 2 : -a, -92, s > 0 ? a : -2, -46); panel(s > 0 ? 2 : -a, -38, s > 0 ? a : -2, -7); }
    if (shape === 'six') for (const s of [-1, 1]) for (const [y0, y1] of [[-93, -72], [-66, -40], [-34, -7]]) panel(s > 0 ? 2 : -a, y0, s > 0 ? a : -2, y1);
    if (shape === 'planks' || shape === 'arch') { for (let i = 1; i < 5; i++) form(c, box(-w / 2 + (i * w) / 5 - 0.5, -130, -w / 2 + (i * w) / 5 + 0.5, 0), dark); for (const y of [-78, -22]) form(c, box(-w / 2, y, w / 2 - 10, y + 4), L.brass[0]); }
    if (shape === 'glass') { panel(-a, -92, a, -42, pane); form(c, box(-0.8, -92, 0.8, -42), base); form(c, box(-a, -68, a, -66), base); panel(-a, -34, a, -7); }
    if (shape === 'round') { panel(-a, -38, a, -7); form(c, (q) => q.arc(0, -68, 11.5, 0, 7), dark); form(c, (q) => q.arc(0.8, -67, 10, 0, 7), pane, sh(-10, -78, 4, -64, mixHex(pane, L.key, 0.4))); }
    if (shape === 'double') { for (const s of [-1, 1]) { panel(s > 0 ? 4 : -a, -92, s > 0 ? a : -4, -50, pane); panel(s > 0 ? 4 : -a, -42, s > 0 ? a : -4, -7); } form(c, box(-0.8, -130, 0.8, 0), dark); }
    form(c, (q) => q.arc(shape === 'double' ? 4 : w / 2 - 4, -46, 2, 0, 7), L.brass[2]);
    if (yours) form(c, (q) => q.arc(0, -72, 1.3, 0, 7), L.brass[2]);
  });
  form(ctx, box(-w / 2 - 9, 0, w / 2 + 9, 5), frame[1], sh(-w / 2 - 9, 0, w * 0.3, 0, frame[2], 0.8), sh(0, 6, 0, 1, frame[0], 0.8)); // doorstep
  form(ctx, (q) => q.arc(w / 2 + 14, -52, 2.6, 0, 7), bell > 0 ? P.g0 : L.brass[1]);
}

const SIZES = [640, 200, 90]; // painted at these heights in px, then scaled down
/** One closed door from memory, or a live one if it stands open. x, y = middle of the threshold, h = height of the leaf in px, bell 0..1 = its bell glows */
export function smallDoor(ctx, x, y, h, { style = YOURS, light = 'evening', open = 0, glow = 'gold', bell = 0 } = {}) {
  const { L } = lightOf(light);
  const colours = GLOW[glow].map(([, c]) => c);
  if (open > 0 || bell > 0) scaled(ctx, x, y, h / 100, (c) => drawDoor(c, style, L, open, colours, bell));
  else {
    const size = SIZES.findLast((s) => s >= h * 0.95) ?? SIZES[0];
    const k = size / 100;
    const picture = memo(`home small door ${light} ${size} ${JSON.stringify(style)}`, () => {
      const [made, c] = canvas(Math.ceil(110 * k), Math.ceil(142 * k));
      c.translate(55 * k, 134 * k);
      c.scale(k, k);
      drawDoor(c, style, L, 0, colours, 0);
      return freeze(made);
    });
    const u = h / 100;
    ctx.drawImage(picture, x - 55 * u, y - 134 * u, 110 * u, 142 * u);
  }
  if (bell > 0) { const bx = x + ((style.shape === 'double' ? 31 : 23) * style.wide + 14) * (h / 100); const r = 0.42 * h; form(ctx, (q) => q.arc(bx, y - 0.52 * h, r, 0, 7), null, orb(bx, y - 0.52 * h, r, P.g2, 0.75 * bell, 1.5)); }
  if (open > 0) { // light on the ledge in front of it
    const w = ((style.shape === 'double' ? 62 : 46) * style.wide * h) / 100;
    form(ctx, [[x - w / 2, y + 0.05 * h], [x + w / 2, y + 0.05 * h], [x + w * 0.8, y + 0.24 * h], [x - w * 0.62, y + 0.24 * h]], null, sh(0, y + 0.05 * h, 0, y + 0.3 * h, colours[3], 0.9 * clamp(open * 3)));
  }
}

const GAP = { x: 1.12, y: 1.72 }; // distance of two doors in door heights
/**
 * doorWall({ cam, light, open, glow, bell }): the wall that never ends. Door (0, 0) is yours.
 * cam = { x, y } which door is in the middle, in columns and rows (stepless), size = height of a door in px: 620 your door alone … 80 more than two hundred of them
 * open, bell = numbers or (column, row) → 0..1 · light: 'evening' (default) or any other, by its name (no crossing of two)
 * → { at(column, row) { x, y, h } on the threshold, rows, columns, back(ctx) }. Figures stand on the ledge at `at`, drawn after back
 */
export function doorWall({ cam: { x = 0, y = 0, size = 80 } = {}, light = 'evening', open = 0, bell = 0, glow = 'gold' } = {}) {
  const { L } = lightOf(light);
  const value = (what, i, j) => (typeof what === 'function' ? what(i, j) : what) ?? 0;
  const at = (i, j) => ({ x: W / 2 + (i - x + (((j % 2) + 2) % 2) * (j === 0 ? 0 : 0.5)) * GAP.x * size, y: H * 0.5 + (0.5 + (j - y) * GAP.y) * size, h: size });
  const [columns, rows] = [Math.ceil(W / 2 / (GAP.x * size)) + 1, Math.ceil(H / 2 / (GAP.y * size)) + 1];
  const [i0, j0] = [Math.round(x), Math.round(y)];
  return {
    at, columns, rows, L,
    back(ctx) {
      const wall = memo(`home endless wall ${light}`, () => freeze(plate(W, H, (px, py) => 0.12 + 0.24 * (1 - py / H) + 0.1 * Math.exp(-(((px - W / 2) / 900) ** 2)), L.facade, { grain: 0.45, seed: 91 })));
      ctx.drawImage(wall, 0, 0);
      const board = size * 0.115;
      const foot = at(0, 0).y;
      ctx.save();
      ctx.beginPath();
      for (let n = Math.floor(-foot / board); foot + n * board < H; n++) ctx.rect(0, foot + n * board, W, Math.max(0.6, size * 0.006));
      ctx.fillStyle = rgba(L.facade[0][1], 0.5 * smooth(40, 160, size));
      ctx.fill();
      ctx.restore();
      for (let j = j0 - rows; j <= j0 + rows; j++) { // a ledge under every row, its shadow, then the doors
        const y0 = at(0, j).y;
        if (y0 < -size * 0.4 || y0 > H + 1.4 * size) continue;
        form(ctx, box(0, y0 + 0.05 * size, W, y0 + 0.1 * size), mixHex(L.facade[1][1], L.casing[1], 0.35));
        form(ctx, box(0, y0 + 0.05 * size, W, y0 + 0.062 * size), mixHex(L.casing[1], L.key, 0.4));
        form(ctx, box(0, y0 + 0.1 * size, W, y0 + 0.2 * size), rgba(L.facade[0][1], 0.55));
        for (let i = i0 - columns - 1; i <= i0 + columns; i++) {
          const spot = at(i, j);
          if (spot.x < -size || spot.x > W + size) continue;
          const yours = i === 0 && j === 0;
          const n = (((i * 31 + j * 17) % 29) + 29) % 29;
          smallDoor(ctx, spot.x, spot.y, size, { style: yours ? YOURS : doorStyle(n), light: Array.isArray(light) ? light[0] : light, open: value(open, i, j), bell: value(bell, i, j), glow });
        }
      }
    },
  };
}
