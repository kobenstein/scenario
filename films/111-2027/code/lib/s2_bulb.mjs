// What Dr. Weber works with in 2.10 and 2.15 to 2.18: a large glass bulb, the lamp of the golden row it is screwed into, and the crate the bulbs come from. All measures in millimetres, y up is negative.
import { blob, circlePts, clamp, form, halo, limb, mix, mixHex, orb, P, prng, rgba, scaled, sh, trace } from '../../../../bausatz/index.mjs';
import { box, onFace } from './solid.mjs';

const TURN = 2 * Math.PI;
/** The bulb stands on the end of its thread: height of its middle, radius of the glass, top, and how much of it disappears in the socket */
export const BULB = { middle: 228, r: 100, top: 328, thread: 70 };
/** The lamp: height of the upper rim of its socket and the way to the next one, in metres */
export const LAMP = { high: 1, step: 2.3 };
const half = [[36, -60, 1], [38, -84], [51, -122], [80, -164], [100, -226], [88, -280], [52, -316]];
const GLASS = [...half, [0, -328], ...half.toReversed().map(([x, y, ...rest]) => [-x, y, ...rest])];
const glass = (c) => blob(c, GLASS, { k: 0.45 });
export const BRASS = { base: '#b87a3c', lit: '#ffdf9c', dark: '#5a2f3c', deep: '#341a35' };
/** The dark on something round. side = where the light comes from (−1 left … 1 right, 0 from above: then both edges are a little dark), from … to = px from the middle, on the far side … past the middle */
const darkSide = (side, from, to, colour, a) => [-1, 1].map((way) => {
  const share = clamp(0.5 - 0.5 * way * side);
  return share > 0.02 && sh(way * from, 0, -way * to, 0, colour, a * share);
});
/** The light on its edge, from … to = px from the middle, on the side of the light */
const litEdge = (side, from, to, colour, a) => [-1, 1].map((way) => {
  const share = clamp(way * side);
  return share > 0.02 && sh(way * from, 0, way * to, 0, colour, a * share);
});

/**
 * One bulb, the end of its thread at (x, y), k = px per metre, tilt = radians.
 * turn = how far it has been turned (the wires inside, the stamp on the glass and the thread turn with it), lit 0..1 = how much it glows (its light around it is drawn by glowOf)
 * sun = [−1 left … 1 right, 0..1 how strong]: the low light on its edges, tone = colour of that light, sky = colour the glass mirrors, body 0..1 = how milky the dark glass is
 */
export function bulb(ctx, x, y, k, { turn = 0, lit = 0, sun = [-1, 1], tone = '#ffcf8a', sky = '#c3c6f4', body = 0.16, tilt = 0, dip = 0.2 } = {}) {
  const fine = k > 150;
  scaled(ctx, x, y, k / 1000, (c) => {
    const [side, strong] = sun;
    const above = Math.sqrt(Math.max(0, 1 - side * side)); // how much of the light comes from above
    // the thread: its ridges stand still in the room while the bulb goes down, so on the bulb they wander upwards
    form(c, (q) => blob(q, [[-36, -64, 1], [36, -64, 1], [36, -16], [22, -5], [10, 0], [-10, 0], [-22, -5], [-36, -16]], { k: 0.3 }), BRASS.base, ...darkSide(side, 40, 6, BRASS.deep, 0.9), ...litEdge(side, 40, 12, tone, 0.9 * strong), fine && ((q) => {
      const first = (((turn / TURN) % 1) + 1) % 1;
      for (let i = -1; i < 5; i++) {
        const at = -64 + (i + 1 - first) * 15;
        form(q, limb([[-38, at + 3], [0, at + 4 + 9 * dip], [38, at - 3]], [2.6, 3.6, 2.6], 10), rgba(BRASS.deep, 0.75));
        form(q, limb([[-38, at - 3], [0, at - 2 + 9 * dip], [38, at - 9]], [1.2, 2, 1.2], 10), rgba(tone, 0.75));
      }
    }));
    // behind the front of the glass: a foot of glass, two wires and the coil between them
    if (lit < 1) form(c, glass, rgba('#2b2a6a', body), sh(0, -330, 0, -190, sky, 0.3), sh(0, -80, 0, -190, '#1c1a52', 0.35));
    const glow = Math.round(lit * 16) / 16;
    if (lit > 0) form(c, glass, rgba(mixHex('#f08a34', '#ffb347', glow), clamp(2.4 * lit)), orb(0, -226, 112, '#ffe9a6', clamp(1.4 * lit - 0.3)), orb(0, -230, 70, '#fffdf0', clamp(1.5 * lit - 0.5), 1.1)); // it begins to glow deep golden, white comes last
    if (fine || k > 60) {
      const across = Math.cos(turn);
      const deep = Math.sin(turn) * dip * 34;
      const wire = mixHex('#5d4468', '#fff8dc', glow);
      form(c, limb([[0, -62], [0, -118], [0, -160]], [17, 9, 7], 12), rgba(mixHex('#b9b7ea', '#fff0c0', glow), 0.5));
      form(c, limb([[0, -156], [-20 * across, -192], [-35 * across, -236 + deep]], [2.4, 2, 2], 12), wire);
      form(c, limb([[0, -156], [20 * across, -192], [35 * across, -236 - deep]], [2.4, 2, 2], 12), wire);
      const coil = Array.from({ length: 13 }, (_, i) => [mix(-35, 35, i / 12) * across, -236 + mix(deep, -deep, i / 12) + (i % 2 ? -11 : 6) * (i > 0 && i < 12 ? 1 : 0)]);
      form(c, limb(coil, [2.6, 2.6], 72), mixHex('#d08a50', '#ffffff', glow));
    }
    // the front of the glass: edges, the light that has gone through it, a mirrored window, a stamp that turns with it
    const cold = 1 - 0.85 * lit;
    form(c, glass, null, sh(side * -108, -226 + 108 * above, side * -76, -226 + 76 * above, sky, 0.6 * cold), sh(side * 110, -232 - 104 * above, side * 62, -226 - 62 * above, tone, 0.95 * strong * cold), orb(side * -46, -196 + 24 * above, 46, tone, 0.55 * strong * cold, 1.2));
    if (fine) {
      const stamp = Math.sin(turn + 0.5);
      if (Math.cos(turn + 0.5) > 0.05) {
        c.save();
        c.translate(88 * stamp, -276 + 6 * dip);
        c.rotate(0.35 * stamp);
        c.scale(Math.cos(turn + 0.5), 1);
        form(c, circlePts(0, 0, 15, 30), rgba(P.cream, 0.42 * cold));
        form(c, (q) => q.roundRect(-8, -2.5, 16, 5, 2), rgba('#4a3f86', 0.6 * cold));
        c.restore();
      }
    }
    const [way, mirrored] = [side < 0 ? -1 : 1, clamp((Math.abs(side) - 0.15) / 0.5)]; // the bright window in the glass, on the side of the light
    if (mirrored > 0) {
      form(c, limb([[way * 58, -290], [way * 80, -252], [way * 82, -206], [way * 72, -178]], [2, 6.5, 6.5, 2], 24), rgba('#fffaf0', 0.92 * mirrored * cold * (0.35 + 0.65 * strong)));
      form(c, circlePts(way * 60, -150, 5, 16), rgba('#fffaf0', 0.8 * mirrored * cold * strong));
    }
    c.save();
    c.globalAlpha *= 0.85;
    c.lineWidth = fine ? 3 : 5;
    c.strokeStyle = lit > 0.5 ? '#fff3cf' : mixHex(sky, '#ffffff', 0.5);
    c.beginPath();
    glass(c);
    c.stroke();
    c.restore();
  }, tilt);
}

/** The light of a bulb around it, to be drawn before the bulb: (x, y) = the middle of its glass on the screen, r = its radius in px, lit 0..1 */
export function glowOf(ctx, x, y, r, lit, reach = 1) {
  if (lit <= 0) return;
  halo(ctx, x, y, r * 11 * reach, '#e8805a', 0.5 * lit, { grain: 0.3 });
  halo(ctx, x, y, r * 5.4 * reach, '#ffb350', 0.75 * lit, { grain: 0.25 });
  halo(ctx, x, y, r * 2.3, '#ffe9b0', 0.8 * lit ** 2, { grain: 0 });
}

const METAL = { base: '#48428c', lit: '#ffbe86', dark: '#221d5a' };
/** The post of a lamp, the middle of the upper rim of its socket at (x, y), k = px per metre, down = px to the ground. part: 'back' = the inside of the socket (then comes the bulb), 'front' = all the rest */
export function post(ctx, x, y, k, { part = 'front', down = k, sun = [-1, 1], tone = '#ffcf8a', dip = 0.1, warm = 0, metal = METAL } = {}) {
  const [side, strong] = sun;
  const high = (1000 * down) / k;
  const flat = Math.max(0.015, dip);
  scaled(ctx, x, y, k / 1000, (c) => {
    if (part === 'back') {
      form(c, (q) => q.ellipse(0, 0, 58, 58 * flat, 0, 0, 7), BRASS.lit, ...darkSide(side, 60, 30, BRASS.dark, 0.9));
      form(c, (q) => q.ellipse(0, 1, 44, 44 * flat, 0, 0, 7), '#2a1636');
      return;
    }
    const rim = (r, up, from, to) => Array.from({ length: 25 }, (_, i) => [r * Math.cos(mix(from, to, i / 24)), up + r * flat * Math.sin(mix(from, to, i / 24))]);
    const tube = (r0, y0, r1, y1) => [...rim(r0, y0, Math.PI, 0), ...rim(r1, y1, 0, Math.PI)];
    const lights = (r, light, dark) => [...darkSide(side, r, 0.35 * r, dark, 0.95), ...litEdge(side, 1.05 * r, 0.5 * r, light, 0.95 * strong)];
    // post (its foot stands in the grass), collar, brass socket
    if (high > 200) form(c, tube(34, 128, 40, high - 26), metal.base, ...lights(40, metal.lit, metal.dark), sh(0, high - 20, 0, high - 330, metal.dark, 0.7), warm > 0 && sh(0, 120, 0, 420, '#ffb45c', 0.6 * warm));
    form(c, tube(50, 116, 72, 160), metal.base, ...lights(72, metal.lit, metal.dark));
    form(c, tube(56, 0, 56, 118), BRASS.base, ...lights(58, tone, BRASS.deep), sh(0, 118, 0, 60, BRASS.deep, 0.5), warm > 0 && sh(0, 0, 0, 90, '#ffe6a0', 0.8 * warm));
    for (const up of [22, 92]) form(c, tube(59, up, 59, up + 11), mixHex(BRASS.base, BRASS.lit, 0.35), ...lights(60, BRASS.lit, BRASS.deep));
    const lip = 7 * Math.max(0.3, Math.min(1, 1.6 * flat));
    form(c, limb(rim(51, 0, Math.PI, 0), [lip * 0.5, lip, lip * 0.5], 30), mixHex(BRASS.base, BRASS.lit, 0.6), ...darkSide(side, 60, 20, BRASS.dark, 0.8)); // the front half of its upper edge
  });
}

const WOOD = { front: '#8a5560', lit: '#f0a868', dark: '#3c2450', side: '#5c3a58', top: '#c98a66' };
/** Where the bulbs stand in the crate: [right, back] in metres, from the back to the front */
const STAND = Array.from({ length: 15 }, (_, i) => [-0.3 + 0.15 * (i % 5) + (Math.floor(i / 5) % 2 ? 0.03 : -0.02), 0.17 - 0.16 * Math.floor(i / 5)]);
/** Which of them is taken out when: the last ones in this list stay longest */
const TAKEN = [12, 7, 3, 10, 1, 14, 5, 8, 0, 11, 4, 13, 2, 9, 6];
/** The stencil on the front of the crate, for something that breaks easily: a glass with a crack, and two arrows that point up. In centimetres round (0, 0), wood = the colour behind it */
function stamp(c, colour, wood) {
  form(c, (q) => {
    q.moveTo(-19.6, -10);
    q.bezierCurveTo(-20, -3.4, -17.4, 1.3, -14.4, 2);
    q.lineTo(-14.4, 7);
    q.bezierCurveTo(-14.4, 8.3, -18.2, 8.2, -18.4, 10);
    q.lineTo(-8.2, 10);
    q.bezierCurveTo(-8.4, 8.2, -12.2, 8.3, -12.2, 7);
    q.lineTo(-12.2, 2);
    q.bezierCurveTo(-9.2, 1.3, -6.6, -3.4, -7, -10);
    q.closePath();
    for (const x of [6.4, 17.4]) trace(q, [[x, -10], [x + 4.6, -4], [x + 1.6, -4], [x + 1.6, 5.4], [x - 1.6, 5.4], [x - 1.6, -4], [x - 4.6, -4]]);
    q.rect(1.4, 8, 21, 2);
  }, colour);
  form(c, [[-12.6, -10.4], [-11, -7], [-12.9, -5.8], [-11.2, -2.2], [-14.2, -5.6], [-12.5, -6.8], [-14.4, -10.4]], wood);
}

/**
 * The crate with his bulbs, open at the top: see = the camera, at = [x, z] on the ground, left = how many of the 15 bulbs are still in it
 * sun = the low light as for bulb(), warm = [colour, 0..1]: light of the lit row on its left side, old 0..1 = how grey the wood has become, snow 0..1 = how much snow lies on it, tone = the light
 */
export function crate(ctx, see, [x, z], { left = 15, sun = [-1, 1], tone = '#ffcf8a', night = 0, warm = 0, old = 0, snow = 0 } = {}) {
  const [wide, deep, high] = [0.44, 0.28, 0.4];
  const to = ([out, up, right]) => see([x + right, up, z - out]);
  const from = [z - see.at[2], see.at[1], see.at[0] - x];
  const n = Math.round(night * 8) / 8;
  const colour = (hex) => mixHex(mixHex(hex, '#8d86a8', 0.55 * old), '#141544', 0.62 * n);
  const light = mixHex(tone, '#8a94e6', n);
  const wall = (size, tones) => box(ctx, to, from, size, tones);
  const across = (hex, alpha, share) => (q) => sh(q[0][0], q[0][1], mix(q[0][0], q[1][0], share), mix(q[0][1], q[1][1], share), hex, alpha);
  // inside: back wall, straw, bulbs
  wall([[-deep - 0.02, -deep], [0.02, high], [-wide, wide]], { out: [colour(WOOD.dark)], top: colour(WOOD.top) });
  const inside = [[-deep, high - 0.13, -wide], [-deep, high - 0.13, wide], [deep, high - 0.13, wide], [deep, high - 0.13, -wide]].map(to);
  form(ctx, inside, colour('#a8804e'));
  const gone = new Set(TAKEN.slice(0, 15 - left));
  for (const [i, [right, back]] of STAND.entries()) {
    if (gone.has(i)) continue;
    const [sx, sy, k] = see([x + right, high - 0.2, z + back]);
    bulb(ctx, sx, sy, k, { turn: 1.3 * i, sun: [sun[0], sun[1] * (1 - 0.75 * n)], tone: light, sky: mixHex('#c3c6f4', '#5a63c4', n), body: 0.3, tilt: 0.12 * Math.sin(5.1 * i) });
    if (warm > 0) form(ctx, circlePts(sx - 0.05 * k, sy - 0.25 * k, 0.028 * k, 16), rgba('#ffd98a', 0.85 * warm));
  }
  if (snow > 0) {
    const [ax, ay, k] = to([0, high, 0]);
    form(ctx, (c) => blob(c, [[ax - wide * k, ay + 0.03 * k], [ax - wide * 0.8 * k, ay - 0.13 * snow * k], [ax - 0.1 * k, ay - 0.24 * snow * k], [ax + wide * 0.7 * k, ay - 0.15 * snow * k], [ax + wide * k, ay + 0.03 * k], [ax, ay + 0.1 * k]]), '#c9d1fa', sh(ax, ay + 0.06 * k, ax, ay - 0.12 * k, '#5c6bd0', 0.8), sh(ax - wide * k, ay - 0.2 * k, ax, ay, '#f4f5ff', 0.8));
  }
  // side walls and front: four boards with gaps, two battens
  for (const end of [-1, 1]) wall([[-deep, deep], [0.02, high], end < 0 ? [-wide - 0.02, -wide] : [wide, wide + 0.02]], { left: [colour(WOOD.side), warm > 0 && across('#ffb45c', 0.9 * warm, 1)], right: colour(WOOD.side), top: colour(WOOD.top) });
  for (let i = 0; i < 4; i++) {
    const [low, up] = [0.02 + i * 0.096, 0.108 + i * 0.096];
    wall([[deep, deep + 0.022], [low, up], [-wide - 0.02, wide + 0.02]], {
      out: [colour(mixHex(WOOD.front, WOOD.dark, 0.1 * ((i * 7) % 3))), (q) => sh(q[3][0], q[3][1], q[0][0], q[0][1], colour(WOOD.dark), 0.6), (q) => sh(q[0][0], q[0][1] - 1, q[3][0], mix(q[0][1], q[3][1], 0.3), light, 0.75 * sun[1]), warm > 0 && across('#ffb45c', 0.75 * warm, 0.7)],
      top: [colour(WOOD.top)], bottom: colour(WOOD.dark),
    });
  }
  for (const end of [-1, 1]) wall([[deep + 0.022, deep + 0.045], [0.0, high + 0.012], [end * wide - 0.03, end * wide + 0.03]], { out: [colour(WOOD.front), across(light, 0.8 * sun[1], 0.6)], left: [colour(WOOD.side), warm > 0 && across('#ffb45c', 0.9 * warm, 1)], right: colour(WOOD.dark), top: colour(WOOD.lit) });
  onFace(ctx, to, [deep + 0.023, 0.21, 0], (c) => stamp(c, rgba(mixHex('#ffe3bf', '#8a8fd8', n), 0.86), colour(WOOD.front)));
  if (snow > 0) {
    const random = prng(5);
    const [ax, ay, k] = to([deep + 0.02, high, 0]);
    form(ctx, (c) => blob(c, Array.from({ length: 16 }, (_, i) => [ax + mix(-wide - 0.03, wide + 0.03, (i < 9 ? i : 15 - i + 1) / 8) * k, ay + (i < 9 ? -0.05 * snow : 0.02 + 0.05 * snow * random()) * k]), { k: 0.5 }), '#dfe4ff', sh(ax, ay + 0.06 * k, ax, ay - 0.03 * k, '#7a86de', 0.7));
  }
}
