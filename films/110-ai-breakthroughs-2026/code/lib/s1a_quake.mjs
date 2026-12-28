// Rows 1.01 and 1.04: a cut through the earth. Two plates of rock as broad as a country lie on each other like closed lips. In 1.01 they say nothing, in 1.04 they open and breathe gold.
import {
  art, at, blob, castShadow, circlePts, clamp, flatLook, form, H, halo, limb, lin, memo, mix, orb, osc, personF, pixels, plate, prng, q4, ring, rgba, s2, sh, soft, stage, trace, W, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import { arm, box, dust, placed, puffs, shaft, still } from './s1a_parts.mjs';

// ── rock ──
/** What the beds look like inside: thin lines that follow the bed, and stones */
const FILL = {
  lines(c, random, w, top, bottom, [, , , foot]) {
    for (let i = 0; i < 9; i++) {
      const [y, from, long, wave, bright, high] = [mix(top, bottom, 0.12 + 0.8 * random()), random() * w * 0.8 - 100, mix(260, 1100, random()), random() * 7, random(), mix(1.2, 4.5, random())];
      const points = Array.from({ length: 31 }, (_, k) => { const x = from + (k / 30) * long; return [x, y + 5 * Math.sin(x * 0.005 + wave), high * Math.sin((k / 30) * Math.PI)]; });
      form(c, [...points.map(([x, py, r]) => [x, py - r]), ...points.toReversed().map(([x, py]) => [x, py])], bright > 0.6 ? rgba('#c9b2c0', 0.4) : rgba(foot, 0.75));
    }
  },
  stones(c, random, w, top, bottom, [, colour, light, foot]) {
    for (let i = 0; i < w / 34; i++) {
      const [x, u, r, turn, flat] = [random() * w, random(), mix(4, 22, random() ** 2), random() * 7, mix(0.55, 0.9, random())];
      const y = mix(top + 14, bottom - 14, u);
      form(c, circlePts(0, 0, r, 8, turn).map(([px, py], k) => [x + px * (1.1 + 0.16 * Math.sin(k * 2.3 + turn)), y + py * flat]), mixed(colour, light, 0.25), sh(x, y + r, x, y - 0.3 * r, foot, 0.85), sh(x, y - r, x, y, light, 0.55));
    }
  },
  plain() {},
};
const mixed = (from, to, share) => {
  const [a, b] = [from, to].map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
  return `#${a.map((v, i) => Math.round(mix(v, b[i], share)).toString(16).padStart(2, '0')).join('')}`;
};
/**
 * Beds of rock from above to below, each painted over the one before. beds = [[y of its upper edge, colour, lit edge, shaded foot, what is in it], …]
 * edge(x, i) = how far the upper edge of bed i strays from its y · low = where the last one ends
 */
function rock(c, w, beds, low, edge, random) {
  const path = (y, i) => Array.from({ length: 121 }, (_, k) => { const x = -30 + (k / 120) * (w + 60); return [x, y + edge(x, i)]; });
  beds.forEach((bed, i) => {
    const [y, colour, light, foot, inside = 'lines'] = bed;
    const bottom = beds[i + 1]?.[0] ?? low;
    const thick = bottom - y;
    form(c, [...path(y, i), [w + 40, low + 60], [-40, low + 60]], colour, sh(0, bottom + 12, 0, bottom - thick * 0.75, foot, 0.8), sh(0, y - 14, 0, y + Math.min(46, thick * 0.4), light, 0.7), (q) => FILL[inside](q, random, w, y, bottom, bed));
  });
}

// ── 1.01 · the lips are closed ──
/** The joint: y, and where its corners bend down like those of a mouth. The part in the middle is as level as the seam at the end of the hook */
const JOINT = 560;
const lip = (x) => JOINT + 62 * clamp((Math.abs(x - 960) - 360) / 660) ** 1.8 + 3.2 * Math.sin(x * 0.021) + 2.4 * Math.sin(x * 0.057 + 1);
const TURF = 214; // where the meadow is cut off
const BEDS = [
  [TURF, '#2b2450', '#6b5f9c', '#171234', 'stones'], [272, '#5a4670', '#a486ab', '#36294f'], [352, '#4b3e60', '#8b7690', '#2b2344'], [452, '#67556b', '#a78f96', '#3f3350', 'plain'],
  [634, '#453a58', '#80708a', '#2a223f'], [722, '#6d596a', '#a38a92', '#43364f'], [806, '#3b3150', '#75648a', '#221a38', 'stones'], [904, '#584760', '#93788a', '#362a48'], [1000, '#2f2747', '#64547c', '#191331'],
];
const follow = (x, i) => (i === 0 ? 0 : 6 * Math.sin(x * 0.0043 + i * 1.7) + 3 * Math.sin(x * 0.011 + i * 2.9)) + (i > 0 ? (lip(x) - JOINT) * clamp(1 - Math.abs(BEDS[i][0] - JOINT) / 460) : 0);

const cutEarth = () => art('1a cut earth', W + 120, H - TURF + 60, (c) => {
  c.translate(60, -TURF + 30);
  rock(c, W + 60, BEDS, H + 40, follow, prng(101));
  // the lower lip swells: light along its rim, a fold of shadow under it. The upper one hangs over it and lies in its own shade
  const along = (dy) => Array.from({ length: 101 }, (_, k) => [-40 + k * 20.2, lip(-40 + k * 20.2) + dy]);
  const band = (a, b) => [...along(a), ...along(b).toReversed()];
  form(c, band(12, 78), null, sh(0, 560, 0, 640, '#cbb0ab', 0.5));
  form(c, band(88, 150), null, sh(0, 730, 0, 640, '#231a3a', 0.55));
  form(c, band(-70, -12), null, sh(0, 556, 0, 486, '#1c1534', 0.75));
  form(c, band(8, 15), '#ffeeda');
  form(c, band(-13, 9), '#0c0a22');
  // moonlight from the left comes down over the rim, the right side and the depth lie in the dark
  c.drawImage(memo('1a cut dusk', () => plate(W + 120, H, (x, y) => clamp(0.12 + 0.62 * (x / W) ** 1.3 + 0.32 * (y / H) ** 2 - 0.38 * Math.exp(-(((x - 900) / 420) ** 2)) * Math.exp(-(((y - 360) / 190) ** 2))), [[0, '#0b0826', 0], [1, '#0b0826', 0.86]], { grain: 0.3, seed: 3 })), -60, TURF - 6);
}, 1);

const S1 = stage({ x: 0, h: 1.9, d: 12, yh: 126, f: 556 }); // the meadow above the cut: its edge lies 12 m in front of us
const MOON = [262, 70];
const sky = () => memo('1a night sky', () => plate(W + 120, 240, (x, y) => 0.62 * Math.exp(-Math.hypot(x - MOON[0] - 60, (y - 90) * 1.7) / 420) + 0.34 * (y / 170) ** 2, [[0, '#0d0f36'], [0.35, '#2b2a68'], [0.7, '#77629a'], [1, '#e3b9a4']], { grain: 0.3 }));
const meadow = () => art('1a meadow', W + 120, 130, (c) => {
  c.translate(60, -110);
  const random = prng(77);
  form(c, (q) => blob(q, [[-80, 130], [260, 118], [620, 127], [1040, 112], [1500, 124], [2000, 116], [2000, 240], [-80, 240]], { k: 0.7 }), '#221f4c', sh(-60, 0, 900, 0, '#4d4580', 0.7));
  form(c, box(-60, 129, W + 120, 100), '#2f3a4e', sh(-60, 0, 1100, 0, '#8d8a86', 0.62), sh(W, 0, 1100, 0, '#141432', 0.7), sh(0, 128, 0, 150, '#1c2146', 0.6));
  for (let i = 0; i < 900; i++) { // blades, longer the nearer they stand
    const [x, u, lean] = [random() * (W + 120) - 60, random() ** 0.8, random() - 0.5];
    const y = mix(134, 216, u);
    const high = mix(3, 19, u);
    form(c, [[x - 1.6, y], [x + 1.6, y], [x + lean * high, y - high]], mixed('#5e6268', '#1f2546', clamp(x / W + 0.3 * lean)));
  }
});
/** A wooden house with a gable, seen from the front. x, y = middle of its foot, h = height. side −1 | 1 = where the light comes from, lamp = colour of the light on it */
function house(c, x, y, h, { side = -1, wall = '#3d3767', lamp = '#d8c4d0', roof = '#191640', pane = '#141236' } = {}) {
  const [w, eave] = [h * 0.92, h * 0.56];
  form(c, box(x - w / 2, y - eave, w, eave), wall, sh(x + side * w * 0.55, 0, x - side * w * 0.2, 0, lamp, 0.75), sh(0, y, 0, y - eave * 0.4, '#14112f', 0.5));
  form(c, [[x - w * 0.5, y - eave + 1], [x, y - h], [x + w * 0.5, y - eave + 1]], wall, sh(x + side * w * 0.5, 0, x, 0, lamp, 0.55));
  form(c, [[x - w * 0.62, y - eave * 0.9], [x, y - h * 1.08], [x + w * 0.62, y - eave * 0.9], [x + w * 0.55, y - eave * 0.84], [x, y - h * 0.94], [x - w * 0.55, y - eave * 0.84]], roof, sh(x + side * w * 0.6, 0, x + side * w * 0.05, 0, lamp, 0.8));
  form(c, box(x + w * 0.18, y - h * 1.1, w * 0.1, h * 0.26), roof, sh(x + w * 0.18, 0, x + w * 0.24, 0, lamp, 0.6 * (side < 0)));
  for (const dx of [-0.27, 0.27]) form(c, box(x + dx * w - w * 0.09, y - eave * 0.72, w * 0.18, eave * 0.36), pane, sh(x + dx * w - w * 0.1, 0, x + dx * w + w * 0.04, 0, '#8f86bd', 0.5));
  form(c, box(x - w * 0.075, y - eave * 0.66, w * 0.15, eave * 0.66), pane);
}

/** An empty speech bubble made of nothing but dust: dense at its rim, nearly nothing inside. Its tail ends in the joint */
const BUBBLE = { w: 760, h: 420, tail: [120, 412], middle: [400, 180] };
const CRUMBS = 16; // steps in which it crumbles, from its upper right to its tail
const bubble = (gone) => pixels(`1a dust bubble ${gone}`, BUBBLE.w, BUBBLE.h, (x, y, noise) => {
  const wobble = 9 * Math.sin(x * 0.021 + y * 0.013) + 6 * Math.sin(y * 0.043 - x * 0.017);
  const oval = (1 - (Math.abs((x - 400) / 322) ** 2.5 + Math.abs((y - 180) / 150) ** 2.5) ** 0.4) * 160 + wobble * 0.5;
  const down = lin(270, 412, y);
  const tail = y > 262 ? mix(62, 2, down) - Math.abs(x - mix(228, 120, down ** 0.8)) : -99;
  const inside = Math.max(oval, tail);
  const density = inside < -16 ? 0 : 0.05 + 0.96 * Math.exp(-((Math.max(0, inside - 4) / 17) ** 1.1)) * lin(-16, 4, inside) + 0.16 * lin(-6, 10, inside);
  const left = lin(1.25, 0, (gone / CRUMBS) * 2.1 - 0.75 * (1 - (x / BUBBLE.w) * 0.6 - 0.4 * (1 - y / BUBBLE.h)));
  const dots = clamp(0.5 + (density * left - (noise * 1.06 + 0.5)) * 3.2);
  const light = lin(620, 60, x + y * 0.7);
  return dots < 0.02 ? null : [mix(150, 246, light), mix(128, 222, light), mix(158, 205, light), dots * 0.92];
});

/** How far the plates have crept past each other, in px: the upper one to the left, the lower one to the right. They start slowly and never stop */
const crept = (t, from) => { const s = Math.max(0, t - from); return 17 * (s < 0.8 ? (s * s) / 1.6 : s - 0.4); };
/** One of the two plates, `d` px away from where it was painted. side −1 = above the joint, 1 = below it */
function creepingPlate(ctx, side, d) {
  ctx.save();
  ctx.beginPath();
  trace(ctx, [...Array.from({ length: 101 }, (_, k) => [-40 + k * 20, lip(-40 + k * 20 - side * d) + (side < 0 ? 0 : -13)]), [W + 60, side * 2000], [-60, side * 2000]]);
  ctx.clip();
  ctx.drawImage(cutEarth(), -60 + side * d, TURF - 30);
  ctx.restore();
}
/** You on the meadow, in the units of your body: one hand at your ear, the longer it stays quiet the deeper you bend to the ground */
function listener(ctx, t, [x, y], h, bend) {
  const k = h / 1000;
  const [lean, sink] = [mix(-14, -74, bend), 88 * bend];
  personF(ctx, x, y, h, { ...WHO.you, t, sit: 0.41 * bend, turn: mix(-0.35, -0.7, bend), nod: mix(-0.5, -1, bend), lean, arms: 'none', l: 1, r: 0.1 });
  withUnit(k, () => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(k, k);
    ctx.translate(lean + 14, sink);
    arm(ctx, WHO.you.look, [98, -768], [mix(116, 150, bend), mix(-470, -500, bend)], { bend: -1, rim: -1 });
    arm(ctx, WHO.you.look, [-112, -768], [-78, -902], { bend: -1, rim: -1, turn: -1.2 });
    ctx.restore();
  });
}

/** t in seconds, when = { start: the plates begin to creep, rise: second at which the bubble leaves the joint, crumble: it falls to dust again } */
export function closedLips(ctx, t, { start, rise, crumble }) {
  const d = crept(t, start);
  ctx.save(); // sky, meadow, house and you ride on the upper plate
  ctx.translate(-d, 0);
  ctx.drawImage(sky(), -60 + 0.7 * d, -20);
  halo(ctx, ...MOON, 250, '#e9c9b8', 0.6);
  form(ctx, circlePts(...MOON, 33, 60), '#fff1dc', orb(MOON[0] + 16, MOON[1] + 14, 26, '#d5b2b6', 0.5));
  for (const [i, x, y, long] of [[0, 640, 72, 300], [1, 1130, 50, 420], [2, 1720, 82, 330]]) form(ctx, limb([[x + 7 * t, y], [x + long * 0.5 + 7 * t, y - 6], [x + long + 7 * t, y + 3]], [2, 7 + i, 2], 20), rgba('#8a77ad', 0.5));
  ctx.drawImage(meadow(), -60, 110);
  // long shadows of the house and of you, away from the moon
  const [house1, foot] = [[1452, 187], [1096, 207]];
  form(ctx, [[1392, 188], [1512, 188], [1850, 200], [2010, 208], [1850, 210], [1740, 206]], '#12122f', sh(1990, 0, 1560, 0, '#1b1c40', 0.7));
  castShadow(ctx, S1, S1.x + (foot[0] - 960) / S1.k(0), 0, { light: [-9, 2.4, 0], tip: [1392, 212], a: 0.85, fig: (q) => personF(q, 0, 0, 1000, { t, look: flatLook('#12122f') }), col: '#12122f' });
  for (let i = 0; i < 7; i++) { // smoke from the chimney: up there it is an evening like any other
    const age = (((t * 0.16 + i / 7) % 1) + 1) % 1;
    halo(ctx, house1[0] + 34 + 150 * age + 8 * Math.sin(t + i * 2), 30 - 46 * age, 15 + 44 * age, '#a99ac4', Math.round(0.4 * Math.sin(Math.PI * age ** 0.7) * 40) / 40, { grain: 0.5 });
  }
  house(ctx, ...house1, 158);
  halo(ctx, house1[0] + 39, house1[1] - 46, 60, '#ffc070', 0.6);
  form(ctx, box(house1[0] + 26, house1[1] - 64, 26, 31), '#ffd793', sh(house1[0] + 56, 0, house1[0] + 34, 0, '#e08a4a', 0.6));
  listener(ctx, t, foot, 122, s2(lin(rise - 0.1, crumble + 0.3, t)));
  ctx.restore();

  // the joint: the two plates creep past each other without a sound, only grains trickle out between them
  creepingPlate(ctx, 1, d);
  creepingPlate(ctx, -1, d);
  dust(ctx, t, { seed: 14, count: 150, from: [40, 556, 1840, 20], fly: [46, 210], life: 1.6, sway: 14, size: [1.5, 5], colour: '#e6cbbd', on: (born) => 0.9 * lin(start + 0.2, start + 1.2, born) });

  // the bubble: it swells out of the joint, stands, and there is nothing in it. Then it falls back to the dust it was made of
  const [gone, step] = [CRUMBS * 0.62 * s2(lin(crumble, crumble + 1.5, t)), CRUMBS];
  const up = at(t, rise, 0.75, (u) => s2(clamp(u)) * 0.35 + xo(u) * 0.65);
  dust(ctx, t, { seed: 15, count: 170, from: [520, 230, 620, 230], fly: [30, 300], life: 1.3, sway: 22, size: [1.5, 5.5], colour: '#e2cbd0', on: (born) => 0.95 * lin(crumble - 0.1, crumble + 0.4, born) });
  if (up > 0.02) {
    const [tipX, tipY] = [500 - d, lip(500) - 6];
    halo(ctx, 780 - d, 330, 430 * up, '#c5a8b4', 0.2, { grain: 0.5 });
    ctx.save();
    ctx.globalAlpha *= clamp(up * 3);
    ctx.translate(tipX, tipY);
    ctx.rotate(0.03 * Math.sin(t * 1.9));
    ctx.scale(up * (1 + 0.03 * Math.sin(t * 2.6)), up * (1 - 0.03 * Math.sin(t * 2.6)));
    const level = Math.min(step - 1, Math.floor(gone));
    ctx.drawImage(bubble(level), -BUBBLE.tail[0], -BUBBLE.tail[1]);
    ctx.restore();
  }
  dust(ctx, t, { seed: 4, count: 80, from: [420, 545, 150, 10], fly: [240, -260], life: 1.7, sway: 60, size: [1.5, 5], colour: '#d9c0bd', on: (born) => at(born, rise - 0.3, 0.4) * (0.35 + 0.65 * (1 - lin(rise + 0.4, rise + 1.2, born))) });
  dust(ctx, t, { seed: 9, count: 46, from: [40, 230, 1840, 780], fly: [70, -40], life: 5, size: [1.5, 4.5], colour: '#cbb2b4', a: 0.5 });
  const near = soft('1a boulder', 900, 460, (c) => form(c, (q) => blob(q, [[-60, 460], [-60, 170], [90, 96], [250, 120], [420, 230], [520, 330], [700, 390], [840, 470]]), '#0b0822', sh(120, 60, 220, 300, '#4a3c62', 0.7)), 16);
  ctx.drawImage(near, -60 + osc(t, 8), 700, 900, 460);
}

/** H.13 ⇒ 1.01: the camera draws back from the seam. What filled the picture is a small piece of a joint that is as broad as a country. closer = how close the hook was */
export function outOfTheSeam(ctx, u, { before, after }) {
  const CLOSER = 2.4;
  const move = s2(u) * 0.45 + (1 - (1 - u) ** 2.2) * 0.55; // it sets off with the first word, the hook has stood long enough
  const k = Math.exp(Math.log(CLOSER) * (1 - move));
  ctx.save();
  ctx.translate(960, JOINT);
  ctx.scale(k, k);
  ctx.translate(-960, -JOINT);
  after(ctx);
  ctx.restore();
  if (u >= 0.999) return;
  // the old picture shrinks at the same pace and melts into the beds it was cut from: the same colours lie next to it
  const piece = still(0, (c) => {
    before(c);
    const fade = lin(0, 0.62, u) ** 0.7;
    if (fade <= 0) return;
    c.globalCompositeOperation = 'destination-out';
    // from its rim inwards, the seam goes last. The rim itself is gone from the first moment on, so that no edge of a picture is ever seen
    for (const [x0, y0, x1, y1] of [[0, 0, 900 * fade, 0], [W, 0, W - 900 * fade, 0], [0, 0, 0, (JOINT - 30) * fade], [0, H, 0, H - (H - JOINT - 30) * fade]]) {
      const soft = c.createLinearGradient(x0, y0, x1, y1);
      for (let i = 0; i <= 8; i++) soft.addColorStop(i / 8, `rgba(0,0,0,${(1 - s2(i / 8)).toFixed(3)})`);
      c.fillStyle = soft;
      c.fillRect(0, 0, W, H);
    }
    c.globalCompositeOperation = 'source-over';
  });
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.7, 0.98, u));
  placed(ctx, piece, k / CLOSER, [960, JOINT], [960, JOINT]);
  ctx.restore();
}

// ── 1.04 · the lips open ──
const GAP = 770;
const ragged = (x, i) => 7 * Math.sin(x * 0.019 + i) + 5 * Math.sin(x * 0.047 + i * 2.3) + 3 * Math.sin(x * 0.11 + i);
/** Edge of the opening at x: side −1 = the upper plate, 1 = the lower one. open 0..1 */
export const lipAt = (x, side, open) => GAP + 22 * Math.sin(x * 0.002 + 0.6) + side * (4 + 66 * open * Math.sin(Math.PI * clamp((x + 260) / 2440)) ** 0.9) + ragged(x, side) * 0.8;
const edgeOf = (side, open, dy = 0) => Array.from({ length: 97 }, (_, k) => [-40 + k * 20.85, lipAt(-40 + k * 20.85, side, open) + dy]);
const LAND = (x) => 566 - 0.052 * x + 9 * Math.sin(x * 0.006); // the cut edge of the meadow, it rises to the right
const RIFT = [[1090, 512], [1072, 566], [1112, 622], [1080, 668], [1106, 712], [1092, 770]]; // the crack from the opening up to the grass

const NEAR_BEDS = [
  [-30, '#2a2136', '#7b6470', '#150f22', 'stones'], [70, '#5f4a50', '#b28d80', '#36272f'], [178, '#4a3a46', '#92747a', '#291d2a', 'plain'], [400, '#5a4649', '#a48479', '#33252c'], [520, '#362a38', '#735c68', '#1c1420', 'stones'],
];
/** The two plates of 1.04 as pictures: the upper one with the meadow edge, the lower one */
const nearEarth = () => art('1a near earth', W + 80, 760, (c) => {
  c.translate(40, 60);
  rock(c, W + 40, NEAR_BEDS, 720, (x, i) => (i < 3 ? LAND(x) - 546 : 0) + 8 * Math.sin(x * 0.005 + i * 1.7) + 4 * Math.sin(x * 0.013 + i * 2.9), prng(55));
  c.drawImage(memo('1a near dusk', () => plate(W + 80, 720, (x, y) => clamp(0.55 - 0.62 * Math.exp(-(((x - 1100) / 620) ** 2) - (((y - 235) / 170) ** 2)) + 0.25 * (y / 700) ** 2), [[0, '#0d0918', 0], [1, '#0d0918', 0.86]], { grain: 0.3, seed: 6 })), -40, -40);
}, 1);
const firSky = () => memo('1a fir sky', () => plate(W + 80, 640, (x, y) => 0.16 + 0.62 * (y / 520) ** 2.2 * (0.55 + 0.45 * Math.exp(-(((x - 420) / 700) ** 2))), [[0, '#071e2b'], [0.3, '#11404a'], [0.65, '#4f7d74'], [1, '#d9c08f']], { grain: 0.3, seed: 2 }));
const firs = () => art('1a firs', W + 80, 300, (c) => {
  const random = prng(12);
  for (let i = 0; i < 46; i++) {
    const [x, h, lean] = [i * 45 - 20 + random() * 30, mix(70, 200, random() ** 1.6), random()];
    const y = 262;
    form(c, Array.from({ length: 15 }, (_, k) => { const v = k / 7; const s = v > 1 ? -1 : 1; const q = v > 1 ? 2 - v : v; return [x + s * -h * 0.2 * (1 - q) * (k % 2 ? 0.62 : 1.05), y - h * q]; }), lean > 0.5 ? '#0c2a33' : '#0a222c');
  }
  form(c, box(-20, 256, W + 120, 60), '#0a222c');
});

/** The veranda and the front of the house, close up. The post, the boards under its roof and the wall take the gold from below */
const veranda = (gold) => art(`1a veranda ${gold}`, 1000, 640, (c) => { // origin of the picture = 960, −40 on the screen
  const light = (a) => a * gold;
  form(c, box(330, 70, 700, 560), '#26354a', sh(300, 600, 700, 200, '#c98f52', light(0.75)), sh(330, 0, 420, 0, '#5f8580', 0.4 * (1 - gold)));
  for (let y = 96; y < 560; y += 38) form(c, box(330, y, 700, 5), rgba('#0d1626', 0.65)); // clapboards
  for (const x of [470, 780]) {
    form(c, box(x - 14, 196, 188, 238), '#131a2c', sh(x, 460, x + 60, 260, '#f0b566', light(0.9)));
    form(c, box(x, 210, 160, 210), '#0a1122', sh(x, 430, x + 120, 250, '#ffcf7e', light(0.55)), sh(x + 160, 200, x + 60, 300, '#4d7d80', 0.45));
    form(c, box(x + 76, 210, 8, 210), '#131a2c');
    form(c, box(x, 310, 160, 8), '#131a2c');
  }
  // the floor of the veranda on its beam, its posts and the roof over it, seen from below
  form(c, [[60, 520], [1040, 498], [1040, 560], [60, 566]], '#1a2234', sh(60, 580, 200, 510, '#e8a850', light(0.9)));
  form(c, [[60, 520], [1040, 498], [1040, 506], [60, 530]], '#5d6f70');
  for (const x of [104, 640]) form(c, box(x, 86, 26, 436), '#2c3a4c', sh(x - 6, 540, x + 40, 300, '#ffc873', light(1)), sh(x - 4, 0, x + 12, 0, '#8fb0a2', 0.5));
  form(c, [[-10, 30], [1040, -40], [1040, 96], [330, 108], [30, 92]], '#1d2a3d', sh(100, 130, 420, 20, '#e3a553', light(0.85)));
  for (let i = 0; i < 9; i++) form(c, [[40 + i * 118, 92], [46 + i * 118, 92], [90 + i * 130, 14 - i * 4], [82 + i * 130, 14 - i * 4]], rgba('#0a1220', 0.7));
  form(c, [[-20, 6], [1040, -70], [1040, -34], [-14, 38]], '#0e1826', sh(0, 60, 40, 10, '#ffd088', light(0.8)));
}, 1);

/** The wind chime under the eave: five tubes on threads, a wooden ring, a clapper. shake 0..1 */
function chime(ctx, x, y, h, t, shake, gold) {
  const k = h / 300;
  const swing = (i) => (0.02 * Math.sin(t * 1.5 + i) + shake * 0.26 * Math.sin(t * 13.5 + i * 1.9)) * (1 + 0.1 * i);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.03 * Math.sin(t * 1.1) + shake * 0.07 * Math.sin(t * 9));
  ctx.scale(k, k);
  withUnit(k, () => {
    for (const dx of [-46, 46]) form(ctx, [[-1.5, -8], [1.5, -8], [dx + 1.5, 66], [dx - 1.5, 66]], '#c9b48c');
    [-50, -26, 0, 26, 50].forEach((dx, i) => {
      const long = [150, 186, 0, 172, 138][i];
      const turn = swing(i);
      ctx.save();
      ctx.translate(dx, 70);
      ctx.rotate(turn);
      form(ctx, box(-1.2, 0, 2.4, 34), '#c9b48c');
      if (long) form(ctx, (q) => q.roundRect(-8.5, 32, 17, long, 5), '#5a7f86', sh(-9, 0, 2, 0, '#e9f3da', 0.85), sh(0, 40 + long, 0, 60, '#ffbf5e', 0.35 + 0.6 * gold), sh(10, 0, 3, 0, '#1a3340', 0.7));
      else { // the clapper and its sail
        form(ctx, box(-1.2, 30, 2.4, 190), '#c9b48c');
        form(ctx, circlePts(0, 118, 17, 24), '#7a4e30', sh(-14, 130, 6, 104, '#ffc56a', 0.4 + 0.5 * gold));
        form(ctx, [[-17, 216], [17, 216], [11, 262], [0, 274], [-11, 262]], '#7a4e30', sh(-20, 280, 6, 220, '#ffc56a', 0.4 + 0.5 * gold));
      }
      ctx.restore();
    });
    form(ctx, (q) => q.roundRect(-64, 60, 128, 17, 8), '#7a4e30', sh(0, 84, 0, 62, '#ffc56a', 0.4 + 0.5 * gold), sh(-66, 0, -30, 0, '#e9c79a', 0.5));
  });
  ctx.restore();
}

/** when = { open: second at which the plates part, words: the house is quiet, only the chime rings } */
export function openLips(ctx, t, { open: from }) {
  const open = at(t, from, 1.15, (u) => s2(u) * 0.6 + xo(u) * 0.4);
  const breathing = open * (1 + 0.05 * Math.sin(t * 2.4));
  const gold = Math.round(open * 12) / 12;
  const before = s2(lin(from - 0.7, from, t)) * (1 - lin(from, from + 0.15, t)); // it announces itself: the ground hums, the chime hears it first
  const tremble = 3.2 * ring(t - from, 9, 2.6) + 1.5 * before * Math.sin(t * 47);
  ctx.save();
  ctx.translate(tremble, tremble * 0.7);
  ctx.drawImage(firSky(), -40, -30);
  ctx.drawImage(firs(), -40 + osc(t, 2), 250);
  // the meadow behind the cut, it climbs a little to the house
  form(ctx, [[-60, 506], [700, 486], [2000, 460], [2000, 640], [-60, 640]], '#1a3a36', sh(0, 480, 0, 600, '#0b2024', 0.75), sh(1100, 560, 500, 470, '#e0a24a', 0.6 * gold));
  halo(ctx, 1096, 540, 760 * (0.3 + 0.7 * open), '#f0a63c', 0.5 * open, { flat: 0.6 });

  // the gold rises out of the crack and stands in the evening like breath on a cold day
  shaft(ctx, [[1064, 560], [1118, 560], [mix(1180, 1420, open), -40], [mix(1000, 620, open), -40]], [1090, 580], [1000, 20], '#ffc45c', 0.62 * open);
  ctx.save(); // the house does not mind
  ctx.translate(-tremble * 0.6, -tremble * 0.4);
  ctx.drawImage(veranda(gold), 960, -40);
  ctx.restore();
  const shake = Math.max(0.45 * s2(lin(from - 0.6, from, t)), at(t, from + 0.12, 0.35) * mix(1, 0.4, lin(from + 0.7, from + 2.2, t)));
  chime(ctx, 1148, 86, 330, t, shake, gold);

  // the upper plate, the opening, the lower plate
  const earth = nearEarth();
  const upper = [...Array.from({ length: 60 }, (_, k) => [-40 + k * 34, LAND(-40 + k * 34) - 22]), ...edgeOf(-1, breathing).toReversed()];
  form(ctx, [...edgeOf(-1, breathing, -8), ...edgeOf(1, breathing, 8).toReversed()], '#3a2108', sh(0, GAP + 70, 0, GAP - 70, '#ffdf8a', 0.96 * clamp(open * 3)), orb(1040, GAP + 10, 900, '#fff6d2', 0.85 * open, 1.2));
  ctx.save();
  ctx.beginPath();
  trace(ctx, upper);
  ctx.clip();
  ctx.drawImage(earth, -40, 486 - 66 * breathing * 0.4);
  // gold on the underside of the upper lip and along the crack
  form(ctx, [...edgeOf(-1, breathing, -120), ...edgeOf(-1, breathing).toReversed()], null, sh(0, GAP - 40 * open, 0, GAP - 40 * open - 110, '#ffb94e', 0.75 * open));
  ctx.restore();
  // blades on the cut edge, lit from the crack
  const random = prng(31);
  for (let i = 0; i < 250; i++) {
    const [x, high, lean] = [random() * 2000 - 40, mix(12, 44, random()), random() - 0.5];
    const wind = 3 * Math.sin(t * 2 + x * 0.01) + 20 * open * Math.exp(-(((x - 1096) / 170) ** 2)) * Math.sign(x - 1096) * (0.7 + 0.3 * Math.sin(t * 7 + i));
    const y = LAND(x) - 12;
    const near = Math.exp(-(((x - 1096) / 300) ** 2)) * gold;
    form(ctx, [[x - 3, y + 6], [x + 3, y + 6], [x + lean * high + wind, y - high]], mixed(i % 2 ? '#123532' : '#1d4a40', '#e6a848', Math.round(near * 10) / 10));
  }
  const wide = 22 * open;
  const side = (s) => RIFT.map(([x, y], i) => [x + s * wide * mix(0.8, 1, i / 5) * (1 + 0.25 * Math.sin(i * 2.1)), i === 0 ? LAND(x) - 14 : i === 5 ? lipAt(x, -1, breathing) + 10 : y]);
  if (wide > 1) form(ctx, [...side(-1), ...side(1).toReversed()], '#ffd169', sh(0, 500, 0, 660, '#fff3c4', 0.6), sh(1060, 0, 1084, 0, '#a4581a', 0.6));

  ctx.save();
  ctx.beginPath();
  trace(ctx, [...edgeOf(1, breathing), [W + 60, H + 60], [-60, H + 60]]);
  ctx.clip();
  ctx.drawImage(earth, 0, 330, W + 80, 430, -40, GAP - 40 + 30 * breathing, W + 80, 430);
  form(ctx, [...edgeOf(1, breathing), ...edgeOf(1, breathing, 190).toReversed()], null, sh(0, GAP + 40 * open, 0, GAP + 40 * open + 170, '#ffc25a', 0.85 * open));
  form(ctx, [...edgeOf(1, breathing), ...edgeOf(1, breathing, 9).toReversed()], rgba('#ffeeda', mix(0.5, 1, open)));
  ctx.restore();

  // dust: out of the opening towards us, and up through the crack
  const on = (born) => at(born, from + 0.1, 0.5);
  puffs(ctx, t, { seed: 3, count: 10, from: [380, GAP - 30, 1200, 60], fly: [40, -150], life: 2.6, size: [90, 220], a: 0.4, on });
  puffs(ctx, t, { seed: 5, count: 9, from: [1070, 480, 50, 60], fly: [-130, -420], life: 2.8, size: [80, 210], a: 0.42, on });
  dust(ctx, t, { seed: 6, count: 120, from: [260, GAP - 40, 1400, 80], fly: [30, -230], life: 2.2, sway: 46, size: [2, 7], colour: '#ffd98a', on });
  dust(ctx, t, { seed: 7, count: 110, from: [1066, 520, 54, 40], fly: [-90, -560], life: 2.3, sway: 80, size: [2, 7], colour: '#ffe29a', on });
  ctx.restore();
}

/** How wide the plates stand apart at t, and their edges as points: side −1 = the upper one, 1 = the lower one. For the ways in and out */
export const openAt = (t, from) => at(t, from, 1.15, (u) => s2(u) * 0.6 + xo(u) * 0.4) * (1 + 0.05 * Math.sin(t * 2.4));
export const edgeOfPlates = edgeOf;

/** 1.03 ⇒ 1.04: we fall into the golden ring until it is a band of light from edge to edge. Then two plates of rock close in on it from above and from below. foot = the point of the ring we fall into */
export function closesIn(ctx, u, { before, after }, { foot, open }) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const dive = q4(lin(0, 0.8, u)) * 0.5 + s2(lin(0, 0.8, u)) * 0.5;
  const zoom = Math.exp(Math.log(9) * dive);
  const to = [mix(foot[0], 960, s2(u)), mix(foot[1], GAP + 20, s2(u))];
  withUnit(zoom, () => {
    ctx.save();
    ctx.translate(...to);
    ctx.scale(zoom, zoom);
    ctx.translate(-foot[0], -foot[1]);
    before(ctx);
    ctx.restore();
  });
  const close = s2(lin(0.26, 0.97, u));
  const picture = still(0, after);
  const hidden = s2(lin(0.55, 1, u));
  if (hidden > 0) { ctx.save(); ctx.globalAlpha *= hidden; ctx.beginPath(); trace(ctx, [...edgeOf(-1, open, -4), ...edgeOf(1, open, 4).toReversed()]); ctx.clip(); ctx.drawImage(picture, 0, 0); ctx.restore(); }
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(0, side * (1 - close) * (side < 0 ? 880 : 380));
    ctx.beginPath();
    trace(ctx, side < 0 ? [[-80, -80], [W + 80, -80], ...edgeOf(-1, open, 1).toReversed()] : [...edgeOf(1, open, -1), [W + 80, H + 80], [-80, H + 80]]);
    ctx.clip();
    ctx.drawImage(picture, 0, 0);
    ctx.restore();
  }
}
