// Runway 27. It lies along z: the threshold at z = 0, we land away from the camera. Left the cyan lamps of the machines, right the golden ones of the people.
import { clamp, form, halo, H, lin, mix, mixHex, orb, P, rgba, sh, trace, W } from '../../../../bausatz/index.mjs';

/** Half the width of the runway, how far its lamps stand from the middle, and from lamp to lamp, in metres */
export const HALF = 22;
export const LAMP_AT = 25;
export const LAMP_STEP = 18;
export const LAMPS = 60;
const LONG = LAMPS * LAMP_STEP;
/** The narrow runway: how much is left of its width, and of the way from lamp to lamp */
const NARROW = [0.3, 0.4];
/** Colours of a row: the lamp itself, the light around it */
export const CYAN = [P.c1, P.c2];
export const GOLD = [P.g1, '#ff9a3c'];

/** A strip of ground between two lines along the runway, cut into pieces, so that a camera that stands on it can draw it. left(z) and right(z) give x. */
function strip(ctx, see, origin, from, to, left, right, step = 12) {
  const [ox, oz] = origin;
  const pieces = Math.max(1, Math.ceil((to - from) / step));
  const rows = [];
  for (let i = 0; i <= pieces; i++) {
    // small steps close to the camera, larger ones far away
    const z = mix(from, to, i / pieces);
    const [a, b] = [see([ox + left(z), 0, oz + z]), see([ox + right(z), 0, oz + z])];
    rows.push(a[3] > see.near * 2 && b[3] > see.near * 2 ? [a, b] : null);
  }
  let run = [];
  const close = () => {
    if (run.length > 1) trace(ctx, [...run.map(([a]) => a), ...run.map(([, b]) => b).reverse()]);
    run = [];
  };
  for (const row of rows) if (row) run.push(row); else close();
  close();
}

// the digits as they are painted on runways, corners on a grid of 6 × 9
const DIGITS = {
  2: [[0, 0], [6, 0], [6, 1.5], [2, 1.5], [5.4, 4.6], [6, 5.9], [6, 7.2], [5.2, 8.5], [4, 9], [2, 9], [0.8, 8.5], [0, 7.2], [0, 6.2], [1.6, 6.2], [1.8, 7.1], [2.4, 7.5], [3.7, 7.5], [4.3, 6.9], [4.3, 6], [3.9, 5.2], [0, 1.6]],
  7: [[1.5, 0], [3.3, 0], [6, 7.4], [6, 9], [0, 9], [0, 7.4], [4.3, 7.4]],
};

/**
 * The runway. at = [x, z] of its threshold · ground = colour of the snow beside it
 * left(i), right(i) 0..1 = light of lamp i on each side · tones = colours of both rows · marks 0..1 = white paint · number = what stands on it, or null
 * among = [[z, draw(ctx)], …] things that stand beside the right row, drawn between its lamps
 * narrow 0..1 = both rows closer together and more lamps in them, so that a camera on the ground has large lamps on both sides
 */
export function runway(ctx, see, t, { at = [0, 0], left = () => 0, right = () => 0, tones = [CYAN, GOLD], marks = 1, number = '27', reach = LONG, narrow = 0, among = [] } = {}) {
  const across = mix(1, NARROW[0], narrow);
  const flat = (from, to, a, b, step) => (c) => strip(c, see, at, from, to, () => a * across, () => b * across, step);
  const [far, near] = [see([at[0], 0, at[1] + reach]), see([at[0], 0, Math.max(at[1], see.at[2] + 10)])];
  const over = see.at[1];
  const step = clamp(over * 0.35, 1.2, 14);
  const begin = Math.max(0, see.at[2] - at[1] - 200);
  form(ctx, flat(begin, reach, -HALF - 7, HALF + 7, step), '#5a68cf', sh(far[0], far[1], far[0], mix(far[1], near[1], 0.35), '#b98bb8', 0.7)); // cleared snow at both sides
  form(ctx, flat(begin, reach, -HALF, HALF, step), '#1c2163', sh(near[0], Math.max(near[1], H), near[0], mix(far[1], Math.max(near[1], H), 0.25), '#0c1040', 0.85), sh(far[0], far[1] - 2, far[0], mix(far[1], Math.max(near[1], H), 0.12), '#7a5a94', 0.8));
  if (marks > 0) {
    const paint = rgba(P.cream, 0.92 * marks);
    const draw = (path) => { ctx.fillStyle = paint; ctx.beginPath(); path(ctx); ctx.fill(); };
    if (number) {
      for (const side of [-1, 1]) for (let i = 0; i < 5; i++) { // the piano keys of the threshold
        const x = side * (3.6 + i * 3.7);
        draw(flat(6, 36, x - 1.1, x + 1.1, step));
      }
      const digits = [...number];
      const [w, h, gap] = [8.4, 21, 3.4];
      digits.forEach((digit, n) => {
        const x0 = (n - (digits.length - 1) / 2) * (w + gap) - w / 2;
        const points = DIGITS[digit].map(([gx, gy]) => see([at[0] + across * (x0 + (gx / 6) * w), 0, at[1] + 82 + (gy / 9) * h]));
        if (points.every((point) => point[3] > see.near * 2)) draw((c) => trace(c, points));
      });
    }
    for (let z = number ? 122 : 10; z < reach; z += 40) if (z > begin - 40) draw(flat(z, z + 24, -0.75, 0.75, step)); // the middle line
    for (const side of [-1, 1]) for (const z of [150, 300]) for (let i = 0; i < 3; i++) draw(flat(z, z + 24, side * (7 + i * 3.4) - 1.1, side * (7 + i * 3.4) + 1.1, step));
  }
  lampRow(ctx, see, at, -1, left, tones[0], narrow);
  lampRow(ctx, see, at, 1, right, tones[1], narrow, among);
}

/** Where lamp i of one side stands: side −1 = left, 1 = right */
export const lampPlace = ([x, z], side, i, narrow = 0) => [x + side * LAMP_AT * mix(1, NARROW[0], narrow), 0, z + i * LAMP_STEP * mix(1, NARROW[1], narrow)];

function lampRow(ctx, see, at, side, light, tones, narrow, among = []) {
  const waiting = among.toSorted(([one], [other]) => other - one);
  for (let i = Math.round(LAMPS / mix(1, NARROW[1], narrow)) - 1; i >= 0; i--) {
    const place = lampPlace(at, side, i, narrow);
    while (waiting.length && waiting[0][0] > place[2]) waiting.shift()[1](ctx);
    const [x, y, k, deep] = see(place);
    if (deep < Math.max(1.2, see.near * 3) || x < -W * 0.4 || x > W * 1.4 || y > H + 2 * k + 400) continue;
    // a lamp that has left the picture still lights the ground: it goes out softly, not from one picture to the next
    const leaving = lin(0, 0.28 * W, Math.min(x + W * 0.4, W * 1.4 - x)) * lin(0, 300, H + 2 * k + 400 - y);
    lamp(ctx, see, place, clamp(light(i)) * leaving, tones, mix(1, 1.45, narrow));
  }
}

/** One lamp: a short post with a glass dome. Far away only its light is left. */
function lamp(ctx, see, [x, , z], lit, [tone, glow], size) {
  const [bx, by, px] = see([x, 0, z]);
  const [hx, hy] = see([x, 0.95 * size, z]);
  const k = px * size;
  const r = 0.46 * k;
  const off = '#3b3f8c';
  if (lit > 0) {
    halo(ctx, bx, by, 8 * k, glow, 0.7 * lit, { flat: clamp(see.at[1] / 30 + 0.16, 0.16, 1), grain: k > 30 ? 0.2 : 0 });
    halo(ctx, hx, hy, Math.max(7, 3 * k), glow, 0.95 * lit, { grain: 0 });
  }
  if (r < 2.4) {
    ctx.fillStyle = lit > 0 ? mixHex(off, mixHex(tone, '#ffffff', 0.55), Math.round(lit * 10) / 10) : off;
    ctx.beginPath();
    ctx.arc(hx, hy, Math.max(1.1, r * (1 + 0.8 * lit)), 0, 7);
    ctx.fill();
    return;
  }
  form(ctx, (c) => c.rect(bx - 0.12 * k, hy, 0.24 * k, by - hy), '#2a2f80');
  form(ctx, (c) => c.ellipse(bx, by, 0.42 * k, 0.12 * k, 0, 0, 7), '#2a2f80');
  form(ctx, (c) => c.roundRect(hx - 0.42 * k, hy - 0.06 * k, 0.84 * k, 0.3 * k, 0.1 * k), '#8087dc', sh(hx - 0.42 * k, hy, hx + 0.2 * k, hy, '#3b41a4', 0.8));
  const dome = (c) => { c.moveTo(hx - 0.36 * k, hy); c.arc(hx, hy, 0.36 * k, Math.PI, 0); c.lineTo(hx + 0.36 * k, hy - 0.02 * k); c.closePath(); };
  form(ctx, dome, mixHex('#4a4fa4', tone, Math.round(lit * 10) / 10), lit > 0 && orb(hx, hy - 0.12 * k, 0.34 * k, '#ffffff', 0.95 * lit), lit < 0.5 && sh(hx - 0.34 * k, hy - 0.3 * k, hx, hy, '#9aa0ea', 0.7));
}
