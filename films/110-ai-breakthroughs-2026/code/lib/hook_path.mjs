// Row H.12: the scan rises over the hill like a pale planet, and thirty slabs lead up to it. And the way there out of the meadow: the moon becomes the oval, the 29 slats of the fence
// tip over and are 29 slabs, the bed goes flat and is slab 30, you get out of it and turn round, and the golden sheep are stars. scenes/hook.mjs says when what happens.
//   underTheScan(ctx, t, when)                    the row
//   valley(ctx, S, t, { up, rim, label, … })      the same place for any camera, for the ride down to your boots
//   toThePath(ctx, u, t, { meadow, path })        H.11 ⇒ H.12
import { circlePts, clamp, form, lin, memo, mix, mixHex, morph, orb, personF, personS, personT, plate, prng, q4, rgba, s2, scaled, sh } from '../../../../bausatz/index.mjs';
import { handShape } from '../../../../bausatz/person-parts.mjs';
import { BED, bedBehind, bedFront, counting, fence, following, HAND, HIP, LEAN, NEAR, nightcap, shadows, slat, SLATS, slatPicture, WOOD } from './hook_meadow.mjs';
import { between, endOf, eye, hill, moon, moonAt, size, sky, spot, tufts, VIEW } from './hook_night.mjs';
import { counted, glow, inTheSky, smallSheep, STAY, whereIs } from './hook_sheep.mjs';
import { GOLD, WHO } from './look.mjs';
import { path, placeOf, SLAB, slab } from './path.mjs';
import { ovalPts, RATIO, scan } from './scan.mjs';

const TALL = 1.75;
export const FOOT = 0.9; // metres from the near edge of slab 30 to your heels
const lens = (S) => S.f / VIEW.path.f;
const withAlpha = (ctx, a, draw) => {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  draw(ctx);
  ctx.restore();
};

// ── the scan as a planet ──
const PLANET = { w: 910, low: 166, high: 226 }; // px for a lens of 1500: its width, and how far its middle stands above the horizon
/** [x, y, w] of the oval on the screen, up 0..1 = how far it has risen */
export const planetAt = (S, up = 1) => [endOf(S), S.yh - mix(PLANET.low, PLANET.high, up) * lens(S), PLANET.w * lens(S)];
const GLOW = { w: 1960, h: 1240 };
const glowPicture = () => memo('path glow', () => plate(GLOW.w, GLOW.h, (x, y) => clamp(1 - Math.hypot((x - GLOW.w / 2) / (GLOW.w / 2), (y - GLOW.h / 2) / (GLOW.h / 2))) ** 1.25, [[0, '#6f88e0', 0], [0.45, '#7d95e8', 0.42], [1, '#c4d2fb', 0.8]], { grain: 0.2, seed: 14 }));
const planetGlow = (ctx, x, y, w, a) => {
  const k = w / PLANET.w;
  withAlpha(ctx, a, () => ctx.drawImage(glowPicture(), x - (GLOW.w / 2) * k, y - (GLOW.h / 2) * k, GLOW.w * k, GLOW.h * k));
};
/** ILLUSTRATION stands in the sky at the lower right of the oval */
const wordAt = (S) => ({ labelAt: [endOf(S) + 728 * lens(S), S.yh - 204 * lens(S)], labelSize: 26 * lens(S), labelColor: '#a9b6e0' });

/** Ground mist drifts over the hill in the light of the planet, two veils against each other: [px below the crest, alpha, px per second] */
const MIST = [[6, 0.75, 26], [60, 0.55, -19]];
const VEIL = { w: 2700, h: 150 };
const veil = (i) => memo(`path veil ${i}`, () => plate(VEIL.w, VEIL.h, (x, y) => {
  const wisp = 0.5 + 0.5 * Math.sin(x * 0.0061 + i * 2 + 0.9 * Math.sin(x * 0.0023)) * Math.sin(x * 0.0137 + y * 0.03 + i);
  const middle = VEIL.h * (0.5 + 0.16 * Math.sin(x * 0.0049 + i * 3));
  return wisp * Math.exp(-(((y - middle) / 24) ** 2)) * Math.min(1, x / 300, (VEIL.w - x) / 300);
}, [[0, '#a9bcf6', 0], [0.3, '#a9bcf6', 0.1], [1, '#d3defe', 0.5]], { grain: 0.34, seed: 21 + i }));
const mist = (ctx, S, t, a) => {
  const k = lens(S);
  const crest = S.yh + (S.h - 7.6) * (S.f / (62 + S.d));
  MIST.forEach(([below, alpha, pace], i) => withAlpha(ctx, a * alpha, () => ctx.drawImage(veil(i), endOf(S) + (pace * (t - 59) - VEIL.w / 2) * k, crest + (below - VEIL.h / 2) * k, VEIL.w * k, VEIL.h * k)));
};

// ── the stars that were sheep ──
/** One for every golden sheep of the last picture of H.11, as px beside the end of the path and above the horizon. None stands on the oval */
const STARS = memo('path stars', () => {
  const random = prng(63);
  const count = inTheSky(eye(VIEW.far), 0).length + STAY.length + 8;
  const list = [];
  while (list.length < count) {
    const [x, y, r, phase] = [mix(-1080, 1080, random()), mix(150, 640, random()), mix(1.3, 3.2, random() ** 2.4), random() * 7];
    if (Math.hypot(x / (PLANET.w * 0.56), (y - PLANET.high) / (PLANET.w * RATIO * 0.58)) > 1) list.push({ x, y, r, phase });
  }
  return list;
});
const starAt = (S, i) => [endOf(S) + STARS[i].x * lens(S), S.yh - STARS[i].y * lens(S)];
const drawStar = (ctx, i, t, x, y, a = 1) => {
  const { r, phase } = STARS[i];
  const bright = a * (0.7 + 0.3 * Math.sin(t * 2.3 + phase));
  form(ctx, circlePts(x, y, r * 2.8, 12), rgba(GOLD.light, 0.16 * bright));
  form(ctx, circlePts(x, y, r, 10), rgba('#fff4d2', bright));
};

// ── you ──
const heels = (S) => S.pt(0, SLAB.thick, FOOT);
/** The shadow of your legs runs towards us, straight away from the planet */
export function yourShadow(ctx, S, a = 1) {
  const LONG = 6.2; // metres on the ground for one metre of you
  const at = (x, y) => {
    const z = Math.max(FOOT - y * TALL * LONG, 0.16 - S.d);
    return S.pt(x * TALL, z > 0 ? SLAB.thick : 0, z);
  };
  const rows = Array.from({ length: 15 }, (_, i) => mix(0.002, 0.36, (i / 14) ** 2));
  const leg = (side) => [...rows.map((y) => at(side * (0.074 + 0.03 * y), y)), ...rows.toReversed().map((y) => at(side * (0.02 - 0.02 * y), y))];
  form(ctx, (c) => [-1, 1].forEach((side) => leg(side).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))), rgba('#0a0d38', 0.42 * a));
}
const LIGHT = { l: 1, r: 1, shade: 0.7 };
const breezy = (t) => 0.07 + 0.06 * Math.sin(t * 1.3) + 0.035 * Math.sin(t * 2.9);
/** step 0..1 = your left foot is off the ground · wind 0..1 = how much of the breeze there is */
export const you = (ctx, S, t, { step = 0, wind = 1 } = {}) => personF(ctx, ...heels(S), TALL * S.k(FOOT), { ...WHO.you, ...LIGHT, back: 1, t, ph: 0.75, amp: step, nod: 0.35, wind: wind * breezy(t) });

/** The nightcap has fallen into the grass beside the first slab: metres, and its turn */
const CAP = { x: 1.72, y: 0.05, z: 0.3, turn: 6.55 };
const lyingCap = (ctx, S) => {
  const scale = (TALL * S.k(CAP.z)) / 1000;
  scaled(ctx, ...S.pt(CAP.x, CAP.y, CAP.z), scale, (c) => nightcap(c, 0.5), CAP.turn);
};

// ── H.12 ──
/**
 * The whole place under the planet, for any camera without rot.
 * up 0..1 = how far the planet has risen · rim = the shimmer round its edge · label 0..1 = ILLUSTRATION · step = see you() · crack, open = of slab 30
 * onTheSlab(ctx) = what lies on the first slab, below your boots · body: false leaves you out, but not your shadow
 */
export function valley(ctx, S, t, { up = 1, rim = 0, label = 0, step = 0, crack = 0, open = 0, onTheSlab = null, body = true } = {}) {
  sky(ctx, S);
  if (S.yh > 40) { // else all of this is above the frame
    const [x, y, w] = planetAt(S, up);
    STARS.forEach((_, i) => drawStar(ctx, i, t, ...starAt(S, i)));
    planetGlow(ctx, x, y, w, 1);
    scan(ctx, x, y, w, { rim, rimFrom: 0.68, label, ...wordAt(S) }); // the shimmer comes up over the hill on the left
  }
  hill(ctx, S, { warm: 0.55 * Math.sin(Math.PI * lin(0.04, 0.86, rim)) });
  if (S.yh > 40) mist(ctx, S, t, 1);
  tufts(ctx, S, t, { near: S.d + NEAR });
  path(ctx, S, { crack, open });
  yourShadow(ctx, S);
  onTheSlab?.(ctx);
  if (body) you(ctx, S, t, { step });
  lyingCap(ctx, S);
  tufts(ctx, S, t, { near: 0.75, far: S.d + NEAR, grown: (px, py, away) => s2(lin(0.75, 1.7, away)) });
}

/** The planet goes on rising until you see it. when = { land, word, see } in seconds: the camera has arrived, "this scan", "then you'll see it" */
export const rising = (t, { land, see }) => s2(lin(land - 0.9, see + 0.4, t));
/** What the planet does at second t */
export const planetNow = (t, when) => ({ up: rising(t, when), rim: lin(when.see, when.see + 1.5, t), label: s2(lin(when.word - 0.25, when.word + 0.05, t)) });
export const underTheScan = (ctx, t, when) => valley(ctx, eye(VIEW.path), t, planetNow(t, when));

// ── H.11 ⇒ H.12 ──
/** Where the thing in the sky is on its way from moon to oval: [x, y, w]. go 0..1 */
const swelling = (S, go, up) => {
  const [mx, my, mr] = moonAt(S);
  const [ox, oy, ow] = planetAt(S, up);
  const grow = s2(go);
  return [mix(mx, ox, grow), mix(my, oy, grow), Math.exp(mix(Math.log(2 * mr), Math.log(ow), grow))];
};
/** The outline of the oval, counted from its right end on like circlePts(…, 0) */
const ovalFrom0 = (x, y, w) => {
  const points = ovalPts(x, y, w, 160);
  const first = points.reduce((best, [px], i) => (px > points[best][0] ? i : best), 0);
  return [...points.slice(first), ...points.slice(0, first)];
};
/** The moon swells and is the oval, its dark plains are organs */
function moonToScan(ctx, S, go, { up, label }) {
  const [x, y, w] = swelling(S, go, up);
  const round = s2(lin(0.1, 0.75, go));
  planetGlow(ctx, x, y, mix(w * 1.6, w, s2(go)), s2(lin(0, 0.7, go)));
  const seen = s2(lin(0.24, 0.72, go));
  if (go <= 0) moon(ctx, ...moonAt(S));
  else if (seen < 1) {
    orb(x, y, w * 1.3, '#8fa6ea', Math.round(8 * (1 - lin(0, 0.3, go))) / 16, 1.5)(ctx); // the glow of moon() goes, the one of the planet comes
    form(ctx, morph(circlePts(x, y, w / 2, 160, 0), ovalFrom0(x, y, w), round), '#c9d4f4', (c) => {
      c.save();
      c.translate(x, y);
      c.scale(1, mix(1, RATIO, round));
      moon(c, 0, 0, w / 2, { glow: 0 });
      c.restore();
    });
  }
  withAlpha(ctx, seen, () => scan(ctx, x, y, w, { label, ...wordAt(S) }));
}
/** A golden sheep flies round it, never across it */
const roundThe = ([x, y, w], px, py) => {
  const [dx, dy] = [(px - x) / (0.58 * w), (py - y) / (0.5 * w)];
  const far = Math.hypot(dx, dy) || 1;
  const out = Math.max(1, 1 / far);
  return [x + dx * out * 0.58 * w, y + dy * out * 0.5 * w];
};

/** Slat i of the fence jumps out of the ground, tips over to the right, grows wide and lies down as slab i of the path. go 0..1 */
function slatToSlab(ctx, S, i, go) {
  const from = slat(i);
  const { x, y, z } = placeOf(i);
  const [move, tip] = [s2(lin(0, 0.78, go)), s2(lin(0.06, 0.74, go))];
  const lift = 1.15 * Math.sin(Math.PI * lin(0, 0.8, go)) * (1 - 0.4 * go) + 0.5 * (1 - lin(0.78, 1, go) ** 2) * lin(0.3, 0.78, go);
  const [angle, long, deep] = [(tip * Math.PI) / 2, mix(from.high, SLAB.wide, move), mix(from.wide, SLAB.deep, move)];
  const foot = { x: mix(0, x - SLAB.wide / 2, move), y: mix(from.y, y, move) + lift, z: mix(from.z - from.wide / 2, z, move) };
  const flat = lin(0.76, 0.86, go);
  if (flat < 1) {
    const at = (along, back) => spot(S, foot.x + long * along * Math.sin(angle), foot.y + long * along * Math.cos(angle) + 0.05 * back * tip, foot.z + deep * back);
    const [a, b, c, d] = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)];
    const stony = Math.round(8 * s2(lin(0.15, 0.7, go))) / 8;
    const thick = SLAB.thick * size(S, foot.x, foot.z) * tip;
    if (thick > 1) form(ctx, [a, b, [b[0], b[1] + thick], [a[0], a[1] + thick]], '#22224e');
    form(ctx, [a, b, c, d], mixHex(WOOD.base, '#8f8eb9', stony), sh(...d, ...a, mixHex(WOOD.lit, '#dfe1f7', stony), 0.55));
    if (stony < 0.5) withAlpha(ctx, 1 - 2 * stony, () => {
      const [[left, down], [, up]] = [a, b];
      if (tip < 0.12) ctx.drawImage(slatPicture(), left, up, Math.max(1.5, d[0] - left), down - up);
    });
  }
  withAlpha(ctx, flat, () => slab(ctx, S, x, z, 30 - i, { y: y + lift, height: (away) => 0.0021 * Math.max(0, away) ** 2 + SLAB.thick + lift }));
}
/** When slat i sets off and lands, as a share of the way: a wave that runs up the hill */
const turnOf = (i, u) => lin(0.04 + 0.4 * ((i - 1) / 28), 0.54 + 0.44 * ((i - 1) / 28), u);

/** You sit up in bed, hop, turn your back to us and stand on slab 30, while the bed goes flat below you */
function getUp(ctx, S, u, t, posture) {
  const flat = s2(lin(0.1, 0.48, u));
  const stone = s2(lin(0.4, 0.62, u));
  const { head, foot, near, far } = BED;
  const at = (x, y, z) => spot(S, mix(x, SLAB.wide * ((x - head) / (foot - head) - 0.5), flat), mix(y, SLAB.thick * clamp(y / 0.5), flat), mix(z, (SLAB.deep * (z - near)) / (far - near), flat));
  const up = s2(lin(0.06, 0.44, u)); // from lying to upright
  const hop = 0.24 *Math.sin(Math.PI * lin(0.14, 0.62, u));
  const place = [mix(HIP[0], 0, up), mix(HIP[1], SLAB.thick + 0.502 * TALL, up) + hop, mix(HIP[2], FOOT, up)];
  const high = TALL * size(S, place[0], place[2]);
  const unit = high / 1000;
  const angle = LEAN * (1 - up);
  const [px, py] = spot(S, ...place);
  const inBed = (draw) => {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(angle);
    draw();
    ctx.restore();
  };
  const bow = (0.55 + 0.3 * posture.nod) * (1 - up);
  const turned = lin(0.42, 0.86, u);
  const off = lin(0.4, 0.92, u); // the cap flies
  const body = () => inBed(() => {
    if (turned > 0) personT(ctx, 0, 502 * unit, high, { ...WHO.you, t, u: turned, back: 1, side: 1, nod: 0.35 * turned, l: mix(0.45, 1, turned), r: mix(0.95, 1, turned), shade: mix(0.55, LIGHT.shade, turned) });
    else personS(ctx, 0, 502 * unit, high, { ...WHO.you, t, arms: 'carry', hold: 1 - s2(lin(0.1, 0.4, u)), nod: -bow, l: 0.45, r: 0.95, shade: 0.55 });
    if (off <= 0) scaled(ctx, 12 * unit, -420 * unit, unit, (c) => nightcap(c, posture.swing), 0.012 * Math.sin(t * 0.8) + 0.2 * bow);
  });
  const quiltOver = u < 0.33;
  if (stone < 1) bedBehind(ctx, S, at);
  if (quiltOver) body();
  if (stone < 1) bedFront(ctx, S, at);
  if (u < 0.1) withAlpha(ctx, 1 - u / 0.1, () => inBed(() => scaled(ctx, 0, 502 * unit, unit, (c) => HAND.forEach(([x, y, turn]) => handShape(c, WHO.you.look, x, y, turn, 1)))));
  withAlpha(ctx, stone, () => path(ctx, S, { from: 0, to: 0 }));
  if (stone > 0) yourShadow(ctx, S, s2(lin(0.6, 1, u)));
  if (turned === 1) you(ctx, S, t, { wind: lin(0.86, 1, u) });
  else if (!quiltOver) body();
  if (off > 0) {
    const start = [place[0] + 0.02, place[1] + 0.42 * TALL, place[2]];
    const [x, y, z] = [mix(start[0], CAP.x, off), mix(start[1], CAP.y, off) + 1.15 * 4 * off * (1 - off) * 0.42, mix(start[2], CAP.z, off)];
    scaled(ctx, ...spot(S, x, y, z), (TALL * size(S, x, z)) / 1000, (c) => nightcap(c, 0.5 + 0.5 * Math.sin(Math.PI * off)), mix(0, CAP.turn, s2(off)));
  }
}

/** start = the second at which it begins · meadow, path = the seconds of the two rows, see scenes/hook.mjs */
export function toThePath(ctx, u, t, { start, meadow, path: when }) {
  const S = eye(between(VIEW.far, VIEW.path, q4(u)));
  const { apex, turned } = counting(meadow);
  sky(ctx, S);
  // ── every golden sheep flies off and is a star
  const swell = lin(0.06, 0.98, u);
  const planet = swelling(S, swell, rising(t, when));
  const leaving = memo('path leaving', () => new Map([...inTheSky(eye(VIEW.far), 0).map(({ number }) => number), ...STAY].map((number, i) => [number, i])));
  /** Star i on its way from (x, y): how far it is, where, and how much of the sheep is left */
  const becoming = (i, x, y) => {
    const late = 0.3 * ((i * 0.618) % 1);
    const gone = s2(lin(late, 0.55 + late, u));
    const [sx, sy] = starAt(S, i);
    const [px, py] = roundThe(planet, mix(x, sx, gone), mix(y, sy, gone));
    drawStar(ctx, i, t, px, py, s2(lin(0.5, 0.95, gone)));
    return { gone, px, py, left: Math.max(0.03, (1 - gone) ** 1.3) };
  };
  STARS.forEach((_, i) => i >= leaving.size && drawStar(ctx, i, t, ...starAt(S, i), s2(lin(0.3, 0.8, u))));
  moonToScan(ctx, S, swell, planetNow(t, when));
  const flock = inTheSky(S, t).filter(({ number }) => leaving.has(number)).map(({ number, px, py, k }) => ({ number, k, ...becoming(leaving.get(number), px, py) }));
  const seen = new Set(flock.map(({ number }) => number));
  for (const [number, i] of leaving) if (!seen.has(number) && !STAY.includes(number)) drawStar(ctx, i, t, ...starAt(S, i), s2(lin(0.5, 1, u))); // the camera has lost its sheep
  hill(ctx, S, { warm: 1 - s2(lin(0, 0.5, u)) });
  mist(ctx, S, t, s2(lin(0.45, 1, u)));
  shadows(ctx, S, { a: 1 - s2(lin(0, 0.4, u)) });
  for (const { number, k, gone, px, py, left } of flock) {
    if (gone >= 0.985) continue;
    glow(ctx, px, py, 1.3 * k * left + 5 * gone, 0.75 * (1 - lin(0.8, 0.98, gone)));
    smallSheep(ctx, number, 'gold', px, py, k * left);
  }
  tufts(ctx, S, t, { near: S.d + NEAR });
  // ── the fence is the path
  fence(ctx, S, { up: (i) => (turnOf(i, u) > 0 ? 0 : 1), rails: 1 - s2(lin(0, 0.2, u)) });
  for (let i = SLATS; i > 0; i--) if (turnOf(i, u) > 0) slatToSlab(ctx, S, i, turnOf(i, u));
  // ── the ones that stay in the air become stars too, the others run off
  for (const number of apex.map((second, i) => i + 1).filter((one) => STAY.includes(one))) {
    const now = whereIs(S, t, number, apex[number - 1]);
    const { gone, px, py, left } = becoming(leaving.get(number), now.x, now.y);
    if (gone >= 0.985) continue;
    scaled(ctx, px, py, left, (c) => {
      c.translate(-now.x, -now.y);
      counted(c, S, t, number, apex[number - 1], { turned: Math.min(turned[number - 1], start + 0.3) });
    });
  }
  apex.forEach((second, i) => {
    if (!STAY.includes(i + 1)) counted(ctx, S, t, i + 1, second);
  });
  getUp(ctx, S, u, t, following(t, apex));
  tufts(ctx, S, t, { near: mix(0.6, 0.75, u), far: S.d + NEAR, grown: (px, py, away) => mix(1, s2(lin(0.75, 1.7, away)), clamp(u * 5)) });
}
