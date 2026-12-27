// 3.03 · Straight through the wall of the ring: on the left white heat, a few steps to the right frost. Somebody walks across and puts on one more thing with every step.
import {
  art, at, blob, c3o, dress, form, halo, H, lin, limb, memo, mix, orb, P, personS, plate, prng, rgba, s2, scaled, sh, STRIDE, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { smooth, through, zoomBetween } from './passage.mjs';
import { AT_REST, hall } from './s3_hall.mjs';
import { OPENING } from './s3_ring.mjs';
import { armTo, band, clipped, type } from './s3_teile.mjs';

// ── the wall: layers round one middle, far to the left ──
export const C = [-900, 540];
const SPAN = 0.5; // radians up and down, more than the picture shows
/** Radius of the arc that crosses the middle of the picture at x */
export const R = (x) => x - C[0];
/** Where the layers begin, in px at half height */
export const LAYER = { tiles: 628, inner: 724, blanket: 764, outer: 902, gap: 936, shield: 1036, magnet: 1086 };
const arcOf = (from, to, up = -SPAN, down = SPAN, count = 60) => band(...C, R(to), R(from), up, down, count);
const point = (x, angle) => [C[0] + R(x) * Math.cos(angle), C[1] + R(x) * Math.sin(angle)];

const heat = () => memo('wall heat', () => plate(860, H + 100, (x, y) => {
  const r = Math.hypot(x - 50 - C[0], y - 50 - C[1]);
  return 1 - 0.9 * lin(1060, 1545, r) ** 1.5;
}, [[0, '#cf6327'], [0.2, '#f39a3e'], [0.45, '#fdc968'], [0.72, '#ffe9a0'], [1, '#fff8da']], { grain: 0.3, seed: 321 }));
/** Threads of the star that run up and down along the wall. Painted once, then turned round the middle of the arcs */
const threads = () => art('wall threads', 760, 2200, (c) => {
  const random = prng(322);
  c.lineCap = 'round';
  for (let i = 0; i < 150; i++) {
    const r = mix(R(-60), R(612), random() ** 0.7);
    const from = mix(-0.85, 0.75, random());
    const bright = random() < 0.62;
    c.lineWidth = mix(2, bright ? 15 : 7, random() ** 2);
    c.strokeStyle = rgba(bright ? '#fffef2' : '#f09a3a', mix(0.15, bright ? 0.8 : 0.42, random()));
    c.beginPath();
    c.arc(C[0] + 60, 1100, r, from, from + mix(0.05, 0.3, random()));
    c.stroke();
  }
});

/** The hot side of the wall, up to the gap */
const hotLayers = () => art('wall hot layers', LAYER.gap + 60, H + 100, (c) => {
  c.translate(50, 50);
  const random = prng(323);
  // tiles that look into the heat
  const TILES = 23;
  form(c, arcOf(LAYER.tiles, LAYER.inner), '#2b1430');
  for (let i = 0; i < TILES; i++) {
    const [a, b] = [mix(-SPAN, SPAN, (i + 0.05) / TILES), mix(-SPAN, SPAN, (i + 0.95) / TILES)];
    const deep = 700 + 7 * random();
    const tile = band(...C, R(deep), R(LAYER.tiles - 6 * random()), a, b, 4);
    form(c, tile, '#a8522f', sh(...point(deep + 8, (a + b) / 2), ...point(LAYER.tiles + 14, (a + b) / 2), '#3e1a38', 0.95), sh(...point(LAYER.tiles - 6, (a + b) / 2), ...point(LAYER.tiles + 52, (a + b) / 2), '#fff3c4', 1));
  }
  // first steel shell
  form(c, arcOf(LAYER.inner, LAYER.blanket), '#6d3350', sh(...point(LAYER.inner - 4, 0), ...point(LAYER.inner + 22, 0), '#ffb066', 0.95), sh(...point(LAYER.blanket, 0), ...point(LAYER.inner + 14, 0), '#2a1642', 0.85));
  // the blanket: three pipes with water, between ribs
  form(c, arcOf(LAYER.blanket, LAYER.outer), '#33204f', sh(...point(LAYER.blanket, 0), ...point(LAYER.outer, 0), '#6a3458', 0.8));
  for (let i = 0; i < 9; i++) {
    const a = mix(-SPAN, SPAN, (i + 0.5) / 9);
    form(c, band(...C, R(LAYER.outer), R(LAYER.blanket), a - 0.0045, a + 0.0045, 3), '#1c1440', sh(...point(LAYER.blanket, a), ...point(LAYER.outer, a), '#a4567a', 0.5));
  }
  for (const [x, wide, tone] of [[790, 15, '#a25a72'], [832, 15, '#7c4a80'], [874, 15, '#5b4690']]) {
    form(c, arcOf(x - wide, x + wide), tone, sh(...point(x + wide + 2, 0), ...point(x - 6, 0), '#1a1240', 0.95), sh(...point(x - wide - 2, 0), ...point(x - wide + 13, 0), '#ffc487', 0.9));
    for (let i = 0; i < 18; i++) {
      const a = mix(-SPAN, SPAN, (i + 0.5) / 18);
      form(c, band(...C, R(x + wide + 3), R(x - wide - 3), a - 0.0028, a + 0.0028, 2), '#d98a72', sh(...point(x + wide, a), ...point(x - 6, a), '#241645', 0.95));
    }
  }
  // second steel shell
  form(c, arcOf(LAYER.outer, LAYER.gap), '#454089', sh(...point(LAYER.outer - 2, 0), ...point(LAYER.outer + 16, 0), '#d69ab0', 0.8), sh(...point(LAYER.gap, 0), ...point(LAYER.outer + 12, 0), '#141550', 0.9));
});
/** The empty gap: nothing in it, as in space */
export const GAP_AT = LAYER.gap - 130; // left edge of its page: high up and far down the arcs lie farther to the left
/** The gap itself as a picture of 270 px, to be laid at GAP_AT */
export const gapLayers = () => art('wall gap', 270, H + 100, (c) => {
  c.translate(-GAP_AT, 50);
  const random = prng(324);
  form(c, arcOf(LAYER.gap, LAYER.shield), '#070a2c', sh(...point(LAYER.gap, 0), ...point(LAYER.gap + 34, 0), '#03051c', 0.9));
  for (let i = 0; i < 26; i++) {
    const [x, y] = point(mix(LAYER.gap + 8, LAYER.shield - 8, random()), mix(-SPAN, SPAN, random()));
    form(c, (q) => q.arc(x, y, 0.9 + 1.7 * random(), 0, 7), rgba('#e8ecff', 0.35 + 0.6 * random()));
  }
  for (const a of [-0.3, 0.02, 0.235]) form(c, band(...C, R(LAYER.shield), R(LAYER.gap), a - 0.0036, a + 0.0036, 3), '#5660b4', sh(...point(LAYER.shield, a), ...point(LAYER.gap, a), '#11164e', 0.8));
});
const COLD = { x: LAYER.shield - 330, y: -560, w: 1960, h: 2200, span: 0.58 }; // much larger than the picture: this block will tip over
/** The cold side: the shield, thin and bright, and the magnet with its frost */
const coldLayers = () => art('wall cold layers', COLD.w, COLD.h, (c) => {
  c.translate(-COLD.x, -COLD.y);
  const long = (from, to) => arcOf(from, to, -COLD.span, COLD.span, 80);
  form(c, long(LAYER.shield, LAYER.shield + 20), '#a9b3f0', sh(...point(LAYER.shield + 22, 0), ...point(LAYER.shield + 4, 0), '#3b4699', 0.9));
  form(c, long(LAYER.shield + 20, LAYER.magnet), '#0a1240');
  form(c, long(LAYER.magnet, 2700), '#2a55b2', sh(W + 60, 700, 1300, 420, '#0f2260', 1), sh(W + 60, H + 40, 1360, 560, '#0c1a50', 0.8), sh(...point(LAYER.magnet, 0), ...point(1420, 0), '#8fd0fb', 0.8), orb(1060, 420, 420, '#cdeeff', 0.5));
  for (const x of [1180, 1900]) form(c, long(x, x + 5), '#16306f', sh(...point(x, 0), ...point(x + 9, 0), '#9fd8ff', 0.4));
  frost(c);
});

/** Frost grows from the cold edge into the picture: feathers of ice, and a thick crust right at the edge */
function frost(c) {
  const random = prng(327);
  const feather = (x, y, angle, long, wide) => {
    const tip = [x + Math.cos(angle) * long, y + Math.sin(angle) * long];
    form(c, limb([[x, y], [mix(x, tip[0], 0.5), mix(y, tip[1], 0.5) + 0.05 * long], tip], [wide, wide * 0.6, 0.6], 14), rgba('#eaf9ff', 0.85));
    if (long < 26) return;
    for (let i = 1; i <= 5; i++) {
      const u = i / 6.2;
      for (const side of [-1, 1]) feather(mix(x, tip[0], u), mix(y, tip[1], u) + 0.05 * long * Math.sin(Math.PI * u), angle + side * 0.85, long * 0.4 * (1 - u * 0.75), wide * 0.55);
    }
  };
  clipped(c, arcOf(LAYER.magnet, 2060), () => {
    for (let i = 0; i < 34; i++) {
      const a = mix(-0.48, 0.48, (i + random()) / 34);
      const [x, y] = point(LAYER.magnet + 4, a);
      feather(x, y, a + mix(-0.6, 0.6, random()), mix(40, 122, random() ** 1.4), mix(2.6, 5, random()));
    }
  });
  crust(c, random);
}
/** Later on the frost goes further: long feathers of ice, still quite clear */
const DEEP = LAYER.magnet - 260; // the edge of the ice bends away to the left, that has to be on the picture too
const deepFrost = () => art('wall deep frost', 1160, H + 100, (c) => {
  c.translate(-DEEP, 50);
  const random = prng(329);
  const feather = (x, y, angle, long, wide) => {
    const tip = [x + Math.cos(angle) * long, y + Math.sin(angle) * long];
    form(c, limb([[x, y], [mix(x, tip[0], 0.5), mix(y, tip[1], 0.5) - 0.07 * long], tip], [wide, wide * 0.7, 0.5], 16), rgba('#d5f0ff', 0.5));
    if (long < 30) return;
    for (let i = 1; i <= 8; i++) {
      const u = i / 9;
      for (const side of [-1, 1]) feather(mix(x, tip[0], u), mix(y, tip[1], u) - 0.07 * long * Math.sin(Math.PI * u), angle + side * 0.95, long * 0.36 * (1 - u * 0.72), wide * 0.5);
    }
  };
  for (const [angle, turn, long] of [[-0.385, 0.5, 420], [-0.29, 0.1, 560], [-0.2, 0.75, 330], [-0.06, 0.2, 250], [0.1, -0.1, 520], [0.19, -0.3, 700], [0.3, -0.35, 460]]) feather(...point(LAYER.magnet, angle), angle + turn, long, 5.5 + 2 * random());
});

function crust(c, random) {
  const outer = [];
  for (let i = 0; i <= 104; i++) outer.push(point(LAYER.magnet + 9 + 20 * random() ** 2, mix(-COLD.span, COLD.span, i / 104)));
  form(c, [...outer, ...Array.from({ length: 71 }, (_, i) => point(LAYER.magnet - 9 - 5 * Math.sin(i * 1.7), mix(COLD.span, -COLD.span, i / 70)))], '#f2fbff', sh(...point(LAYER.magnet + 26, 0), ...point(LAYER.magnet - 4, 0), '#8cc3ee', 0.8));
}

// ── who walks across ──
const GOLD = '#ffe6a6';
const HAIR = { hair: '#2a1c18', jaw: 0.92 };
/** What she wears, one more piece at every stop. The fur coat comes last and is drawn by hand */
export const LOOKS = [
  dress(['#f1e6d2', '#fffaf0', '#c98a66'], 'light', HAIR), // the shirt
  dress(['#8c3f63', GOLD, '#42204a'], 'light', HAIR), // a cardigan
  dress(['#4d5c9e', '#ffdca8', '#20295e'], 'light', HAIR), // a parka
  dress(['#4d5c9e', '#e9dcd8', '#20295e'], 'light', HAIR), // scarf and hat go on top of it
];
/** Her way over the grating: h = her height, y = where her feet are, from … to = x, px */
export const WALK = { h: 412, y: 806, from: 574, to: 1118 };
/** When what happens in 3.03 */
export function wallPlan(s) {
  const go = s.w('a few') - 0.32;
  const stop = go + 2.32;
  return {
    go, stop,
    on: [0.3, 0.72, 1.2, 1.72, 2.2].map((after) => go + after),
    hot: [s.w('than'), s.w('center'), s.w('sun')],
    cold: [s.w('colder'), s.w('Pluto')],
  };
}

/** The colours of the fur coat */
export const FUR = { base: '#a26d4c', lit: '#ffdc9c', dark: '#3f2347', trim: '#fdf1dd', trimDark: '#b59cc0' };
/** An outline with short soft tufts along it */
export function tufted(outline, size, seed) {
  const random = prng(seed);
  return outline.flatMap(([x, y], i) => {
    const [nx, ny] = outline[(i + 1) % outline.length];
    const long = Math.hypot(nx - x, ny - y);
    const count = Math.max(1, Math.round(long / (size * 1.7)));
    const [ox, oy] = [(ny - y) / long, -(nx - x) / long];
    return Array.from({ length: count }, (_, k) => {
      const out = size * mix(0.45, 1.1, random());
      return [[mix(x, nx, k / count), mix(y, ny, k / count)], [mix(x, nx, (k + 0.6) / count) + ox * out, mix(y, ny, (k + 0.6) / count) + oy * out]];
    }).flat();
  });
}
/** The fur coat, in the units of the body: body, hem, sleeve and mitten. blow 0..1 = she lifts the mitten to her mouth, shiver = small shift to the side */
export function furCoat(c, { shiver = 0, blow = 1 } = {}) {
  const x = shiver;
  const { base, lit, dark, trim, trimDark } = FUR;
  const body = tufted([[-116 + x, -806], [40 + x, -826], [108 + x, -764], [138 + x, -600], [146 + x, -420], [160 + x, -232], [-146 + x, -232], [-166 + x, -420], [-152 + x, -640]], 9, 17);
  form(c, (q) => blob(q, body), base, sh(180, -300, 10, -420, dark, 0.95), sh(0, -190, 0, -330, dark, 0.6), sh(-186, -520, -96, -500, lit, 1));
  const random = prng(18);
  for (let i = 0; i < 60; i++) { // tufts inside
    const [px, py] = [mix(-134, 116, random()) + x, mix(-770, -262, random())];
    form(c, limb([[px, py], [px + 4, py + 11], [px - 3, py + 25]], [4, 3.6, 0.7], 8), px < -40 + x ? rgba(lit, 0.7) : rgba(dark, 0.55));
  }
  form(c, (q) => blob(q, tufted([[-158 + x, -268], [172 + x, -268], [176 + x, -206], [-162 + x, -206]], 9, 19)), trim, sh(200, -200, 20, -250, trimDark, 0.95), sh(-176, -230, -110, -230, '#ffffff', 0.9));
  // the sleeve: she blows into her mitten
  const hand = [mix(132, 98, blow) + x, mix(-536, -838, blow)];
  const elbow = [mix(24, 92, blow) + x, mix(-590, -634, blow)];
  const along = (u) => [mix(elbow[0], hand[0], u), mix(elbow[1], hand[1], u)];
  form(c, limb([[-34 + x, -744], elbow, along(0.62)], [68, 62, 52]), base, sh(elbow[0] + 80, elbow[1] + 36, elbow[0] - 34, elbow[1] - 40, dark, 0.95), sh(-112, -690, -44, -664, lit, 0.9));
  form(c, (q) => blob(q, [[hand[0] - 38, hand[1] + 40], [hand[0] - 33, hand[1] - 14], [hand[0] - 2, hand[1] - 36], [hand[0] + 32, hand[1] - 14], [hand[0] + 34, hand[1] + 40]]), '#3d5fc0', sh(hand[0] + 40, hand[1] + 40, hand[0] - 10, hand[1] - 10, '#14205c', 0.9), sh(hand[0] - 40, 0, hand[0] - 14, 0, '#cfe0ff', 0.8));
  form(c, limb([along(0.62), along(0.86)], [59, 57], 12), trim, sh(hand[0] + 70, hand[1] + 90, hand[0] - 20, hand[1] + 20, trimDark, 0.9));
}
/** The hood: its back goes behind the head */
export function furHood(c, { shiver = 0 } = {}) {
  const x = 14 + shiver;
  form(c, (q) => blob(q, tufted([[-104 + x, -800], [-116 + x, -900], [-92 + x, -988], [-30 + x, -1042], [44 + x, -1040], [92 + x, -984], [98 + x, -900], [84 + x, -800]], 8, 23)), FUR.base, sh(110, -820, -30, -900, FUR.dark, 0.85), sh(-134, -930, -58, -918, FUR.lit, 1));
}
/** and this is its edge, with the light fur round her face */
export function furTrim(c, { shiver = 0 } = {}) {
  const x = 14 + shiver;
  const oval = (wide, high, count, up = 0) => Array.from({ length: count }, (_, i) => {
    const a = (i / count) * 2 * Math.PI;
    return [x + wide * Math.cos(a), -916 - up + high * Math.sin(a)];
  });
  form(c, (q) => {
    blob(q, tufted(oval(106, 122, 20, 14), 8, 31));
    blob(q, oval(66, 84, 14).reverse());
  }, FUR.base, sh(116, -860, -20, -930, FUR.dark, 0.85), sh(-116, -940, -58, -930, FUR.lit, 1));
  form(c, (q) => {
    blob(q, tufted(oval(88, 108, 22), 11, 29));
    blob(q, oval(53, 70, 14).reverse());
  }, FUR.trim, sh(120, -830, -20, -920, FUR.trimDark, 0.95), sh(-100, -940, -46, -930, '#ffffff', 0.9));
}
function hatAndScarf(c, u, sway) {
  if (u <= 0) return;
  c.save();
  c.translate(12, -40 * (1 - u) ** 2);
  form(c, (q) => blob(q, [[-64, -934, 1], [-68, -972], [-40, -1014], [4, -1022], [44, -1006], [62, -962], [60, -934, 1]]), '#d9e6ff', sh(70, -930, -10, -980, '#5f74c4', 0.9), sh(-78, -960, -34, -960, '#fff3cf', 0.9));
  form(c, (q) => q.roundRect(-70, -950, 136, 30, 14), '#f5f9ff', sh(70, -930, 0, -940, '#7488d0', 0.8));
  form(c, (q) => q.arc(-6, -1032, 21, 0, 7), '#f5f9ff', sh(16, -1016, -14, -1040, '#7488d0', 0.8));
  c.restore();
  const drop = mix(-820, -560, u);
  form(c, limb([[-26, -806], [-58, -760], [-72 - 26 * sway, mix(-790, -680, u)], [-86 - 46 * sway, drop]], [25, 27, 26, 23]), '#d9e6ff', sh(-20, -700, -70, -700, '#5f74c4', 0.85), sh(-120, -700, -84, -700, '#fff3cf', 0.85));
  form(c, (q) => blob(q, [[-70, -838], [0, -846], [66, -836], [70, -800], [30, -778], [-40, -778], [-76, -800]]), '#eef4ff', sh(80, -790, 0, -820, '#6b7fcb', 0.9), sh(-84, -820, -40, -816, '#fff3cf', 0.9));
}

/** From here on she wipes her forehead */
const s2Start = (plan) => plan.hot[0] + 0.1;
/** The worker who walks from the heat into the cold. shadow 0..1 = her shadow on the grating */
export function walker(ctx, t, plan, { shadow = 1 } = {}) {
  const u = lin(plan.go, plan.stop, t);
  const eased = u < 0.12 ? (u * u) / 0.24 : u > 0.86 ? 0.87 - ((1 - u) ** 2) / 0.28 : u - 0.06; // starts and stops, in between an even pace
  const way = ((WALK.to - WALK.from) * eased) / 0.87;
  const x = WALK.from + way;
  const amp = s2(lin(plan.go - 0.1, plan.go + 0.22, t)) * (1 - s2(lin(plan.stop - 0.2, plan.stop + 0.14, t)));
  const ph = way / (STRIDE * WALK.h);
  const cold = lin(WALK.from, WALK.to, x);
  const furry = at(t, plan.on[4], 0.36, c3o);
  const shiver = furry * 2.2 * Math.sin(t * 41);
  const turn = 1 - 0.72 * s2(lin(plan.on[4] - 0.1, plan.on[4] + 0.5, t));
  const pose = { t, ph, amp, turn, l: mix(1, 0.75, cold), r: 0.15 + 0.25 * cold, shade: mix(0.95, 0.6, cold), hair: 'bun', nod: furry * -0.15 };
  // a long shadow runs away from the heat, over the bridge
  form(ctx, [[x - 40, WALK.y - 3], [x + 40, WALK.y - 5], [x + mix(620, 300, cold), WALK.y - 9], [x + mix(620, 300, cold), WALK.y + 5], [x + 30, WALK.y + 6]], null, sh(x + 10, 0, x + mix(640, 320, cold), 0, '#0c0a2e', 0.85 * shadow));
  const inUnits = (draw) => scaled(ctx, x, WALK.y, WALK.h / 1000, (c) => {
    c.translate(0, -8 * amp * Math.abs(Math.sin(2 * Math.PI * ph)));
    draw(c);
  });
  const hemline = mix(-1090, -150, furry); // so far the fur coat has come down
  if (furry > 0) inUnits((c) => clipped(c, (q) => q.rect(-320, -1200, 640, 1200 + hemline), () => furHood(c, { shiver })));
  let stage = 0;
  while (stage < 3 && t >= plan.on[stage]) stage++;
  const fresh = stage ? at(t, plan.on[stage - 1], 0.3, c3o) : 1; // the next garment comes down over the last one
  const wiping = s2(lin(s2Start(plan), s2Start(plan) + 0.3, t)) * (1 - s2(lin(plan.go - 0.35, plan.go, t)));
  const wear = (k) => personS(ctx, x, WALK.y, WALK.h, { ...pose, look: LOOKS[k], ...(wiping > 0 ? { arms: 'none' } : {}) });
  if (fresh < 1) {
    wear(stage - 1);
    const hem = WALK.y - WALK.h * mix(0.86, 0.29, fresh);
    clipped(ctx, (c) => c.rect(x - 200, 0, 400, hem), () => wear(stage));
  } else wear(stage);
  if (wiping > 0) inUnits((c) => {
    const rub = 9 * Math.sin((t - plan.go) * 8.5) * wiping;
    armTo(c, LOOKS[0], [-10, -760], [mix(16, 58 + rub, wiping), mix(-446, -962, wiping)], { bend: -1, upper: 164, fore: 160, wide: [50, 46, 30], palm: mix(1.5, -1.0, wiping), l: 1, r: 0.2, shade: 0.8 });
  });
  inUnits((c) => {
    c.save();
    if (furry > 0) {
      c.beginPath();
      c.rect(-320, hemline, 640, 1200);
      c.clip();
    }
    if (furry < 1) hatAndScarf(c, at(t, plan.on[3], 0.34, c3o), amp * Math.sin(2 * Math.PI * ph - 0.8));
    c.restore();
    if (furry > 0) {
      clipped(c, (q) => q.rect(-320, -1200, 640, 1200 + hemline), () => {
        furCoat(c, { shiver, blow: s2(lin(plan.on[4] + 0.35, plan.on[4] + 0.85, t)) });
        furTrim(c, { shiver });
      });
    }
  });
  // it is hot: drops fall from her forehead
  for (let i = 0; i < 3; i++) {
    const drop = lin(0, 0.62, t - s2Start(plan) - 0.45 - 0.42 * i);
    if (drop > 0 && drop < 1) form(ctx, (c) => c.ellipse(x + 24 + 17 * drop, WALK.y - 0.93 * WALK.h + 190 * drop * drop, 3.4, 5.6, 0, 0, 7), rgba('#5fa8e8', 1 - drop ** 4));
  }
  // her breath
  const out = lin(plan.on[4] + 0.75, plan.on[4] + 1.5, t);
  if (out > 0 && out < 1) for (let i = 0; i < 4; i++) halo(ctx, x + 62 + (40 + 22 * i) * out, WALK.y - 0.87 * WALK.h - (14 + 13 * i) * out, (17 + 7 * i) * (0.6 + out), '#dff4ff', 0.55 * Math.sin(Math.PI * out), { grain: 0.6 });
}

// ── the bridge she walks on ──
export const bridge = () => art('wall bridge', W + 100, 300, (c) => {
  c.translate(50, 0);
  const y = 130; // the walkway; 130 px above it are for the railing
  for (let x = -20; x < W + 60; x += 186) form(c, (q) => q.rect(x, 0, 9, y), '#231a4c', sh(x - 3, 0, x + 6, 0, x < 700 ? P.g1 : '#8fc4ff', 0.9));
  form(c, (q) => q.rect(-50, 0, W + 100, 9), '#2c215a', sh(0, -4, 0, 7, '#ffd894', 0.85), sh(W, 0, 760, 0, '#6f9fe0', 0.9));
  form(c, (q) => q.rect(-50, 62, W + 100, 6), '#231a4c', sh(0, 58, 0, 66, '#d9a578', 0.7), sh(W, 0, 760, 0, '#4a73c0', 0.9));
  // the ground: a grating, seen a little from above
  form(c, (q) => q.rect(-50, y - 12, W + 100, 30), '#5a3a66', sh(640, 0, 0, 0, '#d98d4c', 0), sh(-50, 0, 900, 0, '#f6b565', 1), sh(W, 0, 1000, 0, '#3f70c4', 0.95));
  form(c, (q) => { for (let x = -46; x < W + 60; x += 15) q.rect(x, y - 9, 4, 24); }, rgba('#140f38', 0.5));
  form(c, (q) => q.rect(-50, y + 18, W + 100, 34), '#241b52', sh(-50, 0, 760, 0, '#93503f', 0.95), sh(0, y + 52, 0, y + 24, '#0b0b30', 0.8), sh(W, 0, 1120, 0, '#24489a', 0.8));
  form(c, (q) => q.rect(-50, y + 17, W + 100, 5), '#ffe0a0', sh(W, 0, 620, 0, '#a9d8ff', 1));
  // ice hangs from it on the cold side
  const random = prng(331);
  for (let x = 1096; x < W + 40; x += 13 + 25 * random()) {
    const long = 14 + 62 * random() ** 1.6;
    form(c, [[x - 6, y + 50], [x + 7, y + 50], [x + 1.5, y + 50 + long]], '#dff4ff', sh(x + 8, 0, x - 5, 0, '#5d9bdc', 0.85));
  }
  // and snow lies on it
  form(c, (q) => blob(q, [[1100, y - 8, 1], [1150, y - 20], [1290, y - 24], [1470, y - 21], [1690, y - 26], [1980, y - 24, 1], [1980, y - 4, 1], [1100, y - 4, 1]]), '#f2fbff', sh(0, y - 2, 0, y - 22, '#84bbea', 0.8));
}, 1);

/** Lines of the same width under each other: { text, y } → size of its letters */
const fitted = (ctx, text, wide) => wide / widthOf(ctx, text, { size: 1 });

function hotSaying(ctx, t, plan) {
  const [left, wide] = [78, 432];
  [['HOTTER THAN', 236, plan.hot[0] - 0.36], ['THE CENTER', 338, plan.hot[1] - 0.12], ['OF THE SUN', 448, plan.hot[2] - 0.22]].forEach(([text, y, start]) => {
    const u = at(t, start, 0.5);
    if (u <= 0) return;
    const size = fitted(ctx, text, wide);
    clipped(ctx, (c) => c.rect(left - 30, y - size, wide + 80, 1.2 * size), (c) => type(c, text, left, y + (1 - u) * size, { size, color: '#5a2140' }));
  });
}
function coldSaying(ctx, t, plan) {
  const [x, span] = [1262, 560];
  [['COLDER THAN', 296, plan.cold[0] - 0.2, 0.55], ['PLUTO', 522, plan.cold[1] - 0.2, 0.42]].forEach(([text, y, start, dur]) => { // these letters freeze from left to right
    const u = s2(lin(start, start + dur, t));
    if (u <= 0) return;
    const size = fitted(ctx, text, span);
    const front = x - 10 + (span + 40) * u;
    clipped(ctx, (c) => {
      c.moveTo(x - 40, y - size);
      for (let i = 0; i <= 12; i++) c.lineTo(front + 16 * Math.sin(i * 2.4) + 9 * Math.sin(i * 5.1), y - size + (1.25 * size * i) / 12);
      c.lineTo(x - 40, y + 0.25 * size);
      c.closePath();
    }, (c) => {
      type(c, text, x + 4, y + 5, { size, color: '#0c1c55' });
      type(c, text, x, y, { size, color: '#eefbff' });
    });
    if (u < 1) halo(ctx, front, y - 0.33 * size, 0.62 * size, '#e8fbff', 0.8 * Math.sin(Math.PI * u) ** 0.5, { grain: 0.6 });
  });
}

/** Everything to the left of the gap */
export function hotSide(ctx, t, s, plan) {
  ctx.drawImage(heat(), -50, -50);
  ctx.save();
  ctx.translate(...C);
  ctx.rotate(-0.17 + 0.034 * (t - s.a));
  ctx.drawImage(threads(), -60 - C[0], -1100);
  ctx.restore();
  halo(ctx, -40, 540, 620, '#fff3c0', 0.55 + 0.05 * Math.sin(t * 7), { grain: 0.2 });
  ctx.drawImage(hotLayers(), -50, -50);
  hotSaying(ctx, t, plan);
  const random = prng(342);
  for (let i = 0; i < 26; i++) { // sparks rise
    const [px, speed, size] = [mix(-20, 610, random()), mix(60, 170, random()), mix(1.4, 4.2, random() ** 2)];
    const y = H + 40 - ((random() * 1200 + speed * t) % 1200);
    form(ctx, (c) => c.arc(px + 18 * Math.sin(t * 1.3 + i), y, size, 0, 7), rgba('#ffffff', 0.4 + 0.5 * random()));
  }
}
/** Everything to the right of it */
export function coldSide(ctx, t, plan, words = 1) {
  ctx.drawImage(coldLayers(), COLD.x, COLD.y);
  // the frost goes on, right through the steel
  const grown = s2(lin(plan.go + 0.7, plan.cold[1] + 0.5, t));
  if (grown > 0) clipped(ctx, arcOf(LAYER.magnet, mix(LAYER.magnet + 2, LAYER.magnet + 760, grown)), (c) => c.drawImage(deepFrost(), DEEP, -50));
  if (words <= 0) return;
  ctx.save();
  ctx.globalAlpha *= words;
  coldSaying(ctx, t, plan);
  ctx.restore();
}
/** The warm light of the hot side on everything else */
export const spill = (ctx, t, a = 1) => halo(ctx, 610, 540, 560, '#ffb765', a * (0.36 + 0.03 * Math.sin(t * 9)), { grain: 0.35 });
/** Ice dust sinks on the cold side */
export function dust(ctx, t) {
  const random = prng(341);
  for (let i = 0; i < 46; i++) {
    const [px, speed, size] = [mix(1120, W + 30, random()), mix(16, 44, random()), mix(1, 3.4, random() ** 2)];
    const y = ((random() * 1200 + speed * t) % 1200) - 60;
    form(ctx, (c) => c.arc(px + 14 * Math.sin(t * 0.7 + i), y, size, 0, 7), rgba('#f2fbff', 0.25 + 0.5 * random()));
  }
}

/** 3.03 */
export function wallCut(ctx, t, s) {
  const plan = wallPlan(s);
  ctx.drawImage(gapLayers(), GAP_AT, -50);
  coldSide(ctx, t, plan);
  hotSide(ctx, t, s, plan);
  spill(ctx, t);
  ctx.drawImage(bridge(), -50, WALK.y - 130);
  walker(ctx, t, plan);
  dust(ctx, t);
}

// ── 3.02 → 3.03 · the wall of the ring is cut open ──
const SEEN = AT_REST; // the ring as it stands in the hall
const NOW = { x: C[0], y: C[1], r: R(LAYER.tiles) / (OPENING / 1000) }; // and so large that the inside of its wall lies on the first tiles
/** The camera flies at the right side of the ring, two cuts part and the steel between them is gone: there is the section, with the same curve and at the same place */
export const intoTheWall = {
  k: 'fn', lead: 0.5, dur: 1.25,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const now = zoomBetween(SEEN, NOW, s2(u));
    const size = now.r / SEEN.r;
    through(ctx, SEEN, now, (c) => hall(c, t, s, { direct: size > 1.12 }));
    const scale = now.r / NOW.r;
    const open = smooth(0.1, 0.94, u);
    const half = 590 * scale * open;
    if (half < 0.5) return undefined;
    const inner = mix(OPENING / 1000, 0.2, smooth(0.4, 0.98, u)) * now.r; // the heat floods the opening of the ring as well
    const outer = mix(1, 1.16, smooth(0.35, 0.9, u)) * now.r;
    clipped(ctx, (c) => {
      c.arc(now.x, now.y, outer, 0, 7);
      c.closePath();
    }, () => clipped(ctx, (c) => c.rect(-100, now.y - half, W + 200, 2 * half), () => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(now.x, now.y - 2 * outer, 3 * outer + W, 4 * outer);
      ctx.moveTo(now.x, now.y - inner);
      ctx.arc(now.x, now.y, inner, -Math.PI / 2, Math.PI / 2); // only the right half of the opening is taken out: a whole circle would fill its left half
      ctx.closePath();
      ctx.clip('evenodd');
      ctx.fillStyle = '#fff6d2'; // farther to the left there is nothing but heat
      ctx.fillRect(-100, -100, W + 200, H + 200);
      through(ctx, NOW, now, after);
      ctx.restore();
    }));
    // heat comes out of the opening, and the edges of both cuts glow
    const hot = 1 - smooth(0.55, 1, u);
    halo(ctx, now.x + inner, now.y, 300 * scale + 120, P.g1, 0.9 * hot * open, { grain: 0.2 });
    const reach = Math.min(W + 50, now.x + outer) - (now.x + inner);
    const [left, right] = [inner, outer].map((r) => now.x + Math.sqrt(Math.max(0, r * r - half * half))); // where the cut meets the two curves
    if (hot > 0) for (const side of [-1, 1]) {
      const y = now.y + side * half;
      form(ctx, (c) => c.rect(left, y - 2.5, Math.min(W + 50, right) - left, 5), rgba(P.g0, hot));
      halo(ctx, now.x + inner + 0.42 * reach, y, 0.62 * reach, P.g2, 0.7 * hot, { flat: 0.12, grain: 0.2 });
    }
    return undefined;
  },
};
