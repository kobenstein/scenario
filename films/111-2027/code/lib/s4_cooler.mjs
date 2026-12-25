// 4.07 · An office is an office: at night three machines stand round the water cooler. A bubble rises, they look after it, and nobody says a word.
import {
  art, blob, circlePts, clamp, form, glide, H, halo, limb, lin, mix, orb, osc, P, prng, rgba, s2, scaled, sh, W,
} from '../../../../bausatz/index.mjs';
import { turbine } from './machine.mjs';
import { timesOf } from './passage.mjs';
import { CITY, cityPicture } from './s4_hall.mjs';
import { inTiles, snapshot } from './s4_tiles.mjs';

const BOTTLE = { x: 960, y: 455, half: 176, high: 236, water: -158 };
/** Half of its outline from the top down: a bottle that stands on its head */
const SIDE = [[0, -232], [88, -232], [140, -226], [168, -204], [176, -168], [176, -70], [170, -56], [176, -42], [176, 62], [170, 76], [176, 90], [174, 122], [152, 158], [104, 186], [66, 200], [58, 214], [58, 236]];
const OUTLINE = [...SIDE, ...SIDE.slice(1).toReversed().map(([x, y]) => [-x, y])];
const bottlePath = (c) => blob(c, OUTLINE, { close: true });

export function coolerPlan(s) {
  const office = s.w('office', 1);
  return { from: s.r('4.07'), rise: office - 0.62, top: office + 0.1, out: s.r('4.08') };
}
/** Where a layer lies while the camera goes slowly closer: depth 0 = the wall, 1 = the machines. (x, y) = the place of the middle of the picture, k = its size */
const pose = (t, p, depth) => {
  const way = glide(t, [[p.from - 0.6, 0], [p.out + 0.8, 1]]);
  return { x: W / 2 - 46 * depth * mix(-0.6, 1, way), y: 520, k: 1 + (0.03 + 0.05 * depth) * way };
};
const layer = (ctx, t, p, depth, draw) => {
  const { x, y, k } = pose(t, p, depth);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  ctx.translate(-W / 2, -520);
  draw(ctx);
  ctx.restore();
};
const AT_COOLER = 0.7;

/** The wall of the corner: on the left the window with the city, on the right it is dark */
const corner = () => art('corner of the cooler', 2300, 1240, (c) => {
  c.translate(190, 80);
  form(c, (q) => q.rect(-200, -90, 2320, 1260), '#1d2378', sh(0, 1100, 0, 120, '#0a0e3e', 0.92), sh(2100, 0, 1120, 0, '#0a0d3a', 0.95), orb(960, 420, 900, '#2f5aa8', 0.7));
  const [l, r, top, sill] = [-120, 700, 40, 742];
  form(c, (q) => q.rect(l - 26, top - 26, r - l + 52, sill - top + 52), '#11164f');
  c.save();
  c.beginPath();
  c.rect(l, top, r - l, sill - top);
  c.clip();
  const size = 1.2;
  c.drawImage(cityPicture(), 96 - (CITY.wide / 2 + 132) * size, 690 - CITY.line * size, CITY.wide * size, CITY.high * size);
  c.restore();
  for (const x of [l + 270, l + 545]) form(c, (q) => q.rect(x - 7, top, 14, sill - top), '#141958', sh(x + 8, 0, x - 5, 0, '#090c36', 0.9));
  form(c, (q) => q.rect(l - 44, sill + 4, r - l + 88, 22), '#5d66c6', sh(0, sill + 28, 0, sill, '#232a80', 0.8));
}, 1);

/** The body of the cooler: two taps in a lit niche. Origin = the middle of the bottle */
const stand = () => art('water cooler', 620, 980, (c) => {
  c.translate(310, 60);
  const body = (q) => q.roundRect(-206, 206, 412, 760, [46, 46, 10, 10]);
  form(c, body, '#aab2ee', sh(210, 0, -40, 0, '#2c3390', 0.92), sh(-210, 0, -120, 0, '#eef1ff', 0.8), sh(0, 960, 0, 300, '#1c2170', 0.85), sh(0, 200, 0, 250, P.c1, 0.6));
  form(c, (q) => { q.moveTo(-150, 214); q.bezierCurveTo(-150, 186, 150, 186, 150, 214); q.lineTo(150, 226); q.bezierCurveTo(150, 246, -150, 246, -150, 226); q.closePath(); }, '#7f8be0', sh(150, 0, -30, 0, '#2a3190', 0.85), sh(-150, 0, -70, 0, '#dfe4ff', 0.7));
  form(c, (q) => q.ellipse(0, 212, 118, 13, 0, 0, 7), '#151a5c', orb(0, 212, 80, P.c2, 0.7)); // the bottle sinks into it
  form(c, (q) => q.roundRect(-146, 292, 292, 262, 26), '#151a5c', sh(0, 292, 0, 420, '#080b33', 0.9), orb(0, 560, 190, P.c3, 0.85)); // the niche
  form(c, (q) => q.roundRect(-146, 536, 292, 30, 10), '#7f8be0', sh(0, 566, 0, 536, '#2a3190', 0.8));
  for (let i = -5; i <= 5; i++) form(c, (q) => q.roundRect(i * 24 - 8, 545, 16, 6, 3), '#1a1f66');
  for (const [x, tone, light] of [[-62, '#37bde0', '#dffaff'], [62, '#ff9f55', '#ffe3bd']]) {
    form(c, (q) => q.roundRect(x - 13, 292, 26, 66, 6), '#8f98ea', sh(x + 13, 0, x - 8, 0, '#2a3190', 0.85));
    form(c, (q) => q.roundRect(x - 30, 316, 60, 22, 9), tone, sh(x + 30, 340, x - 10, 316, '#1a2466', 0.6), sh(x - 30, 314, x, 330, light, 0.8));
    form(c, (q) => q.roundRect(x - 7, 354, 14, 18, 4), '#d6dcff');
  }
  form(c, circlePts(0, 266, 6, 18), '#8ff0c8');
  form(c, (q) => q.roundRect(214, 300, 66, 330, 20), rgba('#8fb0ff', 0.34), sh(284, 0, 230, 0, '#232a80', 0.7)); // paper cups wait in a tube, still all of them
  for (let i = 0; i < 9; i++) form(c, (q) => { const y = 326 + i * 31; q.moveTo(222, y); q.lineTo(272, y); q.lineTo(267, y + 24); q.lineTo(227, y + 24); q.closePath(); }, '#f3efe2', sh(272, 0, 236, 0, '#8a86c8', 0.8));
}, 1.25);

/** Still water: the light of the cooler shines through it from below */
const water = () => art('water in the bottle', 420, 520, (c) => {
  c.translate(210, 252);
  form(c, (q) => q.rect(-210, -252, 420, 520), '#1787ad', sh(0, -240, 0, 160, '#0c4f7c', 0.75), orb(0, 236, 300, '#8ff2ff', 0.95), sh(200, 0, 70, 0, '#07385e', 0.9), sh(-200, 0, -110, 0, '#0b4a74', 0.85));
}, 1.6);

/** The bottle, origin = its middle. bubble { x, y, r, flat } or null, wave = how strongly its surface swings, content(c) = what else is seen through it until clear = 1, glass 0..1 = its ribs and its shine */
function bottle(ctx, t, { bubble, wave, content = null, clear = 1, glass = 1 }) {
  ctx.save();
  ctx.beginPath();
  bottlePath(ctx);
  ctx.clip();
  form(ctx, (c) => c.rect(-200, -250, 400, 520), '#0d2f63', sh(0, -240, 0, -120, '#07204a', 0.8)); // the air above the water
  const level = BOTTLE.water;
  const surface = Array.from({ length: 25 }, (_, i) => { const x = mix(-182, 182, i / 24); return [x, level + wave * 11 * Math.sin(x / 38 + 9 * t) * Math.cos(x / 120)]; });
  ctx.save();
  ctx.beginPath();
  surface.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.lineTo(190, 270); ctx.lineTo(-190, 270); ctx.closePath();
  ctx.clip();
  ctx.drawImage(water(), -210, -252, 420, 520);
  const random = prng(1907);
  for (let i = 0; i < 26; i++) { // small bubbles
    const [x, speed, start, r] = [mix(-120, 120, random()), mix(0.22, 0.5, random()), random(), mix(1.6, 5, random() ** 2)];
    const way = (start + speed * t) % 1;
    form(ctx, circlePts(x * (1 - 0.6 * (1 - way) ** 3) + 5 * Math.sin(6 * t + i), mix(214, level + 8, way), r, 12), rgba('#dffaff', 0.6 * clamp(way * 6) * clamp((1 - way) * 8)));
  }
  if (bubble) {
    const { x, y, r, flat } = bubble;
    const shape = (c) => c.ellipse(x, y, r * (1 + 0.24 * flat), r * (1 - 0.22 * flat), 0, 0, 7);
    form(ctx, shape, rgba('#0b4f7c', 0.45), sh(x, y + r, x, y - r * 0.4, '#e6fdff', 0.95), sh(x - r, y, x - r * 0.5, y, '#c8f8ff', 0.8));
    form(ctx, (c) => c.ellipse(x - 0.36 * r, y - 0.4 * r, 0.26 * r, 0.15 * r, -0.6, 0, 7), rgba('#ffffff', 0.92));
  }
  ctx.restore();
  form(ctx, [...surface, ...surface.toReversed().map(([x, y]) => [x, y + 6])], '#d9fbff');
  if (content && clear < 1) { ctx.save(); ctx.globalAlpha *= 1 - clear; content(ctx); ctx.restore(); }
  // the glass: ribs, dark edges, a long shine
  ctx.globalAlpha *= glass;
  for (const y of [-56, 76]) { form(ctx, limb([[-176, y], [0, y + 13], [176, y]], [4, 3, 4], 24), rgba('#06335a', 0.5)); form(ctx, limb([[-176, y + 6], [0, y + 19], [176, y + 6]], [1.6, 1.4, 1.6], 24), rgba('#c8f8ff', 0.55)); }
  form(ctx, bottlePath, null, sh(-180, 0, -138, 0, '#e8feff', 0.5), sh(182, 0, 150, 0, '#9fe9ff', 0.6));
  form(ctx, limb([[-128, -186], [-136, -60], [-134, 60], [-120, 122]], [5, 8, 7, 3], 30), rgba('#f4ffff', 0.8));
  form(ctx, limb([[128, -170], [134, -110]], [4, 5], 8), rgba('#f4ffff', 0.6));
  ctx.restore();
}

/** One of the three with its staff badge: (x, y) = its middle, look = how far it is turned towards the bottle (−1 … 1), up 0..1 = it looks up */
function colleague(ctx, t, { x, y, r, look, up, i }) {
  form(ctx, [[x - 0.07 * r, y], [x + 0.07 * r, y], [x + 0.09 * r, H + 90], [x - 0.09 * r, H + 90]], '#2a3a92', sh(x + 0.09 * r, 0, x - 0.05 * r, 0, '#0c1144', 0.85), sh(look > 0 ? x + 0.1 * r : x - 0.1 * r, 0, x, 0, P.c1, 0.6));
  form(ctx, (c) => c.roundRect(x - 0.16 * r, y + 0.98 * r, 0.32 * r, 0.16 * r, 0.05 * r), '#3f51b8', sh(x + 0.16 * r, 0, x - 0.06 * r, 0, '#141a5c', 0.85));
  ctx.save();
  ctx.translate(x - 26 * look * up, y - 0.2 * r * up);
  ctx.rotate(0.3 * up * (look > 0 ? -1 : 1));
  ctx.scale(look < 0 ? 1 : -1, 1 - 0.06 * up); // its housing goes back on the side away from the bottle
  turbine(ctx, 0, 0, r, { turn: (look < 0 ? 1 : -1) * (2.4 + 0.3 * i) * t + i, blur: 0.28, lit: 0.95, squash: 1 - 0.32 * Math.abs(look), deep: 0.3 * r * Math.abs(look), glow: 0.45 });
  ctx.restore();
  scaled(ctx, x, y + 1.06 * r, r / 200, (c) => { // the badge
    c.rotate(osc(t, 0.035, 2.1 * i, 1.9) + 0.05 * up * Math.sin(7 * t));
    for (const side of [-1, 1]) form(c, limb([[side * 24, 4], [side * 13, 46], [side * 3, 78]], [4.6, 4.2, 3.6], 12), side < 0 ? '#37bde0' : '#1f86ad');
    form(c, (q) => q.roundRect(-10, 70, 20, 18, 4), '#d6dcff');
    form(c, (q) => q.roundRect(-50, 84, 104, 134, 10), rgba('#060a30', 0.45));
    form(c, (q) => q.roundRect(-52, 80, 104, 134, 10), '#f3efe2', sh(52, 214, -20, 120, '#a79bd0', 0.7));
    form(c, (q) => q.roundRect(-36, 94, 72, 66, 5), '#152a68');
    c.drawImage(portrait(), -30, 98, 60, 60);
    form(c, limb([[-34, 176], [34, 176]], [4.4, 4.4], 2), '#23297e');
    form(c, limb([[-34, 193], [10, 193]], [3.2, 3.2], 2), '#8a90d8');
  });
}
/** Its photograph looks like all the others */
const portrait = () => art('photograph of a machine', 120, 120, (c) => turbine(c, 60, 60, 50, { turn: 0.6, blur: 0.1, lit: 0.9, glow: 0 }), 1.5);

/** seen = { content, clear, glass }, see bottle(): only for the way in */
export function cooler(ctx, t, s, seen = {}) {
  const p = coolerPlan(s);
  const way = lin(p.rise, p.top, t);
  const level = BOTTLE.water;
  const bubble = way > 0 && way < 1 ? { x: 13 * Math.sin(10 * way), y: mix(206, level + 40, way ** 1.5), r: mix(30, 66, s2(lin(0, 0.5, way))), flat: 0.7 + 0.4 * Math.sin(17 * way) } : null;
  const after = t - p.top;
  const wave = 0.22 + (after > 0 ? 1.3 * Math.exp(-3.2 * after) * Math.min(1, after * 14) : 0);
  const up = s2(lin(p.rise + 0.08, p.top - 0.02, t)) * (1 - s2(lin(0.16, 0.6, after)));
  layer(ctx, t, p, 0, (c) => {
    c.drawImage(corner(), -190, -80, 2300, 1240);
    halo(c, BOTTLE.x, BOTTLE.y, 620, P.c2, 0.75, { grain: 0.35 });
    halo(c, BOTTLE.x, BOTTLE.y + 40, 330, P.c1, 0.6, { grain: 0.35 });
  });
  layer(ctx, t, p, 0.45, (c) => colleague(c, t, { x: 1262, y: 452, r: 142, look: -0.75, up, i: 2 }));
  layer(ctx, t, p, AT_COOLER, (c) => {
    c.translate(BOTTLE.x, BOTTLE.y);
    c.drawImage(stand(), -310, -60, 620, 980);
    bottle(c, t, { bubble, wave, ...seen });
  });
  layer(ctx, t, p, 1, (c) => {
    colleague(c, t, { x: 432, y: 540, r: 212, look: 0.85, up, i: 0 });
    colleague(c, t, { x: 1560, y: 566, r: 222, look: -0.85, up, i: 1 });
  });
}

/** The whole room of the boss bends, and we saw it through the water bottle */
export const intoTheBottle = {
  k: 'fn', lead: 0.45, dur: 0.96,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '4.07', '4.08');
    const there = pose(t, coolerPlan(next), AT_COOLER);
    const bottleAt = [there.x + there.k * (BOTTLE.x - W / 2), there.y + there.k * (BOTTLE.y - 520)];
    const share = s2(u);
    const zoom = Math.exp(mix(Math.log(6.4), 0, share)); // at first the bottle fills the whole picture
    const glass = zoom * there.k; // px per unit of the bottle
    const picture = snapshot('boss', before);
    const bend = 0.34 * s2(lin(0, 0.7, u));
    const needed = 0.57 * zoom; // the old picture stays as large as what the bottle shows of it
    const size = ((1 + needed ** -8) ** -0.125 * mix(1, 1.04, lin(0, 0.3, u))) / (1 - 0.3 * bend);
    /** Drawn together towards the edge of the glass */
    const at = (x, y) => {
      const [dx, dy] = [(x - 0.5) * W * size, (y - 0.5) * H * size];
      const far = Math.min(1.5, Math.hypot(dx / (BOTTLE.half * glass), dy / (BOTTLE.high * glass)));
      const pull = 1 - 0.45 * bend * far * far;
      return [dx * pull, dy * pull];
    };
    ctx.save();
    ctx.translate(mix(W / 2, bottleAt[0], share), mix(H / 2, bottleAt[1], share));
    ctx.scale(zoom, zoom);
    ctx.translate(-bottleAt[0], -bottleAt[1]);
    cooler(ctx, t, next, {
      content(b) {
        b.save();
        b.scale(1 / glass, 1 / glass);
        inTiles(b, picture, at, 16, 9);
        b.restore();
        form(b, (q) => q.rect(-200, -250, 400, 520), rgba('#0b6f9c', 0.55 * s2(lin(0.1, 0.8, u))));
      },
      clear: s2(lin(0.5, 0.97, u)), glass: s2(lin(0.03, 0.4, u)),
    });
    ctx.restore();
  },
};
