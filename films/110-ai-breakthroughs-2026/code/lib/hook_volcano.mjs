// Row H.10: the burned book stands up and is a volcano at night. Then its flank slides off, and inside it is still a book. scenes/hook.mjs says when what happens.
//   tipUp(ctx, u, t, { book, when })     H.09 ⇒ H.10. book = the seconds of theBook(), when = those of volcano()
//   volcano(ctx, t, when)                H.10
// and for the way into H.11, all in the space of the mountain, viewAt(t, when) is the camera on it:
//   flank(x) · CRATER · opened(ctx, t, when)   its outline, the middle of its crater, the mountain and the town as they stand at the end
//   nightSky(ctx) · blaze(ctx, t, { … }) · puffs(t, when), puff(i)   the sky, the fire, the places of the clouds and one cloud
//   flakesOf(layer, t, start) · ASHES · drawFlake · drawPines(ctx, push, down) · nearFlakes(ctx, t, a)   the ash, its colours, and what is right before the lens
import {
  art, bk, c3i, c3o, circlePts, clamp, even, form, H, lin, memo, mix, mixHex, morph, orb, osc, plate, prng, rgba, s2, sh, soft, trace, W,
} from '../../../../bausatz/index.mjs';
import { windings } from './coal.mjs';
import { bookAt, bookFloor, bookRoom, glare, LOG, restingLog, restingPts, tag } from './hook_behind.mjs';
import { zoomed } from './hook_parts.mjs';
import { AMBER, GOLD } from './look.mjs';

const PAD = 120; // pictures reach this far beyond the frame

// ── the mountain ──
export const CRATER = { x: 1120, y: 322, half: 124 };
const FOOT = 902;
const REACH = [1250, 1130]; // px from the rim to the foot, on the left and on the right
/** Height of the mountain at x */
export const flank = (x) => {
  const away = Math.abs(x - CRATER.x);
  if (away < CRATER.half) return CRATER.y + 30 * (1 - (away / CRATER.half) ** 2) + 4 * Math.sin(x * 0.13);
  const u = clamp((away - CRATER.half) / REACH[Number(x > CRATER.x)]);
  return mix(FOOT, CRATER.y, (1 - u) ** 2.1) + 60 * u * (1 - u) * (Math.sin(x * 0.019) + 0.5 * Math.sin(x * 0.053 + 1));
};
const outline = memo('volcano outline', () => {
  const top = Array.from({ length: 465 }, (_, i) => -PAD - 60 + i * 5).map((x) => [x, flank(x)]);
  return [...top, [top.at(-1)[0], H + 200], [top[0][0], H + 200]];
});

/** A point on the cone: round = angle round it (0 = towards us, ±π/2 = the outline), s = 0 rim … 1 foot */
const onCone = (round, s) => {
  const side = Math.sin(round);
  const out = CRATER.half + mix(REACH[0], REACH[1], 0.5 + 0.5 * side) * s;
  return [CRATER.x + side * out, mix(FOOT, CRATER.y, (1 - s) ** 2.1) + 0.12 * out * Math.cos(round)];
};
const RIDGES = 19;
/** The skin: the same black sheets with the same ragged light as on the log, now running down from the crater */
const skin = () => art('volcano skin', W + 2 * PAD, H + PAD, (c) => {
  c.translate(PAD, 0);
  const random = prng(41);
  form(c, outline, '#120e19', (q) => {
    const ridges = Array.from({ length: RIDGES }, (_, j) => {
      const round = mix(-1.62, 1.62, (j + 0.9 * (random() - 0.5)) / (RIDGES - 1));
      const [phase, speed] = [random() * 7, mix(5, 12, random())];
      const bend = (s) => 0.05 * Math.sin(s * speed + phase) * s + 0.02 * Math.sin(s * 31 + 2 * phase) * Math.sin(s * 3);
      return Array.from({ length: 41 }, (__, i) => onCone(round + bend(i / 40), (i / 40) ** 1.5 * 1.1));
    });
    for (let j = 0; j < RIDGES - 1; j++) {
      const [left, right] = [ridges[j], ridges[j + 1]];
      const [a, b] = [left[22], right[22]];
      const wide = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const facing = 1 - Math.abs(j / (RIDGES - 2) - 0.5) * 1.1;
      form(q, [...left, ...right.toReversed()], mixHex('#1b1522', '#272030', random()),
        sh(b[0], b[1], mix(b[0], a[0], 0.6), mix(b[1], a[1], 0.6), '#08060c', 0.95),
        sh(CRATER.x, CRATER.y - 20, CRATER.x + (a[0] - CRATER.x) * 0.55, CRATER.y + 330, AMBER.deep, 0.75 * facing),
        (p) => { // the light of the crater runs down the edge of every sheet in ragged tongues
          const bump = [random() * 7, mix(9, 16, random())];
          const inner = left.map(([x, y], i) => {
            const s = i / 40;
            const tongue = clamp(0.3 + 0.8 * Math.sin(s * bump[1] + bump[0])) * (1 - s) ** 1.2 * (1 + 0.3 * Math.sin(i * 2.3));
            const to = right[i];
            return [mix(x, to[0], 0.8 * tongue), mix(y, to[1], 0.8 * tongue)];
          });
          form(p, [...left, ...inner.toReversed()], null, sh(CRATER.x, CRATER.y, CRATER.x, CRATER.y + 420, AMBER.base, 0.85 * facing, 1.6));
          const lip = left.map(([x, y], i) => [x + Math.max(0, 3.5 + 5 * Math.sin(i * 0.62 + bump[0]) + 2 * Math.sin(i * 1.9)), y]);
          form(p, [...left, ...lip.toReversed()], null, sh(0, CRATER.y + 40, 0, FOOT - 20, '#8f7fb4', 0.5), sh(CRATER.x, CRATER.y, CRATER.x, CRATER.y + 330, AMBER.light, 0.9));
        });
    }
    sh(0, FOOT + 40, 0, FOOT - 170, '#0b0a24', 0.75)(q); // night at its foot
  });
});

// ── the section ──
const CRUST = 27;
const COUNT = 260;
const FINE = 4; // so many times more points for the broken edge than for the windings
/** Where the flank breaks away */
const cut = memo('volcano cut', () => {
  const random = prng(8);
  const edge = rounded(Array.from({ length: 98 }, (_, i) => CRATER.x - 990 + i * 20).map((x) => {
    const away = Math.abs(x - CRATER.x) / CRATER.half;
    const under = away < 1.35 ? 34 * (1 - (away / 1.35) ** 2) : 0; // below the crater more is left standing
    return [x, flank(x) + CRUST + under + 16 * (random() - 0.5)];
  }), 1);
  return even([...edge, [edge.at(-1)[0], 985], [edge[0][0], 985]], FINE * COUNT);
});
/** Takes the corners off a line: every point moves to the middle of its `reach` neighbours on both sides, three times. Its ends stay */
function rounded(points, reach) {
  let list = points;
  for (let pass = 0; pass < 3; pass++) {
    const last = list;
    list = last.map((_, i) => {
      const near = Math.min(reach, i, last.length - 1 - i);
      const some = last.slice(i - near, i + near + 1);
      return [0, 1].map((axis) => some.reduce((sum, point) => sum + point[axis], 0) / some.length);
    });
  }
  return list;
}
/** Place function for the windings: outside they have the shape of the mountain, and further in they become a roll that was crushed flat */
const HEART = [CRATER.x - 6, 668];
const CRUSHED = [560, 232]; // half axes of that roll
const rim = memo('volcano rim of the roll', () => {
  const edge = Array.from({ length: 78 }, (_, i) => CRATER.x - 790 + i * 20).map((x) => [x, flank(x) + CRUST + 20]);
  const whole = even([...edge, [edge.at(-1)[0] - 60, 985], [edge[0][0] + 60, 985]], COUNT);
  const round = rounded([...whole, ...whole, ...whole], 6).slice(COUNT, 2 * COUNT);
  return even(round, COUNT);
});
const place = (round, share) => {
  const at = (((round % 1) + 1) % 1) * COUNT;
  const i = Math.floor(at);
  const [a, b] = [rim[i], rim[(i + 1) % COUNT]];
  const [dx, dy] = [mix(a[0], b[0], at - i) - HEART[0], mix(a[1], b[1], at - i) - HEART[1]];
  const inside = 1 / Math.hypot(dx / CRUSHED[0], dy / CRUSHED[1]); // how far out the roll ends in this direction, 1 = at the edge of the cut
  const reach = share * mix(inside, 1, clamp(share) ** 7);
  return [HEART[0] + dx * reach, HEART[1] + dy * reach];
};
const ROLL = { turns: 11, core: 0.04, width: 9, perTurn: 260 };
const inBox = (draw) => (c) => {
  c.translate(PAD, 0);
  draw(c);
};
const rings = () => art('volcano rings', W + 2 * PAD, H + PAD, inBox((c) => form(c, cut, '#060409', (q) => {
  windings(q, place, { ...ROLL, light: [0, -1], colour: '#c98a63', power: 0.5, hollow: '#050308', sheet: '#33293c' });
  sh(CRATER.x, CRATER.y + 40, CRATER.x, CRATER.y + 330, AMBER.deep, 0.4)(q);
  q.lineWidth = 26; // the crust throws its shadow on the first sheet
  q.strokeStyle = 'rgba(3, 2, 8, .72)';
  q.beginPath();
  trace(q, cut.map(([x, y]) => [x, y + 6]));
  q.stroke();
})), 1.5);
const written = (c) => windings(c, place, { ...ROLL, power: 0, hollow: null, sheet: 'rgba(0, 0, 0, 0)', letters: 1, letterSize: 14.5, lettersFrom: 0.02, lettersTo: 0.89 }); // further in they would lie on top of each other
const letters = () => art('volcano letters', W + 2 * PAD, H + PAD, inBox(written), 1.6);
const lettersGlow = () => soft('volcano letters glow', W + 2 * PAD, H + PAD, inBox((c) => {
  written(c);
  c.resetTransform();
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = '#ffa52e';
  c.fillRect(0, 0, 2 * W, 2 * H);
}), 7, 3);

/** front = how far in the letters have come alight, 1 = none … 0 = to the core */
function writing(ctx, t, front) {
  if (front >= 1) return;
  ctx.save();
  ctx.beginPath();
  trace(ctx, cut);
  if (front > 0.02) trace(ctx, Array.from({ length: 130 }, (_, i) => place(i / 130, front)).toReversed());
  ctx.clip();
  ctx.save();
  ctx.globalAlpha *= 0.8 + osc(t, 0.2, 3, 5);
  ctx.drawImage(lettersGlow(), -PAD, 0, W + 2 * PAD, H + PAD);
  ctx.restore();
  ctx.drawImage(letters(), -PAD, 0, W + 2 * PAD, H + PAD);
  ctx.restore();
  if (front <= 0.02) return;
  ctx.save(); // where the light is right now
  ctx.lineWidth = 5;
  ctx.strokeStyle = rgba(GOLD.light, 0.8 * s2(lin(1, 0.9, front)));
  ctx.beginPath();
  trace(ctx, Array.from({ length: 200 }, (_, i) => place(i / 200, front)));
  ctx.stroke();
  ctx.restore();
}

/** The mountain with its flank: slip = px the front has slid down */
function mountain(ctx, t, { slip, crack, front }) {
  const whole = () => ctx.drawImage(skin(), -PAD, 0, W + 2 * PAD, H + PAD);
  if (slip <= 0) {
    whole();
    if (crack > 0) crackLine(ctx, crack);
    return;
  }
  ctx.save(); // the crust stays
  ctx.beginPath();
  ctx.rect(-PAD - 80, 0, W + 2 * PAD + 160, H + PAD);
  trace(ctx, cut);
  ctx.clip('evenodd');
  whole();
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  trace(ctx, cut);
  ctx.clip();
  ctx.drawImage(rings(), -PAD, 0, W + 2 * PAD, H + PAD);
  writing(ctx, t, front);
  if (slip < 620) {
    const ragged = cut.filter((_, i) => i % FINE === 0).map(([x, y], i) => [x, y + slip + (y < 860 ? 22 * Math.sin(i * 1.7) * Math.sin(i * 0.41) : 0)]);
    form(ctx, ragged.map(([x, y]) => [x, y - 7]), mixHex(AMBER.base, '#5a4668', Math.round(8 * lin(0, 420, slip)) / 8));
    ctx.beginPath();
    trace(ctx, ragged);
    ctx.clip();
    ctx.translate(0, slip);
    whole();
  }
  ctx.restore();
  ctx.save(); // the broken edge of the crust
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = 'rgba(139, 111, 134, .75)';
  ctx.beginPath();
  trace(ctx, cut.filter(([, y]) => y < 900));
  ctx.stroke();
  ctx.restore();
}
/** The mountain in H.10 at second t */
const standing = (ctx, t, { slip, words, inside }) => mountain(ctx, t, { slip: 640 * c3i(lin(slip, slip + 0.62, t)), crack: s2(lin(slip - 0.3, slip, t)), front: 1 - s2(lin(words, inside + 0.22, t)) * 1.02 });
/** Before the flank goes, light shows where it will break. on 0..1 */
function crackLine(ctx, on) {
  const upper = cut.filter(([, y]) => y < 880).toSorted((a, b) => a[0] - b[0]);
  const reach = Math.round((upper.length / 2) * on);
  const middle = upper.length >> 1;
  ctx.save();
  ctx.lineJoin = 'round';
  for (const [wide, colour] of [[12, rgba(AMBER.deep, 0.55)], [4, AMBER.light]]) {
    ctx.lineWidth = wide * on;
    ctx.strokeStyle = colour;
    ctx.beginPath();
    trace(ctx, upper.slice(middle - reach, middle + reach + 1), false);
    ctx.stroke();
  }
  ctx.restore();
}

// ── the sky ──
export const nightSky = (ctx) => ctx.drawImage(memo('volcano sky', () => plate(W + 2 * PAD, H, (px, y) => {
  const x = px - PAD;
  const away = Math.hypot((x - CRATER.x) * 0.72, (y - CRATER.y + 60) * 1.05);
  return 0.22 + 0.13 * clamp(y / 900) + 0.7 * Math.exp(-((away / 270) ** 1.15)) - 0.1 * clamp((Math.abs(x - CRATER.x) - 700) / 500);
}, [[0, '#050820'], [0.16, '#0a1040'], [0.32, '#1d1a58'], [0.5, '#4a2a58'], [0.74, '#a85535'], [1, '#ffbd78']], { grain: 0.17, seed: 6 })), -PAD, 0);

/** The pillar of light over the crater. Its box on the screen comes from fire(). Hot: as gold as the folder it has been a moment ago */
const pillar = (hot) => memo(`volcano pillar ${hot}`, () => plate(400, 460, (x, y) => {
  const across = Math.abs(x - 200) / 200;
  return hot ? clamp(0.42 + 0.58 * (y / 460) ** 0.9) * clamp((1 - across) * 40) : clamp((1 - across ** 2.2) * mix(0.5, 1.1, y / 460));
}, hot ? [[0, GOLD.deep, 0], [0.04, GOLD.deep, 1], [0.5, '#d9a531'], [0.8, GOLD.base], [1, GOLD.light]] : [[0, AMBER.deep, 0], [0.3, '#b9602c', 0.55], [0.6, AMBER.base, 0.9], [0.85, AMBER.light], [1, AMBER.core]], { grain: 0.34, step: 4, seed: 2 }));
/** left, right and foot of the pillar in px · gold 0..1 how much it still is the light of the folder · power 0..1 */
function fire(ctx, { left, right, foot, gold = 0, power = 1 }) {
  for (const [hot, a] of [[false, 1], [true, gold]]) {
    if (a <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= a * power;
    ctx.drawImage(pillar(hot), left, -40, right - left, foot + 40);
    ctx.restore();
  }
}
const FIRE = { left: CRATER.x - 150, right: CRATER.x + 150, foot: CRATER.y + 40 };
/** Pillar and glow over the crater. flame: see fire() · power, glow 0..1 · blow 0..1 = the moment it breaks out */
export function blaze(ctx, t, { flame = FIRE, power = 1, glow = 1, blow = 0 } = {}) {
  fire(ctx, { ...flame, power: power * (0.86 + osc(t, 0.12, 1, 9) + 0.2 * blow) });
  if (glow > 0) orb(CRATER.x, CRATER.y - 20, 330, AMBER.base, (0.34 + 0.4 * blow + osc(t, 0.05, 4, 8)) * glow, 1.5)(ctx);
}

/** The cloud: a trunk and a wide crown like a pine tree, that is how a witness described it. [x, y, size, layer] */
const PUFFS = memo('volcano puffs', () => {
  const random = prng(63);
  const crown = Array.from({ length: 25 }, (_, i) => {
    const u = i / 24;
    const x = mix(-90, 1900, u) + 60 * (random() - 0.5);
    const from = Math.abs(x - CRATER.x + 120) / 1100;
    return [x, -30 + 108 * (1 - from) + 80 * (random() - 0.5), mix(240, 380, random()) * (1.1 - 0.3 * from), i % 3];
  });
  const trunk = [[-70, 176, 170, 1], [78, 150, 190, 1], [-100, 96, 230, 2], [112, 70, 240, 2]].map(([dx, y, size, layer]) => [CRATER.x + dx, y, size, layer]);
  return [...crown, ...trunk].sort((a, b) => a[3] - b[3]);
});
export const puff = (i) => art(`volcano puff ${i}`, 520, 520, (c) => {
  const [x, y, , layer] = PUFFS[i];
  const random = prng(300 + i);
  const [dx, dy] = [CRATER.x - x, CRATER.y - 40 - y];
  const far = Math.hypot(dx, dy);
  const [lx, ly] = [dx / far, dy / far];
  const lit = clamp(1.15 - far / 820) ** 1.2;
  const lobes = [
    ...Array.from({ length: 8 }, (_, k) => [260 + 128 * Math.cos(k * 0.785 + random()) * mix(0.8, 1.1, random()), 260 + 92 * Math.sin(k * 0.785 + random()), mix(76, 118, random())]),
    ...Array.from({ length: 9 }, () => { // small ones in front, on the side of the fire
      const angle = Math.atan2(ly, lx) + 2.6 * (random() - 0.5);
      return [260 + 150 * Math.cos(angle) * mix(0.6, 1.1, random()), 260 + 120 * Math.sin(angle) * mix(0.6, 1.1, random()), mix(28, 62, random())];
    }),
  ];
  form(c, (q) => {
    q.arc(260, 260, 140, 0, 7);
    for (const [px, py, r] of lobes) {
      q.moveTo(px + r, py);
      q.arc(px, py, r, 0, 7);
    }
  }, ['#141138', '#1b1746', '#241c52'][layer], (q) => {
    for (const [px, py, r] of lobes) form(q, circlePts(px, py, r, 40), ['#17133e', '#201a4e', '#2b205a'][layer],
      sh(px - lx * r, py - ly * r, px + lx * r * 0.5, py + ly * r * 0.5, '#0b0a28', 0.75),
      sh(px + lx * r * 1.02, py + ly * r * 1.02, px - lx * r * mix(0, 0.7, lit), py - ly * r * mix(0, 0.7, lit), mixHex('#6d4a78', AMBER.base, clamp(1.5 * lit)), 0.2 + 0.75 * lit));
  });
});
/** The clouds that have come out by second t, it goes on boiling: { i, x, y = middle, wide } */
export function puffs(t, { burned }) {
  const since = t - burned + 0.55;
  return PUFFS.flatMap(([x, y, size, layer], i) => {
    const far = Math.abs(x - CRATER.x) / 1100;
    const out = c3o(lin(far * 0.7 - 0.35, far * 0.7 + 0.75, since));
    if (out <= 0) return [];
    return [{ i, x: mix(CRATER.x, x, out) - 3.5 * (layer + 1) * since, y: mix(CRATER.y - 30, y, out) + osc(t, 5, i, 1.4), wide: size * 1.62 * mix(0.35, 1, out) * (1 + 0.03 * Math.sin(t * 0.9 + i * 2.1)) }];
  });
}

/** Glowing stones that fly out of the crater, since = seconds since the blow */
function sparks(ctx, since) {
  if (since <= 0 || since > 2) return;
  const random = prng(77);
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 34; i++) {
    const [aim, power, late, big] = [random() * 2 - 1, mix(0.55, 1, random()), random() * 0.28, random()];
    const age = since - late;
    if (age <= 0) continue;
    const at = (s) => [CRATER.x + aim * 70 + aim * 470 * power * s, CRATER.y + 20 - 640 * power * s + 560 * s * s];
    const [x, y] = at(age);
    const fade = 1 - s2(lin(0.8, 1.5, age));
    if (y > flank(x) + 12 || fade <= 0) continue;
    ctx.lineWidth = mix(2, 6, big ** 2);
    ctx.strokeStyle = rgba(big > 0.5 ? AMBER.light : AMBER.base, fade);
    ctx.beginPath();
    trace(ctx, [at(Math.max(0, age - 0.045)), [x, y]], false);
    ctx.stroke();
  }
  ctx.restore();
}

// ── the town ──
const GROUND = 866;
/** A small house with its gable towards us, its long side towards the mountain, and ash on its roof */
function house(c, x, y, wide, high, long, tone, windows) {
  const gable = wide * 0.3;
  const right = x + wide / 2;
  const [backY, ridge] = [y - 0.1 * long, y - high - gable];
  form(c, [[x - wide / 2, y], [right, y], [right, y - high], [x, ridge], [x - wide / 2, y - high]], tone, sh(right, 0, right - wide, 0, '#0a0828', 0.5));
  form(c, [[right, y], [right + long, backY], [right + long, backY - high], [right, y - high]], mixHex(tone, '#6b3f55', 0.45), sh(right + long, 0, right, 0, AMBER.deep, 0.7), sh(0, y, 0, y - high * 0.8, '#0a0828', 0.5));
  form(c, [[right + 3, y - high + 3], [right + long + 3, backY - high + 3], [x + long, ridge - 0.1 * long], [x, ridge]], '#4d4672', sh(x + long, ridge, x + 0.2 * long, ridge + high, '#c79a86', 0.75));
  form(c, [[x - wide / 2 - 3, y - high + 3], [x, ridge], [x, ridge + 6], [x - wide / 2 - 3, y - high + 9]], '#a59cc4');
  if (windows) windows.push([x - wide * 0.1, y - high * 0.62, wide * 0.17, high * 0.34]);
  const count = Math.max(1, Math.round(long / 26));
  for (let i = 0; windows && i < count; i++) {
    const u = (i + 0.5) / count;
    windows.push([right + long * u - 4, y - 0.1 * long * u - high * 0.66, 8, high * 0.32]);
  }
}
function temple(c, x, y, wide, high) {
  form(c, [[x - wide / 2 - 12, y], [x + wide / 2 + 12, y], [x + wide / 2 + 6, y - 10], [x - wide / 2 - 6, y - 10]], '#463d6b', sh(x + wide / 2, 0, x - wide / 2, 0, AMBER.deep, 0.6));
  form(c, [[x - wide / 2, y - 10], [x + wide / 2, y - 10], [x + wide / 2, y - high], [x - wide / 2, y - high]], '#120f33');
  for (let i = 0; i < 6; i++) {
    const px = x - wide / 2 + 7 + (i * (wide - 14)) / 5;
    form(c, [[px - 5, y - 10], [px + 5, y - 10], [px + 4, y - high], [px - 4, y - high]], '#5b5184', sh(px + 5, 0, px - 5, 0, '#e8a878', 0.85));
  }
  form(c, [[x - wide / 2 - 8, y - high], [x + wide / 2 + 8, y - high], [x + wide / 2 + 8, y - high - 8], [x, y - high - 34], [x - wide / 2 - 8, y - high - 8]], '#584e80', sh(x + wide / 2, 0, x - wide / 2, 0, '#d99a72', 0.75));
  form(c, [[x - wide / 2 - 8, y - high - 8], [x, y - high - 34], [x + wide / 2 + 8, y - high - 8], [x + wide / 2 + 8, y - high - 13], [x, y - high - 41], [x - wide / 2 - 8, y - high - 13]], '#a59cc4');
}
const HOUSES = memo('volcano houses', () => {
  const random = prng(1944);
  const list = [];
  for (const [y, from, to, size] of [[846, 40, 800, 0.62], [866, -10, 850, 0.82], [893, -60, 790, 1.1]]) {
    for (let x = from; x < to;) {
      const wide = mix(30, 46, random()) * size;
      const long = mix(34, 82, random()) * size;
      list.push({ x: x + wide / 2, y: y + 5 * (random() - 0.5), wide, high: mix(24, 40, random()) * size, long, tone: mixHex('#2a2352', '#3b2f63', random()) });
      x += wide + long + mix(4, 40, random()) * size;
    }
  }
  return list.filter(({ x, y }) => !(y < 860 && x > 430 && x < 640));
});
const WINDOWS = memo('volcano windows', () => []);
const town = () => art('volcano town', 1100, 240, (c) => {
  c.translate(120, -720);
  WINDOWS.length = 0;
  let drawn = false;
  for (const { x, y, wide, high, long, tone } of HOUSES) {
    if (!drawn && y > 856) {
      temple(c, 536, 858, 148, 74);
      drawn = true;
    }
    house(c, x, y, wide, high, long, tone, WINDOWS);
  }
  for (const [x, y, high] of [[214, 872, 92], [236, 880, 74], [668, 862, 84], [704, 896, 104], [404, 900, 88], [20, 896, 110]]) {
    form(c, (q) => {
      q.moveTo(x, y - high);
      q.bezierCurveTo(x + high * 0.13, y - high * 0.6, x + high * 0.12, y - 10, x, y);
      q.bezierCurveTo(x - high * 0.12, y - 10, x - high * 0.13, y - high * 0.6, x, y - high);
    }, '#0c0a2a', sh(x + high * 0.1, 0, x - 2, 0, '#7a4a52', 0.8));
  }
});
const plain = () => memo('volcano plain', () => plate(W + 2 * PAD, H + PAD - GROUND + 40, (px, y) => {
  const x = px - PAD;
  return 0.62 * Math.exp(-(((x - CRATER.x + 100) / 720) ** 2)) * Math.exp(-(y / 90)) + 0.36 * Math.exp(-(y / 150));
}, [[0, '#07061c'], [0.35, '#1a1540'], [0.7, '#4a3358'], [1, '#a0664f']], { grain: 0.42, seed: 9 }));
/** Dark pines right before the lens */
const pines = () => soft('volcano pines', W + 2 * PAD, H + PAD, (c) => {
  c.translate(PAD, 0);
  const pine = (x, y, size, lean) => {
    form(c, [[x - 0.05 * size, H + PAD], [x + 0.05 * size, H + PAD], [x + lean + 0.025 * size, y], [x + lean - 0.025 * size, y]], '#05041a');
    form(c, (q) => {
      for (const [dx, dy, r] of [[-0.5, 0.02, 0.17], [-0.3, -0.08, 0.2], [-0.04, -0.13, 0.23], [0.24, -0.09, 0.21], [0.48, 0.01, 0.17], [0, 0.04, 0.16], [-0.24, 0.05, 0.14], [0.26, 0.05, 0.14]]) {
        q.moveTo(x + lean + (dx + r) * size, y + dy * size);
        q.ellipse(x + lean + dx * size, y + dy * size, r * size, r * 0.72 * size, 0, 0, 7);
      }
    }, '#05041a');
  };
  pine(1770, 560, 470, -34);
  pine(1500, 902, 230, 12);
}, 6, 2);
/** down = px below their place. The camera comes closer to them than to the mountain */
export const drawPines = (ctx, push, down) => zoomed(ctx, mix(1, 1.35, push), [W, H], [mix(W, W + 290, push), H + down], (c) => c.drawImage(pines(), -PAD, 0, W + 2 * PAD, H + PAD));

/** Ash that snows: layer 0 = small and far, 1 = larger and near */
const ASH = memo('volcano ash', () => {
  const random = prng(1202);
  return [[150, [1.4, 3], 78, '#8f86b4'], [64, [3.4, 6.4], 128, '#b5abd2']].map(([count, [small, large], speed, colour]) => ({
    colour, speed, list: Array.from({ length: count }, () => ({ x: random(), y: random(), r: mix(small, large, random() ** 2), sway: mix(10, 34, random()), phase: random() * 7, own: mix(0.75, 1.3, random()) })),
  }));
});
const FALL = H + 100;
/** All flakes of a layer at time t: { x, y, r, turn }. From second `start` on they fall on without coming back at the top */
export const flakesOf = (layer, t, start = t) => {
  const { speed, list } = ASH[layer];
  return list.map(({ x, y, r, sway, phase, own }) => {
    const down = (((y * FALL + speed * own * start) % FALL) + FALL) % FALL;
    return { x: x * (W + 200) - 100 + sway * Math.sin(t * 0.9 * own + phase), y: down - 50 + speed * own * (t - start), r, turn: phase + t * own };
  });
};
export const ASHES = ASH.map(({ colour }) => colour);
/** Adds one flake to the path */
export const drawFlake = (ctx, { x, y, r, turn }) => trace(ctx, circlePts(x, y, r, 5, turn).map(([px, py]) => [px, y + (py - y) * 0.7]));
function flakes(ctx, t, a, layer) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.fillStyle = ASHES[layer];
  ctx.beginPath();
  for (const flake of flakesOf(layer, t)) drawFlake(ctx, flake);
  ctx.fill();
  ctx.restore();
}
const nearFlake = () => soft('volcano near flake', 90, 70, (c) => form(c, circlePts(45, 35, 22, 7, 0.4), '#a79cc6'), 9, 1);
export function nearFlakes(ctx, t, a) {
  const random = prng(51);
  ctx.save();
  ctx.globalAlpha *= 0.42 * a;
  for (let i = 0; i < 8; i++) {
    const [x, y, size, own] = [random() * W, random() * 1300, mix(0.6, 1.5, random()), mix(250, 390, random())];
    const down = (((y + own * t) % 1300) + 1300) % 1300;
    ctx.drawImage(nearFlake(), x + 50 * Math.sin(t * 0.8 + i) - 45 * size, down - 120, 90 * size, 70 * size);
  }
  ctx.restore();
}

/** The town on its plain, down = px it still lies below its place */
function atItsFoot(ctx, t, { black, slip }, down = 0) {
  ctx.save();
  ctx.translate(0, down);
  dustAt(ctx, t - slip - 0.4);
  ctx.drawImage(plain(), -PAD, GROUND);
  ctx.drawImage(town(), -120, 720, 1100, 240);
  const random = prng(5);
  ctx.beginPath();
  for (const [x, y, w, h] of WINDOWS) {
    const off = black + 0.75 * random(); // the windows go out one by one
    const flicker = t > off - 0.12 && t < off && Math.sin(t * 90) > 0;
    if (t < off && !flicker) ctx.rect(x - w / 2, y, w, h);
  }
  ctx.fillStyle = AMBER.light;
  ctx.fill();
  ctx.restore();
}
/** What the flank whirls up when it comes down, since = seconds since then */
const dustPuff = () => soft('volcano dust', 420, 260, (c) => form(c, (q) => {
  for (const [x, y, r] of [[120, 160, 70], [190, 120, 84], [270, 130, 78], [320, 170, 60], [210, 180, 80]]) {
    q.moveTo(x + r, y);
    q.arc(x, y, r, 0, 7);
  }
}, '#4a3f66', sh(210, 40, 210, 190, '#8d7296', 0.8)), 16, 2);
function dustAt(ctx, since) {
  if (since <= 0 || since > 1.8) return;
  const random = prng(19);
  for (let i = 0; i < 13; i++) {
    const [x, late, size] = [mix(120, 1960, (i + random()) / 13), 0.24 * random(), mix(0.8, 1.6, random())];
    const age = since - late;
    if (age <= 0) continue;
    const grow = c3o(lin(0, 1.1, age));
    ctx.save();
    ctx.globalAlpha *= 0.8 * (1 - s2(lin(0.2, 0.95, age))) * s2(lin(0, 0.1, age));
    ctx.drawImage(dustPuff(), x - 210 * size * mix(0.4, 1.1, grow), GROUND - 10 - 150 * size * grow, 420 * size * mix(0.4, 1.1, grow), 260 * size * mix(0.4, 1, grow));
    ctx.restore();
  }
}

// ── H.10 ──
const HOLD = { x: CRATER.x, y: 640 };
/** The camera: { s, from, to } for zoomed(), push 0..1. It goes in while the flank breaks away */
export const viewAt = (t, { slip, inside }) => {
  const push = s2(lin(slip - 0.15, inside + 0.3, t));
  return { push, s: mix(1, 1.55, push), from: [HOLD.x, HOLD.y], to: [mix(HOLD.x, 1000, push), mix(HOLD.y, 570, push)] };
};
const snowing = (t, { burned }) => s2(lin(burned - 0.4, burned + 0.3, t));
/** Everything before the mountain and behind it, for a moment t. mass(ctx) = what stands there instead of the finished mountain · foot = px the town still lies below its place · more: see blaze() */
function night(ctx, t, when, { mass, foot = 0, ...more } = {}) {
  const { burned } = when;
  for (const { i, x, y, wide } of puffs(t, when)) ctx.drawImage(puff(i), x - wide / 2, y - wide / 2, wide, wide);
  blaze(ctx, t, { ...more, blow: Math.exp(-3.4 * Math.max(0, t - burned)) * s2(lin(burned - 0.05, burned + 0.06, t)) });
  sparks(ctx, t - burned + 0.03);
  if (mass) mass(ctx);
  else standing(ctx, t, when);
  flakes(ctx, t, snowing(t, when), 0);
  atItsFoot(ctx, t, when, foot);
}
/** when = seconds at which: burned the crater blows, black the windows of the town go out, slip the flank slides off, words the letters come alight, inside they are all there */
export function volcano(ctx, t, when) {
  const { push, s, from, to } = viewAt(t, when);
  zoomed(ctx, s, from, to, (c) => {
    nightSky(c);
    night(c, t, when);
    flakes(c, t, snowing(t, when), 1);
  });
  drawPines(ctx, push, 0);
  nearFlakes(ctx, t, snowing(t, when));
}
export function opened(ctx, t, when) {
  standing(ctx, t, when);
  atItsFoot(ctx, t, when);
}

// ── H.09 ⇒ H.10 ──
const UP = -1.536; // radians, the log when it stands
const turn = ([x, y], angle, [cx, cy] = [0, 0], k = 1) => [cx + k * (x * Math.cos(angle) - y * Math.sin(angle)), cy + k * (x * Math.sin(angle) + y * Math.cos(angle))];
/** The outline of the lying log, its middle at 0, 0, and that of the mountain, point by point: they fit together when the log stands */
const pair = memo('volcano pair', () => ({ log: even(restingPts().map((point) => turn(point, UP)), COUNT).map((point) => turn(point, -UP)), hill: even(outline, COUNT) }));
/** u = progress · book = seconds of theBook() · when = seconds of volcano() */
export function tipUp(ctx, u, t, { book, when }) {
  const lying = bookAt(t, book);
  const rise = s2(lin(0.02, 0.64, u));
  const spread = bk(lin(0.3, 0.98, u), 0.5);
  const angle = UP * rise;
  const [middle, k] = [[mix(lying.x, CRATER.x, rise), mix(lying.y, CRATER.y + 690, rise)], mix(lying.w / LOG, 1, rise)];
  const now = morph(pair.log.map((point) => turn(point, angle, middle, k)), pair.hill, spread);
  nightSky(ctx);
  const room = 1 - s2(lin(0.12, 0.55, u));
  if (room > 0) {
    ctx.save();
    ctx.globalAlpha *= room;
    bookRoom(ctx, book);
    bookFloor(ctx, { ...lying, foot: lying.foot + 520 * c3i(lin(0, 0.75, u)) });
    ctx.restore();
  }
  const narrow = s2(lin(0.08, 0.56, u));
  const flame = { left: mix(588, FIRE.left, narrow), right: mix(1340, FIRE.right, narrow), foot: mix(430, FIRE.foot, narrow), gold: 1 - s2(lin(0.2, 0.58, u)) };
  night(ctx, t, when, {
    flame, power: s2(lin(0, 0.14, u)), glow: s2(lin(0.4, 1, u)), foot: 460 * (1 - c3o(lin(0.34, 0.98, u))),
    mass: (c) => {
      const log = (q, a) => {
        q.save();
        q.globalAlpha *= a;
        q.translate(...middle);
        q.rotate(angle);
        q.scale(k * (1 + 0.5 * spread), k * (1 + 1.2 * spread)); // the skin stretches with the outline
        restingLog(q);
        q.restore();
      };
      const whole = (q, a) => {
        q.save();
        q.globalAlpha *= a;
        q.drawImage(skin(), -PAD, 0, W + 2 * PAD, H + PAD);
        q.restore();
      };
      const solid = s2(lin(0.12, 0.3, u)) * lin(1, 0.95, u); // before that it is the log with its own ragged edge, after that the mountain with its own rim
      if (u < 0.3) log(c, 1);
      if (solid > 0) {
        c.save();
        c.globalAlpha *= solid;
        form(c, now, '#16111d', (q) => {
          log(q, 1 - s2(lin(0.38, 0.64, u)));
          whole(q, s2(lin(0.4, 0.72, u)));
        });
        c.restore();
      }
      if (u > 0.85) whole(c, lin(0.85, 0.95, u));
    },
  });
  if (u < 0.3) glare(ctx, { ...lying, a: 1 - lin(0, 0.3, u) });
  const drop = lin(0.06, 0.7, u); // the thread of the tag breaks
  if (drop < 1) {
    ctx.save();
    ctx.translate(0, 1100 * drop ** 2);
    tag(ctx, lying.x - 60 * drop, lying.y - 40 * s2(lin(0, 0.1, u)), lying.w, t - book.name + 0.12, 1.4 * drop);
    ctx.restore();
  }
  flakes(ctx, t, snowing(t, when), 1);
  drawPines(ctx, 0, 660 * (1 - c3o(lin(0.45, 1, u))));
  nearFlakes(ctx, t, snowing(t, when));
}
