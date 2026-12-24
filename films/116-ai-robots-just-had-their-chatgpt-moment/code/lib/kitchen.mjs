// The things of your kitchen that come back all through the film. x, y = where they stand (middle of the foot) or their middle when seen from above, w = width in px. lamp = [x, y] in the picture.
import { art, clamp, even, form, halo, limb, lin, memo, mix, mixHex, orb, P, pixels, prng, s2, scaled, sh, spline, trace } from '../../../../bausatz/index.mjs';
import { label } from './lettering.mjs';
import { capsule, lampFor, matter, oval, part, plank, put } from './matter.mjs';

export const IRON = matter('#1b2050', '#5a62a8', '#090c2a', '#ffcf7a');
export const CHINA = matter('#eadfcb', '#fffaf0', '#8f7fb4', '#ffffff');
export const GOLD = matter('#e0a63c', '#ffe9a0', '#8a5528', '#fffbe2');
const [LAMP_LEFT, LAMP_HIGH] = [-600, -900];
const near = (lamp, x, y, size, angle = 0) => lampFor(lamp ?? [x + LAMP_LEFT, y + LAMP_HIGH], x, y, size, angle);

// ── steam ──
/** Steam over something hot: x, y = where it rises, h = its height in px. strength 0..1 */
export function steam(ctx, x, y, h, t, { strength = 1, colour = '#e9dcff', strands = 2, spread = 0.16 } = {}) {
  if (strength <= 0) return;
  ctx.save();
  for (let i = 0; i < strands; i++) {
    const phase = i * 2.4 + t * 0.9;
    const side = (i - (strands - 1) / 2) * spread * h;
    const points = Array.from({ length: 9 }, (_, k) => {
      const up = k / 8;
      return [x + side + h * (0.02 + 0.13 * up) * Math.sin(phase * 1.2 - up * 5.2) + 0.05 * h * up, y - h * up * (0.92 + 0.08 * i)];
    });
    const body = limb(spline(points, 26), [0.01, 0.035, 0.055, 0.05, 0.035, 0.006].map((r) => r * h), 40);
    form(ctx, body, null, sh(x, y - h * 0.32, x + h * 0.08, y - h * 1.02, colour, 0.42 * strength, 1.4));
  }
  ctx.restore();
}

// ── the cup ──
const BODY_C = [[-50, -86, 1], [-47, -46], [-40, -14], [-30, 0, 1], [30, 0, 1], [40, -14], [47, -46], [50, -86, 1]];
/**
 * The thick cream cup from the side, seen a little from above. w = width without the handle, stands on (x, y).
 * angle = tipped over round the middle of its body in radians: Math.PI = upside down, the picture shows its foot then · coffee 0..1 · flip = handle on the left · eye = how far we look into it (.2)
 */
export function cup(ctx, x, y, w, { angle = 0, coffee = 0.86, flip = false, lamp, light = CHINA, eye = 0.2, lift = 0, inside = null } = {}) {
  const size = w / 100;
  const middle = [x, y - 43 * size - lift];
  const open = Math.cos(angle);
  const lampHere = lampFor(lamp ?? [x + LAMP_LEFT, y + LAMP_HIGH], ...middle, size, angle, flip);
  scaled(ctx, ...middle, size, (c) => {
    c.translate(0, 43);
    const at = [lampHere[0], lampHere[1] - 43];
    const handle = limb(spline([[42, -68], [66, -72], [80, -52], [72, -28], [38, -20]], 24), [8.5, 8, 8, 8, 8.5], 50);
    part(c, handle, light, at, { edge: 0.1 });
    const sag = (rx) => rx * eye * open;
    const bowl = [...even(BODY_C, 90, 0.4)];
    part(c, bowl, light, at, { edge: 0.05, wrap: 0.36 });
    // the round ends: the far one bulges, the near one shows its face
    if (open >= 0) part(c, oval([0, 0], 30, Math.max(0.01, sag(30) * 0.9)), light, at, { edge: 0, wrap: 0.2 });
    else part(c, oval([0, -86], 50, Math.max(0.01, -sag(50) * 0.9)), light, at, { edge: 0, wrap: 0.2 });
    if (open > 0.02) {
      const rim = oval([0, -86], 50, sag(50), 0, 60);
      part(c, rim, light, at, { edge: 0.12, wrap: 0.5, shade: 0.4 });
      const hole = oval([0, -86], 44, sag(43), 0, 60);
      form(c, hole, light.dark, sh(-40 * Math.sign(at[0] || 1), -86, 30 * Math.sign(at[0] || 1), -86, mixHex(light.dark, '#1c1a48', 0.6), 0.8));
      if (coffee > 0) form(c, hole, null, (q) => form(q, oval([0, -86 + (1 - coffee) * 40 * eye + 3 * open], 44, sag(43), 0, 50), '#4a2a2c', sh(40 * Math.sign(at[0] || 1), -90, -10, -84, '#b06b3c', 0.8)));
      inside?.(c);
    } else if (open < -0.02) {
      part(c, oval([0, 0], 30, -sag(30), 0, 50), light, at, { edge: 0.1, wrap: 0.4 });
      part(c, oval([0, 0], 23, -sag(23), 0, 50), light, [-at[0], at[1]], { edge: 0.08, dark: 0.7 });
    }
  }, angle, flip);
}
/** The cup straight from above, r = radius of its rim in px. angle = where the handle points */
export function cupTop(ctx, x, y, r, { angle = 0.5, coffee = 1, lamp, light = CHINA, shadow = 0.4 } = {}) {
  const size = r / 50;
  const at = near(lamp, x, y, size, angle);
  scaled(ctx, x, y, size, (c) => {
    if (shadow) {
      const away = Math.hypot(...at) || 1;
      form(c, oval([(-at[0] / away) * 22, (-at[1] / away) * 22], 52), '#0b0d2c', (q) => q);
    }
    part(c, plank(44, -9, 40, 18, 8), light, at);
    part(c, oval([0, 0], 50), light, at, { edge: 0.06, wrap: 0.3 });
    form(c, oval([0, 0], 43), light.dark);
    if (coffee > 0) part(c, oval([0, 0], 42), matter('#4a2a2c', '#a4633a', '#24142a', '#e0a060'), [-at[0], -at[1]], { edge: 0.04, wrap: 0.3, s: 0.8 });
  }, angle);
}
/** The ring a cup leaves behind, r in px, gap = angle where the ring is thin */
export function cupRing(ctx, x, y, r, { gap = 0, colour = '#6b3f3a', alpha = 0.5 } = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = colour;
  ctx.lineWidth = r * 0.09;
  ctx.beginPath();
  ctx.arc(x, y, r, gap + 0.5, gap + 2 * Math.PI - 0.12);
  ctx.stroke();
  ctx.globalAlpha *= 0.5;
  ctx.lineWidth = r * 0.04;
  ctx.beginPath();
  ctx.arc(x + r * 0.02, y, r * 0.93, gap + 0.9, gap + 5);
  ctx.stroke();
  ctx.restore();
}

// ── pan and popcorn ──
const LID = '#cfe3ff';
/**
 * The frying pan from the side: black, heavy, with a long handle to the left (flip: to the right). x, y = middle of its bottom, w = width of the pan without the handle.
 * lid = null or [dx, dy, angle] in units of 100 = w: the glass lid with its knob, [0, 0, 0] = it lies on the pan · angle tips the whole pan · hot 0..1 = the bottom glows
 */
export function skillet(ctx, x, y, w, { flip = false, angle = 0, lid = null, lamp, hot = 0, handle = true, over = null } = {}) {
  const size = w / 100;
  const at = lampFor(lamp ?? [x, y + 300], x, y, size, angle, flip);
  scaled(ctx, x, y, size, (c) => {
    if (handle) part(c, even([[-46, -19, 1], [-60, -20], [-112, -29], [-118, -26], [-117, -21], [-60, -11], [-46, -8, 1]], 60), IRON, at, { edge: 0.14 });
    part(c, oval([0, -20], 50, 5.4, 0, 60), IRON, [at[0], -at[1]], { edge: 0.1, wrap: 0.7 }); // we look a little into it
    over?.(c);
    part(c, even([[-50, -20, 1], [-40, -4], [-32, 0, 1], [32, 0, 1], [40, -4], [50, -20, 1], [26, -15.6], [0, -14.6], [-26, -15.6]], 90), IRON, at, { edge: 0.08, wrap: 0.4 }, hot > 0 && sh(0, 2, 0, -14, P.g2, 0.8 * hot));
    if (lid) glassLid(c, lid, at);
  }, angle, flip);
}
/** The glass lid in units of 100 = width of the pan, lying on y = -20 */
function glassLid(ctx, [dx, dy, angle], lamp) {
  ctx.save();
  ctx.translate(dx, -20 + dy);
  ctx.rotate(angle);
  const dome = even([[-50, 0, 1], [-44, -10], [-24, -18], [0, -20.5], [24, -18], [44, -10], [50, 0, 1], [0, 3.6]], 90);
  ctx.save();
  ctx.globalAlpha *= 0.24;
  form(ctx, dome, LID);
  ctx.restore();
  ctx.lineCap = 'round';
  for (const [points, colour, width, alpha] of [
    [[[-50, 0], [-44, -10], [-24, -18], [0, -20.5], [24, -18], [44, -10], [50, 0]], LID, 0.9, 0.85],
    [[[-38, -9], [-26, -14.4], [-12, -17]], '#ffffff', 1.7, 0.75],
    [[[30, -13.4], [38, -9]], '#ffffff', 1.2, 0.5],
  ]) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = colour;
    ctx.lineWidth = width;
    ctx.beginPath();
    trace(ctx, spline(points, 24), false);
    ctx.stroke();
    ctx.restore();
  }
  part(ctx, plank(-51, -1.4, 102, 3, 1.4), matter('#8f9ad8', '#fff0c8', '#2f3a86', '#ffffff'), lamp);
  part(ctx, capsule([0, -20], [0, -24], 2.4, 2.4), IRON, lamp);
  part(ctx, oval([0, -27.4], 7, 4.4), IRON, lamp, { edge: 0.2 });
  ctx.restore();
}

const KERNEL = even([[0, -10], [7.4, -5], [8.4, 3], [4.6, 9], [0, 12, 1], [-4.6, 9], [-8.4, 3], [-7.4, -5]], 50);
const CORN = matter('#e9a92e', '#fff0a8', '#9a5522', '#fffbe2');
/** One grain of corn, w = its width in px. heat 0..1 = it starts to glow */
export function kernel(ctx, x, y, w, { angle = 0, lamp, heat = 0 } = {}) {
  const size = w / 17;
  const at = near(lamp, x, y, size, angle);
  scaled(ctx, x, y, size, (c) => {
    part(c, KERNEL, CORN, at, { edge: 0.12 }, heat > 0 && orb(0, 2, 12, P.g0, heat));
    form(c, even([[0, 5], [3, 8], [0, 12], [-3, 8]], 20), '#fff0c8');
    if (size * 17 > 24) form(c, oval([-2.6, -4.6], 1.6, 2.6, 0.5), '#fffbe2');
  }, angle);
}
const CLOUD = matter('#f6e7c8', '#ffffff', '#a78fc2', '#ffffff');
export const POPCORN = { night: matter('#b9b6e6', '#fff6e0', '#4c4f9e', '#ffffff'), day: CLOUD };
/** The puffs of one popped corn: [x, y, r], different for every seed. Half of them lie behind the brown husk, half in front of it */
const puffs = (seed) => memo(`corn ${seed}`, () => {
  const random = prng(700 + seed * 13);
  const count = 6 + (seed % 3);
  const flat = 0.72 + 0.3 * random();
  const list = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * 2 * Math.PI + (random() - 0.5) * 0.9;
    const r = 13 + 12 * random();
    const far = 45 - r - 5 * random();
    return [Math.cos(angle) * far, Math.sin(angle) * far * flat, r];
  });
  const husk = random() * 2 * Math.PI;
  return { back: list.filter((_, i) => i % 2 === 0), front: list.filter((_, i) => i % 2), husk, near: [Math.cos(husk + 2.2) * 9, Math.sin(husk + 2.2) * 8, 13 + 4 * random()] };
});
/** One popped corn: a cream cloud, its husk peeps out golden between two puffs. w = its width in px, open 0..1 = from the grain to the full cloud, seed = its shape */
export function popped(ctx, x, y, w, { angle = 0, seed = 0, open = 1, lamp, light = CLOUD } = {}) {
  if (open <= 0) {
    kernel(ctx, x, y, w * 0.3, { angle, lamp });
    return;
  }
  const size = w / 100;
  const at = near(lamp, x, y, size, angle);
  const grown = 0.32 + 0.68 * open;
  scaled(ctx, x, y, size, (c) => {
    const { back, front, husk, near: puff } = puffs(seed);
    const count = w < 40 ? 14 : 30;
    const round = ([px, py, r]) => part(c, oval([px * open, py * open], r * grown, r * grown * 0.94, 0, count), light, at, { edge: 0.07, wrap: 0.46, dark: 0.46 });
    back.forEach(round);
    round([0, 0, 24]);
    const spot = [Math.cos(husk) * 13 * open, Math.sin(husk) * 12 * open];
    part(c, oval(spot, 13 * grown + 3 * (1 - open), 10 * grown + 3 * (1 - open), husk + 1.57, count), CORN, at, { edge: 0.1 });
    front.forEach(round);
    if (open > 0.3) round(puff);
  }, angle);
}
/** The same as a kept picture, for clouds of hundreds: 12 shapes in 8 turns */
const poppedSprite = (w, light, lampAngle, seed, turn) => {
  const size = Math.ceil(w * 1.16);
  const far = [size / 2 + Math.cos(lampAngle) * 4000, size / 2 + Math.sin(lampAngle) * 4000];
  return art(`popped ${w} ${light.ground} ${lampAngle.toFixed(2)} ${seed} ${turn}`, size, size, (c) => popped(c, size / 2, size / 2, w, { seed, angle: (turn / 8) * 2 * Math.PI, light, lamp: far }));
};

/**
 * The pan cut open, with everything in it: black walls, a film of oil, the grains, the glass lid. x, y = middle of the bottom (outside), w = inner width in px.
 * grains = [{ x: −1…1 along the bottom, layer, seed, pop 0..1, dx, dy: how far it has jumped in units of 100 = w, angle }] — grainsAt() makes them · lid = [dx, dy, angle] as in skillet() · hot 0..1 = the flame under it
 */
export function panCut(ctx, x, y, w, { grains = [], lid = [0, 0, 0], hot = 0.5, lamp, t = 0, light = CLOUD, depth = 34 } = {}) {
  const size = w / 100;
  const at = near(lamp ?? [x, y + w * 0.5], x, y, size);
  scaled(ctx, x, y, size, (c) => {
    if (hot) halo(c, 0, 2, 74, P.amber, 0.55 * hot, { flat: 0.42 });
    form(c, [[-50, -4], [50, -4], [54, -depth], [-54, -depth]], '#0c1036', orb(0, 0, 66, '#5a3a5c', 0.5 + 0.4 * hot, 1.2)); // the space inside
    form(c, even([[-50, -4, 1], [50, -4, 1], [50, -6.4, 1], [20, -5.8], [-14, -6.6], [-50, -6.2, 1]], 60), '#c98b2e', sh(0, -3, 0, -7, P.g1, 0.7)); // oil
    for (let i = 0; i < 7; i++) form(c, oval([-42 + i * 14 + 2 * Math.sin(i * 4 + t), -5.6 - 0.8 * Math.abs(Math.sin(t * 2.2 + i * 1.7)) * hot], 0.9 + 0.5 * ((i * 0.7) % 1)), P.g1);
    for (const grain of grains) {
      const [gx, gy] = [grain.x * 46 + (grain.dx ?? 0), -10 - grain.layer * 7.4 + (grain.dy ?? 0)];
      if ((grain.pop ?? 0) <= 0) kernel(c, gx, gy, 8.4, { angle: grain.angle, lamp: at, heat: grain.heat ?? 0 });
      else popped(c, gx, gy, 21, { angle: grain.angle, seed: grain.seed, open: grain.pop, lamp: at, light });
    }
    // the cut wall: bottom, sides, handle
    const wall = even([[-60, -depth, 1], [-54, -depth, 1], [-50, -4, 1], [50, -4, 1], [54, -depth, 1], [60, -depth, 1], [57, -6], [50, 3, 1], [-50, 3, 1], [-57, -6]], 200, 0.3);
    part(c, wall, IRON, at, { edge: 0.05, wrap: 0.5, deep: 14 }, hot > 0 && sh(0, 4, 0, -5, P.amber, 0.8 * hot));
    part(c, even([[-57, -depth + 4, 1], [-70, -depth + 3], [-128, -depth - 8], [-134, -depth - 4], [-131, -depth + 2], [-72, -depth + 13], [-56, -depth + 14, 1]], 60), IRON, at, { edge: 0.12 });
    if (lid) {
      c.save();
      c.scale(1.17, 1.17);
      glassLid(c, [lid[0], lid[1] - depth / 1.17 + 20, lid[2]], at);
      c.restore();
    }
  });
}
/** The grains of panCut(): `count` of them lying still in up to three layers. change(grain, i) may let single ones pop */
export function grainsAt(count = 26, change = null) {
  const still = memo(`grains ${count}`, () => {
    const random = prng(4116);
    const rows = [12, 9, 5];
    const list = [];
    rows.forEach((wide, layer) => {
      for (let i = 0; i < wide && list.length < count; i++) list.push({ x: ((i + 0.5) / wide) * 2 * (0.96 - 0.12 * layer) - (0.96 - 0.12 * layer) + (random() - 0.5) * 0.06, layer, seed: list.length, angle: (random() - 0.5) * 5 });
    });
    return list;
  });
  return change ? still.map((grain, i) => ({ ...grain, ...change(grain, i) })) : still;
}

/**
 * Popcorn that fills the whole picture. u 0..1: 0 = nothing, 1 = no spot is free. It comes up from `from` = [x, y], every piece flies to its place and stays; backwards it works as well.
 * Runs with u only, so it can follow a word or run in reverse. w = width of a piece in px
 */
export function popStorm(ctx, u, { from = [960, 900], w = 230, lamp = [960, -900], light = CLOUD } = {}) {
  if (u <= 0) return;
  const list = memo(`storm ${w} ${from}`, () => {
    const random = prng(8116);
    const [stepX, stepY] = [w * 0.6, w * 0.47];
    const all = [];
    for (let row = -1; row * stepY < 1080 + w; row++) {
      for (let column = -1; column * stepX < 1920 + w; column++) {
        const [px, py] = [column * stepX + (row % 2) * stepX * 0.5 + (random() - 0.5) * w * 0.16, 1080 - row * stepY + (random() - 0.5) * w * 0.12];
        all.push({ px, py, seed: all.length % 12, turn: Math.floor(random() * 8), spin: (random() - 0.5) * 7, start: 0.58 * clamp((1080 - py) / 1180) + 0.2 * random() });
      }
    }
    return all.sort((a, b) => a.start - b.start);
  });
  const lampAngle = Math.round(Math.atan2(lamp[1] - 540, lamp[0] - 960) * 20) / 20;
  for (const { px, py, seed, turn, spin, start } of list) {
    const flight = lin(start, start + 0.22, u);
    if (flight <= 0) continue;
    const move = 1 - (1 - flight) ** 2.2;
    const high = Math.min(from[1], py) - 180 - 0.16 * Math.abs(px - from[0]);
    const y = (1 - move) ** 2 * from[1] + 2 * move * (1 - move) * high + move ** 2 * py;
    const sprite = poppedSprite(w, light, lampAngle, seed, turn);
    const wide = sprite.width * (0.3 + 0.7 * s2(clamp(move * 1.4)));
    ctx.save();
    ctx.translate(mix(from[0], px, move), y);
    ctx.rotate(spin * (1 - move));
    ctx.drawImage(sprite, -wide / 2, -wide / 2, wide, wide);
    ctx.restore();
  }
}

// ── the drawer that always sticks ──
export const FRONT = { night: matter('#2a3170', '#6d78c4', '#0f1440', '#ffd28a'), day: matter('#8d86c6', '#e6ddf4', '#4b4590', '#ffffff'), dusk: matter('#6a4f8e', '#e3a884', '#2c2560', '#ffe0b0') };
/**
 * Your drawer from the front. x, y = middle of its front when it is closed, w = width in px, its height is 0.34 w.
 * out 0..1 = pulled towards us · skew = it hangs askew in radians, with one corner stuck · inside(ctx) = what lies in it, in units of 100 = w, origin in the middle of the opening · chip = the dent left of the handle that makes it yours (false for the drawers of other people)
 */
export function drawer(ctx, x, y, w, { out = 0, skew = 0, inside = null, lamp, light = FRONT.night, chip = true, frame = true, handle = GOLD, tall = 34 } = {}) {
  const size = w / 100;
  const at = near(lamp, x, y, size);
  const grown = 1 + 0.32 * out;
  const drop = 26 * out;
  scaled(ctx, x, y, size, (c) => {
    if (frame) form(c, plank(-52, -tall / 2 - 2, 104, tall + 4, 1.6), '#070a22');
    if (out > 0.01) {
      const [backY, frontY] = [-tall / 2 + 2, drop - (tall / 2) * grown + 1];
      const tray = [[-48, backY], [48, backY], [49 * grown, frontY], [-49 * grown, frontY]];
      form(c, tray, '#0c1036', sh(0, frontY, 0, backY, '#5b4a86', 0.8));
      if (inside) form(c, tray, null, (q) => { q.save(); q.translate(0, mix(backY, frontY, 0.55)); inside(q, Math.abs(frontY - backY)); q.restore(); });
      for (const sign of [-1, 1]) form(c, [[sign * 48, backY], [sign * 50, backY], [sign * 51 * grown, frontY], [sign * 48.6 * grown, frontY]], light.dark);
    }
    c.save();
    c.translate(0, drop);
    c.rotate(skew);
    c.scale(grown, grown);
    if (out > 0.01) form(c, plank(-50, -tall / 2 - 2.2, 100, 5, 1), light.lit);
    part(c, plank(-50, -tall / 2, 100, tall, 1.8), light, at, { edge: 0.03, wrap: 0.4, deep: 60 });
    ridge(c, plank(-45, -tall / 2 + 4.6, 90, tall - 9.2, 1.4), light);
    part(c, capsule([-15, 1.4], [15, 1.4], 2.6, 2.6), { ...light, ground: light.dark, lit: light.dark, hot: light.dark }, at); // shade of the bar
    for (const sign of [-1, 1]) part(c, capsule([sign * 12.5, -3], [sign * 12.5, 0], 1.5, 1.5), handle, at);
    part(c, capsule([-16, -1.6], [16, -1.6], 2.3, 2.3), handle, at, { edge: 0.2 });
    if (chip) {
      form(c, even([[-27.6, -4.4], [-24.6, -5.2], [-22.6, -2.6], [-24.4, 0.6], [-27, -0.6]], 24), light.dark);
      form(c, even([[-27.2, -0.6], [-24.4, 0.5], [-22.6, -2.4], [-22, -2], [-24, 1.6], [-27, 0.3]], 24), light.lit);
    }
    c.restore();
  });
}
function ridge(ctx, outline, light) {
  ctx.save();
  ctx.lineWidth = 0.7;
  ctx.strokeStyle = light.dark;
  ctx.globalAlpha *= 0.8;
  ctx.beginPath();
  trace(ctx, outline);
  ctx.stroke();
  ctx.restore();
}

// ── the day as a plate ──
const HOUR = (2 * Math.PI) / 24;
/** Angle of an hour on the day plate: midnight is at the top, noon at the bottom */
export const hourAngle = (hour) => -Math.PI / 2 + hour * HOUR;
/** EVENING: from 18 to 23 */
export const EVENING = [18, 23];
const wedge = (from, to, r, inner = 0, count = 30) => {
  const outer = Array.from({ length: count + 1 }, (_, i) => [r * Math.cos(mix(from, to, i / count)), r * Math.sin(mix(from, to, i / count))]);
  return inner ? [...outer, ...outer.map(([x, y]) => [(x * inner) / r, (y * inner) / r]).reverse()] : [[0, 0], ...outer];
};
/**
 * The day as a round plate from above with 24 ticks and the golden slice EVENING. r = radius in px.
 * slice = 0..1 how far EVENING is pulled out, null = it is gone · shown 0..1 = ticks and pieces build up clockwise · angle turns the plate
 */
export function dayPlate(ctx, x, y, r, { slice = 0, shown = 1, angle = 0, lamp, words = true, light = CHINA } = {}) {
  const size = r / 100;
  const at = near(lamp, x, y, size, angle);
  const away = Math.hypot(...at) || 1;
  scaled(ctx, x, y, size, (c) => {
    form(c, oval([(-at[0] / away) * 7, (-at[1] / away) * 7], 101, 101, 0, 80), '#0b0d2c');
    part(c, oval([0, 0], 100, 100, 0, 100), light, at, { edge: 0.03, wrap: 0.26, dark: 0.3 });
    part(c, oval([0, 0], 83, 83, 0, 90), light, [-at[0], -at[1]], { edge: 0.03, wrap: 0.2, dark: 0.26, shade: 0.7 });
    for (let hour = 0; hour < 24; hour++) {
      if (hour / 24 > shown) break;
      const long = hour % 6 === 0;
      form(c, put([[86, -0.7], [long ? 97 : 93, -0.7], [long ? 97 : 93, 0.7], [86, 0.7]], [0, 0], hourAngle(hour)), '#3a3a78');
    }
    const cake = [[23, 31, '#2b2f74'], [31, 33, '#6a62b0'], [33, 42, '#4a4a9a']]; // sleep, morning, work
    for (const [from, to, colour] of cake) {
      const end = Math.min(to, 23 + 24 * shown);
      if (end <= from) continue;
      const piece = wedge(hourAngle(from) + 0.012, hourAngle(end) - 0.012, 76);
      part(c, piece, matter(colour, mixHex(colour, '#ffe3c0', 0.42), mixHex(colour, '#0b0d2c', 0.5)), at, { edge: 0, wrap: 0.3 });
    }
    if (slice !== null && shown >= 1) {
      const out = towardsEvening(34 * slice);
      eveningSlice(c, ...out, 76, { lamp: at, words, lifted: slice });
    }
  }, angle);
}
const towardsEvening = (distance) => {
  const middle = (hourAngle(EVENING[0]) + hourAngle(EVENING[1])) / 2;
  return [Math.cos(middle) * distance, Math.sin(middle) * distance];
};
/** The golden slice alone: x, y = its tip, r = its length in px. angle 0 = as it lies on the plate. thick = we see its cut side, in units of 100 = r */
export function eveningSlice(ctx, x, y, r, { angle = 0, lamp, words = true, lifted = 0, thick = 0 } = {}) {
  const size = r / 76;
  const at = near(lamp, x, y, size, angle);
  const [from, to] = EVENING.map(hourAngle);
  const shape = wedge(from + 0.02, to - 0.02, 76);
  scaled(ctx, x, y, size, (c) => {
    if (lifted) form(c, put(shape, [4 * lifted, 8 * lifted]), '#0b0d2c', (q) => q);
    if (thick) for (let i = 1; i >= 0; i--) part(c, put(shape, [0, thick * 0.5 * (i + 1)]), i ? matter('#8a5528', '#d79f38', '#5a3324') : matter('#f3dfae', '#fff6dc', '#b98a5c'), at, { edge: 0 });
    part(c, shape, GOLD, at, { edge: 0.03, wrap: 0.5, dark: 0.3 });
    part(c, wedge(from + 0.02, to - 0.02, 76, 70), matter('#c9862e', '#fff0b8', '#7a4424'), at, { edge: 0.02 });
    if (words) {
      const middle = (from + to) / 2;
      c.save();
      c.rotate(middle + Math.PI);
      label(c, 'EVENING', -42, 4.4, { size: 14.5, color: '#3a1f2c', align: 'center' });
      c.restore();
    }
  }, angle);
}

// ── the tomato that counts minutes ──
const TOMATO = matter('#e79a34', '#ffe08a', '#8a4330', '#fff6d0');
const LEAF = matter('#2a3f8a', '#7fa0f0', '#121a4c', '#dfe6ff');
/** The kitchen clock in the shape of a golden tomato. x, y = where it stands, w = width in px. turn = minutes shown at the mark (0..60), its upper half turns · roll = it rolls along the table, in radians */
export function tomato(ctx, x, y, w, { turn = 0, roll = 0, lamp, light = TOMATO } = {}) {
  const size = w / 100;
  const at = lampFor(lamp ?? [x + LAMP_LEFT, y + LAMP_HIGH], x, y - 41 * size, size, roll);
  scaled(ctx, x, y - 41 * size, size, (c) => {
    const lower = even([[-50, 0, 1], [-46, 22], [-28, 38], [0, 41], [28, 38], [46, 22], [50, 0, 1], [0, 7]], 90);
    const upper = even([[-50, 0, 1], [-47, -20], [-30, -36], [-10, -37], [0, -33], [10, -37], [30, -36], [47, -20], [50, 0, 1], [0, 7]], 90);
    part(c, lower, light, at, { edge: 0.05, wrap: 0.34 });
    part(c, upper, light, at, { edge: 0.05, wrap: 0.34 });
    ctx.save();
    for (let minute = 0; minute < 60; minute++) {
      const around = ((minute - turn) / 60) * 2 * Math.PI;
      if (Math.cos(around) < 0.12) continue;
      const px = 49 * Math.sin(around);
      const py = 7 * Math.sqrt(1 - (px / 50) ** 2);
      const long = minute % 5 === 0;
      const lean = px * 0.08;
      form(c, [[px - 0.7 * Math.cos(around), py - 1.6], [px + 0.7 * Math.cos(around), py - 1.6], [px + 0.7 * Math.cos(around) - lean, py - (long ? 9 : 5.6)], [px - 0.7 * Math.cos(around) - lean, py - (long ? 9 : 5.6)]], '#5a2a2c');
      if (minute % 15 === 0 && Math.cos(around) > 0.35) {
        c.save();
        c.translate(px - lean * 1.6, py - 11.5);
        c.scale(Math.cos(around), 1);
        label(c, String(minute), 0, 0, { size: 13, color: '#5a2a2c', align: 'center' });
        c.restore();
      }
    }
    ctx.restore();
    form(c, limb(spline([[-50, 0], [-30, 5.4], [0, 7], [30, 5.4], [50, 0]], 20), [0.5, 0.8, 0.9, 0.8, 0.5], 24), '#5a2a2c');
    form(c, [[-4, 16], [4, 16], [0, 9]], P.cream);
    for (const [angle, long] of [[-2.7, 25], [-2.05, 20], [-1.15, 20], [-0.45, 25], [-1.6, 12]]) {
      part(c, put(even([[0, -4], [long * 0.55, -5.4], [long, 0], [long * 0.55, 4.4], [0, 4]], 30), [0, -33], angle * 0.55 - 0.7), LEAF, at, { edge: 0.12 });
    }
    part(c, limb(spline([[0, -34], [1, -44], [6, -50]], 10), [3, 2.4, 3], 20), LEAF, at);
  }, roll);
}

// ── the old television ──
const CASE = matter('#5a3f6e', '#d99a72', '#241d4c', '#ffe0b0');
/** The screen of tv() in its own units, for screen(ctx): it is this wide and high, origin upper left */
export const TV_SCREEN = { x: -41, y: -73, w: 62, h: 47 };
const bulge = ({ x, y, w, h }, by = 1.6) => even([[x + 5, y + 1], [x + w / 2, y - by], [x + w - 5, y + 1], [x + w - 1, y + 5], [x + w + by, y + h / 2], [x + w - 1, y + h - 5], [x + w - 5, y + h - 1], [x + w / 2, y + h + by], [x + 5, y + h - 1], [x + 1, y + h - 5], [x - by, y + h / 2], [x + 1, y + 5]], 100);
/**
 * The thick old television. x, y = where it stands, w = width in px. screen(ctx) draws the programme in units of TV_SCREEN (62 × 47, origin upper left), on 0..1 = brightness, static 0..1 = snow, t = for the snow
 */
export function tv(ctx, x, y, w, { screen = null, on = 1, static: snow = 0, t = 0, lamp, light = CASE, glow = P.g2 } = {}) {
  const size = w / 100;
  const at = near(lamp, x, y, size);
  scaled(ctx, x, y, size, (c) => {
    for (const sign of [-1, 1]) {
      form(c, limb([[sign * 3, -84], [sign * 24, -116]], [0.7, 0.5], 10), '#8f96c8');
      part(c, oval([sign * 24, -117], 1.8), GOLD, at);
      part(c, [[sign * 34 - 3, -7], [sign * 34 + 3, -7], [sign * 38 + 1.4, 0], [sign * 38 - 1.4, 0]], light, at);
    }
    part(c, even([[-9, -83, 1], [-5, -88], [5, -88], [9, -83, 1]], 30), light, at);
    part(c, plank(-50, -84, 100, 78, 8), light, at, { edge: 0.03, wrap: 0.3, dark: 0.4 });
    part(c, plank(-46, -79, 73, 60, 7), { ...light, ground: light.dark, lit: light.ground }, at, { edge: 0 });
    const glass = bulge(TV_SCREEN);
    form(c, glass, '#0c1036');
    if (on > 0) form(c, glass, mixHex('#0c1036', '#2a3170', on), (q) => {
      q.save();
      q.globalAlpha *= on;
      q.translate(TV_SCREEN.x, TV_SCREEN.y);
      screen?.(q);
      q.restore();
      if (snow > 0) {
        q.save();
        q.globalAlpha *= snow * on;
        q.imageSmoothingEnabled = false;
        q.drawImage(snowAt(Math.floor(t * 12) % 6), TV_SCREEN.x - 2, TV_SCREEN.y - 2, TV_SCREEN.w + 4, TV_SCREEN.h + 4);
        q.restore();
      }
    });
    form(c, glass, null, (q) => { // the curved glass
      q.globalAlpha *= 0.16;
      form(q, even([[TV_SCREEN.x + 3, TV_SCREEN.y + 2], [TV_SCREEN.x + 30, TV_SCREEN.y], [TV_SCREEN.x + 12, TV_SCREEN.y + 20], [TV_SCREEN.x + 1, TV_SCREEN.y + 32]], 40), '#ffffff');
    });
    for (const [i, turn] of [0.6, 2.2].entries()) {
      part(c, oval([38, -66 + i * 17], 6), IRON, at, { edge: 0.14 });
      form(c, put([[-0.8, -5], [0.8, -5], [0.8, 0], [-0.8, 0]], [38, -66 + i * 17], turn), P.cream);
    }
    for (let i = 0; i < 5; i++) form(c, plank(31.5, -34 + i * 4, 13, 1.5, 0.7), light.dark);
    if (on > 0) halo(c, -10, -50, 70, glow, 0.22 * on, { grain: 0.2 });
  });
}
const snowAt = (frame) => pixels(`tv snow ${frame}`, 128, 96, (x, y) => {
  const value = prng((frame + 1) * 7919 + y * 613 + x * 97 + 1)();
  const bright = 70 + 150 * value;
  return [bright * 0.86, bright * 0.9, bright, 1];
});
