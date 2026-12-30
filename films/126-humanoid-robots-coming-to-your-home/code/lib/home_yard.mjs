// Where your house stands: the street in front of it, the valley around it, the garden from above
import { castShadow, blob, clamp, form, H, halo, limb, mix, mixHex, P, plate, prng, rgba, sh, W } from '../../../../bausatz/index.mjs';
import { box, flatPicture, openRoom, PAD, paintSurface, smooth } from './home_stage.mjs';
import { asLens, HOUSE, house, houseAt, houseLens, houseParts, surface } from './home_house.mjs';
import { lightOf, SKY } from './home_light.mjs';

const { paintHouse, paintGlass, paintNumber, paintOpen, spotsOf } = houseParts;
const WIDE = W + 2 * PAD;

/** The sky down to the horizon line y = horizon, stars where it is dark. glow = [x, strength] the brightest spot over the horizon */
function paintSky(ctx, light, L, horizon, [gx, strength] = [1300, 0.12]) {
  const [top, high, low, edge] = SKY[light];
  const level = (x, y) => clamp((y - PAD) / horizon) ** 1.35 * (1 - strength) + strength * Math.exp(-(((x - PAD - gx) / 620) ** 2) - ((horizon - y + PAD) / 330) ** 2);
  ctx.drawImage(plate(WIDE, horizon + PAD + 60, level, [[0, top], [0.42, high], [0.78, low], [1, edge]], { grain: 0.2, seed: 95 }), -PAD, -PAD);
  if (light !== 'night' && light !== 'evening') return;
  const random = prng(66);
  random();
  for (let i = 0; i < 130; i++) {
    const [x, y, r] = [mix(-PAD, W + PAD, random()), horizon * 0.8 * random() ** 1.4 - 60, 0.9 + 1.7 * random() ** 4];
    form(ctx, (q) => q.arc(x, y, r, 0, 7), rgba('#dfe6ff', (0.25 + 0.6 * random()) * (1 - y / horizon) * (light === 'night' ? 1 : 0.6)));
  }
}
/** A range of hills across the picture: points along its crest, filled down to `foot`. crest = colour of its lit edge */
function range(ctx, points, foot, colour, crest, thick = 90, alpha = 0.7) {
  const ys = points.map((q) => q[1]);
  form(ctx, (q) => { blob(q, [[-PAD - 40, foot, 1], [-PAD - 40, points[0][1], 1], ...points, [W + PAD + 40, points.at(-1)[1], 1], [W + PAD + 40, foot, 1]]); }, colour, crest && sh(0, Math.min(...ys) - 6, 0, Math.min(...ys) + thick, crest, alpha));
}
/** A tree as one calm crown on a stem. x, y = its foot, h px high. [shade, body, edge], side −1 | 1 = where the light comes from */
export function tree(ctx, x, y, h, [shade, body, edge], { side = 1, lean = 0, seed = 3, kind = 'round' } = {}) {
  const random = prng(seed);
  random();
  const top = [x + lean * h, y - h * 0.64];
  form(ctx, (q) => blob(q, limb([[x, y + 2], [mix(x, top[0], 0.5), y - h * 0.3], top], [0.026 * h, 0.018 * h, 0.01 * h], 16)), shade);
  const crown = kind === 'round'
    ? Array.from({ length: 13 }, (_, i) => { const a = (i / 13) * Math.PI * 2; const r = h * (0.31 + 0.045 * (random() - 0.5)); return [top[0] + Math.cos(a) * r, top[1] + Math.sin(a) * r * 1.12]; })
    : [[x + lean * h, y - h, 1], [x + 0.1 * h, y - 0.62 * h], [x + 0.15 * h, y - 0.24 * h], [x + 0.06 * h, y - 0.13 * h], [x - 0.06 * h, y - 0.13 * h], [x - 0.15 * h, y - 0.24 * h], [x - 0.1 * h, y - 0.62 * h]];
  const wide = (kind === 'round' ? 0.33 : 0.16) * h;
  form(ctx, (q) => blob(q, crown), body, sh(top[0] - side * wide, y - 0.1 * h, top[0] + side * 0.35 * wide, y - 0.55 * h, shade), sh(top[0] + side * wide * 1.02, y - 0.8 * h, top[0] + side * wide * 0.15, y - 0.55 * h, edge, 0.8));
}

// ── the street: we lie almost on the ground, he stands close and is higher than the roof ──
const STREET = {
  street: { x: -9.3, h: 0.25, d: 44, yh: 740, f: 1700 },
  gate: { x: 0.9, h: 1.2, d: 36, yh: 806, f: 1700 },
};
const STANDS = { street: { giant: [-11.6, -33.4], you: [-8.55, -33], small: [-0.4, -5.6] }, gate: { giant: [-4.6, -12], you: [0.2, -7.4], small: [0.2, -7.4] } };
const FAR = { side: 'back', at: 420, u: [-900, 900], v: [-0.6, 400] };
const GROUND = { side: 'floor', at: HOUSE.ground, u: [-420, 420], v: [-60, 420] };
const PATH = (Z) => -0.02 * (Z + 3.35) - 0.0052 * (Z + 3.35) ** 2; // the middle of the path, it bends towards us

const treeTones = (L, warm = 0) => [mixHex(L.facade[0][1], '#0a2030', 0.4), mixHex(mixHex(L.facade[1][1], '#17485a', 0.4), L.facade[0][1], 0.2), mixHex(L.cool, L.key, Math.max(warm, L.sun))];
const paintDistance = (light) => (ctx, S, L) => {
  const y = S.yh;
  paintSky(ctx, light, L, y + 12, [S.X(HOUSE.middle, 1) + 60, 0.16]);
  const hill = SKY[light][4];
  const deep = L.facade[0][1];
  range(ctx, [[-120, y - 96], [180, y - 150], [520, y - 96], [820, y - 122], [1180, y - 70], [1500, y - 128], [1900, y - 178], [2150, y - 110]], y + 60, mixHex(hill, SKY[light][2], 0.35), mixHex(hill, SKY[light][3], 0.4), 160, 0.5);
  range(ctx, [[-150, y - 30], [240, y - 62], [640, y - 26], [1020, y - 52], [1480, y - 20], [1880, y - 74], [2180, y - 44]], y + 60, mixHex(hill, deep, 0.5), mixHex(hill, L.cool, 0.35), 90, 0.5);
  for (const [x, h, kind, seed] of [[60, 120, 'tall', 2], [128, 90, 'tall', 5], [790, 76, 'tall', 4], [850, 104, 'tall', 8], [1745, 150, 'tall', 6], [1820, 112, 'tall', 7]]) tree(ctx, x, y + 6, h, treeTones(L), { kind, seed, side: -1 });
};
/** Warm light on grass, only grain and no colour where there is none */
const shine = (L) => { const [low, high] = [mixHex(L.porch.at(-3)[1], '#1c5a68', 0.35), mixHex(L.porch.at(-2)[1], '#1c5a68', 0.12)]; return [[0, low, 0], [0.06, low, 0], [0.45, low, 0.75], [1, high, 1]]; };
const paintLawn = (lamp) => (ctx, S, L) => {
  const night = L.facade[0][1];
  const glow = ([x, , Z]) => lamp * 0.62 * Math.exp(-((x - 1.2) ** 2) / 26 - Math.max(0, HOUSE.steps.Z - Z) / 6.5) * (Z < HOUSE.front ? 1 : 0.1);
  const air = (p) => 0.16 + 0.3 * L.sun + 0.5 * L.outside + 0.1 * smooth(-10, 40, p[2]) - 0.12 * smooth(-24, -44, p[2]);
  const level = (p) => air(p) + glow(p);
  const grass = [[0, night], [0.2, mixHex(L.wall[1][1], '#0c2c44', 0.45)], [0.45, mixHex(L.wall[2][1], '#1c5a68', 0.35)], [0.7, mixHex(L.porch[4]?.[1] ?? L.key, '#1c5a68', 0.3)], [1, L.key]];
  paintSurface(ctx, S, GROUND, air, grass, { grain: 0.16, seed: 96 });
  if (lamp) paintSurface(ctx, S, GROUND, (p) => 1.5 * glow(p), shine(L), { grain: 0.9, seed: 94, step: 3 });
  // the path, flag after flag
  const wide = 1.65;
  for (let Z = HOUSE.steps.Z - 0.2; Z > Math.max(-S.d + 0.6, -52); Z -= 1.25) {
    const [a, b] = [PATH(Z), PATH(Z - 1.12)];
    const lit = clamp(level([a, 0, Z]) * 1.25 + 0.06);
    const stone = [L.porch[1][1], L.porch[2][1], L.porch[3][1], L.porch[4]?.[1] ?? L.key];
    const i = Math.min(2, Math.floor(lit * 3));
    form(ctx, [S.pt(a - wide, HOUSE.ground, Z), S.pt(a + wide, HOUSE.ground, Z), S.pt(b + wide, HOUSE.ground, Z - 1.12), S.pt(b - wide, HOUSE.ground, Z - 1.12)], mixHex(stone[i], stone[i + 1], lit * 3 - i), sh(...S.pt(a + 2.4, HOUSE.ground, Z), ...S.pt(a - 1.4, HOUSE.ground, Z), mixHex(stone[2], L.key, 0.35 * lit), 0.4));
  }
};

/**
 * homeStreet({ view, cam, light, lamp, window, open, glow }): your house in front of you, the horizon low
 * view: 'street' we almost lie on the ground, the house right of the middle, room for the giant on the left, he is higher than the roof · 'gate' the house in the middle and close, as high as the picture
 * cam: move in metres, { x: .5, d: -2 } · light, lamp, window, open, glow as in house(), number '2027'
 * → { S, L, at, back(ctx, t), shadow(ctx, who, fig), front(ctx, t) }: at.giant, at.you (beside him), at.small (you on your own path) { x, y, h, k } · at.door, at.window, at.lamp, at.bell, at.step, at.ridge, at.chimney { x, y, k } · at.point(x, Z) on the ground
 */
export function homeStreet({ view = 'street', cam = {}, light = 'night', lamp = null, window: lit = 1, open = 0, glow = 'gold', number = '' } = {}) {
  const room = openRoom('street', STREET, { view, cam, light });
  const { S, L, figure } = room;
  const on = lamp ?? L.lamp ?? 0;
  const stands = STANDS[view] ?? STANDS.street;
  const spot = ([X, Z], h) => figure(X, Z, h, HOUSE.ground);
  const place = { x: [-8.4, 9.8], y: [-0.7, 18.7], Z: HOUSE.front };
  const names = Array.isArray(light) ? light : [light];
  return {
    S, L,
    at: { giant: spot(stands.giant, 5.25), you: spot(stands.you, 1.75), small: spot(stands.small, 1.75), ...spotsOf(asLens(S)), point: (X, Z) => { const [x, y] = S.pt(X, HOUSE.ground, Z); return { x, y, k: S.k(Z) }; } },
    back(ctx, t = 0) {
      const lay = (what, planes, draw, alpha = 1) => { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha *= alpha; room.paint(ctx, what, planes, draw); ctx.restore(); };
      const byLight = new Map(names.filter((name) => typeof name === 'string').map((name) => [lightOf(name).L, name]));
      lay('distance', [FAR], (c, s, colours) => paintDistance(byLight.get(colours) ?? names[0])(c, s, colours));
      lay('lawn', [GROUND], paintLawn(0), on < 1 ? 1 : 0);
      lay('lawn with lamp', [GROUND], paintLawn(1), on);
      const side = S.X(HOUSE.x[0] - 2.4, 5);
      tree(ctx, side, S.Y(HOUSE.ground, 5), 9.6 * S.k(5), treeTones(L), { seed: 9, side: 1, lean: 0.012 * Math.sin(t * 0.7) });
      const thing = (what, draw, alpha) => { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha *= alpha; room.thing(`house ${what}`, place, (colours) => (c, s) => draw(c, asLens(s), colours)).draw(ctx); ctx.restore(); };
      thing('dark', (c, V, colours) => paintHouse(c, V, colours, 0), on < 1 ? 1 : 0);
      thing('lamp', (c, V, colours) => paintHouse(c, V, colours, 1), on);
      thing('window', (c, V, colours) => paintGlass(c, V, colours, 1), lit);
      if (number) paintNumber(ctx, asLens(S), L, number);
      if (open > 0) paintOpen(ctx, asLens(S), L, open, glow, on);
    },
    /** The shadow of whoever stands on the lawn: call it after back(), who = at.giant or at.you, fig(ctx) = the figure 1000 high with its feet at 0, 0, flat. By night it falls away from the lamp, by day away from the sun. */
    shadow(ctx, who, fig, a = 0.6) {
      const Z = S.f / who.k - S.d;
      const tip = [mix(who.x - 0.5 * who.h, who.x + 0.75 * who.h, L.sun), mix(who.y + 0.24 * who.h, who.y + 0.03 * who.h, L.sun)];
      castShadow(ctx, { ...S, fl: (X, z) => S.pt(X, HOUSE.ground, z) }, S.x + (who.x - S.cx) / who.k, Z, { h: who.h / who.k, light: [mix(8, -30, L.sun), 9, 4], tip, fig, a });
    },
    /** Grass close to the lens, it moves a little */
    front(ctx, t = 0) {
      const random = prng(31);
      random();
      const dark = mixHex(L.facade[0][1], P.ink, 0.5);
      for (const [from, to, tall] of [[-60, 330, 150], [1560, 1990, 120]]) for (let i = 0; i < 34; i++) {
        const x = mix(from, to, random());
        const edge = 1 - Math.abs((x - (from < 0 ? from : to)) / (to - from)); // tall at the edge of the picture
        const h = tall * (0.35 + 0.9 * random()) * (0.25 + edge);
        const bend = (random() - 0.5) * 0.7 + 0.05 * Math.sin(t * 1.1 + x * 0.01);
        form(ctx, (q) => blob(q, limb([[x, 1100], [x + bend * h * 0.3, 1090 - h * 0.6], [x + bend * h, 1085 - h]], [5, 4, 0.8], 10)), i % 4 ? dark : mixHex(dark, L.cool, 0.22));
      }
    },
  };
}

// ── the valley ──
const VALLEY = { x: 1150, y: 655, h: 150 }; // foot of the house and its height
const CREST = [[-160, 905], [200, 868], [620, 880], [1050, 925], [1500, 962], [1900, 940], [2120, 930]]; // the hill in front
const along = (points, x) => { const i = Math.max(1, points.findIndex((q) => q[0] > x)); const [a, b] = [points[i - 1], points[i]]; const u = clamp((x - a[0]) / (b[0] - a[0])); return mix(a[1], b[1], u * u * (3 - 2 * u)); };
const paintValleySky = (light) => (ctx, L) => {
  paintSky(ctx, light, L, 470, [700, 0.2]);
  const [, , low, edge, hill] = SKY[light];
  range(ctx, [[-160, 372], [160, 318], [430, 388], [760, 330], [1080, 402], [1420, 300], [1760, 268], [2130, 350]], 620, mixHex(hill, low, 0.4), mixHex(hill, edge, 0.35), 170, 0.5);
};
const paintValleyMiddle = (light) => (ctx, L) => {
  const hill = SKY[light][4];
  const deep = L.facade[0][1];
  range(ctx, [[-160, 470], [140, 432], [520, 508], [900, 560], [1300, 520], [1620, 420], [1960, 398], [2130, 420]], 800, mixHex(hill, deep, 0.32), mixHex(hill, L.cool, 0.4), 170, 0.6);
};
const paintValleyFloor = (light) => (ctx, L) => {
  const deep = L.facade[0][1];
  const hill = SKY[light][4];
  const body = mixHex(hill, deep, 0.55);
  range(ctx, [[-160, 560], [260, 580], [640, 622], [980, 648], [1240, 654], [1520, 618], [1880, 560], [2130, 540]], 1400, body, mixHex(hill, mixHex('#1c5a68', L.cool, 0.5), 0.5), 210, 0.65);
  // the road that leads to your steps, then the light around the house
  const { x, y, h } = VALLEY;
  const step = houseAt(x, y, h, { from: 'corner' }).step;
  const road = [[0, 0, 5], [-20, 20, 8], [-6, 44, 11], [58, 66, 15], [122, 92, 20], [138, 130, 27], [92, 176, 36], [-10, 228, 48], [-170, 330, 80]].map(([a, b, r]) => [step.x + a, step.y + b, r]);
  form(ctx, (q) => blob(q, limb(road.map(([a, b]) => [a, b]), road.map(([, , r]) => r), 60), { k: 0.5 }), mixHex(L.porch[2][1], body, 0.35), sh(step.x + 10, step.y - 20, step.x + 90, step.y + 260, mixHex(L.porch[3][1], L.key, 0.25), 0.75));
  const trees = [[x - 150, y - 4, 104, 'round', 3], [x - 215, y + 2, 78, 'tall', 4], [x + 168, y - 8, 92, 'tall', 5], [x + 205, y - 12, 70, 'tall', 6], [x - 330, y - 14, 62, 'round', 8], [480, 610, 60, 'tall', 2], [512, 616, 46, 'tall', 9], [1610, 604, 74, 'round', 12], [1690, 592, 60, 'tall', 13]];
  for (const [a, b, size, kind, seed] of trees) tree(ctx, a, b, size, treeTones(L, 0.5), { kind, seed, side: a < x ? 1 : -1 });
};
const paintValleyHill = (ctx, L) => {
  const deep = mixHex(L.facade[0][1], P.ink, 0.45);
  range(ctx, CREST, 1400, deep, mixHex(L.wall[2][1], L.cool, 0.25), 120, 0.7);
};

/**
 * homeValley({ x, y, zoom, light, lamp, window, open }): your house small in the valley, seen from a dark hill. Sky for type: x 64 … 1300, y 60 … 300.
 * x, y in px and zoom around the middle of the picture move the camera, near layers more than far ones · light, lamp, window, open as in house()
 * → { L, at, back(ctx, t), front(ctx) }. What stands on the hill (telescopes, you) comes after front.
 *   at.house { x, y, h } as house() and houseAt() want it · at.window, at.door { x, y, k } · at.crest(x) → { x, y } the edge of the hill in front
 */
export function homeValley({ x = 0, y = 0, zoom = 1, light = 'night', lamp = null, window: lit = 1, open = 0, glow = 'gold', number = '' } = {}) {
  const names = Array.isArray(light) ? light.filter((name) => typeof name === 'string') : [light];
  const byLight = new Map(names.map((name) => [lightOf(name).L, name]));
  const drift = (depth) => ({ x: x * depth, y: y * depth, zoom: 1 + (zoom - 1) * depth });
  const seen = (px, py, depth) => { const d = drift(depth); return { x: W / 2 + d.x + (px - W / 2) * d.zoom, y: H / 2 + d.y + (py - H / 2) * d.zoom, zoom: d.zoom }; };
  const layer = (ctx, name, depth, draw) => flatPicture(ctx, `valley ${name}`, light, (c, L) => draw(byLight.get(L))(c, L), drift(depth));
  const foot = seen(VALLEY.x, VALLEY.y, 1);
  const home = { x: foot.x, y: foot.y, h: VALLEY.h * foot.zoom };
  const spots = houseAt(home.x, home.y, home.h, { from: 'corner' });
  return {
    L: lightOf(light).L,
    at: { house: home, window: spots.window, door: spots.door, step: spots.step, crest: (px) => { const { x: X, y: Y } = seen(px, along(CREST, px), 1.5); return { x: X, y: Y }; } },
    back(ctx) {
      layer(ctx, 'sky', 0.15, paintValleySky);
      layer(ctx, 'hills', 0.45, paintValleyMiddle);
      layer(ctx, 'floor', 1, paintValleyFloor);
      const { x: wx, y: wy } = spots.window;
      halo(ctx, wx, wy, home.h * 2.2, P.g3, 0.34 * lit);
      house(ctx, home.x, home.y, home.h, { from: 'corner', light, lamp, window: lit, open, glow, number });
    },
    front(ctx) { layer(ctx, 'hill', 1.5, () => paintValleyHill); },
  };
}

// ── the garden from above ──
const ABOVE = { x: 1130, y: 622, h: 510 };
const FENCE = { x: [-10.5, 12.5], Z: -14.5 };
const paintGarden = (lamp, lit) => (ctx, L) => {
  const V = houseLens('above', ABOVE.x, ABOVE.y, ABOVE.h);
  const night = L.facade[0][1];
  const y = HOUSE.ground;
  const flat = (x0, z0, x1, z1) => [[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]];
  const cast = ([x, , Z]) => { // light of the lamp under the porch roof, and the window as a long bright field on the grass
    const s = (HOUSE.front - Z) / (HOUSE.front - Z + 9);
    const [through, height] = [x + (1.6 - x) * s, 13.5 * s];
    const w = HOUSE.window;
    const soft = 0.12 + 0.02 * Math.abs(Z);
    const inside = (a, b, v) => smooth(a - soft, a + soft, v) * (1 - smooth(b - soft, b + soft, v));
    const bars = 1 - 0.5 * inside(-0.03, 0.03, Math.abs((through - w.x[0]) / (w.x[1] - w.x[0]) - 0.5) - 1 / 6);
    const field = Z < HOUSE.front ? inside(w.x[0], w.x[1], through) * inside(5.2, 9.6, height) * bars : 0;
    return (1 - 0.92 * L.sun) * (lamp * 0.5 * Math.exp(-((x - 1.4) ** 2) / 22 - Math.max(0, HOUSE.steps.Z - Z) / 3.4) * (Z < HOUSE.front ? 1 : 0) + 0.42 * lit * field);
  };
  const shade = ([x, , Z]) => (x > HOUSE.x[1] - 0.4 * (Z - 1) && x < HOUSE.x[1] + 9 && Z > -1 && Z < HOUSE.back + 1 ? 0.5 : 1); // the house keeps the sky's light off the grass on its right
  const air = (p) => (0.2 + 0.2 * L.sun + 0.35 * L.outside) * (0.8 + 0.2 * smooth(-30, 10, p[2]));
  const level = (p) => air(p) * shade(p) + cast(p);
  const grass = [[0, mixHex(night, P.ink, 0.3)], [0.2, mixHex(L.wall[1][1], '#0c2c44', 0.45)], [0.45, mixHex(L.wall[2][1], '#1c5a68', 0.4)], [0.7, mixHex(L.porch[4]?.[1] ?? L.key, '#1c5a68', 0.25)], [1, L.key]];
  surface(ctx, V, flat(-70, -50, 70, 80), air, grass, { grain: 0.16, seed: 97 });
  surface(ctx, V, flat(-70, -50, 70, 80), (p) => 2 * (1 - shade(p)), [[0, night, 0], [1, night, 0.7]], { grain: 0.5, step: 3, seed: 93 });
  surface(ctx, V, flat(-70, -50, 70, 80), (p) => 1.7 * cast(p), shine(L), { grain: 0.9, step: 3, seed: 92 });
  const quad = (face, colour, ...steps) => form(ctx, face.map((q) => V.pt(...q)), colour, ...steps);
  surface(ctx, V, flat(-70, -26, 70, FENCE.Z - 2.2), (p) => 0.6 * air(p) + cast(p), L.porch, { seed: 98, grain: 0.3 }); // the street with its kerb
  quad(flat(-70, FENCE.Z - 2.2, 70, FENCE.Z - 1.9), mixHex(L.porch[2][1], L.cool, 0.25));
  const random = prng(12);
  random();
  for (let Z = HOUSE.steps.Z - 0.2; Z > FENCE.Z - 1.4; Z -= 1.25) {
    const [a, b] = [1.5 - 0.12 * random(), 1.5 - 0.12 * random()];
    const face = flat(-a, Z - 1.08, b, Z);
    quad(face.map(([px, py, pz]) => [px + 0.12, py, pz - 0.08]), rgba(night, 0.6));
    surface(ctx, V, face, (p) => 0.14 + 0.34 * L.sun + 1.05 * level(p), L.porch, { seed: 99 });
  }
  // hedge along the street, open where the path goes through
  const hedge = [mixHex(night, '#0a2030', 0.4), mixHex(L.wall[1][1], '#17485a', 0.5), mixHex(mixHex(L.cool, '#1c5a68', 0.35), L.key, L.sun)];
  const block = (x0, z0, x1, z1, high) => {
    quad([[x0 + 0.5, y, z1], [x1 + 0.9, y, z1], [x1 + 0.9, y, z0 - 0.9], [x0 + 0.5, y, z0 - 0.9]], rgba(night, 0.55));
    quad([[x0, high, z1], [x0, high, z0], [x0, y, z0], [x0, y, z1]], mixHex(hedge[1], hedge[2], 0.35), sh(...V.pt(x0, y, z0), ...V.pt(x0, high, z0), hedge[0], 0.8));
    quad([[x0, high, z0], [x1, high, z0], [x1, y, z0], [x0, y, z0]], hedge[0], sh(...V.pt(x0, high, z0), ...V.pt(x0, y, z0), hedge[1], 0.7));
    quad([[x0, high, z1], [x1, high, z1], [x1, high, z0], [x0, high, z0]], hedge[1], sh(...V.pt(x0, high, z1), ...V.pt(mix(x0, x1, 0.7), high, z0), hedge[2], 0.6));
  };
  block(FENCE.x[0], FENCE.Z, FENCE.x[0] + 1.1, 16, 1.0);
  const crowns = [[-7.4, 14.5, 3.1, 4], [12.6, 9.4, 3.6, 6], [16.5, 15, 3.0, 7], [-6.6, -6.2, 1.5, 9]];
  ctx.beginPath(); // their shadows fall together, away from the light at the upper left
  for (const [px, pz, r] of crowns) {
    const k = V.scale(px, 0, pz);
    const [x0, y0] = V.pt(px, y, pz);
    const [sx, sy] = V.pt(px + r * 1.9, y, pz - r * 0.9);
    ctx.moveTo(x0 - 0.12 * r * k, y0);
    ctx.lineTo(sx - 0.2 * r * k, sy - 0.4 * r * k);
    ctx.lineTo(sx - 0.4 * r * k, sy + 0.3 * r * k);
    ctx.closePath();
    ctx.ellipse(sx, sy, r * k * 1.15, r * k * 0.5, 0.42, 0, 7);
  }
  ctx.fillStyle = rgba(night, 0.6);
  ctx.fill();
  for (const [px, pz, r, seed] of crowns) {
    const [cx, cy] = V.pt(px, y + r * 1.35, pz);
    const k = V.scale(px, 0, pz);
    form(ctx, box(cx - 0.07 * r * k, cy, cx + 0.07 * r * k, V.pt(px, y, pz)[1]), hedge[0]);
    const next = prng(seed);
    next();
    const line = Array.from({ length: 17 }, (_, i) => { const a = (i / 17) * Math.PI * 2; const d = r * k * (0.97 + 0.1 * (next() - 0.5)); return [cx + Math.cos(a) * d, cy + Math.sin(a) * d]; });
    form(ctx, (q) => blob(q, line), hedge[1], sh(cx + r * k, cy + r * k * 0.8, cx - r * k * 0.2, cy - r * k * 0.1, hedge[0]), sh(cx - r * k, cy - r * k * 0.9, cx - r * k * 0.05, cy, hedge[2], 0.75));
  }
  block(FENCE.x[0], FENCE.Z, -2.1, FENCE.Z + 1.1, 1.0);
  block(2.1, FENCE.Z, FENCE.x[1], FENCE.Z + 1.1, 1.0);
};

/**
 * homeAbove({ x, y, zoom, light, lamp, window, open }): your house obliquely from above in its garden, street and hedge at the bottom. Dark grass for type on the left: x 64 … 620, y 80 … 460.
 * → { L, at, back(ctx), front(ctx) }: at.giant, at.you { x, y, h } on the path · at.point(x, Z, height) metres of the house → { x, y, k } · at.door, at.window, at.step, at.chimney
 * Figures are seen from slightly above there: giant with eye 1500, everything that falls (shadow) goes to the lower right.
 */
export function homeAbove({ x = 0, y = 0, zoom = 1, light = 'night', lamp = null, window: lit = 1, open = 0, glow = 'gold', number = '' } = {}) {
  const { L } = lightOf(light);
  const on = lamp ?? L.lamp ?? 0;
  const move = { x, y, zoom };
  const foot = [W / 2 + x + (ABOVE.x - W / 2) * zoom, H / 2 + y + (ABOVE.y - H / 2) * zoom];
  const V = houseLens('above', ...foot, ABOVE.h * zoom);
  const spots = spotsOf(V);
  const figure = (X, Z, tall) => { const p = spots.point(X, HOUSE.ground, Z); return { ...p, h: tall * p.k }; };
  return {
    L,
    at: { ...spots, giant: figure(0, -8.6, 5.25), you: figure(0.2, -11.6, 1.75), point: (X, Z, height = HOUSE.ground) => spots.point(X, height, Z) },
    back(ctx) {
      const garden = (a, b, alpha) => { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha *= alpha; flatPicture(ctx, `garden ${a} ${b}`, light, paintGarden(a, b), move); ctx.restore(); };
      if (on < 1 || lit < 1) garden(0, 0, 1);
      garden(1, 1, on * lit);
      if (on < 1) garden(0, 1, lit * (1 - on));
      house(ctx, ...foot, ABOVE.h * zoom, { from: 'above', light, lamp, window: lit, open, glow, number });
    },
    front() {},
  };
}
