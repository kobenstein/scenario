// The pictures of the hook, rows H.01 to H.13. scenes/hook.mjs says when what happens, here is what it looks like.
//   roof(ctx, t, { gold })      row H.01, and once more in 4.30 with nothing new but the fine line in the oval. t = seconds since the picture began
import {
  art, canvas, castShadow, clamp, flatLook, form, H, halo, kf, layer, lin, memo, mix, mixHex, orbitStage, osc, P, personF, personS, plate, prng, q4, rgba, s2, sh, soft, type, W, widthOf, withUnit, words, zoomTo,
} from '../../../../bausatz/index.mjs';
import { BEHIND, behindCouch, BOX, boxOnScreen, clipboard, doctor, page, PAGE_RATIO, SEAT } from './clinic.mjs';
import { mist } from './hook_mist.mjs';
import { AMBER, GOLD, WHO } from './look.mjs';
import { BASE, LETTERS } from './parking.mjs';
import { stone } from './path.mjs';
import { FILM_LIGHT, ovalPts, RATIO, scan, SHEET } from './scan.mjs';
import { light, star, starPts } from './star.mjs';

/** The place number of the hook, in the stone of the path: x, y = the middle of its foot */
export const numbers = { 30: (ctx, x, y, h) => stone(ctx, '30', x, y, h, { crack: 1 }) };

/** Draws s times as big, with the point `from` moved to the point `to`. The grain keeps its size. */
export function zoomed(ctx, s, from, to, draw) {
  withUnit(s, () => {
    ctx.save();
    ctx.translate(...to);
    ctx.scale(s, s);
    ctx.translate(-from[0], -from[1]);
    draw(ctx);
    ctx.restore();
  });
}

// ── H.01 · the roof: thirty things, and the one in the middle is missing ──
const PAD = 100; // backgrounds reach this far beyond the frame, for the camera
/** Where the star hangs, and how wide the oval in its middle is */
export const STAR = { x: 960, y: 550, r: 318, w: 238 };
const SHORE = 812; // far edge of the water
const ROOF = 872; // far edge of the roof
const YOU = { x: 960, y: 897, h: 172 };

const nightSky = () => memo('roof sky', () => plate(W + 2 * PAD, H + 2 * PAD, (px, py) => {
  const [x, y] = [px - PAD, py - PAD];
  const beam = [[-380, 150, 0.09], [240, 90, 0.07], [560, 210, 0.1], [1130, 120, 0.06]].reduce((sum, [from, wide, strength]) => {
    const across = (x * 0.86 + y * 0.5 - 620 - from) / wide;
    return sum + strength * Math.exp(-(across ** 2)) * clamp(1.15 - y / 900);
  }, 0);
  const shine = 0.22 * Math.exp(-((Math.hypot(x - STAR.x, (y - STAR.y) * 1.1) / 420) ** 2));
  return 0.21 + 0.62 * clamp(y / SHORE) ** 1.9 + 1.25 * beam + shine;
}, [[0, '#050820'], [0.22, '#0a1040'], [0.5, '#17236c'], [0.75, '#26358f'], [1, '#4a5fc6']], { grain: 0.24, seed: 3 }));

const smallStars = () => art('roof stars', W + 2 * PAD, SHORE, (c) => {
  const random = prng(29);
  for (let i = 0; i < 190; i++) {
    const [x, y, big] = [random() * (W + 2 * PAD), random() ** 1.3 * SHORE, random()];
    c.fillStyle = rgba('#b9c8ff', mix(0.18, 0.75, big ** 2));
    c.beginPath();
    c.arc(x, y, mix(0.8, 2.1, big ** 3), 0, 7);
    c.fill();
  }
});

/** Two rows of houses along the shore, low in the middle and higher towards both sides. Their inner sides catch the light of the star. */
const town = (near) => art(`roof town ${near}`, W + 2 * PAD, 340, (c) => {
  const random = prng(near ? 17 : 5);
  const base = 340;
  for (let x = -20; x < W + 2 * PAD;) {
    const wide = mix(near ? 46 : 30, near ? 104 : 70, random());
    const away = Math.abs(x + wide / 2 - PAD - W / 2) / (W / 2);
    const high = (near ? mix(8, 215, clamp((away - 0.3) / 0.7) ** 1.35) : mix(30, 175, away ** 1.2)) * mix(0.62, 1.12, random());
    const left = x + wide / 2 < PAD + W / 2;
    const top = base - high;
    const roofs = random();
    const outline = roofs < 0.16 ? [[x, base], [x, top + 12], [x + wide / 2, top - 16], [x + wide, top + 12], [x + wide, base]] : roofs < 0.3 ? [[x, base], [x, top + 14], [x + wide * 0.3, top + 14], [x + wide * 0.3, top], [x + wide, top], [x + wide, base]] : [[x, base], [x, top], [x + wide, top], [x + wide, base]];
    const [inner, outer] = left ? [x + wide, x] : [x, x + wide];
    form(c, outline, near ? '#0a0f38' : '#17205f', sh(inner, 0, mix(inner, outer, 0.42), 0, near ? '#4a4a86' : '#3a4a9c', near ? 0.75 : 0.6));
    if (near && roofs > 0.86) form(c, [[x + wide / 2 - 1.5, top], [x + wide / 2 + 1.5, top], [x + wide / 2 + 1, top - 34], [x + wide / 2 - 1, top - 34]], '#0a0f38');
    for (let wy = top + 14; wy < base - 12; wy += near ? 17 : 15) {
      for (let wx = x + 9; wx < x + wide - 11; wx += near ? 14 : 12) {
        if (random() > (near ? 0.2 : 0.13)) continue;
        form(c, [[wx, wy], [wx + 5.5, wy], [wx + 5.5, wy + 8], [wx, wy + 8]], mixHex(AMBER.base, '#ffe0a8', random()));
      }
    }
    x += wide + (random() < 0.12 ? 12 : 0);
  }
});

const roofFloor = () => memo('roof floor', () => plate(W + 2 * PAD, H + PAD - ROOF, (px, py) => {
  const [x, y] = [px - PAD, py + ROOF];
  const away = Math.hypot((x - YOU.x) / 1.5, (y - YOU.y - 20) * 2.1);
  return 0.08 + 0.72 * Math.exp(-((away / 300) ** 1.25));
}, [[0, '#070a26'], [0.3, '#121a52'], [0.62, '#4b426f'], [1, '#d9a94e']], { grain: 0.34, seed: 7 }));

/** The star in the water: short level strokes that drift, dense below the lights */
function reflection(ctx, t, on) {
  const strokes = memo('roof reflection', () => {
    const random = prng(301);
    const lights = starPts(STAR.x, STAR.y, STAR.r);
    return Array.from({ length: 92 }, (_, i) => {
      const { x, size } = lights[i % lights.length];
      return { x: x + (random() - 0.5) * 34, y: mix(SHORE + 4, ROOF - 3, random() ** 0.8), wide: mix(10, 46, random()) * (0.6 + size * 0.6), phase: random() * 6, tone: random() };
    });
  });
  for (const { x, y, wide, phase, tone } of strokes) {
    const now = wide * (0.62 + 0.38 * Math.sin(t * 1.7 + phase));
    const high = mix(1.4, 3, (y - SHORE) / (ROOF - SHORE));
    form(ctx, (c) => c.ellipse(x + 5 * Math.sin(t * 0.9 + phase), y, now, high, 0, 0, 7), rgba(tone < 0.3 ? GOLD.light : GOLD.base, on * mix(0.25, 0.75, tone)));
  }
}

/** The rest of the water glitters blue, from shore to shore */
function glitter(ctx, t) {
  const waves = memo('roof glitter', () => {
    const random = prng(77);
    return Array.from({ length: 150 }, () => ({ x: mix(-PAD, W + PAD, random()), y: mix(SHORE + 5, ROOF - 3, random()), wide: mix(16, 74, random()), phase: random() * 7, pace: mix(1.1, 2.3, random()) }));
  });
  for (const { x, y, wide, phase, pace } of waves) {
    const crest = Math.sin(t * pace + phase);
    if (crest > 0.05) form(ctx, (c) => c.ellipse(x + 9 * Math.sin(t * 0.8 + phase), y, wide * crest, mix(1.2, 2.6, (y - SHORE) / (ROOF - SHORE)), 0, 0, 7), rgba('#6f86e2', 0.6 * crest));
  }
}

const roofStage = orbitStage({ px: [YOU.x, YOU.y], k: YOU.h / 1.75, tilt: 0.3 });

/** Where the camera is after push 0..1 of its walk towards the star, as `fly` of roof(): the upper tip of the star keeps its distance to the title */
export const closer = (push) => {
  const s = 1 + 0.12 * push;
  return { s, x: STAR.x, y: STAR.y - STAR.r + STAR.r * s ** 1.35 };
};

/** The thirtieth light catches like an old tube: [seconds, how bright], and at DIES it is over */
const DIES = 0.86;
const FLICKER = [[0, 0], [0.12, 1, s2], [0.32, 0.92, s2], [0.4, 0.22, s2], [0.5, 1, s2], [0.68, 0.8, s2], [DIES, 0, s2]];

/** Half width and half height of the empty place in the star, a little larger than the oval */
const EDGE = [STAR.w / 2 + 9, (STAR.w * RATIO) / 2 + 9];
/** Thirty sparks, three from every line of the star: they bounce off the edge of the oval and fall into the water behind you. since = seconds since they got there */
function sparks(ctx, since) {
  if (since <= 0 || since > 2.6) return;
  const list = memo('roof sparks', () => {
    const random = prng(43);
    return starPts(STAR.x, STAR.y, STAR.r).filter(({ size }) => size >= 0.72).flatMap(({ x, y }) => {
      const [dx, dy] = [x - STAR.x, y - STAR.y];
      const share = 1 / Math.hypot(dx / EDGE[0], dy / EDGE[1]);
      const far = Math.hypot(dx, dy);
      return [0, 1, 2].map(() => {
        const out = mix(50, 170, random());
        return { x: STAR.x + dx * share, y: STAR.y + dy * share, vx: (dx / far) * out + mix(-70, 70, random()), vy: (dy / far) * out - mix(20, 120, random()), wait: 0.2 * random(), big: mix(2.6, 4.8, random()), low: mix(804, 850, random()) };
      });
    });
  });
  const G = 560;
  ctx.save();
  ctx.lineCap = 'round';
  for (const { x, y, vx, vy, wait, big, low } of list) {
    const now = since - wait;
    if (now <= 0) continue;
    const lands = (-vy + Math.sqrt(vy ** 2 + 2 * G * (low - y))) / G;
    if (now < lands) {
      const [px, py] = [x + vx * now, y + vy * now + (G * now ** 2) / 2];
      const tail = Math.min(now, 0.07);
      const on = s2(now / 0.07) * mix(1, 0.7, now / lands);
      halo(ctx, px, py, big * 7, GOLD.base, 0.6 * on, { grain: 0 });
      ctx.strokeStyle = rgba(GOLD.core, on);
      ctx.lineWidth = big;
      ctx.beginPath();
      ctx.moveTo(px - vx * tail, py - (vy + G * now) * tail);
      ctx.lineTo(px, py);
      ctx.stroke();
      continue;
    }
    const ring = (now - lands) / 0.55; // and a ring of light where it went into the water
    if (ring >= 1) continue;
    ctx.strokeStyle = rgba(GOLD.light, 0.85 * (1 - ring));
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(x + vx * lands, low, mix(4, 44, ring), mix(1, 6, ring), 0, 0, 7);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * t      seconds since the picture began. At 0 everything is already there
 * gold   0..1 the fine line round the spot. Only row 4.30 uses it
 * count  second at which the 29 lights flare up one after the other, and the glints run inwards and stop at the edge of the oval
 * list   the words of the second line as words() wants them, null = without
 * cam    camera like layer() · title 0..1
 * push   0..1 the camera walks up to you and the star, below the title, which stays where it is
 * miss   second at which the glints reach the oval, find nothing there to light, and fall into the water as sparks. null = they only go out
 * tries  second at which the thirtieth light in the middle catches for once: it flares up, flickers and goes out, and the others stay dim until count. null = it does not try
 * fly    { s, x, y } the camera on its way into the oval, which has grown s times and has its middle at x, y. Near things grow faster than far ones
 */
export function roof(ctx, t, { gold = 0, count = 2.1, list = null, cam = { x: 0, y: 0, z: 1 }, title = 1, push = 0, miss = null, tries = null, fly = closer(push) } = {}) {
  const flicker = tries === null ? 0 : kf(t - tries, FLICKER);
  const dim = tries === null ? 0 : s2(lin(DIES - 0.06, DIES + 0.16, t - tries)); // the whole star sinks with it …
  const back = (i) => s2(lin(0, 0.14, t - count - i * 0.046)); // … until every light is counted
  const sunk = dim * (1 - (back(0) + back(14) + back(28)) / 3);
  const at = (depth, power, draw) => layer(ctx, cam, depth, (c) => zoomed(c, fly.s ** power, [STAR.x, STAR.y], [fly.x, fly.y], draw));
  at(0.35, 0.25, (c) => {
    c.drawImage(nightSky(), -PAD, -PAD);
    c.drawImage(smallStars(), -PAD, -PAD * 0.5);
  });
  at(0.62, 0.6, (c) => {
    c.drawImage(town(false), -PAD, SHORE - 340);
    c.drawImage(town(true), -PAD, SHORE - 336);
    form(c, [[-PAD, SHORE], [W + PAD, SHORE], [W + PAD, H + PAD], [-PAD, H + PAD]], '#0c1450', sh(0, SHORE - 2, 0, SHORE + 40, '#2c3f9e', 0.8), sh(0, H, 0, ROOF - 20, '#060a28', 0.95));
    halo(c, STAR.x, SHORE + 20, 640, GOLD.base, 0.34 * (1 - 0.5 * sunk + 0.5 * flicker), { flat: 0.09, grain: 0 });
    glitter(c, t);
    reflection(c, t, 0.9 * (1 - 0.5 * sunk));
    mist(c, W / 2, SHORE - 34, t - 3.5, { layers: [[0, 0.8, 34], [26, 0.7, -27]] });
  });

  // ── the star, and the pale oval where its biggest light belongs ──
  at(0.8, 1.35, (c) => {
    const failed = miss === null || t < miss ? 0 : s2((t - miss) / 0.16) * Math.exp(-(t - miss) * 0.95); // the whole star sinks when the middle stays dark
    halo(c, STAR.x, STAR.y, 560, GOLD.base, (0.26 + osc(t, 0.12, 0, 3.4)) * (1 - 0.7 * failed) * (1 - 0.7 * sunk) + 0.16 * flicker, { grain: 0 });
    const wave = (i) => {
      const since = t - count - i * 0.046;
      return since <= 0 ? 0 : Math.exp(-since * 3.4) * s2(since / 0.09);
    };
    const first = tries !== null && t < count; // the glints of the first try reach the oval just when the light catches
    const run = first ? lin(tries - 0.6, tries + 0.34, t) : miss === null ? lin(count + 1.4, count + 2.4, t) || lin(count + 3.9, count + 4.9, t) : lin(miss - 0.74, miss + 0.41, t);
    star(c, STAR.x, STAR.y, STAR.r, { t, on: (i) => (0.9 + 1.9 * wave(i)) * (1 - 0.5 * failed) * (1 - 0.62 * dim * (1 - back(i))), gap: EDGE, run, bold: miss === null ? 1 : 2.4, size: 1.08 });
    if (miss !== null) sparks(c, t - miss);
    if (list) sayings(c, t, list);
  });
  if (title > 0) {
    const near = closer(push);
    layer(ctx, cam, 0.8, (c) => zoomed(c, (fly.s / near.s) ** 1.35, [near.x, near.y], [fly.x, fly.y], (q) => headline(q, t, title, count)));
  }
  at(0.8, 1, (c) => {
    scan(c, STAR.x, STAR.y, STAR.w, { gold, lit: 0.94, glow: 0.32 });
    if (flicker > 0) light(c, STAR.x, STAR.y, 112 * mix(0.75, 1, flicker), flicker, 0.9, 0.05 * Math.sin(t * 5)); // the thirtieth, larger than all the others
  });

  // ── you, the roof, and the dark things close to the lens ──
  if (fly.s > 2.4) return;
  at(1, 1.35, (c) => {
    c.save();
    c.beginPath();
    c.moveTo(330, ROOF);
    c.lineTo(1590, ROOF);
    c.lineTo(W + PAD, H - 28);
    c.lineTo(W + PAD, H + PAD);
    c.lineTo(-PAD, H + PAD);
    c.lineTo(-PAD, H - 28);
    c.closePath();
    c.clip();
    c.drawImage(roofFloor(), -PAD, ROOF);
    c.strokeStyle = rgba('#060922', 0.55);
    c.lineWidth = 3;
    for (let k = -7; k <= 7; k++) { // seams of the roof run towards us
      c.beginPath();
      c.moveTo(960 + k * 128, ROOF);
      c.lineTo(960 + k * 430, H + PAD);
      c.stroke();
    }
    c.restore();
    form(c, [[318, ROOF - 9], [1602, ROOF - 9], [1590, ROOF + 7], [330, ROOF + 7]], '#141b57', sh(0, ROOF - 12, 0, ROOF + 4, GOLD.light, 0.75));
    castShadow(c, roofStage, 0, 0, { tip: [YOU.x + 46, H + 120], col: '#050720', a: 0.9, fig: (q) => personF(q, 0, 0, 1000, { t, look: flatLook('#050720'), back: 1, hood: 0, wind: 0.2 }) });
    personF(c, YOU.x, YOU.y, YOU.h, { ...WHO.you, t, back: 1, nod: 0.75, away: 1, wind: 0.22 + osc(t, 0.16, 1, 1.4), l: 1, r: 1, shade: 0.7 });
  });
  at(1.7, 1.8, (c) => c.drawImage(nearRoof(), -240, 700, W + 480, 520));
}

/** Out of focus in front of the lens: a chimney on the left, pipes and an aerial on the right */
const nearRoof = () => soft('near roof', W + 480, 520, (c) => {
  form(c, [[60, 190], [330, 190], [330, 520], [60, 520]], '#04061c', sh(334, 0, 270, 0, '#6d5a3c', 0.7));
  form(c, [[40, 160], [350, 160], [350, 200], [40, 200]], '#060924', sh(0, 156, 0, 190, '#8a7142', 0.6));
  form(c, [[2090, 250], [2300, 250], [2300, 520], [2090, 520]], '#04061c', sh(2086, 0, 2150, 0, '#6d5a3c', 0.7));
  form(c, [[2170, 20], [2182, 20], [2182, 260], [2170, 260]], '#04061c');
  for (const [y, wide] of [[44, 130], [78, 100], [112, 72]]) form(c, [[2176 - wide, y], [2176 + wide, y], [2176 + wide, y + 7], [2176 - wide, y + 7]], '#04061c');
}, 14);

const TITLE = { size: 206, y: 200 };
/** 30 AI BREAKTHROUGHS across the sky, the number in gold. A glint crosses the number when it is said. */
function headline(ctx, t, a, count) {
  const style = { size: TITLE.size };
  const parts = [['30', GOLD.base], [' AI BREAKTHROUGHS', P.cream]];
  const wide = parts.map(([text]) => widthOf(ctx, text, style));
  let x = W / 2 - (wide[0] + wide[1]) / 2;
  const flare = Math.exp(-Math.max(0, t - count) * 1.6) * s2(lin(count - 0.12, count + 0.12, t));
  halo(ctx, x + wide[0] / 2, TITLE.y - 66, 330, GOLD.base, a * (0.3 + 0.5 * flare), { flat: 0.7, grain: 0.12 });
  parts.forEach(([text, colour], i) => {
    type(ctx, text, x, TITLE.y, { ...style, color: i ? colour : mixHex('#ffd44e', GOLD.light, 0.2 + 0.75 * flare), a });
    x += wide[i];
  });
}

/** The second line runs through the star, and the oval stands in its middle: YOU CAN'T SEE (oval) THIS ONE YET */
function sayings(ctx, t, list) {
  const style = { size: 84 };
  const y = STAR.y + 100;
  words(ctx, t, list.slice(0, 3), STAR.x - 186, y, { ...style, align: 'right' });
  words(ctx, t, list.slice(3), STAR.x + 186, y, style);
}

// ── H.02 · the window: a scan as high as a house, and the slice that slides out of you ──
/** The oval when the picture begins, and the two of them side by side at the end */
export const BIG = { x: 690, y: 478, w: 1180 };
export const PAIR = [{ x: 478, y: 392, w: 744 }, { x: 1442, y: 392, w: 744 }];
const FLOOR = 446; // the wall ends this far below the middle of the first oval, at the size of BIG

const darkWall = () => memo('window wall', () => plate(W, H, (x, y) => 0.2 + 0.5 * Math.exp(-((Math.hypot(x - 860, (y - 430) * 1.2) / 950) ** 2)), [[0, '#050820'], [0.45, '#0a1040'], [1, '#1c2a78']], { grain: 0.26, seed: 12 }));

/** One oval as a lit window: its light on the wall, and its mirror image on the polished floor. bare = everything but the oval itself */
function litWindow(ctx, { x, y, w }, base, { bare = false, ...options }, strength = 1) {
  halo(ctx, x, y, w * 0.86, FILM_LIGHT, 0.36 * strength, { flat: 0.86, grain: 0 });
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, base, W, H - base);
  ctx.clip();
  halo(ctx, x, base + w * 0.05, w * 0.72, FILM_LIGHT, 0.5 * strength, { flat: 0.3, grain: 0.1 });
  ctx.globalAlpha *= 0.3 * strength;
  ctx.translate(0, 2 * base + w * 0.012);
  ctx.scale(1, -1);
  scan(ctx, x, y, w, options);
  ctx.restore();
  form(ctx, [[x - w * 0.62, base], [x + w * 0.62, base], [x + w * 0.62, H], [x - w * 0.62, H]], null, sh(0, base + w * 0.52, 0, base - 10, '#070a28', 0.95));
  if (!bare) scan(ctx, x, y, w, options);
}

/**
 * pull   0..1 the camera draws back from the one oval until there is room for two
 * out    0..1 the slice slides out of your side · rise 0..1 it tips up, grows and becomes the second oval · land = seconds since it stands
 * label  0..1 the word ILLUSTRATION · said = seconds since YOURS was written · bare = without the first oval, for the flight into it
 */
export function lookAtScan(ctx, t, { pull = 0, out = 0, rise = 0, land = -1, label = 1, said = -1, bare = false } = {}) {
  const wall = zoomTo({ s: 1, x: BIG.x, y: BIG.y }, { s: PAIR[0].w / BIG.w, x: PAIR[0].x, y: PAIR[0].y }, pull);
  const first = { x: wall.x, y: wall.y, w: BIG.w * wall.s };
  const second = { x: wall.x + ((PAIR[1].x - PAIR[0].x) * BIG.w * wall.s) / PAIR[0].w, y: wall.y, w: first.w };
  const base = wall.y + FLOOR * wall.s;
  ctx.drawImage(darkWall(), 0, 0, W, H);
  // joints between the slabs of the wall: they show how far the camera moves
  ctx.strokeStyle = rgba('#050820', 0.5);
  ctx.lineWidth = 3 * wall.s;
  for (let k = -3; k < 9; k++) {
    ctx.beginPath();
    ctx.moveTo(wall.x + (k * 390 - 230) * wall.s, 0);
    ctx.lineTo(wall.x + (k * 390 - 230) * wall.s, base);
    ctx.stroke();
  }
  form(ctx, [[0, base], [W, base], [W, H], [0, H]], '#080c2e', sh(0, base, 0, base + 46, '#26346f', 0.6));
  const shine = 1 + osc(t, 0.03, 0, 3);
  litWindow(ctx, first, base, { bare }, shine);
  const arrived = land >= 0;
  const landing = s2(lin(0.55, 1, rise)); // its light is on the wall and on the floor before it stands
  if (arrived) litWindow(ctx, second, base, { yours: true }, shine * (1 + 0.5 * Math.exp(-land * 5)));
  else if (landing > 0) litWindow(ctx, second, base, { yours: true, bare: true }, shine * 1.5 * landing);

  const you = { x: mix(1486, 960, pull), y: mix(1000, 897, pull), h: mix(262, 196, pull) };
  const S = orbitStage({ px: [you.x, you.y], k: you.h / 1.75, tilt: 0.3 });
  const tip = [you.x + mix(300, 40, pull * (0.35 + 0.65 * rise)), you.y + mix(170, 230, pull)];
  castShadow(ctx, S, 0, 0, { tip, light: [-3, 3.75, 5], col: '#040617', a: 0.85, fig: (q) => personF(q, 0, 0, 1000, { t, look: flatLook('#040617'), back: 1 }) });
  personF(ctx, you.x, you.y, you.h, {
    ...WHO.you, t, back: 1, nod: mix(0.7, 0.35, pull), turn: mix(-0.5, 0.7, Math.min(1, out * 1.4)) * (1 - 0.55 * s2(land / 0.8)), l: 1, r: 0.35 + 0.65 * Math.max(out * 0.6, rise), shade: 0.75,
  });

  if (out > 0 && !arrived) slice(ctx, you, second, out, rise);
  if (label > 0) {
    const at = [mix(1322, 930, pull), mix(866, 664, pull)];
    type(ctx, 'ILLUSTRATION', ...at, { size: 27, font: 'sans', weight: 600, sp: 4.6, align: 'right', color: '#93a0c4', a: label });
  }
  yours(ctx, said);
}
const yours = (ctx, since, a = 1) => words(ctx, since, [{ w: 'YOURS', t: 0 }], PAIR[1].x, 822, { size: 128, align: 'center', a });

/** Your own scan on its way out: first a bright disc at your side, like a drawer pulled out of a cabinet, then it tips up and grows */
function slice(ctx, you, goal, out, rise) {
  const belly = [you.x, you.y - you.h * 0.47];
  const small = you.h * 0.62;
  const up = q4(rise);
  const start = [belly[0] + small * 0.72 * out, belly[1]];
  const swing = Math.sin(Math.PI * up);
  const [x, y] = [mix(start[0], goal.x, up) + 30 * swing, mix(start[1], goal.y, up) - 120 * swing];
  const w = Math.exp(mix(Math.log(small), Math.log(goal.w), up));
  const flat = mix(0.3, 1, s2(lin(0.05, 0.85, rise)));
  const thick = w * 0.075 * (1 - flat);
  halo(ctx, x, y, w * 1.05, FILM_LIGHT, 0.95 * out * (1 - s2(lin(0.55, 1, rise))), { flat: Math.max(0.5, flat), grain: 0.12 });
  ctx.save();
  if (rise <= 0) { // what is still inside you stays hidden behind the coat
    ctx.beginPath();
    ctx.rect(you.x + you.h * 0.135, 0, W, H);
    ctx.clip();
  }
  ctx.translate(x, y);
  ctx.scale(1, flat);
  for (let k = 4; k > 0 && thick > 0.6; k--) form(ctx, ovalPts(0, (thick * k) / 4 / flat, w, 80), mixHex('#7d879c', '#dfe7f5', (4 - k) / 4));
  scan(ctx, 0, 0, w, { yours: true });
  form(ctx, ovalPts(0, 0, w, 80), rgba('#f4f8ff', 0.42 * (1 - s2(rise * 1.5)))); // so close to the lamp in you it is almost white
  ctx.restore();
  if (rise > 0) return;
  halo(ctx, you.x + you.h * 0.14, belly[1], you.h * 0.3, '#eef4ff', Math.sin(Math.PI * Math.min(1, out * 1.02)), { flat: 0.5, grain: 0 });
}

// ── H.03 · the exam room: a page where her face would be ──
const HER = { x: 330, y: 1478, h: 1360 };
const PAGE = { x: HER.x + 0.004 * HER.h, y: HER.y - 0.955 * HER.h + 0.215 * HER.h * (PAGE_RATIO / 2), w: 0.215 * HER.h };
/** Middle and width of her page on screen. push as in exam() */
const pageAt = (push) => ({ x: mix(PAGE.x, 384, push), y: mix(PAGE.y, 392, push), w: PAGE.w * (1 + 0.42 * push) });

/**
 * on      0..1 the light box · push 0..1 the camera comes closer to her page, and she moves faster than the room
 * rustle  0..1 how much the paper moves under your hands · settle 0..1 the lines on the page stop and are a word: NORMAL
 * read    false = the page has gone and she has a face again
 */
export function exam(ctx, t, { on = 1, push = 0, rustle = 0, settle = 0, read = true } = {}) {
  zoomed(ctx, 1 + 0.2 * push, [700, 330], [mix(700, 712, push), mix(330, 348, push)], (c) => {
    behindCouch(c, t, { on, rustle });
    const [x, y] = BEHIND.pt(...SEAT);
    const h = 1.72 * BEHIND.k(SEAT[2]);
    personS(c, x, y + 0.265 * h, h, { ...WHO.you, t, sit: 1, amp: 0.2, ph: t * 0.55, flip: true, l: on, r: 0.1, nod: 0.25 * osc(t, 0.5, 0, 0.8), shade: 0.8 });
  });
  const { x, y, w } = pageAt(push);
  zoomed(ctx, w / PAGE.w, [PAGE.x, PAGE.y], [x, y], (c) => doctor(c, HER.x, HER.y, HER.h, { t, r: on, arms: 'carry', load: clipboard, loadW: 236, sheet: read ? { settle } : null }));
}

/**
 * H.02 ⇒ H.03: we draw back, and the dark wall with its two windows turns out to be two films on a light box. Its lamp flickers and the room is there.
 * still = (ctx, more) => paints the last picture of H.02, more = options of lookAtScan() on top of its own
 */
export function toTheClinic(ctx, u, t, still) {
  const box = boxOnScreen();
  const full = PAIR[0].w / (box.w * BOX.oval); // so big, the ovals in the box lie exactly on the two of H.02
  const { s, x, y } = zoomTo({ s: full, x: W / 2, y: PAIR[0].y }, { s: 1, x: box.x, y: box.y }, s2(u));
  const lamp = u > 0.74 ? 1 : u > 0.68 ? 0.55 : u > 0.62 ? 0.9 : u > 0.57 ? 0.15 : u > 0.52 ? 0.6 : 0;
  zoomed(ctx, s, [box.x, box.y], [x, y], (c) => exam(c, t, { on: lamp }));
  const gone = s2(lin(0.6, 0.86, u));
  if (gone >= 1) return;
  const picture = art('window pair', W, H, (c) => still(c, { said: -1 }));
  const cut = s2(lin(0, 0.34, u));
  const k = s / full;
  ctx.save();
  ctx.globalAlpha *= 1 - gone;
  PAIR.forEach((oval, i) => { // each half of the picture shrinks to the sheet that hangs in the box
    const [wide, high] = [oval.w * SHEET[0], oval.w * SHEET[1]];
    const [left, top, w, h] = [[(i * W) / 2, oval.x - wide / 2], [0, oval.y - high / 2], [W / 2, wide], [H, high]].map(([all, film]) => mix(all, film, cut));
    ctx.drawImage(picture, left, top, w, h, x + (left - W / 2) * k, y + (top - oval.y) * k, w * k, h * k);
  });
  ctx.restore();
  yours(ctx, 9, 1 - s2(lin(0, 0.22, u)));
}

// ── H.03 ⇒ H.04 · the page tips flat on the ground, and its word is road paint ──
const COVER = 2350; // so wide, the page fills the picture
const LYING = { x: W / 2, y: BASE - 0.35 * 500, w: 500 / 0.27 }; // here the word on the page is as big as the word on the road
const LENS = 2400;

const INK = '#26253a';
/** Page and word as two pictures. [half width, half height] of what they show in units of the page: 1000 = its width, 0 = its middle */
const LOOSE = { page: [600, 720], word: [560, 150] };
const loosePage = (from) => art('loose page', 1680, 2016, (c) => page(c, 840, 1008, 1400, { t: from, lines: 0, light: [0.8, -0.4] }));
const looseWord = () => art('loose word', 2632, 705, (c) => type(c, 'NORMAL', 1316, 352.5 + 94.5 * 2.35, { size: 270 * 2.35, align: 'center', color: INK }));

/** The page on screen, tipped about its level middle by tip radians: its upper edge falls away from us. Returns at(across, down) → point on screen, in units of the page */
function tipped(ctx, image, [half, high], { x, y, w, tip }) {
  const near = (v) => 1 / (1 - (v * w * Math.sin(tip)) / 1000 / LENS);
  const at = (across, v) => [x + (across * w * near(v)) / 1000, y + (v * w * Math.cos(tip) * near(v)) / 1000];
  const count = tip > 0.01 ? Math.ceil((high * w) / 5000) : 1;
  for (let i = 0; image && i < count; i++) {
    const [a, b] = [mix(-high, high, i / count), mix(-high, high, (i + 1) / count)];
    const [left] = at(-half, (a + b) / 2);
    ctx.drawImage(image, 0, (i / count) * image.height, image.width, image.height / count, left, at(0, a)[1], 2 * (x - left), at(0, b)[1] - at(0, a)[1] + (count > 1 ? 0.8 : 0));
  }
  return at;
}

/**
 * push = where the camera of H.03 has come to · from = second at which the page comes loose · lying = paints the parking lot as it is when the page has landed
 */
export function layDownThePage(ctx, u, t, { push, from, lying }) {
  if (u < 0.5) { // it comes loose, tips over and flies towards us until there is nothing but paper
    const start = pageAt(push);
    const a = s2(u / 0.5);
    const loose = lin(0, 0.06, u); // until then she still holds it
    exam(ctx, t, { push, settle: 1, read: loose < 1 });
    const place = { x: mix(start.x, W / 2, a), y: mix(start.y, 640, a) + 120 * Math.sin(Math.PI * a), w: Math.exp(mix(Math.log(start.w), Math.log(COVER), a)), tip: 0.95 * Math.sin(Math.PI * a) };
    const under = tipped(ctx, null, LOOSE.page, { ...place, x: place.x + 0.05 * place.w * a, y: place.y + 0.1 * place.w * a });
    form(ctx, [under(-500, -630), under(500, -630), under(500, 630), under(-500, 630)], rgba('#070c1c', 0.45 * Math.min(1, a * 6)));
    ctx.save();
    ctx.globalAlpha *= loose;
    tipped(ctx, loosePage(from), LOOSE.page, place);
    tipped(ctx, looseWord(), LOOSE.word, place);
    ctx.restore();
    return;
  }
  const b = q4(lin(0.5, 1, u));
  const [y, w] = [mix(640, LYING.y, b), mix(COVER, LYING.w, b)];
  const z = w / LYING.w;
  zoomed(ctx, z, [LYING.x, LYING.y], [LYING.x, y], (c) => c.drawImage(art('lot under the page', W, H, lying), 0, 0));
  const light = lin(0.52, 0.95, u);
  if (light >= 1) return;
  // The evening sun runs over the paper from the lower left. Where it has been, the paper is asphalt and the ink is paint
  const [dx, dy] = [0.84, -0.54];
  const front = mix(-560, 1560, light);
  const spot = (reach, side = 0) => [W / 2 + dx * (reach - 500) - side * dy * 1500, H / 2 + dy * (reach - 500) + side * dx * 1500];
  const [rest, c] = memo('rest of the paper', () => canvas(W, H));
  c.reset();
  sh(...spot(front + 100), ...spot(front - 130), '#000000')(c);
  c.globalCompositeOperation = 'source-in';
  const [paper, p] = memo('paper with its word', () => canvas(W, H));
  p.reset();
  tipped(p, loosePage(from), LOOSE.page, { x: LYING.x, y, w, tip: 0 });
  const apart = s2(lin(0.5, 0.68, u)); // on the road the letters stand a little wider
  let run = LYING.x - LETTERS.reduce((sum, letter) => sum + letter.w, 0) / 2;
  for (const { char, x, w: own } of LETTERS) {
    type(p, char, LYING.x + (mix(run, x, apart) - LYING.x) * z, y + 175 * z, { size: 500 * z, color: INK });
    run += own;
  }
  c.drawImage(paper, 0, 0);
  ctx.drawImage(rest, 0, 0);
  for (const side of [-1, 1]) form(ctx, [spot(front, -1), spot(front, 1), spot(front + side * 230, 1), spot(front + side * 230, -1)], null, sh(...spot(front), ...spot(front + side * 220), AMBER.light, 0.7));
}

/**
 * H.01 ⇒ H.02 in one flight: the oval grows and never stops, the lights fly past us, and behind the oval the wall closes from both sides like two doors.
 * u = progress · from = the options of roof() in H.01, its walk goes on while we take off · end = second at which the flight lands
 */
export function intoTheOval(ctx, u, t, { from, end }) {
  const start = closer(from.push ?? 0);
  const { s: w, x, y } = zoomTo({ s: STAR.w * start.s, x: start.x, y: start.y }, { s: BIG.w, x: BIG.x, y: BIG.y }, s2(u) ** 1.15);
  const shut = q4(lin(0.3, 0.96, u));
  if (shut < 1) roof(ctx, t, { ...from, fly: { s: w / STAR.w, x, y } });
  if (shut > 0) {
    if (shut < 1) form(ctx, [[0, 0], [W, 0], [W, H], [0, H]], rgba('#0b1148', 0.8 * shut)); // what is left between the doors goes dark
    const wall =art('window wall and you', W, H, (c) => lookAtScan(c, end, { bare: true }));
    const [left, right] = [BIG.x * shut, W - (W - BIG.x) * shut];
    for (const [from, wide, to, edge, way] of [[0, BIG.x, left - BIG.x, left, -1], [BIG.x, W - BIG.x, right, right, 1]]) {
      form(ctx, [[edge, 0], [edge - way * 90, 0], [edge - way * 90, H], [edge, H]], null, sh(edge, 0, edge - way * 90, 0, '#030516', 0.9 * (1 - shut) * s2(lin(0, 0.3, shut))));
      ctx.drawImage(wall, from, 0, wide, H, to, 0, wide, H);
      if (shut < 1) form(ctx, [[edge, 0], [edge + way * 150, 0], [edge + way * 150, H], [edge, H]], null, sh(edge, 0, edge + way * 150, 0, FILM_LIGHT, 0.7 * (1 - shut)));
    }
  }
  halo(ctx, x, y, w * 0.86, FILM_LIGHT, 0.36 * s2(lin(0, 0.24, u)) * (1 - shut), { flat: 0.86, grain: 0 });
  if (shut > 0) scan(ctx, x, y, w, { lit: mix(0.94, 1, lin(0.3, 1, u)) });
}
