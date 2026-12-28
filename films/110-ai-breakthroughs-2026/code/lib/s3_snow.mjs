// Place ten, rows 3.01 to 3.05: the slope in Sweden, one pair of skis for two doctors, the hundred women on the square.
import {
  art, at, bk, blob, c3o, castShadow, clamp, form, glide, H, halo, kf, lin, memo, mix, personF, personS, personT, plate, prng, ring, s2, scaled, sh, stage, STRIDE, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { hand, wave } from '../../../../bausatz/hands.mjs';
import { bow, line } from './line.mjs';
import { LINE, WHO } from './look.mjs';
import { snowToMat } from './s3_force.mjs';
import * as my from './s3_parts.mjs';

const { SHADOW, SNOW, woman } = my;

// ═══ 3.01 · the slope ═══
const LOOP = { x: 1240, y: 380, rx: 130, ry: 95 }; // the 0: the same place as the pale oval at the end of A.10
const RUN = 1000; // x of the 1
const SLOPE_H = 2000;

/** Edge of the blue shadow that our own mountain throws on the slope, with the tops of its trees */
const shadowEdge = () => memo('shadow edge', () => my.treetops(-140, 2080, (x) => 650 + 0.05 * (x - 960) + 26 * Math.sin(x * 0.0041), [60, 230], 311, 40));

export const sunnySnow = () => memo('sunny snow', () => plate(2120, 900, (x, y) => {
  const fold = 0.5 * Math.sin(x * 0.0046 + y * 0.0026 + 0.6) + 0.32 * Math.sin(x * 0.0098 - y * 0.0061 + 2.1) + 0.18 * Math.sin(x * 0.021 + y * 0.013);
  return clamp(0.7 + 0.24 * fold - 0.14 * (x / 2120) + 0.08 * (y / 900));
}, [[0, '#33478f'], [0.36, '#626eac'], [0.58, '#a67d9c'], [0.78, '#dfa27b'], [1, '#ffdba2']], { grain: 0.5, seed: 3 }));
export const shadySnow = () => memo('shady snow', () => plate(2120, SLOPE_H - 400, (x, y) => {
  const fold = 0.5 * Math.sin(x * 0.0036 + y * 0.0031 + 1.9) + 0.34 * Math.sin(x * 0.0082 - y * 0.0052 + 0.7) + 0.16 * Math.sin(x * 0.017 + y * 0.012);
  return clamp(0.5 + 0.24 * fold + 0.1 * Math.cos((y / 1600) * 5));
}, [[0, '#13225a'], [0.4, '#233d86'], [0.7, '#3f59a2'], [1, '#6d88c9']], { grain: 0.5, seed: 9 }));
const morningSky = () => memo('morning sky', () => plate(2120, 420, (x, y) => clamp(1.02 - Math.hypot((x - 330) / 1500, (y - 260) / 520)), [[0, '#4a62ad'], [0.35, '#7f83c0'], [0.62, '#d9a19c'], [0.85, '#fbc98a'], [1, '#ffe9b8']], { grain: 0.3 }));

/** Trees that stand on the slope: [x, y of the foot, height, kind] */
const TREES = [
  [1520, 330, 92, 1], [1580, 352, 118, 3], [1500, 392, 96, 0], [1690, 372, 134, 2], [1770, 430, 150, 5], [1650, 452, 126, 4], [1860, 470, 172, 1],
  [58, 380, 118, 2], [112, 432, 140, 0], [-10, 470, 190, 4],
];
const NEAR_TREES = [ // in the blue shadow, further down
  [250, 900, 330, 1], [70, 980, 420, 3], [1650, 920, 350, 0], [1830, 1010, 460, 2], [1500, 830, 240, 4], [420, 830, 230, 5],
  [330, 1420, 560, 0], [1730, 1480, 620, 1], [30, 1640, 780, 2], [1500, 1310, 420, 5], [520, 1240, 330, 3], [1930, 1790, 860, 4], [240, 1930, 860, 5], [1600, 1960, 800, 3],
];
const loopTrack = () => {
  const { rx, ry } = LOOP;
  const around = Array.from({ length: 61 }, (_, i) => {
    const angle = (i / 60) * 2 * Math.PI - 1.2;
    return [rx + 40 + (rx - 9) * Math.cos(angle), ry + 40 + (ry - 9) * Math.sin(angle), 14 + 4 * Math.sin(angle)];
  });
  return my.track('loop', 2 * rx + 80, 2 * ry + 80, around, { deep: 3 });
};
/** Width between the grooves of the straight run, and the height of the doctors, at height y on the slope */
const runWidth = (y) => glide(y, [[250, 11], [475, 19], [800, 50], [1300, 62], [2000, 66]]);
const runSize = (y) => glide(y, [[250, 40], [475, 88], [640, 190], [830, 352], [1200, 430], [2000, 470]]);
const runTrack = (dark) => {
  const points = [[-46, 58, 9], [-30, 44, 9], [-14, 30, 10], [0, 20, 11], ...Array.from({ length: 60 }, (_, i) => [0, 24 + i * 30, runWidth(256 + i * 30)])];
  return my.track(`run ${dark}`, 260, 1820, points.map(([x, y, w]) => [130 + x, y, w]), dark ? { floor: '#27418c', shade: '#142663', lit: '#88a3df' } : {});
};

/** The whole slope, moved up by `down` px. to = how far down the straight track goes, track 0..1 = how much of it is seen in the shadow, sweden(ctx) paints the word into the snow */
function slope(ctx, down, to, track, sweden) {
  ctx.fillStyle = '#31509f';
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(0, -0.55 * down);
  ctx.drawImage(morningSky(), -100, -60);
  halo(ctx, 330, 190, 520, '#fff0c4', 0.75, { grain: 0.2 });
  halo(ctx, 330, 190, 120, '#fffdf0', 0.9, { grain: 0 });
  form(ctx, (c) => blob(c, [[-120, 420, 1], [-120, 236, 1], [90, 214], [260, 168], [430, 196], [640, 132], [820, 168], [1010, 110], [1240, 150], [1480, 92], [1700, 130], [2060, 88, 1], [2060, 420, 1]], { k: 0.3 }), '#a9a5d6',
    sh(300, 120, 1500, 260, '#f9d6b9', 0.85), sh(0, 330, 0, 190, '#d9c6de', 0.9));
  ctx.restore();

  ctx.save();
  ctx.translate(0, -down);
  const crest = (x) => 262 - 34 * Math.sin((x + 300) * 0.0021) - 0.018 * (x - 960);
  form(ctx, my.treetops(-120, 2040, (x) => crest(x) + 18, [34, 92], 87, 6).concat([[2040, 340], [-120, 340]]), '#31406f', sh(-100, 200, 900, 230, '#b98d86', 0.75), sh(0, 180, 0, 270, '#26366a', 0.6));
  const ground = (c) => {
    c.moveTo(-120, SLOPE_H);
    for (let x = -120; x <= 2040; x += 40) c.lineTo(x, crest(x) + 8);
    c.lineTo(2040, SLOPE_H);
    c.closePath();
  };
  form(ctx, ground, null, (c) => c.drawImage(sunnySnow(), -100, 180));

  // long shadows of the trees and of the lone spruce, away from the sun
  const longShadow = (x, y, h) => form(ctx, [[x - 0.05 * h, y], [x + 0.04 * h, y + 0.03 * h], [x + 2.35 * h, y + 0.62 * h], [x + 1.15 * h, y + 0.18 * h]], null, sh(x, y, x + 2.4 * h, y + 0.6 * h, '#6480c6', 0.95));
  for (const [x, y, h] of TREES) longShadow(x, y, h);
  longShadow(LOOP.x + 4, LOOP.y + 32, 118);
  sweden(ctx);
  ctx.drawImage(loopTrack(), LOOP.x - LOOP.rx - 40, LOOP.y - LOOP.ry - 40);
  const run = (dark) => {
    ctx.save();
    if (dark) ctx.globalAlpha *= track;
    ctx.beginPath();
    ctx.rect(RUN - 130, 236, 260, Math.max(0, to - 236));
    ctx.clip();
    ctx.drawImage(runTrack(dark), RUN - 130, 236);
    ctx.restore();
  };
  run(false);

  // the blue shadow of our mountain
  const edge = shadowEdge();
  const inShadow = (dy) => (c) => {
    edge.forEach(([x, y], i) => (i ? c.lineTo(x, y + dy) : c.moveTo(x, y + dy)));
    c.lineTo(2080, SLOPE_H);
    c.lineTo(-140, SLOPE_H);
    c.closePath();
  };
  ctx.save();
  ctx.globalAlpha *= 0.4;
  form(ctx, inShadow(-7), '#7d95d2');
  ctx.restore();
  form(ctx, inShadow(0), '#31509f', (c) => c.drawImage(shadySnow(), -100, 400), () => run(true));

  for (const [x, y, h, kind] of TREES) my.spruce(ctx, x, y, h, { kind });
  my.spruce(ctx, LOOP.x, LOOP.y + 34, 122, { kind: 2 });
  ctx.restore();
  for (const [x, y, h, kind] of NEAR_TREES) {
    const speed = mix(1, 1.32, lin(300, 860, h)); // the nearer, the faster they pass
    const top = y - speed * down;
    if (top - h < H && top > 0) my.spruce(ctx, x, top, h, { kind, shade: 1, flip: x > 960 });
  }
}

const RISE = 1.12; // room above the baseline in letter sizes, the ring on the Å needs it
/** A word pressed into the snow, letter by letter: [{ x, picture }] for drawImage(picture, x, y of the top). The baseline lies RISE sizes below the top */
const inSnow = (word, size, sp, colours, deep) => memo(`in snow ${word} ${size} ${colours.floor}`, () => {
  const [, c] = my.MEASURE;
  let x = 0;
  return [...word].map((letter) => {
    const wide = widthOf(c, letter, { size });
    const here = x;
    x += wide + sp;
    return { x: here - 12, picture: my.pressed(`${word} ${letter} ${size} ${colours.floor}`, wide + 40, 1.5 * size, (q) => type(q, letter, 12, RISE * size, { size, color: '#000' }), { ...colours, deep }) };
  });
});
/** Draws such a word, its letters sink in one after the other from `when` on. y = baseline */
function pressWord(ctx, t, word, size, x, y, when, colours, { sp = 0.03 * size, deep = 0.04 * size, lag = 0.05 } = {}) {
  for (const [i, letter] of inSnow(word, size, sp, colours, deep).entries()) {
    const u = at(t, when + lag * i, 0.34, s2);
    if (u <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= u;
    ctx.drawImage(letter.picture, x + letter.x, y - RISE * size - (1 - u) * 0.02 * size);
    ctx.restore();
  }
}
const SUNLIT = { floor: '#8ba2dc', shade: '#4663b2', lit: '#fffbee' };
const SHADED = { floor: '#e6edff', shade: '#93a9e2', lit: '#142768' };

/** Where the two doctors are at time t */
function descent(t, s) {
  const [start, ten, two, read] = [s.a, s.w('ten'), s.w('two doctors'), s.w('read')];
  const world = glide(t, [[start, 262], [ten, 478], [two, 812], [read, 1080], [s.b + 0.4, 1470]]);
  const down = glide(t, [[two - 0.75, 0], [read, 262], [s.b + 0.4, 640]]);
  const knees = (0.5 - 0.5 * Math.cos((t - ten) * 2 * Math.PI * 0.82)) * lin(ten, ten + 0.6, t);
  return { world, down, knees, x: RUN + 14 * Math.sin((t - start) * 1.1) * lin(600, 900, world), y: world - down, h: runSize(world), sun: 1 - s2(lin(600, 760, world)) };
}
const slopeAt = (ctx, t, s, { world, down, h }, track = 1) => slope(ctx, down, world - 0.3 * h, track, (c) => pressWord(c, t, 'SWEDEN', 208, 186, 476, s.w('Sweden') - 0.12, SUNLIT, { sp: 14, deep: 8, lag: 0.07 }));

function sceneSweden(ctx, t, s) {
  const now = descent(t, s);
  slopeAt(ctx, t, s, now);
  my.tandem(ctx, now.x, now.y, now.h, { t, knees: now.knees, sun: now.sun });
}

// ═══ 3.02 to 3.05 · the valley: one world in metres and one camera ═══
// X to the right, Z away from us. The skis run along Z = 0, the square with the hundred women lies behind.
const SQUARE = { x: 23.4, z: 30, across: 1.42, deep: 1.7 };
const PERSON = 1.72;
/** Where woman i stands: column 0 to 9 from the left, row 0 (nearest) to 9. Every other row stands in the gaps of the one before */
const PLACES = Array.from({ length: 100 }, (_, i) => {
  const random = prng(500 + i * 7);
  const [column, row] = [i % 10, Math.floor(i / 10)];
  return { i, column, row, x: SQUARE.x + (column - 4.5) * SQUARE.across + (row % 2 ? 0.34 : -0.34) + 0.34 * (random() - 0.5), z: SQUARE.z + row * SQUARE.deep + 0.42 * (random() - 0.5) };
});
const isOneOfSix = ({ row, column }) => row === 2 && column >= 4;
const SIX_X = SQUARE.x + 1.9 * SQUARE.across; // the middle of the six
const SIX_Z = SQUARE.z + 2 * SQUARE.deep;
/** Where the light ends on the square. sun = metres it still has to come, back 0..1 = how far it has gone back from the six */
const lightEnds = (x, sun, back) => SQUARE.z + 1.5 * SQUARE.deep + 0.03 * (x - SQUARE.x) + sun + back * SQUARE.deep * s2(lin(SQUARE.x - 2.0, SQUARE.x - 1.5, x));

const valleySky = () => memo('valley sky', () => plate(2400, 900, (x, y) => clamp(1.04 - Math.hypot((x - 640) / 1500, (y - 850) / 800)), [[0, '#1b337c'], [0.3, '#4c60a9'], [0.55, '#a888b4'], [0.74, '#f5ba8a'], [0.9, '#ffe2a4'], [1, '#fffbe6']], { grain: 0.34 }));
const valleyGround = () => memo('valley ground', () => plate(2120, 1760, (x, y) => {
  const fold = 0.5 * Math.sin(x * 0.004 + y * 0.0061 + 1.2) + 0.3 * Math.sin(x * 0.0091 - y * 0.008 + 0.3) + 0.2 * Math.sin(x * 0.019 + y * 0.016);
  const glow = clamp(1.05 - Math.hypot((x - 640) / 1500, y / 210)); // the sun behind the trees grazes the far snow
  return clamp(Math.max(0.34 + 0.16 * fold, 0.4 + 0.6 * glow));
}, [[0, '#13225a'], [0.32, '#233d86'], [0.5, '#425ba4'], [0.68, '#8a8cc2'], [0.84, '#efc099'], [1, '#ffecbe']], { grain: 0.45, seed: 21 }));
const SKYLINE_K = 17.8; // px per metre at which the forest is painted
const forest = (key, tall, colour, glow, seed) => art(`forest ${key}`, 5200, 420, (c) => {
  form(c, my.treetops(-60, 5260, () => 402, tall, seed, 10).concat([[5260, 420], [-60, 420]]), colour, sh(0, 0, 0, 300, glow, 0.45), sh(0, 420, 0, 330, glow, 0.35));
});

/** Sky, forest and snow as the camera S sees them */
function openCountry(ctx, S) {
  if (S.yh > -160) {
    ctx.drawImage(valleySky(), -240 - 3 * S.x, S.yh - 862);
    halo(ctx, 440 - 3 * S.x, S.yh - 60, 560, '#fff2c8', 0.8, { grain: 0.2 });
    halo(ctx, 440 - 3 * S.x, S.yh - 66, 110, '#fffef2', 1, { grain: 0 });
    for (const [key, z, tall, colour, glow, seed] of [['far', 140, [90, 190], '#8385bd', '#ffd9ad', 5], ['near', 92, [70, 270], '#273a72', '#c99a92', 6]]) {
      const k = S.k(z) / SKYLINE_K;
      ctx.drawImage(forest(key, tall, colour, glow, seed), S.X(-130, z), S.Y(0, z) - 402 * k, 5200 * k, 420 * k);
    }
  }
  const horizon = S.Y(0, 90);
  const top = Math.max(-600, horizon);
  const low = Math.max(H, ctx.canvas.height); // on the way into 3.06 the page is taller than the picture
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, top - 1, W, low - top + 2);
  ctx.clip();
  ctx.drawImage(valleyGround(), -100, Math.max(horizon, -640));
  ctx.restore();
}
/** Low drifts all over the plain, so that we feel how fast the camera flies */
const DRIFTS = Array.from({ length: 120 }, (_, i) => {
  const random = prng(900 + i * 13);
  return [mix(-24, 52, random()), mix(-2, 62, random() ** 1.2), mix(1.2, 4.4, random())];
});
const driftSprite = () => art('drift', 420, 140, (c) => {
  form(c, (q) => blob(q, [[6, 86], [90, 40], [210, 26], [330, 52], [414, 92], [300, 118], [120, 116]]), null, sh(0, 20, 0, 120, '#9db4ea', 0.75), sh(0, 128, 0, 60, '#1f3680', 0.5));
});
function drifts(ctx, S) {
  ctx.save();
  ctx.globalAlpha *= 0.6;
  for (const [x, z, r] of DRIFTS) {
    if (z + S.d < 1.4) continue;
    const [px, py] = S.fl(x, z);
    const k = S.k(z);
    const [wide, high] = [2 * r * k, (1.1 * r * S.h * k * k) / S.f];
    if (px + wide < 0 || px - wide > W || py > H + high || py < S.yh) continue;
    ctx.drawImage(driftSprite(), px - wide / 2, py - high / 2, wide, Math.max(2, high));
  }
  ctx.restore();
}

/** How far the skis have come, in metres. They run out, stand still and go on with the line on board */
const ride = (t, s) => -7.5 * (1 - c3o(lin(s.a - 0.6, s.w('few') + 0.5, t))) + 1.6 * Math.max(0, t - s.we('along') + 0.25) ** 2;
/** The camera from the skis up over the square and down to the six */
function valleyCamera(t, s) {
  const [up, down] = [s.w('With it') - 0.36, s.w('Six') - 0.35];
  const beside = [ride(t, s) + 0.1, 0.9, 5, 430, 0, 960];
  const above = [SQUARE.x - 3.3 + 0.1 * (t - up), 15 - 0.08 * (t - up), -11.4, -520, 0, 960];
  const close = [SIX_X, 1.42, 4.2 - SIX_Z, 440 + 3 * (t - down), -0.5, 740];
  const [x, h, d, yh, rot, cx] = kf(t, [[up, beside], [up + 1.3, above], [down, above], [down + 1.25, close]]);
  return stage({ x, h, d, yh, rot, cx, pivot: [SIX_X, SIX_Z] });
}

/** What stands on the front skis: positions on screen */
function frontSkis(S, t, s) {
  const k = S.k(0);
  const x0 = ride(t, s) + 0.6;
  const [bx, by] = S.pt(x0, 0, 0);
  return { x0, k, bx, by, h: PERSON * k, step: my.BEHIND * PERSON, clack: s.w('software') + 0.06 };
}
const SUN = { l: 1, r: 0.14 }; // it stands low on the left, behind the forest
const FROM_FRONT = { l: 0.2, r: 0.9 }; // the same sun for somebody who faces left
/** A shadow that falls towards us and to the right, with the shape of who throws it: figure(ctx, { look }) */
const shadowTowardsUs = (ctx, S, x, z, size, figure, a = 0.55) => {
  const [px, py] = S.pt(x, 0, z);
  castShadow(ctx, S, x, z, { h: PERSON, tip: [px + 0.62 * size, py + 0.5 * size], a, col: '#1c2f74', fig: (q) => figure(q, { look: SHADOW }) });
};

/** The next pair of skis comes from the right, somebody waves, takes the colleague along and leaves to the left. Then the line steps into the empty binding */
function skiPeople(ctx, S, t, s, { pair = true } = {}) {
  const [few, name, along] = [s.w('few'), s.w('Kristina'), s.w('along')];
  const { x0, k, bx, by, h, step, clack } = frontSkis(S, t, s);
  const far = 3.4;
  const leave = clack - 0.5;
  const farX = -1.6 + 13 * (1 - c3o(lin(s.a - 0.2, few + 0.75, t))) - 2.6 * Math.max(0, t - leave) ** 2; // its rear binding
  const farH = PERSON * S.k(far);
  const [out, into] = [few + 0.62, leave - 0.25];
  const walk = lin(out, into, t);
  if (S.X(farX, far) > -500) {
    const [fx, fy] = S.pt(farX - step, 0, far);
    my.skis(ctx, fx, fy, farH, { phi: -Math.PI / 2, tilt: 0.14, rear: at(t, into, 0.12) });
    const waving = lin(few + 0.4, few + 0.7, t) * (1 - lin(name + 0.1, name + 0.5, t));
    const friend = (q, more) => personS(q, 0, 0, 1000, { ...WHO.colleagueC, t, flip: true, turn: mix(1, -0.9, waving), arms: 'open', act: waving * (0.75 + 0.3 * Math.sin((t - few) * 13)), ...FROM_FRONT, ...more });
    const colleague = (q, more) => personS(q, 0, 0, 1000, { ...WHO.colleagueB, t, flip: true, ...FROM_FRONT, ...more });
    shadowTowardsUs(ctx, S, farX - step, far, farH, friend);
    scaled(ctx, fx, fy, farH / 1000, friend);
    if (walk >= 1) {
      shadowTowardsUs(ctx, S, farX, far, farH, colleague);
      scaled(ctx, S.X(farX, far), fy, farH / 1000, colleague);
    }
  }
  if (!pair) return;

  // the skis in front: Kristina, and first her colleague behind her
  const rearX = bx - step * k;
  form(ctx, [[bx - 14 * k, by + 6], [bx - 1.5 * PERSON * k, by + 6], [bx - 1.5 * PERSON * k, by + 15], [bx - 14 * k, by + 15]], '#1d3383');
  const rear = t < out ? 1 - at(t, few + 0.35, 0.2) : bk(lin(clack - 0.1, clack + 0.06, t), 2);
  my.skis(ctx, bx, by + 6 + 3 * ring(t - clack, 7, 9), h, { phi: Math.PI / 2, tilt: 0.14, front: 1, rear });
  if (walk < 1) { // she steps out and trudges over to the others
    const go = walk ** 0.9;
    const [wx, wz] = [mix(x0 - step, farX, go), mix(0, far, go)];
    const [px, py] = S.pt(wx, 0, wz);
    const size = PERSON * S.k(wz);
    const moving = lin(0, 0.1, walk) * (1 - lin(0.92, 1, walk));
    const turned = walk > 0.03;
    const colleague = (q, more) => personS(q, 0, 0, 1000, {
      ...WHO.colleagueB, t, flip: turned, ph: (go * Math.hypot(x0 - step - farX, far)) / (STRIDE * PERSON), amp: moving, bow: 0.12 * moving, ...(turned ? FROM_FRONT : SUN), ...more,
    });
    shadowTowardsUs(ctx, S, wx, wz, size, colleague);
    scaled(ctx, px, py, size / 1000, colleague);
  }
  const back = s2(lin(name - 0.1, name + 0.35, t)) * (1 - s2(lin(clack + 0.15, clack + 0.55, t)));
  const knees = 0.5 - 0.5 * Math.cos(Math.max(0, t - along - 0.2) * 5.4);
  const lifts = Math.max(few, s.a + 0.62); // not before the way into this picture is over
  const hold = s2(lin(lifts, lifts + 0.55, t));
  const kristina = (q, more) => personS(q, 0, 0, 1000, {
    ...WHO.lang, t, turn: mix(1, -0.75, back), nod: -0.35 * (1 - back), sit: 0.16 * knees, arms: 'carry', loadH: 190, hold, ...SUN,
    load: more ? () => {} : (c, lx, ly) => filmInHand(c, hold, [lx + 46, ly - 40]), ...more,
  });
  shadowTowardsUs(ctx, S, x0, 0, h, kristina, 0.6);
  scaled(ctx, bx, by, h / 1000, kristina);
  steppingIn(ctx, t, { clack, along, rearX, by, k, knees });
}
/** The film in the hand of Kristina: hanging at her side (hold 0) or held up in front of her (1), in the units of her body */
function filmInHand(ctx, hold, [x, y], glow = 0.55) {
  ctx.save();
  ctx.translate(mix(14, x, hold), mix(-448, y, hold));
  ctx.rotate(0.12 * (1 - hold));
  my.xray(ctx, 0, 0, 205, { turn: 0.5, glow: glow * mix(0.4, 1, hold) });
  ctx.restore();
}
/** The line slides along the snow, stands up in the empty binding and looks over her shoulder */
function steppingIn(ctx, t, { clack, along, rearX, by, k, knees }) {
  const slide = at(t, clack - 1.0, 0.72, s2);
  if (slide <= 0) return;
  const rise = bk(lin(clack - 0.34, clack, t), 1.1);
  const lean = s2(lin(along - 0.28, along + 0.2, t));
  const tall = mix(1.62, 1.92, lean) * k;
  const foot = [mix(-420, rearX, slide), by - 14 - 0.06 * k * knees];
  const angle = mix(Math.PI, Math.PI / 2 - 0.66 * lean, rise) + 0.05 * ring(t - clack, 4, 6);
  const head = [foot[0] + Math.cos(angle) * tall, foot[1] - Math.sin(angle) * tall];
  halo(ctx, mix(foot[0], head[0], 0.6), mix(foot[1], head[1], 0.6), 1.05 * k, LINE.base, 0.34 * rise, { grain: 0.5 });
  line(ctx, bow(foot, head, -0.2 * k * lean), { t, w: 6, a: Math.min(1, slide * 5), alive: mix(0.3, 1, lean) });
}
/** The wall of cleared snow right in front of us. Her name is pressed into it */
function snowWall(ctx, S, t, s) {
  const [name, second] = [s.w('Kristina'), s.w('Lång')];
  const near = -1.3;
  if (near + S.d < 0.9) return;
  const place = (V) => [V.X(ride(name, s) - 7, near), V.Y(0.16, near), V.k(near)];
  const [left, top, k] = place(S);
  scaled(ctx, left, top, k / 460, (c) => {
    const crest = Array.from({ length: 40 }, (_, i) => [i * 170, 16 * Math.sin(i * 0.8) + 11 * Math.sin(i * 1.9 + 1)]);
    form(c, (q) => {
      blob(q, [...crest.map(([x, y]) => [x, y]), [39 * 170, 700, 1], [0, 700, 1]], { k: 0.5 });
    }, '#27418f', sh(0, -30, 0, 60, '#ffe0b6', 0.95), sh(0, 40, 0, 190, '#5b78c6', 0.7), sh(0, 460, 0, 200, '#142361', 0.8));
  });
  const up = s.w('With it') - 0.36;
  const gone = s2(lin(up - 0.1, up + 0.3, t));
  if (t < name - 0.06 || gone >= 1) return;
  // the words belong to the wall: as soon as the skis or the camera move on they go with it
  const [left0, top0, k0] = place(valleyCamera(s.we('along') - 0.25, s));
  const x = 880;
  ctx.save();
  ctx.translate(left, top);
  ctx.scale(k / k0, k / k0);
  ctx.translate(-left0, -top0);
  ctx.globalAlpha *= 1 - gone;
  type(ctx, 'RADIOLOGIST, MALMÖ', x + 4, 800, { size: 27, font: 'sans', weight: 600, sp: 5, color: '#c9d7f7', a: s2(lin(second + 0.35, second + 0.8, t)) });
  pressWord(ctx, t, 'KRISTINA', 88, x, 878, name - 0.06, SHADED, { deep: 3 });
  pressWord(ctx, t, 'LÅNG', 88, x + 356, 878, second - 0.06, SHADED, { deep: 3 });
  ctx.restore();
}

/** The hundred women, far ones first. The six come closer together when we come down to them */
function hundredWomen(ctx, S, t, s, sun, back, near) {
  const know = s.w('know one');
  const sorted = PLACES.map((place) => {
    const six = isOneOfSix(place);
    const x = six ? mix(place.x, SIX_X + (place.column - 6.5) * 0.84, near) : place.x;
    return { ...place, x, six, away: S.turn(x, place.z)[1] + S.d };
  }).filter(({ away, row }) => away > 1.2 && !(near > 0.6 && row < 2)).toSorted((a, b) => b.away - a.away);
  const tilt = clamp(S.h / 15);
  for (const { i, x, z, away, six } of sorted) {
    const [px, py] = S.fl(x, z);
    const size = woman(i).h * (S.f / away);
    if (px < -size || px > W + size || py - size > H) continue;
    const bright = s2(lin(-0.3, 0.3, z - lightEnds(x, sun, back)));
    const nudge = 1.4 * Math.sin(t * 0.9 + i * 1.7);
    if (size < 250) {
      my.smallWoman(ctx, i, px + nudge, py, size, bright, { squash: mix(1, 0.84, tilt), shadow: [0.5 - 0.1 * near, size * 1.5] });
      continue;
    }
    const waves = i === my.FRIEND;
    const up = waves ? s2(lin(know - 0.45, know + 0.05, t)) : 0;
    const swing = Math.sin((t - know) * 11) * lin(know - 0.05, know + 0.2, t);
    const pose = woman(i);
    const figure = (more) => personF(ctx, px + nudge, py, size, {
      ...pose, look: my.inShade(pose.look), t: t + pose.t, turn: waves ? mix(-0.3, 0.5, up) : pose.turn, nod: waves ? mix(-0.9, 0.3, up) : -0.45 + 0.35 * Math.sin(i * 2.1), l: 1, r: 0.1, shade: 0.7, ...more,
    });
    if (waves) { // one hand stays in its pocket, the other one comes out: each half of her is drawn with its own arm
      for (const [from, wide, arms] of [[-2, 2, 'pocket'], [0, 2, 'none']]) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(px + nudge + from * size, py - 2 * size, wide * size, 3 * size);
        ctx.clip();
        figure({ arms });
        ctx.restore();
      }
      my.friendWool(ctx, px + nudge, py, size, { t: t + pose.t });
      scaled(ctx, px + nudge, py, size / 1000, (c) => my.friendArm(c, my.inShade(pose.look), up, swing));
    } else figure();
    const pace = 2.6 + 0.4 * Math.sin(i * 3);
    const side = pose.turn < 0 ? -1 : 1;
    my.breathCloud(ctx, px + size * 0.045 * side, py - size * 0.885, size * 0.2, (((t + i * 0.83) % pace) / pace) * 1.7, side);
  }
}

/** WITH SOFTWARE, 80 OF 100 in the light, WITHOUT, 74 in the shade: pressed into the snow beside the women. They lie on the ground and move with it */
function snowWords(ctx, S, t, s) {
  const above = stage({ x: SQUARE.x - 3, h: 14.9, d: -11.4, yh: -520 });
  /** Draws on the snow. [x, y] = where its origin lies on the screen while the camera stands above the square. One unit = one px there */
  const onSnow = ([x, y], draw) => {
    const k = (y - above.yh) / above.h;
    const [wx, wz] = [above.x + (x - W / 2) / k, above.f / k - above.d];
    if (wz + S.d < 2) return;
    const [px, py] = S.fl(wx, wz);
    const now = S.k(wz);
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(now / k, (S.h * now * now * above.f) / (S.f * above.h * k * k) * 0.72);
    draw(ctx);
    ctx.restore();
  };
  const label = (text, colour, when, size = 46) => (c) => type(c, text, 0, 0, { size, font: 'sans', weight: 700, sp: 7, color: colour, a: s2(lin(when, when + 0.4, t)) });
  onSnow([134, 222], label('WITH', '#1b2c70', s.w('eighty') - 0.1, 62));
  onSnow([134, 282], label('SOFTWARE', '#1b2c70', s.w('eighty') - 0.02, 62));
  onSnow([124, 500], (c) => pressWord(c, t, '80', 372, 0, 0, s.w('eighty') - 0.08, SUNLIT, { deep: 11, sp: 6 }));
  onSnow([130, 604], (c) => pressWord(c, t, 'OF 100', 148, 0, 0, s.w('out of'), SUNLIT, { lag: 0.13, deep: 6 }));
  onSnow([114, 838], label('WITHOUT', '#e6edff', s.w('Without') - 0.06));
  onSnow([380, 846], (c) => pressWord(c, t, '74', 250, 0, 0, s.w('seventy-four') - 0.08, SHADED, { deep: 6, sp: 4 }));
}

/** Your own arm comes up at the edge of the picture and waves back */
function yourWave(ctx, t, s) {
  const start = s.w('know one') + 0.3;
  if (t <= start) return;
  const up = bk(lin(start, start + 0.5, t), 0.9);
  const { roll, pose } = wave(t, { from: start + 0.35, to: s.b + 3, speed: 1.9, wide: 13 });
  const [x, y] = [mix(1840, 1612, up), mix(1330, 500, up)];
  hand(ctx, x, y, 440, { look: WHO.you.look, pose, yaw: 180, roll: 8 + roll, elbow: [mix(1990, 1880, up), 1420], l: 1, r: 0.15, shade: 0.8, t });
}

function sceneValley(ctx, t, s, parts = {}) {
  const S = valleyCamera(t, s);
  const [eighty, without, seventyFour, six] = [s.w('eighty'), s.w('Without'), s.w('seventy-four'), s.w('Six')];
  const sun = 34 * (1 - s2(lin(eighty - 0.85, eighty + 0.05, t))) ** 1.2;
  const back = s2(lin(seventyFour - 0.42, seventyFour + 0.1, t));
  const near = s2(lin(six - 0.3, six + 0.7, t));
  openCountry(ctx, S);
  drifts(ctx, S);
  const lightIsHere = sun < 33;
  if (lightIsHere) {
    const rim = Array.from({ length: 61 }, (_, i) => {
      const x = SQUARE.x - 30 + i;
      return S.fl(x, lightEnds(x, sun, back));
    });
    form(ctx, [...rim, S.fl(SQUARE.x + 60, 160), S.fl(SQUARE.x - 60, 160)], '#d9a48c', (c) => c.drawImage(lateSnow(), -100, Math.min(0, S.yh + 200), 2120, 1240), (c) => treeShadows(c, S));
  }
  if (t > eighty - 1) snowWords(ctx, S, t, s);
  hundredWomen(ctx, S, t, s, sun, back, near);
  if (S.d > 0.6) {
    skiPeople(ctx, S, t, s, parts);
    snowWall(ctx, S, t, s);
  }
  const gone = s2(lin(without - 0.15, without + 0.45, t));
  if (lightIsHere && gone < 1) { // the line draws the light behind it, and takes it away again
    const reach = [-19 - 30 * gone, 17 - 60 * gone].map((x) => S.fl(SQUARE.x + x, lightEnds(SQUARE.x + Math.min(x, -2.1), sun, 0) - 0.12));
    line(ctx, reach, { t, w: 6, alive: sun > 0.1 ? 1 : 0.15 });
  }
  yourWave(ctx, t, s);
}
/** The square in the low sun: warm only where the light grazes it, blue in every fold and towards the right */
const lateSnow = () => memo('late snow', () => plate(2120, 1240, (x, y) => {
  const fold = 0.5 * Math.sin(x * 0.0046 + y * 0.0056 + 0.6) + 0.32 * Math.sin(x * 0.0098 - y * 0.0101 + 2.1) + 0.18 * Math.sin(x * 0.021 + y * 0.019);
  return clamp(0.86 + 0.22 * fold - 0.42 * (x / 2120) - 0.1 * (y / 1240));
}, [[0, '#26377a'], [0.3, '#4a5799'], [0.5, '#886d99'], [0.68, '#c58a79'], [0.85, '#eeb67d'], [1, '#ffdca2']], { grain: 0.5, seed: 3 }));
/** Shadows of the forest on the left. They lie across the lit snow: [x, z] of their foot and how far they reach, in metres */
const FOREST_SHADOWS = [[8.6, 60, 22, 2.4], [12.4, 48, 12, 2.1], [15, 64, 24, 2.8], [23, 62, 17, 2.2], [31, 66, 26, 3], [38, 58, 22, 2.6]];
function treeShadows(ctx, S) {
  for (const [x, z, long, wide] of FOREST_SHADOWS) {
    const [dx, dz] = [0.52 * long, -0.85 * long]; // the sun stands on the left behind them
    const teeth = Array.from({ length: 13 }, (_, i) => [i / 12, wide * (1 - i / 12) * (i % 2 ? 0.62 : 1) + 0.05]);
    const at2 = (u, side) => S.fl(x + dx * u + side * 0.85, z + dz * u + side * 0.52);
    if (z + dz + S.d < 1.5) continue;
    form(ctx, [...teeth.map(([u, w]) => at2(u, w)), ...teeth.toReversed().map(([u, w]) => at2(u, -w))], 'rgba(52,72,146,.72)');
  }
}

/** From the slope into the valley: the skis swing round from towards us to the right, a big spruce passes behind them, and behind it lies the flat country */
const intoTheValley = (next) => ({
  k: 'fn',
  lead: 0.5,
  dur: 1.05,
  fn(ctx, u, before, after, t, s) {
    const e = s2(u);
    const now = descent(t, s);
    const shift = W * e;
    const left = my.sheet(0, (c) => slopeAt(c, t, s, now, 1 - lin(0, 0.3, e)));
    const right = my.sheet(1, (c) => sceneValley(c, t, next, { pair: false }));
    ctx.drawImage(left, -shift, 0);
    ctx.drawImage(right, W - shift, 0);
    const passing = (x, y, h, kind, speed, flip = false) => my.spruce(ctx, (1 + x) * W - speed * shift, y, h, { kind, shade: 1, flip });
    passing(0.24, 1190, 900, 3, 1.42);
    passing(0.19, 1250, 1050, 4, 1.38, true);
    // the big one hides the seam between the two pictures. It comes from outside of the picture and leaves it again
    const beside = 800 * (1 - s2(lin(0, 0.24, e)) - s2(lin(0.76, 1, e)));
    my.spruce(ctx, W - shift + beside, 1900, 3000, { kind: 1, shade: 1 });
    const S = valleyCamera(t, next);
    swingRound(ctx, e, t, now, frontSkis(S, t, next), S);
    ctx.save();
    ctx.translate(0, 420 * (1 - e) ** 1.4); // the camera levels out, so the snow in front of us comes up
    snowWall(ctx, S, t, next);
    ctx.restore();
  },
});
/** The pair of skis with both doctors on the way from the front view (e 0) to the side view (1) */
function swingRound(ctx, e, t, now, there, S) {
  const [x, y, h] = [mix(now.x, there.bx, e), mix(now.y, there.by + 6, e), mix(now.h, there.h, e)];
  const phi = e * (Math.PI / 2);
  const tilt = mix(0.6, 0.14, e);
  const spot = my.onSkis(x, y, h, phi, tilt);
  my.skis(ctx, x, y, h, { phi, tilt });
  const low = s2(lin(0.62, 1, e)); // down in the valley the sun is low, and their shadows grow towards us
  if (low > 0) {
    for (const [at2, who, a] of [[there.x0 - there.step, { ...WHO.colleagueB }, 0.55], [there.x0, { ...WHO.lang, arms: 'carry', loadH: 190, hold: 0, load: () => {} }, 0.6]]) shadowTowardsUs(ctx, S, at2, 0, h, (q, more) => personS(q, 0, 0, 1000, { ...who, t, ...SUN, ...more }), a * low);
  }
  const light = { l: mix(0.35, SUN.l, e), r: mix(0.4, SUN.r, e), shade: mix(0.75, 0.5, e) };
  const sit = (0.12 + 0.34 * now.knees) * (1 - lin(0, 0.7, e));
  const [bx, by, near] = spot(-my.BEHIND);
  const stands = s2(lin(0.8, 0.96, e)); // at the end they stand as they do in the next picture, one foot a little in front
  const turn = (px, py, size, who, later, then = {}) => {
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.96, 1, e));
    personT(ctx, px, py, size, { ...who, t: t + later, u: 1 - e, side: 1, sit, nod: -0.55 * (1 - e), ...light });
    ctx.restore();
    if (stands <= 0) return;
    ctx.save();
    ctx.globalAlpha *= stands;
    scaled(ctx, px, py, size / 1000, (q) => personS(q, 0, 0, 1000, { ...who, t, ...light, ...then }));
    ctx.restore();
  };
  turn(bx, by - 6 * e, h * near, WHO.colleagueB, 0.4 * (1 - e));
  const lower = s2(lin(0, 0.3, e));
  if (e < 0.3) {
    personF(ctx, x, y, h, {
      ...WHO.lang, t, sit, nod: -0.85 * (1 - 0.6 * lower), ...light, arms: 'carry', loadW: 300, hold: 1 - lower,
      load: (c, lx, ly) => my.xray(c, mix(lx, -134, lower), mix(ly - 26, -440, lower), mix(300, 215, lower), { glow: 0.95 }),
    });
  } else {
    turn(x, y - 6 * e, h, WHO.lang, 0, { nod: -0.35, arms: 'carry', loadH: 190, hold: 0, load: () => {} });
    const wide = mix(0.75, 0.5, e);
    scaled(ctx, x + (mix(-134, 14, e) * h) / 1000, y - 0.447 * h, h / 1000, (c) => my.xray(c, 0, 0, 205, { turn: wide, glow: mix(0.95, 0.22, e) }), 0.12 * s2(lin(0.6, 1, e)));
  }
}

export const snowShots = (T) => [
  { id: '3.01', pre: T.G('Number ten', 0, T.MR(5)) - T.MR(5), draw: sceneSweden, out: (next) => intoTheValley(next.s) },
  { id: '3.02', draw: sceneValley, out: (next) => snowToMat(next.s) },
];
