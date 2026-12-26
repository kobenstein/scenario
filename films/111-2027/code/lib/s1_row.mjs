// 1.36 and 1.37 · The one word is pulled apart, and in its gaps sits a whole room full of people. The discovery, a small bright disc with APRIL on it, goes from hand to hand,
// every face bends over it, is lit from below and nods. At the far end waits a smooth golden disc: the prize, later.
import {
  art, clamp, form, H, halo, limb, lin, memo, mix, mixHex, P, personS, plate, prng, rgba, s2, scaled, sh, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { smooth } from './passage.mjs';
import { onPart, reachS } from './s1_teile.mjs';

const TURN = 2 * Math.PI;
const WORD = [...'subsequently'];
export const rowPlan = (s) => {
  const w = (phrase, nth, from) => s.T.G(phrase, nth, s.r(from) - 0.1);
  return {
    sub: w('subsequently', 0, '1.36'), subEnd: s.T.GE('subsequently', 0, s.r('1.36') - 0.1), next: s.r('1.37'), found: w('discovery', 0, '1.37'), april: w('April', 0, '1.37'), prize: w('prize', 0, '1.37'), later: w('later', 0, '1.37'), once: w('once a room', 0, '1.37'), people: w('people', 0, '1.37'), looked: w('looked', 0, '1.37'), nodded: w('nodded', 0, '1.37'), end: s.r('1.38'),
  };
};

// ── the room, in metres: x to the right, y up, z away from us. The row runs away from us to the right, STEP from one seat to the next ──
const F = 1500;
const HORIZON = 640;
const EYES = 1.0;
const STEP = [0.436, 0.612];
const FIRST = [-1.3, 2.72];
export const seatAt = (i) => [FIRST[0] + STEP[0] * i, FIRST[1] + STEP[1] * i];
export const PRIZE = { at: [6.55, 3.15, 14.6], r: 1.36 };
/** The camera glides along the row, as many seats as the light has gone on */
export const rowEye = (along, { x = 0, y = 0, z = 0 } = {}) => {
  const [cx, cy, cz] = [STEP[0] * along + x, EYES + y, STEP[1] * along + z];
  return ([px, py, pz]) => { const deep = pz - cz; const k = F / Math.max(0.05, deep); return [W / 2 + (px - cx) * k, HORIZON - (py - cy) * k, k, deep]; };
};
/** … and while the first one still looks at it, the camera already leans slowly along the row */
const rowCamera = (t, p, y = 0) => rowEye(Math.max(0, along(t, p) - 0.1) * 0.93 + 0.17 * smooth(p.found, p.later + 0.9, t), { y, z: 0.12 * lin(p.next, p.later, t) });
/** How many seats the light has gone on: everybody gets time to look and to nod. Faster than this, light and dark would change more than three times a second */
const HOPS = 6;
export const along = (t, p) => HOPS * lin(p.later + 0.35, p.end - 0.42, t) ** 1.2;

const LOOKS = [
  ['#2a3a8c', '#8ea4ff', '#141a55', 'short'], ['#5a2f6e', '#d79adf', '#2a1644', 'bob'], ['#1f5a6e', '#7fd8e0', '#0f2d47', 'bun'], ['#43337f', '#b9a4ff', '#1d1650', 'curl'], ['#6b3350', '#f0a3a0', '#331833', 'short'], ['#27497f', '#8fc4ff', '#122350', 'bob'],
].map(([coat, lit, dark, hair], i) => ({ look: { coat: [coat, lit, dark], skin: [['#a96f58', '#ffd9b4', '#54364e'], ['#c98f69', '#ffe2ba', '#6a4650'], ['#7a4a3e', '#ffc79a', '#3b2233'], ['#b77d5e', '#ffdcb0', '#5d3b4a']][i % 4], legs: ['#1a1747', '#5a5fae', '#0f0d32'], shoe: '#0f0d32', hair: ['#1a1234', '#2c1836', '#0f0b26', '#3a2038'][i % 4], jaw: 1 }, hair }));

/** When the light arrives at seat i, and when it leaves it */
const hold = (t, p, i) => { const now = along(t, p); const mine = now - i; return { near: 1 - s2(clamp(Math.abs(mine - 0.12) / 0.95)), mine }; };
/** Where the light is: over the lap of whoever holds it, and in an arc over the shoulder of the next one */
export function lightAt(t, p) {
  const now = along(t, p);
  const i = Math.min(HOPS, Math.floor(now));
  const part = now - i;
  const go = s2(lin(0.42, 1, part)); // first he looks at it, then it goes on
  const lap = (n) => { const [x, z] = seatAt(n); return [x + 0.47, 0.8, z + 0.02]; };
  if (i >= HOPS) return { at: lap(HOPS), i: HOPS, go: 0 };
  const [a, b] = [lap(i), lap(i + 1)];
  return { at: [mix(a[0], b[0], go), mix(a[1], b[1], go) + 0.2 * Math.sin(Math.PI * go), mix(a[2], b[2], go)], i, go };
}

/**
 * Somebody in the dark, sitting, from the side. 1000 units = 400 px, feet at (200, 420). The dark of the room lies on him, the more the further back his row is: nobody here is transparent.
 * dip 0 … NODS = how far he has nodded
 */
const NODS = 4;
const sitter = (kind, row, dip) => art(`sitter ${kind} in row ${row}, nod ${dip}`, 420, 440, (c) => {
  const { hair } = LOOKS[kind % 6];
  const u = dip / NODS;
  chair(c, 200, 420, 0.4);
  personS(c, 200, 420, 400, { look: { coat: ['#2b2170', '#8a6ad0', '#150f45'], skin: ['#6b4884', '#d9a08e', '#35265f'], legs: ['#2f2570', '#6a58b4', '#19134e'], shoe: '#0f0b38', hair: '#130e3c', jaw: 1 }, hair, sit: 1, arms: 'down', bow: 0.0001 + 0.11 * u, nod: [0, 0.25, -0.2][kind % 3] - 0.62 * u, lean: [0, 0.1, -0.1][kind % 3], l: 0.15, r: 0.75, shade: 0.9 });
  c.globalCompositeOperation = 'source-atop';
  c.globalAlpha = mix(0.06, 0.72, (row - 1) / 4);
  c.fillStyle = '#231a56';
  c.fillRect(0, 0, 420, 440);
}, row < 3 ? 1.7 : 1.25);
function chair(c, x, y, k) {
  scaled(c, x, y, k, (q) => {
    form(q, limb([[-196, -640], [-176, -300], [-184, 0]], [13, 13, 11]), '#2a1f63', sh(-220, 0, -170, 0, '#0f0b36', 0.8));
    form(q, limb([[64, -286], [70, 0]], [11, 10]), '#1c1652');
    form(q, (r) => r.roundRect(-196, -304, 286, 34, 12), '#3a2c7a', sh(0, -262, 0, -300, '#150f45', 0.8));
  });
}

/** The people in the row */
function person(ctx, see, t, p, i, light) {
  const [x, z] = seatAt(i);
  const [sx, sy, k, deep] = see([x, 0, z]);
  if (deep < 0.75 || sx < -600 || sx > W + 500) return;
  const { near, mine } = hold(t, p, i);
  const { look, hair } = LOOKS[(i * 5 + 1) % 6];
  const h = 1.72 * k;
  const nods = Math.exp(-(((t - p.nodded - 0.2 - 0.02 * i) / 0.2) ** 2));
  const bends = 0.3 * near + 0.1 * nods;
  const own = 0.55 * Math.exp(-(((mine - 0.42) / 0.2) ** 2)); // his own nod before he hands it on
  const [lx, ly, lk] = see(light.at);
  const r = 0.17 * lk;
  const grip = i === light.i ? 1 - s2(lin(0.55, 0.95, light.go)) : i === light.i + 1 ? s2(lin(0.25, 0.6, light.go)) : 0;
  const rest = (dx, dy) => [sx + dx * h, sy + dy * h];
  const to = (side) => [mix(rest(0.17, 0)[0], lx + side * r * 0.86, grip), mix(rest(0, -0.345)[1], ly + r * 0.42, grip)];
  const on = light.on ?? 1;
  const shine = Math.round(clamp(near * 1.15) * on * 10) / 10;
  const dim = (colour, share = 1) => mixHex(mixHex(colour, '#120c3a', 0.42 * (1 - shine) * share), '#ffb066', 0.12 * shine);
  // the light from below, on everybody as far as it reaches. As long as it is behind somebody's back, he stands dark in front of it, with a warm edge
  const [dx, dy] = [sx + 0.05 * h - lx, sy - 0.5 * h - ly];
  const reach = on * clamp(1.25 - Math.hypot(dx, dy) / (0.95 * lk));
  const behind = Math.round(clamp(1.5 * reach) * (1 - smooth(-0.55, -0.05, mine)) * 10) / 10;
  const warm = Math.max(0.75 * shine, 0.85 * behind);
  const lit = { coat: [dim(look.coat[0]), mixHex(dim(look.coat[1]), '#ffd09a', warm), look.coat[2]], skin: [mixHex(dim(look.skin[0]), '#f0a070', 0.35 * shine), mixHex(dim(look.skin[1], 0.5), '#fff0cc', 0.6 * shine), mixHex(look.skin[2], '#120c3a', 0.3)], legs: [dim(look.legs[0]), mixHex(look.legs[1], '#ffd9a0', warm), look.legs[2]], shoe: look.shoe, hair: dim(look.hair), jaw: 1 };
  const alive = Math.sin(1.7 * t + 2.3 * i); // nobody sits like stone
  const pose = { t: t + i, look: lit, hair, sit: 1, bow: 0.0001 + bends + 0.008 * alive, nod: 0.1 - 0.75 * near - 0.5 * nods - own + 0.05 * Math.sin(1.1 * t + 1.7 * i), l: 0.12 + 0.88 * behind, r: (0.42 + 0.55 * near) * (1 - 0.6 * behind), shade: 0.9 };
  const sits = (c) => {
    chair(c, sx, sy, h / 1000);
    reachS(c, sx, sy, h, pose, { near: { to: to(-1), palm: 0.5, thumb: 1, size: 1.05 }, far: { to: to(1), palm: 0.3, thumb: 1, size: 1 } });
  };
  if (reach <= 0.02 && shine <= 0.02) sits(ctx);
  else onPart(ctx, 'somebody in the row', [sx - 0.42 * h, sy - 1.02 * h, sx + 0.62 * h, sy + 0.08 * h], (c) => {
    sits(c);
    if (reach > 0.02) halo(c, lx, ly, 0.78 * lk, '#ff9d55', Math.round(mix(0.55, 0.16, behind) * reach * 20) / 20, { op: 'source-atop', grain: 0.22 });
    if (shine > 0.02) halo(c, lx, ly, 0.5 * lk, '#ffe6b4', 0.62 * shine, { op: 'source-atop', grain: 0.2 });
  });
}

/** The discovery: a small disc full of light, with its month on it */
export function discovery(ctx, x, y, r, t, a = 1) {
  if (a <= 0) return;
  halo(ctx, x, y, 2.0 * r, '#ffe0a0', 0.55 * a, { grain: 0.35 });
  const s = r * (0.3 + 0.7 * a);
  form(ctx, (c) => c.arc(x, y, s, 0, TURN), '#fff6da', sh(x + s, y + s, x + 0.1 * s, y + 0.1 * s, '#ffcb7c', 0.8));
  ctx.strokeStyle = '#5fe0f2';
  ctx.lineWidth = Math.max(1, 0.06 * s);
  ctx.beginPath();
  ctx.arc(x, y, 1.13 * s, 0.6 * t, 0.6 * t + 4.9);
  ctx.stroke();
  if (s > 12) type(ctx, 'APRIL', x, y + 0.21 * s, { size: 0.64 * s, font: 'serif', sp: 0.02 * s, align: 'center', color: '#4a2260', a });
}

/** Two branches of laurel beaten out of the gold, open at the top. The disc has a radius of 400 here */
const laurel = () => art('laurel on the prize', 800, 800, (c) => {
  c.translate(400, 400);
  const branches = (dx, dy, tone, ...light) => {
    for (const side of [-1, 1]) {
      const angle = (u) => Math.PI / 2 - side * mix(0.1, 2.34, u);
      const on = (u, off = 0) => [dx + (232 + off) * Math.cos(angle(u)), dy + 10 + (232 + off) * Math.sin(angle(u))];
      form(c, limb(Array.from({ length: 17 }, (_, i) => on(i / 16)), Array.from({ length: 17 }, (_, i) => mix(8, 3, i / 16)), 40), tone, ...light);
      for (let i = 0; i < 9; i++) {
        const u = 0.1 + i * 0.105;
        const ahead = angle(u) - (side * Math.PI) / 2; // the way the branch grows
        const long = mix(92, 66, i / 8);
        for (const out of i === 8 ? [0] : [-0.62, 0.62]) {
          const [x, y] = on(u, 4 * Math.sign(out) * side);
          const way = ahead + out;
          form(c, limb([[x, y], [x + 0.5 * long * Math.cos(way), y + 0.5 * long * Math.sin(way)], [x + long * Math.cos(way - 0.18 * Math.sign(out)), y + long * Math.sin(way - 0.18 * Math.sign(out))]], [3, 17, 0.6], 16), tone, ...light);
        }
      }
    }
  };
  branches(7, 8, P.g4);
  branches(-5, -6, P.g0);
  branches(0, 0, P.g2, sh(300, 300, -160, -160, P.g3, 0.9));
}, 1);
/** The prize: a heavy golden disc with an edge, a raised rim and two branches of laurel. shine 0 … 1 */
export function prizeDisc(ctx, x, y, r, shine, a = 1) {
  if (a <= 0) return;
  const ringOf = (outer, inner) => (c) => { c.arc(x, y, outer * r, 0, TURN); c.closePath(); c.moveTo(x + inner * r, y); c.arc(x, y, inner * r, 0, TURN, true); c.closePath(); };
  ctx.save();
  ctx.globalAlpha *= a;
  halo(ctx, x, y, 2.1 * r, '#ffae55', 0.9 * shine, { grain: 0.5 });
  form(ctx, (c) => c.arc(x - 0.075 * r, y + 0.012 * r, 0.985 * r, 0, TURN), P.g4, sh(x - 1.05 * r, y - 0.7 * r, x - 0.6 * r, y + 0.3 * r, P.g2, 0.75)); // we see its thick edge on the left
  form(ctx, (c) => c.arc(x, y, r, 0, TURN), P.g3, sh(x + 0.9 * r, y + 0.9 * r, x - 0.35 * r, y - 0.35 * r, P.g4, 0.6), sh(x - 0.2 * r, y - 0.95 * r, x + 0.1 * r, y + 0.2 * r, P.g2, 0.7));
  ctx.save(); // two bands of light lie across it: it is flat and polished
  ctx.beginPath();
  ctx.arc(x, y, 0.9 * r, 0, TURN);
  ctx.clip();
  for (const [from, wide, strong] of [[-0.62, 0.42, 0.5], [0.02, 0.13, 0.36]]) form(ctx, [[x + (from + 0.75) * r, y - r], [x + (from + 0.75 + wide) * r, y - r], [x + (from - 0.75 + wide) * r, y + r], [x + (from - 0.75) * r, y + r]], rgba(P.g0, strong));
  ctx.drawImage(laurel(), x - 0.9 * r, y - 0.9 * r, 1.8 * r, 1.8 * r);
  ctx.restore();
  form(ctx, ringOf(1, 0.9), P.g2, sh(x + 0.7 * r, y + 0.7 * r, x - 0.1 * r, y - 0.2 * r, P.g4, 0.9), sh(x - 0.7 * r, y - 0.8 * r, x + 0.2 * r, y + 0.2 * r, P.g0, 1));
  form(ctx, ringOf(0.9, 0.868), P.g3, sh(x - 0.7 * r, y - 0.7 * r, x + 0.1 * r, y + 0.1 * r, P.g4, 1), sh(x + 0.7 * r, y + 0.7 * r, x, y, P.g0, 0.95)); // its rim throws a shadow on the upper left and catches the light on the lower right
  ctx.restore();
}

/** The same disc before its light comes on. Its middle is the middle of the sheet, its radius 1 / 2.4 of the sheet */
const prizeInTheDark = () => art('the prize in the dark', 480, 480, (c) => {
  prizeDisc(c, 240, 240, 200, 0);
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = rgba('#2c2068', 0.84);
  c.fillRect(0, 0, 480, 480);
}, 1.6);

// ── the word ──
/** Its letters side by side as in the sentence, in em from the middle of the word: [middle of the letter, …] */
const natural = (ctx) => {
  const style = { size: 100 };
  const wide = widthOf(ctx, WORD.join(''), style);
  return WORD.map((_, i) => (widthOf(ctx, WORD.slice(0, i).join(''), style) + widthOf(ctx, WORD.slice(0, i + 1).join(''), style)) / 200 - wide / 200);
};
/** size = its type on the screen when it leaves the wall, (x, y) = middle of the word, y = its baseline */
export function looseWord(ctx, t, p, see, { size, x, y }) {
  const rest = natural(ctx);
  const pull = (i) => xo(lin(p.sub + 0.05, p.subEnd + 0.1, t - 0.014 * (5.5 - Math.abs(i - 5.5)))); // the outer ones go first, so that no letter runs into the next
  const turn = smooth(p.subEnd + 0.02, p.found + 0.18, t);
  const rubber = Math.sin(Math.PI * lin(p.sub, p.subEnd, t)) * 0.3;
  for (let i = WORD.length - 1; i >= 0; i--) {
    const flat = { x: x + rest[i] * size + (i - 5.5) * (1620 / 11 - (rest[11] - rest[0]) * size / 11) * pull(i), y, size };
    const [px, pz] = seatAt(-0.24 + i * 0.97);
    const [sx, sy, k, deep] = see([px, 1.52, pz + 0.05]);
    if (turn >= 1 && (deep < 0.7 || sx < -260)) continue;
    const far = { x: sx, y: sy, size: 0.62 * k };
    const s = Math.exp(mix(Math.log(flat.size), Math.log(Math.min(1400, far.size)), turn));
    const u = turn;
    const [cx, cy] = [mix(flat.x, far.x, u), mix(flat.y, far.y, u)];
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1 + rubber, 1);
    type(ctx, WORD[i], 0, 0, { size: s, align: 'center', color: '#fff1d2', a: mix(1, 0.62, smooth(p.found, p.found + 0.8, t)) });
    ctx.restore();
  }
}

// ── the room ──
const dark = () => memo('dark of the room', () => plate(W + 400, H + 480, (x, y) => clamp(0.86 * Math.exp(-(((x - 1560) / 900) ** 2) - ((y - 900) / 420) ** 2) + 0.12), [[0, '#0a0830'], [0.35, '#171147'], [0.7, '#33236c'], [1, '#5b3a7c']], { grain: 0.26, seed: 137 }));
/** Everybody behind the row, on rising seats */
function others(ctx, see, t, p) {
  const nods = (i) => Math.exp(-(((t - p.nodded - 0.16 - 0.03 * (i % 7)) / 0.17) ** 2));
  const random = prng(1370);
  const list = [];
  for (let row = 5; row >= 1; row--) for (let i = 20; i >= -3; i--) list.push([row, i, Math.floor(random() * 6), random(), random()]);
  for (const [row, i, kind, a, b] of list) {
    if (a < 0.06) continue;
    const [x, z] = seatAt(i + 0.45 * (row % 2) + 0.12 * (b - 0.5));
    const [px, pz, up] = [x - 0.95 * row, z + 0.66 * row, 0.4 * row];
    const [sx, sy, k, deep] = see([px, up, pz]);
    if (deep < 1.2 || sx < -260 || sx > W + 200) continue;
    const s = (1.72 * k) / 400;
    ctx.drawImage(sitter(kind, row, Math.round(NODS * nods(i + row))), sx - 200 * s, sy - 420 * s, 420 * s, 440 * s); // everybody nods with his own head
  }
}
/**
 * The whole room. rise 0 … 1 = the camera has come down from the wall to the people
 */
export function room(ctx, t, p, { rise = 1 } = {}) {
  const see = rowCamera(t, p, 2.6 * (1 - rise));
  ctx.drawImage(dark(), -200, -380 + 260 * (1 - rise));
  const [px, py, pk] = see(PRIZE.at);
  const shows = s2(lin(p.prize - 0.12, p.prize + 0.24, t));
  // the floor, with the way of golden light to us
  const line = see([0, 0, 60])[1];
  form(ctx, (c) => c.rect(-20, line, W + 40, H + 40 - line), '#150f45', sh(0, H + 60, 0, line, '#08061f', 0.9));
  halo(ctx, px - 60, line + 190, 760, '#ff9d4c', 0.42 * shows, { flat: 0.34, grain: 0.6, rot: 0.16 });
  others(ctx, see, t, p);
  // the prize stands at the end
  const [fx, fy] = see([PRIZE.at[0], 0, PRIZE.at[2]]);
  const block = (half, top, foot, tone) => form(ctx, [[fx - half * pk, fy - top * pk], [fx + half * pk, fy - top * pk], [fx + half * 1.02 * pk, fy - foot * pk], [fx - half * 1.02 * pk, fy - foot * pk]], tone, sh(fx + half * pk, 0, fx - 0.3 * half * pk, 0, '#120d3d', 0.9), sh(0, fy - (top + 0.05) * pk, 0, fy - (top - 0.55) * pk, '#ffb061', 0.75 * shows), sh(fx - 1.1 * half * pk, 0, fx - 0.6 * half * pk, 0, '#7a5fb8', 0.7));
  block(1.02, 0.34, 0, '#33266f');
  block(0.74, 1.62, 0.34, '#3d2e80');
  block(0.9, 1.8, 1.62, '#4b3a92');
  const flare = s2(lin(p.end - 0.5, p.end - 0.1, t));
  if (shows < 1) ctx.drawImage(prizeInTheDark(), px - 1.2 * PRIZE.r * pk, py - 1.2 * PRIZE.r * pk, 2.4 * PRIZE.r * pk, 2.4 * PRIZE.r * pk);
  prizeDisc(ctx, px, py, PRIZE.r * pk, 0.55 * shows + 0.45 * flare, shows);
  const label = 1 - s2(lin(p.people + 0.5, p.looked + 0.3, t));
  if (shows > 0 && label > 0) {
    ctx.save();
    ctx.globalAlpha *= label;
    type(ctx, 'THE PRIZE', px, py - PRIZE.r * pk - 78 + 26 * (1 - shows), { size: 92, align: 'center', color: P.g0, a: shows });
    const later = xo(lin(p.later - 0.08, p.later + 0.3, t));
    type(ctx, 'LATER', px, py - PRIZE.r * pk - 28 + 16 * (1 - later), { size: 36, font: 'sans', weight: 800, sp: 14, align: 'center', color: '#fff1d2', a: later });
    ctx.restore();
  }
  const on = xo(lin(p.found - 0.04, p.found + 0.36, t));
  const light = { ...lightAt(t, p), on };
  const [lx, ly, lk] = see(light.at);
  const beats = lin(p.april - 0.06, p.april + 0.1, t) * Math.exp(-3.2 * Math.max(0, t - p.april - 0.1)); // on APRIL it swells once
  halo(ctx, lx + 0.05 * lk, ly - 0.1 * lk, (1.25 + 0.2 * beats) * lk, '#ff8f4a', (0.36 + 0.2 * beats) * on, { grain: 0.1 }); // hardly any grain: behind it one still wants to see the faces
  for (let i = 10; i > light.i; i--) person(ctx, see, t, p, i, light);
  for (let i = light.i; i >= 0; i--) {
    person(ctx, see, t, p, i, light);
    if (i === light.i) discovery(ctx, lx, ly, (0.17 + 0.02 * beats) * lk, t, on);
  }
  return see;
}
/** Where the prize is on the screen at time t: { x, y, r } */
export function prizeSeen(t, p) {
  const [x, y, k] = rowCamera(t, p)(PRIZE.at);
  return { x, y, r: PRIZE.r * k };
}
