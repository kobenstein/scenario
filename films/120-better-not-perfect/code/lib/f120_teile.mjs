// Film #120: the things every station of this film shares. Everybody draws them with these functions, so a door post stays the same door post.
//   WHO                    everybody's clothes, skin and hair
//   holz pfosten strich    raw honey-coloured wood, the door post, pencil marks
//   perle                  the perfect world: a pearl without a seam
//   anlage LOCH            the round intercom, the voice of the machine
//   FLUR flur              the hall: floor, stairs, front door, post, intercom
//   kindF kindS            children (the bausatz has only grown-ups)
//   schuh senkel loeffel matte zettel
import {
  art, at, blob, circlePts, clamp, dress, form, H, halo, limb, lin, memo, mix, mixHex, orb, orbIn, osc, P, plate, prng, rgba, s2, scaled, sh, spline, type, W,
} from '../../../../bausatz/index.mjs';

export const NACHT = '#0b1238'; // the plain ground on which a station hands over to the next one
export const WARM = '#ffd58a';
export const HOLZ = ['#c98b4a', '#ffe0a2', '#6b3a20'];

// ── who is who ──
export const COAT = {
  flieder: ['#8d78b8', '#f0ddff', '#463564'],
  orange: ['#e5702d', '#ffcfa0', '#783516'],
  moos: ['#56683a', '#ffe0a0', '#242f1f'],
  pflaume: ['#4a2d63', '#ffd39a', '#1f1338'],
  captain: ['#1a2350', '#ffd67a', '#0a0f2e'],
  schiefer: ['#3f5678', '#ffdf9c', '#18223f'],
  flasche: ['#1f5a4c', '#ffe0a0', '#0b2a2a'],
  schlaf: ['#9ec3e6', '#f4fbff', '#4c6c9a'],
};
/** WHO.you.look, .hair, .short → personF(ctx, x, y, h, { ...WHO.you, … }) */
export const WHO = {
  you: { look: dress('yellow', 'tan'), hair: 'short' },
  old: { look: dress('yellow', 'tan', { hair: '#e9e6f2' }), hair: 'short', short: 1 }, // fifty years on, a cardigan, straight as a candle
  daughter: { look: dress(COAT.flieder, 'tan', { hair: '#3a2230' }), hair: 'bob' },
  girl: { look: dress(COAT.orange, 'brown', { hair: '#2a1622' }), hair: 'curl' },
  father: { look: dress(COAT.moos, 'brown', { hair: '#2a1622' }), hair: 'curl', short: 1 },
  woman1926: { look: dress(COAT.pflaume, 'light', { hair: '#5a3524' }), hair: 'bun' },
  captain: { look: dress(COAT.captain, 'light', { hair: '#a7abc4' }), hair: 'short', short: 1 },
  engineer: { look: dress(COAT.schiefer, 'deep'), hair: 'short' },
  rival: { look: dress(COAT.flasche, 'light', { hair: '#1b1230' }), hair: 'bob' },
  boy: { look: dress(COAT.schlaf, 'deep'), hair: 'short' },
};

// ── wood ──
/** Smooth noise, the same for the same place */
const lattice = memo('f120 noise', () => { const r = prng(120); return Array.from({ length: 4096 }, () => r()); });
const noise = (x, y) => {
  const [i, j] = [Math.floor(x), Math.floor(y)];
  const [u, v] = [x - i, y - j].map((k) => k * k * (3 - 2 * k));
  const n = (a, b) => lattice[(((a * 57 + b * 131) % 4096) + 4096) % 4096];
  return mix(mix(n(i, j), n(i + 1, j), u), mix(n(i, j + 1), n(i + 1, j + 1), u), v);
};
const KNOTS = [[0.3, 0.2, 1], [0.7, 0.57, 0.8], [0.42, 0.86, 0.65]]; // share of width, share of height, size
/** 0..1 how light the wood is at a place. wide = width of the board in px */
const grainAt = (x, y, wide, high, knots) => {
  let bend = 0;
  let dark = 0;
  for (const [kx, ky, size] of knots) {
    const [dx, dy] = [(x - kx * wide) / wide, (y - ky * high) / wide];
    const far = Math.hypot(dx * 1.5, dy * 0.62) / size;
    bend += 0.34 * size * Math.tanh(dx * 11) * Math.exp(-far * 4.2);
    dark += Math.exp(-((far / 0.105) ** 2)) + 0.45 * Math.exp(-(((far - 0.17) / 0.035) ** 2));
  }
  const across = x / wide - bend + 0.09 * (noise(y / (wide * 1.6), 3.3) - 0.5) + 0.03 * noise(x / wide * 5, y / wide * 1.4);
  const line = 0.5 + 0.5 * Math.sin(across * 46 + 5 * noise(across * 7, y / (wide * 3)));
  const fibre = noise(x / wide * 74, y / wide * 2.3);
  return clamp(0.74 - 0.3 * line ** 5 - 0.16 * fibre - 0.6 * Math.min(1, dark));
};
/**
 * A board of raw honey-coloured wood as a finished picture, wide × high px. Drawn once, keep the size fixed: holz('post', 300, 1400).
 * tone: 'lampe' (warm light from the lamp) | 'nacht' (moonlight) | 'tag'. knots: [[x 0..1, y 0..1, size]]
 */
const TONES = {
  lampe: [[0, '#3a1c18'], [0.3, '#8a4d26'], [0.6, '#cf8f48'], [0.82, '#efbd70'], [1, '#ffe2a6']],
  nacht: [[0, '#15102f'], [0.3, '#3d2a4a'], [0.6, '#8a5f58'], [0.82, '#c99665'], [1, '#f3cf95']],
  tag: [[0, '#6b4028'], [0.3, '#b07a46'], [0.6, '#e2b474'], [0.82, '#f6d79e'], [1, '#fff1cf']],
};
export const holz = (key, wide, high, { tone = 'lampe', knots = KNOTS, light = () => 1 } = {}) => memo(`holz ${key} ${wide} ${high} ${tone}`, () =>
  plate(wide, high, (x, y) => clamp(grainAt(x, y, wide, high, knots) * light(x / wide, y / high) + 0.02), TONES[tone], { grain: 0.22, step: 2, seed: 12 }));

/**
 * The door post, seen from the front with its left side showing: x = middle, top, bottom, wide in px. size: density of the wood picture ('fern' 240 px wide, 'nah' 900 px wide).
 * side 0..1 = how much of the left side we see. marks are drawn with strich().
 */
export function pfosten(ctx, x, top, bottom, wide, { tone = 'lampe', side = 0.16, size = 'fern', l = 1, r = 0, from = 0 } = {}) {
  const [pw, ph] = size === 'nah' ? [900, 2700] : [300, 2100];
  const k = wide / pw;
  const [left, deep] = [x - wide / 2, wide * side];
  const picture = holz(`post ${size}`, pw, ph, { tone });
  const dark = tone === 'tag' ? '#7d4c2e' : '#2a1430';
  if (deep) form(ctx, [[left - deep, top], [left, top], [left, bottom], [left - deep, bottom]], dark, sh(left - deep, 0, left - deep * 0.2, 0, tone === 'nacht' ? '#5a4270' : '#a8663a', 0.55 * l));
  ctx.save();
  ctx.beginPath();
  ctx.rect(left, top, wide, bottom - top);
  ctx.clip();
  for (let y = top - from * k, i = 0; y < bottom; y += ph * k, i += 1) {
    ctx.save();
    ctx.translate(left, y + (i % 2 ? ph * k : 0));
    ctx.scale(1, i % 2 ? -1 : 1); // mirrored at the joint, so there is no seam
    ctx.drawImage(picture, 0, 0, wide, ph * k);
    ctx.restore();
  }
  ctx.restore();
  form(ctx, [[left, top], [left + wide, top], [left + wide, bottom], [left, bottom]], null,
    sh(left - 2, 0, left + wide * 0.1, 0, tone === 'nacht' ? '#fff0c8' : '#fff3cf', 0.75 * l), sh(left + wide + 2, 0, left + wide * 0.55, 0, r ? '#fff3cf' : dark, r || 0.8));
}

/**
 * One pencil mark: from x to x + long at height y, u 0..1 = how far it is drawn. thick in px. A label (a date, an age) sits above its right end.
 * Never quite straight: a hand made it.
 */
export function strich(ctx, x, y, long, { u = 1, thick = 6, seed = 1, color = '#2a2138', label = '', size = thick * 7, a = 1, tilt = -0.006 } = {}) {
  if (u <= 0) return;
  const random = prng(seed * 77 + 5);
  const wave = Array.from({ length: 9 }, () => random() - 0.5);
  const steps = Math.max(2, Math.round(40 * u));
  const upper = [];
  const lower = [];
  for (let i = 0; i <= steps; i += 1) {
    const share = (i / steps) * u;
    const w = share * 8;
    const bend = mix(wave[Math.floor(w)], wave[Math.min(8, Math.floor(w) + 1)], w % 1) * thick * 0.9 + share * long * tilt;
    const half = thick * (0.32 + 0.26 * Math.abs(Math.sin(share * 19 + seed))) * Math.min(1, share * 30 + 0.4, (u - share) * 30 + 0.35);
    upper.push([x + share * long, y + bend - half]);
    lower.unshift([x + share * long, y + bend + half]);
  }
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, [...upper, ...lower], color, sh(x, y - thick, x, y + thick * 0.2, '#6d6480', 0.55));
  form(ctx, [...upper.map(([px, py]) => [px, py + thick * 0.9]), ...lower.map(([px, py]) => [px, py + thick * 0.9])], rgba('#fff0c4', 0.22)); // the dent in the wood catches light
  ctx.restore();
  if (label && u > 0.85) type(ctx, label, x + long * 0.98, y - thick * 1.6, { size, align: 'right', color, a: a * lin(0.85, 1, u) });
}

// ── the pearl ──
/**
 * The perfect world. x, y, r in px. rand 0..1 = the cyan rim, naht 0..1 = a vertical seam, dunkel: the black twin, licht [-1..1, -1..1] = where the light comes from,
 * innen(ctx, x, y, r) = what is mirrored in it, painted clipped to the ball before the gloss.
 */
export function perle(ctx, x, y, r, { rand = 1, naht = 0, dunkel = false, licht = [-0.42, -0.5], innen = null, glow = 1 } = {}) {
  if (r <= 0) return;
  const [base, lit, dark, rosy, cool] = dunkel ? ['#151233', '#7c74b8', '#05051a', '#3c2760', '#173a5c'] : ['#cfd3e8', '#ffffff', '#7d86b8', '#f3d9e2', '#bfe9f2'];
  if (glow) halo(ctx, x, y, r * 1.9, dunkel ? '#4a3d8f' : '#a9d8f4', 0.5 * glow);
  if (rand) form(ctx, circlePts(x, y, r * 1.016), mixHex(P.c3, P.c1, 0.75 * rand));
  const [lx, ly] = [x + licht[0] * r, y + licht[1] * r];
  form(ctx, circlePts(x, y, r), base,
    innen && ((c) => innen(c, x, y, r)),
    orb(x - licht[0] * r * 0.9, y - licht[1] * r * 1.05, r * 1.05, dark, innen ? 0.55 : 0.85, 1.1),
    orb(x + r * 0.5, y - r * 0.35, r * 0.62, rosy, 0.5), orb(x - r * 0.62, y + r * 0.42, r * 0.6, cool, 0.55),
    orb(lx, ly, r * 0.8, lit, innen ? 0.55 : 0.9, 1.3), orbIn(x, y, r, dunkel ? '#2b6d8f' : '#8fe6ff', 0.55 * rand, 5),
    naht && ((c) => {
      const line = spline([[x + r * 0.02, y - r], [x + r * 0.035, y - r * 0.4], [x + r * 0.01, y + r * 0.2], [x + r * 0.03, y + r]], 30);
      const seam = [...line.map(([px, py]) => [px - r * 0.006, py]), ...line.reverse().map(([px, py]) => [px + r * 0.006, py])];
      c.save();
      c.globalAlpha *= naht;
      form(c, seam, dunkel ? '#8f87c8' : '#5d6799');
      c.restore();
    }));
  form(ctx, (q) => q.ellipse(lx, ly, r * 0.13, r * 0.085, -0.6, 0, 7), rgba('#ffffff', dunkel ? 0.55 : 0.95));
}

// ── the intercom ──
/** The holes of the plate, places in −1..1: middle first, then six rings. Every hole: [x, y, ring, turn 0..1] */
export const LOCH = [[0, 0, 0, 0], ...[1, 2, 3, 4, 5, 6].flatMap((ring) => Array.from({ length: ring * 6 }, (_, i) => {
  const turn = i / (ring * 6);
  return [Math.sin(turn * 2 * Math.PI) * ring * 0.138, -Math.cos(turn * 2 * Math.PI) * ring * 0.138, ring, turn];
}))];
/**
 * Patterns: which hole is how bright (0..1). Use one, or mix two: (h, i) => mix(MUSTER.aus(h, i), MUSTER.kreis(h, i), u)
 *   sprechen(t, loud)  rings run outwards while it talks · kreis  the closed circle · offen  the circle with one place left open (from S.03 on)
 *   einzeln  only one hole · spirale(u) · quadrat · frage  half a question mark, the dot is missing
 */
export const MUSTER = {
  aus: () => 0,
  sprechen: (t, loud = 1) => ([, , ring]) => clamp(0.28 + loud * (0.5 * Math.sin(t * 11 - ring * 1.25) + 0.32 * Math.sin(t * 6.1 + ring * 0.7))) * (0.35 + 0.65 * clamp(loud)),
  kreis: ([, , ring]) => (ring === 5 ? 1 : 0),
  offen: ([, , ring, turn]) => (ring === 5 && !(turn > 0.12 && turn < 0.2) ? 1 : 0),
  einzeln: (_, i) => (i === 0 ? 1 : 0),
  spirale: (u) => ([, , ring, turn]) => (Math.abs(ring + turn * 1.0 - 0.5 - ((ring + turn) % 1)) < 9 && (ring - 1 + turn) / 6 < u && ring % 2 ? 1 : 0),
  quadrat: ([x, y]) => { const m = Math.max(Math.abs(x), Math.abs(y)); return m > 0.44 && m < 0.6 ? 1 : 0; },
  frage: ([x, y]) => {
    const bow = Math.abs(Math.hypot(x, y + 0.28) - 0.33) < 0.085 && !(x < -0.05 && y > -0.25);
    return bow || (Math.abs(x) < 0.075 && y > 0.0 && y < 0.3) ? 1 : 0;
  },
};
/**
 * The plate beside the door, x, y = middle, r = radius. muster: a function (hole, i) → 0..1. metal: brass by default. For the close-up (r > 300) the holes get depth.
 */
export function anlage(ctx, x, y, r, { muster = MUSTER.aus, l = 0.3, right = 1, glow = 1 } = {}) {
  let sum = 0;
  const on = LOCH.map((hole, i) => { const v = clamp(muster(hole, i)); sum += v; return v; });
  const share = sum / LOCH.length;
  form(ctx, circlePts(x + r * 0.05, y + r * 0.06, r * 1.02), rgba('#050820', 0.6));
  form(ctx, circlePts(x, y, r), '#7a5230', sh(x + r, y - r * 0.4, x - r * 0.3, y + r * 0.2, '#f1c178', 0.75 * right), sh(x - r, y + r * 0.3, x + r * 0.1, y, '#2a1838', 0.85), orbIn(x, y, r, '#3a2030', 0.7, 6));
  form(ctx, circlePts(x, y, r * 0.93), '#3b2a3e', sh(x + r, y - r, x - r * 0.4, y + r * 0.4, '#8a6243', 0.7 * right));
  const hole = r * 0.045;
  LOCH.forEach(([hx, hy], i) => {
    const [px, py] = [x + hx * r, y + hy * r];
    if (r > 300) form(ctx, circlePts(px, py + hole * 0.16, hole * 1.12, 28), rgba('#c79a63', 0.55));
    form(ctx, circlePts(px, py, hole, r > 120 ? 28 : 10), on[i] > 0.02 ? mixHex('#0a0d2a', '#c9f6ff', Math.round(on[i] * 16) / 16) : '#0a0d2a');
  });
  LOCH.forEach(([hx, hy], i) => { if (on[i] > 0.15) halo(ctx, x + hx * r, y + hy * r, hole * 3.4, P.c2, 0.55 * on[i], { grain: 0 }); });
  if (glow && share > 0.02) halo(ctx, x, y, r * 2.6, P.c2, (r < 90 ? 0.34 : 0.6) * glow * Math.min(1, share * 3), {});
}
/** The light it throws on the floor or on a wall: a ring, seen at an angle. offen 0..1 = one place stays open. flat = height / width */
export function lichtkreis(ctx, x, y, r, { flat = 1, offen = 0, a = 1, turn = 0, wide = 0.075 } = {}) {
  halo(ctx, x, y, r * 1.35, P.c2, 0.3 * a, { flat });
  const gap = offen * 0.17 * Math.PI;
  const [from, to] = [turn - Math.PI / 2 + 0.7 + gap, turn - Math.PI / 2 + 0.7 + 2 * Math.PI - gap];
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.lineWidth = r * wide;
  ctx.lineCap = offen ? 'round' : 'butt';
  for (const [colour, w] of [[rgba(P.c2, 0.5), 1.9], [P.c1, 1], [P.c0, 0.4]]) {
    ctx.strokeStyle = colour;
    ctx.lineWidth = r * wide * w;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * flat, 0, from, offen ? to : from + 2 * Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

// ── the hall ──
/** Places in the picture of the hall (1920 × 1080, camera straight on). Feet stand on FLUR.floor. */
export const FLUR = {
  floor: 838, // where the wall meets the floor is 760
  wall: 760,
  door: { x: 1010, y: 178, w: 330, h: 582 }, // the leaf
  post: { x: 960, w: 62, top: 128 }, // the left post, the marks are on it
  slot: { x: 1175, y: 500, w: 120, h: 24 },
  anlage: { x: 838, y: 402, r: 46 },
  lamp: { x: 610, y: 208 },
  hooks: [[270, 300], [372, 300], [474, 300]],
  /** stairs on the right: step i (0..7) has its front edge at x, its tread at y */
  step: (i) => ({ x: 1404 + i * 82, y: 774 - i * 64 }),
};
const HALL = {
  nacht: { wall: [[0, P.ink], [0.3, '#141a4c'], [0.56, '#3a2a62'], [0.8, '#96583c'], [1, '#f2ad5c']], floor: [[0, P.ink], [0.4, '#2a1c40'], [0.72, '#80492f'], [1, '#f0aa58']], door: ['#1f4a40', '#8fb48a', '#0a1f28'], tone: 'lampe', light: [610, 260, 560], out: '#0f1a4e' },
  morgen: { wall: [[0, '#2a2c5c'], [0.35, '#6a5f86'], [0.65, '#c4a58c'], [1, '#fbe6b8']], floor: [[0, '#3a2a44'], [0.45, '#8a5f4c'], [1, '#f3cf96']], door: ['#37705c', '#cfe0a8', '#173a38'], tone: 'tag', light: [1175, 220, 820], out: '#ffe9b8' },
  abend: { wall: [[0, '#33204f'], [0.32, '#8a4660'], [0.62, '#e08a5c'], [1, '#ffd993']], floor: [[0, '#2f1a3c'], [0.42, '#8f4a3f'], [1, '#ffc87c']], door: ['#2f7a62', '#ffe0a0', '#123c3c'], tone: 'tag', light: [1175, 200, 900], out: '#ffcf82' },
  petroleum: { wall: [[0, '#120b1c'], [0.34, '#3a2130'], [0.66, '#86502f'], [1, '#eeb060']], floor: [[0, '#120b1c'], [0.45, '#4a2a26'], [1, '#c9843e']], door: ['#4a3326', '#d9a566', '#1f1218'], tone: 'lampe', light: [610, 420, 470], out: '#1a2350' },
};
const poly = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** The empty hall as one finished picture 2120 × 1280 with 100 px of edge all round, drawn at (−100, −100). wann: 'nacht' | 'morgen' | 'abend' (fifty years on) | 'petroleum' (1926) */
export const flurBild = (wann = 'nacht') => memo(`flur ${wann}`, () => {
  const { wall, floor, door, tone, light: [lx, ly, reach], out } = HALL[wann];
  const old = wann === 'petroleum';
  return art(`flur ${wann}`, W + 200, H + 200, (c) => {
    c.translate(100, 100);
    c.drawImage(plate(W + 200, FLUR.wall + 100, (x, y) => {
      const away = Math.hypot(x - 100 - lx, (y - 100 - ly) * 1.1) / reach;
      const paper = Math.floor((x + 4) / 53) % 2 ? 0.018 : 0; // faint stripes of the wallpaper
      return clamp(0.1 + 0.86 * Math.exp(-(away ** 1.5)) + paper);
    }, wall, { grain: 0.28, seed: 4 }), -100, -100);
    // floor boards towards us
    c.drawImage(plate(W + 200, H + 100 - FLUR.wall, (x, y) => {
      const away = Math.hypot((x - 100 - lx) / (reach * 1.15), (y - 60) / 330);
      const board = Math.abs((((x - 100 - 960) / (1 + y / 260) + 4000) / 118) % 1 - 0.5) > 0.485 ? -0.13 : 0;
      return clamp(0.12 + 0.72 * Math.exp(-(away ** 1.6)) + board);
    }, floor, { grain: 0.26, seed: 6 }), -100, FLUR.wall);
    const dark = wall[0][1];
    // skirting and panel
    form(c, poly(-100, FLUR.wall - 34, W + 200, 34), mixHex(wall[1][1], dark, 0.3), sh(lx, FLUR.wall - 36, lx, FLUR.wall - 20, wall[3][1], 0.35));
    form(c, poly(-100, 560, 1050, 9), mixHex(wall[1][1], dark, 0.2), sh(lx, 556, lx, 566, wall[3][1], 0.45));
    // hooks board
    form(c, poly(210, 278, 330, 26), HOLZ[2], sh(560, 0, 180, 0, HOLZ[0], 0.9));
    for (const [hx, hy] of FLUR.hooks) form(c, limb([[hx, hy], [hx + 2, hy + 26], [hx + 18, hy + 34], [hx + 26, hy + 20]], [6, 5, 5, 4]), '#d8a45c', sh(hx + 30, 0, hx - 4, 0, '#ffe6ae', 0.7));
    // light over the door, then the leaf
    const { x, y, w, h } = FLUR.door;
    form(c, poly(x - 82, y - 118, w + 132, 118), HOLZ[2], sh(x - 120, 0, x + 160, 0, HOLZ[0], 0.8));
    form(c, poly(x + 6, y - 96, w - 12, 74), out, orb(x + w / 2, y - 60, 260, mixHex(out, '#ffffff', 0.35), 0.6));
    form(c, poly(x + w / 2 - 5, y - 96, 10, 74), HOLZ[2]);
    form(c, poly(x, y, w, h), door[0], sh(x - 20, y, x + w * 0.75, y + 120, door[1], wann === 'nacht' ? 0.6 : 0.4), sh(x + w + 10, y + h, x + w * 0.35, y + h * 0.55, door[2], 0.9));
    for (const [px, py, pw, ph] of [[38, 44, 112, 236], [180, 44, 112, 236], [38, 372, 112, 168], [180, 372, 112, 168]]) {
      form(c, poly(x + px, y + py, pw, ph), mixHex(door[0], door[2], 0.45), sh(x + px + pw, y + py + ph, x + px + pw * 0.5, y + py + ph * 0.6, door[1], 0.28));
      form(c, poly(x + px, y + py, pw, 6), door[2]);
      form(c, poly(x + px, y + py, 6, ph), door[2]);
    }
    // worn paint, brass
    const random = prng(41);
    for (let i = 0; i < 26; i += 1) { // where feet and hands have rubbed it for a hundred years
      const low = i < 18;
      const [sx, sy] = low ? [x + 8 + random() * (w - 16), y + h - 3 - random() ** 3 * 34] : [x + w - 10 - random() * 26, y + 268 + random() * 120];
      const [a, b] = [5 + random() * 15, 2 + random() * 4];
      form(c, (q) => blob(q, [[sx - a, sy], [sx - a * 0.3, sy - b], [sx + a, sy - b * 0.4], [sx + a * 0.6, sy + b], [sx - a * 0.4, sy + b * 0.7]]), mixHex(HOLZ[0], door[2], 0.25));
    }
    const { x: bx, y: by, w: bw, h: bh } = FLUR.slot;
    form(c, poly(bx - bw / 2 - 9, by - bh / 2 - 9, bw + 18, bh + 18), '#8a5f2a', sh(bx - bw, by - 40, bx + bw * 0.3, by + 20, '#ffe1a0', 0.9));
    form(c, poly(bx - bw / 2, by - bh / 2, bw, bh), '#5a3a1e', sh(bx - bw / 2, by - bh, bx + 20, by + bh / 2, '#e8b766', 0.8));
    form(c, (q) => q.ellipse(x + w - 30, y + 322, 15, 15, 0, 0, 7), '#8a5f2a', orb(x + w - 36, y + 316, 15, '#ffe9b4', 0.95));
    // right post, then the left one that everything is about
    form(c, poly(x + w, y - 118, 50, h + 118), HOLZ[2], sh(x + w - 4, 0, x + w + 44, 0, HOLZ[0], 0.75));
    pfosten(c, FLUR.post.x + 16, FLUR.post.top - 68, FLUR.wall, FLUR.post.w, { tone, side: 0.22 });
    // stairs up to the right
    form(c, poly(1384, 838, 740, 26), rgba('#070a22', 0.45));
    for (let i = 8; i >= 0; i -= 1) {
      const { x: sx, y: sy } = FLUR.step(i);
      form(c, poly(sx, sy, 740, 842 - sy), mixHex(HOLZ[2], dark, 0.35 + i * 0.05), sh(sx - 10, 0, sx + 230, 0, HOLZ[0], 0.75 - i * 0.05));
      form(c, poly(sx - 10, sy - 8, 730, 13), mixHex(HOLZ[0], dark, 0.12 + i * 0.07), sh(sx - 14, 0, sx + 170, 0, HOLZ[1], 0.75 - i * 0.06));
    }
    if (old) halo(c, lx, ly, 330, P.amber, 0.5);
  });
});
/** The lamp on the wall. on 0..1 */
export function lampe(ctx, x, y, { on = 1, t = 0 } = {}) {
  const live = on * (1 + osc(t, 0.03, 1, 2.2));
  halo(ctx, x, y + 26, 520, P.amber, 0.55 * live);
  form(ctx, limb([[x, y - 62], [x, y - 22]], [5, 5]), '#4a2f38');
  form(ctx, [[x - 34, y - 26], [x + 34, y - 26], [x + 62, y + 40], [x - 62, y + 40]], mixHex('#4a3240', '#ffdf98', on), sh(x - 60, 0, x - 10, 0, mixHex('#2a1a30', '#f2a850', on), 0.7), orb(x, y + 34, 70, mixHex('#4a3240', P.g0, on), 0.9));
}
/** The hall with its post, marks and intercom, ready to use: flur(ctx, t, { wann, muster, on, marks }). marks 0..6 = how many pencil marks are on the post */
export function flur(ctx, t, { wann = 'nacht', muster = MUSTER.aus, on = 1, marks = 5, seite2 = 0 } = {}) {
  ctx.drawImage(flurBild(wann), -100, -100);
  const { x, w } = FLUR.post;
  for (let i = 0; i < marks; i += 1) strich(ctx, x + 16 - w * 0.36, MARKEN[i], w * 0.62, { thick: 3.4, seed: i + 2 });
  for (let i = 0; i < seite2; i += 1) strich(ctx, x + 16 + w * 0.02, MARKEN[i] - 14, w * 0.42, { thick: 3, seed: i + 12, color: '#7a3a1a' });
  if (wann !== 'petroleum') anlage(ctx, FLUR.anlage.x, FLUR.anlage.y, FLUR.anlage.r, { muster, l: 1, right: wann === 'nacht' ? 0.5 : 1 });
  if (wann === 'nacht' || wann === 'petroleum') lampe(ctx, FLUR.lamp.x, FLUR.lamp.y, { on, t });
}
/** Heights of the marks on the post in the hall. A child of twelve is 330 px tall there, a grown-up 408. */
export const MARKEN = [622, 588, 560, 534, 512, 490];

// ── children ──
/**
 * A child from the front or from behind: feet at (x, y), h = height in px. The head is bigger than a grown-up's.
 * arms: 'down' | 'cross' | 'up' | 'wave' | 'none' · toes 0..1 = on tiptoe · sit 0..1 · back 1 = from behind · shoes: 2 | 1 (left foot in a sock) · bib = dungarees · turn, nod like personF
 */
export function kindF(ctx, x, y, h, { t = 0, who = WHO.girl, arms = 'down', toes = 0, sit = 0, back = 0, shoes = 2, bib = who === WHO.girl, turn = 0, nod = 0, l = 1, r = 0.4, hop = 0 } = {}) {
  const { look, hair } = who;
  const [coat, lit, dark] = look.coat;
  const [skin, skinLit, skinDark] = look.skin;
  const steps = (...s) => (look.flat ? [] : s);
  const edge = (x0, x1, a) => steps(sh(-x0, 0, -x1, 0, lit, a * l), sh(x0, 0, x1, 0, lit, a * r));
  const shirt = bib && !look.flat ? ['#efe3c8', '#fffaf0', '#a08a78'] : look.coat;
  scaled(ctx, x, y - hop, h / 1000, (c) => {
    const lift = toes * 46;
    const drop = sit * 250 - lift + 1.6 * Math.sin(t * 1.9);
    for (const side of [-1, 1]) { // legs
      const hip = [side * 62, -430 + drop];
      const knee = sit > 0.01 ? [side * mix(64, 104, sit), mix(-240, -262, sit)] : [side * 64, -235 - lift * 0.8];
      const foot = [side * mix(64, 96, sit), -46 - lift * 0.9];
      const [leg, legLit, legDark] = bib || who === WHO.boy ? look.coat : look.legs;
      form(c, limb([hip, knee, foot], [72, 58, 46]), leg, ...steps(sh(side * 64 - 70, 0, side * 64 - 6, 0, legLit, 0.55 * l), sh(0, -420 + drop, 0, -260 + drop, legDark, 0.75)));
      const sock = shoes === 1 && side < 0;
      form(c, limb([[foot[0], foot[1] - 26], [foot[0], foot[1] + 12]], [36, 38]), sock ? '#f4ead2' : mixHex(coat, dark, 0.4));
      form(c, (q) => blob(q, [[foot[0] - 44, foot[1] + 14 + lift * 0.5], [foot[0], foot[1] - 12], [foot[0] + 44, foot[1] + 14 + lift * 0.5], [foot[0] + 40, 0 - lift * 0.1], [foot[0] - 40, 0 - lift * 0.1]]), look.flat ? coat : sock ? '#f4ead2' : who === WHO.girl ? '#b84a1c' : look.shoe,
        ...steps(sh(foot[0] - 46, 0, foot[0] - 10, 0, sock ? '#ffffff' : lit, 0.6 * l), sock ? sh(0, 6, 0, -34, '#b39a86', 0.6) : null));
    }
    c.save();
    c.translate(0, drop);
    const arm = (side) => {
      const S = [side * 128, -640];
      const ways = {
        down: [S, [side * 176, -520], [side * 158, -392]],
        cross: [S, [side * 178, -500], [side * -52, side > 0 ? -512 : -478]],
        up: [S, [side * 212, -760], [side * 178, -950]],
        wave: side > 0 ? [S, [side * 232, -690], [side * (238 + 22 * Math.sin(t * 7)), -880]] : [S, [side * 176, -520], [side * 158, -392]],
      };
      const way = ways[arms];
      form(c, circlePts(way[2][0], way[2][1], 33, 30), skin, ...steps(sh(way[2][0] - 34, 0, way[2][0] + 4, 0, skinLit, 0.8 * l), sh(way[2][0] + 36, 0, way[2][0], 0, skinDark, 0.7)));
      form(c, limb(way, [46, 40, 33]), shirt[0], ...steps(sh(way[1][0] - 60, 0, way[1][0], 0, shirt[1], 0.65 * l), sh(way[1][0] + 60, 0, way[1][0] - 10, 0, shirt[2], 0.55)));
    };
    if (arms !== 'none' && arms !== 'cross') [-1, 1].forEach(arm);
    const body = [[-118, -664], [0, -690], [118, -664], [136, -540], [130, -400], [0, -378], [-130, -400], [-136, -540]];
    form(c, (q) => blob(q, body), shirt[0], ...edge(138, 70, 0.7), ...steps(sh(0, -380, 0, -560, shirt[2], 0.6)));
    if (bib) {
      form(c, (q) => blob(q, [[-86, -590], [86, -590], [96, -520], [134, -480], [132, -384], [0, -366], [-132, -384], [-134, -480], [-96, -520]]), coat, ...edge(136, 60, 0.75), ...steps(sh(0, -370, 0, -520, dark, 0.7)));
      for (const side of [-1, 1]) form(c, limb([[side * 66, -582], [side * 82, -676]], [17, 17]), coat, ...steps(sh(side * 66 - 20, 0, side * 66 + 6, 0, lit, 0.7 * l)));
      if (!back) form(c, [[-46, -548], [46, -548], [42, -488], [0, -476], [-42, -488]], mixHex(coat, dark, 0.28));
    }
    if (arms === 'cross') [1, -1].forEach(arm);
    // head
    c.translate(turn * 14, nod * -10);
    form(c, limb([[0, -650], [0, -716]], [38, 36]), skin, ...steps(sh(0, -660, 0, -712, skinDark, 0.9)));
    const dx = turn * 26;
    if (hair === 'bob') form(c, (q) => blob(q, [[-134, -830], [-96, -968], [0, -1000], [96, -968], [134, -830], [122, -694], [0, -676], [-122, -694]]), look.hair, ...edge(136, 60, 0.35));
    if (hair === 'curl') for (let i = 0; i < 13; i += 1) {
      const angle = -Math.PI * (0.02 + 0.96 * (i / 12)) ;
      form(c, circlePts(118 * Math.cos(angle), -846 + 108 * Math.sin(angle), 50 + 7 * Math.sin(i * 2.4), 40), look.hair, ...steps(orb(118 * Math.cos(angle) - 24 * l, -866 + 108 * Math.sin(angle), 40, mixHex(look.hair, lit, 0.5), 0.5 * Math.max(l, r))));
    }
    if (!back) {
      for (const side of [-1, 1]) form(c, circlePts(side * 106 + dx * 0.4, -816, 21, 24), skin, ...steps(sh(side * 106, -796, side * 106, -826, skinDark, 0.7)));
      form(c, (q) => blob(q, [[-104, -850], [-74, -948], [0, -976], [74, -948], [104, -850], [82, -738], [0, -696], [-82, -738]]), skin, ...steps(sh(-108, 0, -44, 0, skinLit, 0.8 * l), sh(108, 0, 40, 0, skinLit, 0.7 * r), orb(20 + dx, -740, 90, skinDark, 0.45)));
    }
    const fringe = back ? [[-112, -846], [-84, -962], [0, -994], [84, -962], [112, -846], [92, -742], [0, -712], [-92, -742]] : [[-112, -842], [-92, -950], [0, -998], [92, -950], [112, -842], [82 + dx, -900], [dx, -884], [-72 + dx, -896]];
    form(c, (q) => blob(q, fringe), look.hair, ...steps(orb(-54 * l, -960, 66, mixHex(look.hair, lit, 0.5), 0.6)));
    if (hair === 'curl') for (const [cx, cy, cr] of back ? [[-60, -880, 52], [36, -900, 58], [-10, -800, 58], [66, -808, 50], [-74, -790, 44]] : [[-58, -930, 40], [0, -946, 44], [58, -928, 40]]) form(c, circlePts(cx + (back ? 0 : dx * 0.6), cy, cr, 36), look.hair, ...steps(orb(cx - 14, cy - 16, cr * 0.8, mixHex(look.hair, lit, 0.45), 0.45)));
    c.restore();
  });
}

const LEG = (phase) => { // foot of a running child: [forward, up]
  const p = ((phase % 1) + 1) % 1;
  return p < 0.42 ? [mix(170, -210, p / 0.42), 0] : [mix(-210, 170, s2((p - 0.42) / 0.58)), 200 * Math.sin((Math.PI * (p - 0.42)) / 0.58)];
};
/** A child from the side, running (amp 1) or walking (amp .5), faces right. ph = strides. shoes like kindF */
export function kindS(ctx, x, y, h, { t = 0, ph = 0, amp = 1, who = WHO.daughter, flip = false, shoes = 2, l = 1, r = 0.4, bib = who === WHO.girl } = {}) {
  const { look, hair } = who;
  const [coat, lit, dark] = look.coat;
  const [skin, skinLit, skinDark] = look.skin;
  const steps = (...s) => (look.flat ? [] : s);
  scaled(ctx, x, y, h / 1000, (c) => {
    if (flip) c.scale(-1, 1);
    const hop = amp * 34 * Math.abs(Math.sin(2 * Math.PI * ph + 0.6));
    const leg = (far) => {
      const [fx, fy] = LEG(ph + (far ? 0.5 : 0)).map((v) => v * amp);
      const foot = [fx, -46 - fy];
      const hip = [-6, -430 - hop];
      const mid = [(hip[0] + foot[0]) / 2 + 62 * amp + 14, (hip[1] + foot[1]) / 2 - 10];
      const [leg0, legLit, legDark] = bib || who === WHO.boy ? look.coat : look.legs;
      form(c, limb([hip, mid, foot], [70, 54, 40]), far ? legDark : leg0, ...(far ? [] : steps(sh(mid[0] - 70, 0, mid[0], 0, legLit, 0.5 * l))));
      const sock = shoes === 1 && !far;
      const roll = -clamp(fy / 200) * 0.9;
      c.save();
      c.translate(...foot);
      c.rotate(-roll);
      form(c, (q) => blob(q, [[-40, 10], [-28, -22], [26, -18], [92, 18], [88, 46], [-38, 46]]), look.flat ? coat : sock ? '#f4ead2' : far ? '#14102c' : who === WHO.girl ? '#b84a1c' : look.shoe, ...steps(sh(-42, 0, 10, 0, lit, 0.45 * l)));
      c.restore();
    };
    leg(true);
    const swing = amp * 0.95 * Math.sin(2 * Math.PI * ph);
    const arm = (far) => {
      const s = (far ? -1 : 1) * swing;
      const S = [6, -640 - hop];
      const E = [S[0] - 120 * Math.sin(s) - 24, S[1] + 122 * Math.cos(s)];
      const Hd = [E[0] + 128 * Math.sin(0.95 - s * 0.5), E[1] + 74 * Math.cos(0.95 - s * 0.5) - 10];
      const sleeve = bib && !look.flat ? (far ? '#a08a78' : '#efe3c8') : far ? dark : coat;
      form(c, circlePts(Hd[0], Hd[1], 31, 24), far ? skinDark : skin);
      form(c, limb([S, E, Hd], [46, 38, 30]), sleeve, ...(far ? [] : steps(sh(E[0] - 60, 0, E[0] + 10, 0, bib ? '#ffffff' : lit, 0.55 * l))));
    };
    arm(true);
    const lean = amp * 0.12;
    c.save();
    c.translate(-6, -430 - hop);
    c.rotate(lean);
    c.translate(6, 430);
    form(c, (q) => blob(q, [[-92, -640], [0, -692], [84, -640], [104, -520], [92, -392], [-6, -372], [-104, -400], [-114, -520]]), bib && !look.flat ? '#efe3c8' : coat, ...steps(sh(-116, 0, -30, 0, bib ? '#ffffff' : lit, 0.7 * l), sh(110, 0, 20, 0, dark, 0.5)));
    if (bib) form(c, (q) => blob(q, [[-30, -600], [84, -590], [104, -500], [94, -384], [-6, -366], [-106, -396], [-112, -500]]), coat, ...steps(sh(-116, 0, -20, 0, lit, 0.7 * l), sh(0, -370, 0, -520, dark, 0.6)));
    form(c, limb([[4, -650], [16, -716]], [36, 34]), skinDark);
    if (hair === 'bob') form(c, (q) => blob(q, [[-126, -850], [-70, -986], [40, -998], [96, -930], [30, -820], [-26, -696 - 14 * amp * Math.sin(4 * Math.PI * ph)], [-132 - 30 * amp, -720]]), look.hair);
    form(c, (q) => blob(q, [[-80, -850], [-40, -956], [46, -966], [104, -890], [116, -822], [98, -742], [36, -700], [-40, -740]]), skin, ...steps(sh(120, 0, 60, 0, skinLit, 0.75 * r), orb(10, -730, 90, skinDark, 0.5)));
    form(c, circlePts(-8, -820, 22, 24), skinDark);
    form(c, (q) => blob(q, [[-104, -800], [-108, -920], [-30, -994], [70, -976], [106, -906], [30, -894], [-16, -860], [-40, -770]]), look.hair, ...steps(orb(-50, -950, 70, mixHex(look.hair, lit, 0.5), 0.6 * l)));
    if (hair === 'curl') for (const [cx, cy, cr] of [[-94, -800, 48], [-112, -872, 52], [-78, -946, 52], [-8, -990, 50], [62, -972, 44], [-58, -756, 40], [-40, -870, 56]]) form(c, circlePts(cx, cy, cr, 36), look.hair, ...steps(orb(cx - 16, cy - 18, cr * 0.8, mixHex(look.hair, lit, 0.45), 0.5 * l)));
    c.restore();
    leg(false);
    arm(false);
  });
}

// ── small things ──
/** A shoe lace as a line of points */
export function senkel(ctx, points, wide, { color = '#f3e6c6', dark = '#9a7a58' } = {}) {
  const line = spline(points, 20);
  form(ctx, limb(line, line.map((_, i) => wide * (i === 0 || i === line.length - 1 ? 0.8 : 1))), color, sh(line[0][0] + wide * 3, 0, line[0][0] - wide, 0, dark, 0.5));
}
/**
 * The shoe, seen from the side, toe to the right: x, y = middle of the sole, long = length in px. colours [base, lit, dark]. rot in radians. laces: draws the loose lace with it, swing in radians.
 * Yours is brown leather. The girl's are orange: SCHUH.girl
 */
export const SCHUH = { you: ['#7a4527', '#f0b56c', '#321a22'], girl: ['#d8622a', '#ffcf9a', '#7a2f18'], child: ['#6a4a3a', '#f0c690', '#2a1a24'], grau: ['#4b4a66', '#b9b2d0', '#1c1a38'] };
export function schuh(ctx, x, y, long, { colours = SCHUH.you, rot = 0, laces = true, swing = 0, l = 1, r = 0.3, flip = false } = {}) {
  const [base, lit, dark] = colours;
  scaled(ctx, x, y, long / 1000, (c) => {
    c.rotate(rot);
    if (flip) c.scale(-1, 1);
    form(c, (q) => blob(q, [[-452, -52, 1], [-484, 0], [-440, 46], [0, 40], [420, 48], [496, 10], [470, -60, 1]]), mixHex(dark, '#0a0a22', 0.4), sh(-490, 0, -200, 0, mixHex(lit, base, 0.5), 0.5 * l));
    form(c, (q) => blob(q, [[-446, -40], [-468, -210], [-420, -424], [-330, -462], [-120, -440], [-60, -400], [60, -300], [250, -226], [430, -170], [488, -70], [470, -34], [0, -34]]), base,
      sh(-480, -300, -180, -160, lit, 0.8 * l), sh(500, -80, 250, -120, lit, 0.7 * r), sh(0, -20, 0, -190, dark, 0.75), orb(330, -200, 150, lit, 0.45));
    form(c, (q) => q.ellipse(-254, -440, 172, 40, 0.08, 0, 7), '#140c20', sh(-100, -470, -260, -420, mixHex(base, lit, 0.4), 0.5));
    form(c, (q) => blob(q, [[-96, -440], [-20, -372], [96, -282], [176, -250], [120, -330], [-10, -470]]), mixHex(base, dark, 0.35), sh(-90, -480, 60, -300, lit, 0.45));
    if (laces) {
      for (let i = 0; i < 4; i += 1) senkel(c, [[-54 + i * 56, -344 + i * 36], [-8 + i * 54, -398 + i * 40], [52 + i * 48, -372 + i * 36]], 13);
      const [sx, sy] = [-40, -400];
      const end = (len, extra) => [sx + len * Math.sin(swing + extra), sy + len * Math.cos(swing + extra)];
      senkel(c, [[sx, sy], end(170, 0.35), end(390, 0.12), end(560, -0.05)], 12);
      senkel(c, [[sx, sy], end(120, 0.9), end(250, 0.5), end(330, 0.2)], 12);
    }
  });
}
/** A spoon standing upright, handle down: x, y = middle of the bowl, size = height of the bowl. gold 0..1 = how full, funke 0..1 = the spark in the empty bowl */
export function loeffel(ctx, x, y, size, { gold = 0, funke = 0.6, long = 3.4, l = 1 } = {}) {
  const s = size / 2;
  form(ctx, limb([[x, y + s * 0.8], [x, y + s * (long - 0.4)], [x, y + s * long]], [s * 0.13, s * 0.1, s * 0.17]), '#5b6490', sh(x - s * 0.2, 0, x + s * 0.06, 0, '#dfe4f6', 0.8 * l));
  form(ctx, (q) => q.ellipse(x, y, s * 0.68, s, 0, 0, 7), '#7681ad', sh(x - s, 0, x - s * 0.2, 0, '#eef1fb', 0.85 * l), sh(x + s, 0, x + s * 0.2, 0, '#1c2250', 0.7));
  form(ctx, (q) => q.ellipse(x + s * 0.03, y + s * 0.03, s * 0.54, s * 0.85, 0, 0, 7), '#232a5c', sh(x + s * 0.6, y + s * 0.8, x - s * 0.1, y, '#6b76a8', 0.7), funke && orb(x - s * 0.14, y - s * 0.3, s * 0.34, '#ffe6ae', funke * (1 - gold)));
  if (gold > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x + s * 0.03, y + s * 0.03, s * 0.54, s * 0.85, 0, 0, 7);
    ctx.clip();
    const level = mix(y + s, y - s * 0.86, gold);
    form(ctx, poly(x - s, level, 2 * s, 2.4 * s), P.g2, sh(x - s * 0.6, 0, x + s * 0.2, 0, P.g0, 0.8), sh(x + s * 0.6, 0, x + s * 0.1, 0, P.g3, 0.7));
    ctx.restore();
    halo(ctx, x, y, s * 2.4, P.g2, 0.45 * gold);
  }
}
/** The door mat, seen from above and in front: x, y = middle, w × h in px, taper = how much narrower the far edge is, text lies on it */
export function matte(ctx, x, y, w, h, { taper = 0.86, text = '', colours = ['#8a5a34', '#e8b776', '#3a2030'], size = h * 0.5, press: down = 0 } = {}) {
  const top = (w / 2) * taper;
  const shape = [[x - top, y - h / 2 + down], [x + top, y - h / 2 + down], [x + w / 2, y + h / 2 + down], [x - w / 2, y + h / 2 + down]];
  form(ctx, shape.map(([px, py]) => [px + 8, py + 12 - down]), rgba('#070a22', 0.55));
  form(ctx, shape, colours[0], sh(x - w / 2, y, x + w * 0.2, y, colours[1], 0.6), sh(x + w / 2, y + h, x - w * 0.1, y - h * 0.2, colours[2], 0.7));
  const random = prng(9);
  ctx.save();
  ctx.lineWidth = Math.max(1, h * 0.012);
  for (let i = 0; i < 46; i += 1) { // bristles on the near edge
    const px = x - w / 2 + (i / 45) * w;
    ctx.strokeStyle = i % 3 ? colours[0] : colours[1];
    ctx.beginPath();
    ctx.moveTo(px, y + h / 2 + down - 2);
    ctx.lineTo(px + (random() - 0.5) * 5, y + h / 2 + down + h * 0.05 * (0.6 + random()));
    ctx.stroke();
  }
  ctx.restore();
  if (text) type(ctx, text, x, y + size * 0.34 + down, { size, align: 'center', color: P.cream, sp: size * 0.02 });
}
/** The note with a pin, the sign of the channel for WAITLIST · PINNED COMMENT. x, y = the pin */
export function zettel(ctx, x, y, w, { lines = ['WAITLIST', 'PINNED COMMENT'], rot = -0.03, sway = 0, a = 1 } = {}) {
  const h = w * 0.62;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot + sway);
  ctx.globalAlpha *= a;
  form(ctx, poly(-w / 2 + 10, -h * 0.1 + 14, w, h), rgba('#070a22', 0.45));
  form(ctx, poly(-w / 2, -h * 0.1, w, h), P.paper, sh(-w / 2, 0, w * 0.1, h * 0.4, '#fffaf0', 0.7), sh(w / 2, h, w * 0.1, h * 0.3, '#c9ab86', 0.55));
  type(ctx, lines[0], 0, h * 0.44, { size: w * 0.17, align: 'center', color: '#1b1f4a' });
  type(ctx, lines[1], 0, h * 0.7, { size: w * 0.068, font: 'sans', weight: 700, sp: w * 0.008, align: 'center', color: '#8a5a24' });
  form(ctx, circlePts(0, 0, w * 0.035, 30), P.g3, orb(-w * 0.01, -w * 0.012, w * 0.035, P.g0, 0.95));
  ctx.restore();
}
