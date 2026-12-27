// What the question of the film is made of: the outline of a person as a bright hole (3.35), a wall of discs, with or without a hole in it (3.50, 3.51, 4.17, 4.18), and the golden sign NEEDED FOR: (3.50 to 3.53, 4.17, 4.18).
import {
  art, blob, canvas, clamp, flatLook, form, H, halo, limb, memo, mix, P, personF, prng, rgba, scaled, sh, trace, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { turbine } from './machine.mjs';
import { CAST } from './people.mjs';
import { armTo, clipped, type } from './s3_teile.mjs';

// ── the outline of a person ──
/** How everybody stands who has left a hole, or fits into one. The same options for the hole and for the person, then they match */
export const STANDS = {
  you: { look: CAST.you, hair: 'short', arms: 'down' },
  kaia: { look: CAST.kaia, hair: 'bun', arms: 'down' },
};
/** The outline of somebody of STANDS seen from the front: points in units of the body (1000 = height, feet at 0), clockwise. Traced once from the drawn figure, so it is exactly hers */
export const outlineOf = (who) => memo(`needed outline ${who}`, () => {
  const [w, h, pad] = [520, 1240, 60];
  const [, c] = canvas(w, h);
  personF(c, w / 2, h - pad, 1000, { ...STANDS[who], look: { ...flatLook('#000000'), jaw: STANDS[who].look.jaw } });
  const data = c.getImageData(0, 0, w, h).data;
  const full = (x, y) => x >= 0 && y >= 0 && x < w && y < h && data[(y * w + x) * 4 + 3] > 110;
  let start;
  for (let y = 0; y < h && !start; y++) for (let x = 0; x < w && !start; x++) if (full(x, y)) start = [x, y];
  // once round the figure, always along its edge
  const around = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const points = [];
  let [x, y] = start;
  let way = 0;
  do {
    points.push([x - w / 2, y - (h - pad)]);
    for (let i = 0; i < 8; i++) {
      const next = (way + 6 + i) % 8;
      const [dx, dy] = around[next];
      if (full(x + dx, y + dy)) {
        [x, y, way] = [x + dx, y + dy, next];
        break;
      }
    }
  } while ((x !== start[0] || y !== start[1]) && points.length < 12000);
  const n = points.length;
  const soft = points.map((_, i) => { // the steps of the pixels go out
    let [sx, sy] = [0, 0];
    for (let k = -4; k <= 4; k++) {
      const p = points[(i + k + n) % n];
      sx += p[0];
      sy += p[1];
    }
    return [sx / 9, sy / 9];
  });
  return soft.filter((_, i) => i % 5 === 0);
});
/** The same outline on the screen: feet at (x, y), h = height in px, as a list of points for form, clip or trace. grow = units it is wider all round */
export const outlineAt = (who, x, y, h) => outlineOf(who).map(([px, py]) => [x + (px * h) / 1000, y + (py * h) / 1000]);

/**
 * A hole in the form of a person, in whatever has been drawn before.
 * who: 'you' | 'kaia' · feet at (x, y), h = height in px · inside(c) draws what is seen through it, in the px of ctx
 * deep [dx, dy] = how thick the thing is that has the hole, in px, seen on the side the light comes from (a thin rim, or it looks like a second person) · edge = colour of that cut · glow 0..1 = light that comes out of it, glowColour
 */
export function personHole(ctx, who, x, y, h, inside, { deep = [h * 0.0075, h * 0.004], edge = '#fff3d8', dark = '#b98fb4', glow = 1, glowColour = '#ffe9c4' } = {}) {
  const outline = outlineAt(who, x, y, h);
  if (glow > 0) {
    halo(ctx, x, y - h * 0.55, h * 0.52, glowColour, 0.5 * glow, { flat: 1.35 });
    halo(ctx, x, y - h * 0.9, h * 0.24, glowColour, 0.4 * glow);
  }
  form(ctx, outline, edge, sh(x + deep[0] * 6, 0, x - deep[0] * 6, 0, dark, 0.8)); // the cut
  ctx.save();
  ctx.beginPath();
  trace(ctx, outline);
  ctx.clip();
  ctx.beginPath();
  trace(ctx, outline.map(([px, py]) => [px + deep[0], py + deep[1]]));
  ctx.clip();
  inside(ctx);
  ctx.restore();
}

// ── the wall of discs ──
const PHASES = 6;
/** One disc of the wall, painted once for each of the few positions of its blades. bright: 0 dark … 2 lit */
const wallDisc = (phase, bright, density) => art(`needed disc ${phase} ${bright} ${density}`, 240, 240, (c) => {
  turbine(c, 120, 120, 112, { turn: (phase / PHASES) * (Math.PI / 8), blur: 0.25, lit: [0.42, 0.66, 0.92][bright], glow: 0.35 });
}, density);
/**
 * A wall of discs, row over row, packed tightly.
 * x, y = upper left corner, wide, high = its size in px, r = radius of one disc · t = film time, every disc turns a little differently
 * hole = null or { who, x, y, h, deep, inside(c) }: there the wall is cut open in the form of a person, feet at (x, y)
 * lit 0..1 = how bright they are · wave(px, py) → 0..1 lets single discs shine (light that runs over the wall) · seed
 */
export function discWall(ctx, { x, y, wide, high, r, t = 0, hole = null, lit = 1, wave = null, back = '#0b1440', seed = 1, density = 1 }) {
  const draw = (c) => {
    form(c, (q) => q.rect(x, y, wide, high), back);
    const [stepX, stepY] = [r * 2.02, r * 1.75];
    const random = prng(seed);
    for (let row = 0; row * stepY < high + stepY; row++) for (let i = -1; i * stepX < wide + stepX; i++) {
      const [px, py] = [x + (i + (row % 2 ? 0.5 : 0)) * stepX + stepX / 2, y + row * stepY + r * 0.92];
      const [speed, start, tone] = [0.8 + 1.6 * random(), random(), random()];
      if (px < x - r || px > x + wide + r || py > y + high + r) continue;
      const turn = start * PHASES + t * speed * 7;
      const phase = ((Math.floor(turn) % PHASES) + PHASES) % PHASES;
      const shine = wave ? clamp(wave(px, py)) : 0;
      const bright = shine > 0.5 ? 2 : tone > 0.72 ? 1 : 0;
      const size = r / 112;
      c.drawImage(wallDisc(phase, bright, density), px - 120 * size, py - 120 * size, 240 * size, 240 * size);
    }
    if (lit < 1) {
      c.save();
      c.globalAlpha *= 1 - lit;
      c.fillStyle = back;
      c.fillRect(x, y, wide, high);
      c.restore();
    }
  };
  if (!hole) {
    clipped(ctx, (c) => c.rect(x, y, wide, high), draw);
    return;
  }
  const outline = outlineAt(hole.who ?? 'you', hole.x, hole.y, hole.h);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, wide, high);
  trace(ctx, outline); // even-odd: inside the outline the wall is open
  ctx.clip('evenodd');
  draw(ctx);
  ctx.restore();
  personHole(ctx, hole.who ?? 'you', hole.x, hole.y, hole.h, hole.inside, { deep: hole.deep ?? [hole.h * 0.0085, hole.h * 0.005], edge: '#8fe6ff', dark: '#1a5f86', glow: hole.glow ?? 1, glowColour: hole.glowColour ?? '#ffe3a8' });
}

// ── the same wall in front of any camera ──
/** Measures of the wall in metres: radius of a disc, from one to the next in a row, from one row to the next */
export const WALL = { r: 0.32, x: 0.6464, y: 0.56 };
/** Middle of disc i of a row, in metres: [along the wall, above the ground]. Row 0 stands on the ground */
export const discAt = (i, row) => [(i + (row % 2 ? 0.5 : 0)) * WALL.x, WALL.r + row * WALL.y];
/** A number 0..1 that belongs to disc i of a row, another one for every `kind` */
export const chance = (i, row, kind = 0) => { const v = Math.sin(i * 127.1 + row * 311.7 + kind * 74.7) * 43758.5453; return v - Math.floor(v); };
/** The disc in two parts, for a disc so near that we see its spiral go round: 'all' turns, its 'rim' stands still in the light */
const wallPart = (kind, bright, density) => art(`needed ${kind} ${bright} ${density}`, 240, 240, (c) => {
  turbine(c, 120, 120, 112, { blur: 0.25, lit: [0.42, 0.66, 0.92][bright], glow: kind === 'all' ? 0.35 : 0 });
  if (kind !== 'rim') return;
  c.globalCompositeOperation = 'destination-out';
  c.beginPath();
  c.arc(120, 120, 98.6, 0, 7);
  c.fill();
}, density);
/** One disc of the wall laid into any tilted circle on the screen: its middle and its two half axes [x, y] in px. turn = radians, bright 0 dark … 2 lit */
export function wallDiscInto(ctx, [x, y], [ax, ay], [bx, by], turn, bright) {
  const r = Math.max(Math.hypot(ax, ay), Math.hypot(bx, by));
  const density = r < 22 ? 0.25 : r < 50 ? 0.5 : r < 112 ? 1 : 2;
  ctx.save();
  ctx.transform(ax / 112, ay / 112, bx / 112, by / 112, x, y);
  if (r < 44) {
    const phase = ((Math.floor(turn * 7) % PHASES) + PHASES) % PHASES;
    ctx.drawImage(wallDisc(phase, bright, density), -120, -120, 240, 240);
  } else {
    ctx.save();
    ctx.rotate(turn);
    ctx.drawImage(wallPart('all', bright, density), -120, -120, 240, 240);
    ctx.restore();
    ctx.drawImage(wallPart('rim', bright, density), -120, -120, 240, 240);
  }
  ctx.restore();
}
/**
 * The wall of discs in front of any camera `see` of eye.mjs. It stands at z = 0 with its foot on the ground y = 0, we stand at z < 0. Metres.
 * rows = how many rows high (16 = 9 m) · from, to = metres along the wall · t = film time · back = the dark between the discs
 * shine(x, y) → 0..1 lets single discs light up · grown(i, row) → 0..1 = how large a disc already is · mirror = drawn upside down, as its reflection on a wet ground
 */
export function wallBefore(ctx, see, { rows = 16, from = -30, to = 30, t = 0, back = '#0b1440', shine = null, grown = null, mirror = false } = {}) {
  const up = mirror ? -1 : 1;
  const high = 2 * WALL.r + (rows - 1) * WALL.y;
  if (back) {
    const area = [[from, 0, 0], [to, 0, 0], [to, up * high, 0], [from, up * high, 0]].map(see);
    if (area.every((point) => point[3] > 0.1)) form(ctx, area, back);
  }
  for (let row = 0; row < rows; row++) for (let i = Math.ceil((from + WALL.r) / WALL.x - (row % 2 ? 0.5 : 0)); i * WALL.x < to; i++) {
    const [x, y] = discAt(i, row);
    const size = grown ? grown(i, row) : 1;
    if (size <= 0.01) continue;
    const m = see([x, up * y, 0]);
    const reach = WALL.r * m[2] * 1.2;
    if (m[3] < 0.3 || m[0] < -reach || m[0] > W + reach || m[1] < -reach || m[1] > H + reach) continue;
    const [a, b] = [see([x + WALL.r * size, up * y, 0]), see([x, up * (y - WALL.r * size), 0])];
    const axes = [[a[0] - m[0], a[1] - m[1]], [b[0] - m[0], b[1] - m[1]]];
    const turn = 7 * chance(i, row, 1) + t * (1.2 + 1.8 * chance(i, row, 2));
    wallDiscInto(ctx, m, ...axes, turn, chance(i, row, 3) > 0.72 ? 1 : 0);
    const more = shine ? clamp(shine(x, y)) : 0;
    if (more > 0.02) {
      ctx.save();
      ctx.globalAlpha *= more;
      wallDiscInto(ctx, m, ...axes, turn, 2);
      ctx.restore();
    }
  }
}

// ── the golden sign ──
/** The sign is SIGN.wide × SIGN.high units */
export const SIGN = { wide: 460, high: 262 };
/**
 * The golden sign NEEDED FOR: and its line. (x, y) = its middle, wide = its width in px
 * tilt = radians · text = what stands on the line ('' = empty), written 0..1 = how far it is written · lit 0..1 = how much light it gets, from −1 | 1 = from which side · glow 0..1 = its own shine
 * words false = so far away that NEEDED FOR: is only a dark stroke
 */
export function neededSign(ctx, x, y, wide, { tilt = 0, text = '', written = 1, lit = 1, from = -1, glow = 0.35, words = true } = {}) {
  const k = wide / SIGN.wide;
  if (glow > 0) halo(ctx, x, y, wide * 0.72, P.g2, 0.45 * glow);
  scaled(ctx, x, y, k, (c) => {
    const [w, h] = [SIGN.wide / 2, SIGN.high / 2];
    form(c, (q) => q.roundRect(-w + 9 * from * -1, -h + 11, 2 * w, 2 * h, 20), '#6a3f3c'); // as thick as a door plate
    form(c, (q) => q.roundRect(-w, -h, 2 * w, 2 * h, 20), P.g3, sh(-from * (w + 40), h + 40, from * 30, -20, '#8a4f3c', 0.85), sh(from * (w + 20), -h - 30, from * 40, 0, '#fff3c0', 0.95 * lit));
    form(c, (q) => { q.roundRect(-w + 13, -h + 13, 2 * w - 26, 2 * h - 26, 12); }, '#f0bf5a', sh(-from * w, h + 20, from * 60, -40, '#c07f3c', 0.75), sh(from * w, -h, from * 60, 10, '#fff0b8', 0.9 * lit));
    if (words) type(c, 'NEEDED FOR:', 0, -18, { size: 61, font: 'sans', weight: 800, sp: 0.4, align: 'center', color: '#2a1a55' });
    else form(c, (q) => { q.rect(-w + 46, -58, 218, 40); q.rect(-w + 288, -58, 126, 40); }, '#2a1a55');
    form(c, (q) => q.roundRect(-w + 46, 70, 2 * w - 92, 8, 4), '#2a1a55'); // the empty line
    form(c, (q) => q.rect(-w + 46, 78, 2 * w - 92, 3), rgba('#fff3c0', 0.8 * lit));
    if (text && written > 0) clipped(c, (q) => q.rect(-w, -20, 2 * w * written, 100), (q) => type(q, text, 0, 58, { size: Math.min(84, (84 * (2 * w - 100)) / Math.max(1, widthOf(q, text, { size: 84 }))), align: 'center', color: '#2a1a55' }));
  }, tilt);
}
/**
 * Somebody from the front who holds the golden sign before the chest with both hands. Feet at (x, y), h = height in px.
 * lift 0..1 = 0 it hangs low, 1 it is held up high · sign = options for neededSign · everything else goes to personF
 */
export function withSign(ctx, x, y, h, { lift = 0.4, size = 0.5, sign = {}, look = CAST.you, t = 0, l = 1, r = 0.4, ...rest } = {}) {
  const k = h / 1000;
  const wide = size * 1000;
  const middle = mix(-430, -720, lift); // where the middle of the sign is, in units of the body
  const half = (SIGN.high / SIGN.wide) * wide * 0.5;
  personF(ctx, x, y, h, { t, look, l, r, arms: 'none', ...rest });
  scaled(ctx, x, y, k, (c) => {
    for (const side of [-1, 1]) armTo(c, look, [side * 98, -768], [side * (wide * 0.5 - 22), middle + half * 0.35], { bend: -side, l, r, part: 'sleeve' });
  });
  const grip = middle + half * 0.3; // where the hands hold it
  scaled(ctx, x, y, k, (c) => { // the palms are behind the plate, only their edge looks out
    for (const side of [-1, 1]) {
      form(c, (q) => blob(q, [[side * (wide * 0.5 - 22), grip - 40], [side * (wide * 0.5 + 6), grip - 40], [side * (wide * 0.5 + 21), grip - 18], [side * (wide * 0.5 + 23), grip + 16], [side * (wide * 0.5 + 8), grip + 40], [side * (wide * 0.5 - 22), grip + 38]]),
        look.skin[0], sh(0, grip + 44, 0, grip - 12, look.skin[2], 0.85), sh(side * (wide * 0.5 + 26), 0, side * (wide * 0.5 + 4), 0, look.skin[1], 0.75 * (side < 0 ? l : r)));
    }
  });
  neededSign(ctx, x, y + middle * k, wide * k, sign);
  scaled(ctx, x, y, k, (c) => { // and the thumbs lie on its front
    for (const side of [-1, 1]) {
      const edge = wide * 0.5;
      form(c, limb([[side * (edge + 13), grip + 8], [side * (edge - 12), grip - 9], [side * (edge - 41), grip - 15]], [15, 12.5, 10.5], 30), look.skin[0],
        sh(0, grip + 20, 0, grip - 14, look.skin[2], 0.8), sh(0, grip - 32, 0, grip - 8, look.skin[1], 0.8));
      form(c, limb([[side * (edge - 37), grip - 19], [side * (edge - 45), grip - 18]], [5.2, 4.6], 12), look.skin[1]); // its nail
    }
  });
}
